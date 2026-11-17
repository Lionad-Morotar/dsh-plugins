import { afterEach, describe, expect, it, vi } from "vitest";

import { buildPackageTree, filterLocalScripts, nodeLabel, readCollapsed, splitLocalPackage, writeCollapsed } from "./tree.ts";

function pkg(pkgPath: string, scripts: string[] = ["build"], kind: "root" | "workspace" | "submodule" | "local" = "workspace") {
  return {
    pkgPath,
    kind,
    pm: kind === "local" ? ("shell" as const) : ("pnpm" as const),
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

describe("splitLocalPackage", () => {
  it("returns no local package and the input order unchanged when none is local", () => {
    const input = [pkg(".", ["dev"], "root"), pkg("packages/a")];

    const result = splitLocalPackage(input);

    expect(result.local).toBeUndefined();
    expect(result.packages.map((item) => item.pkgPath)).toEqual([".", "packages/a"]);
  });

  it("lifts the local package out of the list", () => {
    const input = [pkg(".", ["dev"], "root"), pkg(".dsh", ["migrate"], "local")];

    const result = splitLocalPackage(input);

    expect(result.local?.pkgPath).toBe(".dsh");
    expect(result.local?.kind).toBe("local");
    expect(result.packages.map((item) => item.pkgPath)).toEqual(["."]);
  });

  it("keeps only the first local package and leaves the rest in the list", () => {
    const input = [
      pkg(".", ["dev"], "root"),
      pkg(".dsh", ["migrate"], "local"),
      pkg(".dsh-extra", ["seed"], "local"),
    ];

    const result = splitLocalPackage(input);

    expect(result.local?.pkgPath).toBe(".dsh");
    expect(result.packages.map((item) => item.pkgPath)).toEqual([".", ".dsh-extra"]);
  });

  it("does not mutate or reorder the input array", () => {
    const input = [pkg(".dsh", ["migrate"], "local"), pkg(".", ["dev"], "root")];
    const snapshot = input.map((item) => item.pkgPath);

    const result = splitLocalPackage(input);

    expect(input.map((item) => item.pkgPath)).toEqual(snapshot);
    expect(result.packages).not.toBe(input);
    expect(result.packages.map((item) => item.pkgPath)).toEqual(["."]);
  });

  it("returns an empty list for an empty input", () => {
    const result = splitLocalPackage([]);
    expect(result.local).toBeUndefined();
    expect(result.packages).toEqual([]);
  });
});

describe("filterLocalScripts", () => {
  const local = pkg(".dsh", ["migrate", "seed"], "local");

  it("returns every entry for an empty query", () => {
    expect(filterLocalScripts(local, "")).toEqual(local.scripts);
    expect(filterLocalScripts(local, "   ")).toEqual(local.scripts);
  });

  it("matches the task name case-insensitively", () => {
    expect(filterLocalScripts(local, "MIG").map((entry) => entry.script)).toEqual(["migrate"]);
  });

  it("matches the command text", () => {
    expect(filterLocalScripts(local, "run seed").map((entry) => entry.script)).toEqual(["seed"]);
  });

  it("does not match on the synthetic package path", () => {
    // The local section renders no path badge, so a query for ".dsh" must not
    // keep every row: the user cannot see what they matched.
    expect(filterLocalScripts(local, ".dsh")).toEqual([]);
  });

  it("returns nothing for an undefined package", () => {
    expect(filterLocalScripts(undefined, "mig")).toEqual([]);
    expect(filterLocalScripts(undefined, "")).toEqual([]);
  });
});
