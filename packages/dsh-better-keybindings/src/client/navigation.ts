/** Pure session and subagent navigation decisions. */

export type SessionDirection = "previous" | "next";

export interface SessionSummaryLike {
  readonly id: string;
  readonly parentId?: string;
  readonly origin?: "subagent" | string;
  readonly blank?: boolean;
}

export interface WorkspaceLike {
  readonly id: string;
  readonly sessionIds: readonly string[];
}

export interface SessionNavigationState {
  readonly currentSessionId?: string;
  readonly archivedSessionIds: readonly string[];
  readonly workspaces: readonly WorkspaceLike[];
  readonly sessions: Readonly<Record<string, SessionSummaryLike | undefined>>;
}

export interface SessionTarget {
  readonly workspaceId: string;
  readonly sessionId: string;
}

function eligibleSessions(
  workspace: WorkspaceLike,
  state: SessionNavigationState,
): readonly string[] {
  const archived = new Set(state.archivedSessionIds);
  return workspace.sessionIds.filter(sessionId => {
    if (archived.has(sessionId)) return false;
    const session = state.sessions[sessionId];
    if (session === undefined || session.origin === "subagent") return false;
    return session.blank !== true || sessionId === state.currentSessionId;
  });
}

function wrappedIndex(index: number, length: number): number {
  return (index + length) % length;
}

function adjacentWorkspaceTarget(
  state: SessionNavigationState,
  workspaceIndex: number,
  direction: SessionDirection,
): SessionTarget | null {
  const step = direction === "next" ? 1 : -1;
  for (let offset = 1; offset <= state.workspaces.length; offset += 1) {
    const index = wrappedIndex(workspaceIndex + step * offset, state.workspaces.length);
    const workspace = state.workspaces[index];
    if (workspace === undefined) continue;
    const sessions = eligibleSessions(workspace, state);
    const sessionId = sessions[0];
    if (sessionId !== undefined) return { workspaceId: workspace.id, sessionId };
  }
  return null;
}

/**
 * Resolve one visible-session navigation gesture.
 *
 * Normal navigation wraps within the current Workspace. The Ctrl variant first
 * returns to that Workspace's first Session; only from that first Session does it
 * cross to the first Session of the adjacent non-empty Workspace.
 */
export function navigateSession(
  state: SessionNavigationState,
  direction: SessionDirection,
  crossWorkspace: boolean,
): SessionTarget | null {
  if (state.workspaces.length === 0 || state.currentSessionId === undefined) return null;
  const workspaceIndex = state.workspaces.findIndex(workspace => workspace.sessionIds.includes(state.currentSessionId!));
  if (workspaceIndex < 0) return null;
  const workspace = state.workspaces[workspaceIndex];
  if (workspace === undefined) return null;
  const sessions = eligibleSessions(workspace, state);
  if (sessions.length === 0) return null;
  const currentIndex = sessions.indexOf(state.currentSessionId);

  if (crossWorkspace && (currentIndex <= 0 || currentIndex < 0)) {
    if (currentIndex === 0) return adjacentWorkspaceTarget(state, workspaceIndex, direction) ?? {
      workspaceId: workspace.id,
      sessionId: sessions[0]!,
    };
    return { workspaceId: workspace.id, sessionId: sessions[0]! };
  }

  const step = direction === "next" ? 1 : -1;
  const nextIndex = wrappedIndex((currentIndex < 0 ? 0 : currentIndex) + step, sessions.length);
  return { workspaceId: workspace.id, sessionId: sessions[nextIndex]! };
}

/** Return a direct parent id when the session is a child agent. */
export function parentSessionId(
  sessions: Readonly<Record<string, SessionSummaryLike | undefined>>,
  sessionId: string | undefined,
): string | undefined {
  if (sessionId === undefined) return undefined;
  const parent = sessions[sessionId]?.parentId;
  return typeof parent === "string" && parent !== "" ? parent : undefined;
}

/** Walk durable parent ids to the root session, guarding malformed cycles. */
export function rootSessionId(
  sessions: Readonly<Record<string, SessionSummaryLike | undefined>>,
  sessionId: string | undefined,
): string | undefined {
  if (sessionId === undefined) return undefined;
  let current = sessionId;
  const visited = new Set<string>();
  while (!visited.has(current)) {
    visited.add(current);
    const parent = parentSessionId(sessions, current);
    if (parent === undefined) return current;
    current = parent;
  }
  return current;
}

export type SubagentMode = "one-shot" | "continuable" | "unknown" | "external";

export interface SubagentEntryLike {
  readonly id: string;
  readonly mode: SubagentMode;
}

export interface SubagentNavigationState {
  readonly currentSessionId: string;
  readonly sessions: Readonly<Record<string, SessionSummaryLike | undefined>>;
  readonly catalogs: Readonly<Record<string, readonly SubagentEntryLike[] | undefined>>;
}

export interface SubagentTarget {
  readonly parentSessionId: string;
  readonly childSessionId: string;
  readonly mode: Exclude<SubagentMode, "external">;
}

/** Resolve the next/previous child in the current agent's visible catalog. */
export function nextSubagentTarget(
  state: SubagentNavigationState,
  direction: SessionDirection,
): SubagentTarget | null {
  const current = state.sessions[state.currentSessionId];
  const parentSessionId = current?.parentId ?? state.currentSessionId;
  const entries = (state.catalogs[parentSessionId] ?? []).filter(
    (entry): entry is SubagentEntryLike & { readonly mode: Exclude<SubagentMode, "external"> } => entry.mode !== "external",
  );
  if (entries.length === 0) return null;
  const currentIndex = entries.findIndex(entry => entry.id === state.currentSessionId);
  const targetIndex = currentIndex < 0
    ? direction === "next" ? 0 : entries.length - 1
    : wrappedIndex(currentIndex + (direction === "next" ? 1 : -1), entries.length);
  const target = entries[targetIndex]!;
  if (target.id === state.currentSessionId) return null;
  return { parentSessionId, childSessionId: target.id, mode: target.mode };
}
