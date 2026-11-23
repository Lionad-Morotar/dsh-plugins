/**
 * Build the shipped `lib/` tree.
 *
 * The Harness serves the client half straight out of the installed package
 * (`exports["./client"]`) and never runs a build step, so `lib/` is a build
 * product that is committed, and this script is the only thing that writes it.
 *
 *   lib/index.js            Host half, plain ESM.
 *   lib/client.js           Entry, wrapped so the loader sees a factory.
 *   lib/client.<family>.js  One lazy chunk per renderer family, same wrapper.
 *
 * The wrapper is not cosmetic: `window.__ModuleLoader__` accepts only
 * `{id, factory}`, and a chunk's id must be `<package>/<file name>` or the
 * loader refuses to register it. The entry additionally gets a `boot(require)`
 * handover, because a bundle's top level runs before the factory and only the
 * factory can reach the loader's `require` (needed for `require.async` and the
 * seeded React instance).
 *
 * The renderers themselves are not in this package: `src/client/chunks/*.tsx`
 * re-export surfaces from `dsh-preview-viewers`, and esbuild inlines them here.
 * That split is why this script still owns the artifact names, the size budgets
 * and the licence banner: they describe the files this package ships, not the
 * sources they were assembled from.
 *
 * The Draco decoder is embedded here, not fetched at runtime: three's
 * DRACOLoader resolves it through `new URL(..., import.meta.url)`, which cannot
 * work in a plugin served from a versioned asset route. The inlining itself
 * lives in the shared package's build helper (build/draco-plugin.mjs), so every
 * package that bundles a Draco-capable chunk gets the same treatment; what stays
 * here is the payload resolution, which must read the same `three` esbuild
 * inlines — the shared package's, since that is where the sources live.
 */
import { build } from "esbuild";
import { createRequire } from "node:module";
import { gzipSync } from "node:zlib";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { dracoDefines, dracoPlugin, loadDracoPayloads } from "dsh-preview-viewers/build/draco-plugin.mjs";
import { loadPdfWorkerPayload, pdfDefines, pdfWorkerPlugin } from "dsh-preview-viewers/build/pdf-worker-plugin.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const packageRoot = join(here, "..");
const libRoot = join(packageRoot, "lib");
const require = createRequire(join(packageRoot, "package.json"));
const manifest = require(join(packageRoot, "package.json"));

/**
 * Renderer families, each one lazy chunk. Mirrors the shared src/formats.ts.
 *
 * Deliberately the whole catalogue rather than `familiesFor("sidebar")`: this
 * package carries a chunk for every family the shared package can draw, so the
 * chunk table means "what this plugin can render" and the catalogue's `claims`
 * means "what this surface should offer". The entry registers only the three
 * the sidebar claims, which leaves `client.image.js` and `client.pdf.js`
 * unreachable at runtime. That is the accepted cost of keeping one invariant
 * here and in dsh-fs-explorer instead of two surface-parameterised ones; the
 * bytes sit on disk unloaded (the loader fetches a chunk only when a
 * registration asks for it), and a family that gains a sidebar claim later
 * finds its chunk already built.
 */
const CHUNKS = ["scene3d", "raster", "cad", "image", "pdf"];

/**
 * Reserved URL the never-fetched Draco decoder paths resolve against.
 *
 * three's DRACOLoader builds those URLs at module scope; a CJS bundle has no
 * import.meta, so they only have to be constructible. The host is `.invalid` by
 * convention: it can never resolve, which is the point.
 */
const DRACO_RESERVED_URL = "https://dsh-preview-more.invalid/client.js";

/**
 * Platform modules the Harness install provides to the host half.
 *
 * Bundling one would ship a second `cordis` `Service` class and a second Typert
 * protocol next to the installed copies. Service discovery and the Remote
 * markers both key on the modules the host already loaded, so the host half
 * resolves them at runtime like every other host-side row in this repo.
 */
const HOST_EXTERNALS = ["@deepseek-ai/*"];

/**
 * Assert the chunk list still covers every family the catalogue declares.
 *
 * The catalogue decides the families and `entry.ts` derives its registration
 * from it, so a family added there but not here would register a renderer whose
 * chunk was never built: the entry would load a 404 and the preview would sit on
 * its loading state forever. Catching it here turns that into a build failure.
 *
 * The catalogue is read out of the shared package rather than imported: this is
 * a plain Node script, and importing a TypeScript module here would need a loader
 * the build does not otherwise have. Resolving it through the package name keeps
 * the path out of this script's assumptions.
 * @throws when the two disagree.
 */
async function assertChunksCoverCatalogue() {
  const source = await readFile(require.resolve("dsh-preview-viewers/formats.ts"), "utf8");
  const declared = [...source.matchAll(/family:\s*"([a-zA-Z0-9]+)"/gu)].map((match) => match[1]);
  const families = [...new Set(declared)];
  const missing = families.filter((family) => !CHUNKS.includes(family));
  const extra = CHUNKS.filter((chunk) => !families.includes(chunk));
  if (missing.length === 0 && extra.length === 0) return;
  const problems = [
    ...missing.map((family) => `formats.ts declares ${family} but CHUNKS does not build it`),
    ...extra.map((chunk) => `CHUNKS builds ${chunk} but formats.ts declares no such family`),
  ];
  throw new Error(`chunk list and format catalogue disagree:\n  ${problems.join("\n  ")}`);
}

/**
 * Gzipped size ceilings per emitted file.
 *
 * The route transfers these gzipped, so that is the number a reader pays. The
 * ceiling is what keeps "add one format" from quietly turning every model
 * preview into a multi-megabyte download.
 */
/**
 * Attribution appended to every emitted bundle.
 *
 * esbuild's legalComments only carries comments that the library itself marked
 * and placed in the code it ships. Several dependencies here keep their license
 * in a sibling file instead, which leaves the distributed artifact silent about
 * them. This banner names every third-party component that can end up inside a
 * chunk, with a pointer to the full texts, so no artifact is redistributed
 * without its notices.
 */
const LICENSE_BANNER = [
  "/*! dsh-preview-more | MIT",
  " * Bundles third-party code: three.js and utif (MIT),",
  " * dxf-viewer (MPL-2.0), Google Draco and pdf.js (Apache-2.0).",
  " * Full license texts: see THIRD-PARTY-NOTICES.md in this package.",
  " */",
].join("\n");

const SIZE_BUDGETS = {
  "client.js": 24 * 1024,
  // three plus the inlined Draco decoder: the floor for a real mesh viewport.
  "client.scene3d.js": 520 * 1024,
  // utif is 83 KB of the raw 90 KB; the rest is this plugin's own code.
  "client.raster.js": 40 * 1024,
  // dxf-viewer carries its own three scene.
  "client.cad.js": 560 * 1024,
  // No engine: the browser decodes these itself, so the chunk is the surface.
  "client.image.js": 40 * 1024,
  // pdf.js main library plus its inlined worker.
  "client.pdf.js": 600 * 1024,
};

/**
 * The ModuleLoader wrapper shared by the entry and every chunk.
 *
 * The bundle text is inserted verbatim and deliberately not re-indented: a
 * minified bundle may contain multi-line template literals, and padding every
 * line would inject that padding into the string itself.
 * @param id - module-table id: the package name, or `<package>/<file>` for a chunk.
 * @param code - bundled CJS text.
 * @param options - `boot` adds the `require` handover for the entry.
 * @returns the script text the browser evaluates.
 */
function wrap(id, code, { boot = false } = {}) {
  const handover = boot ? "\nmodule.exports.boot(require);" : "";
  return `window.__ModuleLoader__.load({
  id: ${JSON.stringify(id)},
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
${code}${handover}
    return module.exports.default ?? module.exports;
  }
});
`;
}

/**
 * Bundle one entry to minified text.
 * @param entry - absolute entry path.
 * @param format - `esm` for the Node host half, `cjs` for the browser halves.
 * @param external - specifiers left to the platform (React, virtual modules).
 * @param loader - esbuild loader overrides, e.g. text files.
 * @param plugins - esbuild plugins, e.g. the Draco or pdf.js worker virtual module.
 * @param define - extra compile-time overrides for one family's engine.
 * @returns minified bundle text.
 */
async function bundle(entry, format, { external = [], loader = {}, plugins = [], define = {} } = {}) {
  const result = await build({
    entryPoints: [entry],
    bundle: true,
    format,
    platform: format === "esm" ? "node" : "browser",
    target: "es2022",
    minify: true,
    write: false,
    // "eof" keeps the @license blocks third-party code ships, collected at the
    // end of the file. Stripping them would redistribute MIT, Apache-2.0 and
    // MPL-2.0 code with the notices removed, which is not ours to do. The full
    // texts also live in THIRD-PARTY-NOTICES.md; this keeps them beside the code
    // they cover. "eof" alone is not enough: a library whose license lives in a
    // separate LICENSE file rather than a marked comment inside the source
    // contributes nothing, so each bundle also gets the banner below.
    legalComments: "eof",
    banner: { js: LICENSE_BANNER },
    external,
    loader,
    plugins,
    jsx: "automatic",
    // The Draco/three overrides come from the shared build helper: they exist
    // for the inlined decoder and for three's module-scope decoder URLs, and a
    // second package bundling the same surfaces needs the identical pair. The
    // Node-env fold is this build's own.
    define: {
      "process.env.NODE_ENV": JSON.stringify("production"),
      ...dracoDefines(DRACO_RESERVED_URL),
      ...define,
    },
    logLevel: "silent",
  });
  const output = result.outputFiles?.[0];
  if (output === undefined) throw new Error(`esbuild produced nothing for ${entry}`);
  return output.text;
}

/**
 * Build every artifact and report sizes.
 *
 * With `--check` nothing is written: the build runs into memory and the script
 * exits non-zero when the committed `lib/` differs from what `src/` produces.
 * That flag is the only defence against a stale committed product, which is a
 * real failure mode here because profiles never rebuild: a plugin installed from
 * a commit whose `lib/` lags its `src/` activates the old code.
 * @param checkOnly - compare against the committed tree instead of writing it.
 */
async function main(checkOnly) {
  await assertChunksCoverCatalogue();
  if (!checkOnly) {
    await rm(libRoot, { recursive: true, force: true });
    await mkdir(libRoot, { recursive: true });
  }

  const written = [];
  /** Artifacts held in memory while only comparing. */
  const produced = new Map();

  /** Write one artifact, or keep it in memory when only comparing. */
  const emit = async (file, text) => {
    if (checkOnly) {
      produced.set(file, text);
      return;
    }
    await writeFile(join(libRoot, file), text, "utf8");
  };

  await emit("index.js", await bundle(join(packageRoot, "src", "index.ts"), "esm", { external: HOST_EXTERNALS }));
  written.push("index.js");

  // React is a platform module the loader seeds: bundling it would ship a second
  // React and break every hook in the bodies.
  const client = await bundle(join(packageRoot, "src", "client", "entry.ts"), "cjs", { external: ["react", "react/jsx-runtime"] });
  await emit("client.js", wrap(manifest.name, client, { boot: true }));
  written.push("client.js");

  // The payloads are resolved from the shared package, because that is where
  // esbuild resolves `three` for these chunks: the sources live in
  // dsh-preview-viewers, so its `three` is what gets inlined. Resolving through
  // this package's own `require` would work only while both declare the same
  // range, and would silently embed a decoder from a different three than the
  // loader calling it the first time they drift.
  const viewersRequire = createRequire(require.resolve("dsh-preview-viewers/package.json"));
  const payloads = await loadDracoPayloads((specifier) => viewersRequire.resolve(specifier));
  // The worker has to come from the same pdfjs-dist the main library is bundled
  // from, for the same reason the Draco payload does: two halves of one message
  // protocol cannot be allowed to drift apart at the next upgrade.
  const pdfWorker = await loadPdfWorkerPayload((specifier) => viewersRequire.resolve(specifier));
  for (const family of CHUNKS) {
    const code = await bundle(join(packageRoot, "src", "client", "chunks", `${family}.tsx`), "cjs", {
      external: ["react", "react/jsx-runtime"],
      plugins: [
        ...(family === "scene3d" ? [dracoPlugin(payloads)] : []),
        ...(family === "pdf" ? [pdfWorkerPlugin(pdfWorker)] : []),
      ],
      define: family === "pdf" ? pdfDefines() : {},
    });
    const file = `client.${family}.js`;
    await emit(file, wrap(`${manifest.name}/${file}`, code));
    written.push(file);
  }

  /**
   * Compare each emitted file's gzipped size against its ceiling.
   *
   * Both paths run this. The numbers only ever regress through a change someone
   * then commits, so a check that fires only during a manual build would let the
   * regression past the very gate that exists to catch it.
   * @returns one message per file over budget.
   */
  const overBudget = async () => {
    const over = [];
    for (const [file, budget] of Object.entries(SIZE_BUDGETS)) {
      const bytes = await readFile(join(libRoot, file));
      const gzipped = gzipSync(bytes).length;
      if (gzipped > budget) over.push(`${file}: ${String(gzipped)} B gzipped, budget ${String(budget)} B`);
    }
    return over;
  };

  if (checkOnly) {
    const stale = [];
    for (const file of written) {
      const next = produced.get(file) ?? "";
      const committed = await readFile(join(libRoot, file), "utf8").catch(() => null);
      if (committed !== next) stale.push(file);
    }
    // The reverse direction matters as much: a chunk src/ no longer produces
    // stays in the package forever if only the produced files are compared.
    for (const entry of await readdir(libRoot)) {
      if (!written.includes(entry)) stale.push(`${entry} (present in lib/, not produced by src/)`);
    }
    if (stale.length > 0) {
      process.stderr.write(`lib/ is stale for: ${stale.join(", ")}\ncommit the rebuilt lib/ or the installed plugin runs the old code\n`);
      process.exitCode = 1;
      return;
    }
    const over = await overBudget();
    if (over.length > 0) {
      process.stderr.write(`over size budget:\n  ${over.join("\n  ")}\n`);
      process.exitCode = 1;
      return;
    }
    process.stdout.write(`lib/ matches src/ (${String(written.length)} files), every file within budget\n`);
    return;
  }

  const sizes = await Promise.all(
    written.map(async (file) => {
      const bytes = await readFile(join(libRoot, file));
      return `${file.padEnd(22)} ${String(bytes.length).padStart(9)} B`;
    }),
  );
  process.stdout.write(`${written.length} files\n${sizes.join("\n")}\n`);

  // The budgets are part of the product, not a wish: a chunk that grows past
  // its ceiling means a reader who opens one model downloads something nobody
  // asked for. Gzipped, because that is what the route actually transfers.
  const over = await overBudget();
  if (over.length > 0) {
    process.stderr.write(`over size budget:\n  ${over.join("\n  ")}\n`);
    process.exitCode = 1;
  }
}

await main(process.argv.includes("--check"));
