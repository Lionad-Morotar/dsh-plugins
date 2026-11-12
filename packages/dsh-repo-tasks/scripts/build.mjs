/**
 * Build the shipped `lib/` tree.
 *
 * The Harness loads both halves straight out of the installed package and never
 * runs a build step, so `lib/` is a committed product and this script is the only
 * thing that writes it.
 *
 *   lib/index.js    Host half, plain ESM (Node imports it directly).
 *   lib/client.js   Browser half, wrapped in the loader's `load({id, factory})`.
 *
 * Unlike the terminal dock this package has no lazy chunk: the header action is
 * one small surface, so a single client artifact carries the whole half. The
 * ModuleLoader wrapper is identical to the dock's, including the `boot` hand-over,
 * because the client half will need injected services the moment it renders UI.
 */
import { build } from "esbuild";
import { gzipSync } from "node:zlib";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cssTextPlugin } from "./css-plugin.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const packageRoot = join(here, "..");
const libRoot = join(packageRoot, "lib");

const PACKAGE_ID = "dsh-repo-tasks";

/**
 * Platform modules the host seeds for a third-party client bundle: React itself
 * and the shared primitive kits. Bundling any of them would ship a second React
 * and break every hook in the page.
 */
const CLIENT_EXTERNALS = [
  "react",
  "react/jsx-runtime",
  "react-dom",
  "@deepseek-ai/dsh-client-ui-primitives",
  "@deepseek-ai/dsh-client-locale",
  "@deepseek-ai/dsh-client-ui-conversation",
];

/**
 * The ModuleLoader wrapper for the client artifact.
 *
 * `window.__ModuleLoader__.load` accepts `{id, factory}`; the entry is the one
 * place the factory's `require` is reachable, so the wrapper ends with the
 * `boot` hand-over the client half will use to receive injected services.
 *
 * The bundle text is inserted verbatim and deliberately not re-indented: the
 * minified code may contain multi-line template literals, and padding every line
 * would inject that padding into the string itself.
 * @param id - module-table id (the package name).
 * @param code - bundled CJS text.
 * @returns the script text the browser evaluates.
 */
function wrap(id, code) {
  return `window.__ModuleLoader__.load({
  id: ${JSON.stringify(id)},
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
${code}
module.exports.boot?.(require);
    return module.exports.default ?? module.exports;
  }
});
`;
}

/**
 * Bundle one entry. The halves differ in module system and getting this wrong is
 * a boot failure, not a warning: the host half is imported by Node from an ESM
 * package, while the client half is evaluated by the browser as a classic script
 * inside the factory. The host half stays unminified so the committed output
 * remains readable evidence of what `src/` produced.
 * @param entry - entry file path.
 * @param format - "esm" for the host half, "cjs" for the client half.
 * @param options - externals and minification overrides.
 * @returns the bundled text.
 */
async function bundle(entry, format, { external = [], minify = false } = {}) {
  const host = format === "esm";
  const result = await build({
    entryPoints: [entry],
    bundle: true,
    format,
    platform: host ? "node" : "browser",
    target: "node20",
    minify,
    write: false,
    sourcemap: false,
    legalComments: "none",
    external,
    logLevel: "silent",
    plugins: [cssTextPlugin()],
  });
  const output = result.outputFiles?.[0];
  if (output === undefined) throw new Error(`esbuild produced nothing for ${entry}`);
  return output.text;
}

await rm(libRoot, { recursive: true, force: true });
await mkdir(libRoot, { recursive: true });

await writeFile(join(libRoot, "index.js"), await bundle(join(packageRoot, "src", "index.ts"), "esm"), "utf8");

const client = await bundle(join(packageRoot, "src", "client", "index.ts"), "cjs", {
  external: CLIENT_EXTERNALS,
  minify: true,
});
await writeFile(join(libRoot, "client.js"), wrap(PACKAGE_ID, client), "utf8");

const written = ["index.js", "client.js"];
const sizes = await Promise.all(
  written.map(async file => {
    const bytes = await readFile(join(libRoot, file));
    return `${file.padEnd(22)} ${String(bytes.length).padStart(9)} B  ${(gzipSync(bytes).length / 1024).toFixed(1)} KB gzip`;
  }),
);
process.stdout.write(`${written.length} files\n${sizes.join("\n")}\n`);
