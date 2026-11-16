/**
 * Build the shipped `lib/` tree.
 *
 * The Harness serves the client half straight out of the installed package
 * (`exports["./client"]`) and never runs a build step, so `lib/` is a build
 * product that is committed, and this script is the only thing that writes it.
 *
 *   lib/index.js   Host half, plain ESM (Node imports it directly).
 *   lib/client.js  Browser half, CJS wrapped in a ModuleLoader factory.
 *
 * The platform modules stay external: the loader seeds React, React DOM and the
 * host's UI primitives for every bundle, and shipping a second copy of React
 * would break hooks across the plugin boundary. The client half renders nothing
 * yet, but the entry it will grow renders against the page's copy, so the
 * externals stay declared rather than added later under time pressure.
 */
import { build } from "esbuild";
import { createRequire } from "node:module";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const packageRoot = join(here, "..");
const libRoot = join(packageRoot, "lib");
const require = createRequire(join(packageRoot, "package.json"));
const manifest = require(join(packageRoot, "package.json"));

/** Modules the host's frozen seed table provides; never bundle them. */
const PLATFORM_MODULES = [
  "react",
  "react/jsx-runtime",
  "react-dom",
  "react-dom/client",
  "@deepseek-ai/dsh-client-ui-primitives",
];

/**
 * Host-half platform packages: the Harness install provides its own copy of
 * every `@deepseek-ai/*` module. Bundling one would ship a second Typert
 * protocol or Cordis `Service` class, and class identity is what the gateway
 * uses to find the service.
 */
const HOST_MODULES = ["@deepseek-ai/*"];

/**
 * The ModuleLoader wrapper for the client half.
 *
 * `window.__ModuleLoader__.load` accepts only `{id, factory}` and the id must
 * equal the package name, because the loader keys its module table on it. The
 * factory must return the plugin object `{name, inject, apply}`; an IIFE result
 * is rejected at mount. The bundle text is inserted verbatim and deliberately not
 * re-indented: minified code may contain multi-line template literals, and
 * padding every line would inject that padding into the string itself.
 */
function wrap(id, code) {
  return `window.__ModuleLoader__.load({
  id: ${JSON.stringify(id)},
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
${code}
    return module.exports.default ?? module.exports;
  }
});
`;
}

/**
 * Bundle one entry to text.
 *
 * @param entry - absolute path of the TypeScript entry.
 * @param format - `esm` for the host half, `cjs` for the loader-wrapped client half.
 * @param external - module ids left for the host to resolve.
 * @returns the emitted text.
 */
async function bundle(entry, format, external = []) {
  const host = format === "esm";
  const result = await build({
    entryPoints: [entry],
    bundle: true,
    format,
    platform: host ? "node" : "browser",
    target: "es2022",
    // The gateway builds a Remote method's descriptor by reading the running
    // function's parameter names, so minified identifiers turn every call into
    // `gateway/arguments-invalid`. Client code travels inside the ModuleLoader
    // wrapper and has no such reflection contract, so it stays minified.
    minify: !host,
    write: false,
    legalComments: "none",
    external,
    logLevel: "silent",
  });
  const output = result.outputFiles?.[0];
  if (output === undefined) throw new Error(`esbuild produced nothing for ${entry}`);
  return output.text;
}

async function main() {
  await rm(libRoot, { recursive: true, force: true });
  await mkdir(libRoot, { recursive: true });

  await writeFile(
    join(libRoot, "index.js"),
    await bundle(join(packageRoot, "src", "index.ts"), "esm", HOST_MODULES),
    "utf8",
  );

  const client = await bundle(join(packageRoot, "src", "client", "entry.ts"), "cjs", PLATFORM_MODULES);
  await writeFile(join(libRoot, "client.js"), wrap(manifest.name, client), "utf8");

  const written = ["index.js", "client.js"];
  const sizes = await Promise.all(
    written.map(async file => {
      const bytes = await readFile(join(libRoot, file));
      return `${file.padEnd(16)} ${String(bytes.length).padStart(8)} B`;
    }),
  );
  process.stdout.write(`${written.length} files\n${sizes.join("\n")}\n`);
}

await main();
