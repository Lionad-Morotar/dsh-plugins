/**
 * The stylesheet for a stored-image reference in sent user text.
 *
 * The host's own file chip belongs to the reference plugin and cannot be
 * borrowed: its classes are per-build hashes. This copies the chip's metrics
 * from the public design tokens instead, so the label sits on the text baseline
 * and truncates the same way the host's references do in both color schemes.
 */

/** Stable id so a second mount does not add a second copy. */
const STYLE_ID = "dsh-better-image-attachment";

/** The chip class, exported so the component and tests share one spelling. */
export const IMAGE_ATTACHMENT_CLASS = "dshBetter_imageRef";

const CSS = `
.${IMAGE_ATTACHMENT_CLASS} {
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
  max-width: 240px;
  color: var(--dsw-alias-state-business-primary);
  white-space: nowrap;
  vertical-align: baseline;
}
.${IMAGE_ATTACHMENT_CLASS} > .dshBetter_imageRefMarker {
  flex: none;
  font-weight: 500;
}
.${IMAGE_ATTACHMENT_CLASS} > .dshBetter_imageRefLabel {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
`;

/**
 * Install the sheet once per document.
 * @param doc - product document.
 * @returns disposer that removes it when this installation owned it.
 */
export function insertImageAttachmentStyles(doc: Document | undefined): () => void {
  if (doc === undefined) return () => undefined;
  if (doc.getElementById(STYLE_ID) !== null) return () => undefined;
  const style = doc.createElement("style");
  style.id = STYLE_ID;
  style.textContent = CSS;
  doc.head.append(style);
  return () => style.remove();
}
