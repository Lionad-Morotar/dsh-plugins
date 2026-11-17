/**
 * The PR review view: one repository's open pulls, and the change a selected
 * pull makes, read file by file.
 *
 * The header answers "what am I reviewing" (the repository input, the load and
 * refresh actions) and "may I read it" (the credential badge). Below it the
 * left pane is the review queue, freshest activity first. Selecting a pull
 * opens the right pane: the pull's meta header, its three-dot file list
 * (largest change first), and the selected file's diff spread through the
 * whole new side, landing on the first change.
 *
 * The view owns only the reading state: which repository is typed, which pull
 * and file are selected, and the last answers. Every decision about what a row
 * says is in `model.ts`, so the awkward cases are tested without a DOM.
 *
 * Three behaviours are worth naming here because they look like details and
 * are not:
 *
 * - Request counters, not booleans. Loading two repositories, two pulls or two
 *   files in quick succession produces answers that can arrive in either
 *   order; only the newest may be shown.
 * - The browsing state lives in the factory closure, per session. The host
 *   unmounts this view on every tab switch, so component state alone would
 *   forget the repository, the pull and the open file on every return.
 * - Highlighting is strictly additive. The diff renders plain first; a late
 *   token answer repaints it, and a failed one changes nothing.
 *
 * The root carries `data-conversation-composer-overlay`, the attribute the
 * host keys on to give the conversation view a definite height and to float
 * the composer over it. Without it the panel collapses to its content height.
 */
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from "react";

import type { TokenSpan } from "dsh-text-highlight/contract.ts";

import { createHttpRuntime, type PrReviewRuntime } from "./runtime.ts";
import { createDiffHighlighter, NO_HIGHLIGHT, type DiffHighlight, type DiffHighlighter } from "./highlight.ts";
import {
  branchLabel,
  churnText,
  diffLayout,
  fileChurn,
  fill,
  formatBytes,
  parseRepoInput,
  pullAuthor,
  sortFiles,
  sortPulls,
  splitPath,
  stateKey,
  statusMark,
  type DiffRow,
} from "./model.ts";
import type {
  CompareFile,
  CompareFileStatus,
  CredentialStatus,
  FileDiff,
  PrReviewErrorCode,
  PullSummary,
} from "../shared.ts";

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
  readonly filesCount: string;
  readonly filesTruncated: string;
  readonly filesEmpty: string;
  readonly diffEmpty: string;
  readonly diffTruncated: string;
  readonly diffBinary: string;
  readonly diffUnknownSize: string;
  readonly diffNoChange: string;
  readonly diffBadRequest: string;
  readonly assigneesLabel: string;
  readonly accepted: string;
  readonly pendingReview: string;
  readonly fileStatusAdded: string;
  readonly fileStatusModified: string;
  readonly fileStatusRemoved: string;
  readonly fileStatusRenamed: string;
  readonly fileStatusUnknown: string;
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
  /** The token source; tests inject a fake, the tab uses the lazy chunk. */
  readonly highlighter?: DiffHighlighter;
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

/** The file list's phase, per selected pull. */
type FilesPhase =
  | { readonly kind: "idle" }
  | { readonly kind: "loading" }
  | { readonly kind: "ready"; readonly files: readonly CompareFile[]; readonly truncated: boolean }
  | { readonly kind: "error"; readonly code: PrReviewErrorCode };

/** One file's diff phase. */
type DiffPhase =
  | { readonly kind: "idle" }
  | { readonly kind: "loading" }
  | { readonly kind: "ready"; readonly diff: FileDiff }
  | { readonly kind: "error"; readonly code: PrReviewErrorCode };

/** What one conversation remembers across tab switches. */
interface ReviewMemory {
  repo?: string;
  selected?: number;
  file?: string;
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

/** A file question's bad-request is about the path, not the repository input. */
function fileErrorText(code: PrReviewErrorCode, strings: PrReviewViewStrings): string {
  return code === "bad-request" ? strings.diffBadRequest : errorText(code, strings);
}

/** The state word for one row. */
function stateWord(state: string, strings: PrReviewViewStrings): string {
  const key = stateKey(state);
  if (key === "open") return strings.stateOpen;
  if (key === "closed") return strings.stateClosed;
  if (key === "merged") return strings.stateMerged;
  return strings.stateUnknown;
}

/** The status word a file mark's tooltip reads. */
function statusWord(status: CompareFileStatus, strings: PrReviewViewStrings): string {
  if (status === "added") return strings.fileStatusAdded;
  if (status === "modified") return strings.fileStatusModified;
  if (status === "removed") return strings.fileStatusRemoved;
  if (status === "renamed") return strings.fileStatusRenamed;
  return strings.fileStatusUnknown;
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

/** The selected pull's identity: what is being reviewed, by whom, into where. */
function MetaHeader({ pull, strings }: { readonly pull: PullSummary; readonly strings: PrReviewViewStrings }): ReactElement {
  return (
    <div data-rm="pull-meta" data-testid="pr-meta">
      <div data-rm="meta-title">
        <span data-rm="meta-number">#{pull.number}</span>
        <h3 data-rm="meta-name" title={pull.title}>
          {pull.title}
        </h3>
        <span data-rm="meta-state">{stateWord(pull.state, strings)}</span>
        {pull.draft ? <span data-rm="draft">{strings.draft}</span> : null}
      </div>
      <div data-rm="meta-sub">
        <span data-rm="meta-author">{pullAuthor(pull)}</span>
        <span data-rm="meta-branches" title={branchLabel(pull)}>
          {branchLabel(pull)}
        </span>
        {pull.assignees.length > 0 ? (
          <span data-rm="meta-assignees">
            <span data-rm="assignees-label">{strings.assigneesLabel}</span>
            {pull.assignees.map(assignee => (
              <span key={assignee.login} data-rm="assignee" data-accept={assignee.accept ? "true" : "false"}>
                {assignee.login} · {assignee.accept ? strings.accepted : strings.pendingReview}
              </span>
            ))}
          </span>
        ) : null}
      </div>
    </div>
  );
}

/** One row of the file list: status mark, path with a weak directory, churn. */
function FileRow({
  file,
  strings,
  selected,
  tabStop,
  onSelect,
}: {
  readonly file: CompareFile;
  readonly strings: PrReviewViewStrings;
  readonly selected: boolean;
  readonly tabStop: boolean;
  readonly onSelect: (path: string) => void;
}): ReactElement {
  const parts = splitPath(file.filename);
  const churn = churnText(fileChurn(file));
  return (
    <div
      role="option"
      data-testid="pr-file-row"
      data-rm="file-row"
      data-path={file.filename}
      data-status={file.status}
      data-selected={selected ? "true" : "false"}
      aria-selected={selected}
      tabIndex={tabStop ? 0 : -1}
      onClick={() => onSelect(file.filename)}
    >
      <span data-rm="file-mark" data-status={file.status} title={statusWord(file.status, strings)}>
        {statusMark(file.status)}
      </span>
      <span data-rm="file-path" title={file.filename}>
        <span data-rm="file-dir">{parts.dir}</span>
        <span data-rm="file-name">{parts.name}</span>
      </span>
      {churn === "" ? null : <span data-rm="file-churn">{churn}</span>}
    </div>
  );
}

/**
 * One line's text with its token spans painted in.
 *
 * The text stays one selectable whole: spans are children of the row's text
 * node, never a replacement of it, so a reader's copy carries the line even
 * while the colours are still loading.
 */
function DiffText({ text, spans }: { readonly text: string; readonly spans: readonly TokenSpan[] | undefined }): ReactElement {
  if (spans === undefined || spans.length === 0) return <>{text}</>;
  const nodes: ReactNode[] = [];
  let cursor = 0;
  spans.forEach((span, index) => {
    if (span.from > cursor) nodes.push(text.slice(cursor, span.from));
    nodes.push(
      <span key={index} className={span.className}>
        {text.slice(span.from, span.to)}
      </span>,
    );
    cursor = span.to;
  });
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return <>{nodes}</>;
}

/**
 * One file's diff, in whichever shape the host answered with.
 *
 * The rows and the highlight plan come from one walk (`diffLayout`), so a row
 * cannot be coloured from another row's tokens. A whole-file view keeps both
 * line-number gutters: a reviewer cross-references the old number against the
 * base branch, and hiding it would force them to count. An added file is the
 * exception — one side, one gutter, no sign, no tint, because every line being
 * new is the header's `+N` said once already.
 */
function DiffBody({
  diff,
  strings,
  highlighter,
}: {
  readonly diff: FileDiff;
  readonly strings: PrReviewViewStrings;
  readonly highlighter: DiffHighlighter;
}): ReactElement {
  const layout = useMemo(() => diffLayout(diff), [diff]);
  const [tokens, setTokens] = useState<DiffHighlight>(NO_HIGHLIGHT);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Opening a file lands on its first change, with a little context above it.
  // Only a whole-file view needs hunting: a hunk list already starts at the
  // first change, and a one-sided file starts at its first line.
  useLayoutEffect(() => {
    const body = bodyRef.current;
    if (body === null) return;
    const changed =
      layout.mode === "full"
        ? body.querySelector<HTMLElement>('[data-testid="diff-line"][data-kind="add"],[data-testid="diff-line"][data-kind="del"]')
        : null;
    if (changed === null) {
      body.scrollTop = 0;
      return;
    }
    const offset = changed.getBoundingClientRect().top - body.getBoundingClientRect().top;
    body.scrollTop = Math.max(0, body.scrollTop + offset - 60);
  }, [layout]);

  useEffect(() => {
    const plan = layout.highlight;
    if (plan === null) return;
    let live = true;
    setTokens(NO_HIGHLIGHT);
    highlighter.highlight(diff.path, plan).then(
      next => {
        if (live) setTokens(next);
      },
      () => {
        if (live) setTokens(NO_HIGHLIGHT);
      },
    );
    return () => {
      live = false;
    };
  }, [layout, diff.path, highlighter]);

  if (diff.kind === "binary") {
    const size = diff.bytes === null ? strings.diffUnknownSize : formatBytes(diff.bytes);
    return <p data-rm="diff-binary">{fill(strings.diffBinary, { size })}</p>;
  }

  const rows = layout.rows;
  if (rows.length === 0) return <p data-rm="diff-nochange">{strings.diffNoChange}</p>;
  const singleGutter = layout.mode === "file";
  const firstChangeKey =
    layout.mode === "full"
      ? rows.find((row): row is Extract<DiffRow, { kind: "line" }> => row.kind === "line" && row.lineKind !== "context")?.key
      : undefined;

  return (
    <>
      {diff.kind === "text" && diff.truncated ? (
        <p data-rm="diff-truncated" data-testid="diff-truncated">
          {strings.diffTruncated}
        </p>
      ) : null}
      <div data-rm="diff" data-testid="pr-diff-body" data-mode={layout.mode} ref={bodyRef} data-page-keys="own" tabIndex={-1}>
        {rows.map(row =>
          row.kind === "hunk" ? (
            <div key={`hunk:${row.header}`} data-rm="diff-hunk" data-testid="diff-hunk">
              {row.header}
            </div>
          ) : (
            <div
              key={row.key}
              data-rm="diff-line"
              data-testid="diff-line"
              data-kind={row.lineKind}
              {...(row.key === firstChangeKey ? { "data-first-change": "true" } : {})}
            >
              {singleGutter ? null : (
                <span data-rm="diff-old" data-testid="diff-old">
                  {row.oldLine ?? ""}
                </span>
              )}
              <span data-rm="diff-new" data-testid="diff-new">
                {singleGutter ? row.newLine ?? row.oldLine : row.newLine ?? ""}
              </span>
              {singleGutter ? null : (
                <span data-rm="diff-sign" data-testid="diff-sign">
                  {row.sign}
                </span>
              )}
              <span data-rm="diff-text" data-testid="diff-text">
                <DiffText text={row.text} spans={tokens.get(row.key)} />
              </span>
            </div>
          ),
        )}
      </div>
    </>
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
  highlighter = createDiffHighlighter(),
}: PrReviewViewOptions): (props: ConversationViewProps) => ReactElement {
  const memoryRegistry = createMemoryRegistry();

  return function PrReviewView({ sessionId }: ConversationViewProps): ReactElement {
    const memory = useMemo(() => memoryRegistry.forSession(sessionId), [memoryRegistry, sessionId]);
    const [repoInput, setRepoInput] = useState(memory.repo ?? "");
    const [credential, setCredential] = useState<CredentialStatus | undefined>(undefined);
    const [phase, setPhase] = useState<Phase>({ kind: "idle" });
    const [selected, setSelected] = useState<number | undefined>(memory.selected);
    const [filesPhase, setFilesPhase] = useState<FilesPhase>({ kind: "idle" });
    const [selectedFile, setSelectedFile] = useState<string | undefined>(memory.file);
    const [diffPhase, setDiffPhase] = useState<DiffPhase>({ kind: "idle" });
    // The identity of the newest request of each kind. A response whose id is
    // not the current one answers a question the reader has already moved on
    // from.
    const listRequest = useRef(0);
    const credentialRequest = useRef(0);
    const filesRequest = useRef(0);
    const diffRequest = useRef(0);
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

    /** Read one file's diff; only the newest answer may land. */
    const openDiff = useCallback(
      (owner: string, repo: string, number: number, path: string): void => {
        const id = ++diffRequest.current;
        setDiffPhase({ kind: "loading" });
        runtime
          .loadDiff(owner, repo, number, path)
          .then(result => {
            if (id !== diffRequest.current) return;
            if (!result.ok) {
              setDiffPhase({ kind: "error", code: result.error });
              return;
            }
            setDiffPhase({ kind: "ready", diff: result.diff });
          })
          .catch(() => {
            if (id === diffRequest.current) setDiffPhase({ kind: "error", code: "unreadable" });
          });
      },
      [runtime],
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
        setSelectedFile(next.file);
        setPhase({ kind: "idle" });
        setFilesPhase({ kind: "idle" });
        setDiffPhase({ kind: "idle" });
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

    // The selected pull's file list. Selecting a pull opens its largest change
    // automatically: a review starts at the substance, not at an empty pane.
    // A remembered file wins when the new list still contains it.
    useEffect(() => {
      if (selectedPull === undefined) {
        filesRequest.current += 1;
        diffRequest.current += 1;
        setFilesPhase({ kind: "idle" });
        setDiffPhase({ kind: "idle" });
        setSelectedFile(undefined);
        return;
      }
      const parsed = parseRepoInput(memory.repo ?? "");
      if (parsed === undefined) return;
      const number = selectedPull.number;
      const id = ++filesRequest.current;
      setFilesPhase({ kind: "loading" });
      setDiffPhase({ kind: "idle" });
      runtime
        .loadFiles(parsed.owner, parsed.repo, number)
        .then(result => {
          if (id !== filesRequest.current) return;
          if (!result.ok) {
            setFilesPhase({ kind: "error", code: result.error });
            return;
          }
          const files = sortFiles(result.files);
          setFilesPhase({ kind: "ready", files, truncated: result.truncated });
          const remembered = memory.file;
          const target =
            remembered !== undefined && files.some(file => file.filename === remembered)
              ? remembered
              : files[0]?.filename;
          memory.file = target;
          setSelectedFile(target);
          if (target !== undefined) openDiff(parsed.owner, parsed.repo, number, target);
        })
        .catch(() => {
          if (id === filesRequest.current) setFilesPhase({ kind: "error", code: "unreadable" });
        });
    }, [selectedPull, runtime, memory, openDiff]);

    /** Select one pull row, remembering it for the next mount. */
    const select = useCallback(
      (number: number): void => {
        memory.selected = number;
        setSelected(number);
      },
      [memory],
    );

    /** Select one file row and read its diff. */
    const selectFile = useCallback(
      (path: string): void => {
        memory.file = path;
        setSelectedFile(path);
        const parsed = parseRepoInput(memory.repo ?? "");
        if (parsed !== undefined && selected !== undefined) openDiff(parsed.owner, parsed.repo, selected, path);
      },
      [memory, selected, openDiff],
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

    const filesReady = filesPhase.kind === "ready" ? filesPhase : undefined;

    /** The file list shares the queue's keyboard grammar. */
    const onFileKey = (event: KeyboardEvent<HTMLDivElement>): void => {
      if (filesReady === undefined || filesReady.files.length === 0) return;
      const files = filesReady.files;
      const index = files.findIndex(file => file.filename === selectedFile);
      const move = (target: number): void => {
        const clamped = Math.min(files.length - 1, Math.max(0, target));
        const file = files[clamped];
        if (file !== undefined) selectFile(file.filename);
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
        move(files.length - 1);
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
              <div data-rm="detail-pane" data-testid="pr-detail">
                {selectedPull === undefined ? (
                  <p data-rm="detail-empty">{strings.detailEmpty}</p>
                ) : (
                  <>
                    <MetaHeader pull={selectedPull} strings={strings} />
                    <div data-rm="review-split">
                      <div data-rm="files-pane">
                        {filesPhase.kind === "loading" ? <p data-rm="loading">{strings.loading}</p> : null}
                        {filesPhase.kind === "error" ? (
                          <p data-rm="error">{fileErrorText(filesPhase.code, strings)}</p>
                        ) : null}
                        {filesReady !== undefined ? (
                          <>
                            <div data-rm="files-summary">
                              <span data-rm="files-count">
                                {fill(strings.filesCount, { count: String(filesReady.files.length) })}
                              </span>
                              {filesReady.truncated ? (
                                <span data-rm="files-truncated" data-testid="files-truncated">
                                  {strings.filesTruncated}
                                </span>
                              ) : null}
                            </div>
                            {filesReady.files.length === 0 ? (
                              <p data-rm="files-empty">{strings.filesEmpty}</p>
                            ) : (
                              <div
                                data-rm="files"
                                data-testid="pr-files"
                                role="listbox"
                                aria-label={strings.filesCount}
                                data-page-keys="own"
                                tabIndex={-1}
                                onKeyDown={onFileKey}
                              >
                                {filesReady.files.map((file, index) => (
                                  <FileRow
                                    key={file.filename}
                                    file={file}
                                    strings={strings}
                                    selected={file.filename === selectedFile}
                                    tabStop={
                                      file.filename === selectedFile || (selectedFile === undefined && index === 0)
                                    }
                                    onSelect={selectFile}
                                  />
                                ))}
                              </div>
                            )}
                          </>
                        ) : null}
                      </div>
                      <div data-rm="diff-pane" data-testid="pr-diff">
                        {diffPhase.kind === "idle" ? <p data-rm="diff-empty">{strings.diffEmpty}</p> : null}
                        {diffPhase.kind === "loading" ? <p data-rm="loading">{strings.loading}</p> : null}
                        {diffPhase.kind === "error" ? (
                          <p data-rm="error">{fileErrorText(diffPhase.code, strings)}</p>
                        ) : null}
                        {diffPhase.kind === "ready" ? (
                          <DiffBody
                            key={diffPhase.diff.path}
                            diff={diffPhase.diff}
                            strings={strings}
                            highlighter={highlighter}
                          />
                        ) : null}
                      </div>
                    </div>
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
