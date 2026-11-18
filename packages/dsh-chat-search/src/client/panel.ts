/**
 * The search panel.
 *
 * Built from raw DOM rather than React on purpose: this slice has no state tree
 * worth componentising, and pulling React in would add a platform dependency to
 * the client bundle for one input and four buttons. The panel is portalled to
 * `document.body` because the conversation header clips and fades its overflow
 * after the utilities band, so a panel mounted inside the header would be cut
 * off at the edges.
 *
 * The panel owns two counts that are not the same number. The DOM count is what
 * the highlighter found in the rendered transcript; the host count is what the
 * whole session log contains. They differ whenever history is unloaded, a
 * process row is collapsed, or the scan budget ran out, and the panel says which
 * of those it is rather than showing one number that is quietly wrong.
 *
 * @module dsh-chat-search/panel
 */

import {
  HIGHLIGHT_ACTIVE,
  HIGHLIGHT_ALL,
  createHighlighter,
  type HighlightHandle,
  type HighlightSpan,
} from "./highlight.ts";
import { createJumper, type JumperDeps, type JumpOutcome } from "./jump.ts";
import { wholeWordSource } from "../pattern.ts";

/** The route the host half serves; relative because the GUI port changes per boot. */
export const SEARCH_ROUTE = "/chat-search/api/search";

/** Debounce before a keystroke becomes a query. */
export const QUERY_DEBOUNCE_MS = 150;

/** One hit as the host route returns it. */
interface HostHit {
  readonly seq: number;
  readonly turn: number | null;
  /** Host conversation-node identity, when the event has one. */
  readonly nodeKey?: string;
  /** The matched text, used to find the same occurrence in the rendered row. */
  readonly text: string;
}

/** The host route's answer, narrowed to the fields the panel reads. */
interface HostAnswer {
  readonly total: number;
  readonly hits: readonly HostHit[];
  readonly scannedChars: number;
  readonly totalChars: number;
  readonly stopReason: string | null;
  readonly unitTruncated?: boolean;
  readonly degraded?: boolean;
}

/**
 * A debounce timer id.
 *
 * Not `number`: the package is typechecked with both DOM and Node typings in
 * scope, and Node's `setTimeout` answers a `Timeout` object. Naming the union
 * keeps the injected and default schedulers interchangeable.
 */
export type TimerHandle = ReturnType<typeof setTimeout>;

/**
 * Layers that own Escape while they are on screen.
 *
 * Presence is not openness: the host keeps dialog shells mounted while hidden.
 * `checkVisibility` answers for the engine's own visibility rules, and the
 * attribute checks cover the cheap cases where it is unavailable.
 */
const ESCAPE_OWNERS = [
  '[role="menu"]',
  '[role="listbox"]',
  '[role="dialog"]',
  '[aria-modal="true"]',
  '[data-shortcut-modal]',
  '[data-popup-open="true"]',
].join(",");

function isOnScreen(element: Element): boolean {
  if (element.hasAttribute("hidden") || element.getAttribute("aria-hidden") === "true") return false;
  const check = (element as HTMLElement).checkVisibility;
  if (typeof check === "function") return check.call(element, { visibilityProperty: true });
  return true;
}

function hostPopupOwnsEscape(doc: Document): boolean {
  return Array.from(doc.querySelectorAll(ESCAPE_OWNERS)).some(isOnScreen);
}

/** What the panel needs from the page; all injectable for tests. */
export interface PanelDeps {
  /** The element the panel is appended to; defaults to `document.body`. */
  readonly host?: () => HTMLElement;
  /** The transcript root the highlighter scans; defaults to the chat flow's parent. */
  readonly transcript?: () => HTMLElement | null;
  /** The session whose log the host route reads. */
  readonly sessionId?: () => string | null;
  /** `fetch`, injected so tests need no server. */
  readonly fetch?: typeof fetch;
  /** Timer scheduling for the debounce; defaults to `setTimeout`. */
  readonly schedule?: (run: () => void, ms: number) => TimerHandle;
  /** Cancel for the debounce; defaults to `clearTimeout`. */
  readonly cancel?: (handle: TimerHandle) => void;
  /** Jumper seams, so the panel's paging can be stubbed. */
  readonly jumper?: JumperDeps;
}

/** The panel handle the entry drives. */
export interface PanelHandle {
  /** Show the panel, focusing the input; a no-op when already open. */
  open(): void;
  /** Hide the panel, clear the highlight and forget the query. */
  close(): void;
  /** Whether the panel is currently mounted. */
  isOpen(): boolean;
  /**
   * Step to the next (+1) or previous (-1) hit.
   *
   * Exposed so the chord handlers can drive the panel without reaching into its
   * DOM; the panel stays the only thing that knows what "current" means.
   * @param delta - +1 for next, -1 for previous.
   */
  step(delta: 1 | -1): void;
  /** Remove the panel and release every listener. */
  dispose(): void;
}

/** Read the host's session id from the DOM, if the shell exposes one. */
export function sessionIdFromDocument(doc: Document): string | null {
  const holder = doc.querySelector("[data-conversation-session]");
  return holder?.getAttribute("data-conversation-session") ?? null;
}

/** The transcript root: the chat flow's parent, which holds the rows. */
function transcriptFromDocument(doc: Document): HTMLElement | null {
  const flow = doc.querySelector('[data-slot="conversation.chat.flow"]');
  return flow?.parentElement ?? null;
}

/** What one HTTP answer means to the panel. */
export type AnswerReading =
  | { readonly kind: "answer"; readonly answer: HostAnswer }
  | { readonly kind: "rejected"; readonly message: string }
  | { readonly kind: "unavailable" };

/**
 * Read the host's answer without letting an absent route look like a search bug.
 *
 * The body is taken as text and parsed by hand, because the two failure modes
 * that actually occur here both break `response.json()`: a profile without the
 * search route answers with the static file server's empty 405, and an empty
 * body makes `json()` throw a parse error. Neither says anything about the
 * pattern the reader typed, so neither belongs in the error line.
 * @param response - the fetch result.
 * @returns the parsed answer, a rejection worth showing, or "host unavailable".
 */
export async function readAnswer(response: Response): Promise<AnswerReading> {
  let text: string;
  try {
    text = await response.text();
  } catch {
    return { kind: "unavailable" };
  }

  let parsed: unknown;
  try {
    parsed = text.trim() === "" ? undefined : JSON.parse(text);
  } catch {
    return { kind: "unavailable" };
  }

  const record = typeof parsed === "object" && parsed !== null ? (parsed as Record<string, unknown>) : null;
  if (!response.ok) {
    // A 400 from the route carries `{ error, message? }`: the host understood
    // the request and refused the pattern, which is the one case the reader
    // needs spelled out.
    const code = record?.["error"];
    if (typeof code === "string") {
      const detail = record?.["message"];
      return { kind: "rejected", message: typeof detail === "string" ? detail : code };
    }
    return { kind: "unavailable" };
  }

  if (record === null || typeof record["total"] !== "number") return { kind: "unavailable" };
  return { kind: "answer", answer: record as unknown as HostAnswer };
}

/**
 * Turn a compiler message into something worth showing.
 *
 * V8 says `Invalid regular expression: /\b(/u: Unterminated group`: two layers
 * of wrapper, the source echoed back, then the reason. The reader only needs the
 * reason, and prefixing it keeps the line self-explanatory when the panel is
 * zoomed past.
 * @param message - the raw compiler message.
 * @returns the sentence to show.
 */
export function readablePatternError(message: string): string {
  const reason = message.includes(": ") ? message.slice(message.lastIndexOf(": ") + 2) : message;
  return `Invalid pattern: ${reason}`;
}

/**
 * Create the panel.
 *
 * Nothing is mounted until `open`, so a session that never searches pays nothing
 * for this plugin beyond the shortcut registration.
 * @param deps - injectable seams; every one has a production default.
 * @returns the handle the entry drives.
 */
export function createPanel(deps: PanelDeps = {}): PanelHandle {
  const owner: Document | undefined = (globalThis as { document?: Document }).document;
  if (owner === undefined) throw new Error("dsh-chat-search: no document to mount the panel in");
  // Rebound as non-optional so the closures below capture a definite document:
  // a `Document | undefined` captured by a hoisted function loses the narrowing
  // that the throw above establishes.
  const doc: Document = owner;

  const schedule = deps.schedule ?? ((run: () => void, ms: number) => setTimeout(run, ms));
  const cancel = deps.cancel ?? ((handle: TimerHandle) => clearTimeout(handle));
  const doFetch = deps.fetch ?? ((input: string, init?: RequestInit) => fetch(input, init));

  let root: HTMLElement | null = null;
  let input: HTMLInputElement | null = null;
  let countLabel: HTMLElement | null = null;
  let countCurrent: HTMLElement | null = null;
  let countTotal: HTMLElement | null = null;
  let highlighter: HighlightHandle | null = null;
  let highlighterRoot: HTMLElement | null = null;
  let jumper: ReturnType<typeof createJumper> | null = null;

  let mode: "literal" | "regex" = "literal";
  let caseSensitive = false;
  let wholeWord = false;

  let debounce: TimerHandle | null = null;
  let inFlight: AbortController | null = null;
  let navigationRevision = 0;
  /** Host-side hits for the current query, in host order. */
  let hostHits: readonly HostHit[] = [];
  /** Index into `hostHits`, which is the panel's notion of "current match". */
  let current = 0;
  /** The host's whole-session total for the current query. */
  let hostTotal = 0;
  /** What the highlighter found in the loaded window. */
  let domTotal = 0;
  /** The last host answer, kept so a step can re-render the coverage note. */
  let lastAnswer: HostAnswer | null = null;
  /**
   * False when the whole-session count cannot be trusted.
   *
   * Set when the host reports a degraded read or when there is no session to ask
   * about. The panel then shows the local count and says so, rather than
   * presenting a number that silently covers less than it claims.
   */
  let hostCountUsable = true;
  // Kept across close() on purpose: reopening a finder and finding the previous
  // query gone forces the reader to retype what they were already looking at.
  let lastQuery = "";
  // True between issuing the host request and its answer landing. The local
  // count is already on screen by then, and without this the reader sees it
  // settle at a smaller number first and jump a second later.
  let pendingAnswer = false;
  let prevButton: HTMLButtonElement | null = null;
  let nextButton: HTMLButtonElement | null = null;
  let statusLabel: HTMLElement | null = null;
  let wholeWordButton: HTMLButtonElement | null = null;
  // The last failure worth showing, kept outside the DOM so renderCounts can
  // decide its precedence against the coverage notes.
  let errorText = "";
  // Why the current match has no visible highlight, when that is the case. Kept
  // apart from `errorText` because nothing failed: the text is simply not on
  // screen, and the reader needs to know that rather than see a silent no-op.
  let stepNote = "";
  // The painted match, named by identity instead of list index: expanding a
  // collapsed step adds matches around it, which would shift an index.
  let localAnchor: { nodeKey: string | null; text: string; occurrence: number } | null = null;
  // Where focus was when the panel opened, so closing can hand it back.
  let restoreFocusTo: HTMLElement | null = null;
  // Set while the pattern the reader typed does not compile, which is what
  // hides the counter: a refused pattern has no count to report.
  let builtPatternIsInvalid = false;
  /**
   * False when the current view has no chat flow to scan.
   *
   * A file or Git view still renders the header, so the chord opens the panel
   * there; reporting zero would claim a search ran and found nothing, when in
   * fact there was nothing to search.
   */
  let transcriptMissing = false;

  /** The transcript root, resolved fresh because the shell remounts it. */
  function transcript(): HTMLElement | null {
    // The injected seam wins even when it answers null: null is a real answer
    // ("this view has no chat flow"), not a missing one, and falling back to the
    // document would hide exactly the case the panel needs to report.
    if (deps.transcript !== undefined) return deps.transcript();
    return transcriptFromDocument(doc);
  }

  /**
   * Drop both registry entries directly.
   *
   * Belt and braces beside `highlighter.clear()`: the handle only exists once a
   * query has run, so teardown cannot rely on it to have removed the names.
   */
  function clearHighlightRegistry(): void {
    const scope = globalThis as {
      CSS?: { highlights?: { delete(name: string): boolean } };
    };
    const registry = scope.CSS?.highlights;
    if (registry === undefined) return;
    registry.delete(HIGHLIGHT_ALL);
    registry.delete(HIGHLIGHT_ACTIVE);
  }

  function ensureHighlighter(): HighlightHandle {
    const currentRoot = transcript();
    if (highlighter === null || highlighterRoot !== currentRoot) {
      highlighter?.clear();
      highlighter = createHighlighter(currentRoot ?? undefined);
      highlighterRoot = currentRoot;
    }
    return highlighter;
  }

  function ensureJumper(): ReturnType<typeof createJumper> {
    if (jumper === null) jumper = createJumper(deps.jumper ?? {});
    return jumper;
  }

  /** The pattern the current switches describe, or a reason it cannot be built. */
  function buildPattern(): { pattern: RegExp } | { error: string } {
    const text = input?.value ?? "";
    if (text.trim() === "") return { error: "" };
    const source = mode === "literal" ? text.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&") : text;
    const wrapped = wholeWord && mode === "literal" ? wholeWordSource(source) : source;
    const flags = caseSensitive ? "gu" : "giu";
    try {
      return { pattern: new RegExp(wrapped, flags) };
    } catch (error) {
      return { error: error instanceof Error ? error.message : "invalid pattern" };
    }
  }

  /** Write the counter and the coverage note from the tracked totals. */
  /**
   * Paint the counter, the state line and the navigation buttons.
   *
   * Three things are deliberately separated here. The numerator carries the
   * reader's position and gets the only strong type in the panel; the total is
   * supporting detail. An empty query hides the counter entirely, because `0/0`
   * cannot say whether a search ran. And the state line shows one sentence at a
   * time: a row that concatenates coverage caveats with failures reads as noise
   * right where the reader needs the one fact that is wrong.
   */
  function renderCounts(): void {
    const query = input?.value.trim() ?? "";
    const searching = query !== "";
    const answer = lastAnswer;

    if (countLabel !== null) {
      const hidden = !searching || transcriptMissing || builtPatternIsInvalid;
      countLabel.hidden = hidden;
      countLabel.removeAttribute("data-pending");
      if (!hidden && countCurrent !== null && countTotal !== null) {
        const empty = hostTotal === 0 && !pendingAnswer && hostCountUsable;
        // Both spans are written on every pass instead of swapping in a bare
        // text node: replacing the children once would detach the spans, and the
        // next pass would then append its ellipsis next to a node nobody updates.
        countLabel.toggleAttribute("data-chat-search-empty-count", empty);
        countCurrent.hidden = empty;
        countCurrent.textContent = empty ? "" : String(hostTotal === 0 ? 0 : current + 1);
        if (empty) {
          countTotal.textContent = "No results";
        } else {
          countTotal.textContent = pendingAnswer ? `/${hostTotal}…` : `/${hostTotal}`;
        }
        if (pendingAnswer) countLabel.setAttribute("data-pending", "");
      }
    }

    const canStep = hostHits.length > 0 || domTotal > 0;
    for (const button of [prevButton, nextButton]) {
      if (button === null) continue;
      button.disabled = !searching || !canStep;
      button.title = button.disabled
        ? "No matches to step through"
        : button === nextButton
          ? "Next match (Enter)"
          : "Previous match (Shift+Enter)";
    }

    if (statusLabel === null) return;
    const notes: string[] = [];
    if (stepNote !== "") {
      // The reader just pressed Enter, so this is the sentence they are looking
      // for; coverage caveats can wait behind it.
      notes.push(stepNote);
    }
    if (transcriptMissing) {
      notes.push("Nothing to search here. Open a chat first.");
    }
    if (!hostCountUsable && searching) {
      notes.push("Loaded messages only");
    }
    if (answer !== null) {
      if (answer.unitTruncated === true) notes.push("Some long messages were only partly searched");
      const budgeted = answer.stopReason === "char-budget" || answer.stopReason === "time-budget";
      if (budgeted && answer.totalChars > 0) {
        const share = Math.round((answer.scannedChars / answer.totalChars) * 100);
        notes.push(`Partial results (${share}% of conversation searched)`);
      }
      if (answer.stopReason === "event-hit-cap") {
        notes.push("One message has more matches than listed");
      }
      if (answer.total > domTotal) {
        notes.push(`${answer.total - domTotal} matches in older messages`);
      }
      const listed = answer.hits?.length ?? 0;
      if (answer.total > listed) {
        // Beyond the host's listing ceiling the arrows cannot reach the rest;
        // saying so is the difference between a limit and a bug.
        notes.push(`${answer.total - listed} matches are past the listing limit`);
      }
    }

    // An error outranks every caveat: while the pattern is refused or a jump
    // failed, the coverage notes are not what the reader needs.
    if (errorText !== "") {
      statusLabel.hidden = false;
      statusLabel.setAttribute("data-tone", "error");
      statusLabel.setAttribute("role", "alert");
      statusLabel.textContent = errorText;
      statusLabel.removeAttribute("title");
      return;
    }
    statusLabel.setAttribute("data-tone", "note");
    statusLabel.setAttribute("role", "status");
    statusLabel.hidden = notes.length === 0;
    statusLabel.textContent = notes[0] ?? "";
    if (notes.length > 1) statusLabel.title = notes.join("\n");
    else statusLabel.removeAttribute("title");
  }

  /**
   * Set the one status sentence, or clear it.
   * @param message - the sentence to show; empty clears the line.
   */
  function showError(message: string): void {
    errorText = message;
    renderCounts();
  }

  /** Navigate a selected range only while it still represents the latest action. */
  async function navigateRange(range: Range, revision: number): Promise<JumpOutcome | null> {
    const outcome = await ensureJumper().jumpRange(range);
    if (revision !== navigationRevision || outcome.status === "cancelled") return null;
    if (outcome.status === "landed") {
      errorText = "";
      ensureHighlighter().setActiveRange(outcome.range ?? range);
      renderCounts();
    } else {
      showError(outcome.status === "unreachable" ? "Can't reveal this match" : "Couldn't scroll to this match");
    }
    return outcome;
  }

  /**
   * Run one query: paint the loaded window, then ask the host for the whole log.
   *
   * The DOM pass runs first and synchronously so the reader sees highlights
   * immediately; the host answer arrives later and only corrects the total. That
   * ordering is what keeps typing responsive on a long conversation.
   */
  async function runQuery(): Promise<void> {
    const revision = navigationRevision;
    const built = buildPattern();
    if ("error" in built) {
      builtPatternIsInvalid = true;
      input?.setAttribute("aria-invalid", "true");
      showError(readablePatternError(built.error));
      ensureHighlighter().clear();
      hostHits = [];
      hostTotal = 0;
      domTotal = 0;
      lastAnswer = null;
      renderCounts();
      return;
    }
    errorText = "";
    stepNote = "";
    builtPatternIsInvalid = false;
    input?.removeAttribute("aria-invalid");

    transcriptMissing = transcript() === null;
    if (transcriptMissing) {
      // Nothing to scan, so nothing to count: clear the stale result and say why
      // rather than leaving the previous view's hits on screen. The highlighter
      // is only touched when one already exists, because creating it here would
      // need a transcript root that this branch has just established is absent.
      highlighter?.clear();
      hostHits = [];
      hostTotal = 0;
      domTotal = 0;
      lastAnswer = null;
      hostCountUsable = true;
      renderCounts();
      return;
    }

    const dom = ensureHighlighter().apply(built.pattern, 0);
    hostHits = [];
    current = 0;
    localAnchor = null;
    domTotal = dom.total;
    hostTotal = dom.total;
    lastAnswer = null;
    hostCountUsable = true;
    renderCounts();

    const sessionId = deps.sessionId?.() ?? sessionIdFromDocument(doc);
    if (sessionId === null) {
      // Without a session there is no host half to ask; the DOM count is all
      // there is, and the panel stays usable.
      hostHits = [];
      hostCountUsable = false;
      renderCounts();
      return;
    }

    // A newer query makes the older answer irrelevant, and leaving it in flight
    // would let a slow response overwrite a fresh one.
    inFlight?.abort();
    pendingAnswer = true;
    renderCounts();
    const controller = new AbortController();
    inFlight = controller;

    try {
      const response = await doFetch(SEARCH_ROUTE, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          sessionId,
          pattern: input?.value ?? "",
          mode,
          caseSensitive,
          wholeWord,
          // The host caps the list (default 1000) while still reporting the true
          // total, so asking for its ceiling is what keeps "3 of 3248" reachable
          // by the arrows instead of wrapping at a number the reader can never
          // see.
          maxHits: 5000,
        }),
        signal: controller.signal,
      });
      if (controller.signal.aborted) return;
      const reading = await readAnswer(response);
      if (controller.signal.aborted) return;
      if (reading.kind === "unavailable") {
        // The route can legitimately be absent (a profile without the session
        // query backend). The loaded window was already scanned and painted, so
        // the count stays; only the whole-session claim is withdrawn.
        hostHits = [];
        hostCountUsable = false;
        lastAnswer = null;
        renderCounts();
          return;
      }
      if (reading.kind === "rejected") {
        showError(reading.message);
        hostHits = [];
        hostCountUsable = false;
        lastAnswer = null;
        renderCounts();
        return;
      }
      const answer = reading.answer;
      if (answer.degraded === true) {
        // A degraded read says nothing about what is already rendered, so the
        // local count and ranges stand: overwriting them with the host's zero
        // would tell the reader their visible hit does not exist. Jumps keep
        // using the local ranges, which is why `hostHits` stays empty here.
        hostHits = [];
        hostCountUsable = false;
        lastAnswer = null;
        renderCounts();
        return;
      }
      hostHits = answer.hits ?? [];
      current = 0;
      hostTotal = answer.total;
      lastAnswer = answer;
      hostCountUsable = true;
      renderCounts();
      // A query highlights; it does not move the page. The first host hit can
      // live in unloaded history, and paging to it on every keystroke is what
      // turned a search into a sixty-thousand-pixel scroll. Enter is the move.
    } catch (error) {
      // An aborted fetch is the normal path when the reader keeps typing, so it
      // is not an error the panel should show.
      if (controller.signal.aborted) return;
      // The transport message ("Failed to fetch") describes the browser, not the
      // search; it goes in the tooltip while the line says what the reader can
      // act on.
      showError("Search request failed");
      if (statusLabel !== null && error instanceof Error) statusLabel.title = error.message;
    } finally {
      if (inFlight === controller) inFlight = null;
      // Cleared here rather than on each return path: every way out of the try
      // above lands here, and a stale ellipsis would claim a request is still
      // running after it has already failed.
      if (!controller.signal.aborted) {
        pendingAnswer = false;
        renderCounts();
      }
    }
  }

  /** Queue a query behind the debounce, replacing any pending one. */
  function scheduleQuery(): void {
    navigationRevision += 1;
    jumper?.cancel();
    inFlight?.abort();
    inFlight = null;
    pendingAnswer = false;
    if (debounce !== null) cancel(debounce);
    debounce = schedule(() => {
      debounce = null;
      void runQuery();
    }, QUERY_DEBOUNCE_MS);
  }


  /** Identify the freshly scanned span that paints the same text location. */
  /** Name a painted span by node, text, and its occurrence inside that node. */
  function anchorOf(span: HighlightSpan, spans: readonly HighlightSpan[]): { nodeKey: string | null; text: string; occurrence: number } {
    const same = spans.filter(candidate => candidate.nodeKey === span.nodeKey && candidate.text === span.text);
    return { nodeKey: span.nodeKey, text: span.text, occurrence: Math.max(0, same.indexOf(span)) };
  }

  /** Find the span a saved anchor names in a freshly scanned list. */
  function spanOfAnchor(spans: readonly HighlightSpan[]): HighlightSpan | null {
    if (localAnchor === null) return null;
    const same = spans.filter(span => span.nodeKey === localAnchor!.nodeKey && span.text === localAnchor!.text);
    return same[localAnchor.occurrence] ?? null;
  }

  function spanAtRange(spans: readonly HighlightSpan[], range: Range): HighlightSpan | null {
    return spans.find(span =>
      span.range.startContainer === range.startContainer
      && span.range.startOffset === range.startOffset
      && span.range.endContainer === range.endContainer
      && span.range.endOffset === range.endOffset) ?? null;
  }

  /** Resolve a host hit within its own conversation node, without wrapping or crossing Turns. */
  function spanFor(hit: HostHit, index: number): HighlightSpan | null {
    if (typeof hit.text !== "string") return null;
    const sameIdentity = (other: HostHit): boolean =>
      other.text === hit.text && (hit.nodeKey === undefined
        ? hit.turn !== null && other.nodeKey === undefined && other.turn === hit.turn
        : other.nodeKey === hit.nodeKey);
    const pool = ensureHighlighter().spans().filter(span =>
      span.text === hit.text && (hit.nodeKey === undefined
        ? hit.turn !== null && span.turn === hit.turn
        : span.nodeKey === hit.nodeKey));
    const matchingHits = hostHits.filter(sameIdentity);
    // Missing, extra, or unlisted matches make occurrence-order mapping ambiguous.
    if (pool.length === 0 || pool.length !== matchingHits.length) return null;
    if (hit.nodeKey === undefined && pool.length !== 1) return null;
    const occurrence = hostHits.slice(0, index).filter(sameIdentity).length;
    return pool[occurrence] ?? null;
  }

  /** Page only when needed and scroll only after the hit has an identifiable range. */
  async function navigateHostHit(hit: HostHit, index: number, pattern: RegExp, revision: number): Promise<void> {
    let target = spanFor(hit, index);
    ensureHighlighter().setActiveRange(target?.range ?? null);
    stepNote = target === null ? "Looking for this match in loaded messages" : "";
    renderCounts();

    if (target === null) {
      const result = await ensureJumper().page(hit.seq, () => {
        const root = transcript();
        if (root === null || typeof hit.text !== "string") return false;
        if (hit.nodeKey === undefined) return root.textContent?.includes(hit.text) === true;
        return [...root.querySelectorAll<HTMLElement>("[data-chat-node-key]")].some(node =>
          node.getAttribute("data-chat-node-key") === hit.nodeKey && node.textContent?.includes(hit.text) === true);
      });
      if (revision !== navigationRevision || result === "cancelled") return;
      if (result === "ready") {
        const refreshed = ensureHighlighter().apply(pattern, -1);
        domTotal = refreshed.total;
        target = spanFor(hit, index);
      }
    }
    if (revision !== navigationRevision) return;
    if (target === null) {
      stepNote = "Can't locate this match in the rendered conversation";
      errorText = "";
      renderCounts();
      return;
    }
    stepNote = "";
    ensureHighlighter().setActiveRange(target.range);
    renderCounts();
    const outcome = await navigateRange(target.range, revision);
    if (outcome?.range === undefined || revision !== navigationRevision) return;
    // The expansion replaced the preview subtree; rescan so later hits resolve
    // against the new DOM, but keep painting the exact range that was expanded.
    const refreshed = ensureHighlighter().apply(pattern, -1);
    domTotal = refreshed.total;
    if (outcome.range.startContainer.isConnected) ensureHighlighter().setActiveRange(outcome.range);
  }

  /**
   * Move to the next or previous hit.
   *
   * The current hit is a host hit, so stepping can land on a Turn that is not
   * rendered yet; the jumper pages history in that case and the highlighter is
   * re-applied afterwards so the new row gets its highlight.
   * @param delta - +1 for next, -1 for previous.
   */
  async function step(delta: number): Promise<void> {
    const built = buildPattern();
    if ("error" in built) return;
    const revision = ++navigationRevision;
    if (pendingAnswer) {
      inFlight?.abort();
      inFlight = null;
      pendingAnswer = false;
      hostCountUsable = false;
    }

    const spans = ensureHighlighter().spans();
    if (spans.length === 0 && hostHits.length > 0) {
      // Nothing matching is rendered. Only here is paging history the right
      // answer: the reader pressed Enter on a count whose every match lives
      // outside the loaded window. Doing it on every press instead is what sent
      // the transcript to the top of a sixty-thousand-pixel log.
      stepNote = "Looking for this match in loaded messages";
      renderCounts();
      await navigateHostHit(hostHits[0]!, 0, built.pattern, revision);
      return;
    }
    if (spans.length === 0) {
      // The transcript was rebuilt under the panel; keep the counter honest
      // even though there is no Range left to scroll to.
      if (domTotal === 0) return;
      current = (current + delta + domTotal) % domTotal;
      renderCounts();
      return;
    }

    // Stepping stays inside the rendered window. The host count still names the
    // real total, and the note below the counter says how many live in older
    // messages; walking those would mean loading them on every press.
    const painted = spanOfAnchor(spans);
    const base = painted === null ? (delta > 0 ? -1 : 0) : spans.indexOf(painted);
    current = (base + delta + spans.length) % spans.length;
    const target = spans[current] ?? null;
    // Record the intended match before the jump resolves: a second Enter during
    // the animation must advance from here, not restart at the first match.
    if (target !== null) localAnchor = anchorOf(target, spans);
    stepNote = target === null ? "This match is inside a collapsed step" : "";
    ensureHighlighter().setActiveRange(target?.range ?? null);
    renderCounts();
    if (target === null) return;

    const outcome = await navigateRange(target.range, revision);
    if (outcome?.status !== "landed" || revision !== navigationRevision) return;
    // Expanding a body replaces nodes and adds matches. Rescan, then name the
    // landed match by identity so the next press advances from it.
    const landedRange = outcome.range ?? target.range;
    const refreshed = ensureHighlighter().apply(built.pattern, -1);
    domTotal = refreshed.total;
    if (!hostCountUsable) hostTotal = refreshed.total;
    const selected = spanAtRange(refreshed.spans, landedRange) ?? spanOfAnchor(refreshed.spans);
    if (selected !== null && selected.range.startContainer.isConnected) {
      localAnchor = anchorOf(selected, refreshed.spans);
      current = refreshed.spans.indexOf(selected);
      ensureHighlighter().setActiveRange(selected.range);
    } else {
      localAnchor = null;
      ensureHighlighter().setActiveRange(landedRange.startContainer.isConnected ? landedRange : null);
    }
    renderCounts();
  }

  /**
   * Build the panel's DOM once.
   * @returns the panel root, so the caller does not have to re-narrow the field.
   */
  /**
   * Build the panel's DOM once.
   *
   * One row rather than three. The old layout stacked input, toggles and
   * previous/next into separate bands, which put the most pressed control
   * further from the caret than anything else and cost a hundred pixels of
   * transcript behind a floating card. The counter and the arrows now sit on the
   * input's own baseline, where the eye already is.
   * @returns the panel root, so the caller does not have to re-narrow the field.
   */
  function build(): HTMLElement {
    const element = doc.createElement("div");
    root = element;
    element.setAttribute("data-chat-search-panel", "");
    // A search landmark, so a screen reader announces what the reader landed in
    // rather than reading a bare group of buttons.
    element.setAttribute("role", "search");
    element.setAttribute("aria-label", "Find in conversation");
    // The global page-key handler leaves the modifier-less PageUp/PageDown to
    // the panel while it is open; the claim is "bare" so the Shift chord (the
    // session list) still passes through to the global layer.
    element.setAttribute("data-page-keys", "bare");
    // Escape belongs to the panel as a whole, not to the input: a reader whose
    // focus is on a toggle or an arrow must still be able to dismiss it.
    element.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close();
      }
    });

    const row = doc.createElement("div");
    row.setAttribute("data-chat-search-row", "");

    const field = doc.createElement("div");
    field.setAttribute("data-chat-search-field", "");

    input = doc.createElement("input");
    input.type = "search";
    input.setAttribute("data-chat-search-input", "");
    input.setAttribute("data-page-keys", "bare");
    input.setAttribute("aria-label", "Search this conversation");
    input.setAttribute("placeholder", "Search this conversation");
    input.addEventListener("input", () => {
      lastQuery = input?.value ?? "";
      scheduleQuery();
    });
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        void step(event.shiftKey ? -1 : 1);
      }
    });

    field.append(
      input,
      toggle(".*", "Use regular expression", () => mode === "regex", () => {
        mode = mode === "regex" ? "literal" : "regex";
        scheduleQuery();
      }),
      toggle("Aa", "Match case", () => caseSensitive, () => {
        caseSensitive = !caseSensitive;
        scheduleQuery();
      }),
      toggle("ab", "Match whole word", () => wholeWord, () => {
        wholeWord = !wholeWord;
        scheduleQuery();
      }),
    );

    // Mode survives close(), so a panel reopened in regex mode must show whole
    // word as unavailable from the first paint, not only after the next click.
    if (wholeWordButton !== null && mode === "regex") {
      wholeWordButton.disabled = true;
      wholeWordButton.title = "Whole word applies to plain-text search only";
    }

    countLabel = doc.createElement("span");
    countLabel.setAttribute("data-chat-search-count", "");
    countLabel.setAttribute("aria-live", "polite");
    countLabel.setAttribute("aria-atomic", "true");
    countCurrent = doc.createElement("span");
    countCurrent.setAttribute("data-chat-search-current", "");
    countTotal = doc.createElement("span");
    countTotal.setAttribute("data-chat-search-total", "");
    countLabel.append(countCurrent, countTotal);
    countLabel.hidden = true;

    prevButton = navButton("Previous match (Shift+Enter)", "M 10 3 L 5 8 L 10 13", () => void step(-1));
    nextButton = navButton("Next match (Enter)", "M 6 3 L 11 8 L 6 13", () => void step(1));
    prevButton.setAttribute("data-chat-search-nav", "previous");
    nextButton.setAttribute("data-chat-search-nav", "next");

    const closeButton = doc.createElement("button");
    closeButton.type = "button";
    closeButton.setAttribute("data-chat-search-close", "");
    closeButton.setAttribute("aria-label", "Close search");
    closeButton.title = "Close (Esc)";
    closeButton.append(svgIcon("M 4 4 L 12 12 M 12 4 L 4 12"));
    closeButton.addEventListener("click", () => close());

    row.append(field, countLabel, prevButton, nextButton, closeButton);

    statusLabel = doc.createElement("div");
    statusLabel.setAttribute("data-chat-search-status", "");
    statusLabel.setAttribute("data-tone", "note");
    statusLabel.hidden = true;

    element.append(row, statusLabel);
    return element;
  }

  /** A pressed-state toggle button. */
  function toggle(
    symbol: string,
    label: string,
    pressed: () => boolean,
    run: () => void,
  ): HTMLButtonElement {
    const button = doc.createElement("button");
    button.type = "button";
    button.setAttribute("data-chat-search-toggle", "");
    button.textContent = symbol;
    // The symbol is a finder convention, not a word: the accessible name and the
    // tooltip carry the meaning, which is also what makes `Aa` legible to a
    // reader who has never met it.
    button.setAttribute("aria-label", label);
    button.title = label;
    button.setAttribute("aria-pressed", String(pressed()));
    button.addEventListener("click", () => {
      run();
      button.setAttribute("aria-pressed", String(pressed()));
      // Whole word has no meaning for a pattern, so the toggle reports the
      // mode's effect instead of silently pretending to apply.
      wholeWordButton?.toggleAttribute("disabled", mode === "regex");
      if (wholeWordButton !== null) {
        wholeWordButton.title =
          mode === "regex" ? "Whole word applies to plain-text search only" : "Match whole word";
      }
    });
    if (symbol === "ab") wholeWordButton = button;
    return button;
  }

  /** A chevron button for stepping through matches. */
  function navButton(label: string, path: string, run: () => void): HTMLButtonElement {
    const button = doc.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", label);
    button.title = label;
    button.append(svgIcon(path));
    button.addEventListener("click", run);
    return button;
  }

  /**
   * Draw one 16px stroke icon.
   * @param path - the path data, in a 16px viewBox.
   * @returns the svg element.
   */
  function svgIcon(path: string): SVGSVGElement {
    const svg = doc.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.6");
    svg.setAttribute("stroke-linecap", "round");
    const shape = doc.createElementNS("http://www.w3.org/2000/svg", "path");
    shape.setAttribute("d", path);
    svg.append(shape);
    return svg;
  }

  /**
   * Anchor the panel under the conversation header's right edge.
   *
   * The corner marker is preferred because the header itself spans the full
   * width; falling back to the header keeps the panel near the trigger, and the
   * final fallback is the viewport corner so the panel is never off-screen.
   */
  function position(): void {
    if (root === null) return;
    const anchor =
      doc.querySelector("[data-conversation-header-corner]") ??
      doc.querySelector("[data-conversation-header]");
    const inset = 16;
    if (anchor === null) {
      root.style.top = `${inset}px`;
      root.style.right = `${inset}px`;
      return;
    }
    const rect = anchor.getBoundingClientRect();
    root.style.top = `${Math.round(rect.bottom + inset / 2)}px`;
    root.style.right = `${Math.max(inset, Math.round(doc.defaultView?.innerWidth ?? 0) - rect.right)}px`;
  }

  /**
   * Mount the panel and put the caret in the field.
   *
   * Reopening restores the previous query instead of starting blank: a reader who
   * dismissed the panel to read a paragraph has not finished searching. A text
   * selection in the transcript seeds the field, which is what makes "select a
   * word, hit the shortcut" work the way every other finder does.
   */
  function open(): void {
    if (root !== null) {
      input?.focus();
      input?.select();
      return;
    }
    // Duck-typed rather than `instanceof HTMLElement`: this module is loaded in
    // contexts (and tests) where the constructor is not a global, and the only
    // capability needed afterwards is `focus()`.
    const active: Element | null = doc.activeElement;
    restoreFocusTo =
      active !== null && typeof (active as HTMLElement).focus === "function"
        ? (active as HTMLElement)
        : null;
    const element = build();
    const host = deps.host?.() ?? doc.body;
    host.append(element);
    // Escape is the panel's dismiss gesture wherever focus is; a visible host
    // menu or dialog still owns it, because that layer is the reader's context.
    doc.addEventListener("keydown", onEscape, true);
    position();
    // The panel is anchored to the header corner, which moves when the window is
    // resized; without this the card keeps a stale right offset and drifts off
    // the corner or off screen.
    doc.defaultView?.addEventListener("resize", position);
    if (input !== null) {
      const seeded = lastQuery === "" ? selectionSeed() : "";
      if (seeded !== "") lastQuery = seeded;
      input.value = lastQuery;
      input.focus();
      input.select();
      if (lastQuery.trim() !== "") scheduleQuery();
    }
    syncTriggerExpanded(true);
  }

  /**
   * Read the transcript selection as a starting query.
   * @returns the first line, trimmed and bounded, or an empty string.
   */
  function selectionSeed(): string {
    const transcriptRoot = transcript();
    const selection = doc.defaultView?.getSelection?.();
    if (transcriptRoot === null || selection === null || selection === undefined) return "";
    if (selection.rangeCount === 0) return "";
    const range = selection.getRangeAt(0);
    if (!transcriptRoot.contains(range.commonAncestorContainer)) return "";
    const text = selection.toString().split("\n")[0]?.trim() ?? "";
    return text.slice(0, 120);
  }

  /** Mirror the panel's open state onto the header trigger. */
  function syncTriggerExpanded(expanded: boolean): void {
    const trigger = doc.querySelector("[data-chat-search-trigger]");
    trigger?.setAttribute("aria-expanded", String(expanded));
  }

  function onEscape(event: KeyboardEvent): void {
    if (event.key !== "Escape" || root === null) return;
    if (hostPopupOwnsEscape(doc)) return;
    event.preventDefault();
    event.stopPropagation();
    close();
  }

  function close(): void {
    navigationRevision += 1;
    doc.removeEventListener("keydown", onEscape, true);
    jumper?.dispose();
    jumper = null;
    if (debounce !== null) {
      cancel(debounce);
      debounce = null;
    }
    inFlight?.abort();
    inFlight = null;
    doc.defaultView?.removeEventListener("resize", position);
    // Cleared unconditionally rather than through the handle: a panel that was
    // opened and closed without ever running a query has no highlighter yet, and
    // a registration left behind by an earlier query would keep painting matches
    // for a panel the reader has dismissed.
    highlighter?.clear();
    clearHighlightRegistry();
    root?.remove();
    root = null;
    input = null;
    countLabel = null;
    countCurrent = null;
    countTotal = null;
    statusLabel = null;
    prevButton = null;
    nextButton = null;
    wholeWordButton = null;
    errorText = "";
    builtPatternIsInvalid = false;
    pendingAnswer = false;
    hostHits = [];
    current = 0;
    hostTotal = 0;
    domTotal = 0;
    lastAnswer = null;
    hostCountUsable = true;
    transcriptMissing = false;
    syncTriggerExpanded(false);
    // Focus returns to where the reader was. Dropping it on `body` leaves a
    // keyboard reader with no position at all, which is worse than the panel
    // never having opened.
    const back = restoreFocusTo;
    restoreFocusTo = null;
    if (back !== null && back.isConnected) {
      back.focus();
      return;
    }
    doc.querySelector<HTMLElement>("[data-chat-search-trigger]")?.focus();
  }

  return {
    open,
    close,
    isOpen: () => root !== null,
    step(delta: 1 | -1): void {
      void step(delta);
    },
    dispose(): void {
      close();
      // The jumper owns a flash timer; dropping it here is what keeps a disposed
      // panel from leaving a row marked after the plugin is gone.
      jumper?.dispose();
      highlighter = null;
      jumper = null;
    },
  };
}
