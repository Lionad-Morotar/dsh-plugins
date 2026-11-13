import { afterEach, describe, expect, it, vi } from "vitest";

import { buildPackageTree, nodeLabel, readCollapsed, writeCollapsed } from "./tree.ts";

function pkg(pkgPath: string, scripts: string[] = ["build"], kind: "root" | "workspace" | "submodule" = "workspace") {
  return {
    pkgPath,
    kind,
    pm: "pnpm" as const,
    scripts: scripts.map((script) => ({ script, command: `run ${script}` })),
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("buildPackageTree", () => {
  it("nests packages under their nearest ancestor package", () => {
    const tree = buildPackageTree([
      pkg(".", ["dev"], "root"),
      pkg("packages/a"),
      pkg("packages/a/sub"),
      pkg("packages/b"),
    ]);

    expect(tree?.pkgPath).toBe(".");
    expect(tree?.children.map((child) => child.pkgPath)).toEqual(["packages/a", "packages/b"]);
    expect(tree?.children[0]?.children.map((child) => child.pkgPath)).toEqual(["packages/a/sub"]);
  });

  it("synthesizes a root branch when the root package has no scripts", () => {
    const tree = buildPackageTree([pkg("packages/a")]);

    expect(tree?.pkgPath).toBe(".");
    expect(tree?.kind).toBe("root");
    expect(tree?.scripts).toEqual([]);
    expect(tree?.children.map((child) => child.pkgPath)).toEqual(["packages/a"]);
  });

  it("keeps a script-less submodule branch with children and prunes empty leaves", () => {
    const tree = buildPackageTree([
      pkg(".", ["dev"], "root"),
      pkg("vendor/mono", [], "submodule"),
      pkg("vendor/mono/packages/x"),
      pkg("packages/empty", []),
    ]);

    expect(tree?.children.map((child) => child.pkgPath)).toEqual(["vendor/mono"]);
    expect(tree?.children[0]?.children.map((child) => child.pkgPath)).toEqual(["vendor/mono/packages/x"]);
  });

  it("sorts children lexicographically at every level", () => {
    const tree = buildPackageTree([
      pkg(".", ["dev"], "root"),
      pkg("packages/z"),
      pkg("packages/a"),
      pkg("packages/a/n2"),
      pkg("packages/a/n1"),
    ]);

    expect(tree?.children.map((child) => child.pkgPath)).toEqual(["packages/a", "packages/z"]);
    expect(tree?.children[0]?.children.map((child) => child.pkgPath)).toEqual(["packages/a/n1", "packages/a/n2"]);
  });

  it("returns undefined when nothing is runnable", () => {
    expect(buildPackageTree([])).toBeUndefined();
    expect(buildPackageTree([pkg("packages/empty", [])])).toBeUndefined();
  });

  it("preserves the submodule kind for the badge", () => {
    const tree = buildPackageTree([pkg(".", ["dev"], "root"), pkg("packages/jump", ["build"], "submodule")]);

    expect(tree?.children[0]?.kind).toBe("submodule");
  });
});

describe("nodeLabel", () => {
  it("labels the root with the workspace directory name", () => {
    const tree = buildPackageTree([pkg(".", ["dev"], "root")]);
    expect(nodeLabel(tree!, "/Users/lionad/Github/dsh-plugins")).toBe("dsh-plugins");
  });

  it("labels members with their own directory name", () => {
    const tree = buildPackageTree([pkg(".", ["dev"], "root"), pkg("packages/dsh-jump", ["build"], "submodule")]);
    expect(nodeLabel(tree!.children[0]!, "/ws")).toBe("dsh-jump");
  });
});

describe("collapsed persistence", () => {
  function stubStorage(): Map<string, string> {
    const store = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => { store.set(key, value); },
    });
    return store;
  }

  it("round-trips collapsed paths per workspace", () => {
    stubStorage();
    writeCollapsed("/ws/a", new Set(["packages/a", "packages/b"]));
    writeCollapsed("/ws/b", new Set(["packages/z"]));

    expect([...readCollapsed("/ws/a")].sort()).toEqual(["packages/a", "packages/b"]);
    expect([...readCollapsed("/ws/b")]).toEqual(["packages/z"]);
  });

  it("reads an empty set for missing or corrupt storage values", () => {
    const store = stubStorage();
    expect(readCollapsed("/ws/missing")).toEqual(new Set());
    store.set("dsh-repo-tasks.collapsed:/ws/bad", "{not json");
    expect(readCollapsed("/ws/bad")).toEqual(new Set());
    store.set("dsh-repo-tasks.collapsed:/ws/mixed", JSON.stringify(["packages/a", 42, null]));
    expect([...readCollapsed("/ws/mixed")]).toEqual(["packages/a"]);
  });

  it("degrades to an empty set without localStorage", () => {
    vi.stubGlobal("localStorage", undefined);
    expect(readCollapsed("/ws/a")).toEqual(new Set());
    expect(() => { writeCollapsed("/ws/a", new Set(["x"])); }).not.toThrow();
  });
});
