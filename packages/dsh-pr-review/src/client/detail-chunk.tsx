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
  type ReactElement,
  type ReactNode,
} from "react";

import type { TokenSpan } from "dsh-text-highlight/contract.ts";

import {
  buildCommentThreads,
  commentAuthor,
  diffLayout,
  fill,
  formatBytes,
  formatCommentTime,
  indexCommentThreads,
  lineThreadKey,
  type CommentIndex,
  type CommentThread,
  type DiffRow,
} from "./model.ts";
import { NO_HIGHLIGHT, type DiffHighlight, type DiffHighlighter } from "./highlight.ts";
import type { FileDiff, PrComment } from "../shared.ts";
import type { PrReviewViewStrings } from "./view.tsx";

export { ensureDetailStyles as ensureStyles } from "./detail-styles.ts";

/** The marker the loader checks before mounting this module. */
export const renderer = "detail" as const;

/** What the startup view hands the diff body. */
export interface DiffBodyProps {
  readonly diff: FileDiff;
  readonly strings: PrReviewViewStrings;
  readonly highlighter: DiffHighlighter;
  /** Threads keyed by `lineThreadKey`; absent when comments have not landed. */
  readonly threadsByLine?: ReadonlyMap<string, readonly CommentThread[]>;
  /** The thread renderer; absent until this chunk is the one rendering. */
  readonly ThreadList?: ComponentType<{ readonly threads: readonly CommentThread[] }>;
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
export function DiffBody({ diff, strings, highlighter, threadsByLine, ThreadList }: DiffBodyProps): ReactElement {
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