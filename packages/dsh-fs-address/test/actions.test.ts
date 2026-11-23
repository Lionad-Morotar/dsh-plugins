import { describe, expect, it } from "vitest";

import { addressActions, EN, ZH, type AddressAction } from "../src/index.ts";

function actionIds(actions: readonly AddressAction[]): string[] {
  return actions.map(action => action.id);
}

describe("addressActions", () => {
  it("offers opening the target folder for a directory", () => {
    const actions = addressActions("directory", "/real/docs");

    expect(actionIds(actions)).toEqual(["open-directory", "copy-path"]);
    expect(actions.map(action => action.path)).toEqual(["/real/docs", "/real/docs"]);
    expect(actions.map(action => action.labelKey)).toEqual([
      "fsAddress.action.openDirectory",
      "fsAddress.action.copyPath",
    ]);
  });

  it("offers revealing the enclosing folder for a missing target", () => {
    const actions = addressActions("missing", "/real/docs/gone.md");

    expect(actionIds(actions)).toEqual(["reveal-parent", "copy-path"]);
    expect(actions[0]?.path).toBe("/real/docs");
    expect(actions[1]?.path).toBe("/real/docs/gone.md");
    // A dangling link's address is the link itself, so the copy label must not
    // promise a target the reader would not find in a terminal.
    expect(actions.map(action => action.labelKey)).toEqual([
      "fsAddress.action.revealParent",
      "fsAddress.action.copyLinkPath",
    ]);
  });

  it("never offers a retry action", () => {
    const actions = [
      ...addressActions("directory", "/real/docs"),
      ...addressActions("missing", "/real/docs/gone.md"),
    ];

    for (const action of actions) {
      expect(action.id).not.toMatch(/retry/i);
      expect(action.labelKey).not.toMatch(/retry/i);
      expect(ZH[action.labelKey]).not.toMatch(/重试/);
      expect(EN[action.labelKey]).not.toMatch(/retry/i);
    }
  });

  it("keeps actions as data a renderer can dispatch itself", () => {
    for (const action of addressActions("directory", "/real/docs")) {
      expect(Object.values(action).every(value => typeof value === "string")).toBe(true);
    }
  });

  it("leaves a readable file without recovery actions", () => {
    expect(addressActions("file", "/real/docs/a.md")).toEqual([]);
  });

  it("offers only the copied target path for a special file", () => {
    expect(actionIds(addressActions("other", "/real/fifo"))).toEqual(["copy-path"]);
  });
});
