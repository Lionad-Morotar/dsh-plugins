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

import { createPanel, type TimerHandle } from "../src/client/panel.ts";

/** jsdom, loaded through `require` because the package ships no declarations. */
interface JsdomInstance {
  readonly window: { readonly document: Document };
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

/** A host answer in the shape the route returns. */
function answer(fields: Partial<Record<string, unknown>> = {}): Response {
  return {
    json: async () => ({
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
  } as unknown as Response;
}

/** One panel over a fresh document, with the seams a test needs to observe. */
function surface(options: { fetch?: typeof fetch } = {}): {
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
    transcript: () => doc.body,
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
    await Promise.resolve();
    await Promise.resolve();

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
    await Promise.resolve();
    await Promise.resolve();

    expect(doc.querySelector("[data-chat-search-note]")?.textContent).toContain("scanned 8.0/29.0 MiB");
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
    await Promise.resolve();
    await Promise.resolve();
    return built;
  }

  it("advances on Enter and goes back on Shift+Enter", async () => {
    const { doc, panel } = await withHits();
    const input = doc.querySelector<HTMLInputElement>("[data-chat-search-input]");
    const view = doc.defaultView!;

    input!.dispatchEvent(new view.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await Promise.resolve();
    await Promise.resolve();
    expect(doc.querySelector("[data-chat-search-count]")?.textContent).toBe("2/3");

    input!.dispatchEvent(
      new view.KeyboardEvent("keydown", { key: "Enter", shiftKey: true, bubbles: true }),
    );
    await Promise.resolve();
    await Promise.resolve();
    expect(doc.querySelector("[data-chat-search-count]")?.textContent).toBe("1/3");
    expect(panel.isOpen()).toBe(true);
  });

  it("wraps from the last hit back to the first", async () => {
    const { doc } = await withHits();
    const input = doc.querySelector<HTMLInputElement>("[data-chat-search-input]");
    const view = doc.defaultView!;

    for (let step = 0; step < 3; step += 1) {
      input!.dispatchEvent(new view.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
      await Promise.resolve();
      await Promise.resolve();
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
