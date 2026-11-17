/**
 * Build the standalone preview page.
 *
 * The tab is normally only visible inside a DSH profile, which costs a plugin
 * install and a host restart to look at. This script produces a plain page that
 * renders the same view against the same committed fixtures, so the panel can
 * be opened in a browser and screenshotted with nothing else running.
 *
 *   node scripts/preview.mjs --out ../../temp/pr-review-preview
 *
 * The output is two files, `index.html` and `assets.js`, with React bundled in.
 * Everything is inlined or local on purpose: the page has to work from `file://`
 * and from a bare static server, with no network and no host.
 */
import { build } from "esbuild";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const packageRoot = join(here, "..");

/** Where the page goes when `--out` is not given. */
const DEFAULT_OUT = join(packageRoot, "..", "..", "temp", "pr-review-preview");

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
 * The view fills the viewport and the body carries the host's type scale, so a
 * screenshot of this page matches a screenshot of the real tab. `#root` is a
 * flex column because the view itself sizes to its container. The semantic
 * tokens are copied from the host theme so the panel paints the same surface it
 * sits on; without them the view would fall back to its own palette and stop
 * being a faithful preview.
 * @returns the HTML text.
 */
function pageHtml() {
  return `<!doctype html>
<html lang="zh">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Gitee PR 预览</title>
<style>
  html, body {
    margin: 0;
    height: 100%;
    --dsh-content-font-size: 14px;
    --dsh-code-font-size: 11px;
    /* The preview has no composer; the view reserves space for one on the host. */
    --dsh-composer-height: 0px;
  }
  :root {
    --dsw-alias-bg-base: #ffffff;
    --dsw-alias-bg-layer-1: #ffffff;
    --dsw-alias-bg-layer-2: #f4f5f6;
    --dsw-alias-bg-layer-3: #eaeef2;
    --dsw-alias-label-primary: #0f1115;
    --dsw-alias-label-secondary: #61666b;
    --dsw-alias-label-tertiary: #81858c;
    --dsw-alias-label-caption: #81858c;
    --dsw-alias-border-l1: #0000000d;
    --dsw-alias-border-l2: #0000001a;
    --dsw-alias-accent-primary: #1a7f37;
    --dsw-alias-brand-primary: #0969da;
    --dsw-alias-state-warning-primary: #9a6700;
    --dsw-alias-state-error-primary: #cf222e;
    --dsw-alias-state-success-primary: #1a7f37;
    --dsw-alias-state-business-primary: #0550ae;
    --dsw-alias-state-warn-primary: #9a6700;
    --dsw-alias-label-on-color: #ffffff;
  }
  body[data-ds-dark-theme] {
    --dsw-alias-bg-base: #151517;
    --dsw-alias-bg-layer-1: #1c1c1e;
    --dsw-alias-bg-layer-2: #2c2c2e;
    --dsw-alias-bg-layer-3: #30363d;
    --dsw-alias-label-primary: #f9fafb;
    --dsw-alias-label-secondary: #cfd3d6;
    --dsw-alias-label-tertiary: #adb2b8;
    --dsw-alias-label-caption: #adb2b8;
    --dsw-alias-border-l1: #ffffff14;
    --dsw-alias-border-l2: #ffffff1f;
    --dsw-alias-accent-primary: #3fb950;
    --dsw-alias-brand-primary: #58a6ff;
    --dsw-alias-state-warning-primary: #d29922;
    --dsw-alias-state-error-primary: #f85149;
    --dsw-alias-state-success-primary: #3fb950;
    --dsw-alias-state-business-primary: #79c0ff;
    --dsw-alias-state-warn-primary: #d29922;
    --dsw-alias-label-on-color: #ffffff;
  }
  body {
    background: var(--dsw-alias-bg-base);
    color: var(--dsw-alias-label-primary);
    font-family: ui-sans-serif, system-ui, sans-serif;
  }
  #root {
    display: flex;
    flex-direction: column;
    height: calc(100% - 30px);
  }
  /* The tab strip replica stands in for the host's conversation header when a
     state wires the unread badge; the view's height chain shrinks by the
     strip's 35px content plus its 1px rule. */
  body[data-preview-tabs] #root {
    height: calc(100% - 78px);
  }
  #tabstrip {
    /* The host's header sits below the window's title bar; the badge overhangs
       the tab's top-right corner into that space. The replica needs the same
       headroom or the page edge clips the badge's upper half. */
    margin-top: 12px;
    padding: 10px 28px 0 20px;
    background: var(--dsw-alias-bg-layer-1);
    border-bottom: 1px solid var(--dsw-alias-border-l1);
  }
  #tabstrip [data-conversation-tabs] {
    display: flex;
    flex-wrap: wrap;
    gap: 32px;
  }
  #tabstrip button[role="tab"] {
    --dsh-tab-hit-inline: 10px;
    position: relative;
    box-sizing: border-box;
    min-height: 35px;
    margin: -10px calc(-1 * var(--dsh-tab-hit-inline)) 0;
    padding: 10px var(--dsh-tab-hit-inline) 9px;
    border: none;
    background: transparent;
    font-family: inherit;
    font-size: 13px;
    line-height: 16px;
    font-weight: 500;
    color: var(--dsw-alias-label-tertiary);
    cursor: pointer;
  }
  #tabstrip button[role="tab"]::after {
    content: "";
    position: absolute;
    right: var(--dsh-tab-hit-inline);
    bottom: -1px;
    left: var(--dsh-tab-hit-inline);
    height: 2px;
    border-radius: 2px;
    background: transparent;
  }
  #tabstrip button[aria-selected="true"] {
    color: var(--dsw-alias-state-business-primary);
  }
  #tabstrip button[aria-selected="true"]::after {
    background: var(--dsw-alias-state-business-primary);
  }
  #tabstrip [class*="tabLabel"] {
    display: block;
    max-width: 88px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  #chrome {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    height: 30px;
    padding: 0 12px;
    box-sizing: border-box;
    border-top: 1px solid rgb(128 128 128 / 20%);
  }
  #theme-toggle {
    padding: 2px 9px;
    border: 1px solid rgb(128 128 128 / 45%);
    border-radius: 5px;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 11px;
    opacity: 0.6;
    cursor: pointer;
  }
  #theme-toggle:hover {
    opacity: 1;
  }
</style>
</head>
<body>
<div id="tabstrip" hidden>
  <div class="tabs_replica">
    <div class="viewTabs_replica" role="tablist" data-conversation-tabs>
      <button type="button" role="tab" aria-selected="false" class="tab_replica"><span class="tabLabel_replica">对话</span></button>
      <button type="button" role="tab" aria-selected="false" class="tab_replica"><span class="tabLabel_replica">文件</span></button>
      <button type="button" role="tab" aria-selected="false" class="tab_replica"><span class="tabLabel_replica">Git</span></button>
      <button type="button" role="tab" aria-selected="false" class="tab_replica"><span class="tabLabel_replica">分支对比</span></button>
      <button type="button" role="tab" aria-selected="true" class="tab_replica tabActive_replica"><span class="tabLabel_replica">Gitee PR</span></button>
      <button type="button" role="tab" aria-selected="false" class="tab_replica"><span class="tabLabel_replica">架构</span></button>
      <button type="button" role="tab" aria-selected="false" class="tab_replica"><span class="tabLabel_replica">本地评审</span></button>
    </div>
  </div>
</div>
<div id="root"></div>
<div id="chrome"><button type="button" id="theme-toggle" data-testid="theme-toggle">theme</button></div>
<script src="./assets.js"></script>
</body>
</html>
`;
}

const outDir = readOutDir(process.argv);

const result = await build({
  entryPoints: [join(packageRoot, "src", "client", "preview.tsx")],
  bundle: true,
  format: "iife",
  platform: "browser",
  target: "es2022",
  jsx: "automatic",
  minify: true,
  write: false,
  legalComments: "none",
  logLevel: "silent",
  // React is bundled rather than left external: the page has to run with no host
  // and no module loader to resolve it.
  define: { "process.env.NODE_ENV": '"production"' },
});

const output = result.outputFiles?.[0];
if (output === undefined) throw new Error("preview: esbuild produced no bundle");

await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "assets.js"), output.text, "utf8");
await writeFile(join(outDir, "index.html"), pageHtml(), "utf8");

const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;
process.stdout.write(`preview: wrote ${outDir}\n  index.html\n  assets.js  ${kb(Buffer.byteLength(output.text))}\n`);