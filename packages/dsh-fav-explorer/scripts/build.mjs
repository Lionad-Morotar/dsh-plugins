import { build } from "esbuild";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const libRoot = join(packageRoot, "lib");

await rm(libRoot, { recursive: true, force: true });
await mkdir(libRoot, { recursive: true });

const result = await build({
  entryPoints: [join(packageRoot, "src", "index.ts")],
  bundle: true,
  format: "esm",
  platform: "node",
  target: "es2022",
  // Remote descriptors reflect parameter names at runtime.
  minify: false,
  write: false,
  legalComments: "none",
  external: ["@deepseek-ai/*"],
  logLevel: "silent",
});

const output = result.outputFiles?.[0];
if (output === undefined) throw new Error("esbuild produced no host bundle");
const destination = join(libRoot, "index.js");
await writeFile(destination, output.text, "utf8");
const bytes = await readFile(destination);
process.stdout.write(`1 file\nindex.js ${String(bytes.length)} B\n`);
