import { describe, expect, it } from "vitest";

import {
  navigateSession,
  nextSubagentTarget,
  parentSessionId,
  rootSessionId,
  type SessionNavigationState,
  type SubagentNavigationState,
} from "../src/client/navigation.ts";

const state: SessionNavigationState = {
  currentSessionId: "b",
  archivedSessionIds: [],
  workspaces: [
    { id: "w1", sessionIds: ["a", "b"] },
    { id: "w2", sessionIds: ["c"] },
    { id: "w3", sessionIds: ["d", "e"] },
  ],
  sessions: {
    a: { id: "a" },
    b: { id: "b" },
    c: { id: "c" },
    d: { id: "d" },
    e: { id: "e" },
  },
};

describe("session navigation", () => {
  it("cycles through sessions in the current workspace", () => {
    expect(navigateSession(state, "next", false)?.sessionId).toBe("a");
    expect(navigateSession({ ...state, currentSessionId: "a" }, "previous", false)?.sessionId).toBe("b");
  });

  it("returns to the first session before crossing to an adjacent workspace", () => {
    expect(navigateSession(state, "next", true)).toEqual({ workspaceId: "w1", sessionId: "a" });
    expect(navigateSession({ ...state, currentSessionId: "a" }, "next", true)).toEqual({
      workspaceId: "w2",
      sessionId: "c",
    });
    expect(navigateSession({ ...state, currentSessionId: "a" }, "previous", true)).toEqual({
      workspaceId: "w3",
      sessionId: "d",
    });
  });

  it("skips empty workspaces and wraps the workspace list", () => {
    const withEmpty: SessionNavigationState = {
      ...state,
      currentSessionId: "a",
      workspaces: [
        { id: "w1", sessionIds: ["a"] },
        { id: "empty", sessionIds: [] },
      ],
    };
    expect(navigateSession(withEmpty, "next", true)).toEqual({ workspaceId: "w1", sessionId: "a" });
    expect(navigateSession({ ...withEmpty, workspaces: [
      { id: "w1", sessionIds: ["a"] },
      { id: "w2", sessionIds: ["b"] },
    ] }, "next", true)).toEqual({ workspaceId: "w2", sessionId: "b" });
  });

  it("does not choose archived, subagent, or unrelated blank sessions", () => {
    const filtered: SessionNavigationState = {
      currentSessionId: "a",
      archivedSessionIds: ["archived"],
      workspaces: [{ id: "w1", sessionIds: ["a", "archived", "child", "blank"] }],
      sessions: {
        a: { id: "a" },
        archived: { id: "archived" },
        child: { id: "child", origin: "subagent" },
        blank: { id: "blank", blank: true },
      },
    };
    expect(navigateSession(filtered, "next", false)).toEqual({ workspaceId: "w1", sessionId: "a" });
  });
});

const subagents: SubagentNavigationState = {
  currentSessionId: "child-b",
  sessions: {
    root: { id: "root" },
    "child-a": { id: "child-a", parentId: "root" },
    "child-b": { id: "child-b", parentId: "root" },
    "child-c": { id: "child-c", parentId: "root" },
  },
  catalogs: {
    root: [
      { id: "child-a", mode: "continuable" },
      { id: "child-b", mode: "one-shot" },
      { id: "child-c", mode: "unknown" },
    ],
  },
};

describe("subagent navigation", () => {
  it("cycles sibling agents and returns their durable address", () => {
    expect(nextSubagentTarget(subagents, "next")).toEqual({
      parentSessionId: "root",
      childSessionId: "child-c",
      mode: "unknown",
    });
    expect(nextSubagentTarget({ ...subagents, currentSessionId: "child-c" }, "next")).toEqual({
      parentSessionId: "root",
      childSessionId: "child-a",
      mode: "continuable",
    });
  });

  it("starts at the first or last child when the root session is active", () => {
    expect(nextSubagentTarget({ ...subagents, currentSessionId: "root" }, "next")?.childSessionId).toBe("child-a");
    expect(nextSubagentTarget({ ...subagents, currentSessionId: "root" }, "previous")?.childSessionId).toBe("child-c");
  });

  it("walks the parent chain to the direct parent or root", () => {
    expect(parentSessionId(subagents.sessions, "child-b")).toBe("root");
    expect(parentSessionId(subagents.sessions, "root")).toBeUndefined();
    expect(rootSessionId({
      root: { id: "root" },
      parent: { id: "parent", parentId: "root" },
      leaf: { id: "leaf", parentId: "parent" },
    }, "leaf")).toBe("root");
  });
});
