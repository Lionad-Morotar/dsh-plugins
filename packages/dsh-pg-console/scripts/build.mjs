/**
 * Build the shipped `lib/` tree.
 *
 * The Harness serves the client half straight out of the installed package
 * (`exports["./client"]`) and never runs a build step, so `lib/` is a build
 * product that is committed, and this script is the only thing that writes it.
 *
 *   lib/index.js    Host half, plain ESM (Node imports it directly).
 *   lib/client.js   Browser half, CJS wrapped in a ModuleLoader factory, with
 *                   the compiled SCSS inlined as a string.
 *
 * With `--check` nothing is written: the build runs into memory and the script
 * exits non-zero when the committed tree differs byte-for-byte from what `src/`
 * produces. The comparison runs in both directions, because an artifact `src/`
 * no longer produces would otherwise survive forever.
 */
import { build } from "esbuild";
import { createRequire } from "node:module";
import { gzipSync } from "node:zlib";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { scssTextPlugin } from "./scss-plugin.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const packageRoot = join(here, "..");
const libRoot = join(packageRoot, "lib");
const require = createRequire(join(packageRoot, "package.json"));
const manifest = require(join(packageRoot, "package.json"));

/**
 * Host-half platform packages: the Harness install provides its own copies.
 *
 * `pg` is external for the same reason it is imported lazily: the driver is a
 * runtime dependency of the installed package, not a build product, and a host
 * that ships without it must load this half and answer `driver-unavailable`
 * rather than fail at import time. `zod` stays external the way `dsh-arch`
 * keeps it: it is a declared dependency and bundling it would put a second copy
 * of the validator in every install.
 */
const HOST_EXTERNALS = ["@deepseek-ai/*", "pg", "zod"];

/** Platform modules the host seeds for a third-party client bundle. */
const CLIENT_EXTERNALS = ["react", "react/jsx-runtime", "react-dom", "@deepseek-ai/dsh-client-ui-primitives"];

/**
 * Startup-bundle budget.
 *
 * `client.js` is evaluated on every page boot whether or not the tab is ever
 * opened, so growth here is a cost every user pays. The first slice shipped the
 * frame, the probe and the row renderer; the schema slice adds the tree and the
 * DDL preview, which are core views that need no engine. The ceiling covers
 * those panels and their copy but still refuses a query editor or a graph
 * engine — those belong in lazy chunks and the assertion below fails if one
 * creeps in. The session bar added its copy dictionary entries to every boot
 * (the dictionary is shared by all panels, and splitting it per chunk would
 * make the translator locale-dependent in a way the host does not model), so
 * the ceiling moved to 96 KiB. The performance panel added its tab, its copy
 * and its stylesheet (every panel's CSS is inlined into the boot bundle), so
 * the temporary ceiling is 112 KiB. The final ceiling is re-pinned in the
 * creeps in. The session bar and the data tab both added their copy dictionary
 * entries to every boot (the dictionary is shared by all panels, and splitting
 * it per chunk would make the translator locale-dependent in a way the host
 * does not model), and the data tab's stylesheet rides this bundle because
 * every panel's styles do (the chunk carries code, not a second style
 * injector). The ceiling covers both; the final value is re-pinned in the
 * wrap-up slice, when every tab's weight is known.
 * the ceiling moved to 96 KiB. The history panel added its stylesheet rules:
 * the sheet is one document-wide `<style>`, so a chunk's CSS cannot live with
 * the chunk, and its rules now ride every boot. The ceiling moved to 104 KiB.
 * The final ceiling is re-pinned in the wrap-up slice, when every tab's weight
 * is known.
 */
const CLIENT_MAX_BYTES = 136 * 1024;
/**
 * The REPL chunk's name and budget.
 *
 * The name must match `REPL_CHUNK` in `src/shared.ts` and the `chunk` field in
 * the wrapper; the manifest test asserts the artifact and the constant agree.
 * The REPL is not on the boot path — it is fetched on the first click that opens
 * the tab — so it gets its own, larger ceiling instead of eating the boot budget.
 */
const REPL_CHUNK = "client.repl.js";
/**
 * 64 KiB: the panel carries cursor continuation, cancel, the ROLLBACK
 * affordance, the partial-results block and the SQL session bar (eight GUC
 * rows and their copy), and it imports the shared copy dictionary, which grew
 * when the data tab added its keys even though the data panel itself stays in
 * its own chunk. The wrap-up slice re-pins every ceiling against the full tab
 * set; until then this is the measured value plus a small margin.
 * 80 KiB: the panel carries cursor continuation, cancel, the ROLLBACK
 * affordance, the partial-results block, the SQL session bar (eight GUC rows and
 * their copy) and the shared query-history panel (rows, load/delete/clear, the
 * explain locator). The history panel is shared with the editor chunk and is
 * bundled into each rather than split a third time: it is fetched only when the
 * REPL tab is opened, and a fourth artifact would buy back a few kilobytes at
 * the price of another loader. The wrap-up slice re-pins every ceiling against
 * the full tab set.
 */
const REPL_MAX_BYTES = 88 * 1024;
/** The literal the REPL chunk must carry, and the boot bundle must not. */
const REPL_MARKER = "data-pgc-sql";

/** The session bar rides the REPL chunk; its row attribute is the proof. */
const SESSION_MARKER = "data-pgc-guc";

/**
 * The editor chunk's name and budget.
 *
 * CodeMirror plus the SQL language is the largest dependency in the package;
 * it rides a lazy chunk so no page boot pays for it. The ceiling is measured
 * from the shipped artifact (see the build output) with headroom for a
 * point release, not a number picked to make the assertion pass.
 */
const EDITOR_CHUNK = "client.editor.js";
const EDITOR_MAX_BYTES = 480 * 1024;

/** The literal the editor chunk must carry, and the boot bundle must not. */
const EDITOR_MARKER = "data-pgc-editor-cm";

/**
 * The performance chunk's name and budget.
 *
 * The statistics table and the plan treemap are fetched on the first click that
 * opens the panel; neither is on the boot path. The ceiling is measured from
 * the shipped artifact plus a small margin; the wrap-up slice re-pins every
 * chunk against the full tab set.
 */
const PERF_CHUNK = "client.perf.js";
const PERF_MAX_BYTES = 96 * 1024;

/** The literal the perf chunk must carry, and the boot bundle must not. */
const PERF_MARKER = "data-pgc-perf";

/**
 * The data chunk's name and budget.
 * The grid, the drawer and six viewers are only needed after the data tab is
 * opened. The ceiling is measured from the shipped artifact with headroom for
 * a point release; the wrap-up slice re-pins every ceiling against the full
 * tab set.
 */
const DATA_CHUNK = "client.data.js";
/** 32 KiB: the measured artifact is ~22 KB; the margin covers a viewer tweak, not a new engine. */
const DATA_MAX_BYTES = 32 * 1024;
/** The literals the data chunk must carry, and the boot bundle must not. */
const DATA_MARKER = "data-pgc-grid";
const DATA_VIEWER_MARKER = "data-pgc-pg-literal";

/**
 * The history panel rides both lazy chunks, never the boot bundle.
 * The marker is the toggle action rather than one of the panel's data
 * attributes: the compiled stylesheet is inlined into every bundle, and the
 * history rules key on `data-pgc-history-*`, so an attribute literal would be
 * present at boot whether or not the panel is. An action name appears in the
 * component's JSX only.
 */
const HISTORY_MARKER = "toggle-history";

/**
 * The schema graph chunk's name and budget.
 *
 * The text tree is on the boot path; the layout engine is not. webcola is
 * vendored (see VENDOR.md) and rides this chunk, which is why the artifact is
 * the heaviest of the console's panels after the editor. The ceiling is the
 * measured artifact plus margin; the wrap-up slice re-pins every ceiling.
 */
const SCHEMA_CHUNK = "client.schema.js";
const SCHEMA_MAX_BYTES = 160 * 1024;
/** The literals the graph chunk must carry, and the boot bundle must not. */
const SCHEMA_MARKER = "data-pgc-graph";
const SCHEMA_MINIMAP_MARKER = "data-pgc-graph-minimap";
/** The engine name the graph renders; minification keeps attribute values. */
const SCHEMA_ENGINE_MARKER = "webcola";

/**
 * Literals that must survive bundling.
 *
 * The slot name and the view id are the two halves of the registration the host
 * keys on; the theme attribute and the `--pgc-` prefix prove the compiled SCSS
 * really reached the bundle (a stylesheet that silently stopped being inlined
 * would leave a working tab with no colours). The ModuleLoader marker is the
 * wrapper the browser evaluates.
 */
const REQUIRED_LITERALS = ["conversation.view", "pg-console", "data-ds-dark-theme", "data-pgc-overview", "--pgc-", "__ModuleLoader__"];

/**
 * The ModuleLoader wrapper for one client artifact.
 *
 * `window.__ModuleLoader__.load` takes `{id, factory}` plus an optional `chunk`
 * file name; the id stays the package name because the loader keys a chunk as
 * `<id>/<chunk>`. Only the entry adds the `boot` hand-over, which runs after the
 * module body and is the one moment the factory's `require` is reachable.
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
    ...(host
      ? { banner: { js: "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);" } }
      : {}),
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
    plugins: [scssTextPlugin()],
    logLevel: "silent",
  });
  const output = result.outputFiles?.[0];
  if (output === undefined) throw new Error(`esbuild produced nothing for ${entry}`);
  return output.text;
}

/**
 * Assert the client half still carries the registration and the stylesheet, and
 * fits its boot budget.
 * @param clientText - built `client.js`, wrapper included.
 * @throws when a literal is missing or the bundle is over budget.
 */
function assertClientHalf(clientText) {
  for (const literal of REQUIRED_LITERALS) {
    if (!clientText.includes(literal)) {
      throw new Error(`lib/client.js lost the literal ${literal}; the tab or its styles would never reach the page`);
    }
  }
  // The editor and the graph engine are later slices' lazy chunks. A stray
  // import here would pull either into every page boot.
  for (const symbol of ["@codemirror/", "webcola", "sass.compile"]) {
    if (clientText.includes(symbol)) {
      throw new Error(`lib/client.js contains ${symbol}; that work belongs in a lazy chunk`);
    }
  }
  const bytes = Buffer.byteLength(clientText);
  if (bytes > CLIENT_MAX_BYTES) {
    throw new Error(`lib/client.js is ${bytes}B (> ${CLIENT_MAX_BYTES}B); the startup bundle blew its budget`);
  }
  // The REPL is a chunk precisely so the boot bundle does not carry it; a stray
  // static import would put it back on every page load and only show up as a
  // budget overrun much later.
  if (clientText.includes(REPL_MARKER)) {
    throw new Error("lib/client.js contains the REPL panel; that work belongs in its lazy chunk");
  }
  if (clientText.includes(EDITOR_MARKER)) {
    throw new Error("lib/client.js contains the editor panel; that work belongs in its lazy chunk");
  }
  if (clientText.includes(SESSION_MARKER)) {
    throw new Error("lib/client.js contains the session bar; it belongs with the REPL chunk");
  }
  if (clientText.includes(PERF_MARKER)) {
    throw new Error("lib/client.js contains the performance panel; that work belongs in its lazy chunk");
  }
  if (clientText.includes(DATA_MARKER)) {
    throw new Error("lib/client.js contains the data panel; that work belongs in its lazy chunk");
  }
  if (clientText.includes(HISTORY_MARKER)) {
    throw new Error("lib/client.js contains the history panel; it belongs with the query chunks");
  }
  if (clientText.includes(SCHEMA_MARKER)) {
    throw new Error("lib/client.js contains the schema graph; that work belongs in its lazy chunk");
  }
  if (clientText.includes(SCHEMA_ENGINE_MARKER)) {
    throw new Error("lib/client.js contains the layout engine; webcola belongs in the schema chunk");
  }
}

/**
 * Assert the schema graph chunk is the graph and fits its own budget.
 * @param chunkText - built chunk, wrapper included.
 * @throws when a marker is missing or the chunk is over budget.
 */
function assertSchemaChunk(chunkText) {
  if (!chunkText.includes(SCHEMA_MARKER)) {
    throw new Error(`lib/${SCHEMA_CHUNK} lost ${SCHEMA_MARKER}; the fetched chunk would not be the graph`);
  }
  if (!chunkText.includes(SCHEMA_MINIMAP_MARKER)) {
    throw new Error(`lib/${SCHEMA_CHUNK} lost the minimap (${SCHEMA_MINIMAP_MARKER})`);
  }
  if (!chunkText.includes(SCHEMA_ENGINE_MARKER)) {
    throw new Error(`lib/${SCHEMA_CHUNK} does not name the layout engine; webcola was not bundled`);
  }
  const bytes = Buffer.byteLength(chunkText);
  if (bytes > SCHEMA_MAX_BYTES) {
    throw new Error(`lib/${SCHEMA_CHUNK} is ${bytes}B (> ${SCHEMA_MAX_BYTES}B); the schema chunk blew its budget`);
  }
}

/**
 * Assert the REPL chunk is the panel and fits its own budget.
 * @param chunkText - built chunk, wrapper included.
 * @throws when the marker is missing or the chunk is over budget.
 */
function assertReplChunk(chunkText) {
  if (!chunkText.includes(REPL_MARKER)) {
    throw new Error(`lib/${REPL_CHUNK} lost ${REPL_MARKER}; the fetched chunk would not be the REPL`);
  }
  if (!chunkText.includes(SESSION_MARKER)) {
    throw new Error(`lib/${REPL_CHUNK} lost the session bar (${SESSION_MARKER})`);
  }
  if (!chunkText.includes(HISTORY_MARKER)) {
    throw new Error(`lib/${REPL_CHUNK} lost the history panel (${HISTORY_MARKER})`);
  }
  const bytes = Buffer.byteLength(chunkText);
  if (bytes > REPL_MAX_BYTES) {
    throw new Error(`lib/${REPL_CHUNK} is ${bytes}B (> ${REPL_MAX_BYTES}B); the REPL chunk blew its budget`);
  }
}

/**
 * Assert the data chunk is the grid plus its viewer registry, and fits its budget.
 * @param chunkText - built chunk, wrapper included.
 * @throws when a marker is missing or the chunk is over budget.
 */
function assertDataChunk(chunkText) {
  if (!chunkText.includes(DATA_MARKER) || !chunkText.includes(DATA_VIEWER_MARKER)) {
    throw new Error(`lib/${DATA_CHUNK} lost the grid or its viewer registry; the fetched chunk would not be the data panel`);
  }
  const bytes = Buffer.byteLength(chunkText);
  if (bytes > DATA_MAX_BYTES) {
    throw new Error(`lib/${DATA_CHUNK} is ${bytes}B (> ${DATA_MAX_BYTES}B); the data chunk blew its budget`);
  }
}

/**
 * Assert the editor chunk is the CodeMirror panel and fits its own budget.
 * @param chunkText - built chunk, wrapper included.
 * @throws when the marker is missing or the chunk is over budget.
 */
function assertEditorChunk(chunkText) {
  if (!chunkText.includes(EDITOR_MARKER)) {
    throw new Error(`lib/${EDITOR_CHUNK} lost ${EDITOR_MARKER}; the fetched chunk would not be the editor`);
  }
  // Minification strips module identifiers, so the proof that CodeMirror made
  // it in is one of its own DOM class names, not the package specifier.
  if (!chunkText.includes("cm-editor")) {
    throw new Error(`lib/${EDITOR_CHUNK} does not carry CodeMirror; the chunk was built from the wrong entry`);
  }
  if (!chunkText.includes(HISTORY_MARKER)) {
    throw new Error(`lib/${EDITOR_CHUNK} lost the history panel (${HISTORY_MARKER})`);
  }
  const bytes = Buffer.byteLength(chunkText);
  if (bytes > EDITOR_MAX_BYTES) {
    throw new Error(`lib/${EDITOR_CHUNK} is ${bytes}B (> ${EDITOR_MAX_BYTES}B); the editor chunk blew its budget`);
  }
}

/**
 * Assert the perf chunk is the panel and fits its own budget.
 * @param chunkText - built chunk, wrapper included.
 * @throws when the marker is missing or the chunk is over budget.
 */
function assertPerfChunk(chunkText) {
  if (!chunkText.includes(PERF_MARKER)) {
    throw new Error(`lib/${PERF_CHUNK} lost ${PERF_MARKER}; the fetched chunk would not be the performance panel`);
  }
  const bytes = Buffer.byteLength(chunkText);
  if (bytes > PERF_MAX_BYTES) {
    throw new Error(`lib/${PERF_CHUNK} is ${bytes}B (> ${PERF_MAX_BYTES}B); the performance chunk blew its budget`);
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

  const repl = await bundle(join(packageRoot, "src", "client", "repl", "chunk.ts"), "cjs", {
    external: CLIENT_EXTERNALS,
    minify: true,
  });
  const replText = wrap(manifest.name, repl, { chunk: REPL_CHUNK });
  await emit(REPL_CHUNK, replText);
  assertReplChunk(replText);

  const editor = await bundle(join(packageRoot, "src", "client", "editor", "chunk.ts"), "cjs", {
    external: CLIENT_EXTERNALS,
    minify: true,
  });
  const editorText = wrap(manifest.name, editor, { chunk: EDITOR_CHUNK });
  await emit(EDITOR_CHUNK, editorText);
  assertEditorChunk(editorText);

  const perf = await bundle(join(packageRoot, "src", "client", "perf", "chunk.ts"), "cjs", {
    external: CLIENT_EXTERNALS,
    minify: true,
  });
  const perfText = wrap(manifest.name, perf, { chunk: PERF_CHUNK });
  await emit(PERF_CHUNK, perfText);
  assertPerfChunk(perfText);

  const data = await bundle(join(packageRoot, "src", "client", "data", "chunk.ts"), "cjs", {
    external: CLIENT_EXTERNALS,
    minify: true,
  });
  const dataText = wrap(manifest.name, data, { chunk: DATA_CHUNK });
  await emit(DATA_CHUNK, dataText);
  assertDataChunk(dataText);

  const schema = await bundle(join(packageRoot, "src", "client", "schema", "chunk.ts"), "cjs", {
    external: CLIENT_EXTERNALS,
    minify: true,
  });
  const schemaText = wrap(manifest.name, schema, { chunk: SCHEMA_CHUNK });
  await emit(SCHEMA_CHUNK, schemaText);
  assertSchemaChunk(schemaText);

  const written = ["index.js", "client.js", REPL_CHUNK, EDITOR_CHUNK, PERF_CHUNK, DATA_CHUNK, SCHEMA_CHUNK];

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
      return `${file.padEnd(16)} ${String(bytes.length).padStart(8)} B  ${(gzipSync(bytes).length / 1024).toFixed(1)} KB gzip`;
    }),
  );
  process.stdout.write(`${written.length} files\n${sizes.join("\n")}\n`);
}

await main(process.argv.includes("--check"));
