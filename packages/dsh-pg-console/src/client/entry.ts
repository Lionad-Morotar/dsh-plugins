/**
 * Client half entry: the "PG Console" conversation view tab.
 *
 * Two host behaviours shape this file, both restated as tests instead of being
 * trusted to comments:
 *
 * - The desktop applies a client plugin twice on one host process (the sync
 *   pass, then the mount pass). The locale table refuses a second registration
 *   for the same namespace and locale, and the slot keeps both tabs alive if
 *   neither disposer runs. So each application drops the previous one's
 *   registration before taking its own, and a superseded disposer leaves the
 *   replacement alone.
 * - Reading a service the plugin did not declare in `inject` throws from the
 *   property read instead of yielding undefined, so `inject` names exactly the
 *   two services used here.
 */
import { LOCALE_NAMESPACE, PACKAGE_NAME, VIEW_ID, VIEW_ORDER, VIEW_SLOT } from "../shared.ts";
import { EN, ZH } from "./copy.ts";
import { loadDataChunk } from "./data/loader.ts";
import { loadEditorChunk } from "./editor/loader.ts";
import { bootLoader, type LoaderRequire } from "./lazy.ts";
import { loadPerfChunk } from "./perf/loader.ts";
import { loadReplChunk } from "./repl/loader.ts";
import { loadSchemaChunk } from "./schema/loader.ts";
import { ensureStyles } from "./styles.ts";
import { createPgConsoleView, type WorkbenchFace } from "./view.tsx";

/**
 * Capture the loader's `require` for the lazy chunks.
 *
 * The build wrapper calls this right after the module body runs: the factory's
 * `require` does not exist while the body is evaluating, and `require.async` is
 * the only way to reach a package-local chunk. One hand-over serves every
 * chunk this package fetches.
 * @param require - the loader's require.
 */
export function boot(require: LoaderRequire): void {
  bootLoader(require);
}

/** The slice of the client context this entry uses. */
export interface PgConsoleClientContext {
  readonly slots: {
    inject(slot: string, factory: () => () => void): unknown;
    register(options: Record<string, unknown>, component: unknown): () => void;
  };
  readonly locale: {
    register(namespace: string, dictionaries: Record<string, Record<string, string>>): () => void;
    bind(namespace: string): (key: string) => string;
    /** Locale snapshot; absent on hosts that only expose the binder. */
    getSnapshot?(): { readonly active?: string };
  };
  /**
   * Service lookup by name.
   *
   * The workbench focus queue is read through this rather than declared in
   * `inject`: the tab's own slot comes from the workbench bundle, but a host
   * (or a preview) that cannot deliver a focus must still render the console.
   */
  get?(name: string): unknown;
}

/** Services this plugin waits for before applying. */
export const inject = ["slots", "locale"];

/** Disposer of the dictionary currently in the host's locale table. */
let registeredDictionaries: (() => void) | undefined;

/**
 * Disposer of the tab currently on the slot.
 *
 * Module scope so a repeat apply can drop the registration it is replacing; a
 * per-call local would leave the first tab live beside the second. It is cleared
 * inside the inject factory rather than before it, because the factory is
 * deferred and may run after the second `apply` returned: whichever factory runs
 * second is the one that clears the first.
 */
let registeredSlot: (() => void) | undefined;

/**
 * The host's active locale id.
 * @param ctx - the client context carrying the locale service.
 * @returns the active id, or `zh` when the host exposes no snapshot.
 */
function activeLocale(ctx: PgConsoleClientContext): string {
  const snapshot = ctx.locale.getSnapshot?.();
  return typeof snapshot?.active === "string" ? snapshot.active : "zh";
}

/**
 * Register the console tab.
 * @param ctx - the client context, with `slots` and `locale` injected.
 * @returns a disposer that unregisters the tab and the dictionary.
 */
export function apply(ctx: PgConsoleClientContext): () => void {
  ensureStyles();
  registeredDictionaries?.();
  const offLocale = ctx.locale.register(LOCALE_NAMESPACE, { zh: ZH, en: EN });
  registeredDictionaries = offLocale;

  const workbench = ctx.get?.("workbench") as WorkbenchFace | undefined;
  const View = createPgConsoleView({
    getLocale: () => activeLocale(ctx),
    loadRepl: loadReplChunk,
    loadEditor: loadEditorChunk,
    loadPerf: loadPerfChunk,
    loadData: loadDataChunk,
    loadSchema: loadSchemaChunk,
    ...(workbench === undefined ? {} : { workbench }),
  });

  // `inject` is a deferred registration: the factory runs when the slot itself
  // appears, which can be after `apply` returned, so the disposer it hands back
  // is the only handle on the registration. `ownSlot` is this application's
  // handle on it, captured per call.
  let ownSlot: (() => void) | undefined;
  ctx.slots.inject(VIEW_SLOT, () => {
    registeredSlot?.();
    const offSlot = ctx.slots.register(
      {
        name: VIEW_SLOT,
        id: VIEW_ID,
        order: VIEW_ORDER,
        label: () => (activeLocale(ctx).startsWith("zh") ? ZH["pg-console.tabTitle"] : EN["pg-console.tabTitle"]),
        locale: LOCALE_NAMESPACE,
      },
      View,
    );
    registeredSlot = offSlot;
    ownSlot = offSlot;
    return () => {
      offSlot();
      if (registeredSlot === offSlot) registeredSlot = undefined;
    };
  });

  // Only tear down what this application still owns. The desktop applies the
  // plugin twice and may dispose the first application afterwards; by then the
  // module-level handles point at the second application's registrations.
  return () => {
    if (ownSlot !== undefined && registeredSlot === ownSlot) {
      registeredSlot();
      registeredSlot = undefined;
    }
    ownSlot = undefined;
    if (registeredDictionaries === offLocale) {
      offLocale();
      registeredDictionaries = undefined;
    }
  };
}

/** The plugin object the loader mounts. */
export const clientPlugin = { name: PACKAGE_NAME, inject, apply };

export default clientPlugin;
