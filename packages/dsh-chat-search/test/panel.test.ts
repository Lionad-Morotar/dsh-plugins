/**
 * The panel, driven through a real (jsdom) document.
 *
 * Every case asserts what the reader sees or what the panel asked the host for:
 * which nodes exist, which text the counter shows, whether a query went out and
 * whether the previous one was cancelled. Nothing asserts internal fields.
 *
 * jsdom is constructed by hand rather than through vitest's environment: the
 * repo keeps one global window so a client bundle under test cannot resolve a
 * different `document` than the one the test built. The debounce is driven by an
 * injected scheduler so no case waits real time.
 */
import { createRequire } from "node:module";

import { describe, expect, it, vi } from "vitest";

import { createPanel, readAnswer, type TimerHandle } from "../src/client/panel.ts";

/** jsdom, loaded through `require` because the package ships no declarations. */
interface JsdomInstance {
  readonly window: {
    readonly document: Document;
    readonly Event: typeof Event;
  };
}

type JsdomConstructor = new (html: string) => JsdomInstance;

const { JSDOM } = createRequire(import.meta.url)("jsdom") as { JSDOM: JsdomConstructor };

/** A scheduler that records pending work and runs it on demand. */
function manualScheduler(): {
  schedule: (run: () => void, ms: number) => TimerHandle;
  cancel: (handle: TimerHandle) => void;
  flush: () => void;
  pending: () => number;
  delays: () => number[];
} {
  const queue = new Map<TimerHandle, () => void>();
  const delays: number[] = [];
  let next = 1;
  return {
    schedule: (run, ms) => {
      const id = next++ as unknown as TimerHandle;
      queue.set(id, run);
      delays.push(ms);
      return id;
    },
    cancel: handle => {
      queue.delete(handle);
    },
    flush: () => {
      const runs = [...queue.values()];
      queue.clear();
      for (const run of runs) run();
    },
    pending: () => queue.size,
    delays: () => delays,
  };
}

/**
 * A response object faithful enough that the panel cannot tell it from fetch.
 *
 * `ok`, `status`, `text` and a `json` that really throws on an empty body are
 * all modelled on purpose: the panel used to call `json()` on whatever came
 * back, and a mock that only offered `json()` is why a 405 with no body reached
 * production as "Unexpected end of JSON input" instead of a failing test.
 */
function response(body: string, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    text: async () => body,
    json: async () => JSON.parse(body) as unknown,
  } as unknown as Response;
}

/** A host answer in the shape the route returns. */
function answer(fields: Partial<Record<string, unknown>> = {}, status = 200): Response {
  return response(
    JSON.stringify({
      total: 0,
      truncated: false,
      hits: [],
      scannedEvents: 0,
      scannedChars: 0,
      totalChars: 0,
      stopReason: null,
      degraded: false,
      ...fields,
    }),
    status,
  );
}

/** One panel over a fresh document, with the seams a test needs to observe. */
function surface(options: { fetch?: typeof fetch; transcript?: () => HTMLElement } = {}): {
  doc: Document;
  panel: ReturnType<typeof createPanel>;
  scheduler: ReturnType<typeof manualScheduler>;
  fetchSpy: ReturnType<typeof vi.fn>;
} {
  const dom = new JSDOM("<!doctype html><body></body>");
  const doc = dom.window.document;
  const scope = globalThis as unknown as Record<string, unknown>;
  const previous = scope["document"];
  scope["document"] = doc;

  const scheduler = manualScheduler();
  const fetchSpy = vi.fn(options.fetch ?? (async () => answer()));
  const panel = createPanel({
    schedule: scheduler.schedule,
    cancel: scheduler.cancel,
    fetch: fetchSpy as unknown as typeof fetch,
    sessionId: () => "session-1",
    transcript: options.transcript ?? (() => doc.body),
  });
  // The panel reads `document` at construction; restore so suites stay isolated.
  scope["document"] = previous;
  return { doc, panel, scheduler, fetchSpy };
}

/** Type into the panel's input and let the debounce fire. */
function typeInto(doc: Document, scheduler: ReturnType<typeof manualScheduler>, value: string): void {
  const input = doc.querySelector<HTMLInputElement>("[data-chat-search-input]");
  if (input === null) throw new Error("panel input missing");
  input.value = value;
  input.dispatchEvent(new doc.defaultView!.Event("input", { bubbles: true }));
  scheduler.flush();
}

/**
 * Let a queried answer land.
 *
 * The panel now reads the body as text and parses it itself, which costs one
 * more microtask than `response.json()` did. Yielding to the macrotask queue
 * drains whatever the answer still needs instead of pinning tests to a tick
 * count that shifts whenever the read path changes.
 */
async function settle(): Promise<void> {
  await new Promise<void>(resolve => setTimeout(resolve, 0));
}

describe("opening the panel", () => {
  it("mounts a panel with a page-key-owning search input", () => {
    const { doc, panel } = surface();
    panel.open();

    const root = doc.querySelector("[data-chat-search-panel]");
    expect(root).not.toBeNull();
    expect(root?.getAttribute("data-page-keys")).toBe("own");

    const input = doc.querySelector("[data-chat-search-input]");
    expect(input).not.toBeNull();
    expect(input?.getAttribute("data-page-keys")).toBe("own");
    expect((input as HTMLInputElement).type).toBe("search");
  });

  it("is idempotent and reports its own state", () => {
    const { doc, panel } = surface();
    panel.open();
    panel.open();
    expect(doc.querySelectorAll("[data-chat-search-panel]")).toHaveLength(1);
    expect(panel.isOpen()).toBe(true);
  });
});

describe("querying", () => {
  it("waits for the debounce before asking the host", async () => {
    const { doc, panel, scheduler, fetchSpy } = surface();
    panel.open();

    const input = doc.querySelector<HTMLInputElement>("[data-chat-search-input]");
    input!.value = "alpha";
    input!.dispatchEvent(new doc.defaultView!.Event("input", { bubbles: true }));

    // Nothing has gone out yet: the debounce is what keeps a burst of keystrokes
    // from becoming a burst of requests.
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(scheduler.delays()).toEqual([150]);

    scheduler.flush();
    await Promise.resolve();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("/chat-search/api/search");
    expect(init.method).toBe("POST");
  });

  it("shows an invalid pattern inline without throwing or closing", async () => {
    const { doc, panel, scheduler } = surface();
    panel.open();

    // `(` is a literal in the default mode, so switch to regex first: that is
    // the mode in which the user's text is compiled as written.
    const regexToggle = [...doc.querySelectorAll("[data-chat-search-toggle]")].find(
      element => element.textContent === "Regex",
    );
    expect(regexToggle).toBeDefined();
    (regexToggle as HTMLElement).click();

    typeInto(doc, scheduler, "(");
    await Promise.resolve();

    const error = doc.querySelector("[data-chat-search-error]");
    expect(error?.textContent).not.toBe("");
    // The panel must survive its own bad input.
    expect(doc.querySelector("[data-chat-search-panel]")).not.toBeNull();
  });

  it("cancels the previous request when a new query starts", async () => {
    // A slow answer must not overwrite a fresh one, so the older request is
    // aborted rather than left to land late.
    const signals: AbortSignal[] = [];
    const fetchSpy = vi.fn(async (_url: string, init?: RequestInit) => {
      if (init?.signal !== undefined && init.signal !== null) signals.push(init.signal);
      return answer();
    });
    const { doc, panel, scheduler } = surface({ fetch: fetchSpy as unknown as typeof fetch });
    panel.open();

    typeInto(doc, scheduler, "alpha");
    await Promise.resolve();
    typeInto(doc, scheduler, "beta");
    await Promise.resolve();

    expect(signals).toHaveLength(2);
    expect(signals[0]?.aborted).toBe(true);
    expect(signals[1]?.aborted).toBe(false);
  });
});

describe("the counter", () => {
  it("explains a host total larger than the loaded window", async () => {
    const { doc, panel, scheduler } = surface({
      fetch: (async () =>
        answer({ total: 9, hits: [{ seq: 1, turn: 1 }], totalChars: 100 })) as unknown as typeof fetch,
    });
    panel.open();

    typeInto(doc, scheduler, "alpha");
    await settle();

    const count = doc.querySelector("[data-chat-search-count]");
    expect(count?.textContent).toBe("1/9");
    const note = doc.querySelector("[data-chat-search-note]");
    expect(note?.textContent).toContain("outside the loaded window");
  });

  it("reports scan coverage when the host ran out of budget", async () => {
    const { doc, panel, scheduler } = surface({
      fetch: (async () =>
        answer({
          total: 3,
          hits: [{ seq: 1, turn: 1 }],
          stopReason: "char-budget",
          scannedChars: 8 * 1024 * 1024,
          totalChars: 29 * 1024 * 1024,
        })) as unknown as typeof fetch,
    });
    panel.open();

    typeInto(doc, scheduler, "alpha");
    await settle();

    expect(doc.querySelector("[data-chat-search-note]")?.textContent).toContain("scanned 8.0/29.0 MiB");
  });
});

describe("a degraded host answer", () => {
  it("keeps the local count instead of overwriting it with zero", async () => {
    // The host answers 200 + degraded when it cannot read the log. That says
    // nothing about what is already rendered, so overwriting the local count
    // would tell the reader their visible hit does not exist.
    const { doc, panel, scheduler } = surface({
      fetch: (async () =>
        answer({ total: 0, hits: [], degraded: true })) as unknown as typeof fetch,
      transcript: () => {
        const host = doc.createElement("div");
        const row = doc.createElement("p");
        row.textContent = "alpha";
        host.append(row);
        return host;
      },
    });
    panel.open();

    typeInto(doc, scheduler, "alpha");
    await settle();

    const count = doc.querySelector("[data-chat-search-count]");
    expect(count?.textContent).toBe("1/1");
    expect(doc.querySelector("[data-chat-search-note]")?.textContent).toContain(
      "whole-session count unavailable",
    );
  });

  it("says the search covers only loaded content", async () => {
    // One note, not two: the coverage caveat and the unavailable-count caveat
    // are the same fact from the reader's side.
    const { doc, panel, scheduler } = surface({
      fetch: (async () => answer({ total: 0, hits: [], degraded: true })) as unknown as typeof fetch,
    });
    panel.open();
    typeInto(doc, scheduler, "alpha");
    await settle();

    const note = doc.querySelector("[data-chat-search-note]")?.textContent ?? "";
    expect(note).toContain("loaded content only");
    expect(note.match(/unavailable/gu)?.length).toBe(1);
  });
});

describe("a host that is not there", () => {
  it("shows no error when the route is absent", async () => {
    // The static file server answers an unregistered path with an empty 405.
    // That is how a profile without the session-query backend looks, and the
    // reader must not see a JSON parse error for it.
    const { doc, panel, scheduler } = surface({
      fetch: (async () => response("", 405)) as unknown as typeof fetch,
      transcript: () => {
        const host = doc.createElement("div");
        const row = doc.createElement("p");
        row.textContent = "alpha";
        host.append(row);
        return host;
      },
    });
    panel.open();
    typeInto(doc, scheduler, "alpha");
    await settle();

    expect(doc.querySelector("[data-chat-search-error]")?.textContent).toBe("");
    expect(doc.querySelector("[data-chat-search-count]")?.textContent).toBe("1/1");
    expect(doc.querySelector("[data-chat-search-note]")?.textContent).toContain(
      "whole-session count unavailable",
    );
  });

  it("shows no error when the answer is not JSON", async () => {
    const { doc, panel, scheduler } = surface({
      fetch: (async () => response("<html>not here</html>", 404)) as unknown as typeof fetch,
    });
    panel.open();
    typeInto(doc, scheduler, "alpha");
    await settle();

    expect(doc.querySelector("[data-chat-search-error]")?.textContent).toBe("");
  });

});

describe("readAnswer", () => {
  it("treats an empty body as an unavailable host, not an answer", async () => {
    await expect(readAnswer(response("", 405))).resolves.toEqual({ kind: "unavailable" });
  });

  it("treats a body without a numeric total as unavailable", async () => {
    await expect(readAnswer(response(JSON.stringify({ hits: [] })))).resolves.toEqual({
      kind: "unavailable",
    });
  });

  it("reads a well-formed answer", async () => {
    const reading = await readAnswer(answer({ total: 3 }));
    expect(reading.kind).toBe("answer");
    if (reading.kind === "answer") expect(reading.answer.total).toBe(3);
  });

  it("keeps the host's message for a refused pattern", async () => {
    await expect(
      readAnswer(response(JSON.stringify({ error: "bad-pattern", message: "closing ) without (" }), 400)),
    ).resolves.toEqual({ kind: "rejected", message: "closing ) without (" });
  });
});

describe("switching sessions", () => {
  it("re-queries when the session changes under an open panel", async () => {
    // The panel outlives a session switch, so a count left over from the previous
    // session would describe a conversation the reader is no longer looking at.
    let session = "session-a";
    const dom = new JSDOM("<!doctype html><body></body>");
    const doc = dom.window.document;
    const scope = globalThis as unknown as Record<string, unknown>;
    const previous = scope["document"];
    scope["document"] = doc;

    const queue = new Map<number, () => void>();
    let next = 1;
    const fetchSpy = vi.fn(async (_url: string, _init?: RequestInit) =>
      answer({ total: 1, hits: [{ seq: 1, turn: 1 }] }),
    );
    const panel = createPanel({
      schedule: (run) => {
        const id = next++;
        queue.set(id, run);
        return id as unknown as TimerHandle;
      },
      cancel: (handle) => {
        queue.delete(handle as unknown as number);
      },
      fetch: fetchSpy as unknown as typeof fetch,
      sessionId: () => session,
      transcript: () => doc.body,
    });
    scope["document"] = previous;

    panel.open();
    const input = doc.querySelector<HTMLInputElement>("[data-chat-search-input]");
    input!.value = "alpha";
    input!.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
    [...queue.values()].forEach(run => run());
    queue.clear();
    await settle();
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    // A second keystroke after the switch must query the new session.
    session = "session-b";
    input!.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
    [...queue.values()].forEach(run => run());
    queue.clear();
    await settle();

    expect(fetchSpy).toHaveBeenCalledTimes(2);
    const secondInit = fetchSpy.mock.calls[1]?.[1];
    const body = JSON.parse(String(secondInit?.body)) as { sessionId: string };
    expect(body.sessionId).toBe("session-b");
  });
});

describe("a view with no transcript", () => {
  it("says so instead of reporting zero hits", async () => {
    // In a file or Git view there is no chat flow to scan, so zero would claim a
    // search ran and found nothing when in fact there was nothing to search.
    const dom = new JSDOM("<!doctype html><body></body>");
    const doc = dom.window.document;
    const scope = globalThis as unknown as Record<string, unknown>;
    const previous = scope["document"];
    scope["document"] = doc;

    const queue = new Map<number, () => void>();
    let next = 1;
    const panel = createPanel({
      schedule: (run) => {
        const id = next++;
        queue.set(id, run);
        return id as unknown as TimerHandle;
      },
      cancel: (handle) => {
        queue.delete(handle as unknown as number);
      },
      fetch: (async () => answer()) as unknown as typeof fetch,
      sessionId: () => "session-a",
      transcript: () => null,
    });
    scope["document"] = previous;

    panel.open();
    const input = doc.querySelector<HTMLInputElement>("[data-chat-search-input]");
    input!.value = "alpha";
    input!.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
    [...queue.values()].forEach(run => run());
    await settle();

    const note = doc.querySelector("[data-chat-search-note]")?.textContent ?? "";
    expect(note).toContain("no conversation content in this view");
  });
});

describe("stepping between hits", () => {
  /** A panel with three host hits loaded. */
  async function withHits(): Promise<{
    doc: Document;
    panel: ReturnType<typeof createPanel>;
    scheduler: ReturnType<typeof manualScheduler>;
  }> {
    const built = surface({
      fetch: (async () =>
        answer({
          total: 3,
          hits: [
            { seq: 1, turn: 1 },
            { seq: 2, turn: 2 },
            { seq: 3, turn: 3 },
          ],
        })) as unknown as typeof fetch,
    });
    built.panel.open();
    typeInto(built.doc, built.scheduler, "alpha");
    await settle();
    return built;
  }

  it("advances on Enter and goes back on Shift+Enter", async () => {
    const { doc, panel } = await withHits();
    const input = doc.querySelector<HTMLInputElement>("[data-chat-search-input]");
    const view = doc.defaultView!;

    input!.dispatchEvent(new view.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await settle();
    expect(doc.querySelector("[data-chat-search-count]")?.textContent).toBe("2/3");

    input!.dispatchEvent(
      new view.KeyboardEvent("keydown", { key: "Enter", shiftKey: true, bubbles: true }),
    );
    await settle();
    expect(doc.querySelector("[data-chat-search-count]")?.textContent).toBe("1/3");
    expect(panel.isOpen()).toBe(true);
  });

  it("wraps from the last hit back to the first", async () => {
    const { doc } = await withHits();
    const input = doc.querySelector<HTMLInputElement>("[data-chat-search-input]");
    const view = doc.defaultView!;

    for (let step = 0; step < 3; step += 1) {
      input!.dispatchEvent(new view.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
      await settle();
    }
    expect(doc.querySelector("[data-chat-search-count]")?.textContent).toBe("1/3");
  });
});

describe("closing", () => {
  it("removes the panel on Escape", async () => {
    const { doc, panel } = surface();
    panel.open();
    const input = doc.querySelector<HTMLInputElement>("[data-chat-search-input]");

    input!.dispatchEvent(new doc.defaultView!.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await Promise.resolve();

    expect(doc.querySelector("[data-chat-search-panel]")).toBeNull();
    expect(panel.isOpen()).toBe(false);
  });

  it("clears the highlight when closed", async () => {
    // A closed panel that left its matches painted would look like a selection
    // the reader cannot dismiss.
    const { doc, panel, scheduler } = surface();
    panel.open();
    typeInto(doc, scheduler, "alpha");
    await Promise.resolve();

    const registry = new Map<string, unknown>();
    const scope = globalThis as unknown as Record<string, unknown>;
    scope["CSS"] = { highlights: { set: (n: string, h: unknown) => registry.set(n, h), delete: (n: string) => registry.delete(n) } };
    scope["Highlight"] = class {
      constructor(...ranges: Range[]) {
        this.ranges = ranges;
      }
      ranges: Range[];
    };
    try {
      panel.close();
      expect(registry.size).toBe(0);
    } finally {
      scope["CSS"] = undefined;
      scope["Highlight"] = undefined;
    }
  });
});
