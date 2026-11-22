/**
 * The search panel controller.
 *
 * Orchestrates local DOM highlighting, host-side full-session counting,
 * identity-based stepping, session-switch auto-refresh, and search history.
 *
 * @module dsh-chat-search/panel
 */
import { compileSearchPattern } from "../pattern.ts";
import { clearHighlightRegistry, createHighlighter, type HighlightHandle } from "./highlight.ts";
import { messagesFor } from "./i18n.ts";
import { createJumper, type JumperDeps, type JumpOutcome } from "./jump.ts";
import { buildPanelDom, positionPanel, selectionSeed, syncTriggerExpanded, type PanelElements } from "./panel/dom.ts";
import { createHistoryBrowser } from "./panel/history.ts";
import { anchorOf, spanAtRange, spanForHostHit, spanOfAnchor, type LocalAnchor } from "./panel/matching.ts";
import {
  QUERY_DEBOUNCE_MS,
  SEARCH_ROUTE,
  hostPopupOwnsEscape,
  readAnswer,
  readablePatternError,
  sessionIdFromDocument,
  transcriptFromDocument,
  type AnswerReading,
  type HostAnswer,
  type HostHit,
  type TimerHandle,
} from "./panel/protocol.ts";
import { derivePanelViewState } from "./panel/status.ts";

export {
  QUERY_DEBOUNCE_MS,
  SEARCH_ROUTE,
  readAnswer,
  readablePatternError,
  sessionIdFromDocument,
  type AnswerReading,
  type TimerHandle,
};

/** Injectable seams for tests and host integration. */
export interface PanelDeps {
  readonly host?: () => HTMLElement;
  readonly transcript?: () => HTMLElement | null;
  readonly sessionId?: () => string | null;
  readonly fetch?: typeof fetch;
  readonly schedule?: (run: () => void, ms: number) => TimerHandle;
  readonly cancel?: (handle: TimerHandle) => void;
  readonly jumper?: JumperDeps;
}

/** Public panel handle driven by the entry and shortcuts. */
export interface PanelHandle {
  open(): void;
  close(): void;
  isOpen(): boolean;
  step(delta: 1 | -1): void;
  dispose(): void;
}

type BuiltPattern =
  | { readonly kind: "empty" }
  | { readonly kind: "ok"; readonly pattern: RegExp }
  | { readonly kind: "error"; readonly message: string };

/** Create the lazily-mounted search panel. */
export function createPanel(deps: PanelDeps = {}): PanelHandle {
  const owner: Document | undefined = (globalThis as { document?: Document }).document;
  if (owner === undefined) throw new Error("dsh-chat-search: no document to mount the panel in");
  const doc: Document = owner;

  const schedule = deps.schedule ?? ((run: () => void, ms: number) => setTimeout(run, ms));
  const cancel = deps.cancel ?? ((handle: TimerHandle) => clearTimeout(handle));
  const doFetch = deps.fetch ?? ((input: string, init?: RequestInit) => fetch(input, init));
  const history = createHistoryBrowser(doc);

  let els: PanelElements | null = null;
  let highlighter: HighlightHandle | null = null;
  let highlighterRoot: HTMLElement | null = null;
  let jumper: ReturnType<typeof createJumper> | null = null;
  let sessionObserver: MutationObserver | null = null;
  let observedSessionId: string | null = null;

  let mode: "literal" | "regex" = "literal";
  let caseSensitive = false;
  let wholeWord = false;

  let debounce: TimerHandle | null = null;
  let inFlight: AbortController | null = null;
  let navigationRevision = 0;
  let hostHits: readonly HostHit[] = [];
  let current = 0;
  let hostTotal = 0;
  let domTotal = 0;
  let lastAnswer: HostAnswer | null = null;
  let hostCountUsable = true;
  let lastQuery = "";
  let pendingAnswer = false;
  let errorText = "";
  let stepNote = "";
  let localAnchor: LocalAnchor | null = null;
  let restoreFocusTo: HTMLElement | null = null;
  let builtPatternIsInvalid = false;
  let transcriptMissing = false;

  function transcript(): HTMLElement | null {
    return deps.transcript !== undefined ? deps.transcript() : transcriptFromDocument(doc);
  }

  function currentSessionId(): string | null {
    return deps.sessionId?.() ?? sessionIdFromDocument(doc);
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

  function buildPattern(): BuiltPattern {
    const text = els?.input.value ?? "";
    if (text.trim() === "") return { kind: "empty" };
    const compiled = compileSearchPattern(text, mode, caseSensitive, wholeWord);
    return "error" in compiled
      ? { kind: "error", message: compiled.message }
      : { kind: "ok", pattern: compiled.regex };
  }

  function renderCounts(): void {
    if (els === null) return;
    const msg = messagesFor(doc);
    const query = els.input.value;
    els.clearButton.hidden = query === "";

    const view = derivePanelViewState(
      {
        query,
        transcriptMissing,
        builtPatternIsInvalid,
        hostTotal,
        domTotal,
        hostHitsLength: hostHits.length,
        current,
        pendingAnswer,
        hostCountUsable,
        lastAnswer,
        errorText,
        stepNote,
      },
      msg,
    );

    els.countLabel.hidden = view.countHidden;
    els.countLabel.toggleAttribute("data-pending", view.countPending);
    els.countLabel.toggleAttribute("data-chat-search-empty-count", view.countEmpty);
    els.countCurrent.hidden = view.countEmpty;
    els.countCurrent.textContent = view.countCurrentText;
    els.countTotal.textContent = view.countTotalText;

    for (const button of [els.prevButton, els.nextButton]) {
      button.disabled = view.navDisabled;
      button.title = view.navDisabled
        ? msg.noMatchesToStep
        : button === els.nextButton
          ? msg.nextMatch
          : msg.prevMatch;
    }

    els.statusLabel.hidden = view.statusHidden;
    els.statusLabel.setAttribute("data-tone", view.statusTone);
    els.statusLabel.setAttribute("role", view.statusRole);
    els.statusLabel.textContent = view.statusText;
    if (view.statusTitle !== null) els.statusLabel.title = view.statusTitle;
    else els.statusLabel.removeAttribute("title");
  }

  function showError(message: string): void {
    errorText = message;
    renderCounts();
  }

  function resetMatches(): void {
    highlighter?.clear();
    hostHits = [];
    current = 0;
    hostTotal = 0;
    domTotal = 0;
    lastAnswer = null;
    localAnchor = null;
  }

  async function navigateRange(range: Range, revision: number): Promise<JumpOutcome | null> {
    const outcome = await ensureJumper().jumpRange(range);
    if (revision !== navigationRevision || outcome.status === "cancelled") return null;
    if (outcome.status === "landed") {
      errorText = "";
      ensureHighlighter().setActiveRange(outcome.range ?? range);
      renderCounts();
    } else {
      const msg = messagesFor(doc);
      showError(outcome.status === "unreachable" ? msg.cannotRevealMatch : msg.cannotScrollMatch);
    }
    return outcome;
  }

  async function runQuery(): Promise<void> {
    const msg = messagesFor(doc);
    const built = buildPattern();
    if (built.kind === "empty") {
      errorText = "";
      stepNote = "";
      builtPatternIsInvalid = false;
      transcriptMissing = false;
      els?.input.removeAttribute("aria-invalid");
      resetMatches();
      renderCounts();
      return;
    }
    if (built.kind === "error") {
      builtPatternIsInvalid = true;
      els?.input.setAttribute("aria-invalid", "true");
      resetMatches();
      showError(readablePatternError(built.message, msg));
      return;
    }
    errorText = "";
    stepNote = "";
    builtPatternIsInvalid = false;
    els?.input.removeAttribute("aria-invalid");

    transcriptMissing = transcript() === null;
    if (transcriptMissing) {
      resetMatches();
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

    const sessionId = currentSessionId();
    observedSessionId = sessionId;
    if (sessionId === null) {
      hostHits = [];
      hostCountUsable = false;
      renderCounts();
      return;
    }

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
          pattern: els?.input.value ?? "",
          mode,
          caseSensitive,
          wholeWord,
          maxHits: 5000,
        }),
        signal: controller.signal,
      });
      if (controller.signal.aborted) return;
      const reading = await readAnswer(response);
      if (controller.signal.aborted) return;
      if (reading.kind === "unavailable") {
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
    } catch (error) {
      if (controller.signal.aborted) return;
      showError(msg.requestFailed);
      if (els !== null && error instanceof Error) els.statusLabel.title = error.message;
    } finally {
      if (inFlight === controller) inFlight = null;
      if (!controller.signal.aborted) {
        pendingAnswer = false;
        renderCounts();
      }
    }
  }

  function scheduleQuery(): void {
    navigationRevision += 1;
    jumper?.cancel();
    inFlight?.abort();
    inFlight = null;
    pendingAnswer = false;
    if (debounce !== null) cancel(debounce);
    renderCounts();
    debounce = schedule(() => {
      debounce = null;
      void runQuery();
    }, QUERY_DEBOUNCE_MS);
  }

  async function navigateHostHit(hit: HostHit, index: number, pattern: RegExp, revision: number): Promise<void> {
    const msg = messagesFor(doc);
    let target = spanForHostHit(hit, index, hostHits, ensureHighlighter().spans());
    ensureHighlighter().setActiveRange(target?.range ?? null);
    stepNote = target === null ? msg.lookingForMatch : "";
    renderCounts();

    if (target === null) {
      const result = await ensureJumper().page(hit.seq, () => {
        const root = transcript();
        if (root === null || typeof hit.text !== "string") return false;
        if (hit.nodeKey === undefined) return root.textContent?.includes(hit.text) === true;
        return [...root.querySelectorAll<HTMLElement>("[data-chat-node-key]")].some(
          node => node.getAttribute("data-chat-node-key") === hit.nodeKey && node.textContent?.includes(hit.text) === true,
        );
      });
      if (revision !== navigationRevision || result === "cancelled") return;
      if (result === "ready") {
        const refreshed = ensureHighlighter().apply(pattern, -1);
        domTotal = refreshed.total;
        target = spanForHostHit(hit, index, hostHits, refreshed.spans);
      }
    }
    if (revision !== navigationRevision) return;
    if (target === null) {
      stepNote = msg.cannotLocateMatch;
      errorText = "";
      renderCounts();
      return;
    }
    stepNote = "";
    ensureHighlighter().setActiveRange(target.range);
    renderCounts();
    const outcome = await navigateRange(target.range, revision);
    if (outcome?.range === undefined || revision !== navigationRevision) return;
    const refreshed = ensureHighlighter().apply(pattern, -1);
    domTotal = refreshed.total;
    if (outcome.range.startContainer.isConnected) ensureHighlighter().setActiveRange(outcome.range);
  }

  async function step(delta: number): Promise<void> {
    // Flush a pending debounced query before stepping so pressing Enter right
    // after typing never jumps to stale matches from the previous query.
    if (debounce !== null) {
      cancel(debounce);
      debounce = null;
      await runQuery();
    }
    const built = buildPattern();
    if (built.kind !== "ok") return;
    if (els !== null && els.input.value.trim() !== "") history.record(els.input.value);

    const msg = messagesFor(doc);
    const revision = ++navigationRevision;
    if (pendingAnswer) {
      inFlight?.abort();
      inFlight = null;
      pendingAnswer = false;
      hostCountUsable = false;
    }

    const spans = ensureHighlighter().spans();
    if (spans.length === 0 && hostHits.length > 0) {
      stepNote = msg.lookingForMatch;
      renderCounts();
      await navigateHostHit(hostHits[0]!, 0, built.pattern, revision);
      return;
    }
    if (spans.length === 0) {
      if (domTotal === 0) return;
      current = (current + delta + domTotal) % domTotal;
      renderCounts();
      return;
    }

    const painted = spanOfAnchor(localAnchor, spans);
    const base = painted === null ? (delta > 0 ? -1 : 0) : spans.indexOf(painted);
    current = (base + delta + spans.length) % spans.length;
    const target = spans[current] ?? null;
    if (target !== null) localAnchor = anchorOf(target, spans);
    stepNote = target === null ? msg.collapsedMatch : "";
    ensureHighlighter().setActiveRange(target?.range ?? null);
    renderCounts();
    if (target === null) return;

    const outcome = await navigateRange(target.range, revision);
    if (outcome?.status !== "landed" || revision !== navigationRevision) return;
    const landedRange = outcome.range ?? target.range;
    const refreshed = ensureHighlighter().apply(built.pattern, -1);
    domTotal = refreshed.total;
    if (!hostCountUsable) hostTotal = refreshed.total;
    const selected = spanAtRange(refreshed.spans, landedRange) ?? spanOfAnchor(localAnchor, refreshed.spans);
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

  function startSessionObserver(): void {
    const ObserverCtor = doc.defaultView?.MutationObserver;
    if (typeof ObserverCtor !== "function") return;
    observedSessionId = currentSessionId();
    sessionObserver = new ObserverCtor(() => {
      const nextId = currentSessionId();
      if (nextId === observedSessionId) return;
      observedSessionId = nextId;
      resetMatches();
      if (els !== null && els.input.value.trim() !== "") scheduleQuery();
      else renderCounts();
    });
    sessionObserver.observe(doc.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["data-conversation-session"],
    });
  }

  function onResize(): void {
    if (els !== null) positionPanel(doc, els.root);
  }

  function onEscape(event: KeyboardEvent): void {
    if (event.key !== "Escape" || els === null) return;
    if (hostPopupOwnsEscape(doc)) return;
    event.preventDefault();
    event.stopPropagation();
    close();
  }

  function applyQueryFromUi(value: string): void {
    if (els === null) return;
    els.input.value = value;
    lastQuery = value;
    scheduleQuery();
  }

  function open(): void {
    const seeded = selectionSeed(doc, transcript());
    if (els !== null) {
      if (seeded !== "" && seeded !== els.input.value) {
        history.resetCursor();
        applyQueryFromUi(seeded);
      }
      els.input.focus();
      els.input.select();
      return;
    }

    const active: Element | null = doc.activeElement;
    restoreFocusTo =
      active !== null && typeof (active as HTMLElement).focus === "function"
        ? (active as HTMLElement)
        : null;

    els = buildPanelDom(doc, messagesFor(doc), {
      isRegex: () => mode === "regex",
      isCaseSensitive: () => caseSensitive,
      isWholeWord: () => wholeWord,
      onInput: () => {
        history.resetCursor();
        lastQuery = els?.input.value ?? "";
        scheduleQuery();
      },
      onClear: () => {
        history.resetCursor();
        applyQueryFromUi("");
        els?.input.focus();
      },
      onInputKeydown: event => {
        if (event.key === "Enter") {
          event.preventDefault();
          void step(event.shiftKey ? -1 : 1);
          return;
        }
        if ((event.key === "ArrowUp" || event.key === "ArrowDown") && !event.altKey && !event.metaKey && !event.ctrlKey) {
          const moved = history.move(event.key === "ArrowUp" ? -1 : 1, els?.input.value ?? "");
          if (moved !== null) {
            event.preventDefault();
            applyQueryFromUi(moved);
          }
        }
      },
      onToggleRegex: () => {
        mode = mode === "regex" ? "literal" : "regex";
        scheduleQuery();
      },
      onToggleCase: () => {
        caseSensitive = !caseSensitive;
        scheduleQuery();
      },
      onToggleWholeWord: () => {
        wholeWord = !wholeWord;
        scheduleQuery();
      },
      onStep: delta => void step(delta),
      onClose: () => close(),
    });

    (deps.host?.() ?? doc.body).append(els.root);
    doc.addEventListener("keydown", onEscape, true);
    positionPanel(doc, els.root);
    doc.defaultView?.addEventListener("resize", onResize);
    startSessionObserver();

    if (seeded !== "") lastQuery = seeded;
    els.input.value = lastQuery;
    els.clearButton.hidden = lastQuery === "";
    els.input.focus();
    els.input.select();
    if (lastQuery.trim() !== "") scheduleQuery();
    syncTriggerExpanded(doc, true);
  }

  function close(): void {
    navigationRevision += 1;
    doc.removeEventListener("keydown", onEscape, true);
    doc.defaultView?.removeEventListener("resize", onResize);
    sessionObserver?.disconnect();
    sessionObserver = null;
    jumper?.dispose();
    jumper = null;
    if (debounce !== null) {
      cancel(debounce);
      debounce = null;
    }
    inFlight?.abort();
    inFlight = null;
    highlighter?.clear();
    clearHighlightRegistry(doc);
    els?.root.remove();
    els = null;
    errorText = "";
    stepNote = "";
    builtPatternIsInvalid = false;
    pendingAnswer = false;
    hostHits = [];
    current = 0;
    hostTotal = 0;
    domTotal = 0;
    lastAnswer = null;
    localAnchor = null;
    hostCountUsable = true;
    transcriptMissing = false;
    syncTriggerExpanded(doc, false);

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
    isOpen: () => els !== null,
    step(delta: 1 | -1): void {
      void step(delta);
    },
    dispose(): void {
      close();
      jumper?.dispose();
      highlighter = null;
      jumper = null;
    },
  };
}
