import { dirname } from "node:path";

import type { AddressActionLabelKey } from "./copy.ts";
import type { TargetKind } from "./kind.ts";

export type AddressActionId = "open-directory" | "reveal-parent" | "copy-path";

/**
 * A renderer-agnostic instruction. Each action carries the path it operates on
 * so a renderer never re-derives a parent directory from the entry path.
 */
export interface AddressAction {
  readonly id: AddressActionId;
  readonly labelKey: AddressActionLabelKey;
  readonly path: string;
}

/**
 * A readable file needs no recovery actions because the caller just opens it;
 * every other kind leaves the reader at least the target path. `other` gets no
 * folder action because neither a folder nor a parent explains a FIFO.
 */
export function addressActions(kind: TargetKind, address: string): readonly AddressAction[] {
  switch (kind) {
    case "file":
      return [];
    case "directory":
      return [
        { id: "open-directory", labelKey: "fsAddress.action.openDirectory", path: address },
        { id: "copy-path", labelKey: "fsAddress.action.copyPath", path: address },
      ];
    case "missing":
      return [
        { id: "reveal-parent", labelKey: "fsAddress.action.revealParent", path: dirname(address) },
        { id: "copy-path", labelKey: "fsAddress.action.copyPath", path: address },
      ];
    case "other":
      return [{ id: "copy-path", labelKey: "fsAddress.action.copyPath", path: address }];
  }
}
