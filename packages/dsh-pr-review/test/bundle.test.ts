/**
 * The bundle as the loader actually receives it.
 *
 * `lib/` is a committed build product, and every failure mode here is silent at
 * build time: a wrapper whose id stops matching the package name, a factory
 * that returns the wrong object, a registration literal minified away, a second
 * React smuggled into the startup half. So these cases evaluate the real files
 * against a fake loader and a fake page, then mount and import them.
 *
 * Run `node scripts/build.mjs` first; the tests read what it wrote.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const packageRoot = join(here, "..");
const bundle = readFileSync(join(packageRoot, "lib", "client.js"), "utf8");
const require = createRequire(join(packageRoot, "package.json"));

/** One `__ModuleLoader__.load` call, captured from the fake window. */
interface LoadCall {
  readonly id: string;
  readonly factory: (require: (specifier: string) => unknown) => unknown;
}

/** The plugin object the factory is required to return. */
interface Plugin {
  readonly name: string;
  readonly inject: readonly string[];
  apply(ctx: unknown): () => void;
}

/** One `<style>` element as the bundle creates it. */
class FakeStyleElement {
  readonly attributes = new Map<string, string>();
  textContent = "";
  setAttribute(name: string, value: string): void {
    this.attributes.set(name, value);
  }
}

/** A page exposing only what the client half touches: a head and a query. */
function fakePage() {
  const children: FakeStyleElement[] = [];
  const document = {
    head: {
      append(element: FakeStyleElement) {
        children.push(element);
      },
    },
    createElement: () => new FakeStyleElement(),
    querySelector: (selector: string) => {
      const attribute = selector.match(/^style\[(.+)\]$/)?.[1];
      return children.find(child => attribute !== undefined && child.attributes.has(attribute)) ?? null;
    },
  };
  return { document, children };
}

/** Evaluate the bundle the way the page does, with the real React seeded. */
function evaluate(document: unknown): LoadCall {
  let call: LoadCall | undefined;
  const window = {
    __ModuleLoader__: {
      load: (value: LoadCall) => {
        call = value;
      },
    },
  };
  new Function("window", "document", bundle)(window, document);
  if (call === undefined) throw new Error("bundle never called __ModuleLoader__.load");
  return call;
}

/** A client host double: the slot registry and the locale table. */
function clientHost() {
  const registrations: { options: Record<string, unknown>; disposed: boolean }[] = [];
  const ctx = {
    slots: {
      inject(_slot: string, factory: () => () => void) {
        return factory();
      },
      register(options: Record<string, unknown>) {
        const registration = { options, disposed: false };
        registrations.push(registration);
        return () => {
          registration.disposed = true;
        };
      },
    },
    locale: {
      register: () => () => {},
      bind: (namespace: string) => (key: string) => `${namespace}:${key}`,
      getSnapshot: () => ({ active: "zh" }),
    },
    workbench: {},
  };
  return { ctx, registrations };
}

describe("the client bundle", () => {
  it("registers under the package name and hands back the plugin object", () => {
    const call = evaluate(fakePage().document);
    expect(call.id).toBe("dsh-pr-review");
    const plugin = call.factory(require) as Plugin;
    expect(plugin.name).toBe("dsh-pr-review");
    expect(plugin.inject).toEqual(["slots", "locale", "workbench"]);
    expect(typeof plugin.apply).toBe("function");
  });

  it("mounts the conversation view tab and its stylesheet, once per document", () => {
    const page = fakePage();
    const plugin = evaluate(page.document).factory(require) as Plugin;
    const { ctx, registrations } = clientHost();

    const dispose = plugin.apply(ctx);

    expect(registrations).toHaveLength(1);
    expect(registrations[0]?.options).toMatchObject({
      name: "conversation.view",
      id: "pr-review",
      order: 116,
      locale: "pr-review",
    });
    expect(page.children).toHaveLength(1);
    expect(page.children[0]?.attributes.has("data-dsh-pr-review")).toBe(true);

    // A second apply (the desktop's mount pass) replaces the tab but must not
    // append a second stylesheet to the same document.
    const disposeSecond = plugin.apply(ctx);
    expect(page.children).toHaveLength(1);
    expect(registrations[0]?.disposed).toBe(true);
    expect(registrations[1]?.disposed).toBe(false);

    disposeSecond();
    expect(registrations[1]?.disposed).toBe(true);
    dispose();
  });

  it("keeps the registration literals and stays inside the boot budget", () => {
    expect(bundle).toContain("conversation.view");
    expect(bundle).toContain("pr-review");
    expect(bundle).toContain("__ModuleLoader__");
    expect(bundle).not.toContain("node:");
    expect(bundle).not.toContain("react.production.min.js");
    expect(Buffer.byteLength(bundle)).toBeLessThan(48 * 1024);
  });
});

describe("the host bundle", () => {
  it("imports as a plugin object the Loader can mount", async () => {
    const module = (await import(pathToFileURL(join(packageRoot, "lib", "index.js")).href)) as {
      name: string;
      inject: readonly string[];
      apply: unknown;
    };
    expect(module.name).toBe("dsh-pr-review");
    expect(module.inject).toEqual(["credentials"]);
    expect(typeof module.apply).toBe("function");
  });
});