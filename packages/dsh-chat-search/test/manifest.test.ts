/**
 * The package as the Loader receives it.
 *
 * Every field asserted here is one the host reads at mount time, and every one
 * of them fails silently when wrong: a `main` that disagrees with `exports["."]`
 * loads a different file than the one that ships, a patch path that does not
 * resolve leaves the row out of the tree, and a client bundle that is bare CJS
 * is rejected by the loader before `apply` ever runs. The build product is
 * committed, so these are also the only guards against a stale `lib/`.
 */
import { readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8"));

/** Read a build product as text; a missing file is a failure, not an empty string. */
function product(relative: string): string {
  return readFileSync(join(packageRoot, relative), "utf8");
}

describe("the package manifest", () => {
  it("points main and exports at the same host entry", () => {
    expect(manifest.main).toBe("lib/index.js");
    expect(manifest.exports["."]).toBe("./lib/index.js");
  });

  it("exports the client half the loader fetches by subpath", () => {
    // The loader resolves the browser half through `exports["./client"]`, never
    // through `main`, so the two entries must stay distinct files.
    expect(manifest.exports["./client"]).toBe("./lib/client.js");
    expect(manifest.exports["./client"]).not.toBe(manifest.exports["."]);
  });

  it("exports locale files and its own manifest", () => {
    // The host reads `package.json` for the row's metadata and the locale files
    // for the panel copy, both through the exports map rather than the filesystem.
    expect(manifest.exports["./locale/*.json"]).toBe("./locale/*.json");
    expect(manifest.exports["./package.json"]).toBe("./package.json");
  });

  it("declares the patch the bundle applies", () => {
    expect(manifest.dsh.bundle.patch).toBe("./cordis.patch.yml");
    expect(statSync(join(packageRoot, manifest.dsh.bundle.patch)).isFile()).toBe(true);
  });

  it("declares a web client half with no service prerequisites", () => {
    expect(manifest.dsh.client.platform).toBe("web");
    expect(manifest.dsh.client.inject).toEqual([]);
  });

  it("pins the host range this row was built against", () => {
    expect(manifest.engines.dsh).toBe(">=0.2.2-rc.3 <0.3.0-0");
  });

  it("ships the build products and the patch in the published file list", () => {
    // `files` decides what survives packing, so a directory missing here is a
    // package that installs without the half it needs.
    expect(manifest.files).toEqual(["lib", "locale", "cordis.patch.yml", "README.md", "LICENSE"]);
  });
});

describe("the committed build products", () => {
  it("emits both halves non-empty", () => {
    expect(product("lib/index.js").trim().length).toBeGreaterThan(0);
    expect(product("lib/client.js").trim().length).toBeGreaterThan(0);
  });

  it("wraps the client half in a ModuleLoader factory", () => {
    // The loader accepts only `{id, factory}` and keys its module table on the
    // id, so a bundle that lost the wrapper mounts nothing and says nothing.
    const bundle = product("lib/client.js");
    expect(bundle).toContain("__ModuleLoader__");
    expect(bundle).toContain(JSON.stringify(manifest.name));
  });

  it("keeps the host half unminified", () => {
    // The gateway derives a Remote method's descriptor from the running
    // function's parameter names, so a minified host half turns every call into
    // `gateway/arguments-invalid`. Exported names surviving is the cheap signal.
    const host = product("lib/index.js");
    expect(host).toContain("apply");
    expect(host).toContain("dsh-chat-search");
  });
});
