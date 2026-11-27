/**
 * The PR review view mounted outside the host, for looking at it.
 *
 * The tab normally lives inside a DSH profile, which means installing the
 * plugin and restarting the host to see a change. This entry renders the same
 * view, the same stylesheet and the same copy in a plain page against the
 * committed fixtures, so the panel can be opened, screenshotted and compared
 * with nothing else running.
 *
 * It is a preview, not a second implementation: the view, the styles and the
 * strings are the shipped ones, and the fixture runtime answers through the
 * host's own projection. The only things this file supplies are the seams the
 * host would otherwise provide — the runtime, the theme attribute on `body`,
 * and a scripted repository load so each state can be reached directly.
 */
import { createRoot } from "react-dom/client";
import type { LoaderRequire } from "dsh-text-highlight/contract.ts";
import * as typescriptChunk from "dsh-text-highlight/chunks/typescript.tsx";

import { ZH } from "./copy.ts";
import { createFixtureRuntime } from "./fixture-runtime.ts";
import { boot as bootHighlight } from "./highlight.ts";
import * as highlightChunk from "./highlight-chunk.ts";
import { boot as bootDetail } from "./detail.ts";
import * as detailChunk from "./detail-chunk.tsx";
import { boot as bootViewStyles } from "./styles-face.ts";
import * as stylesChunk from "./styles-chunk.ts";
import { createReadStateStore } from "./read-state.ts";
import { createUnreadBadge } from "./unread-badge.ts";
import type { PrReviewRuntime } from "./runtime.ts";
import { ensureStyles } from "./styles.ts";
import { createPrReviewView, type PrReadStateFace, type PrReviewViewStrings } from "./view.tsx";
import pullsRaw from "../../test/fixtures/gitee-pulls.raw.json" with { type: "json" };
import { projectPull } from "../host/gitee.ts";
import type { PrComment, PullSummary } from "../shared.ts";

/**
 * Hand the lazy loaders a require that answers from this bundle.
 *
 * The shipped tab fetches `client.highlight.js`, one grammar chunk and
 * `client.detail.js` over the loader; the preview has no loader and no
 * network, so the same modules are bundled in and served from memory. The
 * loaders, the router and the chunk contracts they exercise are the shipped
 * ones — only the transport is replaced, which is exactly the seam the host
 * owns.
 */
const previewRequire: LoaderRequire = Object.assign(
  (specifier: string): unknown => {
    throw new Error(`preview: unexpected sync require ${specifier}`);
  },
  {
    async: async (specifier: string): Promise<unknown> => {
      if (specifier === "./client.highlight.js") return highlightChunk;
      if (specifier === "./client.lang-typescript.js") return typescriptChunk;
      if (specifier === "./client.detail.js") return detailChunk;
      if (specifier === "./client.styles.js") return stylesChunk;
      throw new Error(`preview: no chunk bundled for ${specifier}`);
    },
  },
);
bootHighlight(previewRequire);
bootDetail(previewRequire);
bootViewStyles(previewRequire);

/** The attribute the host writes on `body` to select the dark palette. */
const DARK_ATTRIBUTE = "data-ds-dark-theme";

/** The host's own default type scale, so the preview matches what users see. */
const HOST_DEFAULTS = "--dsh-content-font-size: 14px; --dsh-code-font-size: 11px;";

/** Bind one runtime string from the shipped Chinese table. */
const t = (key: string): string => ZH[`pr-review.${key}`] ?? "";

/** The strings the preview binds; the same keys the entry resolves through `t`. */
const STRINGS: PrReviewViewStrings = {
  title: t("title"),
  repoLabel: t("repoLabel"),
  repoPlaceholder: t("repoPlaceholder"),
  load: t("load"),
  refresh: t("refresh"),
  credentialConfigured: t("credentialConfigured"),
  credentialMissing: t("credentialMissing"),
  loading: t("loading"),
  idleTitle: t("idleTitle"),
  idleHint: t("idleHint"),
  listEmpty: t("listEmpty"),
  listEmptyHint: t("listEmptyHint"),
  pullsCount: t("pullsCount"),
  truncated: t("truncated"),
  detailEmpty: t("detailEmpty"),
  filesCount: t("filesCount"),
  filesTruncated: t("filesTruncated"),
  filesEmpty: t("filesEmpty"),
  diffEmpty: t("diffEmpty"),
  diffTruncated: t("diffTruncated"),
  diffBinary: t("diffBinary"),
  diffUnknownSize: t("diffUnknownSize"),
  diffNoChange: t("diffNoChange"),
  diffBadRequest: t("diffBadRequest"),
  assigneesLabel: t("assigneesLabel"),
  testersLabel: t("testersLabel"),
  mergeableConflict: t("mergeableConflict"),
  accepted: t("accepted"),
  pendingReview: t("pendingReview"),
  fileStatusAdded: t("fileStatusAdded"),
  fileStatusModified: t("fileStatusModified"),
  fileStatusRemoved: t("fileStatusRemoved"),
  fileStatusRenamed: t("fileStatusRenamed"),
  fileStatusUnknown: t("fileStatusUnknown"),
  stateOpen: t("stateOpen"),
  stateClosed: t("stateClosed"),
  stateMerged: t("stateMerged"),
  stateUnknown: t("stateUnknown"),
  draft: t("draft"),
  errorNoCredential: t("errorNoCredential"),
  errorUnauthorized: t("errorUnauthorized"),
  errorNotFound: t("errorNotFound"),
  errorRateLimited: t("errorRateLimited"),
  errorTooLarge: t("errorTooLarge"),
  errorTimeout: t("errorTimeout"),
  errorUpstream: t("errorUpstream"),
  errorBadRequest: t("errorBadRequest"),
  errorUnreadable: t("errorUnreadable"),
  errorUnknown: t("errorUnknown"),
  commentsGeneral: t("commentsGeneral"),
  detailUnavailable: t("detailUnavailable"),
  detailRetry: t("detailRetry"),
  quotePull: t("quotePull"),
  metaExpand: t("metaExpand"),
  metaCollapse: t("metaCollapse"),
  quoteFile: t("quoteFile"),
  quoteLines: t("quoteLines"),
  referenceFailed: t("referenceFailed"),
  openInBrowser: t("openInBrowser"),
  copyPullLink: t("copyPullLink"),
  copyPath: t("copyPath"),
  quoteToInput: t("quoteToInput"),
  copyFailed: t("copyFailed"),
  openBlocked: t("openBlocked"),
  splitResize: t("splitResize"),
  splitResizeHint: t("splitResizeHint"),
  overallResize: t("overallResize"),
  overallResizeHint: t("overallResizeHint"),
};

/** Which static state the page should show. */
type PreviewState =
  | "list" | "default" | "diff" | "comments" | "comments-long" | "focus" | "select" | "empty" | "no-credential" | "error" | "loading" | "idle"
  | "detail" | "conflict" | "detail-failed" | "unread" | "body-long";

/**
 * The long description the `body-long` state renders.
 *
 * A real pull request can carry a whole document: the fixture's three lines
 * never exercised what the meta header does when the description is taller
 * than the review pane, so this state is that input on demand. It is the
 * shape that used to push the file list and the diff out of the pane.
 */
const LONG_BODY = [
  "## What",
  "",
  "把整个迁移批次一次性推进：前端与后端同批落地，服务端从 Nitro 换成 Go，十一个迁移切片与八片后端接线都交付了，本地登录链路已跑通。",
  "",
  "## 变更树",
  "",
  "```",
  "ai-2027 (386 提交, 9553 文件)",
  "├─ 前端 frontend/ai.example.com (5198 文件)",
  "│  ├─ 应用面 app/: 118 个页面、组件、composables 与服务层",
  "│  ├─ 域包 packages/: agent 内核、agent-sdk、agents 工作、ardef、aui、design-tokens 等 16 个",
  "│  ├─ 测试 tests/: 705 文件 6975 单测 + 10 条冒烟用例 + 6 条 live 清单守卫",
  "│  └─ 部署面 Dockerfile 薄壳、compose.ai.yml、nginx 模板、生成物入库校验",
  "├─ 后端 backend/agent (4302 文件, 385 路由)",
  "│  ├─ 内核 internal/agent: 会话、工具、模型、工作流、子代理",
  "│  ├─ 服务 internal/service: 按源 server/utils 镜像组织",
  "│  ├─ 三库迁移 migrations/: app、observation、evaluation",
  "│  └─ 入口 cmd/: agent-api、agent-runtime、agent-migrate、equivalence",
  "└─ 工程接入",
  "   ├─ 十个检查单元的登记与工作区收权",
  "   └─ 双侧等价性守卫: 48 张输入表、1302 用例",
  "```",
  "",
  "## 验证",
  "",
  "- `CHECK_SLOTS=1 task check`：十个单元 PASS，exit 0",
  "- `GOWORK=off go build ./...`：exit 0",
  "- `golangci-lint run ./...`：0 issues",
  "- `pnpm --filter apps.ai.example.com run typecheck`：exit 0",
  "- NOT_RUN：六条 live 链路、浏览器层 e2e、docker buildx 双架构镜像",
  "",
  "## 说明",
  "",
  "- 本分支从 `5f0e4dde` 切出，只携带已提交的迁移历史。",
  "- 原工作树里另有并行会话的产物，未并入本分支。",
  "- 部署面 backend 仍指 park-platform，agent 未切流。",
  "",
  "## 待确认",
  "",
  "1. 七条源路由末迁，前端已无调用方，是否直接删。",
  "2. WebSocket 与 /sdk 产物根仍缺接线，本批不做。",
].join("\n");

/** The focus the focus state arrives with: the fixture pull's StatCard, lines 4-8. */
const FOCUS_PREVIEW = "pr:gitee:acme/widget:51:src/dashboard/StatCard.ts#L4-L8";

/**
 * Read the requested state from the query string.
 * @param search - the page's query string.
 * @returns the requested state; the populated list is the default.
 */
function requestedState(search: string): PreviewState {
  const value = new URLSearchParams(search).get("state");
  return value === "default" ||
    value === "diff" ||
    value === "comments" ||
    value === "comments-long" ||
    value === "focus" ||
    value === "select" ||
    value === "empty" ||
    value === "no-credential" ||
    value === "error" ||
    value === "loading" ||
    value === "idle" ||
    value === "detail" ||
    value === "conflict" ||
    value === "detail-failed" ||
    value === "unread" ||
    value === "body-long"
    ? value
    : "list";
}

/**
 * Read the requested theme from the query string.
 * @param search - the page's query string.
 * @returns the theme to apply; light is the default.
 */
function requestedTheme(search: string): "dark" | "light" {
  return new URLSearchParams(search).get("theme") === "dark" ? "dark" : "light";
}

/** Apply a theme the way the host does, by writing the body attribute. */
function applyTheme(theme: "dark" | "light"): void {
  if (theme === "dark") document.body.setAttribute(DARK_ATTRIBUTE, "");
  else document.body.removeAttribute(DARK_ATTRIBUTE);
}

/** Wire the theme switch in the page's own bottom bar. */
function wireThemeToggle(): void {
  const button = document.getElementById("theme-toggle");
  if (button === null) return;
  button.addEventListener("click", () => {
    applyTheme(document.body.hasAttribute(DARK_ATTRIBUTE) ? "light" : "dark");
  });
}

/** The runtime for one requested state, built from the fixture seam. */
function runtimeFor(state: PreviewState): PrReviewRuntime {
  if (state === "default") {
    // The workspace answers with the fixture repository: the view must prefill
    // the input and load the list on its own, with no scripted click.
    return createFixtureRuntime({ repoDefault: { ok: true, owner: "acme", repo: "widget" } });
  }
  if (state === "no-credential") {
    return createFixtureRuntime({ credential: { configured: false, writable: true }, listError: "no-credential" });
  }
  if (state === "error") return createFixtureRuntime({ listError: "rate-limited" });
  if (state === "conflict") return createFixtureRuntime({ detailPatch: { mergeable: false } });
  if (state === "body-long") return createFixtureRuntime({ detailPatch: { body: LONG_BODY } });
  if (state === "loading") return createFixtureRuntime({ latencyMs: 600_000 });
  if (state === "empty") {
    return { ...createFixtureRuntime(), loadPulls: async () => ({ ok: true, pulls: [], truncated: false }) };
  }
  if (state === "comments-long") {
    // The state the resizer exists for: a PR-level conversation longer than
    // the shipped share, clipped until the reader drags the area open. The
    // fixture's general thread is repeated into a long one; the line threads
    // stay as committed, so the diff keeps its own conversation.
    const base = createFixtureRuntime();
    return {
      ...base,
      async loadComments(owner, repo, number) {
        const answer = await base.loadComments(owner, repo, number);
        if (!answer.ok) return answer;
        const general = answer.comments.filter(comment => comment.path === null);
        const anchored = answer.comments.filter(comment => comment.path !== null);
        const grown: PrComment[] = [];
        let id = 10000;
        for (let round = 0; round < 4; round += 1) {
          for (const comment of general) {
            grown.push({
              ...comment,
              id: (id += 1),
              inReplyToId: null,
              body: `${comment.body} 第 ${String(round + 1)} 轮：补充意见，展开后应完整可见。`,
            });
          }
        }
        return { ok: true, comments: [...anchored, ...grown] };
      },
    };
  }
  return createFixtureRuntime();
}

/**
 * Run a callback once the view has committed the given selector to the DOM.
 *
 * `createRoot().render` commits asynchronously, so a bare `setTimeout(0)` can
 * run before the input exists and silently do nothing. Polling on animation
 * frames waits for the actual commit rather than guessing a delay.
 * @param selector - the element that must exist.
 * @param callback - what to do once it does.
 */
function whenPresent(selector: string, callback: () => void): void {
  const tick = (): void => {
    if (document.querySelector(selector) !== null) callback();
    else requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/**
 * Type a repository and press load, the way a reader does.
 *
 * The states other than idle are states of the view after a load attempt, so
 * the preview drives the same input and button rather than inventing a private
 * back door into the component.
 */
function driveLoad(): void {
  const input = document.querySelector<HTMLInputElement>('[data-testid="repo-input"]');
  const button = document.querySelector<HTMLButtonElement>('[data-testid="load"]');
  if (input === null || button === null) return;
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  setter?.call(input, "acme/widget");
  input.dispatchEvent(new Event("input", { bubbles: true }));
  button.click();
}

/**
 * Select the first row, so the list state shows the review pane's echo too.
 * Verified and retried for the same reason as the fixture pull's selection.
 * @param attempts - how many frames left to try.
 */
function selectFirstRow(attempts = 60): void {
  const row = document.querySelector<HTMLElement>('[data-testid="pr-row"]');
  if (row === null) {
    if (attempts > 0) requestAnimationFrame(() => selectFirstRow(attempts - 1));
    return;
  }
  row.click();
  if (row.getAttribute("data-selected") !== "true" && attempts > 0) {
    requestAnimationFrame(() => selectFirstRow(attempts - 1));
  }
}

/**
 * Select the pull the compare fixture belongs to, so the diff state opens a
 * whole-file review with a patch and a full new side behind it.
 *
 * The click is verified and retried: under a fast-forwarded clock the row can
 * exist a frame before its handler answers, and a preview that silently shows
 * the empty pane would be worse than one that waits.
 * @param attempts - how many frames left to try.
 */
function selectFixturePull(attempts = 60): void {
  const row = document.querySelector<HTMLElement>('[data-testid="pr-row"][data-number="51"]');
  if (row === null) {
    if (attempts > 0) requestAnimationFrame(() => selectFixturePull(attempts - 1));
    return;
  }
  row.click();
  if (row.getAttribute("data-selected") !== "true" && attempts > 0) {
    requestAnimationFrame(() => selectFixturePull(attempts - 1));
  }
}

/**
 * Drag across the focus-marked lines the way a reader quotes a range.
 *
 * The gesture is pointer down on one line row and up on another; the rows
 * carry the new-side anchors the view reads. Verified and retried because the
 * diff commits a frame after the toolbar exists.
 * @param attempts - how many frames left to try.
 */
function dragFocusRange(attempts = 60): void {
  const from = document.querySelector<HTMLElement>('[data-new-line="2"]');
  const to = document.querySelector<HTMLElement>('[data-new-line="5"]');
  const label = document.querySelector<HTMLElement>('[data-testid="selection-label"]');
  if (from === null || to === null || label === null) {
    if (attempts > 0) requestAnimationFrame(() => dragFocusRange(attempts - 1));
    return;
  }
  from.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
  to.dispatchEvent(new PointerEvent("pointerup", { bubbles: true }));
  if (label.textContent === "" && attempts > 0) requestAnimationFrame(() => dragFocusRange(attempts - 1));
}

/** The fixture queue, projected through the host's own code like the runtime. */
function fixturePulls(): PullSummary[] {
  const pulls: PullSummary[] = [];
  for (const raw of pullsRaw) {
    const pull = projectPull(raw);
    if (pull !== undefined) pulls.push(pull);
  }
  return pulls;
}

/**
 * A storage double for the preview.
 *
 * The static states must be deterministic across reloads: a real localStorage
 * would remember a scripted selection and change the next screenshot. The
 * store, the judgment and the injector are the shipped ones; only the
 * persistence face is replaced, which is the seam the store owns.
 * @returns an in-memory Storage.
 */
function previewStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear: () => map.clear(),
    getItem: (key: string) => map.get(key) ?? null,
    key: (index: number) => [...map.keys()][index] ?? null,
    removeItem: (key: string) => {
      map.delete(key);
    },
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
  };
}

/**
 * Wire the tab strip replica to the shipped read state and badge injector.
 *
 * The unread state seeds one read pull (#37, at its current watermark) and
 * leaves the queue unselected, so the strip shows the two unread pulls the
 * reader has not opened. The list state seeds every pull read: the same strip
 * with nothing to announce renders no badge. Other states leave the replica
 * hidden and the view unwired, exactly as before.
 * @param state - the requested static state.
 * @returns the read-state face for the view, or undefined outside the two states.
 */
function wireUnreadBadge(state: PreviewState): PrReadStateFace | undefined {
  if (state !== "unread" && state !== "list") return undefined;
  const strip = document.getElementById("tabstrip");
  if (strip === null) return undefined;
  strip.removeAttribute("hidden");
  document.body.setAttribute("data-preview-tabs", "");
  const store = createReadStateStore(previewStorage());
  const pulls = fixturePulls();
  if (state === "list") {
    for (const pull of pulls) store.markRead("acme/widget", pull);
  } else {
    const read = pulls.find(pull => pull.number === 37);
    if (read !== undefined) store.markRead("acme/widget", read);
  }
  store.rememberPulls("acme/widget", pulls);
  const badge = createUnreadBadge({
    labels: [ZH["pr-review.tabTitle"] ?? "Gitee PR"],
    count: () => store.unreadCount(),
  });
  badge.refresh();
  return {
    observe(repo, observed) {
      store.rememberPulls(repo, observed);
      badge.refresh();
    },
    markRead(repo, pull, comments) {
      store.markRead(repo, pull, comments);
      badge.refresh();
    },
  };
}

/**
 * Mount the view into the page.
 * @param host - the element the view renders into.
 * @param state - the requested static state.
 */
function mount(host: HTMLElement, state: PreviewState): void {
  ensureStyles();
  const readState = wireUnreadBadge(state);
  // The focus state exercises the queue delivery path end to end: the view
  // takes the focus at mount, loads the repository, selects the pull, opens
  // the named file and marks the named lines, with no scripted click. The
  // select state adds the quote gesture on top, so a screenshot shows the
  // dragged range marked and the line quote enabled.
  const focusQueue =
    state === "focus" || state === "select"
      ? {
          take: (view: string) => (view === "pr-review" ? FOCUS_PREVIEW : undefined),
          subscribe: () => () => undefined,
        }
      : undefined;
  // The detail-failed state forces the lazy chunk to reject, so a screenshot
  // shows the retry entry the reader uses to recover the detail pane.
  const detailSurface =
    state === "detail-failed"
      ? { load: () => Promise.reject(new Error("preview: detail chunk unavailable")) }
      : undefined;
  const View = createPrReviewView({
    strings: STRINGS,
    runtime: runtimeFor(state),
    ...(focusQueue === undefined ? {} : { focusQueue }),
    ...(detailSurface === undefined ? {} : { detail: detailSurface }),
    ...(readState === undefined ? {} : { readState }),
  });
  createRoot(host).render(<View sessionId="preview" />);

  // The default state is the view's own mount behaviour: the workspace answer
  // prefills and loads, so scripting a click here would hide what it shows.
  if (state === "idle" || state === "focus" || state === "default") return;
  if (state === "select") {
    whenPresent('[data-testid="quote-lines"]', () => dragFocusRange());
    return;
  }
  // Wait for the commit, then drive the load. The populated states also select
  // a row once the rows exist, so a screenshot shows both panes doing their
  // job; the diff state opens the fixture pull, whose file list auto-opens the
  // largest change and lands on its first edit.
  whenPresent('[data-testid="repo-input"]', () => {
    driveLoad();
    if (state === "list") whenPresent('[data-testid="pr-row"]', selectFirstRow);
    // The comments state opens the same fixture pull as the diff state: its
    // StatCard change carries the fixture threads, one rooted on the added
    // line with two replies, one orphan tolerated as a root, and a general
    // conversation under the meta header.
    if (
      state === "diff" || state === "comments" || state === "comments-long" ||
      state === "detail" || state === "conflict" || state === "detail-failed" ||
      state === "body-long"
    ) {
      selectFixturePull();
    }
  });
}

const host = document.getElementById("root");
if (host === null) throw new Error("preview: #root is missing");

applyTheme(requestedTheme(window.location.search));
mount(host, requestedState(window.location.search));
wireThemeToggle();

// The page carries its own type scale; the host normally publishes these on the
// document root, and without them the view would fall back to its own defaults
// and stop matching the real tab's proportions.
document.documentElement.style.cssText = HOST_DEFAULTS;