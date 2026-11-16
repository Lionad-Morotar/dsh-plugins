// @vitest-environment jsdom
/**
 * The read-only mount's optional quote channel.
 *
 * Two properties are under test: a mount that is handed the channel claims
 * right-clicks and reports whole-document line facts (the page offset is the
 * mount's to add, because the pane quotes the file, not the page), and a mount
 * without the channel behaves exactly as before — the review diff shares this
 * mount and must not inherit a menu it never asked for.
 */
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { QuoteSelection } from "../src/contract.ts";
import { mountPlain, mountReadOnly } from "../src/mount.tsx";

/** One recorded right-click report. */
interface Report {
  readonly anchor: { readonly x: number; readonly y: number };
  readonly facts: QuoteSelection;
}

const PAGE = "line a\nline b\nline c";

describe("mount quote channel", () => {
  let host: HTMLDivElement;
  let reports: Report[];
  let handle: ReturnType<typeof mountPlain> | null;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    reports = [];
    handle = null;
  });

  afterEach(() => {
    handle?.destroy();
    host.remove();
  });

  /** Mount with the channel, recording every report. */
  function mountWithQuote(text = PAGE, offset = 1): void {
    handle = mountPlain(host, {
      text,
      path: "a.txt",
      offset,
      quote: { menu: (anchor, facts) => void reports.push({ anchor, facts }) },
    });
  }

  /** Right-click the host and return the event for its default-prevented state. */
  function rightClick(): MouseEvent {
    const event = new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 12, clientY: 34 });
    host.dispatchEvent(event);
    return event;
  }

  it("claims the right-click and reports the caret's whole-document line", () => {
    mountWithQuote(PAGE, 201);
    const event = rightClick();
    expect(event.defaultPrevented).toBe(true);
    expect(reports).toEqual([{ anchor: { x: 12, y: 34 }, facts: { fromLine: 201, toLine: 201, empty: true } }]);
  });

  it("reports a selection's lines with the page offset added", () => {
    mountWithQuote(PAGE, 201);
    handle?.revealRange(0, 12);
    expect(handle?.selection?.()).toEqual({ fromLine: 201, toLine: 202, empty: false });
    rightClick();
    expect(reports.at(-1)?.facts).toEqual({ fromLine: 201, toLine: 202, empty: false });
  });

  it("does not count a line the selection only reaches the start of", () => {
    mountWithQuote(PAGE, 1);
    handle?.revealRange(0, 7);
    expect(handle?.selection?.()).toEqual({ fromLine: 1, toLine: 1, empty: false });
  });

  it("renumbers the facts after a page update", () => {
    mountWithQuote(PAGE, 1);
    handle?.update("next page text", 401);
    expect(handle?.selection?.()).toEqual({ fromLine: 401, toLine: 401, empty: true });
    rightClick();
    expect(reports.at(-1)?.facts).toEqual({ fromLine: 401, toLine: 401, empty: true });
  });

  it("stops claiming right-clicks once destroyed", () => {
    mountWithQuote();
    handle?.destroy();
    handle = null;
    const event = rightClick();
    expect(event.defaultPrevented).toBe(false);
    expect(reports).toEqual([]);
  });
});

describe("mount without the quote channel", () => {
  let host: HTMLDivElement;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
  });

  afterEach(() => {
    host.remove();
  });

  it("leaves the native menu alone and keeps the existing handle contract", () => {
    const handle = mountReadOnly(host, { text: PAGE, path: "a.txt", offset: 1 }, []);
    const event = new MouseEvent("contextmenu", { bubbles: true, cancelable: true });
    host.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    handle.revealRange(0, 6);
    handle.clearSelection();
    handle.update("other", 201);
    // The selection reader exists even without the channel: it is the handle's
    // own capability, not the menu's.
    expect(handle.selection?.()).toEqual({ fromLine: 201, toLine: 201, empty: true });
    handle.destroy();
  });
});
