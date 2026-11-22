/* Reapply disposes only this plugin's registrations and portal; loader require never installs React. */
import { createFavoriteAddForm } from "./add-form.ts";
import type { FavoriteAddFormController, FavoriteAddFormDeps } from "./add-form.ts";
import type {
  CommandPanelFace,
  FavoriteClientContext,
  LocaleFace,
  WorkbenchFace,
} from "./contracts.ts";
import { loadFavorites } from "./load.ts";
import { EN, LOCALE_NAMESPACE, ZH } from "./locales.ts";
import { createFavStorageWire, favoriteFailureMessage, listFavorites } from "./wire.ts";

export interface ClientContextLike extends FavoriteClientContext {
  readonly commandPanel: CommandPanelFace;
  readonly workbench?: WorkbenchFace | null;
  readonly locale: LocaleFace;
}

export const inject = ["commandPanel", "workbench", "locale", "remote", "sessions"];

type ModuleRequire = (specifier: string) => unknown;
let loaderRequire: ModuleRequire | null = null;

/** Capture the factory handover; React and ReactDOM stay platform-owned. */
export function boot(require: ModuleRequire): void {
  loaderRequire = require;
}

type AddFormPlatform = Pick<
  FavoriteAddFormDeps,
  "React" | "createRoot" | "createPortal" | "useModalLayer"
>;

function resolveAddFormPlatform(): AddFormPlatform | null {
  if (loaderRequire === null) return null;
  try {
    const React = loaderRequire("react") as FavoriteAddFormDeps["React"];
    const roots = loaderRequire("react-dom/client") as Pick<FavoriteAddFormDeps, "createRoot">;
    const dom = loaderRequire("react-dom") as Pick<FavoriteAddFormDeps, "createPortal">;
    const primitives = loaderRequire("@deepseek-ai/dsh-client-ui-primitives") as {
      readonly useModalLayer?: FavoriteAddFormDeps["useModalLayer"];
    };
    if (
      typeof React.createElement !== "function"
      || typeof React.useEffect !== "function"
      || typeof React.useRef !== "function"
      || typeof React.useState !== "function"
      || typeof roots.createRoot !== "function"
      || typeof dom.createPortal !== "function"
    ) return null;
    return {
      React,
      createRoot: roots.createRoot,
      createPortal: dom.createPortal,
      useModalLayer: primitives.useModalLayer,
    };
  } catch {
    return null;
  }
}

let registeredMode: (() => void) | undefined;
let registeredCommand: (() => void) | undefined;
let registeredAddCommand: (() => void) | undefined;
let registeredDictionaries: (() => void) | undefined;
let activeAddForm: FavoriteAddFormController | undefined;

export function apply(ctx: ClientContextLike): () => void {
  activeAddForm?.dispose();
  activeAddForm = undefined;
  registeredMode?.();
  registeredCommand?.();
  registeredAddCommand?.();
  registeredDictionaries?.();
  registeredMode = undefined;
  registeredCommand = undefined;
  registeredAddCommand = undefined;
  registeredDictionaries = undefined;

  let ownedAddForm: FavoriteAddFormController | undefined;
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
    load: request => loadFavorites(ctx, request, t),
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
        const focus = `abs:${configPath}`;
        workbench.viewFocus?.request("fs-explorer", focus);
        const opened = workbench.openViewOrSwitch("fs-explorer", focus);
        if (opened.focused) {
          workbench.viewFocus?.take("fs-explorer");
        } else if (!opened.opened) {
          workbench.viewFocus?.take("fs-explorer");
          // The only ways here are a missing View registration or no current
          // session, and both leave the reader without a way to reach the file.
          // The path is the one fact that still lets them open it by hand.
          throw new Error(`${t("edit.viewMissing")}（${configPath}）`);
        }
        context.close();
      } catch (error) {
        context.notify(`${t("edit.failed")}：${favoriteFailureMessage(error)}`, "error");
      }
    },
  });
  registeredCommand = offCommand;
  const offAddCommand = ctx.commandPanel.registerCommand({
    id: "fav.add",
    category: t("command.category"),
    label: t("command.add"),
    run: context => {
      activeAddForm?.dispose();
      activeAddForm = undefined;
      ownedAddForm = undefined;
      const platform = resolveAddFormPlatform();
      if (platform === null || typeof document === "undefined") {
        context.notify(t("add.unavailable"), "error");
        return;
      }
      context.close();
      try {
        const form = createFavoriteAddForm({
          ...platform,
          document,
          add: (request, signal) => createFavStorageWire(ctx).add(request, signal),
          refresh: () => context.refresh(),
          notify: (text, tone) => context.notify(text, tone),
          t,
        });
        ownedAddForm = form;
        activeAddForm = form;
        form.open();
      } catch (error) {
        context.notify(`${t("add.failed")}：${favoriteFailureMessage(error)}`, "error");
      }
    },
  });
  registeredAddCommand = offAddCommand;

  return () => {
    ownedAddForm?.dispose();
    if (activeAddForm === ownedAddForm) activeAddForm = undefined;
    ownedAddForm = undefined;
    if (registeredAddCommand === offAddCommand) {
      offAddCommand();
      registeredAddCommand = undefined;
    }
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
