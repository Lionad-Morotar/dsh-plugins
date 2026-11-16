/**
 * Sidebar collapse persistence, shared by the workbench views that read one
 * list beside one detail pane (files, Git, review, PR).
 *
 * The remembered state is per workspace, not per session and not global: a
 * reader who parks a wide diff open in one repository does not want the file
 * tree to arrive folded away in another. The workspace key is the repository
 * top level the view already knows (each view resolves it through its own
 * data), and a view whose workspace sits outside any repository shares one
 * empty-key bucket — the honest identity there, since no two such workspaces
 * can be told apart client-side.
 *
 * One localStorage entry per (view, workspace): the key carries both, the
 * value is only ever `"1"` (collapsed), and expanding deletes the entry. That
 * keeps a write from having to read-modify-write a shared JSON record two
 * panels could race on, and it follows the bookmarks fallback's per-key
 * precedent rather than the pane-width single-value one, because unlike a
 * width this preference is not one number per view.
 *
 * DOM-free by design: the views inject their storage, tests inject a fake, and
 * nothing here touches `window`.
 */

/** The localStorage subset this module needs; injectable for tests and SSR. */
export interface SidebarCollapseStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

/** The one value a collapsed entry ever holds. */
const COLLAPSED = "1";

/**
 * The storage key one view's sidebar state lives under.
 *
 * @param viewId - the workbench view id (`fs-explorer`, `git-explorer`, …).
 * @param workspaceKey - the workspace identity; the repository top level, or
 * `""` for a workspace no repository answers for.
 * @returns the localStorage key.
 */
export function sidebarCollapseKey(viewId: string, workspaceKey: string): string {
  return `dsh-${viewId}.sidebar-collapsed.${workspaceKey}`;
}

/**
 * Read one workspace's remembered sidebar state.
 *
 * Only an explicit `"1"` reads as collapsed: an absent key, a value written
 * under different rules, or a store that refuses to answer all mean "expanded",
 * because the sidebar is the view's default shape and a corrupt entry must not
 * take it away.
 * @param storage - the store to read, or null/undefined when unavailable.
 * @param viewId - the workbench view id.
 * @param workspaceKey - the repository top level, or `""` outside a repository.
 * @returns true when this workspace left the sidebar collapsed.
 */
export function readSidebarCollapsed(
  storage: SidebarCollapseStorage | null | undefined,
  viewId: string,
  workspaceKey: string,
): boolean {
  if (storage === null || storage === undefined) return false;
  try {
    return storage.getItem(sidebarCollapseKey(viewId, workspaceKey)) === COLLAPSED;
  } catch {
    return false;
  }
}

/**
 * Remember or forget one workspace's sidebar state.
 *
 * A refusing store (private mode, exhausted quota) leaves the choice
 * session-only rather than throwing out of a click handler.
 * @param storage - the store to write, or null/undefined when unavailable.
 * @param viewId - the workbench view id.
 * @param workspaceKey - the repository top level, or `""` outside a repository.
 * @param collapsed - whether the sidebar is collapsed.
 */
export function writeSidebarCollapsed(
  storage: SidebarCollapseStorage | null | undefined,
  viewId: string,
  workspaceKey: string,
  collapsed: boolean,
): void {
  if (storage === null || storage === undefined) return;
  const key = sidebarCollapseKey(viewId, workspaceKey);
  try {
    if (collapsed) storage.setItem(key, COLLAPSED);
    else storage.removeItem(key);
  } catch {
    // A refusing store keeps the preference in component state only.
  }
}
