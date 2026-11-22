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
import type { JumperDeps } from "../src/client/jump.ts";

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
function surface(options: {
  fetch?: typeof fetch;
  transcript?: () => HTMLElement;
  jumper?: JumperDeps;
} = {}): {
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
    jumper: options.jumper,
  });
  // The panel reads `document` at construction; restore so suites stay isolated.
  scope["document"] = previous;
  return { doc, panel, scheduler, fetchSpy };
}

/** Build the value once, then keep handing back the same node. */
function memo<T>(build: () => T): () => T {
  let value: T | undefined;
  return () => (value ??= build());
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

/**
 * The status line, when it currently reports the given tone.
 *
 * The panel folded the old separate error and note rows into one line that shows
 * the most important sentence; a test asking for the note must therefore say
 * which tone it expects, otherwise it would read an error as a note.
 */
function statusLine(doc: Document, tone: "error" | "note"): Element | null {
  const line = doc.querySelector("[data-chat-search-status]");
  return line?.getAttribute("data-tone") === tone ? line : null;
}

describe("opening the panel", () => {
  it("mounts a panel whose page keys are claimed bare", () => {
    const { doc, panel } = surface();
    panel.open();

    const root = doc.querySelector("[data-chat-search-panel]");
    expect(root).not.toBeNull();
    // "bare", not "own": the modifier-less stroke stays with the panel, while
    // the Shift chord (the session list) passes through to the global layer.
    expect(root?.getAttribute("data-page-keys")).toBe("bare");

    const input = doc.querySelector("[data-chat-search-input]");
    expect(input).not.toBeNull();
    expect(input?.getAttribute("data-page-keys")).toBe("bare");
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
      element => element.getAttribute("aria-label") === "Use regular expression",
    );
    expect(regexToggle).toBeDefined();
    (regexToggle as HTMLElement).click();

    typeInto(doc, scheduler, "(");
    await Promise.resolve();

    const error = statusLine(doc, "error");
    expect(error?.textContent).toContain("Invalid pattern");
    // The engine's wrapper must not reach the reader.
    expect(error?.textContent).not.toContain("Invalid regular expression:");
    // The panel must survive its own bad input.
    expect(doc.querySelector("[data-chat-search-panel]")).not.toBeNull();
    // The error points at the field it belongs to.
    expect(
      doc.querySelector("[data-chat-search-input]")?.getAttribute("aria-invalid"),
    ).toBe("true");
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
    const note = statusLine(doc, "note");
    expect(note?.textContent).toContain("matches in older messages");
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

    expect(statusLine(doc, "note")?.textContent).toContain("of conversation searched");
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
    expect(statusLine(doc, "note")?.textContent).toContain(
      "Loaded messages only",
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

    const note = statusLine(doc, "note")?.textContent ?? "";
    expect(note).toContain("Loaded messages only");
    expect(note.match(/Loaded messages only/gu)?.length).toBe(1);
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

    expect(statusLine(doc, "error")).toBeNull();
    expect(doc.querySelector("[data-chat-search-count]")?.textContent).toBe("1/1");
    expect(statusLine(doc, "note")?.textContent).toContain(
      "Loaded messages only",
    );
  });

  it("shows no error when the answer is not JSON", async () => {
    const { doc, panel, scheduler } = surface({
      fetch: (async () => response("<html>not here</html>", 404)) as unknown as typeof fetch,
    });
    panel.open();
    typeInto(doc, scheduler, "alpha");
    await settle();

    expect(statusLine(doc, "error")).toBeNull();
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

describe("closing with the mouse", () => {
  it("closes from the panel's own button", async () => {
    // A reader who reached the panel with the mouse must be able to leave it the
    // same way; Esc alone left the card pinned over the transcript.
    const { doc, panel } = surface();
    panel.open();
    (doc.querySelector("[data-chat-search-close]") as HTMLElement).click();
    expect(doc.querySelector("[data-chat-search-panel]")).toBeNull();
    expect(panel.isOpen()).toBe(false);
  });

  it("closes on Escape from any control, not just the field", () => {
    const { doc, panel } = surface();
    panel.open();
    const toggle = doc.querySelector("[data-chat-search-toggle]") as HTMLElement;
    toggle.dispatchEvent(new doc.defaultView!.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(doc.querySelector("[data-chat-search-panel]")).toBeNull();
  });

  it("closes on Escape while focus is outside the panel", () => {
    // The reader often clicks into the conversation to read the landed match.
    // Escape is a panel-wide gesture, not an input-scoped one.
    const { doc, panel } = surface();
    panel.open();
    const outside = doc.createElement("button");
    doc.body.append(outside);
    outside.focus();
    doc.body.dispatchEvent(new doc.defaultView!.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(doc.querySelector("[data-chat-search-panel]")).toBeNull();
  });

  it("leaves Escape to a host menu or dialog that is on screen", () => {
    const { doc, panel } = surface();
    panel.open();
    const dialog = doc.createElement("div");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    doc.body.append(dialog);
    doc.body.dispatchEvent(new doc.defaultView!.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(doc.querySelector("[data-chat-search-panel]")).not.toBeNull();
  });
});

describe("the counter's states", () => {
  it("is hidden until something is typed", () => {
    // `0/0` cannot distinguish "no search yet" from "a search found nothing".
    const { doc, panel } = surface();
    panel.open();
    expect((doc.querySelector("[data-chat-search-count]") as HTMLElement).hidden).toBe(true);
  });

  it("says No results when a real search found nothing", async () => {
    const { doc, panel, scheduler } = surface({
      fetch: (async () => answer({ total: 0, hits: [] })) as unknown as typeof fetch,
    });
    panel.open();
    typeInto(doc, scheduler, "zzz");
    await settle();
    const count = doc.querySelector("[data-chat-search-count]") as HTMLElement;
    expect(count.hidden).toBe(false);
    expect(count.textContent).toBe("No results");
  });

  it("marks the total as still counting while the host works", async () => {
    // The local count is painted first; without the ellipsis the reader sees it
    // settle, then jump when the host total arrives.
    let release: (() => void) | undefined;
    const { doc, panel, scheduler } = surface({
      fetch: (async () =>
        new Promise<Response>(resolve => {
          release = () => resolve(answer({ total: 9, hits: [] }));
        })) as unknown as typeof fetch,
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

    const count = doc.querySelector("[data-chat-search-count]") as HTMLElement;
    expect(count.hasAttribute("data-pending")).toBe(true);
    expect(count.textContent).toContain("…");

    release?.();
    await settle();
    expect(count.hasAttribute("data-pending")).toBe(false);
    expect(count.textContent).toBe("1/9");
  });
});

describe("stepping without the host", () => {
  it("still moves through the hits the loaded window has", async () => {
    // The whole-session route is absent on some profiles. The arrows must keep
    // working over what is rendered rather than refusing while a count shows.
    const { doc, panel, scheduler } = surface({
      fetch: (async () => response("", 405)) as unknown as typeof fetch,
      transcript: () => {
        const host = doc.createElement("div");
        const one = doc.createElement("p");
        one.textContent = "alpha one";
        const two = doc.createElement("p");
        two.textContent = "alpha two";
        host.append(one, two);
        return host;
      },
    });
    panel.open();
    typeInto(doc, scheduler, "alpha");
    await settle();

    const next = doc.querySelector("[data-chat-search-nav=\"next\"]") as HTMLButtonElement;
    expect(next.disabled).toBe(false);

    (doc.querySelector("[data-chat-search-nav=\"previous\"]") as HTMLElement).click();
    await settle();
    expect(doc.querySelector("[data-chat-search-count]")?.textContent).toBe("2/2");
  });

  it("smoothly scrolls the next loaded-only match into view", async () => {
    let docRef: Document | null = null;
    let host: HTMLElement | null = null;
    let port: HTMLElement | null = null;
    const firstScroll = vi.fn();
    const secondScroll = vi.fn();
    const page = surface({
      fetch: (async () => response("", 405)) as unknown as typeof fetch,
      transcript: () => {
        if (host !== null) return host;
        host = docRef!.createElement("div");
        port = docRef!.createElement("div");
        Object.defineProperty(port, "getBoundingClientRect", {
          value: () => ({ top: 0, bottom: 800, height: 800 }),
        });
        const first = docRef!.createElement("p");
        first.setAttribute("data-chat-turn", "1");
        first.textContent = "alpha one";
        Object.defineProperty(first, "getBoundingClientRect", {
          value: () => ({ top: 100, bottom: 140, height: 40 }),
        });
        Object.defineProperty(first, "scrollIntoView", { value: firstScroll });
        const second = docRef!.createElement("p");
        second.setAttribute("data-chat-turn", "2");
        second.textContent = "alpha two";
        Object.defineProperty(second, "getBoundingClientRect", {
          value: () => ({ top: 100, bottom: 140, height: 40 }),
        });
        Object.defineProperty(second, "scrollIntoView", { value: secondScroll });
        host.append(first, second);
        docRef!.body.append(port, host);
        return host;
      },
      jumper: {
        scrollport: () => port,
        nextFrame: run => run(),
        maxRetries: 0,
      },
    });
    docRef = page.doc;
    page.panel.open();
    typeInto(page.doc, page.scheduler, "alpha");
    await settle();

    (page.doc.querySelector("[data-chat-search-nav=\"next\"]") as HTMLElement).click();
    await settle();

    // The first press lands on the first hit rather than skipping it.
    expect(firstScroll).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "center",
      inline: "nearest",
    });

    (page.doc.querySelector("[data-chat-search-nav=\"next\"]") as HTMLElement).click();
    await settle();
    expect(secondScroll).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "center",
      inline: "nearest",
    });

    (page.doc.querySelector("[data-chat-search-nav=\"previous\"]") as HTMLElement).click();
    await settle();
    expect(firstScroll).toHaveBeenCalledTimes(2);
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

    const note = statusLine(doc, "note")?.textContent ?? "";
    expect(note).toContain("Nothing to search here");
  });
});

describe("a query settling", () => {
  it("highlights without moving the page", async () => {
    // The first host hit can live in unloaded history. Paging to it while the
    // reader is still typing is what turned a search into a long scroll.
    const scrolls: string[] = [];
    const built = surface({
      fetch: (async () => answer({ total: 9, hits: [{ seq: 3, turn: 3, text: "alpha" }] })) as unknown as typeof fetch,
      transcript: memo(() => {
        const host = built.doc.createElement("div");
        const row = built.doc.createElement("p");
        row.textContent = "alpha here";
        Object.defineProperty(row, "scrollIntoView", { value: () => scrolls.push("row") });
        host.append(row);
        return host;
      }),
    });
    built.panel.open();
    typeInto(built.doc, built.scheduler, "alpha");
    await settle();
    expect(built.doc.querySelector("[data-chat-search-count]")?.textContent).toBe("1/9");
    expect(scrolls).toEqual([]);
  });
});

describe("stepping between hits", () => {
  /** A panel with three host hits loaded. */
  async function withHits(): Promise<{
    doc: Document;
    panel: ReturnType<typeof createPanel>;
    scheduler: ReturnType<typeof manualScheduler>;
  }> {
    // The host count and the rendered window agree here, which is the state the
    // arrows walk: stepping stays inside what is on screen.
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
      transcript: memo(() => {
        const host = built.doc.createElement("div");
        for (const turn of [1, 2, 3]) {
          const row = built.doc.createElement("p");
          row.setAttribute("data-chat-turn", String(turn));
          row.textContent = `alpha ${turn}`;
          host.append(row);
        }
        return host;
      }),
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

    // The first press lands on the first hit: nothing is painted when the
    // query settles, so advancing before painting would skip hit one entirely.
    input!.dispatchEvent(new view.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await settle();
    expect(doc.querySelector("[data-chat-search-count]")?.textContent).toBe("1/3");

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

    // Three hits, starting unpainted: four presses visit 1, 2, 3 and wrap to 1.
    for (let step = 0; step < 4; step += 1) {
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

describe("empty query, clear button, debounce flush & history", () => {
  it("clears highlights without showing Invalid pattern when input is emptied", async () => {
    const { doc, panel, scheduler } = surface({
      fetch: (async () => answer({ total: 1, hits: [{ seq: 1, turn: 1, text: "foo" }] })) as unknown as typeof fetch,
      transcript: () => {
        const host = doc.createElement("div");
        const p = doc.createElement("p");
        p.textContent = "foo bar";
        host.append(p);
        return host;
      },
    });
    panel.open();
    typeInto(doc, scheduler, "foo");
    await settle();

    typeInto(doc, scheduler, "");
    await settle();

    const input = doc.querySelector<HTMLInputElement>('[data-testid="chat-search-input"]')!;
    expect(input.getAttribute("aria-invalid")).toBeNull();
    const status = doc.querySelector<HTMLElement>('[data-testid="chat-search-status"]')!;
    expect(status.hidden).toBe(true);
    expect(status.textContent).toBe("");
    expect(doc.querySelector<HTMLElement>('[data-testid="chat-search-count"]')!.hidden).toBe(true);
  });

  it("shows the clear button when non-empty and clears query on click", async () => {
    const { doc, panel, scheduler } = surface();
    panel.open();
    const input = doc.querySelector<HTMLInputElement>('[data-testid="chat-search-input"]')!;
    const clear = doc.querySelector<HTMLButtonElement>('[data-testid="chat-search-clear"]')!;

    expect(clear.hidden).toBe(true);
    input.value = "hello";
    input.dispatchEvent(new doc.defaultView!.Event("input", { bubbles: true }));
    expect(clear.hidden).toBe(false);

    clear.click();
    scheduler.flush();
    await settle();
    expect(input.value).toBe("");
    expect(clear.hidden).toBe(true);
  });

  it("flushes pending debounce immediately when Enter is pressed", async () => {
    const { doc, panel, scheduler, fetchSpy } = surface({
      fetch: (async () => answer({ total: 1, hits: [{ seq: 1, turn: 1, text: "beta" }] })) as unknown as typeof fetch,
      transcript: () => {
        const host = doc.createElement("div");
        const p = doc.createElement("p");
        p.textContent = "beta line";
        host.append(p);
        return host;
      },
    });
    panel.open();
    const input = doc.querySelector<HTMLInputElement>('[data-testid="chat-search-input"]')!;
    input.value = "beta";
    input.dispatchEvent(new doc.defaultView!.Event("input", { bubbles: true }));
    expect(scheduler.pending()).toBe(1);
    expect(fetchSpy).not.toHaveBeenCalled();

    input.dispatchEvent(new doc.defaultView!.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await settle();
    expect(scheduler.pending()).toBe(0);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(doc.querySelector('[data-testid="chat-search-count"]')?.textContent).toBe("1/1");
  });

  it("navigates recorded search history with ArrowUp and ArrowDown", async () => {
    const { doc, panel, scheduler } = surface({
      transcript: () => {
        const host = doc.createElement("div");
        const p = doc.createElement("p");
        p.textContent = "first second";
        host.append(p);
        return host;
      },
    });
    panel.open();
    const input = doc.querySelector<HTMLInputElement>('[data-testid="chat-search-input"]')!;
    const view = doc.defaultView!;

    for (const term of ["first", "second"]) {
      typeInto(doc, scheduler, term);
      await settle();
      input.dispatchEvent(new view.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
      await settle();
    }

    input.value = "draft";
    input.dispatchEvent(new view.Event("input", { bubbles: true }));

    input.dispatchEvent(new view.KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
    expect(input.value).toBe("second");

    input.dispatchEvent(new view.KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
    expect(input.value).toBe("first");

    input.dispatchEvent(new view.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
    expect(input.value).toBe("second");

    input.dispatchEvent(new view.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
    expect(input.value).toBe("draft");
  });

  it("renders Chinese copy when <html lang='zh-CN'> is set", async () => {
    const dom = new JSDOM('<!doctype html><html lang="zh-CN"><body></body></html>');
    const doc = dom.window.document;
    const scope = globalThis as unknown as Record<string, unknown>;
    const prev = scope["document"];
    scope["document"] = doc;
    const scheduler = manualScheduler();
    const panel = createPanel({
      schedule: scheduler.schedule,
      cancel: scheduler.cancel,
      fetch: (async () => answer({ total: 0, hits: [] })) as unknown as typeof fetch,
      sessionId: () => "session-zh",
      transcript: () => doc.body,
    });
    scope["document"] = prev;

    panel.open();
    const input = doc.querySelector<HTMLInputElement>('[data-testid="chat-search-input"]')!;
    expect(input.placeholder).toBe("搜索当前对话");

    typeInto(doc, scheduler, "不存在");
    await settle();
    expect(doc.querySelector('[data-testid="chat-search-count"]')?.textContent).toBe("无结果");
  });
});
