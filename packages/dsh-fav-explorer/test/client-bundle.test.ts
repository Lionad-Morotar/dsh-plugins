import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

const clientPath = join(dirname(fileURLToPath(import.meta.url)), "..", "lib", "client.js");

describe("client bundle contract", () => {
  it("ships a bootable ModuleLoader factory without Node platform imports", async () => {
    const bundle = await readFile(clientPath, "utf8");

    expect(bundle).toContain('id: "dsh-fav-explorer"');
    expect(bundle).toContain("window.__ModuleLoader__.load");
    expect(bundle).toContain("module.exports.boot(require)");
    expect(bundle).toContain("fav.edit");
    expect(bundle).toContain("fav.add");
    expect(bundle).toContain("react-dom/client");
    expect(bundle).toContain("viewFocus");
    expect(bundle).toContain("fs-explorer");
    expect(bundle).not.toMatch(/require\(["']node:/);
    expect(bundle).not.toMatch(/from\s+["']node:/);
  });

  it("executes the shipped factory and returns the client plugin after boot", async () => {
    const bundle = await readFile(clientPath, "utf8");
    let registered: ((require: (specifier: string) => unknown) => unknown) | undefined;
    const window = {
      __ModuleLoader__: {
        load: (input: { id: string; factory: (require: (specifier: string) => unknown) => unknown }) => {
          expect(input.id).toBe("dsh-fav-explorer");
          registered = input.factory;
        },
      },
    };
    vm.runInNewContext(bundle, { window });
    if (registered === undefined) throw new Error("client bundle did not register its factory");

    const plugin = registered(() => ({})) as {
      name: string;
      inject: string[];
      apply: unknown;
    };

    expect(plugin.name).toBe("dsh-fav-explorer");
    expect(plugin.inject).toEqual(["commandPanel", "workbench", "locale", "remote", "sessions"]);
    expect(typeof plugin.apply).toBe("function");
  });
});
