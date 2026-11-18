/**
 * Give every jsdom test a working `localStorage`.
 *
 * Node 22+ ships an experimental `localStorage` global that stays `undefined`
 * unless the process was started with `--localstorage-file`, and that global
 * shadows the one jsdom installs on `window`. A test that reads the bare
 * global then dies on the first `localStorage.clear()`, which reads as a
 * product failure in a file that never touched storage. Install a plain
 * in-memory `Storage` only when the environment provided none, so a real
 * implementation always wins.
 */
if (typeof window !== "undefined" && globalThis.localStorage === undefined) {
  const rows = new Map<string, string>();
  const storage = {
    get length(): number {
      return rows.size;
    },
    clear: (): void => rows.clear(),
    getItem: (key: string): string | null => rows.get(key) ?? null,
    key: (index: number): string | null => [...rows.keys()][index] ?? null,
    removeItem: (key: string): void => {
      rows.delete(key);
    },
    setItem: (key: string, value: string): void => {
      rows.set(key, String(value));
    },
  } satisfies Storage;
  Object.defineProperty(globalThis, "localStorage", { value: storage, configurable: true, writable: true });
}
