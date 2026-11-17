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
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
} from "react";

import { createHttpRuntime, type PrReviewRuntime } from "./runtime.ts";
import { createDiffHighlighter, type DiffHighlighter } from "./highlight.ts";
import { createDetailSurface, type DetailModule, type DetailSurface } from "./detail.ts";

export type { DetailModule, DetailSurface } from "./detail.ts";
import {
  branchLabel,
  churnText,
  fileChurn,
  fill,
  parseRepoInput,
  pullAuthor,
  sortFiles,
  sortPulls,
  splitPath,
  stateKey,
  statusMark,
} from "./model.ts";
import type {
  CompareFile,
  CompareFileStatus,
  CredentialStatus,
  FileDiff,
  PrComment,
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
  readonly commentsGeneral: string;
  readonly detailUnavailable: string;
}

/** What the factory is handed. */
export interface PrReviewViewOptions {
  readonly strings: PrReviewViewStrings;
  /** The host seam; tests and the preview inject their own. */
  readonly runtime?: PrReviewRuntime;
  /** The token source; tests inject a fake, the tab uses the lazy chunk. */
  readonly highlighter?: DiffHighlighter;
  /** The detail component source; tests inject the chunk, the tab fetches it. */
  readonly detail?: DetailSurface;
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

/** The selected pull's comments phase; threads are the chunk's reading. */
type CommentsPhase =
  | { readonly kind: "idle" }
  | { readonly kind: "loading" }
  | { readonly kind: "ready"; readonly comments: readonly PrComment[] }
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
 * Build the conversation view component.
 * @param options - the strings the entry resolved, and the host seam.
 * @returns a component the slot registry can mount.
 */
export function createPrReviewView({
  strings,
  runtime = createHttpRuntime(),
  highlighter = createDiffHighlighter(),
  detail = createDetailSurface(),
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
    const [commentsPhase, setCommentsPhase] = useState<CommentsPhase>({ kind: "idle" });
    const [detailModule, setDetailModule] = useState<DetailModule | undefined>(undefined);
    const [detailFailed, setDetailFailed] = useState(false);
    // The identity of the newest request of each kind. A response whose id is
    // not the current one answers a question the reader has already moved on
    // from.
    const listRequest = useRef(0);
    const credentialRequest = useRef(0);
    const filesRequest = useRef(0);
    const diffRequest = useRef(0);
    const commentsRequest = useRef(0);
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
        setCommentsPhase({ kind: "idle" });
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

    // The detail chunk loads when a pull is selected, alongside the files
    // request: it is a local fetch and the files are a remote one, so the
    // component is ready before there is anything to draw. A failed load is
    // retryable by reselecting the pull — the loader drops a rejected request.
    useEffect(() => {
      if (selectedPull === undefined) return;
      let live = true;
      setDetailFailed(false);
      detail.load().then(
        module => {
          if (!live) return;
          module.ensureStyles();
          setDetailModule(module);
        },
        () => {
          if (!live) return;
          setDetailModule(undefined);
          setDetailFailed(true);
        },
      );
      return () => {
        live = false;
      };
    }, [selectedPull, detail]);

    // The selected pull's comments, fetched beside its files. A failure is a
    // state line under the meta header, not a broken diff: the change is still
    // readable without its conversation.
    useEffect(() => {
      if (selectedPull === undefined) {
        commentsRequest.current += 1;
        setCommentsPhase({ kind: "idle" });
        return;
      }
      const parsed = parseRepoInput(memory.repo ?? "");
      if (parsed === undefined) return;
      const id = ++commentsRequest.current;
      setCommentsPhase({ kind: "loading" });
      runtime
        .loadComments(parsed.owner, parsed.repo, selectedPull.number)
        .then(result => {
          if (id !== commentsRequest.current) return;
          if (!result.ok) {
            setCommentsPhase({ kind: "error", code: result.error });
            return;
          }
          setCommentsPhase({ kind: "ready", comments: result.comments });
        })
        .catch(() => {
          if (id === commentsRequest.current) setCommentsPhase({ kind: "error", code: "unreadable" });
        });
    }, [selectedPull, runtime, memory]);

    const commentsReady = commentsPhase.kind === "ready" ? commentsPhase.comments : undefined;
    const commentIndex = useMemo(
      () => (detailModule !== undefined && commentsReady !== undefined ? detailModule.indexComments(commentsReady) : undefined),
      [detailModule, commentsReady],
    );
    const ThreadList = detailModule?.ThreadList;
    const DiffBodyComponent = detailModule?.DiffBody;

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
                    {commentsPhase.kind === "error" ? (
                      <p data-rm="comments-error" data-testid="comments-error">
                        {errorText(commentsPhase.code, strings)}
                      </p>
                    ) : null}
                    {commentIndex !== undefined && commentIndex.general.length > 0 && ThreadList !== undefined ? (
                      <div data-rm="general-comments" data-testid="general-comments">
                        <h3 data-rm="general-title">{strings.commentsGeneral}</h3>
                        <ThreadList threads={commentIndex.general} />
                      </div>
                    ) : null}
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
                          detailFailed ? (
                            <p data-rm="error" data-testid="detail-unavailable">
                              {strings.detailUnavailable}
                            </p>
                          ) : DiffBodyComponent === undefined ? (
                            <p data-rm="loading">{strings.loading}</p>
                          ) : (
                            <DiffBodyComponent
                              key={diffPhase.diff.path}
                              diff={diffPhase.diff}
                              strings={strings}
                              highlighter={highlighter}
                              threadsByLine={commentIndex?.byLine}
                              ThreadList={ThreadList}
                            />
                          )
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
