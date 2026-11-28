/**
 * The panel view.
 *
 * Mounted inside `shell.overlay` for lifecycle and theme, rendered through a
 * portal onto `document.body` for two reasons the layout forces: the overlay
 * layer is a `z-index: 20` stacking context that can never paint above the
 * host's modals, and the host decides which dialog owns the foreground by
 * document order — a node inside the frame is always earlier than a later modal.
 *
 * Keyboard ownership is taken in two layers. The modal semantics (`role`,
 * `aria-modal`, `data-shortcut-modal`, `useModalLayer`) make the host mark every
 * other command blocked, and the five navigation keys are read at window capture
 * so the host's own capture listeners cannot answer them first. Escape then means
 * "one level up" before it means "close", which is the whole two-level model.
 */

import { EntryMark } from "dsh-fs-explorer/src/client/entry-mark.tsx";

import type { Copy } from "./copy.ts";
import { entryDirectory, fileMarkOf, isWorkspaceRow } from "./entry-mark.ts";
import { highlightOf, type PanelMode, type PanelModel } from "./panel-state.ts";
import type { PanelDomSlice, PanelPrimitives, ReactSlice } from "./react.ts";
import type { PanelRow } from "./rows.ts";
import { rowMenuItems, type RowMenuItemId } from "./row-menu.ts";
import { ROOT_ATTR } from "./styles.ts";
import type { PanelStore } from "./store.ts";

/** The modal id this panel publishes to the shortcut service. */
export const PANEL_MODAL = "command-panel";

/** One panel is open at a time, so fixed ids cannot collide on the page. */
const LIST_ID = "dcp-listbox";
const optionId = (index: number): string => `dcp-option-${String(index)}`;

/**
 * Everything the view may ask the runtime to do.
 *
 * Split from `PanelViewDeps` because the verbs are also the runtime's test seam:
 * a test can drive the panel the way its keys do without a React renderer.
 */
export interface PanelVerbs {
  readonly move: (delta: number) => void;
  readonly highlight: (index: number) => void;
  readonly setQuery: (query: string) => void;
  /** Placeholder and empty copy of the current built-in or contributed mode. */
  readonly modeText: () => { readonly placeholder: string; readonly empty: string };
  /**
   * Backspace on an empty field leaves command mode when the `>` mark put it
   * there. The view only swallows the key when this answers true, so ordinary
   * editing is untouched.
   */
  readonly backspaceToNavigate: () => boolean;
  readonly acceptActive: () => void;
  /**
   * The heavier confirm in switch mode: open the newest session of the
   * highlighted scope without showing the scope's list. A no-op in the other
   * modes, where the same chord already has a destination of its own.
   */
  readonly acceptFirst: () => void;
  /** Move the tree cursor up one level; no-op outside navigate mode. */
  readonly treeUp: () => void;
  /** Enter the highlighted directory; no-op when the row is not one. */
  readonly treeInto: () => void;
  /** Hand the highlighted file to the file workbench. */
  readonly revealActive: () => void;
  /** Open the highlighted file as a tab of the right column. */
  readonly openInSidebar: () => void;
  /**
   * Hand one named row to the file workbench. Separate from `revealActive`
   * because a menu acts on the row the gesture named, never on the cursor.
   */
  readonly revealRow: (row: PanelRow) => void;
  /** Open one named row as a tab of the right column. */
  readonly openRowInSidebar: (row: PanelRow) => void;
  /** Enter one named directory, as the right arrow does for the highlighted row. */
  readonly enterRow: (row: PanelRow) => void;
  /** Write one named row's path to the clipboard. */
  readonly copyRowPath: (row: PanelRow) => void;
  /** Whether the arrows currently belong to the tree rather than to the caret. */
  readonly treeActive: () => boolean;
  readonly accept: (row: PanelRow) => void;
  readonly dismiss: () => void;
  readonly back: () => void;
  readonly switchMode: (mode: PanelMode) => void;
  /** Breadcrumb of the drilled level, or null at the top level. */
  readonly crumbLabel: () => string | null;
  /**
   * Hand a key to the host commands the open panel's rows declare. Answers true
   * when one of them owns the chord, and the view then consumes the key so the
   * host's modal gate does not swallow it.
   */
  readonly shortcutKey: (event: KeyboardEvent, composing: boolean) => boolean;
}

/** Everything the view receives: the platform slices plus the runtime's verbs. */
export interface PanelViewDeps extends PanelVerbs {
  readonly React: ReactSlice;
  readonly dom: PanelDomSlice;
  readonly primitives: PanelPrimitives;
  readonly store: PanelStore;
  readonly copy: Copy;
  readonly document: Document;
}

const INPUT_PROPS = {
  type: "text",
  spellCheck: false,
  autoComplete: "off",
  "data-dcp-query": "",
  "data-testid": "command-panel-query",
  "data-modal-autofocus": "",
  // PageUp/PageDown move the list cursor here, not the scroll container. The
  // claim is "bare": the global page-key handler leaves the modifier-less
  // stroke alone while every chord — Shift names the session list — stays
  // with the global layer.
  "data-page-keys": "bare",
} as const;

/** What a confirm key means for the panel, once its modifiers are read. */
export type ConfirmIntent = "reveal" | "sidebar" | "first" | "accept";

/**
 * Read one confirm key into the destination it asks for.
 *
 * `⌘`/`Ctrl` is the heavier modifier. In navigate mode it keeps the file
 * workbench, so `⌘⇧↩` stays where it has always been; in switch mode there is no
 * file to hand over, and the heavier confirm means "skip the second list": open
 * the newest session of the scope the highlighted row names.
 *
 * Shift is the sidebar accent on Enter only: `⇧Tab` is reverse tabbing, and the
 * panel answers Tab as a second confirm key, so folding shift in there would
 * silently take a focus gesture.
 *
 * Recent mode is the exception that takes no accent at all: it has no file to
 * reveal and no second level to skip, so a chord that detoured would be a dead
 * key. One key, one meaning.
 *
 * @param event - the key, read for its `key` and its three modifiers.
 * @param mode - the mode the key is being read in.
 * @returns the destination the runtime should act on.
 */
export function confirmIntent(
  event: {
    readonly key: string;
    readonly metaKey: boolean;
    readonly ctrlKey: boolean;
    readonly shiftKey: boolean;
  },
  mode: PanelMode,
): ConfirmIntent {
  if (mode === "recent") return "accept";
  if (event.metaKey || event.ctrlKey) return mode === "switch" ? "first" : "reveal";
  if (event.shiftKey && event.key === "Enter") return "sidebar";
  return "accept";
}

/** Keys the panel answers itself while it is open. */
const OWNED_KEYS = new Set([
  "ArrowDown",
  "ArrowUp",
  "ArrowLeft",
  "ArrowRight",
  "PageDown",
  "PageUp",
  "Enter",
  "Tab",
  "Escape",
  "Backspace",
]);

/** The context menu a gesture opened: which row, where, and which item is armed. */
interface RowMenuState {
  readonly row: PanelRow;
  readonly x: number;
  readonly y: number;
  readonly active: number;
}

/** The menu for one row, or null when that row is not a file or directory. */
function rowMenuState(row: PanelRow, copy: Copy, x: number, y: number): RowMenuState | null {
  if (rowMenuItems(row, copy).length === 0) return null;
  return { row, x, y, active: 0 };
}

/**
 * Whether a keydown asks for the context menu.
 *
 * Shift+F10 and the ContextMenu key are the platform equivalents. Any other
 * modifier belongs to a host chord, and an event another handler already
 * claimed stays claimed.
 */
function menuGesture(event: KeyboardEvent): boolean {
  if (event.defaultPrevented) return false;
  if (event.altKey || event.ctrlKey || event.metaKey) return false;
  if (event.key === "ContextMenu") return !event.shiftKey;
  return event.key === "F10" && event.shiftKey;
}

/** What one key means while a menu is open; undefined means "not the menu's". */
function menuIntent(event: KeyboardEvent): "close" | "previous" | "next" | "run" | undefined {
  switch (event.key) {
    case "Escape":
      return "close";
    case "ArrowUp":
      return "previous";
    case "ArrowDown":
      return "next";
    case "Enter":
      return "run";
    default:
      return undefined;
  }
}

/**
 * Build the React component bound to the runtime's actions.
 *
 * @param deps - React, portal, primitives, the store and the runtime's verbs.
 * @returns the component the slot renders; it returns null while closed.
 */
export function createPanelView(deps: PanelViewDeps): (props: unknown) => unknown {
  const { React, store, copy } = deps;
  const h = React.createElement;
  const dom = deps.document;

  return function CommandPanelView(): unknown {
    const snapshot = React.useSyncExternalStore(
      listener => store.subscribe(listener),
      () => store.getSnapshot(),
    );
    const rootRef = React.useRef<HTMLElement | null>(null);
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const [menu, setMenu] = React.useState<RowMenuState | null>(null);
    const composition = React.useMemo(() => deps.primitives.observeComposition(dom), []);
    const open = snapshot.open;

    React.useEffect(() => () => composition.dispose(), [composition]);

    // Closing the panel must not leave a menu behind for the next open.
    React.useEffect(() => {
      if (!open) setMenu(null);
    }, [open]);

    deps.primitives.useModalLayer(rootRef, open, deps.dismiss);

    React.useEffect(() => {
      if (!open) return;
      inputRef.current?.focus();
    }, [open]);

    React.useEffect(() => {
      if (!open || rootRef.current === null) return;
      const active = rootRef.current.querySelector('[data-dcp-row][data-active="true"]');
      if (active !== null && typeof (active as { scrollIntoView?: unknown }).scrollIntoView === "function") {
        (active as HTMLElement).scrollIntoView({ block: "nearest" });
      }
    }, [open, snapshot.model.highlight, snapshot.rows]);

    const clampMenu = (x: number, y: number): { readonly x: number; readonly y: number } => {
      const width = dom.defaultView?.innerWidth ?? 0;
      const height = dom.defaultView?.innerHeight ?? 0;
      return {
        x: width > 0 ? Math.min(x, Math.max(8, width - 200)) : x,
        y: height > 0 ? Math.min(y, Math.max(8, height - 160)) : y,
      };
    };

    const rowAnchor = (): { readonly x: number; readonly y: number } => {
      const active = rootRef.current?.querySelector('[data-dcp-row][data-active="true"]');
      if (active === null || active === undefined) return { x: 16, y: 64 };
      const rect = active.getBoundingClientRect();
      return { x: rect.left + 12, y: rect.bottom + 4 };
    };

    const runMenuItem = (row: PanelRow, id: RowMenuItemId): void => {
      setMenu(null);
      switch (id) {
        case "insert-path":
          deps.accept(row);
          return;
        case "reveal":
          deps.revealRow(row);
          return;
        case "sidebar":
          deps.openRowInSidebar(row);
          return;
        case "enter-directory":
          deps.enterRow(row);
          return;
        case "copy-path":
          deps.copyRowPath(row);
          return;
      }
    };

    /**
     * Own the navigation keys while the panel is open.
     *
     * Window capture is deliberate: the host installs its own capture listener at
     * boot, and Escape there doubles as the first stroke of its stop-sequence
     * chord, so anything later in the path never sees the key. Preventing the
     * default also stops `useModalLayer` from closing the panel behind our back.
     */
    React.useEffect(() => {
      if (!open) return undefined;
      const target = dom.defaultView ?? globalThis.window;
      if (target === undefined) return undefined;

      const onKeyDown = (event: KeyboardEvent): void => {
        // An open menu owns its four keys before the panel reads any of them;
        // otherwise Escape would go a level up instead of closing the menu.
        if (menu !== null) {
          const intent = menuIntent(event);
          if (intent !== undefined) {
            const items = rowMenuItems(menu.row, copy);
            event.preventDefault();
            event.stopPropagation();
            if (intent === "close") {
              setMenu(null);
              inputRef.current?.focus();
              return;
            }
            if (intent === "run") {
              const item = items[menu.active];
              if (item !== undefined) runMenuItem(menu.row, item.id);
              return;
            }
            const delta = intent === "next" ? 1 : -1;
            const active = items.length === 0 ? 0 : (menu.active + delta + items.length) % items.length;
            setMenu({ ...menu, active });
            return;
          }
          // Any other key dismisses the menu and keeps its panel meaning.
          setMenu(null);
        }
        if (menuGesture(event)) {
          const snapshot = store.getSnapshot();
          const row = snapshot.rows[highlightOf(snapshot.model, snapshot.rows.length)];
          if (row === undefined) return;
          const anchor = rowAnchor();
          const placed = clampMenu(anchor.x, anchor.y);
          const next = rowMenuState(row, copy, placed.x, placed.y);
          if (next === null) return;
          event.preventDefault();
          event.stopPropagation();
          setMenu(next);
          return;
        }
        if (!OWNED_KEYS.has(event.key)) {
          // A chord a row declares belongs to that row's command, but the host's
          // modal gate eats it before the command runs. The panel is the only
          // listener early enough to claim it back.
          if (deps.shortcutKey(event, composition.guards(event))) {
            event.preventDefault();
            event.stopPropagation();
          }
          return;
        }
        // The committing Enter of an IME session is not a confirmation: the host's
        // gate covers `composing`, `isComposing`, keyCode 229 and the one-shot
        // `ended` flag that makes Chinese input commit without selecting a row.
        if (composition.guards(event)) return;
        if (event.key === "Backspace") {
          // Deleting characters is the field's job; only the mode exit is ours.
          if (!deps.backspaceToNavigate()) return;
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        // Outside the tree the horizontal arrows belong to the text field: the
        // reader is moving a caret, not a directory cursor.
        if ((event.key === "ArrowLeft" || event.key === "ArrowRight") && !deps.treeActive()) return;
        event.preventDefault();
        event.stopPropagation();
        switch (event.key) {
          case "ArrowDown":
            deps.move(1);
            return;
          case "ArrowUp":
            deps.move(-1);
            return;
          case "PageDown":
            deps.move(8);
            return;
          case "PageUp":
            deps.move(-8);
            return;
          case "ArrowLeft":
            deps.treeUp();
            return;
          case "ArrowRight":
            deps.treeInto();
            return;
          case "Enter":
          case "Tab": {
            // Four destinations for one row: the path into the composer, the
            // file workbench, a tab of the right column, or — in switch mode —
            // the first session of the scope under the cursor.
            const intent = confirmIntent(event, deps.store.getSnapshot().model.mode);
            if (intent === "first") deps.acceptFirst();
            else if (intent === "reveal") deps.revealActive();
            else if (intent === "sidebar") deps.openInSidebar();
            else deps.acceptActive();
            return;
          }
          case "Escape":
            deps.back();
            return;
          default:
            return;
        }
      };

      target.addEventListener("keydown", onKeyDown, true);
      return () => target.removeEventListener("keydown", onKeyDown, true);
    }, [open, composition, menu]);

    if (!open) return null;
    const body = dom.body;
    if (body === null) return null;

    const { model, rows } = snapshot;
    const active = highlightOf(model, rows.length);
    const tree = deps.treeActive();
    // The accelerator's own promise, shown only where it does something the
    // plain confirm does not: a scope row in switch mode.
    const firstHint = model.mode === "switch" && rows[active]?.action.kind === "drill";

    const list: unknown[] = [];
    let group: string | undefined;
    rows.forEach((row, index) => {
      if (row.group !== undefined && row.group !== group) {
        list.push(h("div", { key: `group:${row.group}`, "data-dcp-group": "" }, row.group));
      }
      group = row.group;
      const fileMark = fileMarkOf(row);
      const workspace = isWorkspaceRow(row);
      const directory = entryDirectory(row);
      list.push(
        h(
          "div",
          {
            key: row.key,
            "data-dcp-row": "",
            "data-kind": row.action.kind,
            "data-entry": workspace ? "workspace" : row.kind,
            "data-active": index === active ? "true" : undefined,
            "data-weight": row.weight,
            id: optionId(index),
            role: "option",
            "aria-selected": index === active,
            title: fileMark !== undefined ? row.label : workspace ? row.alias : undefined,
            onMouseMove: () => {
              // The menu holds the row it named; the list cursor behind it
              // must not drift under the pointer.
              if (menu === null) deps.highlight(index);
            },
            onClick: () => deps.accept(row),
            onContextMenu: (event: Event) => {
              // The mouse gesture is the row's own, modifiers included: on
              // macOS Ctrl+click is a right click, and refusing it would leave
              // those readers with the browser's menu instead.
              const pointer = event as MouseEvent;
              const placed = clampMenu(pointer.clientX, pointer.clientY);
              const next = rowMenuState(row, copy, placed.x, placed.y);
              if (next === null) return;
              event.preventDefault();
              event.stopPropagation();
              setMenu(next);
            },
          },
          fileMark !== undefined ? h(EntryMark, { name: fileMark.name, kind: fileMark.kind }) : null,
          workspace ? workspaceFolder(h, deps.primitives.IconFolderCloseRegular, row.label) : null,
          h(
            "span",
            {
              "data-dcp-label": "",
              "data-tone": row.tone,
              ...(fileMark !== undefined ? { className: "fx-name" } : {}),
            },
            fileMark !== undefined ? fileMark.name : row.label,
          ),
          directory === undefined ? null : h("span", { className: "fx-row-dir" }, directory),
          fileMark !== undefined || row.detail === undefined ? null : h("span", { "data-dcp-detail": "" }, row.detail),
          row.hint === undefined
            ? null
            : h("span", { "data-dcp-hint": "", "data-tone": row.hintTone }, row.hint),
        ),
      );
    });

    const crumb = deps.crumbLabel();
    const modeText = deps.modeText();
    const status = statusLine(snapshot.status, snapshot.message, rows.length, model, copy, modeText.empty);

    const menuNode =
      menu === null
        ? null
        : h(
            "div",
            {
              "data-dcp-menu": "",
              role: "menu",
              "aria-label": copy.rowMenu.title,
              style: { left: `${String(menu.x)}px`, top: `${String(menu.y)}px` },
              onContextMenu: (event: Event) => event.preventDefault(),
            },
            ...rowMenuItems(menu.row, copy).map((item, index) =>
              h(
                "button",
                {
                  key: item.id,
                  type: "button",
                  role: "menuitem",
                  tabIndex: -1,
                  "data-dcp-menu-item": "",
                  "data-active": index === menu.active ? "true" : undefined,
                  // The field keeps focus while the menu is open, so every
                  // announcement still comes from the combobox pointer.
                  onMouseDown: (event: Event) => event.preventDefault(),
                  onMouseMove: () =>
                    setMenu(previous =>
                      previous === null || previous.active === index ? previous : { ...previous, active: index },
                    ),
                  onClick: () => runMenuItem(menu.row, item.id),
                },
                item.label,
              ),
            ),
          );

    const card = h(
      "div",
      { "data-dcp-card": "" },
      h(
        "div",
        { "data-dcp-head": "" },
        crumb === null
          ? null
          : h(
              "button",
              {
                type: "button",
                "data-dcp-crumb": "",
                title: crumb,
                onMouseDown: (event: Event) => event.preventDefault(),
                onClick: () => deps.back(),
              },
              `‹ ${crumb}`,
            ),
        h("input", {
          ...INPUT_PROPS,
          ref: inputRef,
          value: model.query,
          placeholder: crumb ?? modeText.placeholder,
          "aria-label": copy.title,
          // Focus never leaves the field, so the highlighted row is announced
          // through the combobox pointer rather than by moving focus onto it.
          role: "combobox",
          "aria-autocomplete": "list",
          "aria-controls": LIST_ID,
          "aria-expanded": rows.length > 0,
          "aria-activedescendant": rows.length > 0 ? optionId(active) : undefined,
          onChange: (event: { currentTarget: HTMLInputElement }) => deps.setQuery(event.currentTarget.value),
        }),
      ),
      rows.length === 0
        ? h(
            "div",
            {
              "data-dcp-status": "",
              "data-testid": "command-panel-status",
              "data-tone": snapshot.status === "error" ? "error" : undefined,
              // A failed read is the one state the reader must hear at once;
              // reading and empty answers can wait for the next pause.
              ...(snapshot.status === "error" ? { role: "alert" } : { "aria-live": "polite" }),
            },
            status,
          )
        : h(
            "div",
            { id: LIST_ID, "data-dcp-list": "", "data-testid": "command-panel-list", role: "listbox", "aria-label": copy.title },
            ...list,
          ),
      snapshot.notice === null
        ? null
        : h(
            "div",
            { "data-dcp-notice": "", "data-tone": snapshot.noticeTone ?? "info", "aria-live": "polite" },
            snapshot.notice,
          ),
      h(
        "div",
        { "data-dcp-foot": "" },
        h("span", null, copy.footer.move),
        tree ? h("span", null, copy.footer.tree) : null,
        h("span", null, copy.footer.accept),
        firstHint && copy.footer.first !== undefined ? h("span", null, copy.footer.first) : null,
        tree ? h("span", null, copy.footer.reveal) : null,
        tree && copy.footer.sidebar !== undefined ? h("span", null, copy.footer.sidebar) : null,
        h("span", null, crumb === null ? copy.footer.close : copy.footer.back),
      ),
    );

    return deps.dom.createPortal(
      h(
        "div",
        {
          ref: rootRef,
          [ROOT_ATTR]: "",
          "data-shortcut-modal": PANEL_MODAL,
          role: "dialog",
          "aria-modal": "true",
          "aria-label": copy.title,
          tabIndex: -1,
        },
        h("div", {
          "data-dcp-mask": "",
          "aria-hidden": "true",
          onClick: () => (menu === null ? deps.dismiss() : setMenu(null)),
        }),
        card,
        menuNode,
      ),
      body,
    );
  };
}

/**
 * The sidebar's folder, in front of a workspace title.
 *
 * The icon is the host primitive the sidebar header renders. When that
 * primitive is absent the file tree's closed folder stands in, so the row
 * still leads with a folder and no second glyph is drawn here.
 */
function workspaceFolder(
  h: ReactSlice["createElement"],
  icon: PanelPrimitives["IconFolderCloseRegular"],
  title: string,
): unknown {
  const glyph = icon === undefined ? h(EntryMark, { name: title, kind: "directory" }) : h(icon, { size: 16 });
  return h("span", { "data-dcp-folder": "", "aria-hidden": "true" }, glyph);
}

function statusLine(
  status: "idle" | "loading" | "ready" | "error",
  message: string | null,
  count: number,
  model: PanelModel,
  copy: Copy,
  empty: string,
): string {
  if (status === "error") return message ?? copy.failed;
  if (status === "loading" || status === "idle") return copy.loading;
  if (count === 0 && model.query !== "") return copy.noResults;
  return empty;
}
