// @vitest-environment jsdom
/**
 * The bundle as the loader actually receives it.
 *
 * `lib/` is a committed build product, and every failure mode here is silent at
 * build time: a wrapper whose id stops matching the package name, a factory
 * that returns the wrong object, a registration literal minified away, a second
 * React smuggled into the startup half. So these cases evaluate the real files
 * against a fake loader and a fake page, then mount and import them.
 *
 * The environment is jsdom because a language chunk carries its own CodeMirror
 * core, which reads a real document at module scope; the startup half is still
 * evaluated against the minimal fake page, which is the stricter contract.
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
  readonly chunk?: string;
  readonly factory: (require: (specifier: string) => unknown) => unknown;
}

/** Evaluate one lazy chunk artifact against the same fake loader. */
function evaluateChunk(file: string): LoadCall {
  const text = readFileSync(join(packageRoot, "lib", file), "utf8");
  let call: LoadCall | undefined;
  const window = {
    __ModuleLoader__: {
      load: (value: LoadCall) => {
        call = value;
      },
    },
  };
  new Function("window", "document", text)(window, document);
  if (call === undefined) throw new Error(`${file} never called __ModuleLoader__.load`);
  return call;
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
    // The two resizers (native pointer gesture, persistence, keyboard parity,
    // separator a11y) added ~6.7KB over the 40781B baseline. The split handle
    // is a startup feature — it divides the queue from the detail before any
    // lazy chunk is fetched — so its logic cannot ride a chunk without a
    // dead-handle failure mode. This tighter ceiling still catches creep back
    // toward the budget; the hard ceiling above is the build's own.
    expect(Buffer.byteLength(bundle)).toBeLessThan(48000);
  });

  it("keeps the catalogue and the grammars out of the boot bundle", () => {
    // The catalogue rows and the editor are the two things the split exists to
    // defer; their presence here would mean every page pays for a review.
    expect(bundle).not.toContain("@codemirror");
    expect(bundle).not.toContain("dockercompose");
    expect(bundle).not.toContain("jsx-tags");
    // The startup half must still name the chunk it promises to fetch.
    expect(bundle).toContain("client.highlight.js");
  });

  it("hands the loader require over inside the factory, where it is reachable", () => {
    // The hand-over must run in the wrapper itself: the returned plugin object
    // is the default export, and the factory's `require` is unreachable after
    // the factory returns. A missing hand-over leaves every diff monochrome.
    expect(bundle).toContain("module.exports.boot?.(require);");
  });
});

describe("the startup slimming", () => {
  // The detail pane's interop weight rides in the lazy chunk: the meta header,
  // the quote writer and the selection toolbar are only read inside a selected
  // pull, so a reader who never opens one does not parse them at boot. These
  // literals are the markup those components own; minification keeps string
  // literals, so their absence is a stable guard against the weight creeping back.
  it("keeps the meta header, the quote writer and the selection toolbar out of boot", () => {
    expect(bundle).not.toContain("meta-branches");
    expect(bundle).not.toContain("quote-pull");
    expect(bundle).not.toContain("selection-label");
    expect(bundle).not.toContain("quote-lines");
  });

  it("keeps the lists, the codec identity and the detail load entry in boot", () => {
    // The PR list and the file list render even when the chunk fails to load,
    // and the chip codec must exist at send time, so these stay at startup.
    expect(bundle).toContain("pr-list");
    expect(bundle).toContain("pr-files");
    expect(bundle).toContain("lionad.pr-review");
    expect(bundle).toContain("client.detail.js");
  });

  it("carries the moved interop weight in the detail chunk instead", () => {
    const detail = readFileSync(join(packageRoot, "lib", "client.detail.js"), "utf8");
    expect(detail).toContain("meta-branches");
    expect(detail).toContain("quote-pull");
    expect(detail).toContain("selection-label");
  });

  it("keeps the markdown renderer and the richer meta out of boot, in the chunk", () => {
    // The description's markdown parser and the body/labels/testers/conflict
    // markup are only read inside a selected pull, so they ride in the chunk.
    const detail = readFileSync(join(packageRoot, "lib", "client.detail.js"), "utf8");
    for (const marker of ["md-heading", "md-code", "meta-body", "pr-testers", "pr-labels", "merge-conflict"]) {
      expect(bundle).not.toContain(marker);
      expect(detail).toContain(marker);
    }
  });
});

describe("the read state and the view stylesheet split", () => {
  it("keeps the badge and the read-state judgment in boot: the strip shows them before the view mounts", () => {
    // The tab strip is visible on every page; the unread count and the storage
    // it reads are first-screen weight and must survive minification here.
    expect(bundle).toContain("pr-unread-badge");
    expect(bundle).toContain("data-conversation-tabs");
    expect(bundle).toContain("dsh-pr-review.read-state");
  });

  it("keeps the view stylesheet out of boot, in its own chunk", () => {
    // Every rule in the view sheet is scoped under the view root: a booting
    // page cannot spend it, so it rides a chunk fetched on first mount.
    const styles = readFileSync(join(packageRoot, "lib", "client.styles.js"), "utf8");
    expect(bundle).not.toContain("grid-template-areas");
    expect(bundle).toContain("client.styles.js");
    expect(styles).toContain("grid-template-areas");
    expect(styles).toContain("data-dsh-pr-review-view");
    expect(styles).toContain('"view-styles"');
    // The startup sheet keeps the root sizing rule and the badge paint.
    expect(bundle).toContain("data-dsh-pr-review");
    expect(bundle).toContain("--rm-mono");
  });
});

describe("the highlight chunk", () => {
  it("loads under the package name with its chunk file, and decides languages", () => {
    const call = evaluateChunk("client.highlight.js");
    expect(call.id).toBe("dsh-pr-review");
    expect(call.chunk).toBe("client.highlight.js");
    const chunk = call.factory(require) as {
      renderer: string;
      boot?: (require: unknown) => void;
      languageOf: (path: string, firstLine: string | undefined) => string | null;
      tokenize: (text: string, id: string) => Promise<unknown>;
    };
    expect(chunk.renderer).toBe("highlight");
    expect(typeof chunk.boot).toBe("function");
    expect(typeof chunk.tokenize).toBe("function");
    expect(chunk.languageOf("src/卡片.ts", undefined)).toBe("typescript");
    expect(chunk.languageOf("logo.png", undefined)).toBeNull();
    // An extensionless file is decided from its first line when the diff shows it.
    expect(chunk.languageOf("run", "#!/bin/bash")).toBe("shellscript");
  });
});

describe("a language chunk", () => {
  it("tokenizes real text with the grammar it carries", async () => {
    const call = evaluateChunk("client.lang-typescript.js");
    expect(call.id).toBe("dsh-pr-review");
    expect(call.chunk).toBe("client.lang-typescript.js");
    const chunk = call.factory(require) as {
      renderer: string;
      tokenize: (text: string, id: string) => Promise<readonly (readonly { from: number; to: number; className: string }[])[]>;
    };
    expect(chunk.renderer).toBe("typescript");

    const lines = await chunk.tokenize("const a = 1;\n// note", "typescript");

    expect(lines).toHaveLength(2);
    const classes = (lines[0] ?? []).map(span => span.className);
    expect(classes).toContain("hl-syn-keyword");
    expect((lines[1] ?? []).some(span => span.className === "hl-syn-comment")).toBe(true);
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
    expect(module.inject).toEqual(["credentials", "subprocess", "sessions", "sessionPersistence"]);
    expect(typeof module.apply).toBe("function");
  });
});