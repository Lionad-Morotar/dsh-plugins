import { build } from "esbuild";
import { createRequire } from "node:module";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const libRoot = join(packageRoot, "lib");
const require = createRequire(join(packageRoot, "package.json"));
const manifest = require(join(packageRoot, "package.json"));

function wrapClient(id, code) {
  return `window.__ModuleLoader__.load({
  id: ${JSON.stringify(id)},
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
${code}
module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
`;
}

async function bundle(entry, format, external = []) {
  const host = format === "esm";
  const result = await build({
    entryPoints: [entry],
    bundle: true,
    format,
    platform: host ? "node" : "browser",
    target: "es2022",
    // Remote descriptors reflect host parameter names at runtime.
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

await rm(libRoot, { recursive: true, force: true });
await mkdir(libRoot, { recursive: true });

await writeFile(
  join(libRoot, "index.js"),
  await bundle(join(packageRoot, "src", "index.ts"), "esm", ["@deepseek-ai/*"]),
  "utf8",
);
const client = await bundle(join(packageRoot, "src", "client", "entry.ts"), "cjs");
if (/(?:require\(["']node:|from\s+["']node:)/.test(client)) {
  throw new Error("client bundle contains a Node platform import");
}
await writeFile(join(libRoot, "client.js"), wrapClient(manifest.name, client), "utf8");

const written = ["index.js", "client.js"];
const sizes = await Promise.all(written.map(async file => {
  const bytes = await readFile(join(libRoot, file));
  return `${file.padEnd(16)} ${String(bytes.length).padStart(8)} B`;
}));
process.stdout.write(`${written.length} files\n${sizes.join("\n")}\n`);
