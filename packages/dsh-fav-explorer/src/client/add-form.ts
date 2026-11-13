/* The portal owns focus, Abort and duplicate-submit lifecycle; React is supplied by the host loader. */
import type { AddFavoriteRequest, AddFavoriteResult } from "../shared.ts";
import { favoriteFailureMessage } from "./wire.ts";

export type FavoriteAddReact = Pick<
  typeof import("react"),
  "createElement" | "useEffect" | "useRef" | "useState"
>;

export interface FavoriteAddFormDeps {
  readonly React: FavoriteAddReact;
  readonly createRoot: typeof import("react-dom/client").createRoot;
  readonly createPortal: typeof import("react-dom").createPortal;
  readonly add: (request: AddFavoriteRequest, signal?: AbortSignal) => Promise<AddFavoriteResult>;
  readonly refresh: () => void;
  readonly notify: (text: string, tone?: "info" | "error") => void;
  readonly t: (key: string) => string;
  readonly document?: Document;
  readonly useModalLayer?: (
    dialog: { current: HTMLElement | null },
    open: boolean,
    onClose: () => void,
  ) => void;
}

export interface FavoriteAddFormController {
  open(): void;
  close(): void;
  dispose(): void;
}

interface ActiveDialog {
  readonly host: HTMLDivElement;
  readonly root: ReturnType<FavoriteAddFormDeps["createRoot"]>;
  readonly previousFocus: HTMLElement | null;
  readonly controller: AbortController;
}

const ADD_FORM_STYLES = `
[data-fav-add-overlay] {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: start center;
  padding: min(14vh, 120px) 16px 24px;
  background: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.32));
}
[data-testid="fav-add-dialog"] {
  box-sizing: border-box;
  width: min(440px, 100%);
  padding: 20px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-panel, 12px);
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-prominent);
  font: inherit;
}
[data-fav-add-title] { margin: 0 0 18px; font-size: 16px; line-height: 22px; font-weight: 600; }
[data-fav-add-field] { display: grid; gap: 6px; margin-bottom: 14px; }
[data-fav-add-field] label { color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 16px; }
[data-fav-add-field] input {
  box-sizing: border-box;
  width: 100%;
  min-height: 34px;
  padding: 6px 9px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm, 6px);
  outline: none;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
}
[data-fav-add-field] input:focus { border-color: var(--dsw-alias-state-business-primary); }
[data-fav-add-field] input::placeholder { color: var(--dsw-alias-label-tertiary); }
[data-fav-add-error] { min-height: 18px; margin: 0 0 10px; color: var(--dsw-alias-state-error-primary); font-size: 12px; }
[data-fav-add-actions] { display: flex; justify-content: flex-end; gap: 8px; }
[data-fav-add-actions] button {
  min-height: 32px;
  padding: 5px 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm, 6px);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  cursor: pointer;
}
[data-fav-add-actions] button[data-testid="fav-add-submit"] {
  border-color: var(--dsw-alias-state-business-primary);
  background: var(--dsw-alias-state-business-primary);
  color: var(--dsw-alias-bg-layer-1);
}
[data-fav-add-actions] button:disabled { cursor: default; opacity: 0.55; }
`;

interface FavoriteAddFieldOptions {
  readonly key: "group" | "label" | "resourcePath";
  readonly testId: string;
  readonly labelKey: string;
  readonly value: string;
  readonly update: (next: string) => void;
  readonly placeholder?: string;
}

export function createFavoriteAddForm(deps: FavoriteAddFormDeps): FavoriteAddFormController {
  const dom = deps.document ?? document;
  const { React } = deps;
  const h = React.createElement;
  let active: ActiveDialog | undefined;
  let disposed = false;

  function close(): void {
    const current = active;
    if (current === undefined) return;
    active = undefined;
    current.controller.abort();
    current.root.unmount();
    current.host.remove();
    if (current.previousFocus?.isConnected === true) current.previousFocus.focus();
  }

  function Dialog({ signal }: { readonly signal: AbortSignal }): ReturnType<FavoriteAddReact["createElement"]> {
    const dialogRef = React.useRef<HTMLElement | null>(null);
    const groupRef = React.useRef<HTMLInputElement | null>(null);
    const composition = React.useRef({ active: false, ended: false });
    const submitRef = React.useRef<() => Promise<void>>(async () => undefined);
    deps.useModalLayer?.(dialogRef, true, close);
    const [group, setGroup] = React.useState("");
    const [label, setLabel] = React.useState("");
    const [resourcePath, setResourcePath] = React.useState("");
    const [pending, setPending] = React.useState(false);
    const [error, setError] = React.useState("");
    const pendingRef = React.useRef(false);
    React.useEffect(() => groupRef.current?.focus(), []);

    const submit = async (): Promise<void> => {
      if (pendingRef.current) return;
      if (group.trim() === "") {
        setError(deps.t("add.groupRequired"));
        return;
      }
      if (label.trim() === "") {
        setError(deps.t("add.labelRequired"));
        return;
      }
      if (resourcePath.trim() === "") {
        setError(deps.t("add.resourceRequired"));
        return;
      }
      pendingRef.current = true;
      setPending(true);
      setError("");
      try {
        const result = await deps.add({ group, label, resourcePath }, signal);
        if (signal.aborted) return;
        if (!result.added) {
          setError(deps.t("add.exists"));
          return;
        }
        close();
        deps.refresh();
        deps.notify(`${deps.t("add.success")}${result.item.label}`, "info");
      } catch (cause) {
        if (!signal.aborted) setError(`${deps.t("add.failed")}：${favoriteFailureMessage(cause)}`);
      } finally {
        if (!signal.aborted) {
          pendingRef.current = false;
          setPending(false);
        }
      }
    };
    submitRef.current = submit;

    React.useEffect(() => {
      const target = dom.defaultView;
      if (target === null) return undefined;
      const contains = (value: EventTarget | null): boolean =>
        value instanceof target.Node && dialogRef.current?.contains(value) === true;
      const onCompositionStart = (event: Event): void => {
        if (!contains(event.target)) return;
        composition.current = { active: true, ended: false };
      };
      const onCompositionEnd = (event: Event): void => {
        if (!contains(event.target)) return;
        composition.current = { active: false, ended: true };
      };
      const onKeyDown = (event: KeyboardEvent): void => {
        if (!contains(event.target)) return;
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          close();
          return;
        }
        if (event.key === "Tab") {
          const dialog = dialogRef.current;
          if (dialog === null) return;
          const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(
            "input:not([disabled]), button:not([disabled])",
          ));
          if (focusable.length === 0) return;
          const current = focusable.indexOf(dom.activeElement as HTMLElement);
          const direction = event.shiftKey ? -1 : 1;
          const next = current < 0
            ? (event.shiftKey ? focusable.length - 1 : 0)
            : (current + direction + focusable.length) % focusable.length;
          event.preventDefault();
          event.stopPropagation();
          focusable[next]?.focus();
          return;
        }
        if (event.key !== "Enter") {
          composition.current.ended = false;
          return;
        }
        const element = event.target;
        if (!(element instanceof target.HTMLInputElement)) return;
        const guarded = composition.current.active
          || composition.current.ended
          || event.isComposing
          || event.keyCode === 229;
        event.preventDefault();
        event.stopPropagation();
        if (guarded) {
          if (!composition.current.active && !event.isComposing && event.keyCode !== 229) {
            composition.current.ended = false;
          }
          return;
        }
        void submitRef.current();
      };
      target.addEventListener("compositionstart", onCompositionStart, true);
      target.addEventListener("compositionend", onCompositionEnd, true);
      target.addEventListener("keydown", onKeyDown, true);
      return () => {
        target.removeEventListener("compositionstart", onCompositionStart, true);
        target.removeEventListener("compositionend", onCompositionEnd, true);
        target.removeEventListener("keydown", onKeyDown, true);
      };
    }, []);

    const field = ({ key, testId, labelKey, value, update, placeholder }: FavoriteAddFieldOptions) =>
      h("div", { "data-fav-add-field": "" },
        h("label", { htmlFor: testId }, deps.t(labelKey)),
        h("input", {
          ref: testId === "fav-add-group" ? groupRef : undefined,
          id: testId,
          "data-testid": testId,
          name: key,
          value,
          onChange: (event: { currentTarget: HTMLInputElement }) => {
            setError("");
            update(event.currentTarget.value);
          },
          placeholder: placeholder === undefined ? undefined : deps.t(placeholder),
          autoComplete: "off",
        }),
      );
    return h("div", { "data-fav-add-overlay": "" },
      h("style", null, ADD_FORM_STYLES),
      h("section", {
        ref: dialogRef,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "fav-add-title",
        "data-testid": "fav-add-dialog",
      },
        h("h2", { id: "fav-add-title", "data-fav-add-title": "" }, deps.t("add.title")),
        h("form", {
          noValidate: true,
          onSubmit: (event: { preventDefault(): void }) => {
            event.preventDefault();
            void submit();
          },
        },
          field({ key: "group", testId: "fav-add-group", labelKey: "add.group", value: group, update: setGroup, placeholder: "add.groupHint" }),
          field({ key: "label", testId: "fav-add-label", labelKey: "add.label", value: label, update: setLabel }),
          field({ key: "resourcePath", testId: "fav-add-resource", labelKey: "add.resource", value: resourcePath, update: setResourcePath }),
          h("p", { "data-fav-add-error": "", role: "alert" }, error),
          h("div", { "data-fav-add-actions": "" },
            h("button", { type: "button", "data-testid": "fav-add-cancel", onClick: close }, deps.t("add.cancel")),
            h("button", {
              type: "submit",
              "data-testid": "fav-add-submit",
              disabled: pending,
            }, deps.t("add.submit")),
          ),
        ),
      ),
    );
  }

  return {
    open() {
      if (disposed || active !== undefined) return;
      const previous = dom.activeElement;
      const previousFocus = previous !== null && typeof (previous as HTMLElement).focus === "function"
        ? previous as HTMLElement
        : null;
      const host = dom.createElement("div");
      host.setAttribute("data-fav-add-root", "");
      dom.body.append(host);
      const root = deps.createRoot(host);
      const controller = new AbortController();
      active = { host, root, previousFocus, controller };
      root.render(deps.createPortal(h(Dialog, { signal: controller.signal }), host));
    },
    close,
    dispose() {
      disposed = true;
      close();
    },
  };
}
