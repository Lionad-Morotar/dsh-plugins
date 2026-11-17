/** DOM and Client-service bridge for session and subagent navigation. */
import {
  navigateSession,
  nextSubagentTarget,
  parentSessionId,
  type SessionDirection,
  type SessionNavigationState,
  type SessionSummaryLike,
  type SubagentEntryLike,
  type SubagentNavigationState,
} from "./navigation.ts";

export interface SessionListSnapshotLike {
  readonly current?: string;
  readonly byId?: Readonly<Record<string, SessionSummaryLike | undefined>>;
  readonly projectionsBySession?: Readonly<Record<string, ProjectionSnapshotLike | undefined>>;
}

interface ProjectionSnapshotLike {
  readonly values?: { readonly subagentCatalog?: readonly SubagentEntryLike[] };
}

export interface SessionsLike {
  readonly list?: { getSnapshot?(): SessionListSnapshotLike };
  subagentAddress?(sessionId: string): {
    readonly parentSessionId: string;
    readonly childSessionId: string;
    readonly mode: "one-shot" | "continuable" | "unknown";
  } | undefined;
}

interface WorkspaceViewLike {
  readonly workspaceId: string;
  readonly sessionIds: readonly string[];
}

export interface WorkspacesLike {
  readonly list?: {
    getSnapshot?(): {
      readonly items?: readonly WorkspaceViewLike[];
      readonly archivedSessionIds?: readonly string[];
    }
  };
}

export interface UiWorkspaceLike {
  openSession(target: string | {
    readonly parentSessionId: string;
    readonly childSessionId: string;
    readonly mode: "one-shot" | "continuable" | "unknown";
  }): void;
}

export interface NavigationRuntimeDeps {
  readonly document?: Document;
  readonly currentSessionId: () => string | undefined;
  readonly sessions?: SessionsLike;
  readonly workspaces?: WorkspacesLike;
  readonly uiWorkspace?: UiWorkspaceLike;
}

export interface NavigationRuntime {
  navigateSession(direction: SessionDirection, crossWorkspace: boolean): boolean;
  openSubagentPanel(): boolean;
  moveSubagent(direction: SessionDirection): boolean;
  goParent(root: boolean): boolean;
  isSubagentPanelOpen(): boolean;
  cancelSubagentReopen(): void;
  /** Show or hide the Session's change-request tab through its header button. */
  toggleForgePanel(): boolean;
  dispose(): void;
}

const SESSION_ROW_SELECTOR = '[data-row-key^="session:"]';
const SUBAGENT_PANEL_SELECTOR = "[data-subagent-panel]";
const SUBAGENT_TRIGGER_SELECTOR = '[data-subagent-action] button[aria-haspopup="dialog"]';
const FORGE_HEADER_SELECTOR = "[data-forge-header]";
const PANEL_REOPEN_MAX_ATTEMPTS = 313; // roughly five seconds, at 16 ms intervals

const subagentHostEvents = new WeakSet<Event>();

/** Let our synthetic keys reach the host instead of our own capture listener. */
export function isSubagentHostEvent(event: Event): boolean {
  return subagentHostEvents.has(event);
}

function dispatchSubagentHostEvent(target: EventTarget, event: Event): void {
  subagentHostEvents.add(event);
  try {
    target.dispatchEvent(event);
  } finally {
    subagentHostEvents.delete(event);
  }
}

function sessionIdFromRow(row: Element): string | undefined {
  const key = row.getAttribute("data-row-key");
  return key?.startsWith("session:") ? key.slice("session:".length) : undefined;
}

function visible(element: Element): boolean {
  if (element.nodeType !== 1 || !element.isConnected) return false;
  if (element.closest("[inert], [aria-hidden=\"true\"]") !== null) return false;
  const style = element.ownerDocument.defaultView?.getComputedStyle(element);
  if (style?.display === "none" || style?.visibility === "hidden") return false;
  // The host only renders these triggers when mounted. Connected elements with
  // zero layout rects are still usable in headless/jsdom tests and during the
  // first layout frame; display/visibility are the meaningful hidden states.
  return true;
}

function sessionRow(document: Document, sessionId: string): HTMLElement | undefined {
  for (const row of document.querySelectorAll(SESSION_ROW_SELECTOR)) {
    if (sessionIdFromRow(row) !== sessionId) continue;
    if (row.hasAttribute("aria-description")) continue;
    if (!visible(row)) continue;
    return row as HTMLElement;
  }
  return undefined;
}

function workspaceRow(document: Document, workspaceId: string): HTMLElement | undefined {
  for (const row of document.querySelectorAll('[data-row-key^="workspace:"]')) {
    if (row.getAttribute("data-row-key") !== `workspace:${workspaceId}`) continue;
    return row.nodeType === 1 ? row as HTMLElement : undefined;
  }
  return undefined;
}

function readSessionState(deps: NavigationRuntimeDeps): SessionNavigationState | null {
  const currentSessionId = deps.currentSessionId();
  if (currentSessionId === undefined) return null;
  const sessionSnapshot = deps.sessions?.list?.getSnapshot?.() ?? {};
  const workspaceSnapshot = deps.workspaces?.list?.getSnapshot?.() ?? {};
  const workspaces = workspaceSnapshot.items ?? [];
  if (workspaces.length === 0) return null;
  return {
    currentSessionId,
    archivedSessionIds: workspaceSnapshot.archivedSessionIds ?? [],
    workspaces: workspaces.map(workspace => ({ id: workspace.workspaceId, sessionIds: workspace.sessionIds })),
    sessions: sessionSnapshot.byId ?? {},
  };
}

function stateWithRenderedOrder(
  document: Document | undefined,
  state: SessionNavigationState,
): SessionNavigationState {
  if (document === undefined) return state;
  const workspaceBySession = new Map<string, string>();
  for (const workspace of state.workspaces) {
    for (const sessionId of workspace.sessionIds) workspaceBySession.set(sessionId, workspace.id);
  }
  const rendered = new Map<string, string[]>();
  for (const row of document.querySelectorAll(SESSION_ROW_SELECTOR)) {
    const sessionId = sessionIdFromRow(row);
    const workspaceId = sessionId === undefined ? undefined : workspaceBySession.get(sessionId);
    if (sessionId === undefined || workspaceId === undefined || row.hasAttribute("aria-description") || !visible(row)) continue;
    const ids = rendered.get(workspaceId);
    if (ids === undefined) rendered.set(workspaceId, [sessionId]);
    else ids.push(sessionId);
  }
  if (rendered.size === 0) return state;
  return {
    ...state,
    workspaces: state.workspaces.map(workspace => ({
      ...workspace,
      sessionIds: (() => {
        const visibleIds = rendered.get(workspace.id);
        if (visibleIds === undefined) return workspace.sessionIds;
        const seen = new Set(visibleIds);
        return [...visibleIds, ...workspace.sessionIds.filter(sessionId => !seen.has(sessionId))];
      })(),
    })),
  };
}

function readSubagentState(
  deps: NavigationRuntimeDeps,
  currentSessionIdOverride?: string,
): SubagentNavigationState | null {
  const currentSessionId = currentSessionIdOverride ?? deps.currentSessionId();
  if (currentSessionId === undefined) return null;
  const snapshot = deps.sessions?.list?.getSnapshot?.() ?? {};
  const summaries: Record<string, SessionSummaryLike | undefined> = { ...(snapshot.byId ?? {}) };
  const address = deps.sessions?.subagentAddress?.(currentSessionId);
  if (address !== undefined) {
    summaries[currentSessionId] = {
      ...(summaries[currentSessionId] ?? { id: currentSessionId }),
      id: currentSessionId,
      parentId: address.parentSessionId,
      origin: "subagent",
    };
  }
  const catalogs: Record<string, readonly SubagentEntryLike[] | undefined> = {};
  for (const [sessionId, projection] of Object.entries(snapshot.projectionsBySession ?? {})) {
    catalogs[sessionId] = projection?.values?.subagentCatalog;
  }
  return { currentSessionId, sessions: summaries, catalogs };
}

function keyboardEvent(document: Document, key: string): KeyboardEvent | undefined {
  const Keyboard = document.defaultView?.KeyboardEvent;
  return Keyboard === undefined
    ? undefined
    : new Keyboard("keydown", { key, bubbles: true, cancelable: true });
}

function nextPanelTreeItem(document: Document, direction: SessionDirection): HTMLElement | undefined {
  const panel = document.querySelector(SUBAGENT_PANEL_SELECTOR);
  if (panel === null) return undefined;
  const items = [...panel.querySelectorAll('[role="treeitem"]')]
    .filter(element => element.getAttribute("aria-disabled") !== "true" && visible(element))
    .map(element => element as HTMLElement);
  if (items.length === 0) return undefined;
  const current = items.find(item => item.getAttribute("aria-current") === "true")
    ?? items.find(item => item === document.activeElement);
  const currentIndex = current === undefined ? -1 : items.indexOf(current);
  const targetIndex = currentIndex < 0
    ? direction === "next" ? 0 : items.length - 1
    : (currentIndex + (direction === "next" ? 1 : -1) + items.length) % items.length;
  const target = items[targetIndex];
  return target === current ? undefined : target;
}

function rootWithService(
  deps: NavigationRuntimeDeps,
  sessions: Readonly<Record<string, SessionSummaryLike | undefined>>,
  sessionId: string | undefined,
): string | undefined {
  if (sessionId === undefined) return undefined;
  let current = sessionId;
  const visited = new Set<string>();
  while (!visited.has(current)) {
    visited.add(current);
    const parent = parentSessionId(sessions, current)
      ?? deps.sessions?.subagentAddress?.(current)?.parentSessionId;
    if (parent === undefined) return current;
    current = parent;
  }
  return current;
}

/**
 * Build the navigation bridge. The service faces are optional so the original
 * caret/page-key repair still mounts on older or partial hosts.
 */
export function createNavigationRuntime(deps: NavigationRuntimeDeps): NavigationRuntime {
  const document = deps.document;
  const timers = new Set<ReturnType<typeof setTimeout>>();

  const schedule = (callback: () => void): void => {
    const timer = globalThis.setTimeout(() => {
      timers.delete(timer);
      callback();
    }, 16);
    timers.add(timer);
  };

  let pendingSubagentSessionId: string | undefined;
  let reopenPending = false;
  let reopenRequested = false;
  let reopenGeneration = 0;
  let latePanelObserver: MutationObserver | undefined;
  let latePanelTimer: ReturnType<typeof setTimeout> | undefined;
  let latePanelGeneration = 0;

  const isPanelMounted = (): boolean => document?.querySelector(SUBAGENT_PANEL_SELECTOR) != null;
  // Treat the short unmount/remount window as active so held arrows keep
  // targeting the logical agent instead of falling through to page scrolling.
  const isSubagentPanelOpen = (): boolean => isPanelMounted() || reopenPending;

  const requestSubagentPanelOpen = (): boolean => {
    if (document === undefined) return false;
    if (isPanelMounted()) return true;
    const triggers = [...document.querySelectorAll(SUBAGENT_TRIGGER_SELECTOR)]
      .filter(element => visible(element));
    const trigger = triggers[0];
    if (trigger === undefined || trigger.nodeType !== 1) return false;
    const button = trigger as HTMLButtonElement;
    const event = keyboardEvent(document, "ArrowDown");
    if (event === undefined) button.click();
    else dispatchSubagentHostEvent(button, event);
    return true;
  };

  const reopenSubagentPanel = (): void => {
    if (document === undefined || reopenPending) return;
    reopenPending = true;
    const generation = ++reopenGeneration;
    // `openSession()` updates selection before React unmounts the old portal.
    // Capture that portal and wait for it to disappear; checking immediately
    // would mistake the old panel for the new one and skip the reopen entirely.
    const previousPanel = document.querySelector(SUBAGENT_PANEL_SELECTOR);
    let attempts = 0;
    const finish = (): void => {
      if (generation !== reopenGeneration) return;
      reopenPending = false;
      reopenRequested = false;
    };
    const retry = (): void => {
      if (generation !== reopenGeneration) return;
      if (attempts++ >= PANEL_REOPEN_MAX_ATTEMPTS) {
        finish();
        return;
      }
      if (previousPanel?.isConnected) {
        // If the host keeps the same portal alive, it already preserved the
        // panel; otherwise this loop waits for its eventual unmount.
        schedule(retry);
        return;
      }
      if (isPanelMounted()) {
        finish();
        return;
      }
      if (requestSubagentPanelOpen()) reopenRequested = true;
      if (isPanelMounted()) finish();
      else schedule(retry);
    };
    schedule(retry);
  };

  const closeSubagentPanel = (): boolean => {
    if (document === undefined || !isPanelMounted()) return false;
    const event = keyboardEvent(document, "Escape");
    if (event === undefined) return false;
    dispatchSubagentHostEvent(document, event);
    return true;
  };

  const stopLatePanelDismissal = (): void => {
    latePanelGeneration += 1;
    latePanelObserver?.disconnect();
    latePanelObserver = undefined;
    if (latePanelTimer !== undefined) globalThis.clearTimeout(latePanelTimer);
    latePanelTimer = undefined;
  };

  const cancelSubagentReopen = (): void => {
    const openingInFlight = reopenPending && reopenRequested && !isPanelMounted();
    reopenGeneration += 1;
    reopenPending = false;
    reopenRequested = false;
    pendingSubagentSessionId = undefined;
    stopLatePanelDismissal();
    if (!openingInFlight || document === undefined) return;

    // The host may already have queued a render before Escape arrived. If it
    // mounts after dismissal, give that newly mounted panel the same Escape.
    const Observer = document.defaultView?.MutationObserver;
    if (Observer === undefined) return;
    const generation = latePanelGeneration;
    latePanelObserver = new Observer(() => {
      const panel = document.querySelector(SUBAGENT_PANEL_SELECTOR);
      if (panel === null) return;
      latePanelObserver?.disconnect();
      latePanelObserver = undefined;
      const dismiss = (): void => {
        if (generation !== latePanelGeneration) return;
        if (!panel.isConnected) {
          stopLatePanelDismissal();
          return;
        }
        closeSubagentPanel();
        // The host installs its Escape handler after committing the panel.
        // Retry until its close has committed or the bounded watch expires.
        schedule(dismiss);
      };
      schedule(dismiss);
    });
    latePanelObserver.observe(document.documentElement, { childList: true, subtree: true });
    latePanelTimer = globalThis.setTimeout(stopLatePanelDismissal, PANEL_REOPEN_MAX_ATTEMPTS * 16);
  };

  const onPanelSelect = (event: MouseEvent): void => {
    const target = event.target as Element | null;
    if (event.defaultPrevented || typeof target?.closest !== "function") return;
    if (target.closest(SUBAGENT_TRIGGER_SELECTOR) !== null) {
      stopLatePanelDismissal();
      return;
    }
    const row = target.closest('[role="treeitem"]');
    const panel = document?.querySelector(SUBAGENT_PANEL_SELECTOR);
    if (row === null || panel == null || !panel.contains(row) || row.getAttribute("aria-disabled") === "true") return;
    const button = target.closest("button");
    if (button !== null && row.contains(button)) return;
    pendingSubagentSessionId = undefined;
    reopenSubagentPanel();
  };
  document?.addEventListener("click", onPanelSelect, true);

  const activateSession = (workspaceId: string, sessionId: string): void => {
    if (document !== undefined) {
      const row = sessionRow(document, sessionId);
      if (row !== undefined) {
        row.scrollIntoView?.({ block: "nearest" });
        row.click();
        return;
      }
      const group = workspaceRow(document, workspaceId);
      if (group?.getAttribute("aria-expanded") !== "true") group?.click();
    }
    deps.uiWorkspace?.openSession(sessionId);
    if (document !== undefined) {
      schedule(() => {
        const row = sessionRow(document, sessionId);
        row?.scrollIntoView?.({ block: "nearest" });
        row?.click();
      });
    }
  };

  return {
    navigateSession(direction, crossWorkspace): boolean {
      const state = readSessionState(deps);
      if (state === null || deps.uiWorkspace === undefined) return false;
      const navigationState = stateWithRenderedOrder(document, state);
      const target = navigateSession(navigationState, direction, crossWorkspace);
      if (target === null) return false;
      if (target.sessionId === state.currentSessionId) return true;
      activateSession(target.workspaceId, target.sessionId);
      return true;
    },

    openSubagentPanel(): boolean {
      if (document === undefined) return false;
      stopLatePanelDismissal();
      if (isPanelMounted() || reopenPending) return true;
      pendingSubagentSessionId = undefined;
      return requestSubagentPanelOpen();
    },

    /**
     * Click the change-request panel's own header entry.
     *
     * The forge bundle owns the tab's lifetime: the entry hides the tab when it
     * is visible and opens or reveals it otherwise, and it is the only surface
     * that exists exactly when the panel has something to show. Calling the
     * bundle's private tab kind instead would copy its identity and still have
     * to reproduce the visible/hidden decision, so the shortcut takes the same
     * path a pointer takes and stays out of the panel's state.
     */
    toggleForgePanel(): boolean {
      if (document === undefined) return false;
      const button = document.querySelector(FORGE_HEADER_SELECTOR) as HTMLElement | null;
      if (button === null || !visible(button)) return false;
      button.click();
      return true;
    },

    moveSubagent(direction): boolean {
      if (!isSubagentPanelOpen() || deps.uiWorkspace === undefined) return false;
      // A session switch is in flight. Consume held arrows while the old tree
      // is still mounted, otherwise repeats would click the old row again. A
      // service-only fallback without tree rows can keep cycling logically.
      const panelHasTree = document?.querySelector(`${SUBAGENT_PANEL_SELECTOR} [role="treeitem"]`) != null;
      if (reopenPending && (!isPanelMounted() || panelHasTree)) return true;
      if (document !== undefined) {
        const row = nextPanelTreeItem(document, direction);
        if (row !== undefined) {
          pendingSubagentSessionId = undefined;
          row.scrollIntoView?.({ block: "nearest" });
          row.click();
          reopenSubagentPanel();
          return true;
        }
      }
      const state = readSubagentState(deps, pendingSubagentSessionId);
      if (state === null) return false;
      const target = nextSubagentTarget(state, direction);
      if (target === null) return false;
      pendingSubagentSessionId = target.childSessionId;
      deps.uiWorkspace.openSession(target);
      reopenSubagentPanel();
      return true;
    },

    goParent(root): boolean {
      if (deps.uiWorkspace === undefined) return false;
      const currentSessionId = pendingSubagentSessionId ?? deps.currentSessionId();
      const snapshot = deps.sessions?.list?.getSnapshot?.() ?? {};
      const summaries = snapshot.byId ?? {};
      const directParent = parentSessionId(summaries, currentSessionId)
        ?? deps.sessions?.subagentAddress?.(currentSessionId ?? "")?.parentSessionId;
      const target = root ? rootWithService(deps, summaries, currentSessionId) : directParent;
      if (target === undefined || target === currentSessionId) return false;
      const panelWasOpen = isPanelMounted() || reopenPending;
      cancelSubagentReopen();
      if (panelWasOpen) closeSubagentPanel();
      deps.uiWorkspace.openSession(target);
      return true;
    },

    isSubagentPanelOpen,
    cancelSubagentReopen,

    dispose(): void {
      cancelSubagentReopen();
      stopLatePanelDismissal();
      document?.removeEventListener("click", onPanelSelect, true);
      for (const timer of timers) globalThis.clearTimeout(timer);
      timers.clear();
    },
  };
}
