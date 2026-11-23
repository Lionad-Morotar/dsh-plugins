import { beforeEach, describe, expect, it, vi } from "vitest";

import { boot, clientPlugin } from "../src/client/entry.ts";
import { reactStub } from "./support/react-stub.ts";

/**
 * Run a callback with `document` set to a stand-in, then restore it.
 *
 * The entry reaches for `globalThis.document` because it must work in a host
 * whose document is not the module's own; a Node test has none at all.
 * @param doc - document stand-in.
 * @param run - callback to run while it is installed.
 * @returns whatever the callback returned.
 */
function withDocument<T>(doc: Document, run: () => T): T {
  const had = Object.prototype.hasOwnProperty.call(globalThis, "document");
  const previous = Reflect.get(globalThis, "document") as unknown;
  Reflect.set(globalThis, "document", doc);
  try {
    return run();
  } finally {
    if (had) Reflect.set(globalThis, "document", previous);
    else Reflect.deleteProperty(globalThis, "document");
  }
}

/** One recorded registration, kept so a test can assert order and disposability. */
interface Recorded {
  readonly kind: "definition" | "body" | "locale" | "inject" | "viewer";
  readonly value: Record<string, unknown>;
  disposed: boolean;
}

/**
 * Build the smallest client context the entry accepts.
 *
 * The fakes mirror the real services' shape rather than their types: a
 * registration that the host would reject (a binary suffix outside
 * `extensions`, a duplicate id) fails here the same way.
 * @returns the context plus the registration log.
 */
function fakeContext(
  options: {
    readonly readBytes?: ReturnType<typeof vi.fn>;
    readonly get?: (name: string) => unknown;
  } = {},
): { ctx: never; log: Recorded[]; run: () => void; teardown: () => void } {
  const log: Recorded[] = [];
  const effects: Array<() => void> = [];
  const track = (kind: Recorded["kind"], value: Record<string, unknown>): (() => void) => {
    const entry: Recorded = { kind, value, disposed: false };
    log.push(entry);
    return () => {
      entry.disposed = true;
    };
  };

  const ctx = {
    // cordis collects what a plugin registers and disposes it when the plugin
    // unloads; teardown() below plays that role so the tests exercise the same
    // path a real host would.
    effect: (run: () => () => void) => {
      effects.push(run());
    },
    locale: {
      bind: (namespace: string) => (key: string) => namespace + ":" + key,
      register: (namespace: string, dictionaries: Record<string, Record<string, string>>) => {
        const known = Object.values(dictionaries)[0] ?? {};
        for (const key of Object.keys(known)) expect(typeof key).toBe("string");
        return track("locale", { namespace, dictionaries });
      },
    },
    documentPreviews: {
      register: (definition: Record<string, unknown>) => {
        const extensions = definition.extensions as string[];
        const binary = (definition.binaryExtensions ?? []) as string[];
        for (const suffix of binary) expect(extensions).toContain(suffix);
        return track("definition", definition);
      },
    },
    slots: {
      inject: (_name: string, register: () => () => void) => {
        const disposeInject = track("inject", { name: _name });
        const disposeBody = register();
        return () => {
          disposeInject();
          disposeBody();
        };
      },
      register: (definition: Record<string, unknown>, body: unknown) => track("body", { ...definition, body }),
    },
    remote: { workspaceFiles: { readBytes: options.readBytes ?? vi.fn() } },
    get: options.get,
    inject: (_deps: readonly string[], callback: (scope: { get: () => undefined }) => undefined) => {
      track("inject", { deps: _deps });
      return callback({ get: () => undefined });
    },
  };
  return {
    ctx: ctx as never,
    log,
    run: () => {},
    teardown: () => {
      for (const dispose of effects.splice(0)) dispose();
    },
  };
}

beforeEach(() => {
  const require = (specifier: string): unknown => {
    if (specifier === "react") return reactStub();
    throw new Error("unexpected platform require: " + specifier);
  };
  // Chunks are never fetched in these tests; the entry only rejects when it is.
  require.async = async (specifier: string): Promise<unknown> => {
    throw new Error("unexpected async require: " + specifier);
  };
  boot(require);
});

describe("client entry", () => {
  it("declares the services it reads", () => {
    expect(clientPlugin.inject).toContain("documentPreviews");
    expect(clientPlugin.inject).toContain("slots");
    expect(clientPlugin.inject).toContain("remote.workspaceFiles");
  });

  it("registers one definition per sidebar-claimed family, at the extension band", () => {
    const { ctx, log, teardown } = fakeContext();
    clientPlugin.apply(ctx);
    const definitions = log.filter((entry) => entry.kind === "definition");

    // The list is the catalogue's sidebar claim, not its whole family list. The
    // host registers its own image and PDF previews at the `builtin` band with a
    // zoom viewport and a real text layer, and `extension` always outranks
    // `builtin`, so claiming those two here would shadow a better renderer with
    // this plugin's simpler one.
    expect(definitions.map((entry) => entry.value.id)).toEqual([
      "dsh-preview-more/scene3d",
      "dsh-preview-more/raster",
      "dsh-preview-more/cad",
    ]);
    for (const definition of definitions) {
      expect(definition.value.priority).toBe("extension");
      expect(definition.value.loading).toBe("renderer");
    }
    expect(definitions[0]?.value.extensions).toEqual(["glb", "gltf", "obj", "stl", "3mf"]);
    expect(definitions[1]?.value.extensions).toEqual(["tif", "tiff", "avif"]);
    expect(definitions[2]?.value.extensions).toEqual(["dxf"]);
    teardown();
  });

  it("never claims the families the host renders better", () => {
    // A direct statement of the gap this fixes: the catalogue grew, and the
    // sidebar must not grow with it. The host's image preview has a shared zoom
    // viewport and its PDF preview has a selectable text layer, so an
    // `extension`-band claim here would win the file and lose the reader both.
    const { ctx, log, teardown } = fakeContext();
    clientPlugin.apply(ctx);
    const ids = log.filter((entry) => entry.kind === "definition").map((entry) => entry.value.id);

    expect(ids).not.toContain("dsh-preview-more/image");
    expect(ids).not.toContain("dsh-preview-more/pdf");
    teardown();
  });

  it("gives every definition a keyed body in the document slot", () => {
    const { ctx, log, teardown } = fakeContext();
    clientPlugin.apply(ctx);
    const bodies = log.filter((entry) => entry.kind === "body");

    expect(bodies.map((entry) => entry.value.key)).toEqual([
      "dsh-preview-more/scene3d",
      "dsh-preview-more/raster",
      "dsh-preview-more/cad",
    ]);
    for (const body of bodies) {
      expect(body.value.name).toBe("sidebar.right.tab.document");
      expect(body.value.locale).toBe("previewMore");
      const inject = body.value.inject as () => Record<string, unknown>;
      expect(typeof inject().readFile).toBe("function");
    }
    teardown();
  });

  it("registers the dictionaries before anything reads a title", () => {
    const { ctx, log, teardown } = fakeContext();
    clientPlugin.apply(ctx);
    expect(log[0]?.kind).toBe("locale");
    const definition = log.find((entry) => entry.kind === "definition");
    const title = (definition?.value as Record<string, unknown>).title as () => string;
    expect(title()).toBe("previewMore:scene3d.title");
    teardown();
  });

  it("disposes what it registered", () => {
    const { ctx, log, teardown } = fakeContext();
    clientPlugin.apply(ctx);
    // The optional-service injection is owned by the host's `ctx.inject`, so only
    // the entry's own registrations are the entry's to dispose.
    teardown();
    const owned = log.filter((entry) => entry.kind !== "viewer" && (entry.value as { deps?: unknown }).deps === undefined);
    expect(owned.length).toBeGreaterThan(0);
    expect(owned.every((entry) => entry.disposed)).toBe(true);
  });

  it("does not require the better-sidebar service to be present", () => {
    const { ctx, teardown } = fakeContext();
    expect(() => {
      clientPlugin.apply(ctx);
      teardown();
    }).not.toThrow();
  });

  it("hands the bodies a reader that follows a refused link", async () => {
    const bytes = new Uint8Array([7, 8, 9]);
    const refusal = Object.assign(new Error('"scene.glb" is a symlink'), {
      code: "workspace-file/not-regular-file",
      details: { path: "scene.glb", kind: "symlink" },
    });
    const readBytes = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, error: refusal })
      .mockResolvedValueOnce({ ok: true, value: { data: bytes } });
    const call = vi.fn(async () => ({
      ok: true,
      value: { ok: true, located: { absolutePath: "/shared/models/scene.glb", symlink: true, kind: "file" } },
    }));
    const { ctx, log, teardown } = fakeContext({
      readBytes,
      get: (name: string) => (name === "connection" ? { rpc: { call } } : undefined),
    });

    clientPlugin.apply(ctx);
    const body = log.find((entry) => entry.kind === "body");
    const inject = body?.value.inject as (() => { readFile: (sessionId: string, path: string, signal: AbortSignal) => Promise<Uint8Array> }) | undefined;
    const readFile = inject?.().readFile;
    expect(readFile).toBeTypeOf("function");

    await expect(readFile?.("s1", "scene.glb", new AbortController().signal)).resolves.toBe(bytes);
    expect(readBytes.mock.calls[1]?.[1]).toBe("/shared/models/scene.glb");
    teardown();
  });

  it("installs the stylesheet the surfaces need in order to paint", () => {
    const installed: string[] = [];
    const doc = {
      head: { append: (tag: { textContent: string }) => installed.push(tag.textContent) },
      querySelector: () => null,
      querySelectorAll: () => [],
      createElement: () => ({ dataset: {}, textContent: "", remove: () => undefined }),
    } as unknown as Document;

    // Without this rule set an unstyled canvas has no box and paints nothing,
    // which reaches the reader as "the preview does not work".
    const { ctx, teardown } = fakeContext();
    withDocument(doc, () => clientPlugin.apply(ctx));
    expect(installed.some((css) => css.includes(".preview-more-scene"))).toBe(true);
    teardown();
  });
});
