/**
 * Browser-half entry.
 *
 * Wires the search panel, stylesheet, keyboard shortcuts, and header trigger
 * button with soft probes so missing host services degrade cleanly.
 *
 * @module dsh-chat-search
 */
import { clearHighlightRegistry } from "./highlight.ts";
import { messagesFor } from "./i18n.ts";
import { createPanel, sessionIdFromDocument, type PanelHandle } from "./panel.ts";
import {
  COMMAND_ID,
  NEXT_COMMAND_ID,
  PREV_COMMAND_ID,
  commandSpec,
  registerCommand,
  type CommandKind,
  type ShortcutCommandSpec,
  type ShortcutContextLike,
  type ShortcutRegistryLike,
  type ShortcutResolution,
} from "./shortcuts.ts";
import { installPanelStyles } from "./styles.ts";
import { ChatSearchTrigger, type ChatSearchTriggerProps } from "./trigger.tsx";

export {
  COMMAND_ID,
  NEXT_COMMAND_ID,
  PREV_COMMAND_ID,
  commandSpec,
  registerCommand,
  type CommandKind,
  type ShortcutCommandSpec,
  type ShortcutContextLike,
  type ShortcutRegistryLike,
  type ShortcutResolution,
};

/** Loader row name; must match the id in `cordis.patch.yml`. */
export const name = "dsh-chat-search";

/** Slot the trigger button is contributed to. */
export const TRIGGER_SLOT = "conversation.session.header.utilities";

/** Entry id inside that slot. */
export const TRIGGER_ID = "chat-search";

/** Order inside the utilities band; leaves room for host actions on either side. */
export const TRIGGER_ORDER = 80;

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

/** Remove both highlight registrations and any fallback overlay rectangle. */
export function clearPaintLayers(doc: Document): void {
  clearHighlightRegistry(doc);
}

/** Build the paging seam the jumper needs, reading the active session at call time. */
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

/** Mount the client half and bind all resources to `ctx.effect`. */
export function apply(ctx: ClientContextLike): void {
  const doc: Document | undefined = (globalThis as { document?: Document }).document;
  if (doc === undefined) return;

  const panel: PanelHandle = createPanel({ jumper: jumperDeps(ctx, doc) });
  const open = (): void => panel.open();

  ctx.effect?.(() => installPanelStyles(doc), "dsh-chat-search: stylesheet");
  ctx.effect?.(
    () => registerCommand(ctx.shortcuts, open, () => messagesFor(doc).commandOpen),
    "dsh-chat-search: shortcut",
  );
  ctx.effect?.(
    () =>
      registerCommand(
        ctx.shortcuts,
        () => {
          if (!panel.isOpen()) panel.open();
          panel.step(1);
        },
        () => messagesFor(doc).commandNext,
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
        () => messagesFor(doc).commandPrev,
        "previous",
      ),
    "dsh-chat-search: previous shortcut",
  );
  ctx.effect?.(() => () => panel.dispose(), "dsh-chat-search: panel");
  ctx.effect?.(() => () => clearPaintLayers(doc), "dsh-chat-search: paint layers");

  const slots = ctx.slots;
  if (slots !== undefined) {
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

export const clientPlugin = {
  name: "dsh-chat-search",
  inject: ["shortcuts", "slots"],
  apply(ctx: ClientContextLike): () => void {
    apply(ctx);
    return () => undefined;
  },
};

export default clientPlugin;
