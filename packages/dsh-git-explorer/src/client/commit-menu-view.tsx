/**
 * The row menu's rendering layer.
 *
 * Two renderings, one data shape. When the host seeds its primitive kit the menu
 * is the shell's own `Menu`: `contextual` positions it at the pointer, `portal`
 * escapes the panel's `overflow: hidden`, and the keyboard walk, the dismissal
 * rules and the focus hand-back come with it. When the kit is absent the same
 * entries render as this package's own card, so right-click stays usable on a
 * host that ships no primitives at all.
 *
 * The commit, ref and file rows share this component. Their builders decide the
 * rows and this layer only paints them, which is why the entry type is generic
 * and the test id is a prop: a second menu implementation would drift on the
 * dismissal and focus rules that are the expensive part.
 *
 * The fallback is deliberately small: a flat list, arrow keys and Escape. It
 * exists so the feature degrades, not so it can grow into a second menu
 * framework.
 */
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

import type { CommitMenuAnchor, MenuEntry } from "./commit-menu.ts";
import { resolveBranchKit, type HostMenuEntry } from "./platform.ts";

/** Props for one row context menu. */
export interface RowMenuProps {
  readonly entries: readonly MenuEntry[];
  readonly anchor: CommitMenuAnchor;
  readonly onSelect: (id: string) => void;
  readonly onClose: () => void;
  /** The control the keyboard goes back to when the menu closes. */
  readonly returnFocus: () => HTMLElement | null;
  /**
   * The fallback card's test id. The item id is derived from it, so every menu
   * keeps its own handle without a second naming table.
   */
  readonly testId?: string;
}

/** The default test id the commit and ref menus shipped under. */
const DEFAULT_TEST_ID = "gx-commit-menu";

/**
 * One entry in the host primitive's own data shape.
 *
 * A disabled row is still handed over: the row exists to keep the copy row in
 * its place across slices, and the host draws it as present but unusable.
 * @param entry - one menu row.
 * @returns the host's entry shape.
 */
function toHostEntry(entry: MenuEntry): HostMenuEntry {
  return { id: entry.id, label: entry.label, ...(entry.disabled === true ? { disabled: true } : {}) };
}

/**
 * Render one row's context menu.
 * @param props - the rows, where to open, the two gestures and the test id.
 * @returns the host menu, or this package's own card when the kit is absent.
 */
export function RowMenu({ entries, anchor, onSelect, onClose, returnFocus, testId }: RowMenuProps) {
  const kit = resolveBranchKit();
  // Read through a ref in the unmount cleanup below: the host may close the menu
  // on its own schedule, and the callback belongs to that render, not to
  // whatever the parent would hand over next.
  const returnFocusRef = useRef(returnFocus);
  returnFocusRef.current = returnFocus;

  // The host `Menu` restores focus itself when it is told where to go; this
  // also covers the fallback and host versions that only honour `autoFocus`.
  // The callback decides where "back" points when the row has left the page, so
  // this layer never has to know whether the row still exists.
  useEffect(
    () => () => {
      returnFocusRef.current()?.focus({ preventScroll: true });
    },
    [],
  );

  const choose = useCallback(
    (id: string): void => {
      onSelect(id);
      onClose();
    },
    [onSelect, onClose],
  );

  if (kit.Menu !== undefined) {
    const Menu = kit.Menu;
    return (
      <Menu
        open
        contextual
        portal
        autoFocus
        anchor={null}
        items={entries.map(toHostEntry)}
        onSelect={choose}
        onClose={onClose}
        // 0.2.2-rc.2 replaced `getAnchorRect` with `anchorPoint`; each host
        // ignores the prop it does not know, so both ride along across versions.
        anchorPoint={{ x: anchor.x, y: anchor.y }}
        getAnchorRect={() => new DOMRect(anchor.x, anchor.y, 0, 0)}
        returnFocus={() => returnFocusRef.current()}
        listClassName="gx-commit-menu-list"
      />
    );
  }
  return (
    <FallbackCommitMenu
      entries={entries}
      anchor={anchor}
      onSelect={choose}
      onClose={onClose}
      {...(testId === undefined ? {} : { testId })}
    />
  );
}

/**
 * The few theme tokens the card paints with.
 *
 * The card portals out of `.gx-root`, which is where the stylesheet defines the
 * `--gx-*` block, so the values it needs are restated here. The host that lands
 * on this path still publishes the shell's semantic tokens, and those resolve
 * on `body`.
 */
const MENU_SKIN = {
  "--gx-font": '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',
  "--gx-fs": "var(--dsh-content-font-size, 14px)",
  "--gx-text": "var(--dsw-alias-label-primary, inherit)",
  "--gx-border": "var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))",
  "--gx-panel-2": "var(--dsw-alias-bg-layer-2, Canvas)",
  "--gx-hover": "var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))",
} as CSSProperties;

/**
 * The card's own frame.
 *
 * A menu floats over other rows, so it must be opaque: a skin may publish
 * layer-2 with an alpha, so the raised surface is restated at alpha 1 instead of
 * trusting the token's alpha. Canvas is the system surface colour, which keeps
 * the card solid on a host that publishes no layer-2 at all.
 */
const CARD: CSSProperties = {
  position: "fixed",
  zIndex: 60,
  minWidth: 208,
  maxWidth: "min(320px, calc(100vw - 16px))",
  padding: 4,
  border: "1px solid var(--gx-border)",
  borderRadius: 8,
  background: "rgb(from var(--gx-panel-2) r g b / 1)",
  color: "var(--gx-text)",
  boxShadow: "0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent)",
  fontFamily: "var(--gx-font)",
  fontSize: "calc(var(--gx-fs) * 0.8571)",
  lineHeight: 1.45,
};

/** One row's resting frame; hover and focus chrome is layered in the component. */
const ITEM: CSSProperties = {
  display: "flex",
  alignItems: "center",
  width: "100%",
  minHeight: 26,
  padding: "0 10px",
  border: 0,
  borderRadius: 5,
  background: "transparent",
  color: "inherit",
  font: "inherit",
  textAlign: "left",
  cursor: "pointer",
};

/** A row parked for a later slice: present, legible, and plainly not runnable. */
const DISABLED_ITEM: CSSProperties = { ...ITEM, opacity: 0.45, cursor: "default" };

/**
 * Why a row cannot run, painted after its label.
 *
 * A disabled row without its reason is a grey mystery, and the reason is the
 * one thing that tells the reader the row is coming rather than broken. The
 * fallback card is the only surface that can paint it: the host primitive takes
 * a label and a disabled flag, nothing else.
 */
const REASON: CSSProperties = {
  marginLeft: "auto",
  paddingLeft: 12,
  color: "inherit",
  opacity: 0.9,
  fontSize: "0.92em",
  whiteSpace: "nowrap",
};

/** Props for the no-primitives card. */
interface FallbackCommitMenuProps {
  readonly entries: readonly MenuEntry[];
  readonly anchor: CommitMenuAnchor;
  readonly onSelect: (id: string) => void;
  readonly onClose: () => void;
  readonly testId?: string;
}

/**
 * The menu drawn without the host's primitive kit.
 *
 * Positioned fixed at the pointer and clamped into the viewport, dismissed by
 * Escape, by a click outside or by choosing a row. The first row takes focus so
 * the menu is keyboard-operable the moment it opens, which is also what makes
 * the focus hand-back meaningful: there is always something to hand it back
 * from.
 * @param props - entries, anchor and gestures.
 * @returns the card, portalled to the body when the host has a portal.
 */
function FallbackCommitMenu({ entries, anchor, onSelect, onClose, testId }: FallbackCommitMenuProps) {
  const card = useRef<HTMLDivElement>(null);
  const id = testId ?? DEFAULT_TEST_ID;
  const [hovered, setHovered] = useState<string | null>(null);
  const [position, setPosition] = useState<CSSProperties>({ left: anchor.x, top: anchor.y });

  // Measure once the card exists, then keep it inside the viewport. A menu that
  // opens past the right or bottom edge is unusable, and the pointer position is
  // the only thing known before layout.
  useEffect(() => {
    const element = card.current;
    if (element === null) return;
    const margin = 8;
    const width = element.offsetWidth;
    const height = element.offsetHeight;
    const left = Math.min(Math.max(anchor.x, margin), Math.max(margin, window.innerWidth - width - margin));
    const top = Math.min(Math.max(anchor.y, margin), Math.max(margin, window.innerHeight - height - margin));
    setPosition({ left, top });
  }, [anchor.x, anchor.y]);

  // Escape is claimed in the capture phase so no surrounding keymap sees it
  // first; the outside pointer test excludes the card so clicking a row is not
  // also a dismissal that beats the click.
  useEffect(() => {
    const onPointerDown = (event: PointerEvent): void => {
      if (!(event.target instanceof Node)) return;
      if (card.current?.contains(event.target) === true) return;
      onClose();
    };
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== "Escape" || event.isComposing) return;
      event.preventDefault();
      event.stopPropagation();
      onClose();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown, true);
    };
  }, [onClose]);

  // Disabled rows are skipped: a browser refuses focus on a disabled button, so
  // walking onto one would leave the arrow keys stuck at that index.
  useEffect(() => {
    card.current?.querySelector<HTMLElement>('[role="menuitem"]:not([disabled])')?.focus({ preventScroll: true });
  }, []);

  const move = (event: ReactKeyboardEvent<HTMLDivElement>): void => {
    const items = Array.from(card.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([disabled])') ?? []);
    if (items.length === 0) return;
    const current = items.findIndex(item => item === document.activeElement);
    let next: number | undefined;
    if (event.key === "ArrowDown") next = current < 0 ? 0 : (current + 1) % items.length;
    else if (event.key === "ArrowUp") next = current < 0 ? items.length - 1 : (current - 1 + items.length) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    event.stopPropagation();
    items[next]?.focus({ preventScroll: true });
  };

  const cardElement = (
    <div
      ref={card}
      className="gx-commit-menu"
      role="menu"
      data-testid={id}
      style={{ ...MENU_SKIN, ...CARD, ...position }}
      onKeyDown={move}
      onContextMenu={event => event.preventDefault()}
    >
      {entries.map(entry => (
        <button
          key={entry.id}
          type="button"
          role="menuitem"
          className="gx-commit-menu-item"
          data-testid={`${id}-item`}
          data-action={entry.id}
          disabled={entry.disabled === true}
          title={entry.reason}
          aria-description={entry.reason}
          style={entry.disabled === true ? DISABLED_ITEM : hovered === entry.id ? { ...ITEM, background: "var(--gx-hover)" } : ITEM}
          onMouseEnter={() => setHovered(entry.id)}
          onMouseLeave={() => setHovered(current => (current === entry.id ? null : current))}
          onClick={() => onSelect(entry.id)}
        >
          {entry.label}
          {entry.disabled === true && entry.reason !== undefined ? <span style={REASON}>{entry.reason}</span> : null}
        </button>
      ))}
    </div>
  );

  const portal = resolveBranchKit().createPortal;
  if (portal === undefined || typeof document === "undefined") return cardElement;
  return portal(cardElement, document.body);
}
