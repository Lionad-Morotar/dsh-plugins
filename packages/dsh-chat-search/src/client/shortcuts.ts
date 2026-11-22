/**
 * Shortcut command definitions and best-effort registration.
 *
 * Isolated from `entry.ts` so the profile chord matrix and modal-passthrough
 * contract stay self-contained and easy to test.
 */

/** Shortcut command id, namespaced so user overrides survive reinstall. */
export const COMMAND_ID = "chat-search.open";

/** Step-forward command (`⌘G` / `Ctrl+G`). */
export const NEXT_COMMAND_ID = "chat-search.next";

/** Step-backward command (`⌘⇧G` / `Ctrl+Shift+G`). */
export const PREV_COMMAND_ID = "chat-search.prev";

/** Which command a spec is being built for. */
export type CommandKind = "open" | "next" | "previous";

/** All six host profiles receive the same chords so none is silently unbound. */
const PROFILES = [
  "desktop:macos",
  "desktop:windows",
  "desktop:linux",
  "web:macos",
  "web:windows",
  "web:linux",
] as const;

interface ShortcutBinding {
  readonly code: string;
  readonly modifiers: readonly string[];
}

export interface ShortcutContextLike {
  readonly modal: string | null;
}

export type ShortcutResolution =
  | { readonly status: "handled"; run(): void }
  | { readonly status: "blocked"; reason: string }
  | { readonly status: "pass" };

export interface ShortcutCommandSpec {
  readonly id: string;
  readonly label: () => string;
  readonly aliases: readonly string[];
  readonly defaults: Readonly<Partial<Record<(typeof PROFILES)[number], ShortcutBinding>>>;
  readonly regions: readonly string[];
  readonly modals: readonly string[];
  resolve(context: ShortcutContextLike): ShortcutResolution;
}

export interface ShortcutRegistryLike {
  register(command: ShortcutCommandSpec): () => void;
}

const BINDINGS: Readonly<Record<CommandKind, ShortcutBinding>> = Object.freeze({
  open: { code: "KeyF", modifiers: ["primary"] },
  next: { code: "KeyG", modifiers: ["primary"] },
  previous: { code: "KeyG", modifiers: ["primary", "shift"] },
});

const IDS: Readonly<Record<CommandKind, string>> = Object.freeze({
  open: COMMAND_ID,
  next: NEXT_COMMAND_ID,
  previous: PREV_COMMAND_ID,
});

function defaultsFor(
  kind: CommandKind,
): Readonly<Partial<Record<(typeof PROFILES)[number], ShortcutBinding>>> {
  return Object.freeze(Object.fromEntries(PROFILES.map(profile => [profile, BINDINGS[kind]])));
}

const ALIASES: readonly string[] = Object.freeze([
  "search conversation",
  "find in chat",
  "regex search",
]);

/** Build one shortcut command definition; passes through whenever a modal is active. */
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
      context.modal !== null ? { status: "pass" } : { status: "handled", run },
  };
}

/** Register one command best-effort so a chord conflict never breaks the plugin. */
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
