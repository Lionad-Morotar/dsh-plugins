import type {
  CommandPanelFace,
  FavoriteClientContext,
  LocaleFace,
  WorkbenchFace,
} from "./contracts.ts";
import { loadFavorites } from "./load.ts";
import { EN, LOCALE_NAMESPACE, ZH } from "./locales.ts";
import { favoriteFailureMessage, listFavorites } from "./wire.ts";

export interface ClientContextLike extends FavoriteClientContext {
  readonly commandPanel: CommandPanelFace;
  readonly workbench?: WorkbenchFace | null;
  readonly locale: LocaleFace;
}

export const inject = ["commandPanel", "workbench", "locale", "remote", "sessions"];

type ModuleRequire = (specifier: string) => unknown;
let loaderRequire: ModuleRequire | null = null;

/** Capture the factory handover even though this React-free slice does not resolve platform components. */
export function boot(require: ModuleRequire): void {
  loaderRequire = require;
}

let registeredMode: (() => void) | undefined;
let registeredCommand: (() => void) | undefined;
let registeredDictionaries: (() => void) | undefined;

export function apply(ctx: ClientContextLike): () => void {
  registeredMode?.();
  registeredCommand?.();
  registeredDictionaries?.();
  registeredMode = undefined;
  registeredCommand = undefined;
  registeredDictionaries = undefined;

  const offLocale = ctx.locale.register(LOCALE_NAMESPACE, { zh: ZH, en: EN });
  registeredDictionaries = offLocale;
  const t = ctx.locale.bind(LOCALE_NAMESPACE);
  const offMode = ctx.commandPanel.registerMode({
    id: "fav",
    prefix: "fav ",
    label: t("mode.label"),
    placeholder: t("mode.placeholder"),
    empty: t("mode.empty"),
    interaction: "paths",
    load: request => loadFavorites(ctx, request),
  });
  registeredMode = offMode;
  const offCommand = ctx.commandPanel.registerCommand({
    id: "fav.edit",
    category: t("command.category"),
    label: t("command.edit"),
    run: async context => {
      try {
        const { configPath } = await listFavorites(ctx);
        const workbench = ctx.workbench;
        if (workbench == null || typeof workbench.openViewOrSwitch !== "function") {
          throw new Error(t("edit.workbenchMissing"));
        }
        const opened = workbench.openViewOrSwitch("fs-explorer", `abs:${configPath}`);
        if (!opened.opened) throw new Error(t("edit.viewMissing"));
        context.close();
      } catch (error) {
        context.notify(`${t("edit.failed")}：${favoriteFailureMessage(error)}`, "error");
      }
    },
  });
  registeredCommand = offCommand;

  return () => {
    if (registeredCommand === offCommand) {
      offCommand();
      registeredCommand = undefined;
    }
    if (registeredMode === offMode) {
      offMode();
      registeredMode = undefined;
    }
    if (registeredDictionaries === offLocale) {
      offLocale();
      registeredDictionaries = undefined;
    }
  };
}

export const clientPlugin = { name: "dsh-fav-explorer", inject, apply };

export default clientPlugin;
