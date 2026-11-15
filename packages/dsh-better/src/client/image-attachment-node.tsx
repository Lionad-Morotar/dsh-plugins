/**
 * The sent-bubble face of a stored-image reference.
 *
 * The draft chip is short and the wire text is `@<path>`; without this node the
 * host's file rule would label the stored object by its 64-character digest. The
 * user-text rule claims the path first and this renders the same short label the
 * composer showed. It is deliberately static: a stored object has no image
 * suffix, so there is no preview a click could open.
 */
import type { ReactNode } from "react";

import { IMAGE_ATTACHMENT_CLASS } from "./image-attachment-styles.ts";

/** The node data the rule supplies. */
export interface ImageAttachmentTextData {
  readonly path: string;
  readonly label: string;
}

/** Only the props this node reads; the slot hands many more. */
export interface ImageAttachmentTextProps {
  readonly node: { readonly data: ImageAttachmentTextData };
  readonly raw: string;
}

/**
 * Render one stored-image reference.
 * @param props - the document node and its original spelling.
 * @returns the short label, with the full `@path` on hover.
 */
export function ImageAttachmentText(props: ImageAttachmentTextProps): ReactNode {
  return (
    <span className={IMAGE_ATTACHMENT_CLASS} title={props.raw}>
      <span className="dshBetter_imageRefMarker" aria-hidden>@</span>
      <span className="dshBetter_imageRefLabel">{props.node.data.label}</span>
    </span>
  );
}
