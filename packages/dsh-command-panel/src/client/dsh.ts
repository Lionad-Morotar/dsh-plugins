/**
 * The host contracts this plugin reads, spelled structurally.
 *
 * The package has no compile-time dependency on the Harness SDK: the client
 * half is evaluated inside the host's own ModuleLoader, and the services it
 * talks to are resolved through the Cordis context, not imported. Writing the
 * slices down here instead keeps that seam explicit and lets the tests drive
 * every consumer with a plain object.
 *
 * Only the members this plugin actually calls are declared. A host that grows a
 * member we need gets one line here, which is the point: the cost of a host
 * upgrade shows up as a type error in this file, never as a silent runtime
 * fallback somewhere in the panel.
 */

import type { NativeOpenResult, PathInspectAnswer, PathResolveResult, ShutdownRequestResult } from "../shared.ts";

export type Unsubscribe = () => void;

/** The observable snapshot shape every Cordis client store exposes. */
export interface Snapshot<T> {
  getSnapshot(): T;
  subscribe(listener: () => void): Unsubscribe;
}

/** Business result of one generated Remote method; carrier failures land in `error`. */
export type RemoteResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: RemoteFailure };

export interface RemoteFailure {
  readonly code: string;
  readonly message?: string;
}

// ── File reference discovery ────────────────────────────────────────────────

/** One `@`-completion candidate; the path is workspace-relative unless absolute. */
export interface FileReferenceCandidate {
  readonly path: string;
  readonly kind: "file" | "directory";
}

// Private service seam shared with dsh-better; the host exposes no contribution getter.
export interface CommandUiService {
  readonly live?: { readonly contributions?: Map<string, {
    readonly label?: string | (() => string);
    readonly description?: string | (() => string);
    readonly available?: (context: { sessionId: string }) => boolean;
    readonly ui?: { readonly kind: string; readonly run?: (context: { sessionId: string }) => unknown };
  }> };
}

// ── Host command registry ──────────────────────────────────────────────────

/** Optional free-form input a command advertises to the composer. */
export interface CommandInputDescriptor {
  readonly hint: string;
  readonly attachments?: boolean;
}

/** Handler-free command view returned to UI adapters. */
export interface CommandDescriptor {
  readonly definitionId?: string;
  /** Lowercase name without the leading slash. */
  readonly name: string;
  readonly description: string;
  readonly input?: CommandInputDescriptor;
}

export interface CommandResult {
  readonly kind: "success" | "error";
  readonly text?: string;
}

export interface CommandExecution {
  readonly commandId: string;
  readonly result: CommandResult;
}

/**
 * Remote namespaces are injected individually under their dotted service names
 * (`remote.commands`, `remote.fileReferences`): holding the `remote` facade alone
 * yields guarded stubs that throw on first member access. These two interfaces
 * are what each injection actually hands back.
 */
export interface FileReferencesRemote {
  list(
    agentId: string,
    query: string,
    signal?: AbortSignal,
  ): Promise<RemoteResult<readonly FileReferenceCandidate[]>>;
}

export interface CommandsRemote {
  list(sessionId: string): Promise<RemoteResult<readonly CommandDescriptor[]>>;
  execute(
    sessionId: string,
    line: string,
    attachments?: readonly unknown[],
    signal?: AbortSignal,
  ): Promise<RemoteResult<CommandExecution | undefined>>;
}

// ── Filesystem path exploration (this package's host half) ─────────────────

/** The one endpoint the panel's absolute-path branch calls. */
export interface PathExplorerRemote {
  resolve(
    request: { readonly query: string; readonly limit?: number },
    signal?: AbortSignal,
  ): Promise<RemoteResult<PathResolveResult>>;
  /**
   * Ask what one absolute path is, and where a symlink points.
   *
   * The host's file reads refuse a final symlink, so the sidebar branch has to
   * resolve one before it opens anything; this is the only side that can ask.
   * Absent on a host half that predates it.
   */
  inspect?(
    request: { readonly path: string },
    signal?: AbortSignal,
  ): Promise<RemoteResult<PathInspectAnswer>>;
}

// ── System default application (this package's host half) ─────────────────

/**
 * The one endpoint the reveal fallback asks before the session namespace.
 *
 * It runs in the reader's own host process on both deployments, so a web host
 * that refuses `session/openWorkspacePath` can still open the path here.
 */
export interface NativeOpenFace {
  open(request: { readonly path: string }, signal?: AbortSignal): Promise<RemoteResult<NativeOpenResult>>;
}

/** Whether a value structurally answers the nativeOpen face. */
export function isNativeOpenFace(value: unknown): value is NativeOpenFace {
  if (value === null || typeof value !== "object") return false;
  return typeof (value as Record<string, unknown>).open === "function";
}

/** Whether a value structurally answers the pathExplorer face. */
export function isPathExplorerFace(value: unknown): value is PathExplorerRemote {
  if (value === null || typeof value !== "object") return false;
  return typeof (value as Record<string, unknown>).resolve === "function";
}

// ── Host shutdown (this package's host half) ───────────────────────────────

/**
 * The two endpoints of this package's shutdown half.
 *
 * The answer travels from the host process, where `appExit` actually lives;
 * the client half never names that capability itself, so a host without the
 * namespace simply never hands the row out. `available` is the listing gate —
 * presence of the namespace is not the same as the capability, because the
 * Desktop shell mounts the same host half while owning quitting itself.
 */
export interface HostShutdownRemote {
  available(signal?: AbortSignal): Promise<RemoteResult<boolean>>;
  request(signal?: AbortSignal): Promise<RemoteResult<ShutdownRequestResult>>;
}

/** Whether a value structurally answers the hostShutdown face. */
export function isHostShutdownFace(value: unknown): value is HostShutdownRemote {
  if (value === null || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return typeof record.request === "function" && typeof record.available === "function";
}

/**
 * The `remote.session` pair the reveal fallback asks for.
 *
 * Desktop hosts answer `canOpenWorkspacePath` with true and hand the path to
 * the OS default application; web hosts answer false, which is the fallback's
 * own "explain, do not stay silent" exit.
 */
export interface SessionOpenFace {
  canOpenWorkspacePath(signal?: AbortSignal): Promise<RemoteResult<boolean>>;
  openWorkspacePath(
    request: { readonly path: string; readonly action?: "reveal" },
    signal?: AbortSignal,
  ): Promise<RemoteResult<{ readonly opened: true }>>;
}

/**
 * The two `workspaceFiles` calls the prose reference layer asks.
 *
 * `stat` answers for a file only, so a directory is discovered by listing it:
 * the pair together is what tells a path that opens a panel from one that only
 * moves the tree cursor. Both are read-only and both degrade to a refusal.
 */
export interface WorkspaceFilesFace {
  stat(
    request: { readonly sessionId: string; readonly path: string },
    signal?: AbortSignal,
  ): Promise<RemoteResult<{ readonly absolutePath: string }>>;
  list(
    request: { readonly sessionId: string; readonly path: string },
    signal?: AbortSignal,
  ): Promise<RemoteResult<{ readonly path: string }>>;
}

/** Whether a value structurally answers the session open pair. */
export function isSessionOpenFace(value: unknown): value is SessionOpenFace {
  if (value === null || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return typeof record.canOpenWorkspacePath === "function" && typeof record.openWorkspacePath === "function";
}

// ── Git commit lookup (dsh-git-explorer's namespace) ───────────────────────

/** One history commit the way `git log` spells it; `time` is Unix seconds. */
export interface GitCommitSummary {
  readonly hash: string;
  readonly author: string;
  readonly time: number;
  readonly subject: string;
}

/** The query answer narrowed to what a commit-matching surface reads. */
export type GitQueryOutcome =
  | { readonly ok: true; readonly page: { readonly commits: readonly GitCommitSummary[] } }
  | { readonly ok: false; readonly error: RemoteFailure };

/**
 * The one endpoint of `remote.gitExplorer` this panel consumes.
 *
 * The namespace belongs to another package, so only the structural surface is
 * declared here — same stance as the other cross-package faces above.
 */
export interface GitExplorerRemote {
  query(
    request: { readonly sessionId: string; readonly ref?: string; readonly limit?: number },
    signal?: AbortSignal,
  ): Promise<RemoteResult<GitQueryOutcome>>;
}

/** Whether a value structurally answers the gitExplorer query face. */
export function isGitExplorerFace(value: unknown): value is GitExplorerRemote {
  if (value === null || typeof value !== "object") return false;
  return typeof (value as Record<string, unknown>).query === "function";
}

// ── Session catalogue ──────────────────────────────────────────────────────

/** One catalogue row, projected for navigation surfaces. */
export interface SessionSummary {
  readonly id: string;
  readonly title?: string;
  /** Durable title, project basename, then id. */
  readonly displayTitle: string;
  readonly cwd?: string;
  readonly parentId?: string;
  /** Coarse durable origin; `subagent` rows are continuation addresses, not conversations. */
  readonly origin?: "subagent";
  readonly running: boolean;
  readonly blank: boolean;
  readonly updatedAt: number;
  /** Local ownership counts; the sidebar/workspace views mark the main view here. */
  readonly retainedBy?: { readonly mainView?: number };
  /** Per-session projection values the object layer carries; the fallback cell. */
  readonly projectionValues?: Readonly<Record<string, unknown>> | null;
}

export interface SessionListState {
  /** Host list order; every id has a matching `byId` row in the same snapshot. */
  readonly ids: readonly string[];
  readonly byId: Readonly<Record<string, SessionSummary | undefined>>;
  readonly phase?: string;
  /**
   * Per-session projection cells the host rides onto this snapshot — the same
   * container the sidebar's activity tint reads. Optional because the shape is
   * the host's: an absent or unreadable container reads as no readings.
   */
  readonly projectionsBySession?: Readonly<Record<string, ProjectionSnapshotWire | null | undefined>>;
}

/** One session's projection cell as the session list snapshot carries it. */
export interface ProjectionSnapshotWire {
  /** Projected values by key; absent until the host has produced them. */
  readonly values?: Readonly<Record<string, unknown>> | null;
  /** Settlement state; only `ready` cells may be trusted. */
  readonly state: string;
}

/** One session's face on the Host; the pair of verbs the panel drives directly. */
export interface SessionFace {
  cancel(): Promise<RemoteResult<unknown>>;
  rename(title: string): Promise<RemoteResult<unknown>>;
}

/** One retained generation; only `ready` settlement is observed by this plugin. */
export interface SessionReference {
  readonly sessionId: string;
  readonly binding: { readonly session: SessionFace };
  readonly ready: Promise<unknown>;
  release(): void;
}

export interface SessionsService {
  readonly list: Snapshot<SessionListState>;
  /**
   * Hold one reference through the callback. Commands and file discovery both
   * require the target session to be retained and its first history opened.
   */
  using<T>(
    target: string,
    options: { readonly source: string; readonly signal?: AbortSignal },
    operation: (reference: SessionReference) => T | Promise<T>,
  ): Promise<T>;
  /** The live Agent-scoped context for a retained generation, if any. */
  scope(id: string): unknown;
  /**
   * Create a session on the Host.
   *
   * A `workspaceId` attaches it to that workspace; a `cwd` alone leaves it
   * ungrouped. Passing both is a Host-side bad request.
   */
  create(options?: {
    readonly workspaceId?: string;
    readonly cwd?: string;
    readonly sessionId?: string;
    readonly agentPreset?: string;
  }): Promise<string>;
}

// ── Workspace catalogue and navigation ─────────────────────────────────────

export interface WorkspaceView {
  readonly workspaceId: string;
  /** Canonical host directory path. */
  readonly path: string;
  readonly title: string;
  /** Sessions accounted to this workspace, in manual order. */
  readonly sessionIds: readonly string[];
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface WorkspaceSnapshot {
  readonly items: readonly WorkspaceView[];
  /** Registry-global archive set: archived sessions appear in no session list. */
  readonly archivedSessionIds: readonly string[];
  readonly pinnedSessionIds: readonly string[];
  readonly state?: "idle" | "loading" | "error";
}

export interface WorkspacesService {
  readonly list: Snapshot<WorkspaceSnapshot>;
}

export interface UiWorkspaceService {
  /** Select a session and show its conversation; cross-workspace needs no extra step. */
  openSession(target: string): void;
  /**
   * Open a fresh conversation, reusing the current workspace's blank session.
   *
   * Synchronous and void by design: it navigates rather than returning an id, so
   * pressing it twice lands on the same blank.
   */
  startSession(workspaceId?: string, options?: { readonly agentPreset?: string }): void;
  /** Archive a session; a running one is refused unless `stopActivity` is set. */
  archiveSession(sessionId: string, options?: { readonly stopActivity?: boolean }): Promise<void>;
  /** Bring an archived session back to its list; idempotent on the host. */
  unarchiveSession(sessionId: string): Promise<void>;
  /** Fork a session without changing the selection; returns the child id. */
  forkSession(
    sessionId: string,
    onCreated?: (childId: string) => void,
    options?: { readonly allowMigration?: boolean },
  ): Promise<string>;
  pinSession(sessionId: string): Promise<void>;
  unpinSession(sessionId: string): Promise<void>;
}

// ── Composer input ─────────────────────────────────────────────────────────

/** Half-open `[start, end)` range in draft coordinates, guarded by the editor revision. */
export interface TokenSpan {
  readonly start: number;
  readonly end: number;
  readonly draftRev: number;
}

export interface InputState {
  readonly draft: string;
  readonly draftRev: number;
  readonly phase: string;
}

/** Per-session input facade owned by the conversation shell. */
export interface SessionInput {
  setDraft(text: string): void;
  insertText(text: string, span: TokenSpan): boolean;
  /** Surface a notice outside the submit machine; detached command results land here. */
  notify(level: "info" | "error", text: string): void;
  focus(): void;
  readonly state: Snapshot<InputState>;
}

/** Session-scope slot standard props this plugin uses to reach the live composer. */
export interface InputActions {
  captureInsertion(): TokenSpan;
  insertText(text: string, span: TokenSpan): boolean;
  setDraft(text: string): void;
}

export interface ConversationService {
  readonly input: { for(actx: unknown): SessionInput };
}

// ── Application shortcuts ──────────────────────────────────────────────────

export interface ShortcutBinding {
  readonly code: string;
  readonly secondCode?: string;
  readonly modifiers: readonly string[];
}

export interface NormalizedBinding {
  readonly code: string;
  readonly secondCode?: string;
  readonly modifiers: readonly ("control" | "alt" | "shift" | "meta")[];
}

export interface ShortcutCatalogEntry {
  readonly id: string;
  readonly label: string;
  /** Search aliases the owning command declared, such as `devtools`. */
  readonly aliases?: readonly string[];
  readonly keys: readonly string[];
  readonly binding: NormalizedBinding | null;
  readonly modified: boolean;
  readonly conflicts: readonly string[];
  readonly issue: string | null;
}

export interface ShortcutConfigSnapshot {
  readonly revision: unknown;
  readonly status: string;
  readonly usingDefaults: boolean;
}

export type ShortcutEdit =
  | { readonly type: "set"; readonly id: string; readonly binding: ShortcutBinding | null }
  | { readonly type: "reset"; readonly id: string }
  | { readonly type: "reset-all" };

export interface ShortcutSaveResult {
  readonly status: "saved" | "stale" | "unreadable" | "write-failed" | "not-ready" | "conflict";
}

export type ShortcutRegion = "page" | "editable" | "terminal";

export interface ShortcutContext {
  readonly source?: string;
  readonly region: ShortcutRegion;
  readonly modal: string | null;
  readonly target: Element | null;
}

export type ShortcutResolution =
  | { readonly status: "handled"; run(): void }
  | { readonly status: "blocked"; readonly reason: string }
  | { readonly status: "pass" };

export interface ShortcutCommand {
  readonly id: string;
  readonly label: () => string;
  readonly aliases: readonly string[];
  readonly defaults: Readonly<Partial<Record<string, ShortcutBinding>>>;
  readonly regions: readonly ShortcutRegion[];
  readonly modals: readonly string[];
  resolve(context: ShortcutContext): ShortcutResolution;
}

export interface ShortcutsService {
  readonly catalog: Snapshot<readonly ShortcutCatalogEntry[]>;
  readonly config: Snapshot<ShortcutConfigSnapshot>;
  /**
   * Which host the panel is running in. The matcher's Dead-key exception is a
   * web behaviour, so a caller that cannot tell the two apart would either
   * swallow a real chord or fire on a character gesture.
   */
  readonly runtime?: "desktop" | "web";
  readonly platform?: "macos" | "windows" | "linux";
  /**
   * Programmatic command execution. The service itself publishes no `invoke`;
   * the desktop menu bridge calls `registry.invoke` with the same context, so
   * that member is the supported seam for palette execution too.
   */
  readonly registry?: {
    invoke(id: string, context: ShortcutContext): void;
  };
  register(command: ShortcutCommand): Unsubscribe;
  describeBinding(binding: ShortcutBinding | null): {
    readonly binding: NormalizedBinding | null;
    readonly keys: readonly string[];
    readonly issue: string | null;
    readonly conflicts: readonly string[];
  };
  edit(edit: ShortcutEdit, revision: unknown): Promise<ShortcutSaveResult>;
}

// ── Slots and locale ───────────────────────────────────────────────────────

export interface SlotRegistration {
  readonly name: string;
  readonly id: string;
  readonly order?: number;
  readonly label?: string | (() => string);
}

/**
 * Bound action set of one slot-declared store seat.
 *
 * Only the verbs this plugin calls are declared. They are curried by the slot
 * framework (the draft is peeled), so a call site passes arguments only.
 */
export interface SlotSeatActions {
  open?(): void;
  openSection?(id: string): void;
  search?(query: string): void;
}

/** Declarative store seat carried by a slot registration. */
export interface SlotStoreDecl {
  create(): { readonly actions: SlotSeatActions };
}

/** One live registration row, as `slots.entries()` returns it. */
export interface SlotEntry {
  readonly options?: { readonly id?: string; readonly name?: string };
  readonly store?: SlotStoreDecl | (() => SlotStoreDecl);
}

export interface SlotService {
  /** Run `callback` for each lifetime of the slot declaration, disposing on re-declare. */
  inject(key: string, callback: () => Unsubscribe): Unsubscribe;
  register(registration: SlotRegistration, component: unknown): Unsubscribe;
  /**
   * Raw registration rows of one slot.
   *
   * The host pins `create()` of a few seats (the settings shell, the shortcuts
   * overlay) to the instance the application commands use, which is what makes
   * opening them reachable at all: neither has a service.
   */
  entries?(key: string): readonly SlotEntry[];
}

// ── Surface navigation ─────────────────────────────────────────────────────

/** Panel transitions exposed to plugins. Sidebar width itself stays private. */
export interface LayoutService {
  toggleSidebar(): void;
}

export interface ThemeService {
  getTheme(): {
    readonly preference: string;
    readonly active: { readonly id: string; readonly colorScheme: "light" | "dark" };
  };
  /** Persisted asynchronously; the argument is a theme id. */
  setTheme(id: string): void;
}

/**
 * The workbench's view seam, from `dsh-workbench-core`.
 *
 * `openView` is how one plugin hands another a place to land: the id names a
 * registered view and the focus string is that view's own protocol.
 */
export interface WorkbenchService {
  openView(id: string, focus?: string): boolean;
  /**
   * Open a view with its focus, or switch to it through the host's tab row when
   * the host has not handed out the capability. Absent on older builds.
   */
  openViewOrSwitch?(id: string, focus?: string): { readonly opened: boolean; readonly focused: boolean };
  /**
   * Focus hand-off for views the host gave no capability to: the target view
   * takes the request when it is on screen.
   */
  viewFocus?: {
    request(view: string, focus: string): void;
    take(view: string): string | undefined;
  };
}

/** Cross-plugin navigation to the Plugins main panel. */
export interface PluginNavigationService {
  openList(): void;
  openBundle(packageName: string): void;
}

/**
 * The right column: page tabs and resource tabs.
 *
 * `mounted` is the on-screen session, and it is what makes these commands
 * conditional: with a global panel in the main column (or no session at all)
 * every `openTab` and `openResource` call throws instead of doing nothing.
 */
export interface SidebarRightService {
  readonly mounted: Snapshot<string | undefined>;
  /**
   * Open a `dsh-resource://` address as a tab.
   *
   * Without `kind` the registry ranks the types whose globs and `canOpen`
   * accept the address; with it, that one type opens the address and its
   * `canOpen` still applies. An address no type will open throws, which is a
   * wiring mistake rather than a user error, so callers surface it as a notice.
   * Absent on older builds.
   */
  openResource?(address: string, options?: { readonly kind?: string; readonly params?: unknown }): void;
  openTab(kind: string, options?: { readonly params?: unknown }): void;
  toggleExpanded(): void;
  isExpanded(): boolean;
}

export interface LocaleService {
  getSnapshot(): { readonly active: string };
}

/** The Cordis context slice the runtime assembles against. */
export interface ClientContext {
  get<T>(name: string): T | undefined;
  provide?(name: string, service: unknown): Unsubscribe;
  inject(names: readonly string[], callback: (scope: ClientContext) => void): Unsubscribe;
  effect(callback: () => Unsubscribe, label?: string): Unsubscribe;
}
