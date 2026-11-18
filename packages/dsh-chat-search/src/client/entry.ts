/**
 * Browser-half entry.
 *
 * The build wraps this module's compiled text inside a ModuleLoader factory, so
 * the file only has to produce the plugin object the loader mounts. It wires the
 * two engines into a product: a shortcut that opens the panel, a header button
 * that does the same, and the panel itself.
 *
 * Every seam is a soft probe rather than a declared dependency. A host without
 * the shortcut service still gets the header button, a host without the slot
 * registry still gets the chord, and a host with neither still mounts without
 * taking anything else down. The one thing this half cannot do without is a
 * document, and it is only touched inside `apply`.
 *
 * @module dsh-chat-search
 */

import { HIGHLIGHT_ACTIVE, HIGHLIGHT_ALL } from "./highlight.ts";
import { createPanel, sessionIdFromDocument, type PanelHandle } from "./panel.ts";
import { installPanelStyles } from "./styles.ts";
import { ChatSearchTrigger, type ChatSearchTriggerProps } from "./trigger.tsx";

/** Loader row name; must match the id in `cordis.patch.yml`. */
export const name = "dsh-chat-search";

/** Shortcut command id, namespaced so a user override survives a reinstall. */
export const COMMAND_ID = "chat-search.open";

/** Step-forward command; the requirement's keyboard loop needs it. */
export const NEXT_COMMAND_ID = "chat-search.next";

/** Step-backward command. */
export const PREV_COMMAND_ID = "chat-search.prev";

/** Which command a spec is being built for. */
export type CommandKind = "open" | "next" | "previous";

/** Slot the trigger button is contributed to. */
export const TRIGGER_SLOT = "conversation.session.header.utilities";

/** Entry id inside that slot. */
export const TRIGGER_ID = "chat-search";

/** Order inside the utilities band; leaves room for host actions on either side. */
export const TRIGGER_ORDER = 80;

/** The six profiles the host can carry; every one gets the same chord. */
const PROFILES = [
  "desktop:macos",
  "desktop:windows",
  "desktop:linux",
  "web:macos",
  "web:windows",
  "web:linux",
] as const;

/** One physical key combination in the host's declaration shape. */
interface ShortcutBinding {
  readonly code: string;
  readonly modifiers: readonly string[];
}

/** The context the host passes to `resolve`. */
export interface ShortcutContextLike {
  readonly modal: string | null;
}

/** The resolution union the host accepts. */
export type ShortcutResolution =
  | { readonly status: "handled"; run(): void }
  | { readonly status: "blocked"; reason: string }
  | { readonly status: "pass" };

/** One command registration, structurally the host's shortcut service. */
export interface ShortcutCommandSpec {
  readonly id: string;
  readonly label: () => string;
  readonly aliases: readonly string[];
  readonly defaults: Readonly<Partial<Record<(typeof PROFILES)[number], ShortcutBinding>>>;
  readonly regions: readonly string[];
  readonly modals: readonly string[];
  resolve(context: ShortcutContextLike): ShortcutResolution;
}

/** The registry slice this half needs. */
export interface ShortcutRegistryLike {
  register(command: ShortcutCommandSpec): () => void;
}

/** The slot registry slice this half needs. */
export interface SlotRegistryLike {
  inject(name: string, contribute: () => () => void): void;
  register<P>(
    options: {
      readonly name: string;
      readonly id: string;
      readonly order?: number;
      readonly inject?: () => P;
    },
    component: (props: P) => unknown,
  ): () => void;
}

/** The client context slice this half reads. */
/** The slice of the session service stepping needs. */
export interface SessionsFace {
  binding?(sessionId: string): {
    readonly session?: { loadThrough?(seq: number): Promise<void> };
  } | undefined;
}

export interface ClientContextLike {
  readonly shortcuts?: ShortcutRegistryLike;
  readonly slots?: SlotRegistryLike;
  readonly sessions?: SessionsFace;
  effect?(setup: () => (() => void) | void, label?: string): unknown;
  get?(name: string): unknown;
}

/**
 * The chord each command ships on, per profile.
 *
 * `primary+F` is free on every surface (the host's only KeyF binding is
 * `session.fork` with an extra modifier), and `primary+G` / `primary+shift+G` are
 * the conventional find-next pair. All six profiles get the same chord because a
 * profile left out would silently have no shortcut there.
 */
const BINDINGS: Readonly<Record<CommandKind, ShortcutBinding>> = Object.freeze({
  open: { code: "KeyF", modifiers: ["primary"] },
  next: { code: "KeyG", modifiers: ["primary"] },
  previous: { code: "KeyG", modifiers: ["primary", "shift"] },
});

/** The command id for each kind. */
const IDS: Readonly<Record<CommandKind, string>> = Object.freeze({
  open: COMMAND_ID,
  next: NEXT_COMMAND_ID,
  previous: PREV_COMMAND_ID,
});

/** Build the six-profile defaults for one kind. */
function defaultsFor(kind: CommandKind): Readonly<Partial<Record<(typeof PROFILES)[number], ShortcutBinding>>> {
  return Object.freeze(Object.fromEntries(PROFILES.map(profile => [profile, BINDINGS[kind]])));
}

/** Search terms the settings catalog matches besides the localized label. */
const ALIASES: readonly string[] = Object.freeze(["search conversation", "find in chat", "regex search"]);

/**
 * Build the command definition the host registers.
 *
 * `modals: []` states the same intent as the resolver's first refusal, for the
 * web shell, which honours the list without running the resolver.
 * @param open - opens the panel; captured here because the resolver runs later.
 * @param label - localized command label.
 * @returns the registration payload.
 */
export function commandSpec(
  run: () => void,
  label: () => string,
  kind: CommandKind = "open",
): ShortcutCommandSpec {
  return {
    id: IDS[kind],
    label,
    aliases: ALIASES,
    defaults: defaultsFor(kind),
    regions: ["page"],
    modals: [],
    resolve: (context: ShortcutContextLike): ShortcutResolution =>
      // A dialog owns the keyboard while it is up; stealing the chord from it
      // would make the panel act behind a modal the reader is answering.
      context.modal !== null ? { status: "pass" } : { status: "handled", run },
  };
}

/**
 * Register the command, best-effort.
 *
 * A rejected registration must not take the rest of the plugin down: a host that
 * already binds primary+F would otherwise leave the reader with no panel and no
 * explanation, when the header button still works.
 * @param shortcuts - the host service, or undefined outside a capable host.
 * @param open - opens the panel.
 * @param label - localized command label.
 * @returns a disposer releasing the registration.
 */
export function registerCommand(
  shortcuts: ShortcutRegistryLike | undefined,
  run: () => void,
  label: () => string,
  kind: CommandKind = "open",
): () => void {
  if (shortcuts === undefined || typeof shortcuts.register !== "function") return () => undefined;
  try {
    return shortcuts.register(commandSpec(run, label, kind));
  } catch {
    return () => undefined;
  }
}

/** Attribute the highlighter puts on its fallback rectangle. */
const OVERLAY_ATTRIBUTE = "data-chat-search-overlay";

/**
 * Remove both highlight registrations and any fallback rectangle.
 *
 * Idempotent and safe on a page that never painted: deleting a name that was
 * never set is a no-op, and the rectangle is looked up rather than remembered so
 * a leftover from an earlier mount is still found.
 * @param doc - the document to sweep.
 */
export function clearPaintLayers(doc: Document): void {
  const scope = globalThis as {
    CSS?: { highlights?: { delete(name: string): boolean } };
  };
  const registry = scope.CSS?.highlights;
  if (registry !== undefined) {
    registry.delete(HIGHLIGHT_ALL);
    registry.delete(HIGHLIGHT_ACTIVE);
  }
  for (const node of doc.querySelectorAll(`[${OVERLAY_ATTRIBUTE}]`)) node.remove();
}

/**
 * Build the paging seam the jumper needs.
 *
 * Without this the arrows can only reach rows that happen to be rendered: a hit
 * in unloaded history would answer "unreachable" forever, which is exactly what
 * a reader sees as a broken search. The service is read through `ctx.get` so a
 * host without sessions still mounts, and the session id is read at call time
 * because the panel can outlive a session switch.
 * @param ctx - client context.
 * @param doc - the document the panel lives in.
 * @returns the jumper dependencies; empty when the service is absent.
 */
export function jumperDeps(
  ctx: ClientContextLike,
  doc: Document,
): { loadThrough?: (seq: number) => Promise<void> } {
  let sessions: SessionsFace | undefined;
  try {
    sessions = (ctx.get?.("sessions") ?? ctx.sessions) as SessionsFace | undefined;
  } catch {
    sessions = ctx.sessions;
  }
  if (sessions === undefined || typeof sessions.binding !== "function") return {};
  return {
    loadThrough: async (seq: number): Promise<void> => {
      const sessionId = sessionIdFromDocument(doc);
      if (sessionId === null) throw new Error("dsh-chat-search: no session to page");
      const session = sessions.binding?.(sessionId)?.session;
      if (session?.loadThrough === undefined) throw new Error("dsh-chat-search: history paging unavailable");
      await session.loadThrough(seq);
    },
  };
}

/**
 * Mount the client half.
 *
 * The panel and the stylesheet live inside `ctx.effect`, so unloading the row
 * removes the panel node, the style tag, both highlight registrations and the
 * shortcut in one step. A leftover panel would keep answering a plugin the user
 * disabled, and a leftover `CSS.highlights` entry would keep painting matches.
 * @param ctx - client context.
 */
export function apply(ctx: ClientContextLike): void {
  const doc: Document | undefined = (globalThis as { document?: Document }).document;
  if (doc === undefined) return;

  const panel: PanelHandle = createPanel({ jumper: jumperDeps(ctx, doc) });
  const open = (): void => panel.open();
  const label = (): string => "Search this conversation";

  ctx.effect?.(() => installPanelStyles(doc), "dsh-chat-search: stylesheet");
  ctx.effect?.(() => registerCommand(ctx.shortcuts, open, label), "dsh-chat-search: shortcut");
  // The requirement's keyboard loop is open, close, next and previous. Without
  // these two the reader could only step while the input had focus, which is not
  // a loop they can use with the panel scrolled away.
  ctx.effect?.(
    () =>
      registerCommand(
        ctx.shortcuts,
        () => {
          // Opening first keeps the chord useful from a cold start: a step with
          // no panel has nothing to step through, and opening then stepping is
          // what the reader meant by pressing it.
          if (!panel.isOpen()) panel.open();
          panel.step(1);
        },
        () => "Next match",
        "next",
      ),
    "dsh-chat-search: next shortcut",
  );
  ctx.effect?.(
    () =>
      registerCommand(
        ctx.shortcuts,
        () => {
          if (!panel.isOpen()) panel.open();
          panel.step(-1);
        },
        () => "Previous match",
        "previous",
      ),
    "dsh-chat-search: previous shortcut",
  );
  ctx.effect?.(() => () => panel.dispose(), "dsh-chat-search: panel");
  // A second, independent sweep of the paint layers. The panel clears them on
  // close, but that path runs through the highlighter handle, which is created
  // lazily on the first query; a session that never searched would have nothing
  // to clear through. Teardown must not depend on that handle existing, so this
  // sweep is unconditional and idempotent.
  ctx.effect?.(() => () => clearPaintLayers(doc), "dsh-chat-search: paint layers");

  const slots = ctx.slots;
  if (slots !== undefined) {
    // The slot's second argument is a component, not a factory: the host calls
    // it as a component and would treat a factory's returned element as the
    // component's return value, so the callback travels through the `inject`
    // face instead. That is also how the sibling header action passes its api.
    slots.inject(TRIGGER_SLOT, () =>
      slots.register(
        {
          name: TRIGGER_SLOT,
          id: TRIGGER_ID,
          order: TRIGGER_ORDER,
          inject: (): ChatSearchTriggerProps => ({ open }),
        },
        ChatSearchTrigger,
      ),
    );
  }
}

/** The object the loader factory returns; the shape mirrors the host half. */
export const clientPlugin = {
  name: "dsh-chat-search",

  /**
   * Services the plugin reads.
   *
   * Declared rather than omitted: Cordis hands out a guarded property for
   * services a plugin did not ask for, so the list is what makes a service legal
   * to read at all. Both are still probed, because a composition may mount this
   * row without either.
   */
  inject: ["shortcuts", "slots"],

  apply(ctx: ClientContextLike): () => void {
    apply(ctx);
    return () => undefined;
  },
};

export default clientPlugin;
