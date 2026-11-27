/**
 * The one place where the panel meets the host.
 *
 * Everything decidable lives in a pure module; this file owns the parts that
 * cannot be: service lookup, the async load lifecycle, key registration, and the
 * four side effects a row can cause (write the composer, run a command, switch a
 * session, open another mode).
 *
 * Two structural constraints shape it:
 *
 *   - Services arrive one at a time, so each capability is installed through
 *     `ctx.inject([...])` rather than sampled once with `get`. A plugin that
 *     samples `slots` before the slot service exists looks installed and has
 *     nowhere to render.
 *   - The palette and the session bridge are mounted into different slot scopes;
 *     the bridge exists so the root-level palette can learn which session is on
 *     screen and reach its live composer.
 */

import type {
  ClientContext,
  CommandsRemote,
  CommandUiService,
  ConversationService,
  FileReferencesRemote,
  GitExplorerRemote,
  HostShutdownRemote,
  InputActions,
  LayoutService,
  LocaleService,
  NativeOpenFace,
  PathExplorerRemote,
  PluginNavigationService,
  SessionInput,
  SessionOpenFace,
  SessionsService,
  ShortcutsService,
  SidebarRightService,
  WorkbenchService,
  WorkspaceFilesFace,
  SlotEntry,
  SlotService,
  ThemeService,
  UiWorkspaceService,
  Unsubscribe,
  WorkspacesService,
} from "./dsh.ts";
import { isGitExplorerFace, isHostShutdownFace, isNativeOpenFace, isPathExplorerFace, isSessionOpenFace } from "./dsh.ts";
import { sessionFileAddress } from "dsh-preview-viewers/address.ts";
import { failureCode, runCatalogAction, type ActionDeps } from "./actions.ts";
import { createBridgeView, type BridgeState } from "./bridge.ts";
import { clientCommandRows, isClientCommandRow, runClientCommand } from "./client-commands.ts";
import { createLinkBadge, LINK_BADGE_ID, LINK_BADGE_SLOT } from "./link-badge.ts";
import { markLinked } from "./link-marks.ts";
import { notifyMuteRow, runNotifyMute } from "./notify-mute.ts";
import { planClaim, type ClaimProbe, type ClaimTarget } from "./claims.ts";
import type { Copy } from "./copy.ts";
import { copyFor } from "./copy.ts";
import {
  PANEL_COMMAND_IDS,
  availableCatalog,
  type ActionContext,
} from "./catalog.ts";
import { createPanelView, PANEL_MODAL, type PanelVerbs } from "./panel.ts";
import {
  PANEL_MODES,
  back as backModel,
  clampHighlight,
  dismissOnSessionSwitch,
  drill,
  drillArchived,
  highlightAt,
  modelFor,
  moveHighlight,
  readPrefix,
  readQuitAccept,
  withQuery,
  type BuiltinPanelMode,
  type PanelMode,
  type PanelModel,
  type SessionScope,
} from "./panel-state.ts";
import { GIT_VIEW_ID, GIT_VIEW_SLOT, gitViewPresent, installCommitLinks } from "./commit-ref.ts";
import { createReferenceResolver, installReferenceLinks, type ReferenceProbeAnswer, type ResolvedReference } from "./reference-link.ts";
import { createCommandPanelRegistry, type CommandPanelCommandContext } from "./service.ts";
import { composeInsertion, fromAbsolutePath } from "./paths.ts";
import { rankRows } from "./ranking.ts";
import type { PanelDomSlice, PanelPrimitives, ReactSlice } from "./react.ts";
import { catalogRows, newestSession, shortcutRows, withConfirmLabel, withShortcutHints, workspaceRowKey, type PanelRow } from "./rows.ts";
import { rowMenuCopyText } from "./row-menu.ts";
import { matchesShortcut, usableShortcut } from "./shortcut-key.ts";
import { loadRows, PANEL_SOURCE, type LoadRequest, type SourceServices } from "./sources.ts";
import { statusStamp } from "./status.ts";
import { createPanelStore } from "./store.ts";
import { directoryQuery, focusPath, parentQuery } from "./tree.ts";
import { createPathExplorerFace, createGitExplorerFace, createHostShutdownFace, createNativeOpenFace, createSessionOpenFace, createWorkspaceFilesFace, gatewayRpcOf } from "./wire.ts";
import { insertPanelStyles } from "./styles.ts";

/** One row's file, in every spelling the destinations need. */
interface RevealTarget {
  /** The workbench's focus protocol string. */
  readonly focus: string;
  /** Absolute path, for the system opener and for asking about the entry. */
  readonly absolutePath: string;
  /** The spelling the right column's address takes. */
  readonly addressPath: string;
  /** Where a symlinked entry really lives, when it is already known. */
  readonly link?: string;
}

/** The three command ids; also the settings rows the reader can rebind. */
export const COMMAND_IDS = PANEL_COMMAND_IDS;

/**
 * The file workbench's view id and slot.
 *
 * Named here rather than imported from `dsh-fs-explorer`: this package talks to
 * it through the workbench service's string contract, the same way the reveal
 * accelerator already does, and must keep working when that package is absent.
 */
const FS_VIEW_ID = "fs-explorer";
const FS_VIEW_SLOT = "conversation.view";

/**
 * Whether the file workbench has registered its conversation view.
 *
 * An unregistered view has nothing to land on, and a dotted underline over a
 * path that cannot open would be a promise the click cannot keep.
 * @param entries - the slot's current roster.
 * @returns true when the file workbench is on screen somewhere.
 */
function fsViewPresent(entries: readonly SlotEntry[] | undefined): boolean {
  return entries?.some(entry => entry.options?.id === FS_VIEW_ID) ?? false;
}

/** Upper bound on rendered rows; typing narrows past it. */
export const MAX_ROWS = 200;

/**
 * The only declared default this plugin can ship.
 *
 * `⌘P` and `⌘O` are already named by the host's own default table, and a
 * registration whose defaults overlap is rejected before preferences are read —
 * so those two are claimed at runtime instead. `⌘⇧P` is free in every profile.
 * Web Linux is omitted because the browser whitelist rejects this combination.
 */
const COMMAND_MODE_DEFAULTS = {
  "desktop:macos": { code: "KeyP", modifiers: ["primary", "shift"] },
  "desktop:windows": { code: "KeyP", modifiers: ["primary", "shift"] },
  "web:macos": { code: "KeyP", modifiers: ["primary", "shift"] },
  "web:windows": { code: "KeyP", modifiers: ["primary", "shift"] },
} as const;

const MODE_BY_ID: ReadonlyMap<string, PanelMode> = new Map([
  [COMMAND_IDS.navigate, "navigate"],
  [COMMAND_IDS.commands, "command"],
  [COMMAND_IDS.switch, "switch"],
  [COMMAND_IDS.recent, "recent"],
] as const);

/** Search vocabulary per mode; the settings search reads these aliases. */
const ALIASES_BY_MODE: Readonly<Record<BuiltinPanelMode, readonly string[]>> = {
  navigate: ["command panel", "quick open", "files", "navigate"],
  command: ["command panel", "palette", "commands"],
  switch: ["command panel", "switch", "workspaces", "sessions"],
  recent: ["command panel", "recent", "sessions", "recents"],
};

/** Cordis can apply the desktop bundle twice; the newest provider replaces ours. */
let providedCommandPanel: Unsubscribe | undefined;

/** The inverse for registration, where the mode is the loop variable. */
const ID_BY_MODE: Readonly<Record<BuiltinPanelMode, string>> = {
  navigate: COMMAND_IDS.navigate,
  command: COMMAND_IDS.commands,
  switch: COMMAND_IDS.switch,
  recent: COMMAND_IDS.recent,
};

/** The key combinations the claim pass writes into the user's own table. */
const CLAIM_TARGETS: readonly ClaimTarget[] = [
  { id: COMMAND_IDS.navigate, binding: { code: "KeyP", modifiers: ["primary"] } },
  { id: COMMAND_IDS.switch, binding: { code: "KeyO", modifiers: ["primary"] } },
  { id: COMMAND_IDS.recent, binding: { code: "KeyO", modifiers: ["primary", "shift"] } },
];

/** Bound consecutive claim runs that contained a failed edit. */
const CLAIM_EDIT_CAP = 8;

/** The claim pass reports a failure once, however often a trigger reruns it. */
function reportOnce(reported: Set<string>, notice: string): void {
  if (reported.has(notice)) return;
  reported.add(notice);
  console.info("[dsh-command-panel]", notice);
}

/** Device platform; the host's `primary` expands by it. */
export type PanelPlatform = "macos" | "windows" | "linux";

/** Optional plugin configuration; the desktop profile may set it in the Loader row. */
export interface PanelConfig {
  /**
   * Whether `⌘O` may displace an existing binding.
   *
   * Off by default: on this machine the reader deliberately moved
   * `session.new` onto `⌘O`, and a plugin that silently rewrites that is
   * deciding for them. Turning it on clears the conflicting override first, then
   * claims the key — two preference writes, which is what the shortcut editor
   * would do by hand.
   */
  readonly takeoverSwitch?: boolean;
  /**
   * Whether `⌘⇧O` may displace an existing binding, mirroring
   * `takeoverSwitch`. Off by default for the same reason: the host names
   * `workspace.add` on that chord, and clearing it is the reader's call.
   */
  readonly takeoverRecent?: boolean;
  /**
   * Whether the settings page and shortcut reference rows are offered.
   *
   * Those two have no service; they are reachable only through a slot store seat
   * the host pins. Turning this off removes both rows and nothing else.
   */
  readonly seatSurfaces?: boolean;
}

/**
 * Host commands the panel keeps answering even when no row shows their keycap.
 *
 * The switch mode's first level speaks for `session.new`; the second level's
 * new-session row targets one workspace and stays bare. The chord is still a
 * global host command though, and the host's modal gate would swallow it on web
 * while the panel is open, so the panel forwards it: the native desktop path and
 * the DOM path then behave the same.
 */
const FORWARDED_HOST_SHORTCUTS: readonly string[] = ["session.new"];

export interface PanelRuntimeDeps {
  readonly ctx: ClientContext;
  readonly React: ReactSlice;
  readonly dom: PanelDomSlice;
  readonly primitives: PanelPrimitives;
  readonly platform: PanelPlatform;
  readonly config?: PanelConfig;
  readonly document?: Document;
  readonly now?: () => number;
  /**
   * How the reload row leaves the document.
   *
   * Injected because a navigation is the one effect a suite cannot observe
   * without leaving its own page; the default is the browser's own reload.
   */
  readonly reload?: () => void;
}

export interface PanelRuntime {
  dispose(): void;
  /**
   * Seam for the runtime tests: the same store and verbs the view drives, so a
   * suite can press keys without a React renderer.
   */
  readonly __test: {
    readonly store: ReturnType<typeof createPanelStore>;
    readonly verbs: PanelVerbs;
    /**
     * The bridge's sink, exposed because the test harness never mounts the
     * bridge view: a suite drives the screen session through this instead of
     * through React.
     */
    readonly publishScreenSession: (state: BridgeState) => void;
  };
}

/** Build the panel's runtime against a live client context. */
export function createRuntime(deps: PanelRuntimeDeps): PanelRuntime {
  const doc = deps.document ?? globalThis.document;
  const reloadPage = deps.reload ?? (() => globalThis.location.reload());
  const store = createPanelStore();
  const bridge: { state: BridgeState } = { state: { sessionId: null, inputActions: null } };
  const cache = new Map<string, readonly PanelRow[]>();
  /** Cache keys whose warm attempt already ran, successful or not. */
  const warmed = new Set<string>();

  let rawRows: readonly PanelRow[] = [];
  let controller: AbortController | null = null;
  let pending: ReturnType<typeof setTimeout> | null = null;
  let sequence = 0;
  let disposed = false;
  /** A load is in flight; catalogue publishes must not start another. */
  let loading = false;
  /** A catalogue change arrived mid-load and has to be re-read afterwards. */
  let queued = false;
  /** Cheap fingerprint of the data the switch mode renders. */
  let lastSignature = "";
  /** Command mode was entered by the `>` mark, so an empty Backspace leaves it. */
  let prefixEntry = false;

  /**
   * Services captured from an injected scope.
   *
   * They are read from the scope Cordis hands the injection callback, not from
   * the plugin's root context. A facade obtained off an un-injected context
   * answers with a guarded proxy that throws on first member access — including
   * the Remote assembly, whose namespaces are addressed as dotted properties.
   */
  const refs: {
    fileReferences?: FileReferencesRemote;
    commands?: CommandsRemote;
    commandUi?: CommandUiService;
    pathExplorer?: PathExplorerRemote;
    nativeOpen?: NativeOpenFace;
    gitExplorer?: GitExplorerRemote;
    hostShutdown?: HostShutdownRemote;
    sessionOpen?: SessionOpenFace;
    sessions?: SessionsService;
    workspaces?: WorkspacesService;
    shortcuts?: ShortcutsService;
    conversation?: ConversationService;
    uiWorkspace?: UiWorkspaceService;
    locale?: LocaleService;
    layout?: LayoutService;
    theme?: ThemeService;
    pluginNavigation?: PluginNavigationService;
    sidebarRight?: SidebarRightService;
    slots?: SlotService;
    workbench?: WorkbenchService;
  } = {};

  // ── raw-RPC fallbacks ───────────────────────────────────────────────────

  /**
   * Faces over the connection service's unary caller, built at most once.
   *
   * The typed `remote.<namespace>` faces exist only where the host mounted a
   * generated client contribution; a third-party package reaches its own host
   * half (and the session open pair) through the same `/api` routes instead.
   */
  let rpcPathExplorer: PathExplorerRemote | null | undefined;
  let rpcNativeOpen: NativeOpenFace | null | undefined;
  let rpcSessionOpen: SessionOpenFace | null | undefined;
  let rpcGitExplorer: GitExplorerRemote | null | undefined;
  let rpcHostShutdown: HostShutdownRemote | null | undefined;
  let rpcWorkspaceFiles: WorkspaceFilesFace | null | undefined;

  function pathExplorerFace(): PathExplorerRemote | undefined {
    if (isPathExplorerFace(refs.pathExplorer)) return refs.pathExplorer;
    if (rpcPathExplorer === undefined) {
      const rpc = gatewayRpcOf(deps.ctx);
      rpcPathExplorer = rpc === undefined ? null : createPathExplorerFace(rpc);
    }
    return rpcPathExplorer ?? undefined;
  }

  /**
   * The git data face, in the order the host makes it available.
   *
   * The injected namespace first (it keeps working as it comes and goes), then
   * a soft `ctx.get` probe, then the raw gateway caller — dsh-git-explorer
   * publishes its half at runtime, so every tier here degrades to "no commit
   * plane" rather than to an error. The fallback answer is cached once; a
   * namespace that arrives later announces itself through the injection.
   */
  function gitExplorerFace(): GitExplorerRemote | undefined {
    if (isGitExplorerFace(refs.gitExplorer)) return refs.gitExplorer;
    if (rpcGitExplorer === undefined) {
      let face: GitExplorerRemote | undefined;
      try {
        const viaGet = deps.ctx.get("remote.gitExplorer");
        if (isGitExplorerFace(viaGet)) face = viaGet;
      } catch {
        // A resolver that rejects an unknown name is an absent face.
      }
      if (face === undefined) {
        const rpc = gatewayRpcOf(deps.ctx);
        face = rpc === undefined ? undefined : createGitExplorerFace(rpc);
      }
      rpcGitExplorer = face ?? null;
    }
    return rpcGitExplorer ?? undefined;
  }

  /**
   * This package's own system-open face, injected first and raw-RPC after.
   *
   * A missing face is cached as absent exactly once: the namespace arrives
   * through the injection when it exists, so a later lookup does not retry.
   */
  function nativeOpenFace(): NativeOpenFace | undefined {
    if (isNativeOpenFace(refs.nativeOpen)) return refs.nativeOpen;
    if (rpcNativeOpen === undefined) {
      const rpc = gatewayRpcOf(deps.ctx);
      rpcNativeOpen = rpc === undefined ? null : createNativeOpenFace(rpc);
    }
    return rpcNativeOpen ?? undefined;
  }

  function sessionOpenFace(): SessionOpenFace | undefined {
    if (isSessionOpenFace(refs.sessionOpen)) return refs.sessionOpen;
    if (rpcSessionOpen === undefined) {
      const rpc = gatewayRpcOf(deps.ctx);
      rpcSessionOpen = rpc === undefined ? null : createSessionOpenFace(rpc);
    }
    return rpcSessionOpen ?? undefined;
  }

  /**
   * The host's file service, reached through the gateway.
   *
   * Deliberately not declared in `inject`: `workspaceFiles` belongs to the host
   * and to the file workbench package, and a profile without either must still
   * load this plugin. A missing channel is cached as absent once, the same way
   * the other raw-RPC faces are.
   */
  function workspaceFilesFace(): WorkspaceFilesFace | undefined {
    if (rpcWorkspaceFiles === undefined) {
      const rpc = gatewayRpcOf(deps.ctx);
      rpcWorkspaceFiles = rpc === undefined ? null : createWorkspaceFilesFace(rpc);
    }
    return rpcWorkspaceFiles ?? undefined;
  }

  /**
   * Whether one path is a file, a directory, or absent.
   *
   * `stat` answers for files only, so a failed stat is not a miss: the path may
   * be a directory, and listing it is what says so. Every refusal (a thrown
   * transport, a business `ok: false`, a missing face) folds into `missing`, so
   * the caller never has to tell a broken host from an absent path.
   */
  async function probeWorkspacePath(sessionId: string, path: string): Promise<ReferenceProbeAnswer> {
    const face = workspaceFilesFace();
    if (face === undefined) return "missing";
    const request = { sessionId, path };
    try {
      const stat = await face.stat(request);
      if (stat.ok) return "file";
    } catch {
      // A transport failure reads as "not a file" and the listing decides.
    }
    try {
      const listing = await face.list(request);
      return listing.ok ? "directory" : "missing";
    } catch {
      return "missing";
    }
  }

  /**
   * The prose reference resolver, built once per runtime.
   *
   * One instance for the whole document means the cache survives every message
   * the reader scrolls past, which is the point: the same handful of paths is
   * hovered over and over. It is dropped with the runtime so a disposed plugin
   * holds no answers.
   */
  const referenceResolver = createReferenceResolver({
    probe: async path => {
      const sessionId = currentSessionId();
      if (sessionId === null) return "missing";
      return probeWorkspacePath(sessionId, path);
    },
  });

  /**
   * The session whose answers the resolver currently holds.
   *
   * The cache is keyed by path alone, while the answer is a fact about one
   * workspace: `content/a.md` can be a file in one conversation and absent in
   * the next. So the answers are dropped when the conversation changes, and
   * this layer is the only one that knows which conversation is on screen.
   * Keying the resolver by session instead would push that knowledge into a
   * module that has no session at all.
   */
  let resolverSession: string | null = null;

  /**
   * Resolve one target against the conversation on screen.
   *
   * The check lives here rather than inside `probe` because a cache hit never
   * reaches the probe: a stale answer would be served before any code that
   * could notice the session had changed.
   */
  function resolveReference(target: string): Promise<ResolvedReference | null> {
    const sessionId = currentSessionId();
    if (sessionId === null) return Promise.resolve(null);
    if (resolverSession !== sessionId) {
      referenceResolver.clear();
      resolverSession = sessionId;
    }
    return referenceResolver.resolve(target);
  }

  const copy = (): Copy => copyFor(refs.locale?.getSnapshot().active ?? "zh");

  const services: SourceServices & {
    shortcuts: () => ShortcutsService | undefined;
    conversation: () => ConversationService | undefined;
    uiWorkspace: () => UiWorkspaceService | undefined;
  } = {
    fileReferences: () => refs.fileReferences,
    commands: () => refs.commands,
    pathExplorer: pathExplorerFace,
    gitExplorer: gitExplorerFace,
    sessions: () => refs.sessions,
    workspaces: () => refs.workspaces,
    shortcuts: () => refs.shortcuts,
    conversation: () => refs.conversation,
    uiWorkspace: () => refs.uiWorkspace,
    now: deps.now ?? (() => Date.now()),
  };

  // ── session identity ────────────────────────────────────────────────────

  /** The session on screen: the bridge's answer, else the host's main-view convention. */
  function currentSessionId(): string | null {
    const published = bridge.state.sessionId;
    if (published !== null) return published;
    const sessions = services.sessions();
    if (sessions === undefined) return null;
    const snapshot = sessions.list.getSnapshot();
    for (const id of snapshot.ids) {
      if ((snapshot.byId[id]?.retainedBy?.mainView ?? 0) > 0) return id;
    }
    return null;
  }

  /**
   * The working directory of the session on screen.
   *
   * Empty when no session is known, which reads as "no workspace to spell
   * against" rather than as the process directory: a path must never be
   * rewritten from a directory the reader is not in.
   */
  function currentSessionCwd(): string {
    const id = currentSessionId();
    const sessions = services.sessions();
    if (id === null || sessions === undefined) return "";
    return sessions.list.getSnapshot().byId[id]?.cwd ?? "";
  }

  /** The live composer facade for a session, or null when it is not mounted. */
  function inputFor(sessionId: string | null): SessionInput | null {
    if (sessionId === null) return null;
    const sessions = services.sessions();
    const conversation = services.conversation();
    if (sessions === undefined || conversation === undefined) return null;
    const actx = sessions.scope(sessionId);
    if (actx === undefined) return null;
    try {
      return conversation.input.for(actx);
    } catch {
      // The controller refuses a Context whose generation was released: the
      // session was switched away from between the render and this click.
      return null;
    }
  }

  function notice(text: string, tone: "info" | "error" = "info"): void {
    store.set({ notice: text, noticeTone: tone });
  }

  function notifyComposer(text: string, tone: "info" | "error" = "info"): void {
    const input = inputFor(currentSessionId());
    if (input !== null) {
      try {
        input.notify(tone, text);
        return;
      } catch {
        // fall through to the console line
      }
    }
    console[tone === "error" ? "warn" : "info"]("[dsh-command-panel]", text);
  }

  // ── cache keys ──────────────────────────────────────────────────────────

  // The archive filter is part of the session level's identity: the ordinary
  // list and the archived side of the same scope are different row sets and
  // must never share a slot, even though today only root-level keys are read.
  function cacheKey(
    mode: PanelMode,
    level: string,
    scopeKey: string,
    sessionId: string | null,
    archivedOnly = false,
    query = "",
  ): string {
    return [mode, level, scopeKey, sessionId ?? "-", archivedOnly ? "archived" : "live", query].join("|");
  }

  function keyOf(snapshot: ReturnType<typeof store.getSnapshot>): string {
    const { model } = snapshot;
    const scopeKey =
      model.scope === null
        ? "-"
        : model.scope.kind === "workspace"
          ? model.scope.workspaceId
          : model.scope.kind;
    const query = commandPanel.mode(model.mode) === undefined ? "" : model.query;
    return cacheKey(model.mode, model.level, scopeKey, currentSessionId(), model.archivedOnly, query);
  }

  // ── loading ─────────────────────────────────────────────────────────────

  /** Host slash commands seen in the last successful catalogue read. */
  let knownHostCommands: ReadonlySet<string> = new Set();

  /** Keycap by host shortcut id; re-read on demand because users rebind live. */
  function keycapHints(): Map<string, string> {
    const hints = new Map<string, string>();
    const shortcuts = services.shortcuts();
    if (shortcuts === undefined) return hints;
    const entries = shortcuts.catalog.getSnapshot();
    // A keycap that cannot be pressed is worse than none, so the same usability
    // gate the rows use decides what this map offers.
    for (const entry of entries) {
      const usable = usableShortcut(entries, entry.id);
      if (usable !== undefined) hints.set(entry.id, usable.keys.join(" "));
    }
    return hints;
  }

  /** State the catalogue's availability solve reads. */
  function actionContext(): ActionContext {
    const sessions = services.sessions();
    const id = currentSessionId();
    const row = id === null ? undefined : sessions?.list.getSnapshot().byId[id];
    const sidebar = refs.sidebarRight;
    return {
      hasSession: id !== null && row !== undefined,
      sessionRunning: row?.running === true,
      hasCwd: (row?.cwd ?? "") !== "",
      // An unknown layout counts as available: hiding every view action because a
      // service is missing would fail worse than letting the call report itself.
      sessionSurface: sidebar === undefined ? true : sidebar.mounted.getSnapshot() !== undefined,
    };
  }

  /**
   * The quit face, injected namespace first and the raw gateway caller after.
   *
   * `remote.hostShutdown` is never generated for a third-party package, so the
   * reliable tier is the same `/api` route the host half publishes. The raw
   * face is cached once; an injected face that arrives later still wins.
   */
  function hostShutdownFace(): HostShutdownRemote | undefined {
    if (isHostShutdownFace(refs.hostShutdown)) return refs.hostShutdown;
    if (rpcHostShutdown === undefined) {
      const rpc = gatewayRpcOf(deps.ctx);
      rpcHostShutdown = rpc === undefined ? null : createHostShutdownFace(rpc);
    }
    return rpcHostShutdown ?? undefined;
  }

  /**
   * Whether the host answered that it can quit; `undefined` while it has not.
   *
   * Holding the face is not the capability: the Desktop shell mounts this
   * package's host half like any other composition while owning quitting
   * itself, so the only honest gate is the host's own `appExit` probe. The
   * answer is asked once and kept for the runtime's lifetime — a launcher does
   * not change under a live page, and a host that cannot answer is a host that
   * cannot quit.
   */
  let shutdownCapable: boolean | undefined;

  /** The one in-flight (or finished) capability probe. */
  let shutdownProbe: Promise<void> | undefined;

  /**
   * Ask the host once whether it can quit, and re-list rows when it can.
   *
   * Kicked off by row composition rather than at mount: a missing connection
   * channel is retried on the next open instead of being remembered as "cannot
   * quit", and a panel that is already on screen gets the row as soon as the
   * answer lands rather than on its next open.
   */
  function probeShutdownCapability(): void {
    if (shutdownProbe !== undefined || shutdownCapable !== undefined) return;
    const face = hostShutdownFace();
    if (face === undefined) return;
    shutdownProbe = (async () => {
      let capable = false;
      try {
        const answer = await face.available();
        capable = answer.ok && answer.value === true;
      } catch {
        // An unreachable shutdown half is not a quittable host.
      }
      if (disposed) return;
      shutdownCapable = capable;
      if (capable) scheduleLoad(0);
    })();
  }

  function contributedCommandContext(): CommandPanelCommandContext {
    return {
      close,
      refresh: () => commandPanel.refresh(),
      open: mode => commandPanel.open(mode),
      notify: (text, tone) => {
        if (store.getSnapshot().open) notice(text, tone);
        else notifyComposer(text, tone);
      },
      currentSessionId,
    };
  }

  function contributedCommandRows(): PanelRow[] {
    const context = contributedCommandContext();
    return commandPanel.commands().flatMap(command => {
      try {
        if (command.availability?.(context) === false) return [];
      } catch {
        return [];
      }
      return [{
        key: `contributed-command:${command.id}`,
        label: `${command.category}：${command.label}`,
        alias: command.id,
        group: command.category,
        action: { kind: "run-contributed-command", id: command.id },
      }];
    });
  }

  /**
   * The panel's own rows, ahead of the host's slash commands.
   *
   * Built synchronously so the command mode can show content on the very first
   * frame, before the host catalogue round trip settles. The shortcuts
   * catalogue rides the same composition so commands registered late (the
   * inspector mounts only after its debug backend accepts the connection)
   * appear the next time the panel opens.
   */
  function composeCommandRows(hostRows: readonly PanelRow[]): PanelRow[] {
    probeShutdownCapability();
    const entries = availableCatalog(actionContext(), {
      seatSurfaces: deps.config?.seatSurfaces !== false,
      hostShutdown: shutdownCapable === true,
      hostCommands: knownHostCommands,
    });
    const shortcuts = services.shortcuts();
    const covered = new Set(
      entries.flatMap(entry => (entry.shortcutId === undefined ? [] : [entry.shortcutId])),
    );
    const keyRows = shortcuts === undefined
      ? []
      : shortcutRows(shortcuts.catalog.getSnapshot(), copy(), covered);
    const contributedModes: PanelRow[] = commandPanel.modes().map(mode => ({
      key: `mode:${mode.id}`,
      label: mode.label,
      alias: mode.prefix.trim(),
      detail: mode.placeholder,
      group: copy().groupBuiltin,
      action: { kind: "open-mode", mode: mode.id },
    }));
    return [
      ...catalogRows(copy(), entries, keycapHints()),
      ...contributedModes,
      ...contributedCommandRows(),
      ...keyRows,
      ...clientCommandRows(refs.commandUi, currentSessionId(), copy()),
      ...notifyMuteRow(refs.commandUi, currentSessionId(), copy()),
      ...hostRows,
    ];
  }

  /** What the executors may call; one object per dispatch keeps them pure of globals. */
  function actionDeps(): ActionDeps {
    return {
      sessions: () => refs.sessions,
      workspaces: () => refs.workspaces,
      uiWorkspace: () => refs.uiWorkspace,
      layout: () => refs.layout,
      theme: () => refs.theme,
      pluginNavigation: () => refs.pluginNavigation,
      sidebarRight: () => refs.sidebarRight,
      slots: () => refs.slots,
      shortcuts: () => refs.shortcuts,
      shutdownRequest: hostShutdownFace,
      currentSessionId,
      insert,
      close,
      // While the panel stays open the reader is looking at it, so the reason
      // belongs there; once an action closed it, the composer is the surface left.
      notify: (text, tone = "info") => {
        if (store.getSnapshot().open) notice(text, tone);
        else notifyComposer(text, tone);
      },
      copy,
    };
  }

  function request(signal: AbortSignal): LoadRequest {
    const snapshot = store.getSnapshot();
    return {
      mode: snapshot.model.mode,
      level: snapshot.model.level,
      scope: snapshot.model.scope,
      query: snapshot.model.query,
      sessionId: currentSessionId(),
      copy: copy(),
      signal,
      archivedOnly: snapshot.model.archivedOnly,
    };
  }

  /**
   * Rank the rows in hand for the current query, then project the armed wording.
   *
   * The order matters: ranking must read the canonical labels, because the
   * confirmation text does not answer the query — ranking on it would drop or
   * move the armed row mid-confirmation and strand the highlight index that the
   * second Enter trusts.
   */
  function projectRows(rows: readonly PanelRow[], confirmQuit: boolean, query: string): readonly PanelRow[] {
    return withConfirmLabel(rankRows(rows, query).slice(0, MAX_ROWS), confirmQuit, copy());
  }

  /** Re-project the rows already in hand for the current query, without a round trip. */
  function rankLocal(): void {
    const snapshot = store.getSnapshot();
    store.set({ rows: projectRows(rawRows, snapshot.model.confirmQuit, snapshot.model.query) });
  }

  async function runLoad(): Promise<void> {
    const snapshot = store.getSnapshot();
    if (!snapshot.open || disposed) return;
    if (loading) {
      // Coalesce: the in-flight load will re-read after it settles.
      queued = true;
      return;
    }

    loading = true;
    lastSignature = catalogSignature();
    controller?.abort();
    const local = new AbortController();
    controller = local;
    const ticket = ++sequence;

    try {
      const loadRequest = request(local.signal);
      const result = await loadRows(services, loadRequest, commandPanel.mode(loadRequest.mode));
      if (disposed || ticket !== sequence) return;
      const latest = store.getSnapshot();
      if (!latest.open) return;
      const contributed = commandPanel.mode(loadRequest.mode) !== undefined;
      if (
        latest.model.mode !== loadRequest.mode
        || currentSessionId() !== loadRequest.sessionId
        || (contributed && latest.model.query !== loadRequest.query)
      ) {
        queued = true;
        return;
      }

      if (latest.model.mode === "command" && result.status === "ready") {
        knownHostCommands = new Set(
          result.rows.flatMap(row => (row.action.kind === "execute-command" ? [row.action.name] : [])),
        );
      }
      const composed = latest.model.mode === "command"
        ? composeCommandRows(result.rows)
        : withShortcutHints(result.rows, services.shortcuts()?.catalog.getSnapshot() ?? []);
      rawRows = composed;
      cache.set(keyOf(latest), composed);
      const projected = projectRows(composed, latest.model.confirmQuit, latest.model.query);
      store.set({
        model: seatOpeningHighlight(latest.model, projected),
        rows: projected,
        status: result.status,
        message: result.message ?? null,
        // A degraded catalogue still leaves usable rows, so its reason rides the
        // notice line instead of replacing the list with an error.
        notice: latest.notice ?? result.warning ?? null,
        noticeTone: latest.notice !== null ? latest.noticeTone : result.warning === undefined ? undefined : "error",
      });
    } catch (error) {
      if (disposed || ticket !== sequence) return;
      store.set({
        status: "error",
        message: error instanceof Error ? error.message : copy().failed,
      });
    } finally {
      loading = false;
      if (queued && !disposed) {
        queued = false;
        scheduleLoad(0);
      }
    }
  }

  function scheduleLoad(delay: number): void {
    if (pending !== null) clearTimeout(pending);
    if (delay <= 0) {
      pending = null;
      void runLoad();
      return;
    }
    pending = setTimeout(() => {
      pending = null;
      void runLoad();
    }, delay);
  }

  // ── warming ─────────────────────────────────────────────────────────────

  /**
   * Fill the first frame before the reader asks for it.
   *
   * The contract is "open and there is already content", and the only way to
   * keep it on a cold start is to pay for the first query while the panel is
   * still closed.
   */
  async function warm(sessionId: string | null): Promise<void> {
    if (sessionId === null || disposed) return;
    for (const mode of ["navigate", "command"] as const) {
      const key = cacheKey(mode, "root", "-", sessionId);
      // One attempt per session and mode: a failing warm must not become a retry
      // loop when the bridge publishes again for the same session.
      if (cache.has(key) || warmed.has(key)) continue;
      warmed.add(key);
      try {
        const result = await loadRows(services, {
          mode,
          level: "root",
          scope: null,
          query: "",
          sessionId,
          copy: copy(),
          signal: new AbortController().signal,
        });
        if (result.status === "ready") cache.set(key, result.rows);
      } catch {
        // Warming is best effort: a failure only costs the first frame.
      }
    }
  }

  // ── panel lifecycle ─────────────────────────────────────────────────────

  /**
   * The workspace row the switch mode's opening frame should seat the highlight
   * on, armed by `show` and consumed by the first frame that has rows.
   *
   * The panel is a question about where to go next, and the reader asks it from
   * somewhere: seating the highlight on the workspace holding the session on
   * screen makes plain Enter and the heavier `⌘↵` answer "the place I am",
   * instead of whichever workspace happens to be first in the host's list.
   */
  let openingSeatKey: string | null = null;

  /** Arm the seat for one opening: only the switch mode's unfiltered root list. */
  function armOpeningSeat(model: PanelModel): void {
    openingSeatKey = null;
    if (model.mode !== "switch" || model.level !== "root" || model.query !== "") return;
    const workspaces = services.workspaces();
    if (workspaces === undefined) return;
    openingSeatKey = workspaceRowKey(workspaces.list.getSnapshot(), currentSessionId());
  }

  /**
   * Seat the opening highlight on the armed row, then stand down.
   *
   * The seat waits for a frame with rows because the panel opens before its
   * first load lands. It gives up silently once the reader types or drills
   * away — the query is the ranking authority, not where the panel was opened —
   * and a target row missing from the frame leaves the highlight on row zero.
   */
  function seatOpeningHighlight(model: PanelModel, rows: readonly PanelRow[]): PanelModel {
    const key = openingSeatKey;
    if (key === null) return model;
    if (model.mode !== "switch" || model.level !== "root" || model.query !== "") {
      openingSeatKey = null;
      return model;
    }
    if (rows.length === 0) return model;
    openingSeatKey = null;
    const index = rows.findIndex(row => row.key === key);
    return index <= 0 ? model : highlightAt(model, index, rows.length);
  }

  function show(mode: PanelMode, initialQuery = ""): void {
    const current = store.getSnapshot();
    // Every entrance starts without the mark's backspace contract; the mark's
    // own path turns it on right after this returns.
    prefixEntry = false;
    const model = withQuery(modelFor(mode), initialQuery);
    armOpeningSeat(model);
    const sessionId = currentSessionId();
    const cached = cache.get(cacheKey(
      mode,
      "root",
      "-",
      sessionId,
      false,
      commandPanel.mode(mode) === undefined ? "" : initialQuery,
    ));
    // Rebuild local actions even when a previous host result is cached.
    const hostRows = (cached ?? []).filter(row => row.key.startsWith("command:"));
    if (mode === "command") {
      knownHostCommands = new Set(hostRows.flatMap(row => row.action.kind === "execute-command" ? [row.action.name] : []));
    }
    const seeded = mode === "command" ? composeCommandRows(hostRows) : (cached ?? []);
    rawRows = seeded;
    const openingRows = projectRows(seeded, model.confirmQuit, initialQuery);
    store.set({
      open: true,
      model: seatOpeningHighlight(model, openingRows),
      rows: openingRows,
      status: "loading",
      message: null,
      notice: null,
      noticeTone: undefined,
    });
    lastSignature = catalogSignature();
    scheduleLoad(0);
  }

  function toggle(mode: PanelMode): void {
    const current = store.getSnapshot();
    if (current.open && current.model.mode === mode) {
      close();
      return;
    }
    show(mode);
  }

  function switchMode(mode: PanelMode): void {
    const current = store.getSnapshot();
    if (current.open && current.model.mode === mode) return;
    show(mode);
  }

  function close(): void {
    controller?.abort();
    controller = null;
    if (pending !== null) {
      clearTimeout(pending);
      pending = null;
    }
    sequence += 1;
    rawRows = [];
    loading = false;
    queued = false;
    lastSignature = "";
    prefixEntry = false;
    openingSeatKey = null;
    store.set({ open: false, status: "idle", notice: null, noticeTone: undefined });
  }

  /**
   * Take one bridge publish: record it, warm the session, and follow the screen.
   *
   * A session switch is the one change the panel cannot survive. It is a surface
   * for the session it was opened on, so a native `⌘N` on the desktop, which
   * creates a session without going through the panel, would otherwise leave the
   * palette covering the new session as if the key had done nothing.
   *
   * @param state - what the bridge just published.
   */
  function publishScreenSession(state: BridgeState): void {
    const previous = bridge.state.sessionId;
    bridge.state = state;
    if (state.sessionId === previous) return;
    void warm(state.sessionId);
    if (dismissOnSessionSwitch(store.getSnapshot().open, previous, state.sessionId)) close();
  }

  function crumbLabel(): string | null {
    const { model } = store.getSnapshot();
    const scope = model.scope;
    if (scope === null) return null;
    const transcript = copy();
    if (scope.kind === "all") return model.archivedOnly ? transcript.archivedSessions : transcript.allSessions;
    if (scope.kind === "ungrouped") return model.archivedOnly ? transcript.archivedSessions : transcript.ungrouped;
    const workspaces = services.workspaces();
    const view = workspaces?.list.getSnapshot().items.find(item => item.workspaceId === scope.workspaceId);
    const title = view?.title ?? transcript.modeNames.switch;
    // A workspace's archive keeps the scope name in front: without it the workspace
    // view would read identically to the registry-global archive reached from level one.
    return model.archivedOnly ? `${title} · ${transcript.archivedSessions}` : title;
  }

  // ── side effects ────────────────────────────────────────────────────────

  type InsertOutcome = "ok" | "no-session" | "failed";

  /**
   * Write text at the caret.
   *
   * The preferred path is the session bridge's `insertText` with a captured
   * span: it keeps the existing draft and any `@` reference chips intact. The
   * service path is the fallback for a host that did not hand the bridge its
   * actions; it appends with the same span arithmetic, and only replaces the
   * draft when it is empty, so a failed insert can never destroy typed text.
   */
  function insert(text: string): InsertOutcome {
    const sessionId = currentSessionId();
    if (sessionId === null) return "no-session";

    const input = inputFor(sessionId);
    const draft = input?.state.getSnapshot().draft ?? "";
    const actions = bridge.state.inputActions;

    if (actions !== null) {
      for (let attempt = 0; attempt < 2; attempt += 1) {
        const span = actions.captureInsertion();
        const payload = composeInsertion(draft, span.start, text);
        if (actions.insertText(payload, span)) {
          input?.focus();
          return "ok";
        }
      }
    }

    if (input === null) return "failed";
    const state = input.state.getSnapshot();
    const payload = composeInsertion(state.draft, state.draft.length, text);
    const span = { start: state.draft.length, end: state.draft.length, draftRev: state.draftRev };
    if (input.insertText(payload, span)) {
      input.focus();
      return "ok";
    }
    if (state.draft === "") {
      input.setDraft(payload);
      input.focus();
      return "ok";
    }
    return "failed";
  }

  function acceptPath(absolutePath: string): void {
    const outcome = insert(absolutePath);
    if (outcome === "ok") {
      close();
      return;
    }
    notice(outcome === "no-session" ? copy().noticeNoSession : copy().noticeInsertFailed, "error");
  }

  function acceptCommandToken(name: string): void {
    const outcome = insert(`/${name} `);
    if (outcome === "ok") {
      close();
      return;
    }
    notice(outcome === "no-session" ? copy().noticeNoSession : copy().noticeInsertFailed, "error");
  }

  async function acceptCommand(name: string): Promise<void> {
    const sessionId = currentSessionId();
    const commands = services.commands();
    const sessions = services.sessions();
    close();
    if (sessionId === null || commands === undefined || sessions === undefined) return;
    try {
      const result = await sessions.using(sessionId, { source: PANEL_SOURCE }, async reference => {
        await reference.ready;
        return commands.execute(sessionId, `/${name}`);
      });
      if (!result.ok) {
        notifyComposer(copy().noticeExecuteFailed(name, result.error.code), "error");
        return;
      }
      const execution = result.value;
      if (execution === undefined) return;
      if (execution.result.kind === "error") {
        notifyComposer(copy().noticeExecuteFailed(name, execution.result.text), "error");
        return;
      }
      notifyComposer(copy().noticeExecuted(name, execution.result.text));
    } catch (error) {
      notifyComposer(copy().noticeExecuteFailed(name, error instanceof Error ? error.message : undefined), "error");
    }
  }

  function acceptSession(sessionId: string): void {
    const uiWorkspace = services.uiWorkspace();
    if (uiWorkspace === undefined) {
      notice(copy().failed, "error");
      return;
    }
    try {
      uiWorkspace.openSession(sessionId);
      close();
    } catch {
      notice(copy().failed, "error");
    }
  }

  function drillTo(scope: SessionScope): void {
    const snapshot = store.getSnapshot();
    rawRows = [];
    store.set({ model: drill(snapshot.model, scope), status: "loading", rows: [], notice: null });
    scheduleLoad(0);
  }

  /**
   * The archive view keeps the list it was opened from: the root-level row
   * lands on the registry-global set, a workspace row on that workspace's own
   * archive — the null root scope falls back to the global set.
   */
  function drillArchivedTo(): void {
    const snapshot = store.getSnapshot();
    rawRows = [];
    store.set({
      model: drillArchived(snapshot.model, snapshot.model.scope ?? { kind: "all" }),
      status: "loading",
      rows: [],
      notice: null,
    });
    scheduleLoad(0);
  }

  async function runContributedCommand(id: string): Promise<void> {
    const command = commandPanel.commands().find(entry => entry.id === id);
    if (command === undefined) {
      scheduleLoad(0);
      return;
    }
    const context = contributedCommandContext();
    try {
      if (command.availability?.(context) === false) {
        scheduleLoad(0);
        return;
      }
      await command.run(context);
    } catch (error) {
      const text = copy().actions.failed(command.label, failureCode(error));
      if (store.getSnapshot().open) notice(text, "error");
      else notifyComposer(text, "error");
    }
  }

  function rejectDisabledPath(row: PanelRow | undefined): boolean {
    if (row?.action.kind !== "insert-path" || row.action.disabled !== true) return false;
    notice(copy().noticePathUnavailable, "error");
    return true;
  }

  function accept(row: PanelRow): void {
    switch (row.action.kind) {
      case "insert-path":
        if (!rejectDisabledPath(row)) acceptPath(row.action.absolutePath);
        return;
      case "open-commit":
        openCommit(row.action.hash);
        return;
      case "run-contributed-command":
        void runContributedCommand(row.action.id);
        return;
      case "execute-command":
        if (row.key.startsWith("notify-mute:")) {
          try {
            runNotifyMute(row.action.name, currentSessionId());
            close();
          } catch (error) {
            notice(copy().noticeExecuteFailed(row.action.name, error instanceof Error ? error.message : undefined), "error");
          }
          return;
        }
        if (isClientCommandRow(row)) {
          const name = row.action.name;
          void runClientCommand(refs.commandUi, name, currentSessionId()).then(() => close()).catch(error => {
            notice(copy().noticeExecuteFailed(name, error instanceof Error ? error.message : undefined), "error");
          });
          return;
        }
        if (row.action.needsInput) acceptCommandToken(row.action.name);
        else void acceptCommand(row.action.name);
        return;
      case "open-mode":
        show(row.action.mode);
        return;
      case "drill":
        drillTo(row.action.scope);
        return;
      case "drill-archived":
        drillArchivedTo();
        return;
      case "open-session":
        acceptSession(row.action.sessionId);
        return;
      case "reload-page":
        // A refused navigation is the only failure this row can report, and it
        // has to be reported while the panel is still on screen: after a
        // successful reload there is no panel left to tell.
        try {
          reloadPage();
        } catch {
          notice(copy().actions.reloadFailed, "error");
        }
        return;
      case "request-shutdown": {
        const reading = readQuitAccept(store.getSnapshot().model);
        if (reading.kind === "arm") {
          // The first press only arms: the row becomes its own confirmation,
          // and nothing is asked of the host yet.
          store.set({ model: reading.model });
          rankLocal();
          return;
        }
        void runCatalogAction(row.action, actionDeps());
        return;
      }
      default:
        // Catalogue kinds (session lifecycle, surfaces, theme) run in their own
        // layer, which owns their notices and their failure vocabulary.
        void runCatalogAction(row.action, actionDeps());
        return;
    }
  }

  /**
   * The heavier confirm in switch mode: take the first thing, not the list.
   *
   * Enter on a workspace row is two steps by design: the list is the point, and
   * the reader may be after an older conversation. `⌘↵` says the scope is
   * already decided, so it answers with the newest session in it — the row the
   * second level would have put first. A scope with nothing to open falls back
   * to the ordinary drill, so the reader still lands on the "new session" row
   * instead of on a dead key.
   *
   * Every other row already is a destination (a session opens, the new-session
   * row starts one, the archive row drills), so the chord means the same thing
   * there as Enter: one key, one intention, no row where it silently dies.
   *
   * The recent mode is every row already a destination, so the chord reads as
   * plain Enter there. Mode-gated because the same chord owns the file
   * workbench in navigate mode; command mode has no scope to resolve and stays
   * a no-op.
   */
  function acceptFirst(): void {
    const snapshot = store.getSnapshot();
    if (snapshot.model.mode !== "switch" && snapshot.model.mode !== "recent") return;
    const row = snapshot.rows[clampHighlight(snapshot.model.highlight, snapshot.rows.length)];
    if (row === undefined) return;
    if (row.action.kind !== "drill") {
      accept(row);
      return;
    }
    const sessions = services.sessions();
    const workspaces = services.workspaces();
    const first = sessions === undefined || workspaces === undefined
      ? undefined
      : newestSession(sessions.list.getSnapshot(), workspaces.list.getSnapshot(), row.action.scope);
    if (first === undefined) {
      drillTo(row.action.scope);
      return;
    }
    acceptSession(first.id);
  }

  /**
   * Whether horizontal arrows and file accelerators follow path semantics.
   * Contributed modes opt in explicitly; every other mode leaves the caret alone.
   */
  function treeActive(): boolean {
    const mode = store.getSnapshot().model.mode;
    return mode === "navigate" || commandPanel.mode(mode)?.interaction === "paths";
  }

  /**
   * Run the host command behind a chord one of the open panel's rows declares.
   *
   * The candidate set is every `shortcutId` in the mode's own rows, not the
   * filtered view: a chord belongs to the mode, and having it stop working
   * because the reader typed a query would make the panel's own keycap a lie.
   *
   * @param event - the keydown the panel's capture listener saw.
   * @param composing - whether an IME currently owns the keystrokes.
   * @returns true when a row's command owns this chord and the key is consumed.
   */
  function shortcutKey(event: KeyboardEvent, composing: boolean): boolean {
    const shortcuts = services.shortcuts();
    if (shortcuts === undefined) return false;
    const entries = shortcuts.catalog.getSnapshot();
    const env = { runtime: shortcuts.runtime, platform: shortcuts.platform };
    const facts = {
      code: event.code,
      key: event.key,
      repeat: event.repeat,
      ctrlKey: event.ctrlKey,
      metaKey: event.metaKey,
      altKey: event.altKey,
      shiftKey: event.shiftKey,
      altGraph: event.getModifierState?.("AltGraph") === true,
      composing,
    };

    const declared = new Set([
      ...FORWARDED_HOST_SHORTCUTS,
      ...rawRows.flatMap(row => (row.shortcutId === undefined ? [] : [row.shortcutId])),
    ]);
    for (const id of declared) {
      const usable = usableShortcut(entries, id);
      if (usable === undefined) continue;
      if (!matchesShortcut(facts, usable.binding, env)) continue;
      // A held key repeats the same chord; the command runs once, and every
      // repeat is still consumed so the host never sees it.
      if (!event.repeat) {
        // This runs inside a capture listener, so a throw would escape before
        // the caller can preventDefault: the key would fall through to the
        // host's modal gate and the reader would get nothing at all.
        try {
          runShortcut(id, shortcuts);
        } catch (error) {
          const label = entries.find(entry => entry.id === id)?.label ?? id;
          notice(copy().actions.failed(label, failureCode(error)), "error");
        }
      }
      return true;
    }
    return false;
  }

  /** Execute one declared shortcut, through the host registry when it has one. */
  function runShortcut(id: string, shortcuts: ShortcutsService): void {
    if (shortcuts.registry !== undefined) {
      // Menu semantics: the row speaks for the page, so the panel's own modal
      // scope is deliberately not passed.
      shortcuts.registry.invoke(id, { region: "page", modal: null, target: null });
      return;
    }
    const row = rawRows.find(candidate => candidate.shortcutId === id);
    if (row === undefined) return;
    void runCatalogAction(row.action, actionDeps());
  }

  /** Rewrite the query through the same path typing takes. */
  function applyQuery(raw: string): void {
    const snapshot = store.getSnapshot();
    const reading = readPrefix(raw, snapshot.model.mode);
    if (reading.enterCommand) {
      show("command", reading.query);
      prefixEntry = true;
      return;
    }
    const contributed = commandPanel.modes().find(mode => raw.startsWith(mode.prefix));
    if (contributed !== undefined) {
      const query = raw.slice(contributed.prefix.length);
      if (snapshot.model.mode !== contributed.id) {
        show(contributed.id, query);
        prefixEntry = true;
        return;
      }
      store.set({ model: withQuery(snapshot.model, query), status: "loading", notice: null, noticeTone: undefined });
      rankLocal();
      scheduleLoad(90);
      return;
    }
    // The local rank only knows the cached rows; until the host answers this
    // query an empty list means "not read yet", not "no match".
    store.set({ model: withQuery(snapshot.model, reading.query), status: "loading", notice: null, noticeTone: undefined });
    rankLocal();
    scheduleLoad(90);
  }

  /**
   * Backspace on an empty command field leaves command mode.
   *
   * Only the mark's entrance qualifies: when the reader opened the command mode
   * with its own key, an empty field is just an empty field.
   *
   * @returns whether this keypress was consumed as a mode change.
   */
  function backspaceToNavigate(): boolean {
    const snapshot = store.getSnapshot();
    if (!prefixEntry || snapshot.model.query !== "") return false;
    if (snapshot.model.mode !== "command" && commandPanel.mode(snapshot.model.mode) === undefined) return false;
    prefixEntry = false;
    show("navigate");
    return true;
  }

  /** Climb one level: drop the directory named by the text, else drop the fragment. */
  function treeUp(): void {
    if (!treeActive()) return;
    const next = parentQuery(store.getSnapshot().model.query);
    if (next === undefined) return;
    applyQuery(next);
  }

  /** Enter the highlighted directory by making its path the query. */
  function treeInto(): void {
    if (!treeActive()) return;
    const snapshot = store.getSnapshot();
    enterRow(snapshot.rows[clampHighlight(snapshot.model.highlight, snapshot.rows.length)]);
  }

  /**
   * Enter one named directory.
   *
   * The menu names its row at the gesture, so this skips both gates the arrow
   * keeps: the path-mode check and the cursor lookup.
   */
  function enterRow(row: PanelRow | undefined): void {
    const next = directoryQuery(row);
    if (next !== undefined) applyQuery(next);
  }

  /**
   * What an accelerator hands to a file surface for one row.
   *
   * Workspace rows speak the relative `path:` protocol; filesystem rows carry
   * their own absolute path, so they speak `abs:` and out-of-workspace files
   * preview too. Directories and non-file rows have no file to open.
   *
   * `addressPath` is the same decision in the right column's grammar: the
   * relative spelling for workspace rows, because that is how the host's own
   * file links are spelt and one file must not become two tabs, and the
   * absolute one for filesystem rows.
   */
  function revealTarget(row: PanelRow | undefined): RevealTarget | undefined {
    if (row === undefined || row.kind === "directory") return undefined;
    const link = row.action.kind === "insert-path" ? row.action.link : undefined;
    if (row.origin === "filesystem" && row.action.kind === "insert-path") {
      const absolute = row.action.absolutePath;
      // A filesystem hit can still sit under the session's own directory: the
      // palette lists it in full, but the file view addresses it from the
      // workspace root, and one file must not become two tabs.
      const relative = fromAbsolutePath(currentSessionCwd(), absolute);
      if (relative !== undefined) {
        return { focus: `path:${relative}`, absolutePath: absolute, addressPath: relative, link };
      }
      return { focus: `abs:${absolute}`, absolutePath: absolute, addressPath: absolute, link };
    }
    const path = focusPath(row);
    if (path === undefined) return undefined;
    return {
      focus: `path:${path}`,
      absolutePath: row.action.kind === "insert-path" ? row.action.absolutePath : path,
      addressPath: path,
      link,
    };
  }

  /**
   * Open a path with the system default application.
   *
   * This package's own host half goes first: it runs in the reader's host
   * process on both deployments, where the session namespace's open pair is
   * deliberately off for web. `"unavailable"`, no face, a thrown face, and a
   * carrier rejection (`ok: false`) all fall through to that pair, which still
   * serves a desktop host. A carrier rejection is not the host half's verdict:
   * the gateway refused, the transport died, or the response was malformed, so
   * the host half never said the open failed. Only a business `"failed"`, or
   * both openers missing, reaches the notice. A reveal that silently does
   * nothing is the one failure a reader cannot diagnose.
   */
  async function revealWithSystemApp(absolutePath: string): Promise<void> {
    const native = nativeOpenFace();
    if (native !== undefined) {
      try {
        const opened = await native.open({ path: absolutePath });
        if (opened.ok && opened.value === "opened") {
          close();
          notifyComposer(copy().noticeOpenedBySystem, "info");
          return;
        }
        if (opened.ok && opened.value === "failed") {
          notice(copy().noticeOpenUnavailable, "error");
          return;
        }
        // Short of a business "failed", including ok: false, the host half
        // has not ruled the open out, so the session channel still gets a turn.
      } catch {
        // A face that throws is an unavailable opener, same as a missing one.
      }
    }
    const face = sessionOpenFace();
    if (face !== undefined) {
      try {
        const can = await face.canOpenWorkspacePath();
        if (can.ok && can.value === true) {
          const opened = await face.openWorkspacePath({ path: absolutePath });
          if (opened.ok) {
            close();
            notifyComposer(copy().noticeOpenedBySystem, "info");
            return;
          }
        }
      } catch {
        // A probe that throws is an unavailable opener, not a panel error.
      }
    }
    notice(copy().noticeOpenUnavailable, "error");
  }

  /**
   * Hand the highlighted file to the file workbench.
   *
   * The workbench's `openView` both switches the view and consumes the focus, so
   * an already-open tab for that path is activated rather than duplicated, which
   * is why this is one call and not a "find then open" pair. When the file view
   * is missing altogether, the system-application fallback answers instead.
   */
  function revealActive(): void {
    if (!treeActive()) return;
    const snapshot = store.getSnapshot();
    revealRow(snapshot.rows[clampHighlight(snapshot.model.highlight, snapshot.rows.length)]);
  }

  /**
   * Hand one named row to the file workbench.
   *
   * The context menu names its row at the gesture; routing it through the
   * highlighted one would open whatever the keyboard last pointed at. Both
   * gates of `revealActive` are therefore the caller's business here.
   */
  function revealRow(row: PanelRow | undefined): void {
    // A commit row's accelerated destination is the git workbench, not the
    // file one; the jump is the same one Enter takes, by design.
    if (row?.action.kind === "open-commit") {
      openCommit(row.action.hash);
      return;
    }
    if (rejectDisabledPath(row)) return;
    const target = revealTarget(row);
    if (target === undefined) return;
    const workbench = refs.workbench;
    if (workbench === undefined) {
      void revealWithSystemApp(target.absolutePath);
      return;
    }
    if (workbench.openViewOrSwitch !== undefined) {
      // Leave the target queued first: a view that mounts on this switch would
      // otherwise pass the moment it could have taken the request.
      workbench.viewFocus?.request("fs-explorer", target.focus);
      const result = workbench.openViewOrSwitch("fs-explorer", target.focus);
      if (result.focused) {
        // The host delivered it; drop the queued copy so it cannot replay.
        workbench.viewFocus?.take("fs-explorer");
        close();
        return;
      }
      if (result.opened) {
        // The view switched and will take the queued focus on screen. Without the
        // queue there is nothing left to deliver it, so say so.
        close();
        if (workbench.viewFocus === undefined) notice(copy().noticeRevealUnfocused, "info");
        return;
      }
      workbench.viewFocus?.take("fs-explorer");
      void revealWithSystemApp(target.absolutePath);
      return;
    }
    if (workbench.openView("fs-explorer", target.focus)) {
      close();
      return;
    }
    void revealWithSystemApp(target.absolutePath);
  }

  /**
   * The built-in document preview's tab kind.
   *
   * Named outright because a ranked open is claimed on this host by the file
   * explorer's address bridge: an extension-band type over
   * `dsh-resource://file/**` that exists only to hand the address to the main
   * column and close its own tab again. Opening into the column must not be a
   * forward out of it, so the panel asks for the preview by name. That type's
   * `canOpen` still applies, and a host without the package falls back to the
   * ranked open below.
   */
  const DOCUMENT_PREVIEW_KIND = "text";

  /**
   * Open the highlighted file as a tab of the right column.
   *
   * The second destination of the same row: `⌘↩` leaves the conversation for
   * the file workbench, this one stays beside it. Failures are notices, never a
   * silent no-op, because a sidebar that does nothing is indistinguishable from
   * a key that is not bound.
   */
  function openInSidebar(): void {
    if (!treeActive()) return;
    const snapshot = store.getSnapshot();
    openRowInSidebar(snapshot.rows[clampHighlight(snapshot.model.highlight, snapshot.rows.length)]);
  }

  /** Open one named row in the right column, bypassing the cursor and path-mode gates. */
  function openRowInSidebar(row: PanelRow | undefined): void {
    if (rejectDisabledPath(row)) return;
    const target = revealTarget(row);
    if (target === undefined) return;
    const sidebar = refs.sidebarRight;
    if (sidebar?.openResource === undefined) {
      notice(copy().noticeSidebarUnavailable, "error");
      return;
    }
    const sessionId = currentSessionId();
    if (sessionId === null) {
      notice(copy().actions.noSessionSurface, "error");
      return;
    }
    void placeInSidebar(sessionId, target, sidebar);
  }

  /**
   * Write one row's absolute path to the clipboard.
   *
   * The menu stays on screen, so a refused clipboard reports into the panel
   * instead of the composer: the reader is still standing there.
   */
  function copyRowPath(row: PanelRow | undefined): void {
    const text = rowMenuCopyText(row);
    if (text === undefined) return;
    void (async () => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        notice(copy().noticeCopyFailed, "error");
      }
    })();
  }

  /**
   * Put one file in the right column, following a symlink on the way.
   *
   * The host refuses to read through a final symlink, so a tab addressed at one
   * could only ever show that refusal. What the reader wants is the file behind
   * it, so the link resolves first and the pair is remembered for the header
   * badge to explain the path it did not type.
   */
  async function placeInSidebar(
    sessionId: string,
    target: RevealTarget,
    sidebar: SidebarRightService,
  ): Promise<void> {
    const resolved = await resolveLink(target);
    const address = sessionFileAddress(sessionId, resolved.path);
    // Recorded before the tab exists: the badge reads it on its first render,
    // and the host may mount the body in the same frame as the open.
    if (resolved.link !== undefined) markLinked(resolved.path, resolved.link);
    try {
      sidebar.openResource?.(address, { kind: DOCUMENT_PREVIEW_KIND });
    } catch {
      try {
        sidebar.openResource?.(address);
      } catch {
        notice(copy().noticeSidebarOpenFailed, "error");
        return;
      }
    }
    close();
    if (resolved.link === undefined) return;
    notifyComposer(copy().noticeOpenedLink(resolved.path), "info");
  }

  /**
   * Where one row's file really lives.
   *
   * Only a link whose target is a regular file is followed: pointing the panel
   * at a directory would trade one refusal for another.
   */
  async function resolveLink(
    target: RevealTarget,
  ): Promise<{ readonly path: string; readonly link?: string }> {
    // The listing already resolved this one, so the common case costs no round
    // trip and cannot fall back.
    if (target.link !== undefined) return { path: target.link, link: target.absolutePath };
    const explorer = pathExplorerFace();
    if (explorer?.inspect === undefined) return { path: target.addressPath };
    try {
      const answer = await explorer.inspect({ path: target.absolutePath });
      const value = answer.ok ? answer.value : undefined;
      if (value?.kind === "symlink" && value.targetKind === "file" && value.target !== undefined) {
        return { path: value.target, link: target.absolutePath };
      }
    } catch {
      // An inspection that cannot answer leaves the literal path in place; the
      // preview then explains itself, which beats guessing at a target.
    }
    return { path: target.addressPath };
  }

  function acceptActive(): void {
    const snapshot = store.getSnapshot();
    const row = snapshot.rows[snapshot.model.highlight];
    if (row !== undefined) accept(row);
  }

  /**
   * Hand a commit to the git workbench.
   *
   * The same queue-then-switch shape as the file reveal: the focus goes into
   * the `viewFocus` queue before the switch so a view that mounts on it cannot
   * miss the moment, and a host that delivered the focus itself has the queued
   * copy dropped again. A view that never opened leaves nothing to take it, so
   * the queue is cleared and the reader is told why, not left in silence.
   */
  function openCommit(hash: string, options?: { readonly quiet?: boolean }): void {
    const workbench = refs.workbench;
    const focus = `commit:${hash}`;
    // A click in the prose has no panel to hang a notice on, and the underline
    // was only offered because the view was registered, so a miss stays quiet.
    const missing = (): void => {
      if (options?.quiet === true) return;
      notice(copy().noticeGitPanelMissing, "error");
    };
    if (workbench === undefined) {
      missing();
      return;
    }
    if (workbench.openViewOrSwitch !== undefined) {
      workbench.viewFocus?.request(GIT_VIEW_ID, focus);
      const result = workbench.openViewOrSwitch(GIT_VIEW_ID, focus);
      if (result.focused) {
        workbench.viewFocus?.take(GIT_VIEW_ID);
        close();
        return;
      }
      if (result.opened) {
        // The view switched and takes its focus on screen, through its own
        // request handling; there is nothing left to explain.
        close();
        return;
      }
      workbench.viewFocus?.take(GIT_VIEW_ID);
      missing();
      return;
    }
    if (workbench.openView(GIT_VIEW_ID, focus)) {
      close();
      return;
    }
    missing();
  }

  /**
   * Hand one file workbench focus to the view, switching to it if needed.
   *
   * The same queue-then-switch shape as the commit jump: the focus goes into
   * the `viewFocus` queue before the switch so a view that mounts on it cannot
   * miss the moment, and a host that delivered the focus itself has the queued
   * copy dropped again. A prose click has no panel to hang a notice on, and the
   * underline was only offered because the view was registered, so a miss is
   * silence rather than an error.
   * @param focus - the focus string the view parses.
   */
  function handToFileWorkbench(focus: string): void {
    const workbench = refs.workbench;
    if (workbench === undefined) return;
    if (workbench.openViewOrSwitch !== undefined) {
      workbench.viewFocus?.request(FS_VIEW_ID, focus);
      const result = workbench.openViewOrSwitch(FS_VIEW_ID, focus);
      if (result.focused) {
        workbench.viewFocus?.take(FS_VIEW_ID);
        close();
        return;
      }
      if (result.opened) {
        close();
        return;
      }
      workbench.viewFocus?.take(FS_VIEW_ID);
      return;
    }
    if (workbench.openView(FS_VIEW_ID, focus)) close();
  }

  /** Open a file the prose named, in the workbench panel. */
  function openReferenceFile(path: string, options: { readonly absolute: boolean }): void {
    handToFileWorkbench(options.absolute ? `abs:${path}` : `path:${path}`);
  }

  /**
   * Enter a directory the prose named: select it in the tree and open its front
   * page when it has one.
   *
   * `enter:` is the spelling for this because a directory has no panel of its
   * own: `path:` would put an empty tab up and `reveal:` would promise no panel
   * at all. The spelling carries an absolute path as it is written, which is
   * how the view tells the two apart.
   */
  function enterReferenceDirectory(path: string): void {
    handToFileWorkbench(`enter:${path}`);
  }

  function goBack(): void {
    const snapshot = store.getSnapshot();
    const result = backModel(snapshot.model);
    if (result.kind === "close") {
      close();
      return;
    }
    rawRows = [];
    store.set({ model: result.model, rows: [], status: "loading", notice: null });
    scheduleLoad(0);
  }

  // ── shortcuts ───────────────────────────────────────────────────────────

  function installShortcuts(scope: ClientContext): Unsubscribe {
    const shortcuts = scope.get<ShortcutsService>("shortcuts");
    if (shortcuts === undefined) return () => undefined;
    refs.shortcuts = shortcuts;
    const clear = () => {
      refs.shortcuts = undefined;
    };

    const stops: Unsubscribe[] = [];
    for (const mode of PANEL_MODES) {
      const id = ID_BY_MODE[mode];
      stops.push(
        shortcuts.register({
          id,
          label: () => `${copy().title}：${copy().modeNames[mode]}`,
          aliases: ALIASES_BY_MODE[mode],
          defaults: mode === "command" ? COMMAND_MODE_DEFAULTS : {},
          // The panel is a dialog: its own keys must keep working while it is
          // open, and `editable` is the region the focused query box reports.
          regions: ["page", "editable"],
          modals: [PANEL_MODAL],
          resolve: () => ({ status: "handled", run: () => toggle(mode) }),
        }),
      );
    }
    stops.push(watchClaims(shortcuts));
    return () => {
      clear();
      for (const stop of stops) stop();
    };
  }

  /** Claim the keys the host's default table already names. */
  function watchClaims(shortcuts: ShortcutsService): Unsubscribe {
    // The catalogue can publish after the config goes ready, so the first
    // pass may see "not registered". There is no one-shot latch: every
    // trigger reruns the idempotent pass, and consecutive runs that made a
    // failed edit are capped so a permanent conflict cannot loop forever.
    let queued = false;
    let failedRuns = 0;
    const reported = new Set<string>();
    const attempt = (): void => {
      if (queued || failedRuns >= CLAIM_EDIT_CAP) return;
      if (shortcuts.config.getSnapshot().status !== "ready") return;
      queued = true;
      queueMicrotask(() => {
        queued = false;
        void claimAll(shortcuts, reported).then(failedEdits => {
          failedRuns = failedEdits > 0 ? failedRuns + 1 : 0;
        });
      });
    };
    const stops = [shortcuts.config.subscribe(attempt), shortcuts.catalog.subscribe(attempt)];
    attempt();
    return () => {
      for (const stop of stops) stop();
    };
  }

  async function claimAll(shortcuts: ShortcutsService, reported: Set<string>): Promise<number> {
    let failedEdits = 0;
    for (const target of CLAIM_TARGETS) {
      const catalog = new Map(shortcuts.catalog.getSnapshot().map(row => [row.id, row]));
      const probe: ClaimProbe = {
        current: id => catalog.get(id)?.binding,
        describe: binding => shortcuts.describeBinding(binding),
      };

      let plan = planClaim(target, probe, deps.platform);
      const takeover = target.id === COMMAND_IDS.switch
        ? deps.config?.takeoverSwitch === true
        : target.id === COMMAND_IDS.recent
          ? deps.config?.takeoverRecent === true
          : false;
      if (plan.kind === "blocked" && takeover) {
        const holder = shortcuts.describeBinding(target.binding).conflicts[0];
        if (holder !== undefined) {
          await shortcuts.edit({ type: "set", id: holder, binding: null }, shortcuts.config.getSnapshot().revision);
          plan = planClaim(target, probe, deps.platform);
        }
      }

      if (plan.kind === "blocked") {
        // Reported rather than displaced: a key the reader chose is theirs.
        reportOnce(reported, copy().noticeClaimFailed(plan.keys));
        continue;
      }
      if (plan.kind !== "claim") continue;

      const result = await shortcuts.edit(
        { type: "set", id: plan.id, binding: plan.binding },
        shortcuts.config.getSnapshot().revision,
      );
      if (result.status !== "saved") {
        failedEdits += 1;
        reportOnce(reported, copy().noticeClaimFailed(plan.binding.code));
      }
    }
    return failedEdits;
  }

  // ── slots ───────────────────────────────────────────────────────────────

  function installSlots(scope: ClientContext): Unsubscribe {
    const slots = scope.get<SlotService>("slots");
    if (slots === undefined) return () => undefined;
    refs.slots = slots;

    const view = createPanelView({
      React: deps.React,
      dom: deps.dom,
      primitives: deps.primitives,
      store,
      copy: copy(),
      document: doc,
      ...verbs,
    });

    // The bridge publishes the session on screen and its live composer face.
    const bridgeView = createBridgeView(deps.React, publishScreenSession);

    const stops: Unsubscribe[] = [
      slots.inject("shell.overlay", () =>
        slots.register({ name: "shell.overlay", id: "command-panel.palette", order: 50 }, view),
      ),
      slots.inject("conversation.input.overlay", () =>
        slots.register(
          { name: "conversation.input.overlay", id: "command-panel.bridge", order: 90 },
          bridgeView,
        ),
      ),
      // The document preview's header, where a symlinked file says where it
      // really lives. Registered for the whole session, not per panel opening:
      // the tab outlives the palette that opened it.
      slots.inject(LINK_BADGE_SLOT, () =>
        slots.register(
          { name: LINK_BADGE_SLOT, id: LINK_BADGE_ID, order: 100 },
          createLinkBadge({ React: deps.React, copy, explorer: pathExplorerFace }),
        ),
      ),
    ];
    return () => {
      refs.slots = undefined;
      for (const stop of stops) stop();
    };
  }

  // ── catalogs ────────────────────────────────────────────────────────────

  /**
   * Fingerprint of the catalogue data the switch mode renders.
   *
   * Reloading on every publish would be a feedback loop, not a refresh: holding a
   * session for discovery changes its `retainedBy` counts, which publishes a new
   * catalogue snapshot, which would ask for another load. Comparing shape instead
   * of identity keeps a load from causing the next one.
   *
   * The activity stamp is here because the host refreshes no summary field when
   * a projection settles or a row crosses a tier boundary — without it, the
   * panel's ladder would freeze on the first such silent move.
   */
  function catalogSignature(): string {
    const parts: string[] = [];
    const workspaces = services.workspaces();
    if (workspaces !== undefined) {
      const snapshot = workspaces.list.getSnapshot();
      parts.push(snapshot.items.map(item => `${item.workspaceId}:${item.title}:${item.sessionIds.length}`).join(","));
      parts.push(String(snapshot.archivedSessionIds.length));
      // Pinning publishes no summary the lines above would catch: the member
      // sets and every `updatedAt` stand still while the recent list's order
      // flips. The pin set rides along as stable content, order-insensitive
      // because `recentRows` reads it as a set membership, not a sequence.
      parts.push(snapshot.pinnedSessionIds.join("|"));
    }
    const sessions = services.sessions();
    if (sessions !== undefined) {
      const list = sessions.list.getSnapshot();
      let stamp = 0;
      let titleLength = 0;
      for (const id of list.ids) {
        const row = list.byId[id];
        if (row === undefined) continue;
        stamp += row.updatedAt;
        titleLength += row.displayTitle.length;
      }
      parts.push(`${list.ids.length}:${stamp}:${titleLength}`);
      parts.push(statusStamp(list));
    }
    return parts.join("|");
  }

  function onCatalogChange(): void {
    const snapshot = store.getSnapshot();
    if (!snapshot.open) return;
    // Only the session-catalogue modes render this data: switch two levels
    // deep, recent as one flat list. File and command results come from the
    // host's index and registry, which a catalogue publish cannot change.
    if (snapshot.model.mode !== "switch" && snapshot.model.mode !== "recent") return;
    const signature = catalogSignature();
    if (signature === lastSignature) return;
    lastSignature = signature;
    if (loading) {
      queued = true;
      return;
    }
    scheduleLoad(0);
  }

  function watchCatalogs(scope: ClientContext): Unsubscribe {
    const stops: Unsubscribe[] = [];
    const sessions = scope.get<SessionsService>("sessions");
    const workspaces = scope.get<WorkspacesService>("workspaces");
    if (sessions !== undefined) stops.push(sessions.list.subscribe(onCatalogChange));
    if (workspaces !== undefined) stops.push(workspaces.list.subscribe(onCatalogChange));
    return () => {
      for (const stop of stops) stop();
    };
  }

  /**
   * The minute cadence that keeps rendered time honest while the panel is open.
   *
   * Ages and tier rungs are functions of `now`, but no host notification fires
   * when the clock alone moves a row across a boundary; the tick reloads the
   * session-catalogue modes (switch and recent) directly, bypassing the
   * signature gate for the same reason.
   */
  function startStatusTick(): () => void {
    const timer = setInterval(() => {
      const snapshot = store.getSnapshot();
      if (!snapshot.open || disposed) return;
      if (snapshot.model.mode !== "switch" && snapshot.model.mode !== "recent") return;
      if (loading) {
        queued = true;
        return;
      }
      scheduleLoad(0);
    }, 60_000);
    return () => clearInterval(timer);
  }

  const commandPanel = createCommandPanelRegistry({
    open: mode => show(mode),
    refresh: () => {
      for (const key of cache.keys()) {
        const [mode] = key.split("|", 1);
        if (mode !== undefined && commandPanel.mode(mode) !== undefined) cache.delete(key);
      }
      scheduleLoad(0);
    },
  });
  const offRegistryChange = commandPanel.onChange(() => {
    const snapshot = store.getSnapshot();
    const builtin = PANEL_MODES.includes(snapshot.model.mode as BuiltinPanelMode);
    if (!builtin && commandPanel.mode(snapshot.model.mode) === undefined) {
      if (snapshot.open) {
        prefixEntry = false;
        show("navigate");
      } else {
        store.set({ model: modelFor("navigate"), rows: [] });
      }
      return;
    }
    if (snapshot.open) scheduleLoad(0);
  });

  /** The runtime's side of the view contract, built once for both consumers. */
  const verbs: PanelVerbs = {
    move: delta => {
      const snapshot = store.getSnapshot();
      store.set({ model: moveHighlight(snapshot.model, delta, snapshot.rows.length) });
    },
    highlight: index => {
      const snapshot = store.getSnapshot();
      store.set({ model: highlightAt(snapshot.model, index, snapshot.rows.length) });
    },
    setQuery: applyQuery,
    modeText: () => {
      const snapshot = store.getSnapshot();
      const contributed = commandPanel.mode(snapshot.model.mode);
      const builtin = PANEL_MODES.includes(snapshot.model.mode as BuiltinPanelMode)
        ? snapshot.model.mode as BuiltinPanelMode
        : "navigate";
      return {
        placeholder: contributed?.placeholder ?? copy().placeholder[builtin],
        empty: contributed?.empty ?? copy().empty[builtin],
      };
    },
    backspaceToNavigate,
    acceptActive,
    acceptFirst,
    accept,
    dismiss: close,
    back: goBack,
    switchMode,
    treeUp,
    treeInto,
    revealActive,
    openInSidebar,
    revealRow,
    openRowInSidebar,
    enterRow,
    copyRowPath,
    treeActive,
    crumbLabel,
    shortcutKey,
  };

  // ── assembly ────────────────────────────────────────────────────────────

  const disposers: Unsubscribe[] = [];
  disposers.push(
    deps.ctx.inject(
      ["sessions", "workspaces", "conversation", "uiWorkspace", "locale"],
      scope => {
        refs.sessions = scope.get<SessionsService>("sessions");
        refs.workspaces = scope.get<WorkspacesService>("workspaces");
        refs.conversation = scope.get<ConversationService>("conversation");
        refs.uiWorkspace = scope.get<UiWorkspaceService>("uiWorkspace");
        refs.locale = scope.get<LocaleService>("locale");
        return () => {
          refs.sessions = undefined;
          refs.workspaces = undefined;
          refs.conversation = undefined;
          refs.uiWorkspace = undefined;
          refs.locale = undefined;
        };
      },
    ),
  );
  disposers.push(
    deps.ctx.inject(["commandUi"], scope => {
      refs.commandUi = scope.get<CommandUiService>("commandUi");
      return () => { refs.commandUi = undefined; };
    }),
  );
  // The Remote namespaces are separate dotted services; each is injected on its
  // own so a missing one disables one mode instead of the whole plugin.
  disposers.push(
    deps.ctx.inject(["remote.fileReferences"], scope => {
      refs.fileReferences = scope.get<FileReferencesRemote>("remote.fileReferences");
      return () => {
        refs.fileReferences = undefined;
      };
    }),
  );
  disposers.push(
    deps.ctx.inject(["remote.commands"], scope => {
      refs.commands = scope.get<CommandsRemote>("remote.commands");
      return () => {
        refs.commands = undefined;
      };
    }),
  );
  // This package's own host half publishes the pathExplorer namespace; waiting
  // for it through the runtime (not the entry's inject list) keeps a failed
  // host activation from taking the whole panel down with it.
  disposers.push(
    deps.ctx.inject(["remote.nativeOpen"], scope => {
      const face = scope.get("remote.nativeOpen");
      if (isNativeOpenFace(face)) refs.nativeOpen = face;
      return () => {
        refs.nativeOpen = undefined;
      };
    }),
  );
  disposers.push(
    deps.ctx.inject(["remote.pathExplorer"], scope => {
      const face = scope.get("remote.pathExplorer");
      if (isPathExplorerFace(face)) refs.pathExplorer = face;
      return () => {
        refs.pathExplorer = undefined;
      };
    }),
  );
  // The quit row's channel, published by this package's own host half in the
  // same way. A host without it loses one row and nothing else.
  disposers.push(
    deps.ctx.inject(["remote.hostShutdown"], scope => {
      const face = scope.get("remote.hostShutdown");
      if (isHostShutdownFace(face)) refs.hostShutdown = face;
      return () => {
        refs.hostShutdown = undefined;
      };
    }),
  );
  // The git data namespace belongs to dsh-git-explorer; a profile without it
  // simply flies without the commit plane, so this injection is an upgrade
  // path rather than a requirement.
  disposers.push(
    deps.ctx.inject(["remote.gitExplorer"], scope => {
      const face = scope.get("remote.gitExplorer");
      if (isGitExplorerFace(face)) refs.gitExplorer = face;
      return () => {
        refs.gitExplorer = undefined;
      };
    }),
  );
  // The reveal fallback's opener pair; absent on hosts without the session
  // namespace, where the raw-RPC tier answers instead.
  disposers.push(
    deps.ctx.inject(["remote.session"], scope => {
      const face = scope.get("remote.session");
      if (isSessionOpenFace(face)) refs.sessionOpen = face;
      return () => {
        refs.sessionOpen = undefined;
      };
    }),
  );
  disposers.push(insertPanelStyles(doc));
  // The chat body has no slot between its link pass and its file mentions, so a
  // commit hash in the prose is recognised here, against the whole document.
  disposers.push(
    installCommitLinks(doc, {
      sessionId: currentSessionId,
      query: async (sessionId, ref) => {
        const gitExplorer = gitExplorerFace();
        if (gitExplorer === undefined) return { ok: false };
        const transport = await gitExplorer.query({ sessionId, ref, limit: 5 });
        if (!transport.ok || !transport.value.ok) return { ok: false };
        return { ok: true, commits: transport.value.page.commits };
      },
      open: hash => openCommit(hash, { quiet: true }),
      gitViewPresent: () => gitViewPresent(refs.slots?.entries?.(GIT_VIEW_SLOT)),
    }),
  );
  // The same document-level pass for workspace paths in the prose: an anchor,
  // an inline code span, or a paragraph that is nothing but a path. Nothing is
  // dotted until the host has confirmed the path exists, and a click hands the
  // jump to the file workbench through the focus protocol.
  disposers.push(
    installReferenceLinks(doc, {
      sessionId: currentSessionId,
      resolve: target => resolveReference(target),
      openFile: openReferenceFile,
      enterDirectory: enterReferenceDirectory,
      fsViewPresent: () => fsViewPresent(refs.slots?.entries?.(FS_VIEW_SLOT)),
    }),
  );
  // The resolver outlives every message the reader scrolls past, so its cache
  // is dropped with the runtime rather than with the listener.
  disposers.push(() => referenceResolver.clear());
  disposers.push(startStatusTick());
  disposers.push(
    deps.ctx.inject(["layout", "theme", "sidebarRight"], scope => {
      refs.layout = scope.get<LayoutService>("layout");
      refs.theme = scope.get<ThemeService>("theme");
      refs.sidebarRight = scope.get<SidebarRightService>("sidebarRight");
      return () => {
        refs.layout = undefined;
        refs.theme = undefined;
        refs.sidebarRight = undefined;
      };
    }),
  );
  // The plugins page is a separate package; a profile without it simply loses
  // that one row instead of the whole panel.
  // The file workbench is another package: without it the reveal accelerator
  // reports that no panel is available instead of the row disappearing.
  disposers.push(
    deps.ctx.inject(["workbench"], scope => {
      refs.workbench = scope.get<WorkbenchService>("workbench");
      return () => {
        refs.workbench = undefined;
      };
    }),
  );
  disposers.push(
    deps.ctx.inject(["pluginNavigation"], scope => {
      refs.pluginNavigation = scope.get<PluginNavigationService>("pluginNavigation");
      return () => {
        refs.pluginNavigation = undefined;
      };
    }),
  );
  disposers.push(deps.ctx.inject(["slots"], installSlots));
  disposers.push(deps.ctx.inject(["shortcuts"], installShortcuts));
  disposers.push(deps.ctx.inject(["sessions", "workspaces"], watchCatalogs));

  providedCommandPanel?.();
  const offCommandPanel = deps.ctx.provide?.("commandPanel", commandPanel);
  providedCommandPanel = offCommandPanel;
  disposers.push(() => {
    offRegistryChange();
    offCommandPanel?.();
    if (providedCommandPanel === offCommandPanel) providedCommandPanel = undefined;
  });

  return {
    __test: { store, verbs, publishScreenSession },
    dispose(): void {
      if (disposed) return;
      disposed = true;
      if (pending !== null) clearTimeout(pending);
      pending = null;
      controller?.abort();
      controller = null;
      for (const dispose of disposers.splice(0)) dispose();
    },
  };
}

/** Exposed for the entry point's convience and for tests. */
export { MODE_BY_ID };
export type { InputActions };
