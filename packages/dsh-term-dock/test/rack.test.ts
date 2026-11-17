import { describe, expect, it } from "vitest";

import type { WebTerminalsFace } from "../src/client/host.ts";
import { createTerminalRack } from "../src/client/rack.ts";
import { createFakeTerminalView } from "./support/fake-terminal-view.ts";

function createHost(options: { closable?: boolean } = {}) {
  const views: Array<{ args: unknown[]; view: ReturnType<typeof createFakeTerminalView> }> = [];
  const closes: unknown[][] = [];
  const terminals: WebTerminalsFace = {
    view(...args: unknown[]) {
      const view = createFakeTerminalView();
      views.push({ args, view });
      return view;
    },
    ...(options.closable === false
      ? {}
      : {
          close(...args: unknown[]) {
            closes.push(args);
          },
        }),
  };
  return { host: { terminals: () => terminals }, views, closes };
}

describe("terminal rack", () => {
  it("opens one host view per panel under the package content namespace", () => {
    const { host, views } = createHost();
    const rack = createTerminalRack({ host });

    rack.open("ws::main", "terminal-1", "s1");
    rack.open("ws::main", "terminal-1", "s1");

    expect(views).toHaveLength(1);
    expect(views[0]?.args).toEqual(["s1", "terminal-1", "dsh-term-dock:ws::main:terminal-1"]);
    expect(rack.size()).toBe(1);
  });

  it("shares one view across sessions of the same scope, keeping the first opener as anchor", () => {
    const { host, views } = createHost();
    const rack = createTerminalRack({ host });

    const first = rack.open("ws::main", "terminal-1", "s1");
    const second = rack.open("ws::main", "terminal-1", "s2");

    expect(second).toBe(first);
    expect(views).toHaveLength(1);
    expect(views[0]?.args[0]).toBe("s1");
  });

  it("keeps the same panel id independent between scopes", () => {
    const { host, views } = createHost();
    const rack = createTerminalRack({ host });

    rack.open("ws::main", "terminal-1", "s1");
    rack.open("ws::dev", "terminal-1", "s2");

    expect(views).toHaveLength(2);
    expect(views[1]?.args).toEqual(["s2", "terminal-1", "dsh-term-dock:ws::dev:terminal-1"]);
  });

  it("terminates the process when a panel is released", () => {
    const { host, views } = createHost();
    const rack = createTerminalRack({ host });
    rack.open("ws::main", "terminal-1", "s1");

    rack.release("ws::main", "terminal-1");

    expect(views[0]?.view.calls).toEqual(["close"]);
    expect(rack.size()).toBe(0);
  });

  it("closes every view it owns on unload", () => {
    const { host, views } = createHost();
    const rack = createTerminalRack({ host });
    rack.open("ws::main", "terminal-1", "s1");
    rack.open("ws::main", "terminal-2", "s1");

    rack.closeAll();

    expect(views.map(entry => entry.view.calls)).toEqual([["close"], ["close"]]);
    expect(rack.size()).toBe(0);
  });

  it("answers undefined when the host has no terminal service", () => {
    const rack = createTerminalRack({ host: { terminals: () => undefined } });
    expect(rack.open("ws::main", "terminal-1", "s1")).toBeUndefined();
  });

  it("answers undefined instead of throwing when the host refuses a view", () => {
    const rack = createTerminalRack({
      host: {
        terminals: () => ({
          view() {
            throw new Error("terminal/limit-reached");
          },
        }),
      },
    });
    expect(rack.open("ws::main", "terminal-1", "s1")).toBeUndefined();
  });
});

describe("terminal rack restart", () => {
  it("drops the stale association and asks the host for a new process", () => {
    const { host, views, closes } = createHost();
    const rack = createTerminalRack({ host });
    const first = rack.open("ws::main", "terminal-1", "s1");

    const restarted = rack.restart("ws::main", "terminal-1", "s1");

    expect(restarted).not.toBe(first);
    expect(closes).toEqual([["s1", "terminal-1", "dsh-term-dock:ws::main:terminal-1"]]);
    expect(views).toHaveLength(2);
    expect(rack.open("ws::main", "terminal-1", "s1")).toBe(restarted);
  });

  it("cannot restart on a host that offers no way to drop a binding", () => {
    const { host, views } = createHost({ closable: false });
    const rack = createTerminalRack({ host });
    const first = rack.open("ws::main", "terminal-1", "s1");

    expect(rack.restart("ws::main", "terminal-1", "s1")).toBeUndefined();
    expect(views).toHaveLength(1);
    expect(rack.open("ws::main", "terminal-1", "s1")).toBe(first);
  });
});
