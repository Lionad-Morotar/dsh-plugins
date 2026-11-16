import { describe, expect, it } from "vitest";

import { pickColumn } from "../src/client/column.ts";

describe("pickColumn", () => {
  it("ignores the document and takes the widest remaining ancestor", () => {
    const column = pickColumn([
      { box: { left: 466, right: 1319 }, isDocument: false },
      { box: { left: 280, right: 1505 }, isDocument: false },
      { box: { left: 0, right: 1512 }, isDocument: true },
    ]);
    expect(column).toEqual({ left: 280, right: 1505 });
  });

  it("answers undefined when only the document is available", () => {
    expect(pickColumn([{ box: { left: 0, right: 1512 }, isDocument: true }])).toBeUndefined();
    expect(pickColumn([])).toBeUndefined();
  });
});
