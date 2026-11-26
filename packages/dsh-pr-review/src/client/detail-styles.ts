/**
 * The detail chunk's stylesheet: the diff rows, the syntax palette and the
 * comment cards, installed once per document when the chunk first loads.
 *
 * These rules left the startup stylesheet because they are only ever read
 * inside a selected pull's detail: a reader who never opens a review pays for
 * none of them. The `--rm-*` variables they spend are defined by the startup
 * sheet on the panel root, so the two sheets share one vocabulary and one
 * theme. Colours stay host semantic tokens (`--dsw-alias-*`), light and dark
 * from the same rules.
 *
 * The syntax palette comes from `dsh-text-highlight` under this panel's own
 * prefix (`--prr-syn-*`): it paints the diff's tokens, and the diff lives
 * here, so the palette rides with the chunk that needs it.
 */
import { syntaxStyles } from "dsh-text-highlight/palette.ts";

const STYLE_ATTRIBUTE = "data-dsh-pr-review-detail";

const STYLESHEET = `${syntaxStyles('[data-testid="pr-review"]', "prr")}
/* Diff rows: two number gutters, a sign, then the text. A whole-file view
   keeps both gutters: the old number is what a reviewer cross-references
   against the base branch. */
[data-testid="pr-review"] [data-rm="diff"] {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  /* No horizontal scroll: a long line wraps rather than turning the pane
     into a two-axis scroller. */
  overflow-x: hidden;
  outline: none;
}

[data-testid="pr-review"] [data-rm="diff-hunk"] {
  padding: 2px 10px;
  color: var(--dsw-alias-label-tertiary, #a39c91);
  background: var(--dsw-alias-bg-layer-3, rgba(0, 0, 0, 0.05));
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

[data-testid="pr-review"] [data-rm="diff-line"] {
  display: grid;
  grid-template-columns: 3.2em 3.2em 1.2em minmax(0, 1fr);
  align-items: baseline;
  /* Compact: a diff is read by scanning, and 20px is the tightest line that
     still separates two rows of a mono face at this size. */
  line-height: 20px;
  min-height: 20px;
}

/* One gutter for an added file: every line is new, so the second column,
   the sign and the tint would repeat the header's +N three ways. */
[data-testid="pr-review"] [data-rm="diff"][data-mode="file"] [data-rm="diff-line"] {
  grid-template-columns: 3.2em minmax(0, 1fr);
}

[data-testid="pr-review"] [data-rm="diff"][data-mode="file"] [data-rm="diff-line"][data-kind="add"] {
  background: none;
}

[data-testid="pr-review"] [data-rm="diff-old"],
[data-testid="pr-review"] [data-rm="diff-new"] {
  text-align: right;
  padding-right: 6px;
  color: var(--dsw-alias-label-tertiary, #a39c91);
  font-variant-numeric: tabular-nums;
  user-select: none;
}

[data-testid="pr-review"] [data-rm="diff-sign"] {
  text-align: center;
  color: var(--dsw-alias-label-secondary, #6b655c);
  user-select: none;
}

[data-testid="pr-review"] [data-rm="diff-text"] {
  padding-right: 10px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  color: var(--dsw-alias-label-primary, #14110d);
}

/* The two state colours are mixed with the surface rather than used at full
   strength: a solid green block behind every added line is unreadable in a
   dark theme, and the mix keeps the text's contrast against the panel. */
[data-testid="pr-review"] [data-rm="diff-line"][data-kind="add"] {
  background: color-mix(in srgb, var(--rm-add) 14%, transparent);
}

[data-testid="pr-review"] [data-rm="diff-line"][data-kind="add"] [data-rm="diff-sign"] {
  color: var(--rm-add);
}

[data-testid="pr-review"] [data-rm="diff-line"][data-kind="del"] {
  background: color-mix(in srgb, var(--rm-del) 14%, transparent);
}

[data-testid="pr-review"] [data-rm="diff-line"][data-kind="del"] [data-rm="diff-sign"] {
  color: var(--rm-del);
}

/* Line comment threads: cards under the line they anchor. The band resets
   to the prose face because it sits inside the mono diff, and a comment is
   read as sentences, not as code. */
[data-testid="pr-review"] [data-rm="line-threads"] {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 6px 10px 8px 24px;
  font-family: var(--dsh-font-sans, ui-sans-serif, system-ui, sans-serif);
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  line-height: 1.5;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.02));
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
}

[data-testid="pr-review"] [data-rm="threads"] {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

[data-testid="pr-review"] [data-rm="thread"] {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

[data-testid="pr-review"] [data-rm="comment"] {
  box-sizing: border-box;
  border: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.08));
  border-radius: 6px;
  padding: 6px 10px;
  background: var(--dsw-alias-bg-layer-1, #ffffff);
}

[data-testid="pr-review"] [data-rm="comment-head"] {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 8px;
  margin-bottom: 2px;
}

[data-testid="pr-review"] [data-rm="comment-author"] {
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #14110d);
}

[data-testid="pr-review"] [data-rm="comment-time"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-rm="comment-body"] {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  color: var(--dsw-alias-label-primary, #14110d);
}

/* A reply is indented under its root and ruled off from it: the thread is
   read as one conversation, and the rule is what says "this answers that". */
[data-testid="pr-review"] [data-rm="reply"] {
  margin-left: 18px;
  padding-left: 10px;
  border-left: 2px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
}

/* The quote gesture's range: an accent tint and inset rule, distinct from the
   add/del tints and readable over both. Later in the sheet than the kind
   tints at equal specificity, so a selected add line shows the selection. */
[data-testid="pr-review"] [data-rm="diff-line"][data-selected="true"] {
  box-shadow: inset 2px 0 0 var(--rm-accent);
  background: color-mix(in srgb, var(--rm-accent) 10%, transparent);
}

/* A focus arrival's lines: the same accent, stronger, so the landing is
   visible even on a context line. */
[data-testid="pr-review"] [data-rm="diff-line"][data-focus="true"] {
  box-shadow: inset 3px 0 0 var(--rm-accent);
  background: color-mix(in srgb, var(--rm-accent) 16%, transparent);
}

/* Meta header: the pull's identity, read before any of its files. It rides
   here because the header is the chunk's; the draft badge style stays in the
   startup sheet, where the pull rows also spend it.

   The column exists for the description: the identity rows keep their size and
   the band below them is the only child that may give way. The header itself
   never shrinks and never scrolls — a scroll container here would wear a
   phantom scrollbar from sub-pixel rounding every time, and a header squeezed
   by a short window reads as a clipped document. A window too short for the
   whole header scrolls the pane instead, which is one scrollbar for everything
   and a bar the reader can see. */
[data-testid="pr-review"] [data-rm="pull-meta"] {
  flex: none;
  display: flex;
  flex-direction: column;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
}

[data-testid="pr-review"] [data-rm="pull-meta"] > :not([data-rm="meta-body"]) {
  flex: none;
}

[data-testid="pr-review"] [data-rm="meta-title"] {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}

[data-testid="pr-review"] [data-rm="meta-number"] {
  flex: none;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-rm="meta-name"] {
  margin: 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(var(--dsh-content-font-size, 14px) * 15 / 14);
  font-weight: 600;
}

[data-testid="pr-review"] [data-rm="meta-state"] {
  flex: none;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--rm-accent);
}

[data-testid="pr-review"] [data-rm="meta-sub"] {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin-top: 4px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="meta-branches"] {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

[data-testid="pr-review"] [data-rm="meta-assignees"] {
  display: inline-flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 10px;
}

[data-testid="pr-review"] [data-rm="assignees-label"] {
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-rm="assignee"][data-accept="true"] {
  color: var(--rm-add);
}

/* The diff toolbar: the selection readout beside the quote-lines gesture.
   The quote button's own style stays in the startup sheet, where the file
   list's quote-file button also spends it. */
[data-testid="pr-review"] [data-rm="diff-toolbar"] {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 2px 6px;
}

[data-testid="pr-review"] [data-rm="selection-label"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

/* The platform's mergeable verdict, drawn only when it is false: a conflict the
   reader must see before trusting the diff. */
[data-testid="pr-review"] [data-rm="merge-conflict"] {
  flex: none;
  padding: 0 6px;
  border-radius: 4px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--rm-del, #c0392b);
  background: color-mix(in srgb, var(--rm-del, #c0392b) 14%, transparent);
}

[data-testid="pr-review"] [data-rm="meta-testers"] {
  display: inline-flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 10px;
}

[data-testid="pr-review"] [data-rm="testers-label"] {
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-rm="tester"][data-accept="true"] {
  color: var(--rm-add);
}

/* Labels: the platform's chips, read at a glance below the identity line. */
[data-testid="pr-review"] [data-rm="meta-labels"] {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}

[data-testid="pr-review"] [data-rm="label"] {
  padding: 1px 8px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.08));
  border-radius: 999px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

/* The description, rendered as markdown in this chunk. It reads as prose, not
   as a code block: comfortable line height, headings a step above the body.

   It is clamped here, and the clamp is the whole fix for a body longer than
   the pane: without it the header grows past the pane's height, the review
   split underneath is squeezed to nothing and the pane's own overflow clip
   leaves the reader no scrollbar to find the rest with. Fifteen em is roughly
   nine lines of prose — enough to read what the pull is about, never enough to
   cost the review surface. */
[data-testid="pr-review"] [data-rm="meta-body"] {
  flex: none;
  max-height: 15em;
  overflow: hidden;
  margin-top: 10px;
  font-size: var(--dsh-content-font-size, 14px);
  line-height: 1.6;
  color: var(--dsw-alias-label-primary, #2b2723);
  overflow-wrap: anywhere;
}

/* Clipped text says so: the last line fades into the band's edge instead of
   stopping at it, and the entry below it is named for what it does. */
[data-testid="pr-review"] [data-rm="meta-body"][data-clipped="true"] {
  -webkit-mask-image: linear-gradient(to bottom, #000000 calc(100% - 2em), transparent);
  mask-image: linear-gradient(to bottom, #000000 calc(100% - 2em), transparent);
}

/* The way out of the clamp, under the band it belongs to. In the expanded
   state it is the only thing pinned to the bottom of the pane, so the reader
   can always put the review surface back. */
[data-testid="pr-review"] [data-rm="meta-more"] {
  flex: none;
  align-self: flex-start;
  margin-top: 8px;
  padding: 1px 8px;
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

/* Expanded: the description is what the reader is doing, so the review surface
   and the conversation under it yield the pane. The header takes the scroll
   and the identity rows stay put above it. */
[data-testid="pr-review"] [data-rm="detail-pane"]:has([data-rm="pull-meta"][data-expanded="true"]) > :not([data-rm="pull-meta"]) {
  display: none;
}

[data-testid="pr-review"] [data-rm="pull-meta"][data-expanded="true"] {
  flex: 1 1 auto;
  overflow: hidden;
}

[data-testid="pr-review"] [data-rm="pull-meta"][data-expanded="true"] [data-rm="meta-body"] {
  flex: 1 1 auto;
  min-height: 0;
  max-height: none;
  overflow-y: auto;
}

[data-testid="pr-review"] [data-rm="meta-body"] [data-rm="md-heading"] {
  margin: 10px 0 4px;
  font-size: calc(var(--dsh-content-font-size, 14px) * 15 / 14);
  font-weight: 600;
}

[data-testid="pr-review"] [data-rm="meta-body"] [data-rm="md-para"] {
  margin: 6px 0;
}

[data-testid="pr-review"] [data-rm="meta-body"] [data-rm="md-list"] {
  margin: 6px 0;
  padding-left: 20px;
}

[data-testid="pr-review"] [data-rm="meta-body"] [data-rm="md-quote"] {
  margin: 6px 0;
  padding-left: 10px;
  border-left: 3px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.12));
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="meta-body"] [data-rm="md-code"] {
  margin: 6px 0;
  padding: 8px 10px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #2b2723) 6%, transparent);
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  overflow-x: auto;
}

[data-testid="pr-review"] [data-rm="meta-body"] [data-rm="md-code-inline"] {
  padding: 0 4px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #2b2723) 8%, transparent);
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
}

[data-testid="pr-review"] [data-rm="meta-body"] [data-rm="md-hr"] {
  margin: 10px 0;
  border: none;
  border-top: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.08));
}

[data-testid="pr-review"] [data-rm="meta-body"] [data-rm="md-link"] {
  color: var(--rm-accent);
  text-decoration: underline;
}
`;

/**
 * Install the detail stylesheet if this document does not have it yet.
 *
 * The desktop applies a client plugin twice on one host process, so a second
 * call meets the element this one appended and returns.
 * @param doc - document to install into; defaults to the global one.
 * @returns the style element, or undefined outside a browser.
 */
export function ensureDetailStyles(
  doc: Document | undefined = typeof document === "undefined" ? undefined : document,
): HTMLStyleElement | undefined {
  if (doc === undefined) return undefined;
  const existing = doc.querySelector<HTMLStyleElement>(`style[${STYLE_ATTRIBUTE}]`);
  if (existing !== null) return existing;
  const style = doc.createElement("style");
  style.setAttribute(STYLE_ATTRIBUTE, "");
  style.textContent = STYLESHEET;
  doc.head.append(style);
  return style;
}