/**
 * The session header's repository prefix, as one stylesheet.
 *
 * The label is drawn by `::before` on the shell's own breadcrumb row rather than
 * by a node this package inserts, and that is the whole reason this surface is
 * CSS at all. The breadcrumb's current crumb is rendered from a plain string
 * child, and React rewrites a host text child by assigning `textContent` — any
 * element inserted beside that string is thrown away on the next render, so an
 * inserted node would blink out on every rename and every session switch. A
 * pseudo-element belongs to the stylesheet instead: it survives every render,
 * and it disappears with the attribute the watcher removes.
 *
 * The same attribute also carries the value, so the label text never passes
 * through the DOM as a node: `content: attr(...)` reads it from the element.
 *
 * Colors are host theme tokens only, so the prefix follows the light and dark
 * themes and a skin's palette without a second sheet. The fallbacks are neutral
 * greys: a token that disappears must degrade to something legible, never to a
 * wrong accent.
 */

/** Tag id, so a hot reload inserts the sheet once. */
export const SESSION_REPO_STYLE_ID = "dsh-better-session-repo";

/** Marks the breadcrumb row and carries the label the stylesheet prints. */
export const REPO_LABEL_ATTRIBUTE = "data-better-repo";

/** Marks the current crumb: the element whose click opens the rename dialog. */
export const RENAME_TARGET_ATTRIBUTE = "data-better-rename";

/**
 * The sheet, scoped entirely to the two attributes this package writes.
 *
 * Nothing here names a host class: the watcher marks the elements it recognizes,
 * so a host that renames its own classes keeps working as long as the watcher can
 * still find the row.
 */
export const SESSION_REPO_SHEET = `
[${REPO_LABEL_ATTRIBUTE}]::before {
  content: attr(${REPO_LABEL_ATTRIBUTE}) " /";
  display: block;
  /* The box is exactly as wide as the word, up to the ceiling the shell gives its
     own crumbs (220px), and never shrinks: a long session title may ellipsise
     before the repository does. There is deliberately no floor here — a minimum
     width is a minimum *box*, so the one-character label (\`~\`) would print its
     word and then leave the rest of the box as a gap before the title. */
  flex: 0 0 auto;
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  /* The shell's own crumb separators are caption-coloured at the same size; the
     word itself sits with the ancestors, which are tertiary. */
  color: var(--dsw-alias-label-tertiary, rgba(0, 0, 0, 0.5));
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  user-select: none;
}
[${RENAME_TARGET_ATTRIBUTE}] {
  cursor: pointer;
  /* The header is the window's drag region on desktop. A crumb left inside it
     never receives a click at all: the window manager takes the press. Told
     apart by that attribute, the crumb becomes a normal web target again, and
     the empty space around it still drags the window. */
  -webkit-app-region: no-drag;
}
@media (hover: hover) {
  [${RENAME_TARGET_ATTRIBUTE}]:hover {
    /* The same fill the shell gives its own clickable crumbs, so the affordance
       reads as native rather than as a second design. */
    background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
  }
}
`;

/**
 * Insert the sheet once per document.
 *
 * Idempotent by id rather than by module state: a profile reload re-applies the
 * plugin while the document survives, and a second copy would be dead weight.
 * @param doc - document to style; undefined when the half mounts without one.
 * @returns the symmetric teardown, a no-op when nothing was inserted.
 */
export function installSessionRepoStyles(doc: Document | undefined): () => void {
  if (doc === undefined) return () => undefined;
  if (doc.getElementById(SESSION_REPO_STYLE_ID) !== null) return () => undefined;
  const style = doc.createElement("style");
  style.id = SESSION_REPO_STYLE_ID;
  style.textContent = SESSION_REPO_SHEET;
  doc.head.append(style);
  return () => {
    style.remove();
  };
}
