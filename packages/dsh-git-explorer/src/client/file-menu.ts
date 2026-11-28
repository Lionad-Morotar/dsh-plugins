/**
 * What a Git file row's context menu offers, decided without React or the DOM.
 *
 * Two surfaces render file rows and they answer different questions. A workspace
 * change row names a file that exists on disk, so it can open in the file panel;
 * a comparison row names a file at one end of a range, so opening it would point
 * the file panel at a path whose content is not the version on screen. Both can
 * hand their path to the composer, which is the one action the two share.
 *
 * The path is also the only string either surface may copy. A directory has no
 * file behind it and its reference spelling belongs to the file rows, so the
 * directory keeps the one row that is true of it.
 */
import type { MenuEntry } from "./commit-menu.ts";
import type { Translate } from "./copy.ts";

/** Action ids the view dispatches on. Literal and stable: a rename is a no-op. */
export const FILE_MENU_ACTION = {
  open: "file.open",
  copyPath: "file.copy.path",
  reference: "file.reference",
} as const;

/** Which surface the row belongs to. */
export type FileMenuSurface = "workspace" | "compare";

/** Where a file menu opens, in viewport coordinates. */
export interface FileMenuAnchor {
  readonly x: number;
  readonly y: number;
}

/** The row a file menu was opened on. */
export interface FileMenuTarget {
  /** Workspace-relative path, as the row paints and the host reads it. */
  readonly path: string;
  readonly isDirectory: boolean;
  readonly surface: FileMenuSurface;
}

/** What the caller knows about the composer when the menu is built. */
export interface FileMenuOptions {
  /**
   * Whether a composer is present and can take a plain-text write.
   *
   * Read at build time rather than click time so a host without one gets a
   * disabled row and its reason, not a row that closes the menu and does
   * nothing. The write re-checks the facade because it can disappear between
   * the render and the click.
   */
  readonly hasComposer?: boolean;
}

/** The sections of the file menu, in display order. */
export type FileMenuGroup = "open" | "read";

/**
 * Build the rows for one right-click on a file row.
 * @param target - the row the gesture named; an unnamed row produces no menu.
 * @param t - translator bound to this package's namespace.
 * @param options - whether a composer can take a reference.
 * @returns the rows to render, in display order.
 */
export function buildFileMenu(
  target: FileMenuTarget | undefined,
  t: Translate,
  options: FileMenuOptions = {},
): readonly MenuEntry<FileMenuGroup>[] {
  if (target === undefined || target.path === "") return [];
  const entries: MenuEntry<FileMenuGroup>[] = [];
  // Only a workspace file has a working-tree version to open. The comparison
  // row's version lives at one end of a range, so the row would lie about what
  // the file panel is about to show.
  if (target.surface === "workspace" && !target.isDirectory) {
    entries.push({ id: FILE_MENU_ACTION.open, label: t("file.menu.open"), group: "open" });
  }
  entries.push({ id: FILE_MENU_ACTION.copyPath, label: t("file.menu.copyPath"), group: "read" });
  // A directory keeps only the copy row: it has no `@path` reference of its own
  // and a disabled fourth row would describe an action this row never offers.
  if (target.isDirectory) return entries;
  entries.push({
    id: FILE_MENU_ACTION.reference,
    label: t("file.menu.reference"),
    group: "read",
    ...(options.hasComposer === true ? {} : { disabled: true, reason: t("file.menu.reference.noComposer") }),
  });
  return entries;
}

/**
 * The text the copy row writes.
 * @param target - the row the menu opened on.
 * @returns the workspace-relative path, exactly as the host spells it.
 */
export function fileMenuCopyText(target: FileMenuTarget): string {
  return target.path;
}

/**
 * The plain text the reference row writes.
 *
 * The host already owns the `@<path>` file-reference prompt, so reusing that
 * spelling means the model reads the path the way it reads any other mention
 * without this package registering a source of its own.
 * @param target - the row the menu opened on.
 * @returns the draft text, never a structured reference payload.
 */
export function fileMenuReferenceText(target: FileMenuTarget): string {
  return `@${target.path}`;
}

/** The keydown facts the gesture decision reads; a structural subset of React's. */
export interface FileMenuKeyEvent {
  readonly key: string;
  readonly shiftKey: boolean;
  readonly altKey: boolean;
  readonly ctrlKey: boolean;
  readonly metaKey: boolean;
  readonly defaultPrevented?: boolean;
  readonly nativeEvent?: { readonly isComposing?: boolean };
}

/**
 * Whether a keydown is the platform's "open the context menu" gesture.
 *
 * Shift+F10 and the ContextMenu key are the two equivalents. Any other modifier
 * rides a host shortcut, and an event another handler already claimed stays
 * claimed; an IME composition owns the key until it commits.
 * @param event - the keydown seen by a row.
 * @returns whether this gesture belongs to the row's menu.
 */
export function fileMenuKey(event: FileMenuKeyEvent): boolean {
  if (event.defaultPrevented === true) return false;
  if (event.nativeEvent?.isComposing === true) return false;
  if (event.altKey || event.ctrlKey || event.metaKey) return false;
  if (event.key === "ContextMenu") return !event.shiftKey;
  return event.key === "F10" && event.shiftKey;
}
