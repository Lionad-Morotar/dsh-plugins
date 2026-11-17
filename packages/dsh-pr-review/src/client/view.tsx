/**
 * The PR review view: one repository's open pulls as a two-pane reading.
 *
 * The header answers "what am I reviewing" (the repository input, the load and
 * refresh actions) and "may I read it" (the credential badge). Below it the
 * left pane is the review queue, freshest activity first; the right pane is
 * the review surface's placeholder until the diff slice fills it.
 *
 * The view owns only the reading state: which repository is typed, which row
 * is selected, and the last answer. Every decision about what a row says is
 * in `model.ts`, so the awkward cases are tested without a DOM.
 *
 * Two behaviours are worth naming here because they look like details and are
 * not:
 *
 * - Request counters, not booleans. Loading two repositories in quick
 *   succession produces answers that can arrive in either order; only the
 *   newest may be shown.
 * - The browsing state lives in the factory closure, per session. The host
 *   unmounts this view on every tab switch, so component state alone would
 *   forget the repository and the selection on every return.
 *
 * The root carries `data-conversation-composer-overlay`, the attribute the
 * host keys on to give the conversation view a definite height and to float
 * the composer over it. Without it the panel collapses to its content height.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactElement } from "react";

import { createHttpRuntime, type PrReviewRuntime } from "./runtime.ts";
import { branchLabel, fill, parseRepoInput, pullAuthor, sortPulls, stateKey } from "./model.ts";
import type { CredentialStatus, PrReviewErrorCode, PullSummary } from "../shared.ts";

/** Strings the view renders, bound through the locale seat by the entry. */
export interface PrReviewViewStrings {
  readonly title: string;
  readonly repoLabel: string;
  readonly repoPlaceholder: string;
  readonly load: string;
  readonly refresh: string;
  readonly credentialConfigured: string;
  readonly credentialMissing: string;
  readonly loading: string;
  readonly idleTitle: string;
  readonly idleHint: string;
  readonly listEmpty: string;
  readonly listEmptyHint: string;
  readonly pullsCount: string;
  readonly truncated: string;
  readonly detailEmpty: string;
  readonly detailPlaceholder: string;
  readonly stateOpen: string;
  readonly stateClosed: string;
  readonly stateMerged: string;
  readonly stateUnknown: string;
  readonly draft: string;
  readonly errorNoCredential: string;
  readonly errorUnauthorized: string;
  readonly errorNotFound: string;
  readonly errorRateLimited: string;
  readonly errorTooLarge: string;
  readonly errorTimeout: string;
  readonly errorUpstream: string;
  readonly errorBadRequest: string;
  readonly errorUnreadable: string;
  readonly errorUnknown: string;
}

/** What the factory is handed. */
export interface PrReviewViewOptions {
  readonly strings: PrReviewViewStrings;
  /** The host seam; tests and the preview inject their own. */
  readonly runtime?: PrReviewRuntime;
}

/** Owner props the host passes to a `conversation.view` entry. */
export interface ConversationViewProps {
  readonly sessionId?: string;
}

/** The list's phase: one question, one answer at a time. */
type Phase =
  | { readonly kind: "idle" }
  | { readonly kind: "loading" }
  | { readonly kind: "ready"; readonly pulls: readonly PullSummary[]; readonly truncated: boolean }
  | { readonly kind: "error"; readonly code: PrReviewErrorCode };

/** What one conversation remembers across tab switches. */
interface ReviewMemory {
  repo?: string;
  selected?: number;
}

/** Per-session memory, held by the factory because the host unmounts the view. */
function createMemoryRegistry() {
  const sessions = new Map<string, ReviewMemory>();
  return {
    forSession(sessionId: string | undefined): ReviewMemory {
      const key = sessionId ?? "";
      let memory = sessions.get(key);
      if (memory === undefined) {
        memory = {};
        sessions.set(key, memory);
      }
      return memory;
    },
  };
}

/** The sentence for one error code; an unknown code still reads as an error. */
function errorText(code: PrReviewErrorCode, strings: PrReviewViewStrings): string {
  switch (code) {
    case "no-credential":
      return strings.errorNoCredential;
    case "unauthorized":
      return strings.errorUnauthorized;
    case "not-found":
      return strings.errorNotFound;
    case "rate-limited":
      return strings.errorRateLimited;
    case "too-large":
      return strings.errorTooLarge;
    case "timeout":
      return strings.errorTimeout;
    case "upstream":
      return strings.errorUpstream;
    case "bad-request":
      return strings.errorBadRequest;
    case "unreadable":
      return strings.errorUnreadable;
    default:
      return strings.errorUnknown;
  }
}

/** The state word for one row. */
function stateWord(state: string, strings: PrReviewViewStrings): string {
  const key = stateKey(state);
  if (key === "open") return strings.stateOpen;
  if (key === "closed") return strings.stateClosed;
  if (key === "merged") return strings.stateMerged;
  return strings.stateUnknown;
}

/** One row of the review queue. */
function PullRow({
  pull,
  strings,
  selected,
  tabStop,
  onSelect,
}: {
  readonly pull: PullSummary;
  readonly strings: PrReviewViewStrings;
  readonly selected: boolean;
  readonly tabStop: boolean;
  readonly onSelect: (number: number) => void;
}): ReactElement {
  return (
    <div
      role="option"
      data-testid="pr-row"
      data-rm="row"
      data-number={pull.number}
      data-selected={selected ? "true" : "false"}
      data-draft={pull.draft ? "true" : "false"}
      aria-selected={selected}
      tabIndex={tabStop ? 0 : -1}
      onClick={() => onSelect(pull.number)}
    >
      <span data-rm="number">#{pull.number}</span>
      <span data-rm="title" title={pull.title}>
        {pull.title}
      </span>
      <span data-rm="meta">
        <span data-rm="author">{pullAuthor(pull)}</span>
        <span data-rm="branches" title={branchLabel(pull)}>
          {branchLabel(pull)}
        </span>
        <span data-rm="state">{stateWord(pull.state, strings)}</span>
        {pull.draft ? <span data-rm="draft">{strings.draft}</span> : null}
      </span>
    </div>
  );
}

/**
 * Build the conversation view component.
 * @param options - the strings the entry resolved, and the host seam.
 * @returns a component the slot registry can mount.
 */
export function createPrReviewView({
  strings,
  runtime = createHttpRuntime(),
}: PrReviewViewOptions): (props: ConversationViewProps) => ReactElement {
  const memoryRegistry = createMemoryRegistry();

  return function PrReviewView({ sessionId }: ConversationViewProps): ReactElement {
    const memory = useMemo(() => memoryRegistry.forSession(sessionId), [memoryRegistry, sessionId]);
    const [repoInput, setRepoInput] = useState(memory.repo ?? "");
    const [credential, setCredential] = useState<CredentialStatus | undefined>(undefined);
    const [phase, setPhase] = useState<Phase>({ kind: "idle" });
    const [selected, setSelected] = useState<number | undefined>(memory.selected);
    // The identity of the newest list request and credential request. A
    // response whose id is not the current one answers a question the reader
    // has already moved on from.
    const listRequest = useRef(0);
    const credentialRequest = useRef(0);
    const lastSession = useRef<string | undefined>(sessionId);

    /**
     * Read one repository's open list; only the newest answer may land.
     * @param text - the repository input as typed.
     */
    const load = useCallback(
      (text: string): void => {
        const parsed = parseRepoInput(text);
        if (parsed === undefined) {
          setPhase({ kind: "error", code: "bad-request" });
          return;
        }
        memory.repo = `${parsed.owner}/${parsed.repo}`;
        const id = ++listRequest.current;
        setPhase({ kind: "loading" });
        runtime
          .loadPulls(parsed.owner, parsed.repo)
          .then(result => {
            if (id !== listRequest.current) return;
            if (!result.ok) {
              setPhase({ kind: "error", code: result.error });
              return;
            }
            const pulls = sortPulls(result.pulls);
            setPhase({ kind: "ready", pulls, truncated: result.truncated });
            // A selection the new list no longer contains is dropped rather
            // than kept pointing at a pull the reader cannot see.
            setSelected(current => {
              const keep = current !== undefined && pulls.some(pull => pull.number === current) ? current : undefined;
              memory.selected = keep;
              return keep;
            });
          })
          .catch(() => {
            if (id === listRequest.current) setPhase({ kind: "error", code: "unreadable" });
          });
      },
      [runtime, memory],
    );

    // Mount and session change: read the credential badge, then the remembered
    // repository. The reset and the load share one effect so a session switch
    // cannot load the previous session's repository against the new memory.
    useEffect(() => {
      if (lastSession.current !== sessionId) {
        lastSession.current = sessionId;
        const next = memoryRegistry.forSession(sessionId);
        setRepoInput(next.repo ?? "");
        setSelected(next.selected);
        setPhase({ kind: "idle" });
      }
      const id = ++credentialRequest.current;
      runtime
        .loadCredential()
        .then(status => {
          if (id === credentialRequest.current) setCredential(status);
        })
        .catch(() => {
          if (id === credentialRequest.current) setCredential(undefined);
        });
      const remembered = memoryRegistry.forSession(sessionId).repo;
      if (remembered !== undefined) load(remembered);
    }, [sessionId, runtime, memoryRegistry, load]);

    const ready = phase.kind === "ready" ? phase : undefined;
    const selectedPull = ready?.pulls.find(pull => pull.number === selected);

    /** Select one row, remembering it for the next mount. */
    const select = useCallback(
      (number: number): void => {
        memory.selected = number;
        setSelected(number);
      },
      [memory],
    );

    /**
     * The queue is one tab stop with a roving cursor: arrows move by one,
     * page keys by ten, Home/End to the ends.
     * @param event - the keydown on the list container.
     */
    const onKey = (event: KeyboardEvent<HTMLDivElement>): void => {
      if (ready === undefined || ready.pulls.length === 0) return;
      const pulls = ready.pulls;
      const index = pulls.findIndex(pull => pull.number === selected);
      const move = (target: number): void => {
        const clamped = Math.min(pulls.length - 1, Math.max(0, target));
        const pull = pulls[clamped];
        if (pull !== undefined) select(pull.number);
      };
      const base = index === -1 ? 0 : index;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        move(index === -1 ? 0 : base + 1);
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        move(base - 1);
        return;
      }
      if (event.key === "PageDown") {
        event.preventDefault();
        move(base + 10);
        return;
      }
      if (event.key === "PageUp") {
        event.preventDefault();
        move(base - 10);
        return;
      }
      if (event.key === "Home") {
        event.preventDefault();
        move(0);
        return;
      }
      if (event.key === "End") {
        event.preventDefault();
        move(pulls.length - 1);
      }
    };

    return (
      <div data-testid="pr-review" data-conversation-composer-overlay="">
        <div data-rm="header">
          <h2 data-rm="title">{strings.title}</h2>
          <span
            data-rm="credential"
            data-testid="credential-status"
            data-configured={credential?.configured === true ? "true" : "false"}
          >
            {credential === undefined ? "" : credential.configured ? strings.credentialConfigured : strings.credentialMissing}
          </span>
          <label data-rm="repo-field">
            <span data-rm="repo-label">{strings.repoLabel}</span>
            <input
              data-testid="repo-input"
              type="text"
              value={repoInput}
              placeholder={strings.repoPlaceholder}
              spellCheck={false}
              onChange={event => setRepoInput(event.target.value)}
              onKeyDown={event => {
                if (event.key === "Enter") load(repoInput);
              }}
            />
          </label>
          {/* Load stays enabled mid-read: a reader who retypes the repository
              must be able to change their mind, and the request counter is
              what keeps the stale answer from landing. */}
          <button type="button" data-testid="load" onClick={() => load(repoInput)}>
            {strings.load}
          </button>
          <button
            type="button"
            data-testid="refresh"
            onClick={() => load(repoInput)}
            disabled={parseRepoInput(repoInput) === undefined}
          >
            {strings.refresh}
          </button>
        </div>

        {phase.kind === "idle" ? (
          <div data-rm="empty">
            <p data-rm="empty-title">{strings.idleTitle}</p>
            <p data-rm="empty-hint">{strings.idleHint}</p>
          </div>
        ) : null}

        {phase.kind === "loading" ? <p data-rm="loading">{strings.loading}</p> : null}

        {phase.kind === "error" ? <p data-rm="error">{errorText(phase.code, strings)}</p> : null}

        {ready !== undefined ? (
          <>
            <div data-rm="summary">
              <span data-rm="count">{fill(strings.pullsCount, { count: String(ready.pulls.length) })}</span>
              {ready.truncated ? <span data-rm="truncated">{strings.truncated}</span> : null}
            </div>
            <div data-rm="split">
              <div data-rm="list-pane">
                <div
                  data-rm="list"
                  data-testid="pr-list"
                  role="listbox"
                  aria-label={strings.repoLabel}
                  data-page-keys="own"
                  tabIndex={-1}
                  onKeyDown={onKey}
                >
                  {ready.pulls.length === 0 ? (
                    <p data-rm="list-empty">
                      {strings.listEmpty}
                      <br />
                      {strings.listEmptyHint}
                    </p>
                  ) : (
                    ready.pulls.map((pull, index) => (
                      <PullRow
                        key={pull.number}
                        pull={pull}
                        strings={strings}
                        selected={pull.number === selected}
                        tabStop={pull.number === selected || (selected === undefined && index === 0)}
                        onSelect={select}
                      />
                    ))
                  )}
                </div>
              </div>
              <div data-rm="detail-pane" data-testid="pr-detail-placeholder">
                {selectedPull === undefined ? (
                  <p data-rm="detail-empty">{strings.detailEmpty}</p>
                ) : (
                  <>
                    <p data-rm="detail-title">
                      #{selectedPull.number} {selectedPull.title}
                    </p>
                    <p data-rm="detail-hint">{strings.detailPlaceholder}</p>
                  </>
                )}
              </div>
            </div>
          </>
        ) : null}
      </div>
    );
  };
}