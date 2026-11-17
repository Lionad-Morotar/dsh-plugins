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
import type { PrReviewRuntime } from "./runtime.ts";
import { ensureStyles } from "./styles.ts";
import { createPrReviewView, type PrReviewViewStrings } from "./view.tsx";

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
      throw new Error(`preview: no chunk bundled for ${specifier}`);
    },
  },
);
bootHighlight(previewRequire);
bootDetail(previewRequire);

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
};

/** Which static state the page should show. */
type PreviewState = "list" | "diff" | "comments" | "empty" | "no-credential" | "error" | "loading" | "idle";

/**
 * Read the requested state from the query string.
 * @param search - the page's query string.
 * @returns the requested state; the populated list is the default.
 */
function requestedState(search: string): PreviewState {
  const value = new URLSearchParams(search).get("state");
  return value === "diff" ||
    value === "comments" ||
    value === "empty" ||
    value === "no-credential" ||
    value === "error" ||
    value === "loading" ||
    value === "idle"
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
  if (state === "no-credential") {
    return createFixtureRuntime({ credential: { configured: false, writable: true }, listError: "no-credential" });
  }
  if (state === "error") return createFixtureRuntime({ listError: "rate-limited" });
  if (state === "loading") return createFixtureRuntime({ latencyMs: 600_000 });
  if (state === "empty") {
    return { ...createFixtureRuntime(), loadPulls: async () => ({ ok: true, pulls: [], truncated: false }) };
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
 * Mount the view into the page.
 * @param host - the element the view renders into.
 * @param state - the requested static state.
 */
function mount(host: HTMLElement, state: PreviewState): void {
  ensureStyles();
  const View = createPrReviewView({ strings: STRINGS, runtime: runtimeFor(state) });
  createRoot(host).render(<View sessionId="preview" />);

  if (state === "idle") return;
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
    if (state === "diff" || state === "comments") selectFixturePull();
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