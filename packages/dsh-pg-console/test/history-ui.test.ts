/**
 * The panel's open flag in localStorage.
 *
 * UI state is the browser's half of the persistence split: the records live on
 * the host, whether a panel was left open lives here. Reads are tolerant, so a
 * hand-edited or truncated document costs a remembered toggle, never a broken
 * render.
 */
import { describe, expect, it } from "vitest";

import {
  browserStorage,
  HISTORY_UI_KEY,
  readHistoryUi,
  writeHistoryOpen,
  type HistoryStorageFace,
} from "../src/client/history/ui.ts";

/** A minimal storage that keeps one document in memory. */
function fakeStorage(seed?: string): HistoryStorageFace & { value: string | null } {
  const store = {
    value: seed ?? null,
    getItem: (key: string): string | null => (key === HISTORY_UI_KEY ? store.value : null),
    setItem: (key: string, value: string): void => {
      if (key === HISTORY_UI_KEY) store.value = value;
    },
  };
  return store;
}

describe("history panel state", () => {
  it("defaults to closed when nothing is stored", () => {
    expect(readHistoryUi(fakeStorage())).toEqual({ repl: false, editor: false });
  });

  it("defaults to closed without a storage at all", () => {
    expect(readHistoryUi(undefined)).toEqual({ repl: false, editor: false });
  });

  it("round-trips one slot without clearing the other", () => {
    const store = fakeStorage();
    writeHistoryOpen("editor", true, store);
    writeHistoryOpen("repl", true, store);
    expect(readHistoryUi(store)).toEqual({ repl: true, editor: true });
    writeHistoryOpen("repl", false, store);
    expect(readHistoryUi(store)).toEqual({ repl: false, editor: true });
    expect(JSON.parse(store.value ?? "{}")).toMatchObject({ version: 1 });
  });

  it("falls back to closed on a document it cannot trust", () => {
    expect(readHistoryUi(fakeStorage("not json"))).toEqual({ repl: false, editor: false });
    expect(readHistoryUi(fakeStorage("[]"))).toEqual({ repl: false, editor: false });
    expect(readHistoryUi(fakeStorage(JSON.stringify({ version: 2, repl: true })))).toEqual({ repl: false, editor: false });
    expect(readHistoryUi(fakeStorage(JSON.stringify({ version: 1, repl: "yes" })))).toEqual({ repl: false, editor: false });
  });

  it("survives a storage that throws", () => {
    const throwing: HistoryStorageFace = {
      getItem: () => {
        throw new Error("denied");
      },
      setItem: () => {
        throw new Error("denied");
      },
    };
    expect(readHistoryUi(throwing)).toEqual({ repl: false, editor: false });
    expect(() => writeHistoryOpen("repl", true, throwing)).not.toThrow();
  });

  it("reports no storage in the node environment", () => {
    expect(browserStorage()).toBeUndefined();
  });
});
