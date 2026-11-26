/**
 * Build the standalone preview page.
 *
 *   node scripts/preview.mjs --out ../../temp/pg-console-preview
 *
 * The output is two files, `index.html` and `assets.js`, with React bundled in.
 * Everything is local on purpose: the page has to work from `file://` and from a
 * bare static server, with no network and no host. The host's semantic tokens are
 * copied into the page for the same reason the tab reads them — the preview has
 * to paint the surface the tab paints on, or the screenshot is of a different
 * product.
 */
import { build } from "esbuild";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { scssTextPlugin } from "./scss-plugin.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const packageRoot = join(here, "..");

/** Where the page goes when `--out` is not given. */
const DEFAULT_OUT = join(packageRoot, "..", "..", "temp", "pg-console-preview");

/**
 * Read the output directory from the command line.
 * @param argv - process arguments.
 * @returns the absolute output directory.
 */
function readOutDir(argv) {
  const index = argv.indexOf("--out");
  const value = index === -1 ? undefined : argv[index + 1];
  return value === undefined ? DEFAULT_OUT : resolve(process.cwd(), value);
}

/**
 * The page shell.
 *
 * The token block mirrors the host's desktop theme: light on `:root`, dark on
 * `body[data-ds-dark-theme]`. The console's own palette lives in the compiled
 * SCSS and is not duplicated here.
 * @returns the HTML text.
 */
function pageHtml() {
  return `<!doctype html>
<html lang="zh">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>PG 控制台预览</title>
<style>
  html, body, #root {
    height: 100%;
    margin: 0;
  }
  body {
    --dsh-content-font-size: 13px;
    --dsh-code-font-size: 11px;
    background: var(--dsw-alias-bg-base, #fff);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  }
  :root {
    --dsw-alias-bg-base: #ffffff;
    --dsw-alias-bg-layer-2: #ffffff;
    --dsw-alias-label-primary: #0f1115;
    --dsw-alias-label-secondary: #61666b;
    --dsw-alias-label-tertiary: #81858c;
    --dsw-alias-border-l2: #0000001a;
  }
  body[data-ds-dark-theme] {
    --dsw-alias-bg-base: #151517;
    --dsw-alias-bg-layer-2: #2c2c2e;
    --dsw-alias-label-primary: #f9fafb;
    --dsw-alias-label-secondary: #cfd3d6;
    --dsw-alias-label-tertiary: #adb2b8;
    --dsw-alias-border-l2: #ffffff1f;
  }
  .pgc-theme-toggle {
    margin-top: 0;
  }
</style>
</head>
<body>
<div id="root"></div>
<script src="./assets.js"></script>
</body>
</html>
`;
}

const outDir = readOutDir(process.argv);
await mkdir(outDir, { recursive: true });

const result = await build({
  entryPoints: [join(packageRoot, "src", "client", "preview-entry.tsx")],
  bundle: true,
  absWorkingDir: packageRoot,
  format: "iife",
  platform: "browser",
  target: "es2022",
  minify: true,
  write: false,
  legalComments: "none",
  jsx: "automatic",
  plugins: [scssTextPlugin()],
  logLevel: "silent",
  define: { "process.env.NODE_ENV": '"production"' },
});

const output = result.outputFiles?.[0];
if (output === undefined) throw new Error("esbuild produced nothing for the preview entry");

await writeFile(join(outDir, "assets.js"), output.text, "utf8");
await writeFile(join(outDir, "index.html"), pageHtml(), "utf8");
process.stdout.write(`${join(outDir, "index.html")}\n`);
