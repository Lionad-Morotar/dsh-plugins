import type { AddressActionLabelKey } from "./copy.ts";
import type { TargetKind } from "./kind.ts";

export type AddressActionId = "open-directory" | "reveal-parent" | "copy-path";

function isSeparator(char: string): boolean {
  return char === "/" || char === "\\";
}

/**
 * Drop the separators a writer left at the end, keeping a drive root intact.
 *
 * `/a/b/` and `/a/b` name the same directory, while `C:\` is a root rather
 * than the relative drive `C:`, so its separator belongs to the name.
 */
function withoutTrailingSeparators(address: string): string {
  let end = address.length;
  while (end > 1 && isSeparator(address[end - 1] ?? "")) end -= 1;
  const trimmed = address.slice(0, end);
  const keptSeparator = address[end] ?? "";
  return /^[A-Za-z]:$/u.test(trimmed) && keptSeparator !== "" ? `${trimmed}${keptSeparator}` : trimmed;
}

/**
 * The directory an address names.
 *
 * This module is bundled into browser chunks, where `node:path` does not exist,
 * so the parent is derived from the string itself. Both separators count,
 * because an address may have been written on either platform. A root is its
 * own parent, which is what `dirname` answers for a POSIX root and a drive root.
 */
export function parentOf(address: string): string {
  const path = withoutTrailingSeparators(address);
  const cut = Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\"));
  // A bare name names no directory, so there is no parent to point at.
  if (cut < 0) return ".";
  const head = path.slice(0, cut);
  // A leading separator is the POSIX root and a drive prefix the Windows one.
  // Keeping their separator is what makes the answer a root instead of a name.
  if (head === "" || /^[A-Za-z]:$/u.test(head)) return path.slice(0, cut + 1);
  return head;
}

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
      // A dangling link's canonical address is the link itself: the fs face
      // cannot read the link text. Both moves therefore name the link, not a
      // target the reader would not find in a terminal.
      return [
        { id: "reveal-parent", labelKey: "fsAddress.action.revealParent", path: parentOf(address) },
        { id: "copy-path", labelKey: "fsAddress.action.copyLinkPath", path: address },
      ];
    case "other":
      return [{ id: "copy-path", labelKey: "fsAddress.action.copyPath", path: address }];
  }
}
