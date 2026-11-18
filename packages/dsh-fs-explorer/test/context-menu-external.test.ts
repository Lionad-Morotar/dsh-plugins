/**
 * The context menu's revoke row for authorized external directories.
 *
 * An authorization the reader cannot take back is not a consent feature, it is
 * a trap. The row appears only where it can mean something — a directory whose
 * listing flows through the authorized channel — and it is absent everywhere
 * else, because a menu that grows a row nobody can act on is noise.
 */
import { describe, expect, it } from "vitest";

import { MENU_ACTION, buildContextMenu, type ContextMenuEntry, type ContextMenuRow } from "../src/client/context-menu.ts";
import type { WorkspaceCapabilities } from "../src/host/types.ts";

const t = (key: string): string => key;

function directoryRow(): ContextMenuRow {
  return { type: "entry", path: "datas", name: "datas", kind: "directory" };
}

function fileRow(): ContextMenuRow {
  return { type: "entry", path: "datas/index.md", name: "index.md", kind: "file" };
}

function capabilities(): WorkspaceCapabilities {
  return { fileManager: "finder", canReveal: true };
}

function build(row: ContextMenuRow, externalAuthorized?: boolean): readonly ContextMenuEntry[] {
  return buildContextMenu(
    {
      row,
      notices: { workspace: true },
      capabilities: capabilities(),
      absolutePath: "/Users/lionad/.data/flow-workflow/datas",
      createParent: "",
      remoteLinks: undefined,
      bookmarkTarget: undefined,
      ...(externalAuthorized === undefined ? {} : { externalAuthorized }),
    },
    t,
  );
}

describe("revoke external authorization row", () => {
  it("appears on a directory row the authorized channel serves", () => {
    const entries = build(directoryRow(), true);
    const revoke = entries.find(entry => entry.id === MENU_ACTION.revokeExternal);
    expect(revoke?.label).toBe("menu.revokeExternal");
    expect(entries.at(-1)?.id).toBe(MENU_ACTION.revokeExternal);
  });

  it("never appears on a file row", () => {
    expect(build(fileRow(), true).some(entry => entry.id === MENU_ACTION.revokeExternal)).toBe(false);
  });

  it("never appears when the row is served by the workspace listing", () => {
    expect(build(directoryRow(), false).some(entry => entry.id === MENU_ACTION.revokeExternal)).toBe(false);
    expect(build(directoryRow()).some(entry => entry.id === MENU_ACTION.revokeExternal)).toBe(false);
  });

  it("leaves every other menu unchanged when the field is unset", () => {
    const plain = buildContextMenu(
      {
        row: directoryRow(),
        notices: { workspace: true },
        capabilities: capabilities(),
        absolutePath: "/workspace/datas",
        createParent: "datas",
        remoteLinks: undefined,
        bookmarkTarget: undefined,
      },
      t,
    );
    expect(plain.some(entry => entry.id === MENU_ACTION.revokeExternal)).toBe(false);
    expect(plain.map(entry => entry.id)).not.toContain(MENU_ACTION.revokeExternal);
  });
});
