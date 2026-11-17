/**
 * Build the shipped `lib/` tree.
 *
 * The Harness serves the client half straight out of the installed package
 * (`exports["./client"]`) and never runs a build step, so `lib/` is a build
 * product that is committed, and this script is the only thing that writes it.
 *
 *   lib/index.js             Host half, plain ESM (Node imports it directly).
 *   lib/client.js            Browser half, CJS wrapped in a ModuleLoader factory.
 *   lib/client.detail.js     Lazy chunk: the diff body, comment threads, palette.
 *   lib/client.highlight.js  Lazy chunk: the language router and the catalogue.
 *   lib/client.styles.js     Lazy chunk: the view's stylesheet, fetched on mount.
 *   lib/client.lang-*.js     Lazy chunk: one grammar block each, shared sources.
 *
 * The split is the tab's cost model. `client.js` is parsed on every page boot
 * whether or not the review tab is ever opened, so it may not carry the language
 * catalogue (74 rows), a grammar, or the detail's rows and comment cards. The
 * detail rides in `client.detail.js`, fetched when a pull is selected; the
 * catalogue rides in `client.highlight.js`, fetched when the first diff opens,
 * and the grammar of the file being reviewed is a further fetch. The panel's
 * stylesheet rides in `client.styles.js`, fetched on first mount: every rule
 * in it is scoped under the view root, so it is weight a booting page cannot
 * spend. A reader who never opens a review pays for none of it.
 *
 * The host half stays unminified so the committed output remains readable
 * evidence of what `src/` produced; only the browser halves pay for
 * minification, and the startup one is the one with a size budget.
 *
 * With `--check` nothing is written: the build runs into memory and the script
 * exits non-zero when the committed `lib/` differs from what `src/` produces.
 * That flag is the only defence against a stale committed product, which is a
 * real failure mode here because profiles never rebuild.
 */
import { build } from "esbuild";
import { createRequire } from "node:module";
import { gzipSync } from "node:zlib";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import {
  assertBatchIds,
  assertLanguageChunkMarkers,
  assertLanguageChunkSet,
  buildLanguageChunks,
  languageChunkIds,
  languagesOfChunk,
} from "dsh-text-languages/build/lang-chunks.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const packageRoot = join(here, "..");
const libRoot = join(packageRoot, "lib");
const require = createRequire(join(packageRoot, "package.json"));
const manifest = require(join(packageRoot, "package.json"));

/** Host-half platform packages: the Harness install provides its own copies. */
const HOST_EXTERNALS = ["@deepseek-ai/*"];

/** Platform modules the host seeds for a third-party client bundle. */
const CLIENT_EXTERNALS = ["react", "react/jsx-runtime", "react-dom", "@deepseek-ai/dsh-client-ui-primitives"];

/**
 * Startup-bundle budget. `client.js` is evaluated on every page boot whether or
 * not the tab is ever opened, so growth here is a cost every user pays.
 *
 * 48KB is roughly twice what the frame plus the whole-file diff layout needs;
 * the ceiling is there to catch a dependency creeping into the startup half (a
 * renderer, a charting library, a parser), not to be approached. When a slice
 * needs more, the answer is a lazy chunk, not a bigger number.
 */
const CLIENT_MAX_BYTES = 48 * 1024;

/** The detail chunk's name; must match `DETAIL_CHUNK` in src/client/detail.ts. */
const DETAIL_CHUNK = "client.detail.js";

/** The view stylesheet chunk's name; must match `STYLES_CHUNK` in src/client/styles-face.ts. */
const STYLES_CHUNK = "client.styles.js";

/** The catalogue chunk's name; must match `HIGHLIGHT_CHUNK` in src/client/highlight.ts. */
const HIGHLIGHT_CHUNK = "client.highlight.js";

/**
 * Gzipped ceiling for the catalogue chunk.
 *
 * It carries the 74-row language catalogue and the router, nothing else. The
 * ceiling leaves room for a few catalogue rows without letting an engine in:
 * the day a grammar lands here, this fails.
 */
const HIGHLIGHT_MAX_GZIP = 24 * 1024;

/**
 * Where the language chunk entries live.
 *
 * They come from `dsh-text-highlight`, the package this one shares with the
 * file explorer and the review map: the entries and the palette behind them
 * are one source, packaged once per consumer because a chunk is package-local.
 * The ids come from the catalogue, so a language added there cannot be
 * forgotten here.
 */
const LANG_ENTRY_DIR = join(dirname(require.resolve("dsh-text-highlight/package.json")), "src", "chunks");

/**
 * Literals that must survive bundling. The slot name and the view id are the
 * two halves of the registration the host keys on; if either drifts out of the
 * bundle the tab silently never appears, which no type check catches.
 */
const REQUIRED_LITERALS = ["conversation.view", "pr-review"];

/**
 * Symbols that must never reach the startup bundle.
 *
 * `@codemirror` is the editor and every grammar; `dockercompose` and
 * `jsx-tags` are catalogue rows nothing else names, so their presence is proof
 * the 74-row table arrived. Both belong to `client.highlight.js`, not to the
 * bundle every page parses.
 */
const STARTUP_BANNED = ["@codemirror", "dockercompose", "jsx-tags", "markdown_latex_combined"];

/**
 * The catalogue's own vocabulary, which proves `client.highlight.js` really
 * carries the table instead of an empty stub.
 */
const HIGHLIGHT_MARKERS = ["dockercompose", "jsx-tags", "markdown_latex_combined"];

/**
 * The ModuleLoader wrapper for one client artifact.
 *
 * `window.__ModuleLoader__.load` accepts `{id, factory}` plus an optional
 * `chunk` file name. A chunk's id stays the package name because the loader
 * keys it as `<id>/<chunk>`; only the entry may add the `boot` hand-over, which
 * is the one place the factory's `require` is reachable.
 *
 * The bundle text is inserted verbatim and deliberately NOT re-indented: the
 * minified code may contain multi-line template literals, and padding every
 * line would inject that padding into the string itself. esbuild emits a lone
 * default export as `module.exports.default`, hence the unwrap.
 * @param id - module-table id, the package name.
 * @param code - bundled CJS text.
 * @param options - `boot` adds the require hand-over, `chunk` marks a lazy chunk.
 * @returns the script text the browser evaluates.
 */
function wrap(id, code, { boot = false, chunk } = {}) {
  const handover = boot ? "\nmodule.exports.boot?.(require);" : "";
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
 * Bundle one entry. The halves differ in module system and getting this wrong
 * is a boot failure, not a warning: the host half is imported by Node from an
 * ESM package, while the client half is evaluated by the browser as a classic
 * script inside the factory.
 * @param entry - entry file path.
 * @param format - "esm" for the host half, "cjs" for the client half.
 * @param options - externals, minification.
 * @returns the bundled text.
 */
async function bundle(entry, format, { external = [], minify = false } = {}) {
  const host = format === "esm";
  const result = await build({
    entryPoints: [entry],
    bundle: true,
    // esbuild writes its source comments relative to this directory, so pinning
    // it keeps the committed bytes identical no matter where the build runs.
    absWorkingDir: packageRoot,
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
 * Assert the client half still carries the registration the host keys on and
 * fits its boot budget.
 *
 * Also asserts the two things that make the split real: the editor and the
 * language catalogue must not be in the bundle a page parses at boot, and the
 * startup half must still name the chunk it promises to fetch.
 * @param clientText - built `client.js`, wrapper included.
 * @throws when a literal is missing, a heavy dependency arrived, or the bundle
 *   is over budget.
 */
function assertClientHalf(clientText) {
  for (const literal of REQUIRED_LITERALS) {
    if (!clientText.includes(literal)) {
      throw new Error(`lib/client.js lost the literal ${literal}; the tab would never register`);
    }
  }
  if (!clientText.includes("__ModuleLoader__")) {
    throw new Error("lib/client.js is not wrapped in the ModuleLoader factory");
  }
  for (const symbol of STARTUP_BANNED) {
    if (clientText.includes(symbol)) {
      throw new Error(`lib/client.js contains ${symbol}; it belongs to ${HIGHLIGHT_CHUNK}`);
    }
  }
  if (!clientText.includes(`"${HIGHLIGHT_CHUNK}"`)) {
    throw new Error(`lib/client.js no longer names ${HIGHLIGHT_CHUNK}; a diff would fetch a file nobody built`);
  }
  if (!clientText.includes(`"${DETAIL_CHUNK}"`)) {
    throw new Error(`lib/client.js no longer names ${DETAIL_CHUNK}; a detail would fetch a file nobody built`);
  }
  if (!clientText.includes(`"${STYLES_CHUNK}"`)) {
    throw new Error(`lib/client.js no longer names ${STYLES_CHUNK}; a mount would fetch a file nobody built`);
  }
  // The detail's own vocabulary proves the split: these markers belong to the
  // chunk a selected pull fetches, not to the bundle every page parses.
  for (const symbol of ["line-threads", "comment-thread"]) {
    if (clientText.includes(symbol)) {
      throw new Error(`lib/client.js contains ${symbol}; it belongs to ${DETAIL_CHUNK}`);
    }
  }
  // The view layout's grid is the stylesheet chunk's own vocabulary: its
  // presence here would mean the panel's polish crept back into boot weight.
  if (clientText.includes("grid-template-areas")) {
    throw new Error(`lib/client.js contains grid-template-areas; it belongs to ${STYLES_CHUNK}`);
  }
  const bytes = Buffer.byteLength(clientText);
  if (bytes > CLIENT_MAX_BYTES) {
    throw new Error(`lib/client.js is ${bytes}B (> ${CLIENT_MAX_BYTES}B); the startup bundle blew its budget`);
  }
}

/**
 * Assert the detail chunk is the surface it claims.
 *
 * The markers are the chunk's own rendering vocabulary and its export names;
 * a stub or a foreign module would mount a detail that draws nothing.
 * @param text - built `client.detail.js`, wrapper included.
 * @throws when a marker is missing.
 */
function assertDetailChunk(text) {
  for (const marker of ["line-threads", "comment-thread", "comment-author", "ThreadList", "DiffBody", "insertReference", "prReferencePayload"]) {
    if (!text.includes(marker)) throw new Error(`${DETAIL_CHUNK} does not carry ${marker}; the detail surface is not inlined`);
  }
  if (!text.includes('"detail"')) {
    throw new Error(`${DETAIL_CHUNK} lost its renderer marker; the loader would refuse it`);
  }
}

/**
 * Assert the catalogue chunk is the file it claims.
 *
 * The marker is the catalogue's own vocabulary; the negative check is the
 * reason the split exists — a grammar in this chunk would mean the language
 * entry points were inlined instead of fetched.
 * @param text - built `client.highlight.js`, wrapper included.
 * @throws when a marker is missing or a grammar arrived.
 */
function assertHighlightChunk(text) {
  for (const marker of HIGHLIGHT_MARKERS) {
    if (!text.includes(marker)) throw new Error(`${HIGHLIGHT_CHUNK} does not carry ${marker}; the catalogue is not inlined`);
  }
  if (text.includes("@codemirror")) {
    throw new Error(`${HIGHLIGHT_CHUNK} contains @codemirror; grammars belong to the language chunks`);
  }
  // The artifact names are derived (`client.lang-<block>.js`), so the prefix is
  // what survives minification; the catalogue marker above proves the block table
  // behind it arrived.
  if (!text.includes("client.lang-")) {
    throw new Error(`${HIGHLIGHT_CHUNK} does not name a language chunk; the router would fetch nothing`);
  }
  const gzipped = gzipSync(Buffer.from(text, "utf8")).length;
  if (gzipped > HIGHLIGHT_MAX_GZIP) {
    throw new Error(`${HIGHLIGHT_CHUNK} is ${gzipped}B gzipped (> ${HIGHLIGHT_MAX_GZIP}B)`);
  }
}

/**
 * Assert the view stylesheet chunk is the sheet it claims.
 *
 * The grid marker is the layout only this sheet draws; the attribute and the
 * renderer marker are what the loader and the installer key on. A stub would
 * mount a panel with no polish and no error anywhere.
 * @param text - built `client.styles.js`, wrapper included.
 * @throws when a marker is missing.
 */
function assertViewStylesChunk(text) {
  for (const marker of ["grid-template-areas", "data-dsh-pr-review-view", "ensureViewStyles"]) {
    if (!text.includes(marker)) throw new Error(`${STYLES_CHUNK} does not carry ${marker}; the view stylesheet is not inlined`);
  }
  if (!text.includes('"view-styles"')) {
    throw new Error(`${STYLES_CHUNK} lost its renderer marker; the loader would refuse it`);
  }
}

/**
 * Assert the host half is a plugin object the Loader can mount.
 *
 * Imported for real rather than pattern-matched: the Loader calls `apply` on
 * this module, so a shape that only looks right in the text is the failure this
 * check exists to catch.
 * @param file - path to the written host half.
 * @throws when the module does not expose `{name, inject, apply}`.
 */
async function assertHostHalf(file) {
  const module = await import(pathToFileURL(file).href);
  const ok = typeof module.name === "string" && Array.isArray(module.inject) && typeof module.apply === "function";
  if (!ok) throw new Error("lib/index.js does not export {name, inject, apply}");
  if (module.name !== manifest.name) {
    throw new Error(`lib/index.js exports name ${module.name}, expected ${manifest.name}`);
  }
}

/**
 * Build every artifact and report sizes.
 *
 * With `--check` nothing is written and `lib/` is never deleted: the build runs
 * into memory and the script exits non-zero when the committed tree differs
 * byte-for-byte from what `src/` produces. The write path still starts from an
 * empty directory, because an artifact `src/` no longer produces would otherwise
 * survive forever; the check path reaches the same guarantee by comparing the
 * other direction too.
 * @param checkOnly - compare against the committed tree instead of writing it.
 */
async function main(checkOnly) {
  if (!checkOnly) {
    await rm(libRoot, { recursive: true, force: true });
    await mkdir(libRoot, { recursive: true });
  }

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

  const hostText = await bundle(join(packageRoot, "src", "index.ts"), "esm", { external: HOST_EXTERNALS });
  await emit("index.js", hostText);

  const client = await bundle(join(packageRoot, "src", "client", "entry.ts"), "cjs", {
    external: CLIENT_EXTERNALS,
    minify: true,
  });
  const clientText = wrap(manifest.name, client, { boot: true });
  await emit("client.js", clientText);
  assertClientHalf(clientText);

  const detail = await bundle(join(packageRoot, "src", "client", "detail-chunk.tsx"), "cjs", {
    external: CLIENT_EXTERNALS,
    minify: true,
  });
  const detailText = wrap(manifest.name, detail, { chunk: DETAIL_CHUNK });
  await emit(DETAIL_CHUNK, detailText);
  assertDetailChunk(detailText);

  const styles = await bundle(join(packageRoot, "src", "client", "styles-chunk.ts"), "cjs", {
    external: CLIENT_EXTERNALS,
    minify: true,
  });
  const stylesText = wrap(manifest.name, styles, { chunk: STYLES_CHUNK });
  await emit(STYLES_CHUNK, stylesText);
  assertViewStylesChunk(stylesText);

  const highlight = await bundle(join(packageRoot, "src", "client", "highlight-chunk.ts"), "cjs", {
    external: CLIENT_EXTERNALS,
    minify: true,
  });
  const highlightText = wrap(manifest.name, highlight, { chunk: HIGHLIGHT_CHUNK });
  await emit(HIGHLIGHT_CHUNK, highlightText);
  assertHighlightChunk(highlightText);

  const languageIds = await languageChunkIds();
  const languages = await buildLanguageChunks({
    ids: languageIds,
    entryDir: LANG_ENTRY_DIR,
    bundle: entry => bundle(entry, "cjs", { external: CLIENT_EXTERNALS, minify: true }),
    wrap: (code, file) => wrap(manifest.name, code, { chunk: file }),
  });
  for (const file of languages.written) await emit(file, languages.texts[file]);
  assertLanguageChunkSet({ ids: languageIds, emitted: languages.written });
  assertLanguageChunkMarkers({ emitted: languages.written, texts: languages.texts });

  // A batch entry carries a table keyed by language id, and the catalogue carries
  // the same list. They have to agree element for element: a language listed in
  // one and missing from the other mounts a monochrome surface with no error
  // anywhere, which is exactly the kind of gap nobody reports.
  for (const block of languageIds.filter(name => name.startsWith("batch-"))) {
    const expected = await languagesOfChunk(block);
    // Read the entry's source rather than importing it: this is a plain Node
    // script and the entry is TSX, which Node cannot load. The `ids` export is a
    // literal array, so parsing it here is exact rather than approximate.
    const source = await readFile(join(LANG_ENTRY_DIR, `${block}.tsx`), "utf8");
    const declared = /export const ids = \[([\s\S]*?)\] as const;/u.exec(source);
    if (declared === null) throw new Error(`${block}.tsx does not export an ids array`);
    const ids = [...declared[1].matchAll(/"([^"]+)"/gu)].map(match => match[1]);
    assertBatchIds({ block, ids, expected });
  }

  const written = ["index.js", "client.js", DETAIL_CHUNK, STYLES_CHUNK, HIGHLIGHT_CHUNK, ...languages.written];

  if (checkOnly) {
    const stale = [];
    for (const file of written) {
      const next = Buffer.from(produced.get(file) ?? "", "utf8");
      const committed = await readFile(join(libRoot, file)).catch(() => null);
      if (committed === null || !committed.equals(next)) stale.push(file);
    }
    // The reverse direction matters as much: an artifact src/ no longer produces
    // stays in the package forever if only the produced files are compared.
    for (const entry of await readdir(libRoot).catch(() => [])) {
      if (!written.includes(entry)) stale.push(`${entry} (present in lib/, not produced by src/)`);
    }
    if (stale.length > 0) {
      process.stderr.write(`lib/ is stale for: ${stale.join(", ")}\ncommit the rebuilt lib/ or the installed plugin runs the old code\n`);
      process.exitCode = 1;
      return;
    }
    process.stdout.write(`lib/ matches src/ (${String(written.length)} files)\n`);
    return;
  }

  await assertHostHalf(join(libRoot, "index.js"));

  const sizes = await Promise.all(
    written.map(async file => {
      const bytes = await readFile(join(libRoot, file));
      return `${file.padEnd(34)} ${String(bytes.length).padStart(9)} B  ${(gzipSync(bytes).length / 1024).toFixed(1)} KB gzip`;
    }),
  );
  process.stdout.write(`${written.length} files\n${sizes.join("\n")}\n`);
}

await main(process.argv.includes("--check"));
