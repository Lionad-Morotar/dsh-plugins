#!/usr/bin/env node
/**
 * Build one self-contained preview page for the comparison surface.
 *
 * The panel's compare mode lives in a lazy chunk (`lib/client.compare.js`) whose
 * factory only asks for `react` and `react/jsx-runtime`. That is the whole seam
 * this page has to reproduce: a `window.__ModuleLoader__` stub that keeps every
 * factory it is handed, a `require` that answers the chunk's externals from a
 * bundled vendor, and three mounts of `createCompareSurface` driven by fixtures
 * shaped like `src/host/compare/types.ts`.
 *
 * Two things cannot be read out of `lib/`:
 *
 * - The panel stylesheet. `lib/client.js` keeps `GIT_STYLES` as a string the
 *   entry only reaches when a panel mounts, and the minifier leaves it
 *   unreachable from outside, so the kit bundle re-exports it from source.
 * - The copy. The surface takes its strings as a prop, so the kit also carries
 *   `COMPARE_ZH` and the page builds `CompareViewStrings` from the real keys.
 *
 * Everything else is the built artifact, byte for byte: the page inlines
 * `lib/client.compare.js` and `lib/client.js` as-is and lets the stub run them.
 *
 * The host tokens are approximated for a light theme. Every one of them must
 * have a value: the two stylesheets mix them into `color-mix()`, and a missing
 * variable there resolves to `none` rather than to a fallback colour.
 *
 * `?width=700` swaps the stage for a 700px iframe. Media queries are evaluated
 * against the viewport, so `@media (max-width: 720px)` inside the surface can
 * only be exercised by a real frame; the copy handed to it is this document's
 * own serialized HTML, taken before anything mounts.
 *
 * Run it with node directly. No package script, no install:
 *
 *     node scripts/preview.mjs
 */
import { createRequire } from "node:module";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PACKAGE_ROOT = path.resolve(SCRIPT_DIR, "..");
const OUTPUT_DIR = path.join(PACKAGE_ROOT, "temp", "preview");
const OUTPUT_FILE = path.join(OUTPUT_DIR, "compare.html");

const CHUNK_FILE = path.join(PACKAGE_ROOT, "lib", "client.compare.js");
const ENTRY_FILE = path.join(PACKAGE_ROOT, "lib", "client.js");

const nodeRequire = createRequire(import.meta.url);

/**
 * The vendor half: the three React entry points the bundles ask for.
 *
 * `react-dom` is aliased to the `react-dom/client` namespace because the
 * surface itself never calls into it; only the panel entry does, for
 * `createPortal`, and the client namespace carries that export too.
 */
const VENDOR_ENTRY = [
  'import * as React from "react";',
  'import * as JSX from "react/jsx-runtime";',
  'import * as ReactDOM from "react-dom/client";',
  'window.__VENDOR__ = { react: React, jsx: JSX, "react-dom": ReactDOM, primitives: {} };',
].join("\n");

/** The kit half: the panel stylesheet and the surface's copy, from source. */
const KIT_ENTRY = [
  'export { GIT_STYLES } from "./src/client/styles.ts";',
  'export { COMPARE_ZH } from "./src/client/compare/copy.ts";',
].join("\n");

/**
 * Keep a script's text from ending its own element.
 *
 * `</script` closes the element wherever it appears, including inside a string
 * literal, so the two sequences that the HTML parser reacts to are escaped. Both
 * escapes are no-ops for the JavaScript that eventually runs.
 * @param text - the script source.
 * @returns the same source, safe to inline.
 */
function inlineScript(text) {
  return text.replace(/<\/script/giu, "<\\/script").replace(/<!--/gu, "<\\!--");
}

/**
 * Run one esbuild bundle and return its text.
 * @param options - the build options, minus the shared ones.
 * @returns the emitted JavaScript.
 */
async function bundle(options) {
  const esbuild = nodeRequire("esbuild");
  const result = await esbuild.build({
    bundle: true,
    write: false,
    platform: "browser",
    target: ["chrome110"],
    legalComments: "none",
    logLevel: "silent",
    ...options,
  });
  const [first] = result.outputFiles ?? [];
  if (first === undefined) throw new Error("esbuild emitted no output");
  return first.text;
}

/** Bundle React once, as a global the stub can hand to the chunk. */
function buildVendor() {
  return bundle({
    stdin: { contents: VENDOR_ENTRY, resolveDir: PACKAGE_ROOT, sourcefile: "preview-vendor.js", loader: "js" },
    format: "iife",
    minify: true,
    define: { "process.env.NODE_ENV": '"production"' },
  });
}

/** Bundle the panel stylesheet plus the surface copy, as `window.__KIT__`. */
function buildKit() {
  return bundle({
    stdin: { contents: KIT_ENTRY, resolveDir: PACKAGE_ROOT, sourcefile: "preview-kit.ts", loader: "ts" },
    format: "iife",
    globalName: "__KIT__",
    minify: false,
  });
}

/**
 * The loader stub.
 *
 * `load` keeps the factory under `spec.chunk ?? "entry"`, which is the key the
 * page mounts from: the chunk registers under `client.compare.js`, the panel
 * entry under `entry`.
 */
const LOADER_STUB = `
(function () {
  "use strict";
  var factories = Object.create(null);
  window.__PREVIEW_MODULES__ = factories;
  window.__ModuleLoader__ = {
    load: function (spec) {
      var key = spec && spec.chunk ? spec.chunk : "entry";
      factories[key] = spec.factory;
      return key;
    }
  };
})();
`;

/**
 * The page half: styles, fixtures, mounts.
 *
 * Written without template literals so this string can be embedded in the
 * template literal that assembles the page.
 */
const PAGE_SCRIPT = `
(function () {
  "use strict";

  // The surface reads the 720px query through window.matchMedia when its
  // resize handle is used, and a document without that API (jsdom, an older
  // host) would throw on the first pointer or key event. A static media list is
  // enough here: a real browser keeps its own implementation.
  if (typeof window.matchMedia !== "function") {
    window.matchMedia = function (query) {
      return {
        media: query,
        matches: false,
        onchange: null,
        addListener: function () {},
        removeListener: function () {},
        addEventListener: function () {},
        removeEventListener: function () {},
        dispatchEvent: function () {
          return false;
        }
      };
    };
  }

  // Narrow mode hands a pristine copy of this document to an iframe; see the
  // guard below. Nothing may be mounted or appended before it serializes.
  if (/[?&]width=/.test(window.location.search)) return;

  var VENDOR = window.__VENDOR__;
  var KIT = window.__KIT__;
  var FACTORIES = window.__PREVIEW_MODULES__;
  var React = VENDOR.react;
  var ReactDOM = VENDOR["react-dom"];

  // The panel appends its stylesheet on mount; the built entry keeps the string
  // unreachable, so the kit carries it from source.
  var panelStyle = document.createElement("style");
  panelStyle.setAttribute("data-preview-panel-styles", "");
  panelStyle.textContent = KIT.GIT_STYLES;
  document.head.append(panelStyle);

  // The chunk's externals. Nothing else may be asked for: a stub that quietly
  // returned undefined would turn a missing seam into an empty render.
  function requireStub(specifier) {
    if (specifier === "react") return VENDOR.react;
    if (specifier === "react/jsx-runtime") return VENDOR.jsx;
    if (specifier === "react-dom") return VENDOR["react-dom"];
    if (specifier === "react-dom/client") return VENDOR["react-dom"];
    if (specifier === "@deepseek-ai/dsh-client-ui-primitives") return VENDOR.primitives;
    throw new Error("preview: no stub for " + specifier);
  }
  requireStub.async = function (specifier) {
    var name = String(specifier).replace(/^\\.\\//, "");
    var factory = FACTORIES[name];
    if (factory === undefined) return Promise.reject(new Error("preview: unknown chunk " + specifier));
    try {
      return Promise.resolve(factory(requireStub));
    } catch (error) {
      return Promise.reject(error);
    }
  };

  // The panel entry registers itself too. It is not needed to render the
  // surface; running its factory proves the inlined bundle parses and boots
  // against the same stub.
  var entryStatus = { ok: false, error: null };
  if (typeof FACTORIES.entry === "function") {
    try {
      FACTORIES.entry(requireStub);
      entryStatus.ok = true;
    } catch (error) {
      entryStatus.error = error instanceof Error ? error.message : String(error);
    }
  }

  // The lazy chunk, called exactly the way the loader calls it.
  var chunk = FACTORIES["client.compare.js"](requireStub);
  var createCompareSurface = chunk.createCompareSurface;
  if (typeof createCompareSurface !== "function") {
    throw new Error("preview: the chunk exports no createCompareSurface");
  }

  // Fixtures. Hashes are 40 hex characters because the surface treats them as
  // opaque ids and the header prints them verbatim.
  var MAIN = "3f9a1c04b7d2e5186a4c9f31d08e27b51c6a3e9d";
  var FEATURE = "7c2e58a19d4f03b6e17a5c824b9d6e03a85f1c47";
  var MERGE_BASE = "b1d8e3045c7a29f603e8b1d47a5c92e06f3d81b5";
  var C2 = "e04b7f921a3c6d58b9e2f704c6a18d3e527b9f04";
  var C3 = "9a5c31e704d8b6f27e1c935ad04f8b26c3e7194a";
  var C4 = "2d7f4b8e1c05a936e84b7d02f5a1c68e03b9d47f";
  var C5 = "6b3e9d14a07c5f28e61b4d93c0a7f5821e4c6d30";
  var SESSION_ID = "preview-session";

  function ref(input, hash) {
    return { input: input, hash: hash, short: hash.slice(0, 7) };
  }

  var LISTING = {
    repo: "dsh-plugins",
    root: "/Users/lionad/Github/Lionad-Morotar/dsh-plugins",
    head: { kind: "branch", ref: "feature", shortHash: FEATURE.slice(0, 7) },
    refs: [
      { name: "feature", kind: "branch", isDefault: false },
      { name: "main", kind: "branch", isDefault: true },
      { name: "origin/feature", kind: "remote", isDefault: false },
      { name: "origin/main", kind: "remote", isDefault: false },
      { name: "v0.2.0", kind: "tag", isDefault: false }
    ],
    defaultBase: "main"
  };

  var COMMITS = [
    {
      hash: FEATURE,
      short: FEATURE.slice(0, 7),
      subject: "feat(compare): 分支对比视图接上 x...y 三点范围",
      author: "Lionad",
      date: "2026-11-26",
      refs: "HEAD -> feature"
    },
    {
      hash: C2,
      short: C2.slice(0, 7),
      subject: "fix(compare): merge-base 只钉一次，提交与文件共用同一次读取",
      author: "Lionad",
      date: "2026-11-25"
    },
    {
      hash: C3,
      short: C3.slice(0, 7),
      subject: "refactor(compare): 把区间读取与单文件 diff 拆成两条路径",
      author: "Lionad",
      date: "2026-11-25"
    },
    {
      hash: C4,
      short: C4.slice(0, 7),
      subject: "test(compare): 补 refOptions 与 statusMark 的边界用例",
      author: "Lionad",
      date: "2026-11-24"
    },
    {
      hash: C5,
      short: C5.slice(0, 7),
      subject: "docs(compare): 补 README 的 x...y 语义与只读子命令白名单",
      author: "Lionad",
      date: "2026-11-23"
    }
  ];

  var RANGE_FILES = [
    {
      path: "packages/dsh-git-explorer/src/client/compare/view.tsx",
      status: "modified",
      additions: 184,
      deletions: 22,
      binary: false
    },
    {
      path: "packages/dsh-git-explorer/src/client/compare/model.ts",
      status: "modified",
      additions: 96,
      deletions: 8,
      binary: false
    },
    {
      path: "packages/dsh-git-explorer/src/client/compare/copy.ts",
      status: "added",
      additions: 58,
      deletions: 0,
      binary: false
    },
    {
      path: "packages/dsh-git-explorer/src/client/view.tsx",
      status: "modified",
      additions: 31,
      deletions: 6,
      binary: false
    },
    {
      path: "packages/dsh-git-explorer/test/compare-view.test.tsx",
      status: "added",
      additions: 210,
      deletions: 0,
      binary: false
    },
    {
      path: "packages/dsh-git-explorer/src/host/compare/diff.ts",
      status: "modified",
      additions: 12,
      deletions: 40,
      binary: false
    },
    {
      path: "docs/compare-range.md",
      oldPath: "docs/branch-diff.md",
      status: "renamed",
      additions: 4,
      deletions: 2,
      binary: false
    },
    {
      path: "packages/dsh-git-explorer/assets/compare-shot.png",
      status: "added",
      additions: null,
      deletions: null,
      binary: true
    },
    {
      path: "packages/dsh-git-explorer/src/client/compare/legacy.ts",
      status: "deleted",
      additions: 0,
      deletions: 64,
      binary: false
    }
  ];

  var RANGE_SUMMARY = { files: 9, additions: 595, deletions: 142 };

  // One commit's own changes, read as compare(hash^, hash) — the shape the
  // surface's loadCommit asks for when a commit row is opened.
  var COMMIT_FILES = [
    {
      path: "packages/dsh-git-explorer/src/client/compare/copy.ts",
      status: "added",
      additions: 58,
      deletions: 0,
      binary: false
    },
    {
      path: "packages/dsh-git-explorer/src/client/compare/view.tsx",
      status: "modified",
      additions: 184,
      deletions: 22,
      binary: false
    },
    {
      path: "packages/dsh-git-explorer/test/compare-view.test.tsx",
      status: "added",
      additions: 210,
      deletions: 0,
      binary: false
    }
  ];

  function rangeReading() {
    return {
      base: ref("main", MAIN),
      head: ref("feature", FEATURE),
      mergeBase: { hash: MERGE_BASE, short: MERGE_BASE.slice(0, 7) },
      ahead: 3,
      behind: 12
    };
  }

  function line(kind, oldLine, newLine, text) {
    return { kind: kind, oldLine: oldLine, newLine: newLine, text: text };
  }

  var VIEW_DIFF = {
    kind: "text",
    path: "packages/dsh-git-explorer/src/client/view.tsx",
    truncated: false,
    hunks: [
      {
        oldStart: 1748,
        oldLines: 7,
        newStart: 1748,
        newLines: 8,
        heading: "function GitExplorerView(props: Props): ReactElement {",
        lines: [
          line("context", 1748, 1748, "  return ("),
          line("context", 1749, 1749, "    <section"),
          line("context", 1750, 1750, '      className="gx-root"'),
          line("add", null, 1751, '      data-workbench-view="git-explorer"'),
          line("context", 1751, 1752, "      data-state={load.kind}"),
          line("context", 1752, 1753, "    >"),
          line("del", 1753, null, '      <header className="gx-head">'),
          line("add", null, 1754, '      <header className="gx-head" data-mode={mode}>'),
          line("context", 1754, 1755, '        <div className="gx-head-main">')
        ]
      },
      {
        oldStart: 1827,
        oldLines: 6,
        newStart: 1827,
        newLines: 7,
        lines: [
          line("context", 1827, 1827, '        ) : load.kind === "ready" ? ('),
          line("context", 1828, 1828, "          <div"),
          line("context", 1829, 1829, '            className="gx-body"'),
          line("del", 1830, null, '            data-sidebar={sidebarCollapsed ? "collapsed" : "open"}'),
          line("add", null, 1830, '            data-sidebar={sidebarCollapsed ? "collapsed" : "open"}'),
          line("add", null, 1831, '            data-testid="gx-body"'),
          line("context", 1831, 1832, "          >"),
          line("context", 1832, 1833, "            {sidebarCollapsed ? (")
        ]
      }
    ]
  };

  var COPY_DIFF = {
    kind: "text",
    path: "packages/dsh-git-explorer/src/client/compare/copy.ts",
    truncated: false,
    hunks: [
      {
        oldStart: 1,
        oldLines: 0,
        newStart: 1,
        newLines: 12,
        heading: "export const COMPARE_ZH: Record<string, string> = {",
        lines: [
          line("add", null, 1, "export const COMPARE_ZH: Record<string, string> = {"),
          line("add", null, 2, '  "compare.tabTitle": "分支对比",'),
          line("add", null, 3, '  "compare.tabCommits": "提交",'),
          line("add", null, 4, '  "compare.tabFiles": "文件",'),
          line("add", null, 5, '  "compare.filesCount": "{count} 文件",'),
          line("add", null, 6, '  "compare.ahead": "领先 {count}",'),
          line("add", null, 7, '  "compare.behind": "落后 {count}",'),
          line("add", null, 8, '  "compare.markBinary": "二进制",'),
          line("add", null, 9, '  "compare.detailEmpty": "选择左侧一行查看详情",')
        ]
      }
    ]
  };

  var TEST_DIFF = {
    kind: "text",
    path: "packages/dsh-git-explorer/test/compare-view.test.tsx",
    truncated: false,
    hunks: [
      {
        oldStart: 1,
        oldLines: 5,
        newStart: 1,
        newLines: 7,
        heading: 'import { describe, expect, it } from "vitest";',
        lines: [
          line("context", 1, 1, 'import { describe, expect, it } from "vitest";'),
          line("context", 2, 2, 'import { createCompareSurface } from "../src/client/compare/chunk-entry.ts";'),
          line("context", 3, 3, ""),
          line("add", null, 4, "const SURFACE = createCompareSurface({ installStyles: () => {} });"),
          line("add", null, 5, ""),
          line("context", 4, 6, 'describe("compare surface", () => {'),
          line("context", 5, 7, '  it("reads one range", () => {')
        ]
      }
    ]
  };

  function genericDiff(path) {
    return {
      kind: "text",
      path: path,
      truncated: false,
      hunks: [
        {
          oldStart: 1,
          oldLines: 3,
          newStart: 1,
          newLines: 4,
          lines: [
            line("context", 1, 1, '"use strict";'),
            line("context", 2, 2, ""),
            line("del", 3, null, "// TODO(compare): 把区间读取接进来"),
            line("add", null, 3, "// 三点范围：merge-base 与 head 之间，base 自己后来的提交不算。"),
            line("add", null, 4, "")
          ]
        }
      ]
    };
  }

  var DIFFS = {};
  DIFFS[VIEW_DIFF.path] = VIEW_DIFF;
  DIFFS[COPY_DIFF.path] = COPY_DIFF;
  DIFFS[TEST_DIFF.path] = TEST_DIFF;

  var runtime = {
    loadRefs: function () {
      return Promise.resolve({ ok: true, listing: LISTING });
    },
    loadCompare: function (sessionId, base, head) {
      // A hash followed by a caret is the commit-detail read: one commit's own
      // changes, exactly what the host answers for that base spelling.
      if (/^[0-9a-f]{40}\\^$/.test(base)) {
        var hash = base.slice(0, 40);
        var parent = hash === FEATURE ? C2 : MAIN;
        return Promise.resolve({
          ok: true,
          compare: {
            reading: {
              base: ref(base, parent),
              head: ref(head, hash),
              mergeBase: { hash: parent, short: parent.slice(0, 7) },
              ahead: 1,
              behind: 0
            },
            commits: { commits: [{ hash: hash, short: hash.slice(0, 7) }], truncated: false },
            files: { files: COMMIT_FILES, summary: { files: 3, additions: 452, deletions: 22 } }
          }
        });
      }
      return Promise.resolve({
        ok: true,
        compare: {
          reading: rangeReading(),
          commits: { commits: COMMITS, truncated: false },
          files: { files: RANGE_FILES, summary: RANGE_SUMMARY }
        }
      });
    },
    loadDiff: function (sessionId, base, head, path) {
      return Promise.resolve({ ok: true, diff: DIFFS[path] || genericDiff(path) });
    }
  };

  // The surface takes its strings as a prop; every key is read from the real
  // dictionary so a renamed key shows up here as undefined, not as silence.
  var ZH = KIT.COMPARE_ZH;
  var strings = {
    title: ZH["compare.tabTitle"],
    repoFallback: ZH["compare.repoFallback"],
    baseLabel: ZH["compare.baseLabel"],
    headLabel: ZH["compare.headLabel"],
    swap: ZH["compare.swap"],
    refresh: ZH["compare.refresh"],
    tabCommits: ZH["compare.tabCommits"],
    tabFiles: ZH["compare.tabFiles"],
    collapseSidebar: ZH["compare.collapseSidebar"],
    expandSidebar: ZH["compare.expandSidebar"],
    exit: ZH["compare.exit"],
    ahead: ZH["compare.ahead"],
    behind: ZH["compare.behind"],
    filesCount: ZH["compare.filesCount"],
    commitsTruncated: ZH["compare.commitsTruncated"],
    markBinary: ZH["compare.markBinary"],
    markUnknown: ZH["compare.markUnknown"],
    statusAdded: ZH["compare.statusAdded"],
    statusModified: ZH["compare.statusModified"],
    statusDeleted: ZH["compare.statusDeleted"],
    statusRenamed: ZH["compare.statusRenamed"],
    statusCopied: ZH["compare.statusCopied"],
    statusTypeChanged: ZH["compare.statusTypeChanged"],
    statusUnknown: ZH["compare.statusUnknown"],
    loading: ZH["compare.loading"],
    empty: ZH["compare.empty"],
    emptyHint: ZH["compare.emptyHint"],
    noDifference: ZH["compare.noDifference"],
    detailEmpty: ZH["compare.detailEmpty"],
    detailTruncated: ZH["compare.detailTruncated"],
    detailBinary: ZH["compare.detailBinary"],
    detailUnknownSize: ZH["compare.detailUnknownSize"],
    commitHash: ZH["compare.commitHash"],
    commitAuthor: ZH["compare.commitAuthor"],
    commitDate: ZH["compare.commitDate"],
    commitSubject: ZH["compare.commitSubject"],
    commitRefs: ZH["compare.commitRefs"],
    commitFiles: ZH["compare.commitFiles"],
    commitRoot: ZH["compare.commitRoot"],
    commitEmpty: ZH["compare.commitEmpty"],
    openInFiles: ZH["compare.openInFiles"],
    openInGit: ZH["compare.openInGit"],
    errorNotARepo: ZH["compare.errorNotARepo"],
    errorInvalidRef: ZH["compare.errorInvalidRef"],
    errorNoMergeBase: ZH["compare.errorNoMergeBase"],
    errorNoSession: ZH["compare.errorNoSession"],
    errorTooLarge: ZH["compare.errorTooLarge"],
    errorUnreadable: ZH["compare.errorUnreadable"],
    errorBadRequest: ZH["compare.errorBadRequest"],
    errorUnknown: ZH["compare.errorUnknown"]
  };

  var missing = [];
  for (var key in strings) {
    if (strings[key] === undefined) missing.push(key);
  }

  // One factory call, three mounts: createCompareSurface installs the chunk's
  // stylesheet when it is built, not when it is rendered.
  var Surface = createCompareSurface();

  function noop() {}

  function mount(instance, memory) {
    var host = document.querySelector('[data-instance="' + instance + '"]');
    if (host === null) throw new Error("preview: no host for " + instance);
    var root = ReactDOM.createRoot(host);
    root.render(
      React.createElement(Surface, {
        sessionId: SESSION_ID,
        runtime: runtime,
        strings: strings,
        memory: memory,
        onOpenInGit: noop,
        onOpenInFiles: noop,
        onExit: noop
      })
    );
    return root;
  }

  var roots = {
    commits: mount("commits", { base: "main", head: "feature", tab: "commits" }),
    files: mount("files", {
      base: "main",
      head: "feature",
      tab: "files",
      selectedFile: "packages/dsh-git-explorer/src/client/view.tsx"
    }),
    commitDetail: mount("commit-detail", {
      base: "main",
      head: "feature",
      tab: "commits",
      selectedCommit: FEATURE
    })
  };

  window.__PREVIEW__ = {
    entry: entryStatus,
    missingStrings: missing,
    roots: roots,
    surface: typeof createCompareSurface === "function"
  };
})();
`;

/**
 * The narrow-window guard.
 *
 * Runs last so that the whole document — every inlined script included — is
 * parsed when it serializes. The copy keeps this guard, and inside the frame
 * `location.search` is empty because an `about:srcdoc` document has no query, so
 * it cannot recurse.
 */
const WIDTH_GUARD = `
(function () {
  "use strict";
  var match = /[?&]width=(\\d+)/.exec(window.location.search);
  if (match === null) return;
  var width = parseInt(match[1], 10);
  if (!(width > 0)) return;

  var source = "<!doctype html>\\n" + document.documentElement.outerHTML;
  document.body.textContent = "";

  var frame = document.createElement("iframe");
  frame.setAttribute("data-preview-narrow", String(width));
  frame.setAttribute("title", "窄窗预览 " + String(width) + "px");
  // Tall enough for every block before the measurement lands, so a screenshot
  // taken early shows the whole stage instead of one viewport of it.
  frame.style.cssText =
    "display:block;margin:0 auto;border:0;background:transparent;width:" + String(width) + "px;height:2400px";
  frame.srcdoc = source;
  document.body.append(frame);

  // The frame holds the whole stage, so it has to grow with it: a screenshot of
  // this page then shows every block at the narrow width. The surface mounts a
  // few microtasks after load, hence the repeated measurement.
  var ticks = 0;
  function fit() {
    var inner = frame.contentDocument;
    if (inner !== null && inner.body !== null) {
      var height = inner.documentElement.scrollHeight;
      if (height > 0 && Math.abs(height - frame.clientHeight) > 2) {
        frame.style.height = String(height) + "px";
      }
    }
    ticks += 1;
    if (ticks < 40) window.setTimeout(fit, 250);
  }
  frame.addEventListener("load", function () {
    window.setTimeout(fit, 120);
  });
})();
`;

/**
 * The host token block.
 *
 * Two spellings of the warning colour are set on purpose: the panel stylesheet
 * asks for `--dsw-alias-state-warn-primary` and the compare sheet for
 * `--dsw-alias-state-warning-primary`. A token that resolves to nothing makes the
 * `color-mix()` that consumes it invalid, which drops the declaration rather than
 * falling back, so every name either sheet mentions is defined here.
 */
const HOST_TOKENS = `
:root {
  color-scheme: light;

  /* Host typography and layout axes. */
  --dsh-content-font-size: 14px;
  --dsh-code-font-size: 11px;
  --dsh-font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  --dsh-font-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
  /* The panel reserves the composer's height; a preview page has no composer. */
  --dsh-composer-height: 0px;

  --dsw-radius-sm: 6px;
  --dsw-radius-md: 10px;
  --dsw-radius-lg: 14px;
  --dsw-elevation-prominent: 0 10px 30px rgba(20, 17, 13, 0.13), 0 1px 2px rgba(20, 17, 13, 0.07);

  /* Text. */
  --dsw-alias-label-primary: #14110d;
  --dsw-alias-label-secondary: #5c5750;
  --dsw-alias-label-tertiary: #8a847b;
  --dsw-alias-label-caption: #a9a29a;
  --dsw-alias-link: #0b63c5;

  /* Borders. */
  --dsw-alias-border-l1: #ecebe8;
  --dsw-alias-border-l2: #dedcd7;
  --dsw-alias-border-l3: #cbc8c1;

  /* Surfaces. */
  --dsw-alias-bg-base: #f7f6f4;
  --dsw-alias-bg-layer-1: #ffffff;
  --dsw-alias-bg-layer-2: #ffffff;
  --dsw-alias-bg-layer-3: #f3f2ef;
  --dsw-menu-surface-fill: #ffffff;
  --dsw-specific-sidebar-fill: #f2f1ee;

  /* Interaction. */
  --dsw-alias-interactive-bg-hover: rgba(20, 17, 13, 0.055);
  --dsw-alias-interactive-bg-active: rgba(20, 17, 13, 0.09);
  --dsw-alias-brand-primary: #4d6bfe;

  /* States. */
  --dsw-alias-state-success-primary: #1a7f37;
  --dsw-alias-state-error-primary: #cf222e;
  --dsw-alias-state-warn-primary: #9a6700;
  --dsw-alias-state-warning-primary: #9a6700;
  --dsw-alias-state-business-primary: #6639ba;

  /* Scrollbars. */
  --dsw-alias-scrollbar-bg-l2: rgba(20, 17, 13, 0.16);
  --dsw-alias-scrollbar-hover-l2: rgba(20, 17, 13, 0.3);
}
`;

/** Page chrome: the stage, the captions and the frames. */
const PAGE_CHROME = `
*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body {
  background: #efeeea;
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsh-font-sans);
  font-size: 14px;
  -webkit-font-smoothing: antialiased;
}
.stage {
  display: flex;
  flex-direction: column;
  gap: 32px;
  /* The stage follows the viewport so a 700px window really is narrow: media
     queries answer to the viewport, not to a container. */
  width: min(1180px, 100vw - 48px);
  margin: 0 auto;
  padding: 28px 0 44px;
}
.shot { display: flex; flex-direction: column; gap: 9px; }
.shot-title {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--dsw-alias-label-tertiary);
}
.shot-note {
  margin: 0;
  font-family: var(--dsh-font-mono);
  font-size: 11px;
  color: var(--dsw-alias-label-caption);
}
.frame {
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-base);
  box-shadow: var(--dsw-elevation-shadow, 0 1px 2px rgba(20, 17, 13, 0.05));
}
`;

/** One change row, as `changes-pane.tsx` renders it. */
function fileRow(badge, status, name, dir, additions, deletions, extra = "") {
  return `
            <button type="button" class="gx-file" data-status="${status}" data-directory="false" data-renamed="false" data-cursor="false"${extra}>
              <span class="gx-badge" data-status="${status}">${badge}</span>
              <span class="gx-file-name">${dir === "" ? "" : `<span class="gx-file-dir">${dir}</span>`}${name}</span>
              <span class="gx-file-stats"><span class="gx-add">+${additions}</span><span class="gx-del">-${deletions}</span></span>
            </button>`;
}

/**
 * Block one: the panel's history header.
 *
 * Hand-written rather than mounted: the panel entry cannot be driven without a
 * host, and the point of this block is only that the compare work left
 * `.gx-head` untouched. The markup mirrors `src/client/view.tsx`, including the
 * divider track the body's grid expects between the two columns.
 */
function historyBlock() {
  const rows = [
    fileRow("M", "modified", "view.tsx", "src/client/", 31, 6),
    fileRow("M", "modified", "compare.ts", "src/host/compare/", 12, 40),
    fileRow("A", "added", "copy.ts", "src/client/compare/", 58, 0),
    fileRow("R", "renamed", "compare-range.md", "docs/", 4, 2),
    fileRow("D", "deleted", "legacy.ts", "src/client/compare/", 0, 64),
  ].join("");

  return `<section class="shot">
  <h2 class="shot-title">1 · 历史模式头部</h2>
  <p class="shot-note">.gx-root / .gx-head / .gx-body — 历史模式未被对比面波及</p>
  <div class="frame">
    <div class="gx-root" data-workbench-view="git-explorer" data-state="ready" data-testid="git-explorer-view" style="height:420px">
      <header class="gx-head">
        <div class="gx-head-main">
          <span class="gx-head-icon" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4">
              <circle cx="4.5" cy="3.5" r="1.7"></circle>
              <circle cx="4.5" cy="12.5" r="1.7"></circle>
              <circle cx="11.5" cy="7" r="1.7"></circle>
              <path d="M4.5 5.2v5.6M6.2 3.9h2.3a3 3 0 0 1 3 3v.1" stroke-linecap="round"></path>
            </svg>
          </span>
          <span class="gx-repo" title="dsh-plugins">dsh-plugins</span>
          <span class="gx-branch">feature</span>
          <span class="gx-chip">领先 3</span>
          <span class="gx-chip">落后 12</span>
        </div>
        <div class="gx-head-meta">
          <div class="gx-mode" role="tablist" aria-label="模式">
            <button type="button" role="tab" class="gx-btn" data-testid="gx-mode-history" aria-selected="true">历史</button>
            <button type="button" role="tab" class="gx-btn" data-testid="gx-mode-compare" aria-selected="false">对比</button>
          </div>
          <span>变更 <b>5</b></span>
          <span>提交 <b>128</b></span>
          <span>分支 <b>7</b></span>
          <button type="button" class="gx-btn" title="刷新" aria-label="刷新">↻</button>
        </div>
      </header>
      <div class="gx-body" data-sidebar="open">
        <section class="gx-pane" data-testid="git-changes">
          <header class="gx-pane-head">
            <span>变更</span>
            <span class="gx-count">5</span>
            <span class="gx-spacer"></span>
          </header>
          <div class="gx-scroll">${rows}
          </div>
        </section>
        <div class="gx-pane-handle" aria-hidden="true"></div>
        <div class="gx-col">
          <section class="gx-pane" data-testid="git-history">
            <header class="gx-pane-head">
              <span>提交</span>
              <span class="gx-count">128</span>
              <span class="gx-spacer"></span>
            </header>
            <div class="gx-scroll">
              <div class="gx-empty gx-empty-inline">
                <strong>选择左侧一行查看详情</strong>
                <span>提交详情会在这里铺开改动文件与单文件 diff。</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

/**
 * One mounted compare instance.
 * @param index - the block number.
 * @param title - the caption.
 * @param note - the fixture the instance is seeded with.
 * @param instance - the host element's `data-instance` key.
 * @returns the block's markup.
 */
function compareBlock(index, title, note, instance) {
  // The wrapper is marked `data-preview-frame`, not `data-testid="git-compare"`:
  // the chunk's own root carries that testid, so a second one here would count
  // every instance twice.
  return `<section class="shot">
  <h2 class="shot-title">${index} · ${title}</h2>
  <p class="shot-note">${note}</p>
  <div class="frame">
    <div class="gx-root" data-preview-frame="${instance}" data-instance="${instance}" style="height:420px;position:relative"></div>
  </div>
</section>`;
}

/**
 * Assemble the page.
 * @param parts - the four script texts.
 * @returns the HTML.
 */
function renderPage(parts) {
  const blocks = [
    historyBlock(),
    compareBlock(2, "对比 · 提交页签", 'memory = { base: "main", head: "feature", tab: "commits" }', "commits"),
    compareBlock(
      3,
      "对比 · 文件页签",
      'memory = { base: "main", head: "feature", tab: "files", selectedFile: "packages/dsh-git-explorer/src/client/view.tsx" }',
      "files",
    ),
    compareBlock(
      4,
      "对比 · 提交详情",
      'memory = { base: "main", head: "feature", tab: "commits", selectedCommit: "7c2e58a1…" }',
      "commit-detail",
    ),
  ].join("\n");

  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>dsh-git-explorer · 分支对比面预览</title>
<style>${HOST_TOKENS}</style>
<style>${PAGE_CHROME}</style>
</head>
<body>
<main class="stage">
${blocks}
</main>
<script>${inlineScript(parts.vendor)}</script>
<script>${inlineScript(parts.kit)}</script>
<script>${LOADER_STUB}</script>
<script>${inlineScript(parts.chunk)}</script>
<script>${inlineScript(parts.entry)}</script>
<script>${PAGE_SCRIPT}</script>
<script>${WIDTH_GUARD}</script>
</body>
</html>
`;
}

async function main() {
  const [chunkSource, entrySource] = await Promise.all([
    readFile(CHUNK_FILE, "utf8"),
    readFile(ENTRY_FILE, "utf8"),
  ]);
  const [vendor, kit] = await Promise.all([buildVendor(), buildKit()]);

  const html = renderPage({ vendor, kit, chunk: chunkSource, entry: entrySource });
  await mkdir(OUTPUT_DIR, { recursive: true });
  await writeFile(OUTPUT_FILE, html, "utf8");

  const bytes = Buffer.byteLength(html, "utf8");
  console.log(`preview: ${OUTPUT_FILE}`);
  console.log(`preview: ${bytes} bytes`);
  console.log(
    `preview: vendor ${Buffer.byteLength(vendor, "utf8")}B · kit ${Buffer.byteLength(kit, "utf8")}B · chunk ${Buffer.byteLength(chunkSource, "utf8")}B · entry ${Buffer.byteLength(entrySource, "utf8")}B`,
  );
  console.log("preview: open file://" + OUTPUT_FILE + "  (add ?width=700 for the narrow frame)");
}

main().catch(error => {
  console.error("preview: failed");
  console.error(error instanceof Error ? (error.stack ?? error.message) : error);
  process.exitCode = 1;
});
