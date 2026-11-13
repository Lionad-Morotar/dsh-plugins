import { describe, expect, it } from "vitest";

import { appendFavorite, flattenFavorites, isFavoritesGroup, parseFavoritesDocument } from "../src/shared.ts";

describe("favorites document boundary", () => {
  it("accepts VSCode Fav groups and leaves extension fields untouched", () => {
    const source: unknown = [
      {
        label: "Work",
        icon: "folder",
        children: [
          { label: "Spec", resourcePath: "docs/spec.md", pinned: true },
        ],
      },
      { label: "Scratch", resourcePath: "../scratch/note.txt", custom: { rank: 2 } },
    ];

    expect(parseFavoritesDocument(source)).toEqual(source);
  });

  it.each<{ name: string; value: unknown; message: RegExp }>([
    { name: "object root", value: {}, message: /根节点必须是数组/ },
    { name: "missing label", value: [{ resourcePath: "a.md" }], message: /label/ },
    { name: "non-array children", value: [{ label: "Work", children: {} }], message: /children 必须是数组/ },
    { name: "missing resource", value: [{ label: "Spec" }], message: /resourcePath/ },
    { name: "blank resource", value: [{ label: "Spec", resourcePath: "  " }], message: /resourcePath/ },
  ])("rejects $name instead of dropping data", ({ value, message }) => {
    expect(() => parseFavoritesDocument(value)).toThrow(/^dsh-fav-explorer: /);
    expect(() => parseFavoritesDocument(value)).toThrow(message);
  });
});

describe("favorite expansion", () => {
  it("flattens nested leaves with deterministic keys and keeps their source nodes", () => {
    const document = parseFavoritesDocument([
      {
        label: "Work",
        children: [
          { label: "Docs", children: [{ label: "Spec", resourcePath: "docs/spec.md", icon: "book" }] },
          { label: "Task", resourcePath: "tasks/current.md" },
        ],
      },
    ]);

    const rows = flattenFavorites(document);

    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({
      key: "0/0/0",
      indexes: [0, 0, 0],
      index: 0,
      label: "Spec",
      resourcePath: "docs/spec.md",
      groups: ["Work", "Docs"],
    });
    expect(rows[1]).toMatchObject({
      key: "0/1",
      indexes: [0, 1],
      index: 1,
      groups: ["Work"],
    });
    const docs = document[0];
    if (docs === undefined || !isFavoritesGroup(docs)) throw new Error("expected group");
    const nested = docs.children[0];
    if (nested === undefined || !isFavoritesGroup(nested)) throw new Error("expected nested group");
    expect(rows[0]?.node).toBe(nested.children[0]);
    expect(rows[0]?.node.icon).toBe("book");
  });
});

describe("favorite append", () => {
  it("creates missing nested groups at the end and preserves a missing relative resource literally", () => {
    const document = parseFavoritesDocument([{ label: "Existing", children: [] }]);

    const result = appendFavorite(document, {
      group: " Work / Docs ",
      label: "Spec",
      resourcePath: "../missing/spec.md",
    });

    expect(result.added).toBe(true);
    expect(result.document).toEqual([
      { label: "Existing", children: [] },
      {
        label: "Work",
        children: [
          { label: "Docs", children: [{ label: "Spec", resourcePath: "../missing/spec.md" }] },
        ],
      },
    ]);
    expect(result.item).toEqual({ label: "Spec", resourcePath: "../missing/spec.md" });
    expect(document).toEqual([{ label: "Existing", children: [] }]);
  });

  it("deduplicates an exact label and resource pair only inside its destination group", () => {
    const existing = { label: "Spec", resourcePath: "docs/spec.md", icon: "book" };
    const document = parseFavoritesDocument([
      { label: "Work", children: [existing] },
      { label: "Personal", children: [] },
    ]);

    const duplicate = appendFavorite(document, {
      group: "Work",
      label: "Spec",
      resourcePath: "docs/spec.md",
    });
    expect(duplicate).toEqual({ document, item: existing, added: false });

    const elsewhere = appendFavorite(document, {
      group: "Personal",
      label: "Spec",
      resourcePath: "docs/spec.md",
    });
    expect(elsewhere.added).toBe(true);
  });

  it("rejects empty group segments and a leaf that blocks a required group", () => {
    expect(() => appendFavorite([], { group: "Work//Docs", label: "A", resourcePath: "a.md" }))
      .toThrow(/组路径不能为空/);
    expect(() => appendFavorite(
      [{ label: "Work", resourcePath: "work.md" }],
      { group: "Work/Docs", label: "A", resourcePath: "a.md" },
    )).toThrow(/同名收藏项占用/);
  });

  it("allows a group and a favorite with the same label and traverses the group", () => {
    const document = parseFavoritesDocument([
      {
        label: "Container",
        children: [
          { label: "Same", children: [] },
          { label: "Same", resourcePath: "leaf.md" },
        ],
      },
    ]);

    const result = appendFavorite(document, { group: "Container/Same", label: "New", resourcePath: "new.md" });

    expect(result.added).toBe(true);
    expect(flattenFavorites(result.document).map(row => row.resourcePath)).toEqual(["new.md", "leaf.md"]);
  });
});
