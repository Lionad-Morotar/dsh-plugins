/**
 * The comparison surface's stylesheet, installed when the chunk is first used.
 *
 * Compare mode is the Git panel's second mode, not a second panel: the sheet
 * therefore declares no palette and no type scale of its own. Every colour is a
 * `--gx-*` variable the panel already publishes on `.gx-root`, and every size is
 * a ratio of `--gx-fs` / `--gx-fs-code`, so the surface follows the host's
 * font-size preference and its light/dark palettes with the rest of the panel.
 *
 * The rules live in the chunk rather than in `styles.ts` because a reader who
 * never opens compare mode should not download them; the one exception is the
 * narrow-window stacking, which stays beside the panel's own 720px block so the
 * two modes cannot drift onto different breakpoints.
 *
 * Structural classes (`.gx-pane`, `.gx-pane-head`, `.gx-detail`, `.gx-file`,
 * `.gx-badge`, `.gx-btn`, `.gx-empty`, `.gx-scroll`, `.gx-pane-handle`) are the
 * panel's and are reused as-is: the point of this sheet is the handful of
 * comparison-specific boxes, not a parallel vocabulary.
 *
 * A string literal rather than a `.css` file because the chunk has no build-time
 * CSS step; the bundler ships the literal verbatim.
 */

const STYLE_ATTRIBUTE = "data-dsh-compare";

const STYLESHEET = `[data-testid="git-compare"] {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  align-self: stretch;
  height: 100%;
  min-height: 0;
  box-sizing: border-box;
  overflow: hidden;
  color: var(--gx-text);
  font-family: var(--gx-font);
  font-size: calc(var(--gx-fs) * 0.8571);
  line-height: 1.45;
}

/* The range bar: the panel header's metrics (same min-height, padding, gap and
   hairline) so the two strips read as one column of chrome. */
[data-testid="git-compare"] .gx-compare-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: none;
  min-height: calc(var(--gx-fs) * 2.7143);
  padding: 6px 12px;
  box-sizing: border-box;
  border-bottom: 1px solid var(--gx-border-soft);
  font-size: calc(var(--gx-fs) * 0.7857);
}

[data-testid="git-compare"] .gx-compare-field {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: 0 1 auto;
  min-width: 0;
}

[data-testid="git-compare"] .gx-compare-label {
  flex: none;
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.7857);
  white-space: nowrap;
}

/* The picker borrows the history filter's chrome: a tinted field with no
   resting border, which turns transparent and grows the focus ring on focus. */
[data-testid="git-compare"] .gx-compare-select {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 16em;
  height: calc(var(--gx-fs) * 1.4286);
  padding: 0 6px;
  box-sizing: border-box;
  border: 1px solid transparent;
  border-radius: 5px;
  background: color-mix(in srgb, currentColor 7%, transparent);
  color: var(--gx-text);
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs) * 0.7857);
  outline: none;
}
[data-testid="git-compare"] .gx-compare-select:hover {
  background: color-mix(in srgb, currentColor 11%, transparent);
}
[data-testid="git-compare"] .gx-compare-select:focus {
  border-color: var(--gx-accent);
  background: transparent;
}
[data-testid="git-compare"] .gx-compare-select:disabled { opacity: .55; }

/* The swap is one glyph: the two pickers beside it already say what it swaps. */
[data-testid="git-compare"] .gx-compare-swap {
  flex: none;
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs) * 0.9286);
  line-height: 1;
}

[data-testid="git-compare"] .gx-compare-spacer { flex: 1 1 auto; min-width: 0; }

/* The readouts are the panel's header-meta row: caption text, tabular numbers,
   and the two state colours the rest of the panel uses for line counts. */
[data-testid="git-compare"] .gx-compare-reading {
  flex: none;
  min-width: 0;
  overflow: hidden;
}
[data-testid="git-compare"] .gx-compare-reading > span {
  flex: none;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
[data-testid="git-compare"] .gx-compare-dot { color: var(--gx-caption); }
[data-testid="git-compare"] .gx-compare-truncated {
  color: var(--gx-modified);
  font-size: calc(var(--gx-fs) * 0.7143);
}

/* The two panes: the history body's grid, including the handle's own track, so
   the divider sits in the same 10px gutter the panel uses. */
[data-testid="git-compare"] .gx-compare-body {
  display: grid;
  grid-template-columns: var(--gx-left-col, minmax(240px, 31%)) 10px minmax(0, 1fr);
  column-gap: 0;
  row-gap: 10px;
  flex: 1;
  min-height: 0;
  padding: 10px 12px 0;
  box-sizing: border-box;
}
[data-testid="git-compare"] .gx-compare-body[data-sidebar="collapsed"] {
  grid-template-columns: auto minmax(0, 1fr);
}

/* The list pane's tabs sit in the pane head, where the history header puts its
   title and counters: one row of chrome, then the rows. */
[data-testid="git-compare"] .gx-compare-tabs {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex: none;
}
[data-testid="git-compare"] .gx-compare-tab {
  height: calc(var(--gx-fs) * 1.4286);
  padding: 0 7px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: transparent;
  color: var(--gx-text-3);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.7857);
  font-weight: 400;
  letter-spacing: 0;
  cursor: pointer;
}
[data-testid="git-compare"] .gx-compare-tab:hover { background: var(--gx-hover); color: var(--gx-text-2); }
/* The selected recipe is the mode switch's, so the two tab rows in this panel
   agree about what "selected" looks like. */
[data-testid="git-compare"] .gx-compare-tab[aria-selected="true"] {
  color: var(--gx-text);
  background: var(--dsw-alias-bg-layer-3, color-mix(in srgb, currentColor 8%, transparent));
  border-color: var(--dsw-alias-border-l3, color-mix(in srgb, currentColor 18%, transparent));
}
[data-testid="git-compare"] .gx-compare-tab:focus-visible {
  outline: 2px solid var(--gx-accent);
  outline-offset: -2px;
}

/* Commit rows: one line each, at the history list's row height. The hash keeps
   the code axis, the subject the body axis, the author and date the caption. */
[data-testid="git-compare"] .gx-compare-commit {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 8px;
  width: 100%;
  height: var(--gx-row-h);
  padding: 0 10px 0 8px;
  box-sizing: border-box;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--gx-text);
  font: inherit;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
}
[data-testid="git-compare"] .gx-compare-commit:hover { background: var(--gx-hover); }
[data-testid="git-compare"] .gx-compare-commit[data-selected="true"] {
  background: var(--gx-active);
  box-shadow: inset 2px 0 0 var(--gx-accent);
}
[data-testid="git-compare"] .gx-compare-commit:focus-visible {
  outline: 2px solid var(--gx-accent);
  outline-offset: -2px;
}
[data-testid="git-compare"] .gx-compare-hash {
  min-width: 7ch;
  color: var(--gx-caption);
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.9545);
}
[data-testid="git-compare"] .gx-compare-subject {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: calc(var(--gx-fs) * 0.8571);
}
[data-testid="git-compare"] .gx-compare-meta {
  flex: none;
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.75);
}

/* File rows reuse the changes pane's row wholesale; only the extra action
   column, the path's truncation order and the struck-through name are the
   comparison's own. */
[data-testid="git-compare"] .gx-file.gx-compare-file {
  grid-template-columns: calc(var(--gx-fs-code) * 1.4545) minmax(0, 1fr) auto auto;
}
/* The list column is far narrower than the changes pane, so the two-part path
   has to give way from the left: the directory is what gets an ellipsis and the
   file name never does. Truncating the tail instead would eat the one half that
   identifies the row. */
[data-testid="git-compare"] .gx-file-name {
  display: flex;
  align-items: baseline;
  min-width: 0;
}
[data-testid="git-compare"] .gx-file-name .gx-file-dir {
  flex: 0 1 auto;
  min-width: 0;
  margin-right: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
[data-testid="git-compare"] .gx-file-name [data-rm="path-name"] { flex: none; }
[data-testid="git-compare"] .gx-compare-file[data-selected="true"] {
  background: var(--gx-active);
  box-shadow: inset 2px 0 0 var(--gx-accent);
}
/* A deleted path is gone: the strike is the one typographic mark the row can
   carry without a second column. */
[data-testid="git-compare"] .gx-compare-file[data-deleted="true"] [data-rm="path-name"] {
  text-decoration: line-through;
  color: var(--gx-caption);
}
[data-testid="git-compare"] .gx-compare-open {
  width: calc(var(--gx-fs) * 1.4286);
  min-width: 0;
  padding: 0;
  font-size: calc(var(--gx-fs) * 0.8571);
  line-height: 1;
}

[data-testid="git-compare"] .gx-compare-rows { display: flex; flex-direction: column; }

/* The detail column: the panel's detail box, sized by the grid instead of the
   vertical split the history mode uses. */
[data-testid="git-compare"] .gx-compare-detail {
  flex: 1 1 auto;
  height: auto;
  min-height: 0;
}
[data-testid="git-compare"] .gx-compare-detail .gx-detail-body { padding: 0; }

/* The head's title is the elastic member: a long path ellipsizes instead of
   pushing the status and the actions off the row. The selector outranks the
   panel's blanket "labels never shrink" rule on specificity. */
[data-testid="git-compare"] .gx-detail-head .gx-compare-title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--gx-text);
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.9545);
  font-weight: 500;
}
[data-testid="git-compare"] .gx-compare-status {
  flex: none;
  color: var(--gx-caption);
  font-weight: 400;
  white-space: nowrap;
}
[data-testid="git-compare"] .gx-compare-total {
  flex: none;
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.9545);
  font-variant-numeric: tabular-nums;
  font-weight: 400;
  white-space: nowrap;
}

/* Commit metadata: caption labels in a fixed column, values beside them. */
[data-testid="git-compare"] .gx-compare-meta-block { padding: 8px 10px 10px; }
[data-testid="git-compare"] .gx-compare-kv {
  display: grid;
  grid-template-columns: calc(var(--gx-fs) * 4.2857) minmax(0, 1fr);
  gap: 8px;
  padding: 1px 0;
  font-size: calc(var(--gx-fs) * 0.7857);
}
[data-testid="git-compare"] .gx-compare-kv-label { color: var(--gx-caption); }
[data-testid="git-compare"] .gx-compare-kv-value {
  color: var(--gx-text-2);
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.9545);
  overflow-wrap: anywhere;
}

/* The commit's changed files, under its metadata and above the picked diff. */
[data-testid="git-compare"] .gx-compare-files {
  margin-top: 8px;
  padding-top: 6px;
  border-top: 1px solid var(--gx-border-soft);
}
[data-testid="git-compare"] .gx-compare-files-title {
  padding: 0 10px 2px;
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.7143);
  letter-spacing: .02em;
}
[data-testid="git-compare"] .gx-compare-files-list {
  display: flex;
  flex-direction: column;
  max-height: min(32vh, 320px);
  overflow: auto;
  overscroll-behavior: contain;
}
[data-testid="git-compare"] .gx-compare-commit-diff {
  margin-top: 8px;
  border-top: 1px solid var(--gx-border-soft);
}

/* Diff rows: two number gutters, a sign, then the text. The metrics are the
   code axis' own em values, so the gutter widens with the font size instead of
   clipping four-digit line numbers. */
[data-testid="git-compare"] .gx-compare-diff {
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.9545);
  overflow-x: hidden;
}
[data-testid="git-compare"] .gx-compare-hunk {
  padding: 2px 10px;
  background: var(--gx-panel-2);
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs-code) * 0.9545);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
[data-testid="git-compare"] .gx-compare-line {
  display: grid;
  grid-template-columns: calc(var(--gx-fs-code) * 3.2) calc(var(--gx-fs-code) * 3.2) calc(var(--gx-fs-code) * 1.2) minmax(0, 1fr);
  align-items: baseline;
  line-height: calc(var(--gx-fs-code) * 1.8182);
  min-height: calc(var(--gx-fs-code) * 1.8182);
  padding: 0 10px 0 2px;
}
[data-testid="git-compare"] .gx-compare-old,
[data-testid="git-compare"] .gx-compare-new {
  padding-right: 6px;
  color: var(--gx-caption);
  font-variant-numeric: tabular-nums;
  text-align: right;
  user-select: none;
}
[data-testid="git-compare"] .gx-compare-sign {
  color: var(--gx-text-2);
  text-align: center;
  user-select: none;
}
[data-testid="git-compare"] .gx-compare-text {
  padding-right: 4px;
  color: var(--gx-text);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
/* The row tints are the two state colours at the same low mix the panel's own
   washes use, so a theme switch moves them with everything else. */
[data-testid="git-compare"] .gx-compare-line[data-kind="add"] {
  background: color-mix(in srgb, var(--gx-added) 14%, transparent);
}
[data-testid="git-compare"] .gx-compare-line[data-kind="add"] .gx-compare-sign { color: var(--gx-added); }
[data-testid="git-compare"] .gx-compare-line[data-kind="del"] {
  background: color-mix(in srgb, var(--gx-deleted) 14%, transparent);
}
[data-testid="git-compare"] .gx-compare-line[data-kind="del"] .gx-compare-sign { color: var(--gx-deleted); }

/* States. The panel's empty box is the shape; these are its compact variants,
   because a notice under a head must not push the diff off the pane. */
[data-testid="git-compare"] .gx-compare-state { flex: 1 1 auto; }
[data-testid="git-compare"] .gx-compare-notice {
  flex: none;
  min-height: 0;
  margin: 8px 10px;
  padding: 6px 10px;
}
[data-testid="git-compare"] .gx-compare-note {
  margin: 8px 10px;
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.7857);
}

/* Narrow windows stack the two columns, on the same 720px breakpoint the panel
   stacks its own two columns at.
   The block lives here rather than beside the panel's media query because the
   rules it overrides are these declarations' neighbours: a bare
   \`.gx-compare-body\` rule in the panel's sheet is outranked by the scoped
   selector above whatever the source order, so the stacking would silently never
   apply. The scoped selector below matches that specificity and wins on order,
   the chunk's sheet being installed last. */
@media (max-width: 720px) {
  [data-testid="git-compare"] .gx-compare-body {
    grid-template-columns: minmax(0, 1fr);
    /* The list keeps a readable band and scrolls inside it; the reading column
       takes the rest, which is what a diff needs at this width. */
    grid-template-rows: minmax(120px, 38%) minmax(0, 1fr);
  }
  [data-testid="git-compare"] .gx-compare-body[data-sidebar="collapsed"] {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
  }
  /* A stacked pair has no vertical boundary to drag. */
  [data-testid="git-compare"] .gx-pane-handle { display: none; }
  /* The bar keeps one line. The two commit counts go first, because the file
     count and the line totals are what the bar is read for. */
  [data-testid="git-compare"] .gx-compare-reading [data-rm="ahead"],
  [data-testid="git-compare"] .gx-compare-reading [data-rm="behind"],
  [data-testid="git-compare"] .gx-compare-reading .gx-compare-dot { display: none; }
  [data-testid="git-compare"] .gx-compare-select { max-width: 9em; }
}

`;

/**
 * Install the stylesheet if this document does not have it yet.
 *
 * The desktop applies a client plugin twice on one host process, so a second
 * call meets the element this one appended and returns.
 * @param doc - document to install into; defaults to the global one.
 * @returns the style element, or undefined outside a browser.
 */
export function ensureStyles(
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
