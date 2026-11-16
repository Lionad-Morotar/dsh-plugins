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

import { HIGHLIGHT_ACTIVE, HIGHLIGHT_ALL, createHighlighter, type HighlightHandle } from "./highlight.ts";
import { createJumper, type JumperDeps } from "./jump.ts";

/** The route the host half serves; relative because the GUI port changes per boot. */
export const SEARCH_ROUTE = "/chat-search/api/search";

/** Debounce before a keystroke becomes a query. */
export const QUERY_DEBOUNCE_MS = 150;

/** One hit as the host route returns it. */
interface HostHit {
  readonly seq: number;
  readonly turn: number | null;
}

/** The host route's answer, narrowed to the fields the panel reads. */
interface HostAnswer {
  readonly total: number;
  readonly hits: readonly HostHit[];
  readonly scannedChars: number;
  readonly totalChars: number;
  readonly stopReason: string | null;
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
function sessionIdFromDocument(doc: Document): string | null {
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
  let noteLabel: HTMLElement | null = null;
  let errorLabel: HTMLElement | null = null;
  let highlighter: HighlightHandle | null = null;
  let jumper: ReturnType<typeof createJumper> | null = null;

  let mode: "literal" | "regex" = "literal";
  let caseSensitive = false;
  let wholeWord = false;

  let debounce: TimerHandle | null = null;
  let inFlight: AbortController | null = null;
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
    if (highlighter === null) highlighter = createHighlighter(transcript() ?? undefined);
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
    const wrapped = wholeWord && mode === "literal" ? `\\b${source}\\b` : source;
    const flags = caseSensitive ? "gu" : "giu";
    try {
      return { pattern: new RegExp(wrapped, flags) };
    } catch (error) {
      return { error: error instanceof Error ? error.message : "invalid pattern" };
    }
  }

  /** Write the counter and the coverage note from the tracked totals. */
  function renderCounts(): void {
    const answer = lastAnswer;
    if (countLabel !== null) {
      const shown = hostTotal === 0 ? 0 : current + 1;
      countLabel.textContent = `${shown}/${hostTotal}`;
    }
    if (noteLabel === null) return;
    const notes: string[] = [];
    if (transcriptMissing) {
      notes.push("no conversation content in this view, switch back to the chat view to search");
    }
    if (!hostCountUsable) {
      // One line, not two: "the whole-session count is unavailable" and "this
      // only covers loaded content" are the same caveat from the reader's side.
      notes.push("loaded content only, whole-session count unavailable");
    }
    if (answer !== null) {
      const budgeted = answer.stopReason === "char-budget" || answer.stopReason === "time-budget";
      if (budgeted) {
        const scanned = (answer.scannedChars / (1024 * 1024)).toFixed(1);
        const total = (answer.totalChars / (1024 * 1024)).toFixed(1);
        notes.push(`scanned ${scanned}/${total} MiB`);
      }
      if (answer.stopReason === "event-hit-cap") {
        notes.push("some hits in one message are not listed");
      }
      if (domTotal < hostTotal) {
        // The gap is explainable, so it is explained rather than left to look
        // like a bug: unloaded history, collapsed process rows, or an unscanned
        // tail are the only three causes.
        notes.push(`${hostTotal - domTotal} outside the loaded window`);
      }
    }
    noteLabel.textContent = notes.join(" · ");
  }

  /**
   * Show a message in the error line.
   *
   * The counter is left alone: a jump that could not land, or a request that
   * failed, says nothing about how many matches exist. Zeroing the count here
   * would tell the reader the search found nothing, which is a different and
   * usually false statement.
   * @param message - the line to show; empty clears it.
   */
  function showError(message: string): void {
    if (errorLabel !== null) errorLabel.textContent = message;
  }

  /**
   * Run one query: paint the loaded window, then ask the host for the whole log.
   *
   * The DOM pass runs first and synchronously so the reader sees highlights
   * immediately; the host answer arrives later and only corrects the total. That
   * ordering is what keeps typing responsive on a long conversation.
   */
  async function runQuery(): Promise<void> {
    const built = buildPattern();
    if ("error" in built) {
      showError(built.error);
      ensureHighlighter().clear();
      hostHits = [];
      hostTotal = 0;
      domTotal = 0;
      lastAnswer = null;
      renderCounts();
      return;
    }
    if (errorLabel !== null) errorLabel.textContent = "";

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
    current = 0;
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
      if (hostHits.length > 0) ensureHighlighter().setActive(0);
    } catch (error) {
      // An aborted fetch is the normal path when the reader keeps typing, so it
      // is not an error the panel should show.
      if (controller.signal.aborted) return;
      showError(error instanceof Error ? error.message : "search failed");
    } finally {
      if (inFlight === controller) inFlight = null;
    }
  }

  /** Queue a query behind the debounce, replacing any pending one. */
  function scheduleQuery(): void {
    if (debounce !== null) cancel(debounce);
    debounce = schedule(() => {
      debounce = null;
      void runQuery();
    }, QUERY_DEBOUNCE_MS);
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
    if (hostHits.length === 0) return;
    const built = buildPattern();
    if ("error" in built) return;

    current = (current + delta + hostHits.length) % hostHits.length;
    const hit = hostHits[current];
    if (hit === undefined) return;

    // Move the active layer first so the reader sees the new match immediately,
    // then ask the host to bring its row on screen. The host total is the one
    // already on the counter; only the numerator changes here.
    ensureHighlighter().setActive(current);
    renderCounts();

    const outcome = await ensureJumper().jump({ seq: hit.seq, turn: hit.turn });
    // Re-apply after paging: a row that just mounted has no ranges yet, so the
    // active layer would otherwise point at a range that no longer exists.
    const refreshed = ensureHighlighter().apply(built.pattern, current);
    domTotal = refreshed.total;
    renderCounts();
    if (outcome.status !== "landed") {
      showError(
        outcome.status === "unreachable" ? "hit is outside loaded history" : "could not scroll to hit",
      );
    }
  }

  /**
   * Build the panel's DOM once.
   * @returns the panel root, so the caller does not have to re-narrow the field.
   */
  function build(): HTMLElement {
    const element = doc.createElement("div");
    root = element;
    element.setAttribute("data-chat-search-panel", "");
    // The host's page-key handler must leave PageUp/PageDown to the panel, whose
    // input owns those keys while it is open.
    element.setAttribute("data-page-keys", "own");

    const top = doc.createElement("div");
    top.setAttribute("data-chat-search-row", "");

    input = doc.createElement("input");
    input.type = "search";
    input.setAttribute("data-chat-search-input", "");
    input.setAttribute("data-page-keys", "own");
    input.setAttribute("placeholder", "Search this conversation");
    input.addEventListener("input", scheduleQuery);
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        void step(event.shiftKey ? -1 : 1);
      }
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
    });

    countLabel = doc.createElement("span");
    countLabel.setAttribute("data-chat-search-count", "");
    countLabel.textContent = "0/0";

    top.append(input, countLabel);

    const toggles = doc.createElement("div");
    toggles.setAttribute("data-chat-search-row", "");
    toggles.append(
      toggle("Regex", () => mode === "regex", () => {
        mode = mode === "regex" ? "literal" : "regex";
        scheduleQuery();
      }),
      toggle("Aa", () => caseSensitive, () => {
        caseSensitive = !caseSensitive;
        scheduleQuery();
      }),
      toggle("Whole word", () => wholeWord, () => {
        wholeWord = !wholeWord;
        scheduleQuery();
      }),
    );

    const nav = doc.createElement("div");
    nav.setAttribute("data-chat-search-row", "");
    const previous = navButton("Previous", () => void step(-1));
    const next = navButton("Next", () => void step(1));
    nav.append(previous, next);

    errorLabel = doc.createElement("div");
    errorLabel.setAttribute("data-chat-search-error", "");
    noteLabel = doc.createElement("div");
    noteLabel.setAttribute("data-chat-search-note", "");

    element.append(top, toggles, nav, errorLabel, noteLabel);
    return element;
  }

  /** A pressed-state toggle button. */
  function toggle(label: string, pressed: () => boolean, run: () => void): HTMLButtonElement {
    const button = doc.createElement("button");
    button.type = "button";
    button.setAttribute("data-chat-search-toggle", "");
    button.textContent = label;
    button.setAttribute("aria-pressed", String(pressed()));
    button.addEventListener("click", () => {
      run();
      button.setAttribute("aria-pressed", String(pressed()));
    });
    return button;
  }

  /** A previous/next button. */
  function navButton(label: string, run: () => void): HTMLButtonElement {
    const button = doc.createElement("button");
    button.type = "button";
    button.setAttribute("data-chat-search-nav", "");
    button.textContent = label;
    button.addEventListener("click", run);
    return button;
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

  function open(): void {
    if (root !== null) {
      input?.focus();
      return;
    }
    const element = build();
    const host = deps.host?.() ?? doc.body;
    host.append(element);
    position();
    input?.focus();
  }

  function close(): void {
    if (debounce !== null) {
      cancel(debounce);
      debounce = null;
    }
    inFlight?.abort();
    inFlight = null;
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
    noteLabel = null;
    errorLabel = null;
    hostHits = [];
    current = 0;
    hostTotal = 0;
    domTotal = 0;
    lastAnswer = null;
    hostCountUsable = true;
    transcriptMissing = false;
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
