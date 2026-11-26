/**
 * Build the shipped `lib/` tree.
 *
 * The Harness loads both halves straight out of the installed package and never
 * runs a build step, so `lib/` is a committed product and this script is the only
 * thing that writes it.
 *
 *   lib/index.js             Host half, plain ESM (Node imports it directly).
 *   lib/client.js            Browser half: registration, header action, panel chrome.
 *   lib/client.compare.js    Lazy chunk: the comparison surface and its stylesheet.
 *
 * The split is not cosmetic. `client.js` is parsed on every page boot whether or
 * not the reader ever opens compare mode, so it may not carry a diff renderer;
 * the chunk is fetched through the loader's `require.async` the first time that
 * mode is entered. The loader only accepts a package-local chunk that declares
 * its own file name in a `chunk:` field, and it keys the chunk as
 * `<package>/<file>` — a chunk that registers under the package id alone would be
 * rejected as a duplicate factory.
 */
import { build } from "esbuild";
import { createRequire } from "node:module";
import { gzipSync } from "node:zlib";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const packageRoot = join(here, "..");
const libRoot = join(packageRoot, "lib");
const require = createRequire(join(packageRoot, "package.json"));
const manifest = require(join(packageRoot, "package.json"));

/** The package-local chunk name; must match `COMPARE_CHUNK` in src/client/compare/chunk-loader.ts. */
const COMPARE_CHUNK = "client.compare.js";

/** Raw-size ceiling for the chunk, in bytes. */
const COMPARE_CHUNK_BUDGET = 60 * 1024;

/**
 * Platform modules the host seeds for a third-party client bundle: React itself
 * and the shared primitive kit. Bundling either would ship a second React and
 * break every hook in the page.
 */
const CLIENT_EXTERNALS = ["react", "react/jsx-runtime", "react-dom", "@deepseek-ai/dsh-client-ui-primitives"];

/**
 * Host-half platform packages: the Harness install provides its own copy of
 * every `@deepseek-ai/*` module. Bundling one would ship a second Typert
 * protocol or Cordis `Service` class, and class identity is what the gateway
 * uses to find the service.
 */
const HOST_EXTERNALS = ["@deepseek-ai/*"];

/**
 * Markers that must never reach the startup bundle.
 *
 * They are the comparison surface's own markup: its root test id and the row
 * marker its diff renderer draws. If either shows up in `client.js`, the lazy
 * split has silently collapsed and every reader is paying for a diff renderer
 * they may never open. The chunk entry's factory name is deliberately not on this
 * list: the loader names it in its own validation error, which is entry-side code.
 */
const STARTUP_BANNED = ["compare-surface", "diff-hunk"];

/**
 * The ModuleLoader wrapper for one client artifact.
 *
 * `window.__ModuleLoader__.load` accepts `{id, factory}` plus an optional `chunk`
 * file name. A chunk's id stays the package name because the loader keys it as
 * `<id>/<chunk>`; only the entry may add the `boot` hand-over, which is the one
 * place the factory's `require` is reachable.
 *
 * The bundle text is inserted verbatim and deliberately not re-indented: the
 * minified code may contain multi-line template literals, and padding every line
 * would inject that padding into the string itself.
 * @param id - module-table id (the package name for every artifact).
 * @param code - bundled CJS text.
 * @param options - `boot` adds the require hand-over, `chunk` marks a lazy chunk.
 * @returns the script text the browser evaluates.
 */
function wrap(id, code, { boot = false, chunk } = {}) {
  const handover = boot ? "\n    // Hand the loader's `require` to the module's `boot` export.\n    if (typeof module.exports.boot === \"function\") module.exports.boot(require);" : "";
  const chunkField = chunk === undefined ? "" : `  chunk: ${JSON.stringify(chunk)},\n`;
  return `window.__ModuleLoader__.load({
  id: ${JSON.stringify(id)},
${chunkField}  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
${code}${handover}
    return module.exports.default ?? module.exports;
  }
});
`;
}

/**
 * Bundle one entry. The halves differ in module system and getting this wrong is
 * a boot failure, not a warning: the host half is imported by Node from an ESM
 * package, while the client halves are evaluated by the browser as classic
 * scripts inside a factory. The host half stays unminified so the committed
 * output remains readable evidence of what `src/` produced.
 * @param entry - entry file path.
 * @param format - "esm" for the host half, "cjs" for the client artifacts.
 * @param options - externals and minification.
 * @returns the bundled text.
 */
async function bundle(entry, format, { external = [], minify = false } = {}) {
  const host = format === "esm";
  const result = await build({
    entryPoints: [entry],
    bundle: true,
    format,
    platform: host ? "node" : "browser",
    target: "es2022",
    minify,
    write: false,
    legalComments: "none",
    external,
    jsx: "automatic",
    logLevel: "silent",
  });
  const output = result.outputFiles?.[0];
  if (output === undefined) throw new Error(`esbuild produced nothing for ${entry}`);
  return output.text;
}

/**
 * Fail the build when the two client artifacts drift apart.
 *
 * Three names have to agree and live in three files that cannot import each
 * other: the route table the entry fetches through, the `chunk:` field the chunk
 * script registers with, and the file this script emitted. The startup bundle
 * also may not contain the surface itself — that is the split's entire cost
 * model — and the chunk has to be small enough to fetch on a click.
 * @param entryText - built `client.js`.
 * @param chunkText - built chunk script.
 * @throws when a name, a boundary or the size budget is wrong.
 */
function assertArtifacts(entryText, chunkText) {
  if (!entryText.includes(`chunk:"${COMPARE_CHUNK}"`) && !entryText.includes(`chunk: "${COMPARE_CHUNK}"`)) {
    throw new Error(`client.js no longer names its lazy chunk ${COMPARE_CHUNK}; compare mode would fetch a file nobody built`);
  }
  for (const symbol of STARTUP_BANNED) {
    if (entryText.includes(symbol)) {
      throw new Error(`client.js contains ${symbol}; the comparison surface must stay in ${COMPARE_CHUNK}`);
    }
  }
  // The factory keeps its exported name through minification because it is a
  // property of `module.exports`; the diff markers are string literals in the
  // markup, so both survive and prove the chunk really holds the surface.
  if (!chunkText.includes("createCompareSurface") || !chunkText.includes("diff-hunk")) {
    throw new Error(`${COMPARE_CHUNK} does not look like it contains the comparison surface`);
  }
  const size = Buffer.byteLength(chunkText);
  if (size > COMPARE_CHUNK_BUDGET) {
    throw new Error(`${COMPARE_CHUNK} is ${String(size)} bytes, over the ${String(COMPARE_CHUNK_BUDGET)}-byte budget`);
  }
}

await rm(libRoot, { recursive: true, force: true });
await mkdir(libRoot, { recursive: true });

await writeFile(
  join(libRoot, "index.js"),
  await bundle(join(packageRoot, "src", "index.ts"), "esm", { external: HOST_EXTERNALS }),
  "utf8",
);

const client = await bundle(join(packageRoot, "src", "client", "entry.ts"), "cjs", {
  external: CLIENT_EXTERNALS,
  minify: true,
});
const entryText = wrap(manifest.name, client, { boot: true });
await writeFile(join(libRoot, "client.js"), entryText, "utf8");

const compare = await bundle(join(packageRoot, "src", "client", "compare", "chunk-entry.ts"), "cjs", {
  external: CLIENT_EXTERNALS,
  minify: true,
});
const chunkText = wrap(manifest.name, compare, { chunk: COMPARE_CHUNK });
await writeFile(join(libRoot, COMPARE_CHUNK), chunkText, "utf8");

assertArtifacts(entryText, chunkText);

const written = ["index.js", "client.js", COMPARE_CHUNK];
const sizes = await Promise.all(
  written.map(async file => {
    const bytes = await readFile(join(libRoot, file));
    return `${file.padEnd(20)} ${String(bytes.length).padStart(9)} B  ${(gzipSync(bytes).length / 1024).toFixed(1)} KB gzip`;
  }),
);
process.stdout.write(`${written.length} files\n${sizes.join("\n")}\n`);
