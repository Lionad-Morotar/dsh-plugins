import { afterEach, describe, expect, it, vi } from "vitest";

import { isPinned, pinKey, readPinned, togglePin, writePinned } from "./pinned.ts";

afterEach(() => {
  vi.unstubAllGlobals();
});

function stubStorage(): Map<string, string> {
  const store = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => { store.set(key, value); },
  });
  return store;
}

describe("pinned persistence", () => {
  it("round-trips pinned refs per workspace", () => {
    stubStorage();
    writePinned("/ws/a", [{ pkgPath: ".", script: "dev" }]);
    writePinned("/ws/b", [{ pkgPath: "packages/x", script: "test" }]);

    expect(readPinned("/ws/a")).toEqual([{ pkgPath: ".", script: "dev" }]);
    expect(readPinned("/ws/b")).toEqual([{ pkgPath: "packages/x", script: "test" }]);
  });

  it("reads an empty list for missing or corrupt values", () => {
    const store = stubStorage();
    expect(readPinned("/ws/missing")).toEqual([]);
    store.set("dsh-repo-tasks.pinned:/ws/bad", "{nope");
    expect(readPinned("/ws/bad")).toEqual([]);
    store.set("dsh-repo-tasks.pinned:/ws/mixed", JSON.stringify([{ pkgPath: ".", script: "dev" }, { pkgPath: 1 }, null]));
    expect(readPinned("/ws/mixed")).toEqual([{ pkgPath: ".", script: "dev" }]);
  });

  it("degrades without localStorage", () => {
    vi.stubGlobal("localStorage", undefined);
    expect(readPinned("/ws/a")).toEqual([]);
    expect(() => { writePinned("/ws/a", [{ pkgPath: ".", script: "dev" }]); }).not.toThrow();
  });
});

describe("togglePin", () => {
  const dev = { pkgPath: ".", script: "dev" };
  const test = { pkgPath: "packages/x", script: "test" };

  it("prepends a new pin and removes an existing one", () => {
    const once = togglePin([], dev);
    expect(once).toEqual([dev]);
    const twice = togglePin(once, test);
    expect(twice).toEqual([test, dev]);
    expect(togglePin(twice, dev)).toEqual([test]);
  });

  it("does not mutate the input list", () => {
    const input = [dev];
    togglePin(input, test);
    expect(input).toEqual([dev]);
  });

  it("isPinned and pinKey agree on identity", () => {
    expect(isPinned([dev], dev)).toBe(true);
    expect(isPinned([dev], test)).toBe(false);
    expect(pinKey(dev)).toBe(".\ndev");
  });
});
