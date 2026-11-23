import { describe, expect, it } from "vitest";

import { rankRows } from "../src/client/ranking.ts";

import { CATALOG, PANEL_COMMAND_IDS, availableCatalog, type ActionContext, type AvailabilityOptions } from "../src/client/catalog.ts";
import { copyFor } from "../src/client/copy.ts";
import { catalogRows, withConfirmLabel } from "../src/client/rows.ts";

/** Availability is a pure solve, so every state is one literal away. */
const idle: ActionContext = {
  hasSession: true,
  sessionRunning: false,
  hasCwd: true,
  sessionSurface: true,
};

const noSession: ActionContext = {
  hasSession: false,
  sessionRunning: false,
  hasCwd: false,
  sessionSurface: false,
};

const options = { seatSurfaces: true, hostCommands: new Set(["rename"]) };

function ids(context: ActionContext, overrides: Partial<AvailabilityOptions> = {}): readonly string[] {
  return availableCatalog(context, { ...options, ...overrides }).map(entry => entry.id);
}

describe("availableCatalog", () => {
  it("keeps only the session-free rows when nothing is on screen", () => {
    expect(ids(noSession)).toEqual([
      "panel.navigate",
      "panel.commands",
      "panel.switch",
      "panel.recent",
      "panel.reload",
      "workspace.add",
      "session.newInWorkspace",
      "navigate.plugins",
      "navigate.settings",
      "navigate.shortcuts",
      "view.sidebar",
      "view.theme",
    ]);
  });

  it("adds the session lifecycle rows once a session is on screen", () => {
    const listed = ids(idle);
    expect(listed).toContain("session.newUngrouped");
    expect(listed).toContain("session.rename");
    expect(listed).toContain("session.copyId");
    expect(listed).toContain("session.archive");
    expect(listed).toContain("session.fork");
    expect(listed).toContain("session.pin");
    expect(listed).not.toContain("session.cancel");
  });

  it("offers interrupt only while the session is producing output", () => {
    expect(ids({ ...idle, sessionRunning: true })).toContain("session.cancel");
  });

  it("hides ungrouped creation when the session has no directory", () => {
    expect(ids({ ...idle, hasCwd: false })).not.toContain("session.newUngrouped");
  });

  it("hides the right-column rows when no session surface is mounted", () => {
    const listed = ids({ ...idle, sessionSurface: false });
    expect(listed).not.toContain("view.files");
    expect(listed).not.toContain("view.terminal");
    expect(listed).not.toContain("view.browser");
  });

  it("drops the seat-backed rows when the switch is off", () => {
    const listed = ids(idle, { seatSurfaces: false });
    expect(listed).not.toContain("navigate.settings");
    expect(listed).not.toContain("navigate.shortcuts");
    // The rest of the catalogue is unaffected.
    expect(listed).toContain("navigate.plugins");
  });

  it("lists rename only when the host actually offers the command", () => {
    expect(ids(idle, { hostCommands: new Set() })).not.toContain("session.rename");
    expect(ids(idle, { hostCommands: undefined })).not.toContain("session.rename");
  });

  it("keeps the editorial order: panel, workspace, session, navigation, view", () => {
    const listed = ids({ ...idle, sessionRunning: true });
    const categoryOf = new Map(CATALOG.map(entry => [entry.id, entry.category]));
    const order = [...new Set(listed.map(id => categoryOf.get(id)))];
    expect(order).toEqual(["panel", "workspace", "session", "navigate", "view"]);
  });
});

describe("app.quit", () => {
  it("stays absent until the option says the host can quit", () => {
    expect(ids(idle)).not.toContain("app.quit");
    expect(ids(noSession)).not.toContain("app.quit");
  });

  it("shows up with no session on screen once the option is on", () => {
    const listed = ids(noSession, { hostShutdown: true });
    expect(listed).toContain("app.quit");
    // It closes the panel category, after every row that acts on the panel itself.
    expect(listed.indexOf("app.quit")).toBe(listed.indexOf("panel.reload") + 1);
  });

  it("speaks the confirmation wording while armed, the plain label otherwise", () => {
    const zh = copyFor("zh");
    const entries = availableCatalog(noSession, { seatSurfaces: true, hostShutdown: true });
    const rows = catalogRows(zh, entries, new Map());
    const plain = rows.find(row => row.action.kind === "request-shutdown");
    expect(plain?.label).toBe("面板：关闭 DSH");
    // The label is Chinese, so the English verbs a reader types ride as aliases.
    for (const query of ["close", "quit", "exit"]) {
      const matched = rankRows(rows, query).filter(row => row.action.kind === "request-shutdown");
      expect(matched, query).toHaveLength(1);
    }
    const armed = withConfirmLabel(rows, true, zh).find(row => row.action.kind === "request-shutdown");
    expect(armed?.label).toBe(zh.confirmQuit);
    // Disarming drops the wording; untouched rows come back as the same array.
    expect(withConfirmLabel(rows, false, zh)).toBe(rows);
  });
});

describe("catalogue shortcut declarations", () => {
  it("binds the new-session row to the host's own new-session command", () => {
    const entry = CATALOG.find(item => item.id === "session.newInWorkspace");
    expect(entry?.shortcutId).toBe("session.new");
  });

  it("owns the recent mode's command id", () => {
    expect(PANEL_COMMAND_IDS.recent).toBe("command-panel.recent");
  });
});

describe("panel.recent", () => {
  it("opens the recent mode from the panel category", () => {
    const entry = CATALOG.find(item => item.id === "panel.recent");
    expect(entry).toMatchObject({
      category: "panel",
      action: { kind: "open-mode", mode: "recent" },
      shortcutId: "command-panel.recent",
    });
    expect(ids(noSession)).toContain("panel.recent");
  });
});

describe("panel.reload", () => {
  /** The panel's own reload row, built the way command mode builds it. */
  function reloadRows() {
    const zh = copyFor("zh");
    return catalogRows(zh, availableCatalog(noSession, { seatSurfaces: true }), new Map());
  }

  it("lists a reload row that answers to both the English verb and the Chinese words", () => {
    const entry = CATALOG.find(item => item.id === "panel.reload");
    expect(entry).toMatchObject({
      category: "panel",
      action: { kind: "reload-page" },
    });
    expect(entry?.aliases).toEqual(expect.arrayContaining(["reload", "重载", "刷新"]));

    const rows = reloadRows();
    const row = rows.find(candidate => candidate.key === "catalog:panel.reload");
    expect(row?.label).toBe("面板：重载页面");
    for (const query of ["reload", "重载", "刷新"]) {
      const matched = rankRows(rows, query).filter(candidate => candidate.key === "catalog:panel.reload");
      expect(matched, query).toHaveLength(1);
    }
  });

  it("shows the keycap of the host command the reader binds to it", () => {
    const hints = new Map([["better.reloadPage", "⌘⇧R"]]);
    const [row] = catalogRows(
      copyFor("zh"),
      CATALOG.filter(entry => entry.id === "panel.reload"),
      hints,
    );
    expect(row?.shortcutId).toBe("better.reloadPage");
    expect(row?.hint).toBe("⌘⇧R");
  });
});

describe("workspace.add", () => {
  it("lists the host's new-workspace command as a catalogue row", () => {
    const entry = CATALOG.find(item => item.id === "workspace.add");
    expect(entry).toMatchObject({
      category: "workspace",
      action: { kind: "invoke-shortcut", id: "workspace.add" },
      shortcutId: "workspace.add",
      aliases: ["add workspace", "open folder"],
    });
    expect(ids(noSession)).toContain("workspace.add");
  });

  it("puts its shortcut id into the covered set ahead of the generic shortcut group", () => {
    // shortcutRows 的 covered 集由本目录的 shortcutId 声明喂给 runtime；进集之后
    // 通用快捷键组不再把同一动作列第二遍。
    const covered = new Set(CATALOG.flatMap(entry => (entry.shortcutId === undefined ? [] : [entry.shortcutId])));
    expect(covered.has("workspace.add")).toBe(true);
    expect(covered.has("command-panel.recent")).toBe(true);
  });

  it("carries the English aliases behind the Chinese label", () => {
    const zh = copyFor("zh");
    const rows = catalogRows(zh, availableCatalog(noSession, { seatSurfaces: true }), new Map());
    const row = rows.find(item => item.action.kind === "invoke-shortcut" && item.action.id === "workspace.add");
    expect(row?.label).toBe("工作区：打开新工作区");
    expect(row?.alias).toBe("add workspace open folder");
  });
});

describe("catalogue copy", () => {
  const copy = copyFor("zh");

  it("has a label for every entry in both languages", () => {
    for (const active of ["zh", "en"]) {
      const table = copyFor(active);
      for (const entry of CATALOG) {
        expect(table.actionLabels[entry.id], `${active}:${entry.id}`).toBeTypeOf("string");
      }
    }
  });

  it("has no orphan labels the table does not use", () => {
    const ids = new Set(CATALOG.map(entry => entry.id));
    expect(Object.keys(copy.actionLabels).filter(id => !ids.has(id))).toEqual([]);
  });

  it("names every category", () => {
    expect(Object.values(copy.categoryNames)).toEqual(["面板", "工作区", "会话", "导航", "视图"]);
  });
});
