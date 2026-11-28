/**
 * The detail chunk: the diff body and the comment threads, loaded on demand.
 *
 * A reader who never selects a pull pays for none of this — the startup
 * bundle keeps the queue, the meta header and the file list, and fetches this
 * chunk when a pull is selected, before the network answers with its files.
 * The chunk is the rendering half of the detail; every decision it renders
 * (the row walk, the thread aggregation, the anchor key) is the model's, so
 * the awkward cases stay testable without a DOM.
 *
 * The module carries a `renderer` marker the loader validates: a stale or
 * foreign module must not be mounted as this one. Highlighting arrives through
 * the injected highlighter, exactly as it did when the body lived in the
 * startup view; a failed token answer still changes nothing.
 */
import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

import type { TokenSpan } from "dsh-text-highlight/contract.ts";

import {
  branchLabel,
  buildCommentThreads,
  commentAuthor,
  diffLayout,
  fill,
  formatBytes,
  formatCommentTime,
  indexCommentThreads,
  lineThreadKey,
  parsePrFocus,
  prChipLabel,
  prReferenceText,
  pullAuthor,
  pullWebUrl,
  stateWord,
  type CommentIndex,
  type CommentThread,
  type DiffRow,
  type PrFocusTarget,
} from "./model.ts";
import { NO_HIGHLIGHT, type DiffHighlight, type DiffHighlighter } from "./highlight.ts";
import {
  PR_REFERENCE_SOURCE,
  type PrInputActions,
  type PrInsertionDeps,
  type PrInsertionResult,
  type PrReferenceInsert,
  type PrReferencePayload,
  type PrReferenceResolver,
} from "./interop.ts";
import type { FileDiff, PrComment, PullAssignee, PullSummary } from "../shared.ts";
import { Markdown } from "./markdown.tsx";

export { ensureDetailStyles as ensureStyles } from "./detail-styles.ts";

/** The marker the loader checks before mounting this module. */
export const renderer = "detail" as const;

/** The strings the diff body reads; the view's full table satisfies this. */
export interface DiffBodyStrings {
  readonly diffBinary: string;
  readonly diffUnknownSize: string;
  readonly diffNoChange: string;
  readonly diffTruncated: string;
}

/** A new-side line range, 1-based and inclusive. */
export interface DiffLineRange {
  readonly from: number;
  readonly to: number;
}

/** What the startup view hands the diff body. */
export interface DiffBodyProps {
  readonly diff: FileDiff;
  readonly strings: DiffBodyStrings;
  readonly highlighter: DiffHighlighter;
  /** Threads keyed by `lineThreadKey`; absent when comments have not landed. */
  readonly threadsByLine?: ReadonlyMap<string, readonly CommentThread[]>;
  /** The thread renderer; absent until this chunk is the one rendering. */
  readonly ThreadList?: ComponentType<{ readonly threads: readonly CommentThread[] }>;
  /** The reader's dragged range, reported up so the quote button can read it. */
  readonly onSelectionChange?: (range: DiffLineRange | undefined) => void;
  /** The range to mark as selected; owned by the view, reset on file change. */
  readonly selection?: DiffLineRange;
  /** The range a focus arrival names; marked and scrolled to. */
  readonly focusRange?: DiffLineRange;
}

/**
 * Aggregate and place a pull's comments in one step.
 * @param comments - the flat list as the wire carried it.
 * @returns the line index and the general list.
 */
export function indexComments(comments: readonly PrComment[]): CommentIndex {
  return indexCommentThreads(buildCommentThreads(comments));
}

/**
 * Whether the browser refused the open. A noopener tab answers with no window
 * handle even when it really opens, so null is not a failure signal; only a
 * throw is.
 */
function openBlocked(url: string): boolean {
  try {
    window.open(url, "_blank", "noopener,noreferrer");
    return false;
  } catch {
    return true;
  }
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
 *
 * Comment threads render immediately after the line they anchor, inside the
 * scroll body: the conversation is read where the code is, not in a separate
 * panel the reader must cross-reference by line number.
 */
export function DiffBody({
  diff,
  strings,
  highlighter,
  threadsByLine,
  ThreadList,
  onSelectionChange,
  selection,
  focusRange,
}: DiffBodyProps): ReactElement {
  const layout = useMemo(() => diffLayout(diff), [diff]);
  const [tokens, setTokens] = useState<DiffHighlight>(NO_HIGHLIGHT);
  const bodyRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<number | undefined>(undefined);

  // Opening a file lands on its first change, with a little context above it;
  // a focus arrival overrides that landing with the lines it names. Only a
  // whole-file view needs hunting: a hunk list already starts at the first
  // change, and a one-sided file starts at its first line.
  useLayoutEffect(() => {
    const body = bodyRef.current;
    if (body === null) return;
    const target =
      focusRange !== undefined
        ? body.querySelector<HTMLElement>(`[data-new-line="${String(focusRange.from)}"]`)
        : layout.mode === "full"
          ? body.querySelector<HTMLElement>('[data-testid="diff-line"][data-kind="add"],[data-testid="diff-line"][data-kind="del"]')
          : null;
    if (target === null) {
      body.scrollTop = 0;
      return;
    }
    const offset = target.getBoundingClientRect().top - body.getBoundingClientRect().top;
    body.scrollTop = Math.max(0, body.scrollTop + offset - 60);
  }, [layout, focusRange]);

  // A drag across line rows is the quote gesture: down on one new-side line,
  // up on another, and the range is the two anchors ordered. Native text
  // selection is left alone on purpose: copying a line's code and quoting a
  // line range are different gestures that share the same surface, and the
  // row marks show which one the quote button will write.
  const lineUnder = (target: EventTarget | null): number | undefined => {
    const row = target instanceof Element ? target.closest<HTMLElement>('[data-testid="diff-line"]') : null;
    const raw = row?.getAttribute("data-new-line");
    if (raw === null || raw === undefined) return undefined;
    const value = Number(raw);
    return Number.isInteger(value) && value >= 1 ? value : undefined;
  };
  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>): void => {
    dragStart.current = lineUnder(event.target);
  };
  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>): void => {
    const start = dragStart.current;
    dragStart.current = undefined;
    if (start === undefined || onSelectionChange === undefined) return;
    const end = lineUnder(event.target) ?? start;
    onSelectionChange(start <= end ? { from: start, to: end } : { from: end, to: start });
  };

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
      <div
        data-rm="diff"
        data-testid="pr-diff-body"
        data-mode={layout.mode}
        ref={bodyRef}
        data-page-keys="own"
        tabIndex={-1}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        {rows.map(row => {
          if (row.kind === "hunk") {
            return (
              <div key={`hunk:${row.header}`} data-rm="diff-hunk" data-testid="diff-hunk">
                {row.header}
              </div>
            );
          }
          const threads =
            row.newLine !== null && threadsByLine !== undefined && ThreadList !== undefined
              ? threadsByLine.get(lineThreadKey(diff.path, row.newLine))
              : undefined;
          return (
            <Fragment key={row.key}>
              <div
                data-rm="diff-line"
                data-testid="diff-line"
                data-kind={row.lineKind}
                data-new-line={row.newLine ?? undefined}
                data-old-line={row.oldLine ?? undefined}
                {...(row.key === firstChangeKey ? { "data-first-change": "true" } : {})}
                {...(selection !== undefined && row.newLine !== null && row.newLine >= selection.from && row.newLine <= selection.to
                  ? { "data-selected": "true" }
                  : {})}
                {...(focusRange !== undefined && row.newLine !== null && row.newLine >= focusRange.from && row.newLine <= focusRange.to
                  ? { "data-focus": "true" }
                  : {})}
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
              {threads !== undefined && threads.length > 0 && ThreadList !== undefined ? (
                <div data-rm="line-threads" data-testid="line-threads" data-line={row.newLine ?? undefined}>
                  <ThreadList threads={threads} />
                </div>
              ) : null}
            </Fragment>
          );
        })}
      </div>
    </>
  );
}

/** One comment's card: who said it, when, and what they said. */
function CommentCard({ comment }: { readonly comment: PrComment }): ReactElement {
  return (
    <div data-rm="comment">
      <div data-rm="comment-head">
        <span data-rm="comment-author" data-testid="comment-author">
          {commentAuthor(comment)}
        </span>
        <span data-rm="comment-time">{formatCommentTime(comment.createdAt)}</span>
      </div>
      <div data-rm="comment-body" data-testid="comment-body">
        {comment.body}
      </div>
    </div>
  );
}

/**
 * A list of threads, each a root card with its replies indented beneath.
 *
 * Gitee carries no resolved state, so the cards carry none either: a thread
 * is a conversation, not a checkbox.
 */
export function ThreadList({ threads }: { readonly threads: readonly CommentThread[] }): ReactElement {
  return (
    <div data-rm="threads">
      {threads.map(thread => (
        <div key={thread.root.id} data-rm="thread" data-testid="comment-thread" data-comment-id={thread.root.id}>
          <CommentCard comment={thread.root} />
          {thread.replies.map(reply => (
            <div key={reply.id} data-rm="reply" data-testid="comment-reply" data-comment-id={reply.id}>
              <CommentCard comment={reply} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
/**
 * Build the three spellings of one PR reference.
 *
 * The quote writer rides in this chunk rather than startup: a quote can only
 * be made from a rendered diff, so the bytes are needed exactly when the
 * chunk is. The chip's `ref` holds the facts as JSON because it is the only
 * field that survives to send time.
 * @param target - the pull, file and lines the quote names.
 * @returns the payload; the draft and model text are the same string.
 */
export function prReferencePayload(target: PrFocusTarget): PrReferencePayload {
  const record = {
    owner: target.owner,
    repo: target.repo,
    number: target.number,
    ...(target.path === undefined ? {} : { path: target.path }),
    ...(target.path !== undefined && target.lines !== undefined ? { lines: target.lines } : {}),
  };
  const text = prReferenceText(target);
  return {
    kind: "pr.review",
    label: prChipLabel(target),
    clipboardText: text,
    modelText: text,
    ref: JSON.stringify(record),
  };
}

/**
 * Write one PR reference into the composer.
 *
 * The structured chip is what keeps the reference atomic and clickable, so a
 * plain-text write only happens once the chip path has failed twice. The
 * second attempt re-captures the span because the first attempt's revision
 * may have been superseded by an edit that landed in between.
 * @param deps - the composer capabilities.
 * @param payload - the reference to write.
 * @returns which channel accepted it.
 */
export function insertReference(deps: PrInsertionDeps, payload: PrReferencePayload): PrInsertionResult {
  const insert: PrReferenceInsert = {
    source: PR_REFERENCE_SOURCE,
    ref: payload.ref,
    label: payload.label,
    clipboardText: payload.clipboardText,
  };
  // No registered source means no codec at send time, so the chip path is
  // skipped entirely rather than attempted and refused later.
  if (deps.canInsertReference) {
    const first = deps.captureSpan();
    if (first !== undefined) {
      if (deps.insertReference(insert, first)) return "reference";
      const second = deps.captureSpan();
      if (second !== undefined && deps.insertReference(insert, second)) return "reference";
    }
  }
  // No span at all means the composer has no caret to write at; the text path
  // asks once more because the editor may have settled in between.
  const span = deps.captureSpan();
  if (span === undefined) return "failed";
  return deps.insertText(payload.clipboardText, span) ? "text" : "failed";
}

/** The strings the meta header reads; the view's full table satisfies this. */
export interface MetaHeaderStrings {
  readonly draft: string;
  readonly quotePull: string;
  readonly openInBrowser: string;
  readonly openBlocked: string;
  readonly assigneesLabel: string;
  readonly testersLabel: string;
  readonly mergeableConflict: string;
  readonly accepted: string;
  readonly pendingReview: string;
  readonly stateOpen: string;
  readonly stateClosed: string;
  readonly stateMerged: string;
  readonly stateUnknown: string;
  readonly metaExpand: string;
  readonly metaCollapse: string;
}

/**
 * The pull the meta header renders: the list summary, optionally enriched with
 * the detail's body, labels and testers once `/pull` has answered. The header
 * draws the summary's identity immediately and fills the richer meta in place,
 * so a slow detail read never blanks the header.
 */
export type MetaHeaderPull = PullSummary & {
  readonly body?: string;
  readonly labels?: readonly string[];
  readonly testers?: readonly PullAssignee[];
};

/**
 * The selected pull's identity header, with its quote gesture.
 *
 * It rides in the chunk because it is only read inside a selected pull; the
 * startup view keeps the file list, which must render even when this chunk
 * fails to load.
 *
 * The description is the one part of this header that has no ceiling of its
 * own: an author can write a document, and an unbounded band would push the
 * file list and the diff out of the pane, which is a dead end rather than a
 * long header. So the band is clamped by the stylesheet and this component
 * only answers two questions: is the text clipped at that clamp, and has the
 * reader asked for the whole of it. Expanded is the pane's state, not the
 * band's — the review surface yields its room and the header takes the scroll.
 */
export function MetaHeader({
  pull,
  strings,
  onQuote,
  openUrl,
  onNotice,
}: {
  readonly pull: MetaHeaderPull;
  readonly strings: MetaHeaderStrings;
  readonly onQuote: () => void;
  readonly openUrl?: string;
  readonly onNotice: (text: string | undefined) => void;
}): ReactElement {
  const labels = pull.labels ?? [];
  const testers = pull.testers ?? [];
  const body = pull.body ?? "";
  const bandRef = useRef<HTMLDivElement | null>(null);
  const [clipped, setClipped] = useState(false);
  const [expanded, setExpanded] = useState(false);

  // Whether the clamp is hiding text. Only the browser can answer it, and only
  // while the clamp is on: an expanded band is laid out at its full height, so
  // measuring it there would read "it fits" and take the collapse entry away.
  useLayoutEffect(() => {
    if (expanded) return undefined;
    const band = bandRef.current;
    if (band === null) {
      setClipped(false);
      return undefined;
    }
    const measure = (): void => {
      setClipped(band.scrollHeight > band.clientHeight + 1);
    };
    measure();
    // A narrower pane re-wraps the prose, which changes the answer without the
    // body changing. jsdom has no observer and needs none: it lays nothing out.
    if (typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(band);
    return () => {
      observer.disconnect();
    };
  }, [body, expanded]);

  return (
    <div data-rm="pull-meta" data-testid="pr-meta" data-expanded={expanded ? "true" : undefined}>
      <div data-rm="meta-title">
        <span data-rm="meta-number">#{pull.number}</span>
        <h3 data-rm="meta-name" title={pull.title}>
          {pull.title}
        </h3>
        <span data-rm="meta-state">{stateWord(pull.state, strings)}</span>
        {pull.draft ? <span data-rm="draft">{strings.draft}</span> : null}
        {pull.mergeable === false ? (
          <span data-rm="merge-conflict" data-testid="merge-conflict">{strings.mergeableConflict}</span>
        ) : null}
        <button
          type="button"
          data-rm="open"
          data-testid="open-pull"
          disabled={openUrl === undefined}
          onClick={() => {
            onNotice(openBlocked(openUrl ?? "") ? strings.openBlocked : undefined);
          }}
        >
          {strings.openInBrowser}
        </button>
        <button type="button" data-rm="quote" data-testid="quote-pull" onClick={onQuote}>
          {strings.quotePull}
        </button>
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
        {testers.length > 0 ? (
          <span data-rm="meta-testers" data-testid="pr-testers">
            <span data-rm="testers-label">{strings.testersLabel}</span>
            {testers.map(tester => (
              <span key={tester.login} data-rm="tester" data-accept={tester.accept ? "true" : "false"}>
                {tester.login} · {tester.accept ? strings.accepted : strings.pendingReview}
              </span>
            ))}
          </span>
        ) : null}
      </div>
      {labels.length > 0 ? (
        <div data-rm="meta-labels" data-testid="pr-labels">
          {labels.map(label => (
            <span key={label} data-rm="label">{label}</span>
          ))}
        </div>
      ) : null}
      {body !== "" ? (
        <>
          <div
            data-rm="meta-body"
            data-testid="pr-body"
            data-clipped={clipped && !expanded ? "true" : undefined}
            ref={bandRef}
          >
            <Markdown text={body} />
          </div>
          {clipped || expanded ? (
            <button
              type="button"
              data-rm="meta-more"
              data-testid="pr-meta-more"
              aria-expanded={expanded}
              onClick={() => {
                setExpanded(current => !current);
              }}
            >
              {expanded ? strings.metaCollapse : strings.metaExpand}
            </button>
          ) : null}
        </>
      ) : null}
    </div>
  );
}

/**
 * The diff pane's toolbar: the selection readout and the quote-lines gesture.
 * The selection itself is owned by the view (the diff body reports it up), so
 * this is presentation only and rides in the chunk with the body it sits above.
 */
export function DiffToolbar({
  selection,
  onQuote,
  strings,
}: {
  readonly selection?: DiffLineRange;
  readonly onQuote: () => void;
  readonly strings: { readonly quoteLines: string };
}): ReactElement {
  return (
    <div data-rm="diff-toolbar">
      <span data-rm="selection-label" data-testid="selection-label">
        {selection === undefined ? "" : selection.from === selection.to ? `L${String(selection.from)}` : `L${String(selection.from)}-L${String(selection.to)}`}
      </span>
      <button
        type="button"
        data-rm="quote"
        data-testid="quote-lines"
        disabled={selection === undefined}
        onClick={onQuote}
      >
        {strings.quoteLines}
      </button>
    </div>
  );
}

/** What one quote gesture needs from the composer; the view builds it per click. */
export interface QuoteDeps {
  readonly sessionId?: string;
  readonly resolveReference?: PrReferenceResolver;
  readonly referenceSourceAvailable?: () => boolean;
  readonly inputActions?: PrInputActions;
  /** The state line shown when neither the chip nor the text path landed. */
  readonly failedText: string;
}

/**
 * Write one quote into the composer: chip first, plain text after two refusals.
 *
 * The facade is resolved per click, never cached: it throws once the session's
 * generation is released, and a stale closure would keep throwing at a composer
 * that no longer exists. A failed write is a stated line, not silence.
 */
export function writeQuote(deps: QuoteDeps, target: PrFocusTarget): void {
  if (deps.sessionId === undefined) return;
  const facade = deps.resolveReference?.(deps.sessionId);
  const payload = prReferencePayload(target);
  const result = insertReference(
    {
      captureSpan: () => {
        const span = deps.inputActions?.captureInsertion?.();
        return span === undefined ? undefined : { start: span.start, end: span.end, draftRev: span.draftRev };
      },
      insertReference: (insert, span) => facade?.insertReference?.(insert, span) ?? false,
      insertText: (text, span) => deps.inputActions?.insertText?.(text, span) ?? false,
      canInsertReference: deps.referenceSourceAvailable?.() === true,
    },
    payload,
  );
  if (result !== "failed") facade?.focus?.();
  else facade?.notify?.("error", deps.failedText);
}

/** The labels one row menu paints; the view's full string table satisfies this. */
export interface RowMenuLabels {
  readonly openInBrowser: string;
  readonly copyPullLink: string;
  readonly copyPath: string;
  readonly quoteToInput: string;
  readonly copyFailed: string;
  readonly openBlocked: string;
}

/**
 * One row menu: the pull queue and the file list share this card.
 *
 * It rides in the detail chunk rather than startup: the card, the clipboard
 * write and the quote writer are only reachable after a row exists, and a
 * reader who never opens the panel should not parse them. The card is
 * portalled to the body so the view's scroll containers cannot clip it, which
 * also means the `--rm-*` vocabulary does not reach it; the host semantic
 * tokens it reads resolve on `body`, and layer-2 is restated at alpha 1
 * because a skin may publish that token translucent and a menu must not show
 * the rows behind it.
 */
export function RowMenu({
  x,
  y,
  kind,
  owner,
  repo,
  number,
  path,
  trigger,
  labels,
  quoteDeps,
  onClose,
  onNotice,
}: {
  readonly x: number;
  readonly y: number;
  readonly kind: "pull" | "file";
  readonly owner: string;
  readonly repo: string;
  readonly number: number;
  readonly path?: string;
  readonly trigger: HTMLElement;
  readonly labels: RowMenuLabels;
  readonly quoteDeps: QuoteDeps;
  readonly onClose: () => void;
  readonly onNotice: (text: string | undefined) => void;
}): ReactElement {
  const card = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ left: x, top: y });
  const [hovered, setHovered] = useState<string | undefined>(undefined);
  // The callbacks belong to the render that opened the card; the document
  // listeners are installed once, so they read the latest through refs.
  const close = useRef(onClose);
  close.current = onClose;
  const returnTo = useRef(trigger);
  returnTo.current = trigger;

  // jsdom has no layout, so both measurements read zero and the clamp keeps
  // the pointer coordinates. Only a real viewport moves the card inside.
  useLayoutEffect(() => {
    const element = card.current;
    if (element === null) return;
    const margin = 8;
    const width = element.offsetWidth;
    const height = element.offsetHeight;
    setPosition({
      left: Math.min(Math.max(x, margin), Math.max(margin, window.innerWidth - width - margin)),
      top: Math.min(Math.max(y, margin), Math.max(margin, window.innerHeight - height - margin)),
    });
  }, [x, y]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent): void => {
      if (event.target instanceof Node && card.current?.contains(event.target) === true) return;
      close.current();
    };
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== "Escape" || event.isComposing) return;
      event.preventDefault();
      event.stopPropagation();
      close.current();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown, true);
    card.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown, true);
      const target = returnTo.current;
      if (target.isConnected) target.focus({ preventScroll: true });
    };
  }, []);

  /** Arrow keys walk the rows; a row is a button, so Enter is native. */
  const move = (event: ReactKeyboardEvent<HTMLDivElement>): void => {
    const nodes = Array.from(card.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    if (nodes.length === 0) return;
    const at = nodes.indexOf(document.activeElement as HTMLElement);
    let next: number | undefined;
    if (event.key === "ArrowDown") next = at < 0 ? 0 : (at + 1) % nodes.length;
    else if (event.key === "ArrowUp") next = at <= 0 ? nodes.length - 1 : at - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = nodes.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    event.stopPropagation();
    nodes[next]?.focus({ preventScroll: true });
  };

  /**
   * Run the action while the click is still being dispatched: browsers grant
   * user activation (popups, clipboard) only inside that task, so deferring
   * the work to a timer makes the menu's own actions look programmatic.
   */
  const choose = (run: () => void): void => {
    try {
      run();
    } finally {
      close.current();
    }
  };

  /** Open the pull's web page; the helper owns the blocked-answer judgement. */
  const open = (): void => {
    onNotice(openBlocked(pullWebUrl(owner, repo, number)) ? labels.openBlocked : undefined);
  };

  /** Copy one string; a refusal is a stated line, not silence. */
  const copy = (text: string): void => {
    const clipboard = typeof navigator === "undefined" ? undefined : navigator.clipboard;
    if (clipboard?.writeText === undefined) {
      onNotice(labels.copyFailed);
      return;
    }
    void clipboard.writeText(text).then(
      () => onNotice(undefined),
      () => onNotice(labels.copyFailed),
    );
  };

  const quote = (): void => {
    if (kind === "pull") {
      writeQuote(quoteDeps, { owner, repo, number });
      return;
    }
    if (path !== undefined) writeQuote(quoteDeps, { owner, repo, number, path });
  };

  const items: readonly { readonly id: string; readonly label: string; readonly run: () => void }[] =
    kind === "pull"
      ? [
          { id: "open", label: labels.openInBrowser, run: open },
          { id: "copy-link", label: labels.copyPullLink, run: () => copy(pullWebUrl(owner, repo, number)) },
          { id: "quote", label: labels.quoteToInput, run: quote },
        ]
      : [
          {
            id: "copy-path",
            label: labels.copyPath,
            run: () => {
              if (path !== undefined) copy(path);
            },
          },
          { id: "quote", label: labels.quoteToInput, run: quote },
        ];

  return createPortal(
    <div
      ref={card}
      role="menu"
      data-testid="pr-context-menu"
      style={{ ...MENU_CARD, ...position }}
      onKeyDown={move}
      onContextMenu={event => event.preventDefault()}
    >
      {items.map(item => (
        <button
          key={item.id}
          type="button"
          role="menuitem"
          data-testid="pr-context-menu-item"
          data-action={item.id}
          style={hovered === item.id ? MENU_HOVER : MENU_ITEM}
          onMouseEnter={() => setHovered(item.id)}
          onMouseLeave={() => setHovered(current => (current === item.id ? undefined : current))}
          onClick={() => choose(item.run)}
        >
          {item.label}
        </button>
      ))}
    </div>,
    document.body,
  );
}

const MENU_CARD: CSSProperties = {
  position: "fixed",
  zIndex: 60,
  minWidth: 184,
  maxWidth: "min(320px, calc(100vw - 16px))",
  padding: 4,
  border: "1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.35))",
  borderRadius: 8,
  background: "rgb(from var(--dsw-alias-bg-layer-2, Canvas) r g b / 1)",
  color: "var(--dsw-alias-label-primary, inherit)",
  boxShadow: "0 10px 28px rgba(0, 0, 0, 0.22)",
  fontFamily: "var(--dsh-font-sans, ui-sans-serif, system-ui, sans-serif)",
  fontSize: "var(--dsh-content-font-size, 14px)",
  lineHeight: 1.45,
};

const MENU_ITEM: CSSProperties = {
  display: "block",
  width: "100%",
  minHeight: 28,
  padding: "0 10px",
  border: 0,
  borderRadius: 5,
  background: "transparent",
  color: "inherit",
  font: "inherit",
  textAlign: "left",
  cursor: "pointer",
};

const MENU_HOVER: CSSProperties = {
  ...MENU_ITEM,
  background: "var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.12))",
};

/**
 * The focus intake: parse a buffered arrival and hand the target to the view.
 *
 * The startup view buffers the raw focus string and fetches this chunk; the
 * grammar lives here so the startup bundle does not carry the parser. A focus
 * the grammar cannot read is consumed all the same, so the view's buffer never
 * strands a later arrival.
 */
export function FocusIntake({
  rawFocus,
  onFocusTarget,
  onConsumed,
}: {
  readonly rawFocus?: string;
  readonly onFocusTarget: (target: PrFocusTarget) => void;
  readonly onConsumed: () => void;
}): null {
  useEffect(() => {
    if (rawFocus === undefined) return;
    const target = parsePrFocus(rawFocus);
    if (target !== undefined) onFocusTarget(target);
    onConsumed();
  }, [rawFocus, onFocusTarget, onConsumed]);
  return null;
}
