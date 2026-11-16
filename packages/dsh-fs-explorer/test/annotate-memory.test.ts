import { describe, expect, it } from "vitest";

import {
  ANNOTATE_MEMORY_KEY,
  defaultMemory,
  normalizeMemory,
  readMemory,
  writeMemory,
  type AnnotateMemoryStorage,
} from "../src/client/annotate-memory.ts";

/** An in-memory stand-in; the module only needs localStorage's read/write pair. */
function memoryStorage(initial: Record<string, string> = {}): AnnotateMemoryStorage {
  const data = new Map(Object.entries(initial));
  return {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, value),
  };
}

/** A store whose every operation throws, like private-mode localStorage. */
function deniedStorage(): AnnotateMemoryStorage {
  const deny = (): never => {
    throw new Error("denied");
  };
  return { getItem: deny, setItem: deny };
}

const DEFAULT_DOC = {
  version: 1,
  tool: "shape",
  styles: {
    shape: { shape: "rect", fill: false, dash: "solid", width: 3, radius: 0, color: "#e5484d" },
    pencil: { dash: "solid", width: 3, color: "#e5484d" },
    arrow: { dash: "solid", width: 3, color: "#e5484d" },
    text: { color: "#e5484d", size: 28 },
    serial: { color: "#e5484d", size: 28 },
  },
};

const CUSTOM_DOC = {
  version: 1,
  tool: "pencil",
  styles: {
    shape: { shape: "ellipse", fill: true, dash: "dashed", width: 5, color: "#00ff00" },
    pencil: { dash: "dotted", width: 2, color: "#123456" },
    arrow: { dash: "solid", width: 4, color: "#654321" },
    text: { color: "#abcdef", size: 32 },
    serial: { color: "#fedcba", size: 18 },
  },
};

describe("defaultMemory", () => {
  it("is the version-1 document with the shape tool and per-tool style defaults", () => {
    expect(defaultMemory()).toEqual(DEFAULT_DOC);
  });
});

describe("normalizeMemory", () => {
  it("falls back to the default document on null, non-records and arrays", () => {
    expect(normalizeMemory(null)).toEqual(DEFAULT_DOC);
    expect(normalizeMemory(undefined)).toEqual(DEFAULT_DOC);
    expect(normalizeMemory("garbage")).toEqual(DEFAULT_DOC);
    expect(normalizeMemory(42)).toEqual(DEFAULT_DOC);
    expect(normalizeMemory([DEFAULT_DOC])).toEqual(DEFAULT_DOC);
  });

  it("falls back wholesale when the version is missing or not 1", () => {
    expect(normalizeMemory({})).toEqual(DEFAULT_DOC);
    expect(normalizeMemory({ version: 2, tool: "pencil", styles: CUSTOM_DOC.styles })).toEqual(DEFAULT_DOC);
    expect(normalizeMemory({ version: "1", tool: "pencil", styles: CUSTOM_DOC.styles })).toEqual(DEFAULT_DOC);
  });

  it("keeps a valid document as-is", () => {
    expect(normalizeMemory(CUSTOM_DOC)).toEqual(CUSTOM_DOC);
  });

  it("reads an unknown tool as the shape tool but keeps the valid styles", () => {
    expect(normalizeMemory({ version: 1, tool: "eraser", styles: CUSTOM_DOC.styles })).toEqual({
      ...CUSTOM_DOC,
      tool: "shape",
    });
    expect(normalizeMemory({ version: 1, styles: CUSTOM_DOC.styles })).toEqual({
      ...CUSTOM_DOC,
      tool: "shape",
    });
  });

  it("fills missing style keys with that tool's defaults and keeps the rest", () => {
    expect(normalizeMemory({ version: 1, tool: "arrow", styles: { shape: { color: "#00ff00" } } })).toEqual({
      version: 1,
      tool: "arrow",
      styles: {
        shape: { shape: "rect", fill: false, dash: "solid", width: 3, radius: 0, color: "#00ff00" },
        pencil: DEFAULT_DOC.styles.pencil,
        arrow: DEFAULT_DOC.styles.arrow,
        text: DEFAULT_DOC.styles.text,
        serial: DEFAULT_DOC.styles.serial,
      },
    });
  });

  it("treats a non-record styles field as absent", () => {
    for (const styles of [null, "x", 7, []]) {
      expect(normalizeMemory({ version: 1, tool: "text", styles })).toEqual({ ...DEFAULT_DOC, tool: "text" });
    }
  });

  it("falls back per field inside a style: a non-string color and unknown values read as defaults", () => {
    expect(
      normalizeMemory({
        version: 1,
        tool: "text",
        styles: { text: { color: 42, size: 32 }, pencil: { width: "thick", dash: "wavy", color: "#00ff00" } },
      }),
    ).toEqual({
      version: 1,
      tool: "text",
      styles: {
        ...DEFAULT_DOC.styles,
        text: { color: "#e5484d", size: 32 },
        pencil: { dash: "solid", width: 3, color: "#00ff00" },
      },
    });
  });
});

describe("readMemory", () => {
  it("answers the default document without a store or without an entry", () => {
    expect(readMemory(undefined)).toEqual(DEFAULT_DOC);
    expect(readMemory(null)).toEqual(DEFAULT_DOC);
    expect(readMemory(memoryStorage())).toEqual(DEFAULT_DOC);
    expect(readMemory(memoryStorage({ "other-key": JSON.stringify(CUSTOM_DOC) }))).toEqual(DEFAULT_DOC);
  });

  it("answers the default document on corrupt JSON and non-document payloads", () => {
    for (const raw of ["{oops", "null", '"str"', "42", "[]"]) {
      expect(readMemory(memoryStorage({ [ANNOTATE_MEMORY_KEY]: raw }))).toEqual(DEFAULT_DOC);
    }
  });

  it("reads and normalizes a stored document", () => {
    expect(readMemory(memoryStorage({ [ANNOTATE_MEMORY_KEY]: JSON.stringify(CUSTOM_DOC) }))).toEqual(CUSTOM_DOC);
    expect(
      readMemory(memoryStorage({ [ANNOTATE_MEMORY_KEY]: JSON.stringify({ version: 1, tool: "eraser" }) })),
    ).toEqual(DEFAULT_DOC);
  });

  it("answers the default document when the store refuses reads", () => {
    expect(readMemory(deniedStorage())).toEqual(DEFAULT_DOC);
  });
});

describe("writeMemory", () => {
  it("persists the document under the global annotate key and reads it back", () => {
    const store = memoryStorage();
    writeMemory(store, CUSTOM_DOC);
    expect(ANNOTATE_MEMORY_KEY).toBe("dsh-fs-explorer:annotate:v1");
    expect(JSON.parse(store.getItem(ANNOTATE_MEMORY_KEY) ?? "null")).toEqual(CUSTOM_DOC);
    expect(readMemory(store)).toEqual(CUSTOM_DOC);
  });

  it("normalizes before writing so a corrupt preference never lands in the store", () => {
    const store = memoryStorage();
    writeMemory(store, { version: 1, tool: "text", styles: { text: { color: 42, size: 32 } } });
    expect(readMemory(store)).toEqual({
      version: 1,
      tool: "text",
      styles: { ...DEFAULT_DOC.styles, text: { color: "#e5484d", size: 32 } },
    });
  });

  it("tolerates a missing or refusing store", () => {
    expect(() => writeMemory(undefined, CUSTOM_DOC)).not.toThrow();
    expect(() => writeMemory(null, CUSTOM_DOC)).not.toThrow();
    expect(() => writeMemory(deniedStorage(), CUSTOM_DOC)).not.toThrow();
  });
});
