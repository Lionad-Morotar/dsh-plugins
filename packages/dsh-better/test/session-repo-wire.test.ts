/**
 * The two seams the header prefix is built on, pinned where they fail quietly.
 *
 * The label reads host stores this package does not own, and the click goes
 * through another plugin's menu to reach another plugin's dialog. Both are
 * tolerant code by design, which is exactly why they need cases: a store that
 * moved, a menu row that was renamed, a rename the host refuses — each of those
 * has to end in "no label" or "no dialog" rather than in a header labelled with
 * somebody else's repository or a click that opens the wrong dialog.
 */
import { describe, expect, it, vi } from "vitest";

import {
  requestSessionRenameViaMenu,
  sessionRepoDepsOf,
} from "../src/client/session-repo-wire.ts";

/** One session row as the test drives it. */
interface RowOptions {
  readonly cwd?: string;
  readonly displayTitle?: string;
}

/** One workspace row as the test drives it. */
interface WorkspaceOptions {
  readonly path: string;
  readonly sessionIds: readonly string[];
}

/** Everything a test may put behind the client context. */
interface ContextOptions {
  /** Session the shell reports as open; `null` for none. */
  readonly selection?: string | null;
  readonly sessions?: Readonly<Record<string, RowOptions>>;
  readonly workspaces?: readonly WorkspaceOptions[];
  readonly home?: string;
  readonly contextMenus?: unknown;
  /** How many subscribers the two stores report, for the observe case. */
  readonly track?: { subscribed: number; unsubscribed: number };
}

/** A client context stand-in exposing exactly the services this module reads. */
function context(options: ContextOptions = {}): unknown {
  const selection = options.selection === undefined ? "s1" : options.selection;
  const track = options.track;
  const observable = <T>(value: T) => ({
    getSnapshot: () => value,
    subscribe: () => {
      if (track !== undefined) track.subscribed += 1;
      return () => {
        if (track !== undefined) track.unsubscribed += 1;
      };
    },
  });
  const services: Record<string, unknown> = {
    uiSession: { adapter: { current: { getSnapshot: () => (selection === null ? {} : { key: selection }) } } },
    sessions: { list: observable({ byId: options.sessions ?? {} }) },
    workspaces: { list: observable({ items: options.workspaces ?? [] }) },
    remote: { $host: { home: options.home } },
  };
  if (options.contextMenus !== undefined) services.contextMenus = options.contextMenus;
  return { get: (name: string) => services[name] };
}

/** One resolved menu row, in the shape the context menu service publishes. */
function menuRow(overrides: Readonly<Record<string, unknown>> = {}): Readonly<Record<string, unknown>> {
  return { id: "session.rename/rename", label: "重命名", commandId: "session.rename", ...overrides };
}

/** The context menu service, resolving to a fixed set of rows. */
function menusWith(rows: readonly Readonly<Record<string, unknown>>[], onSelect?: (id: string) => void): {
  readonly resolve: ReturnType<typeof vi.fn>;
  readonly dispose: ReturnType<typeof vi.fn>;
} {
  const dispose = vi.fn();
  return {
    dispose,
    resolve: vi.fn(() => ({
      ready: Promise.resolve(),
      source: { getSnapshot: () => rows },
      select: (id: string) => { onSelect?.(id) },
      dispose,
    })),
  };
}

describe("requestSessionRenameViaMenu", () => {
  it("runs the shipped rename row", async () => {
    const selected: string[] = [];
    const menus = menusWith([menuRow()], id => selected.push(id));
    await expect(requestSessionRenameViaMenu(context({ contextMenus: menus }), "s1", "会话标题"))
      .resolves.toBe(true);
    expect(selected).toEqual(["session.rename/rename"]);
    expect(menus.dispose).toHaveBeenCalled();
  });

  it("hands the row the raw title, never a decorated one", async () => {
    const menus = menusWith([menuRow()]);
    await requestSessionRenameViaMenu(context({ contextMenus: menus }), "s1", "会话标题");
    expect(menus.resolve).toHaveBeenCalledWith({
      kind: "session",
      value: { sessionId: "s1", displayTitle: "会话标题" },
    });
  });

  it("finds the row by its id when the host publishes no command id", async () => {
    const selected: string[] = [];
    const menus = menusWith([{ id: "session.rename/rename", label: "重命名" }], id => selected.push(id));
    await expect(requestSessionRenameViaMenu(context({ contextMenus: menus }), "s1", "t")).resolves.toBe(true);
    expect(selected).toEqual(["session.rename/rename"]);
  });

  it("skips a disabled row", async () => {
    const selected: string[] = [];
    const menus = menusWith([menuRow({ disabled: true })], id => selected.push(id));
    await expect(requestSessionRenameViaMenu(context({ contextMenus: menus }), "s1", "t")).resolves.toBe(false);
    expect(selected).toEqual([]);
  });

  it("answers no when this host has no menu service", async () => {
    await expect(requestSessionRenameViaMenu(context(), "s1", "t")).resolves.toBe(false);
  });

  it("answers no when the menu resolves no rows", async () => {
    const menus = menusWith([]);
    await expect(requestSessionRenameViaMenu(context({ contextMenus: menus }), "s1", "t")).resolves.toBe(false);
    expect(menus.dispose).toHaveBeenCalled();
  });

  it("answers no when resolution throws", async () => {
    const menus = { resolve: () => { throw new Error("registry disposed") } };
    await expect(requestSessionRenameViaMenu(context({ contextMenus: menus }), "s1", "t")).resolves.toBe(false);
  });

  it("answers no when the selection is refused", async () => {
    const menus = {
      resolve: () => ({
        ready: Promise.resolve(),
        source: { getSnapshot: () => [menuRow()] },
        select: () => { throw new Error("withdrawn") },
        dispose: vi.fn(),
      }),
    };
    await expect(requestSessionRenameViaMenu(context({ contextMenus: menus }), "s1", "t")).resolves.toBe(false);
  });
});

describe("sessionRepoDepsOf", () => {
  it("reads the open session from the mounted selection", () => {
    expect(sessionRepoDepsOf(context({ selection: "s9", sessions: {} })).sessionId()).toBe("s9");
    expect(sessionRepoDepsOf(context({ selection: null, sessions: {} })).sessionId()).toBeUndefined();
  });

  it("names the session's own directory", () => {
    const deps = sessionRepoDepsOf(context({
      sessions: { s1: { cwd: "/Users/someone/GL/dsh-plugins", displayTitle: "会话标题" } },
      workspaces: [{ path: "/Users/someone/GL/other", sessionIds: ["s1"] }],
    }));
    expect(deps.repoOf("s1")).toBe("dsh-plugins");
    expect(deps.titleOf("s1")).toBe("会话标题");
  });

  it("falls back to the Workspace the session belongs to", () => {
    const deps = sessionRepoDepsOf(context({
      sessions: { s1: { displayTitle: "会话标题" } },
      workspaces: [{ path: "/Users/someone/GL/dsh-plugins/", sessionIds: ["s1"] }],
    }));
    expect(deps.repoOf("s1")).toBe("dsh-plugins");
  });

  it("ignores a Workspace that does not list this session", () => {
    const deps = sessionRepoDepsOf(context({
      sessions: { s1: { displayTitle: "会话标题" } },
      workspaces: [{ path: "/Users/someone/GL/dsh-plugins", sessionIds: ["s2"] }],
    }));
    expect(deps.repoOf("s1")).toBeUndefined();
  });

  it("prints the home directory as the host's own abbreviation", () => {
    const deps = sessionRepoDepsOf(context({
      sessions: { s1: { cwd: "/Users/someone" } },
      home: "/Users/someone",
    }));
    expect(deps.repoOf("s1")).toBe("~");
  });

  it("says nothing for a session the host list has not filled in yet", () => {
    const deps = sessionRepoDepsOf(context({ sessions: {} }));
    expect(deps.repoOf("s1")).toBeUndefined();
    expect(deps.titleOf("s1")).toBeUndefined();
  });

  it("subscribes both stores and releases them on teardown", () => {
    const track = { subscribed: 0, unsubscribed: 0 };
    const deps = sessionRepoDepsOf(context({ track, sessions: {}, workspaces: [] }));
    const detach = deps.observe?.(() => undefined);
    expect(track.subscribed).toBe(2);
    detach?.();
    expect(track.unsubscribed).toBe(2);
  });

  it("survives a host with no stores at all", () => {
    const deps = sessionRepoDepsOf({ get: () => undefined });
    expect(deps.sessionId()).toBeUndefined();
    expect(deps.repoOf("s1")).toBeUndefined();
    // The observed channel must still hand back a callable teardown.
    expect(typeof deps.observe?.(() => undefined)).toBe("function");
  });
});
