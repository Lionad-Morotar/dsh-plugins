/**
 * The "reload this page" command.
 *
 * Why a declared host command instead of a private keydown listener: the host
 * already owns keybinding state. `ctx.shortcuts` keeps one catalog that the
 * settings dialog renders and edits and that persists per device, so a second
 * listener here would be an invisible keymap nobody can find or change.
 *
 * Why it ships unbound: this machine's `⌘R` already belongs to session rename,
 * and a registration whose default collides with an existing binding is
 * refused before preferences are read. Shipping any default would therefore
 * either steal a chord the reader chose or fail to register at all, so the
 * command arrives with no default and the reader binds one in
 * 设置 → 通用 → 编辑快捷键.
 *
 * The page is the one this bundle was loaded into, which is why the action is
 * `location.reload()` and nothing else: `lib/` is served to an already-open
 * window, and a host restart does not necessarily hand that window a new
 * bundle.
 */
import type {
  FocusBinding,
  FocusCommandRegistration,
  FocusProfile,
  ShortcutRegistryLike,
} from "./focus.ts";

/**
 * Stable command id.
 *
 * Namespaced by product like `better.focusComposer`, and also the id the
 * command panel's `panel.reload` row declares, so the row shows the keycap the
 * reader binds here instead of a second, independent chord.
 */
export const RELOAD_COMMAND_ID = "better.reloadPage";

/**
 * Message key of the command label.
 *
 * The host's shortcut catalog reads the label on every refresh, outside any
 * React tree, so the dictionary that answers it is a separate module and the
 * key is shared rather than spelled twice in two files.
 */
export const RELOAD_LABEL_KEY = "command.reloadPage";

/**
 * English fallback, used only when the host has no locale service to bind.
 *
 * The dictionary is the source of truth; this string exists so a host without
 * `locale` shows a sentence instead of the raw message key.
 */
export const RELOAD_LABEL_FALLBACK = "Reload page";

/** Search terms the settings dialog matches besides the label. */
export const RELOAD_ALIASES: readonly string[] = Object.freeze([
  "reload",
  "refresh",
  "重载",
  "刷新",
]);

/** No shipped default on any profile; see the module comment. */
export const RELOAD_DEFAULTS: Readonly<Partial<Record<FocusProfile, FocusBinding>>> = Object.freeze({});

/**
 * Where the chord fires from.
 *
 * `editable` is deliberate: reloading while the composer has focus is the
 * common case. `terminal` is not: a reload would take the shell with it, so the
 * chord stays with whatever the terminal wants it for.
 */
export const RELOAD_REGIONS: readonly string[] = Object.freeze(["page", "editable"]);

/**
 * The locale service's translator, or undefined when it is not mounted.
 *
 * The return is widened to allow undefined because a key the dictionary does
 * not carry can resolve to nothing; `reloadLabel` turns that into the English
 * fallback instead of printing a raw message key.
 */
export type ReloadTranslator = ((key: string) => string | undefined) | undefined;

/**
 * Resolve the label the settings dialog shows.
 *
 * Bound lazily on every call, like the focus command: the dictionary and the
 * active locale can both change while the command stays registered.
 * @param translate - the `better` namespace translator, when available.
 * @returns the localized label, or the English fallback without a translator.
 */
export function reloadLabel(translate: ReloadTranslator): string {
  const text = translate?.(RELOAD_LABEL_KEY);
  return text === undefined || text.trim() === "" ? RELOAD_LABEL_FALLBACK : text;
}

/**
 * Build the command definition the host registers.
 *
 * @param reload - the navigation itself, injected so a test can count it.
 * @param label - localized command label, read through `reloadLabel`.
 * @returns the registration payload.
 */
export function reloadCommandSpec(
  reload: () => void,
  label: () => string,
): FocusCommandRegistration {
  return {
    id: RELOAD_COMMAND_ID,
    label,
    aliases: RELOAD_ALIASES,
    defaults: RELOAD_DEFAULTS,
    regions: RELOAD_REGIONS,
    // No modal exemption: while a dialog owns the keyboard its own keys win.
    // The command panel's row still reaches the reload by dispatching it
    // directly, so nothing is unreachable.
    modals: [],
    resolve: () => ({ status: "handled", run: reload }),
  };
}

/**
 * Register the command, best-effort.
 *
 * The same contract as `registerFocusCommand`: a host that rejects the
 * registration loses this one chord, never the rest of the package.
 * @param shortcuts - host shortcut service, or undefined outside a capable host.
 * @param reload - the navigation itself.
 * @param label - localized command label.
 * @param onError - called with the rejection reason, when the host gives one.
 * @returns a disposer releasing the registration.
 */
export function registerReloadCommand(
  shortcuts: ShortcutRegistryLike | undefined,
  reload: () => void,
  label: () => string,
  onError?: (message: string) => void,
): () => void {
  if (shortcuts === undefined || typeof shortcuts.register !== "function") return () => {};
  try {
    return shortcuts.register(reloadCommandSpec(reload, label));
  } catch (error) {
    onError?.(error instanceof Error ? error.message : String(error));
    return () => {};
  }
}
