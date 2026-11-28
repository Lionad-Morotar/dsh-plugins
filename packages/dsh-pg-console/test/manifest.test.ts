/**
 * The package as the Loader receives it.
 *
 * Every field asserted here is one the host reads at mount time, and every one
 * of them fails silently when wrong: a `main` that disagrees with `exports["."]`
 * loads a different file than the one that ships, a patch path that does not
 * resolve leaves the row out of the tree, and a client bundle that is bare CJS
 * is rejected by the loader before `apply` ever runs.
 *
 * The build product is committed, so these are also the only guards against a
 * stale `lib/`. The suite runs after `build --check` in the package's `test`
 * script; running it alone against a missing `lib/` fails loudly on purpose.
 */
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { describe, expect, it } from "vitest";

import { HOST_VERSION } from "../src/shared.ts";

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8")) as Record<string, never> & {
  name: string;
  version: string;
  main: string;
  license: string;
  exports: Record<string, string>;
  files: string[];
  engines: { dsh: string };
  dsh: { client: { platform: string; inject: string[] }; bundle: { patch: string } };
};

/** Read a build product as text; a missing file is a failure, not an empty string. */
function product(relative: string): string {
  const file = join(packageRoot, relative);
  if (!existsSync(file)) throw new Error(`${relative} is missing; run \`node scripts/build.mjs\``);
  return readFileSync(file, "utf8");
}

describe("the package manifest", () => {
  it("points main and exports at the same host entry", () => {
    expect(manifest.main).toBe("./lib/index.js");
    expect(manifest.exports["."]).toBe("./lib/index.js");
  });

  it("exports the client half the loader fetches by subpath", () => {
    expect(manifest.exports["./client"]).toBe("./lib/client.js");
    expect(manifest.exports["./client"]).not.toBe(manifest.exports["."]);
  });

  it("declares the patch the bundle applies", () => {
    expect(manifest.dsh.bundle.patch).toBe("./cordis.patch.yml");
    expect(statSync(join(packageRoot, manifest.dsh.bundle.patch)).isFile()).toBe(true);
  });

  it("declares a web client half that waits for the workbench slot provider", () => {
    expect(manifest.dsh.client.platform).toBe("web");
    expect(manifest.dsh.client.inject).toEqual(["dsh-workbench-core"]);
  });

  it("pins the host range this row was built against", () => {
    expect(manifest.engines.dsh).toBe(">=0.2.1-rc.5 <0.3.0-0");
  });

  it("ships the build products, the patch and the vendored licences", () => {
    expect(manifest.files).toEqual(["lib", "cordis.patch.yml", "README.md", "VENDOR.md", "LICENSE", "LICENSE-WEBCOLA"]);
    expect(manifest.license).toBe("Apache-2.0");
  });

  it("keeps the Loader row keyed by the package name", () => {
    const patch = readFileSync(join(packageRoot, "cordis.patch.yml"), "utf8");
    expect(patch).toContain("id: pg-console");
    expect(patch).toContain(`name: '${manifest.name}'`);
  });

  it("reports a health version that matches the manifest", () => {
    // The host half is bundled and cannot read its own manifest at runtime, so
    // the constant is the source the health route reports; this is the guard
    // that keeps it from drifting when the package version moves.
    expect(HOST_VERSION).toBe(manifest.version);
  });
});

describe("the committed build products", () => {
  it("emits both halves non-empty", () => {
    expect(product("lib/index.js").trim().length).toBeGreaterThan(0);
    expect(product("lib/client.js").trim().length).toBeGreaterThan(0);
  });

  it("wraps the client half in a ModuleLoader factory", () => {
    const bundle = product("lib/client.js");
    expect(bundle).toContain("__ModuleLoader__");
    expect(bundle).toContain(JSON.stringify(manifest.name));
  });

  it("carries the registration and the compiled stylesheet", () => {
    // The slot literal and the view id are the two halves of the registration;
    // the theme attribute and the token prefix prove the SCSS was compiled and
    // inlined rather than dropped somewhere between src/ and lib/.
    const bundle = product("lib/client.js");
    expect(bundle).toContain("conversation.view");
    expect(bundle).toContain('"pg-console"');
    expect(bundle).toContain("data-ds-dark-theme");
    expect(bundle).toContain("--pgc-bg");
  });

  it("ships the REPL as a lazy chunk and keeps it out of the boot bundle", () => {
    // A chunk fetched under the wrong name renders nothing at all; the marker
    // is what makes the fetched file provably the panel.
    const entry = product("lib/client.js");
    const chunk = product("lib/client.repl.js");
    expect(entry).toContain("module.exports.boot?.(require)");
    expect(entry).not.toContain("data-pgc-sql");
    expect(chunk).toContain("data-pgc-sql");
    expect(chunk).toContain('chunk: "client.repl.js"');
  });

  it("ships the data grid as its own lazy chunk with its viewer registry", () => {
    // The grid and six viewers are only needed after a click. The marker proves
    // the panel stayed out of the boot bundle; the PG literal marker proves the
    // registry came along with the chunk rather than being dropped.
    const entry = product("lib/client.js");
    const chunk = product("lib/client.data.js");
    expect(entry).not.toContain("data-pgc-grid");
    expect(chunk).toContain("data-pgc-grid");
    expect(chunk).toContain("data-pgc-pg-literal");
    expect(chunk).toContain('chunk: "client.data.js"');
  });

  it("ships the editor as its own lazy chunk with CodeMirror inside it", () => {
    // The editor is the heaviest dependency in the package; putting it on the
    // boot path would cost every reader who never opens the tab. The marker
    // proves the panel stayed out of the boot bundle (its stylesheet does ride
    // along, because every panel's styles are inlined there), and CodeMirror's
    // own DOM class proves the chunk really bundled the library.
    const entry = product("lib/client.js");
    const chunk = product("lib/client.editor.js");
    expect(entry).not.toContain("data-pgc-editor-cm");
    expect(chunk).toContain("data-pgc-editor-cm");
    expect(chunk).toContain("cm-editor");
    expect(chunk).toContain('chunk: "client.editor.js"');
  });

  it("ships the performance panel as its own lazy chunk", () => {
    // The treemap and the statistics table are not on the boot path; the marker
    // proves the panel stayed out of the boot bundle and the chunk field proves
    // the artifact is the one the loader asks for.
    const entry = product("lib/client.js");
    const chunk = product("lib/client.perf.js");
    expect(entry).not.toContain("data-pgc-perf");
    expect(chunk).toContain("data-pgc-perf");
    expect(chunk).toContain('chunk: "client.perf.js"');
  });

  it("ships the schema graph as its own lazy chunk with webcola inside it", () => {
    // The layout engine is the reason this is a chunk at all: the boot bundle
    // carries the text tree, and the graph is fetched on the first switch. The
    // engine marker is a rendered attribute rather than a module name, because
    // minification strips identifiers while attributes survive.
    const entry = product("lib/client.js");
    const chunk = product("lib/client.schema.js");
    expect(entry).not.toContain("data-pgc-graph");
    expect(chunk).toContain("data-pgc-graph");
    expect(chunk).toContain("data-pgc-graph-minimap");
    expect(chunk).toContain('"webcola"');
    expect(chunk).toContain('chunk: "client.schema.js"');
  });

  it("exports a host half the Loader can mount", async () => {
    const module = (await import(pathToFileURL(join(packageRoot, "lib/index.js")).href)) as {
      name?: unknown;
      inject?: unknown;
      apply?: unknown;
    };
    expect(module.name).toBe(manifest.name);
    expect(Array.isArray(module.inject)).toBe(true);
    expect(typeof module.apply).toBe("function");
  });
});

describe("the vendored licence", () => {
  it("pins the source revision the row primitives came from", () => {
    const vendor = readFileSync(join(packageRoot, "VENDOR.md"), "utf8");
    expect(vendor).toContain("f5160a97e26adea5bd718c8f554c0975a1312bb7");
    expect(vendor).toContain("Apache-2.0");
  });

  it("ships the Apache-2.0 text", () => {
    const licence = readFileSync(join(packageRoot, "LICENSE"), "utf8");
    expect(licence).toContain("Apache License");
    expect(licence).toContain("Version 2.0");
  });

  it("ships the MIT text for the vendored layout engine", () => {
    // webcola is MIT: the notice must travel with the bundle that contains it.
    const licence = readFileSync(join(packageRoot, "LICENSE-WEBCOLA"), "utf8");
    expect(licence).toContain("The MIT License");
    expect(licence).toContain("Tim Dwyer");
  });
});
