/**
 * What a result row's context menu offers, decided without React or the DOM.
 *
 * Only files and directories carry a menu. A workspace, scope or session row
 * already has one obvious Enter destination, so a menu there would only repeat
 * it; the row's own action stays the single promise.
 */

import type { Copy } from "./copy.ts";
import { isAbsolutePath } from "./paths.ts";
import type { PanelRow } from "./rows.ts";

/** One item of the row menu; the view dispatches on the id. */
export type RowMenuItemId = "insert-path" | "reveal" | "sidebar" | "copy-path" | "enter-directory";

export interface RowMenuItem {
  readonly id: RowMenuItemId;
  readonly label: string;
}

/**
 * Build the menu rows for one result row.
 *
 * @param row - the row the gesture named.
 * @param copy - active locale.
 * @returns the items in display order, or an empty list when the row has no menu.
 */
export function rowMenuItems(row: PanelRow, copy: Copy): readonly RowMenuItem[] {
  if (row.action.kind !== "insert-path") return [];
  const copyPath: RowMenuItem = { id: "copy-path", label: copy.rowMenu.copyPath };
  if (row.kind === "directory") {
    return [{ id: "enter-directory", label: copy.rowMenu.enterDirectory }, copyPath];
  }
  if (row.kind !== "file") return [];
  return [
    { id: "insert-path", label: copy.rowMenu.insertPath },
    { id: "reveal", label: copy.rowMenu.reveal },
    { id: "sidebar", label: copy.rowMenu.sidebar },
    copyPath,
  ];
}

/**
 * The text the copy row writes.
 *
 * An absolute `detail` wins because it is the host's own spelling of the
 * target; the action payload is the same fact computed locally and answers
 * every row whose detail is a description rather than a path.
 *
 * @param row - the row the menu named.
 * @returns the absolute path, or undefined when the row names no path.
 */
export function rowMenuCopyText(row: PanelRow | undefined): string | undefined {
  if (row === undefined || row.action.kind !== "insert-path") return undefined;
  const detail = row.detail;
  if (detail !== undefined && isAbsolutePath(detail)) return detail;
  return row.action.absolutePath;
}
