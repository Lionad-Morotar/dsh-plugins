/**
 * Assembly for the session header's repository prefix.
 *
 * Three host surfaces have to line up for one word to appear in front of the
 * title, and this module is where they meet: the live selection says which
 * session is open, the session list says where that session runs, and the context
 * menu service is the one public seam that can open the shell's own rename
 * dialog. Nothing here is a hard dependency — every read narrows a shape this
 * package does not own and answers "unknown" to anything it cannot read, so a
 * host that moves or renames a store loses the label rather than the header.
 *
 * Why the context menu is the rename seam: the dialog is owned by the workspace
 * plugin and raised by its own `requestSessionRename` callback, which is private
 * to that plugin's React tree. `contextMenus.resolve` is the documented client
 * capability for reading another feature's menu, and `select` runs the very
 * callback the row menu runs — so the dialog this opens is the shipped one, with
 * its own draft seeding, host call and error surface, rather than a second
 * dialog that only looks like it.
 *
 * @module dsh-better/session-repo-wire
 */

import { readCurrentSessionId } from "./focus.ts";
import { repoLabelOf } from "./session-repo.ts";
import { installSessionRepoTitles, type SessionRepoTitleDeps } from "./session-repo-title.ts";

/**
 * The command id the shipped rename row declares.
 *
 * Preferred over the row's own id because a command id is the shell's stable
 * identity for the action, while the row id is namespaced by the contributing
 * plugin and would move with it.
 */
const RENAME_COMMAND_ID = "session.rename";

/** The row id suffix, the fallback when a host publishes the action without a command id. */
const RENAME_ACTION_SUFFIX = "/rename";

/** An observable store read without subscribing. */
interface ObservableWire {
  getSnapshot?(): unknown;
  subscribe?(listener: () => void): () => void;
}

/** One session row, narrowed to the two fields this feature reads. */
interface SessionRowWire {
  readonly cwd?: unknown;
  readonly displayTitle?: unknown;
}

/** The session list snapshot, narrowed. */
interface SessionListWire {
  readonly byId?: Readonly<Record<string, SessionRowWire | null | undefined>> | null;
}

/** One workspace row, narrowed to membership and path. */
interface WorkspaceRowWire {
  readonly path?: unknown;
  readonly sessionIds?: readonly unknown[] | null;
}

/** The workspace list snapshot, narrowed. */
interface WorkspaceListWire {
  readonly items?: readonly WorkspaceRowWire[] | null;
}

/** One resolved menu row, narrowed to the fields that identify the rename action. */
interface MenuActionWire {
  readonly id?: unknown;
  readonly commandId?: unknown;
  readonly disabled?: unknown;
  readonly children?: unknown;
}

/** One embedded menu occurrence, narrowed to what this feature calls. */
interface MenuResolutionWire {
  readonly source?: { getSnapshot?(): unknown } | null;
  readonly ready?: Promise<unknown> | null;
  select?(id: string): void;
  dispose?(): void;
}

/** The context menu capability, narrowed. */
interface ContextMenusWire {
  resolve?(target: {
    readonly kind: "session";
    readonly value: { readonly sessionId: string; readonly displayTitle: string };
  }): MenuResolutionWire | undefined;
}

/** Read one service, tolerating a context without the non-throwing resolver. */
function readHostService(ctx: unknown, name: string): unknown {
  if (ctx === null || typeof ctx !== "object") return undefined;
  const getter = (ctx as { get?: unknown }).get;
  if (typeof getter === "function") {
    const value = (getter as (this: unknown, key: string) => unknown).call(ctx, name);
    return value === null ? undefined : value;
  }
  return (ctx as Record<string, unknown>)[name];
}

/** Read one member of a service object without trusting its shape. */
function memberOf(source: unknown, name: string): unknown {
  if (source === null || typeof source !== "object") return undefined;
  return (source as Record<string, unknown>)[name];
}

/** A store handle, or undefined for anything that does not look like one. */
function observableOf(source: unknown): ObservableWire | undefined {
  if (source === null || typeof source !== "object") return undefined;
  const candidate = source as ObservableWire;
  if (typeof candidate.getSnapshot !== "function" && typeof candidate.subscribe !== "function") {
    return undefined;
  }
  return candidate;
}

/** A string or nothing; the stores carry untrusted JSON. */
const textOf = (value: unknown): string | undefined =>
  typeof value === "string" && value !== "" ? value : undefined;

/** Read a store's current value without subscribing. */
function snapshotOf(source: unknown): unknown {
  const observable = observableOf(source);
  if (observable === undefined || typeof observable.getSnapshot !== "function") return undefined;
  try {
    return observable.getSnapshot();
  } catch {
    return undefined;
  }
}

/** The session controller's list store. */
function sessionsListOf(ctx: unknown): unknown {
  return memberOf(readHostService(ctx, "sessions"), "list");
}

/** The workspace controller's list store. */
function workspacesListOf(ctx: unknown): unknown {
  return memberOf(readHostService(ctx, "workspaces"), "list");
}

/** The host home directory, used only to print the home directory as `~`. */
function homeOf(ctx: unknown): string | undefined {
  return textOf(memberOf(memberOf(readHostService(ctx, "remote"), "$host"), "home"));
}

/** One session's row, or undefined when the host list does not carry it. */
function sessionRowOf(ctx: unknown, sessionId: string): SessionRowWire | undefined {
  const list = snapshotOf(sessionsListOf(ctx)) as SessionListWire | null | undefined;
  const row = list?.byId?.[sessionId];
  return row === undefined || row === null ? undefined : row;
}

/**
 * Open the shell's rename dialog for one session.
 *
 * The dialog is asked for through the shipped menu row rather than by drawing one
 * here: `select` runs the row's own callback, which is the same entry the "…" menu
 * and the sidebar's double-click reach. A host that has no context menu service,
 * no session-target contributions, or a refused rename permission answers false,
 * and the click stays a no-op instead of failing open into a second dialog.
 * @param ctx - the client context.
 * @param sessionId - session to rename.
 * @param displayTitle - the row's raw title, which seeds the dialog's draft.
 * @returns whether a dialog was requested.
 */
export async function requestSessionRenameViaMenu(
  ctx: unknown,
  sessionId: string,
  displayTitle: string,
): Promise<boolean> {
  const menus = readHostService(ctx, "contextMenus") as ContextMenusWire | undefined;
  if (menus === undefined || typeof menus.resolve !== "function") return false;
  let resolution: MenuResolutionWire | undefined;
  try {
    resolution = menus.resolve({ kind: "session", value: { sessionId, displayTitle } });
  } catch {
    return false;
  }
  if (resolution === undefined) return false;
  try {
    if (resolution.ready !== undefined && resolution.ready !== null) await resolution.ready;
    const rows = (resolution.source?.getSnapshot?.() ?? []) as readonly MenuActionWire[];
    const usable = (candidate: MenuActionWire): boolean => candidate.disabled !== true
      && candidate.children === undefined;
    const row = rows.find(candidate => candidate.commandId === RENAME_COMMAND_ID && usable(candidate))
      ?? rows.find(candidate => typeof candidate.id === "string"
        && candidate.id.endsWith(RENAME_ACTION_SUFFIX)
        && usable(candidate));
    const id = typeof row?.id === "string" ? row.id : undefined;
    if (id === undefined || typeof resolution.select !== "function") return false;
    resolution.select(id);
    return true;
  } catch {
    return false;
  } finally {
    try {
      // `select` already disposes the occurrence; this covers the paths that
      // returned before it, and a second dispose is a documented no-op.
      resolution.dispose?.();
    } catch {
      // A disposed occurrence refuses a second dispose; nothing to report.
    }
  }
}

/**
 * Build the watcher's facts from the live client context.
 *
 * Every field is resolved on demand rather than captured, because both the
 * selection and the session list move while the header stays mounted.
 * @param ctx - the client context.
 * @returns the deps the watcher calls.
 */
export function sessionRepoDepsOf(ctx: unknown): SessionRepoTitleDeps {
  return {
    sessionId: () => readCurrentSessionId(ctx),
    repoOf: (sessionId) => {
      const row = sessionRowOf(ctx, sessionId);
      const list = snapshotOf(workspacesListOf(ctx)) as WorkspaceListWire | null | undefined;
      // A Workspace answers only for the session it lists; another card on screen
      // is not evidence about where this session runs.
      const workspace = list?.items?.find((item) => Array.isArray(item.sessionIds)
        && item.sessionIds.includes(sessionId));
      return repoLabelOf({
        cwd: textOf(row?.cwd),
        workspacePath: textOf(workspace?.path),
        home: homeOf(ctx),
      });
    },
    titleOf: (sessionId) => textOf(sessionRowOf(ctx, sessionId)?.displayTitle),
    requestRename: (sessionId, displayTitle) => requestSessionRenameViaMenu(ctx, sessionId, displayTitle),
    observe: (listener) => {
      const detachers: (() => void)[] = [];
      for (const source of [sessionsListOf(ctx), workspacesListOf(ctx)]) {
        const observable = observableOf(source);
        if (observable === undefined || typeof observable.subscribe !== "function") continue;
        try {
          const detach = observable.subscribe(listener);
          if (typeof detach === "function") detachers.push(detach);
        } catch {
          // A store that refuses a subscriber is still readable on the next pass.
        }
      }
      return () => {
        for (const detach of detachers.splice(0)) detach();
      };
    },
  };
}

/**
 * Install the prefix and the title click on one document.
 * @param ctx - the client context.
 * @param doc - the product document.
 * @returns the teardown.
 */
export function installSessionRepos(ctx: unknown, doc: Document): () => void {
  return installSessionRepoTitles(doc, sessionRepoDepsOf(ctx));
}
