/**
 * The review view's stylesheet, fetched on first mount.
 *
 * Every rule here is scoped under the view's root test id, so nothing in this
 * sheet can paint before the panel exists: it is non-first-screen weight and
 * lives in its own lazy chunk (`client.styles.js`) to keep the startup bundle
 * under budget. The startup half keeps only the root sizing rule (the host
 * needs it to give the panel a definite height) and the tab badge rule (the
 * strip shows the badge before the view mounts).
 *
 * The `--rm-*` variables this sheet consumes are defined on the root rule in
 * the startup sheet, so the two halves compose without ordering constraints.
 */

/** The chunk's identity, asserted by the build. */
export const renderer = "view-styles" as const;

/** The style element's attribute; one per document, additive to the startup sheet. */
export const VIEW_STYLE_ATTRIBUTE = "data-dsh-pr-review-view";

const STYLESHEET = `/* Header: identity, the credential badge, the repository input, the actions. */
[data-testid="pr-review"] [data-rm="header"] {
  flex: none;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
}

[data-testid="pr-review"] [data-rm="title"] {
  margin: 0;
  font-size: calc(var(--dsh-content-font-size, 14px) * 17 / 14);
  font-weight: 600;
}

[data-testid="pr-review"] [data-rm="credential"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  padding: 1px 8px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  color: var(--dsw-alias-label-secondary, #6b655c);
  white-space: nowrap;
}

[data-testid="pr-review"] [data-rm="credential"][data-configured="true"] {
  color: var(--rm-accent);
  border-color: color-mix(in srgb, var(--rm-accent) 40%, transparent);
}

[data-testid="pr-review"] [data-rm="credential"][data-configured="false"] {
  color: var(--rm-warn);
  border-color: color-mix(in srgb, var(--rm-warn) 40%, transparent);
}

[data-testid="pr-review"] [data-rm="repo-field"] {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}

[data-testid="pr-review"] [data-rm="repo-label"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-testid="repo-input"] {
  font: inherit;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-primary, #14110d);
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.02));
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 4px;
  padding: 3px 8px;
  width: 18em;
}

[data-testid="pr-review"] [data-testid="repo-input"]:focus {
  outline: none;
  border-color: var(--rm-accent);
}

[data-testid="pr-review"] button {
  font: inherit;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  color: var(--dsw-alias-label-primary, #14110d);
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.02));
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 4px;
  padding: 3px 12px;
  cursor: pointer;
}

[data-testid="pr-review"] button:hover:not(:disabled) {
  border-color: var(--rm-accent);
}

[data-testid="pr-review"] button:disabled {
  opacity: 0.45;
  cursor: default;
}

/* A refused copy or a possibly blocked tab: a stated line under the header,
   never a silent gesture. */
[data-testid="pr-review"] [data-rm="notice"] {
  flex: none;
  margin: 8px 2px 0;
  padding: 6px 10px;
  border: 1px solid color-mix(in srgb, var(--rm-warn) 40%, transparent);
  border-radius: 6px;
  background: color-mix(in srgb, var(--rm-warn) 8%, transparent);
  color: var(--rm-warn);
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
}

/* The one-line reading above the split: how many, and whether it is the whole. */
[data-testid="pr-review"] [data-rm="summary"] {
  flex: none;
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 10px 2px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="truncated"] {
  color: var(--rm-warn);
}

/* Identity chips and the summary readouts are one word each; a narrow review
   pane ellipsizes the elastic tracks instead of folding a label onto two lines. */
[data-testid="pr-review"] [data-rm="summary"] > span,
[data-testid="pr-review"] [data-rm="meta"] > span,
[data-testid="pr-review"] [data-rm="label"] {
  white-space: nowrap;
}

/* The split: the queue on the left, the review surface on the right, and the
   draggable divider between them. The left track is a custom property so a
   drag can pin it to pixels while a fresh install keeps the fluid default;
   the 14px handle track keeps the pane-to-pane distance the two-track layout
   had, and stays in place when the handle yields to the fold, so the detail
   pane's width never jumps across the breakpoint. */
[data-testid="pr-review"] [data-rm="split"] {
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: var(--rm-split-track, minmax(280px, 380px)) 14px minmax(0, 1fr);
  gap: 0;
}

/* Explicit tracks: when the handle yields to the fold it unmounts, and auto
   placement would slide the detail pane into the 14px handle track. Each pane
   owns its column regardless of which siblings are mounted. */
[data-testid="pr-review"] [data-rm="list-pane"] {
  grid-column: 1;
}

[data-testid="pr-review"] [data-rm="split-resizer"] {
  grid-column: 2;
}

[data-testid="pr-review"] [data-rm="detail-pane"] {
  grid-column: 3;
}

/* The vertical divider. A hairline that is faint at rest and accent on hover,
   keyboard focus or a live drag: discoverable without reading as a border,
   and the accent token flips with the host's light and dark palettes. The hit
   area is the whole 14px track; the line is 1px of it. */
[data-testid="pr-review"] [data-rm="split-resizer"] {
  position: relative;
  width: 14px;
  cursor: col-resize;
}

[data-testid="pr-review"] [data-rm="split-resizer"]::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 1px;
  transform: translateX(-0.5px);
  background: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  opacity: 0.6;
}

[data-testid="pr-review"] [data-rm="split-resizer"]:hover::before,
[data-testid="pr-review"] [data-rm="split-resizer"]:focus-visible::before,
body.dsh-resize-dragging.dsh-resize-x [data-testid="pr-review"] [data-rm="split-resizer"]::before {
  background: var(--rm-accent);
  opacity: 1;
}

/* The handle is 14px wide, so the default focus ring collapses into noise;
   the keyboard focus reuses the hover line instead. */
[data-testid="pr-review"] [data-rm="split-resizer"]:focus-visible {
  outline: none;
}

[data-testid="pr-review"] [data-rm="list-pane"] {
  min-height: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 6px;
  overflow: hidden;
}

[data-testid="pr-review"] [data-rm="list"] {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  outline: none;
}

[data-testid="pr-review"] [data-rm="row"] {
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-areas:
    "number title"
    "meta meta";
  column-gap: 8px;
  row-gap: 2px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
  cursor: pointer;
}

[data-testid="pr-review"] [data-rm="row"]:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.02));
}

[data-testid="pr-review"] [data-rm="row"][data-selected="true"] {
  background: color-mix(in srgb, var(--rm-accent) 10%, transparent);
  box-shadow: inset 2px 0 0 var(--rm-accent);
}

[data-testid="pr-review"] [data-rm="number"] {
  grid-area: number;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-rm="title"] {
  grid-area: title;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

[data-testid="pr-review"] [data-rm="meta"] {
  grid-area: meta;
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="branches"] {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 22em;
}

[data-testid="pr-review"] [data-rm="draft"] {
  color: var(--rm-warn);
  border: 1px solid color-mix(in srgb, var(--rm-warn) 40%, transparent);
  border-radius: 999px;
  padding: 0 6px;
}

/* The detail pane: meta header on top, the file list and the diff below.
   It is a size container so the inner split can stack when the pane is too
   narrow for two columns — the host's panel width is not ours to assume.

   The vertical bar is the pane's guarantee against a dead end: everything in
   here is sized to fit, but a window too short for the header plus the review
   floor cannot fit both, and without this the excess was simply clipped — no
   scrollbar, no way to reach the rest. It only appears when the layout really
   does not fit. */
[data-testid="pr-review"] [data-rm="detail-pane"] {
  container-type: inline-size;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  overflow-y: auto;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 6px;
  padding: 14px 16px;
}

[data-testid="pr-review"] [data-rm="detail-empty"] {
  margin: auto;
  text-align: center;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

/* General comments: the PR-level conversation, under the meta header and
   above the files. Bounded and scrolling so a long thread cannot push the
   diff out of the pane; the cards themselves are the detail chunk's. The
   ceiling is a custom property so the reader's drag can raise it; the shipped
   share stays the default for a reader who never dragged. */
[data-testid="pr-review"] [data-rm="general-comments"] {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: var(--rm-overall-h, 32%);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 8px 0;
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
}

/* A dragged height is a size, not a ceiling: the divider has to follow the
   pointer in both directions, and a max-height alone would only ever move when
   the thread outgrew it. Empty space under a short thread is the reader's own
   choice, and the band returns to its content the moment they reset. */
[data-testid="pr-review"] [data-rm="general-comments"][data-pinned="true"] {
  height: var(--rm-overall-h);
}

/* The horizontal divider under the general comments: the same hairline
   grammar as the vertical one, on the other axis. It only renders while the
   area exists, so the fold and the empty pane never carry a dead handle. */
[data-testid="pr-review"] [data-rm="overall-resizer"] {
  position: relative;
  flex: none;
  height: 10px;
  cursor: row-resize;
}

[data-testid="pr-review"] [data-rm="overall-resizer"]::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1px;
  transform: translateY(-0.5px);
  background: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  opacity: 0.6;
}

[data-testid="pr-review"] [data-rm="overall-resizer"]:hover::before,
[data-testid="pr-review"] [data-rm="overall-resizer"]:focus-visible::before,
body.dsh-resize-dragging.dsh-resize-y [data-testid="pr-review"] [data-rm="overall-resizer"]::before {
  background: var(--rm-accent);
  opacity: 1;
}

[data-testid="pr-review"] [data-rm="overall-resizer"]:focus-visible {
  outline: none;
}

[data-testid="pr-review"] [data-rm="general-title"] {
  margin: 0;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #6b655c);
}

/* A comments read that failed is a note, not a broken diff. */
[data-testid="pr-review"] [data-rm="comments-error"] {
  flex: none;
  margin: 4px 0 0;
  font-size: var(--rm-code);
  color: var(--rm-warn);
}

/* The inner split: the file list beside the diff, each scrolling alone. It
   keeps a floor so a short window cannot shrink the review surface to nothing
   while the header above it still has text: the header scrolls instead, and
   the reader always has a pane to read a review in.

   The oversized shrink factor is the priority the pane needs and flex has no
   keyword for: the review surface gives way first (the panes inside it scroll,
   so a shorter split loses nothing), and the header above only starts to give
   way once this one is at its floor. Equal factors would squeeze both, which
   is how a clamped description ended up scrolling inside a header that had no
   reason to shrink. */
[data-testid="pr-review"] [data-rm="review-split"] {
  flex: 1 1000 auto;
  min-height: 200px;
  display: flex;
  gap: 16px;
  padding-top: 10px;
}

[data-testid="pr-review"] [data-rm="files-pane"] {
  /* Shrinks before the diff does: a clipped path is readable, a zero-width
     diff column wraps every character onto its own line. */
  flex: 0 1 250px;
  box-sizing: border-box;
  min-width: 150px;
  display: flex;
  flex-direction: column;
  min-height: 0;
  padding-right: 12px;
  border-right: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
}

/* Too narrow for two columns: the file list becomes a band above the diff. */
@container (max-width: 560px) {
  [data-testid="pr-review"] [data-rm="review-split"] {
    flex-direction: column;
    gap: 10px;
  }
  [data-testid="pr-review"] [data-rm="files-pane"] {
    flex: none;
    width: auto;
    min-width: 0;
    max-height: 160px;
    padding-right: 0;
    padding-bottom: 8px;
    border-right: none;
    border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
  }
}

[data-testid="pr-review"] [data-rm="files-summary"] {
  flex: none;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 2px 8px;
  padding: 0 2px 8px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="quote"] {
  flex: none;
  margin-left: auto;
  padding: 1px 8px;
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="files-truncated"] {
  color: var(--rm-warn);
}

[data-testid="pr-review"] [data-rm="files-empty"] {
  margin: 16px 2px;
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="files"] {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  outline: none;
}

[data-testid="pr-review"] [data-rm="file-row"] {
  display: grid;
  grid-template-columns: 1.4em minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 6px;
  padding: 5px 8px;
  border-radius: 6px;
  cursor: pointer;
}

[data-testid="pr-review"] [data-rm="file-row"]:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.02));
}

[data-testid="pr-review"] [data-rm="file-row"][data-selected="true"] {
  background: color-mix(in srgb, var(--rm-accent) 10%, transparent);
  box-shadow: inset 2px 0 0 var(--rm-accent);
}

[data-testid="pr-review"] [data-rm="file-mark"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  text-align: center;
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="file-mark"][data-status="added"] {
  color: var(--rm-add);
}

[data-testid="pr-review"] [data-rm="file-mark"][data-status="removed"] {
  color: var(--rm-del);
}

[data-testid="pr-review"] [data-rm="file-mark"][data-status="renamed"] {
  color: var(--rm-warn);
}

[data-testid="pr-review"] [data-rm="file-path"] {
  display: flex;
  min-width: 0;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
}

/* The directory yields its tail to the ellipsis; the file name is what a
   reviewer scans for, so it never truncates while the directory still can. */
[data-testid="pr-review"] [data-rm="file-dir"] {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-rm="file-name"] {
  flex: none;
  white-space: nowrap;
  font-weight: 500;
}

[data-testid="pr-review"] [data-rm="file-churn"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary, #6b655c);
  white-space: nowrap;
}

/* The diff pane. */
[data-testid="pr-review"] [data-rm="diff-pane"] {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

[data-testid="pr-review"] [data-rm="diff-empty"],
[data-testid="pr-review"] [data-rm="diff-nochange"],
[data-testid="pr-review"] [data-rm="diff-binary"] {
  margin: 24px 0;
  text-align: center;
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="diff-truncated"] {
  flex: none;
  margin: 0 0 6px;
  font-size: var(--rm-code);
  color: var(--rm-warn);
}

/* The states that are not a list: idle, loading, error, empty. */
[data-testid="pr-review"] [data-rm="empty"] {
  margin: auto;
  max-width: 34em;
  padding: 24px;
  text-align: center;
}

[data-testid="pr-review"] [data-rm="empty-title"] {
  margin: 0 0 6px;
  font-size: var(--dsh-content-font-size, 14px);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="empty-hint"] {
  margin: 0;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-rm="loading"],
[data-testid="pr-review"] [data-rm="error"],
[data-testid="pr-review"] [data-rm="list-empty"] {
  margin: 16px 2px;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="error"] {
  color: var(--dsw-alias-state-error-primary, #cf222e);
}

[data-testid="pr-review"] [data-rm="list-empty"] {
  margin: 0;
  padding: 20px 14px;
  text-align: center;
}`;

/**
 * Install the view stylesheet if this document does not have it yet.
 *
 * Idempotent per document, like the startup sheet's installer: a remount
 * meets the element the first mount appended and returns.
 * @param doc - document to install into; defaults to the global one.
 * @returns the style element, or undefined outside a browser.
 */
export function ensureViewStyles(
  doc: Document | undefined = typeof document === "undefined" ? undefined : document,
): HTMLStyleElement | undefined {
  if (doc === undefined) return undefined;
  const existing = doc.querySelector<HTMLStyleElement>(`style[${VIEW_STYLE_ATTRIBUTE}]`);
  if (existing !== null) return existing;
  const style = doc.createElement("style");
  style.setAttribute(VIEW_STYLE_ATTRIBUTE, "");
  style.textContent = STYLESHEET;
  doc.head.append(style);
  return style;
}
