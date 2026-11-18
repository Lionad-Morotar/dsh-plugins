/**
 * The terminal dock's bottom surface.
 *
 * The slot is root-scoped and carries no session id, so the dock asks the core
 * service which conversation is on screen, asks the host which workspace-branch
 * that conversation belongs to, and renders the panels of that scope. Scope is
 * the product decision this file implements: those terminals belong to a working
 * tree on a branch, so every conversation in the same checkout shares them and a
 * checkout shows a different set. Process lifetime stays with the host's
 * `webTerminals` service under the scope's anchor session: this file decides
 * layout, focus and which panel the keyboard acts on, nothing else.
 *
 * Keyboard discipline: the dock reads three keys, all scoped to the dock element.
 * `Cmd/Ctrl+D` (and `Cmd+Insert` on macOS) splits the current panel, `Cmd/Ctrl+W`
 * arms the current panel and closes it on the second press, and `Esc` returns to
 * chat through the core's view seam. Everything else, including the workbench's
 * `Cmd/Ctrl+Shift+*` family, belongs to the core and is deliberately not read here.
 */
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ComponentType, type CSSProperties, type KeyboardEvent, type ReactNode, type RefObject } from "react";

import { attachResizeHandle, elasticLimitFor } from "dsh-resize/index.ts";

import { createTerminalPanel } from "./terminal-panel.tsx";
import { pickColumn } from "./column.ts";
import { hasOpenPopup, isOutsideFloats, readDismissOutside } from "./dismiss.ts";
import { clampDockHeight, clearDockHeight, DOCK_MIN_HEIGHT, readDockHeight, writeDockHeight, type DockHeightStorage } from "./dock-height.ts";
import { dockFrame, type DockFrame } from "./frame.ts";
import { resolvePortal } from "./platform.ts";
import { createDockController, type DockVisibilitySource } from "./dock-controller.ts";
import { createDockDismissal } from "./dock-dismiss.ts";
import { CLOSE_ARM_MS, IDLE_ARM, isArmed, pressClose, reconcileArm, type CloseArm } from "./close-arm.ts";
import { clearFocus, focusTokenFor, initialFocusState, noteShown, requestFocus, type FocusState } from "./focus-request.ts";
import { dockAction, detectPlatform } from "./keyboard.ts";
import {
  activePanelOfScope,
  panelsForScope,
  shouldOpenForScope,
  TERMINAL_PANEL_KIND,
  type DockPanel,
  type DockPanelKind,
  type DockState,
} from "./dock-state.ts";
import { kindPickerChoices, planPanelBody, type PanelBodyPlan, type PanelKindDescriptor } from "./panel-body.ts";
import { readSolidToken, watchSurfaceColors } from "./surface.ts";
import { scopeLabel, sessionScope, type ScopeResolution, type ScopeSource } from "./scope-client.ts";
import type { DockHost } from "./host.ts";
import type { TerminalRack } from "./rack.ts";
import type { Translate } from "./copy.ts";

/** What one dock mount closes over. */
export interface DockWiring {
  readonly dock: DockState;
  readonly rack: TerminalRack;
  readonly host: DockHost;
  readonly t: Translate;
  /** The core's observable switch; the dock follows it for its whole life. */
  readonly visibility: DockVisibilitySource;
  /** Resolves the workspace-branch scope of the session on screen. */
  readonly scopes: ScopeSource;
}

/**
 * Follow the core's dock switch for one mounted dock.
 *
 * The controller is the subscription point; React only projects the latest
 * value. Reading the source once here would reintroduce the defect this hook
 * exists to remove.
 * @param visibility - the core's read/subscribe face.
 * @returns whether the dock should currently occupy height.
 */
function useDockVisible(visibility: DockVisibilitySource): boolean {
  const [visible, setVisible] = useState(() => visibility.get());
  useEffect(() => {
    const controller = createDockController({ visibility, onChange: setVisible });
    return () => controller.dispose();
  }, [visibility]);
  return visible;
}

/** Rest height of the dock body in normal mode.
 *
 * The composer dock hangs below the composer card inside the conversation
 * column, bottom-flush. Sizing it by measuring `innerHeight - rect.top` feeds
 * the dock's own height back into the next measurement (the ResizeObserver on
 * the seat fires, `rect.top` has moved by the height just applied, the hook
 * applies it again), which ratchets the dock down to its floor a few frames
 * after every open. A viewport fraction has no such loop: it tracks window
 * height directly, and the inspector bottom panel sizes itself the same way.
 */
const DOCK_REST_HEIGHT = "clamp(120px, 32dvh, 300px)";

/** Horizontal air between the conversation column and the card, per side. */
const DOCK_INSET = 16;

/** Air between the card's bottom edge and the composer row it used to sit in. */
const DOCK_GAP = 8;

/** Air kept above the card at the frame's top. */
const DOCK_TOP_INSET = 24;

/** Narrower than this and the card stops following the column. */
const DOCK_MIN_WIDTH = 420;

/**
 * The card's entrance and exit, in the frame's own terms.
 *
 * The host slides the right panel with `transform var(--ds-transition-duration-slow)`
 * and `--ds-ease-in-out` (0.3s, cubic-bezier(.4, 0, .2, 1)); the dock leaves and
 * enters the same way so the two floating surfaces read as one behaviour. The
 * card is not covered by a frame edge the way a side panel is, so it also fades:
 * a card that only slid would look like a jump cut.
 */
const DOCK_SLIDE_MS = 300;
const DOCK_SLIDE_EASE = "cubic-bezier(0.4, 0, 0.2, 1)";
const DOCK_SLIDE_OFFSET = 12;

/** Where the card is in its entrance/exit, derived from the dock's own visibility. */
type DockPresence = "closed" | "entering" | "open" | "leaving";

/** Whether this reader asked the system to skip motion. */
function prefersReducedMotion(): boolean {
  return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Turn the dock's on/off fact into a four-phase entrance and exit.
 *
 * `closed` is the only phase without a box; the others exist so the exit can
 * finish before `display: none` takes the card away, and so the entrance starts
 * from an offset in one frame and moves in the next. The timings are deliberately
 * the frame's own, not a second animation language for the same gesture.
 * @param visible - the core's dock visibility.
 * @param durationMs - 0 when the reader asked for reduced motion.
 * @returns the phase to render.
 */
function useDockPresence(visible: boolean, durationMs: number): DockPresence {
  // Every mount starts closed, including one that arrives already visible: the
  // card's first paint is the same entrance a later open gets, instead of the
  // first open being the one time it snaps.
  const [phase, setPhase] = useState<DockPresence>("closed");
  useEffect(() => {
    if (visible) {
      setPhase(current => (current === "open" ? "open" : "entering"));
      let inner = 0;
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => setPhase("open"));
      });
      return () => {
        cancelAnimationFrame(outer);
        cancelAnimationFrame(inner);
      };
    }
    setPhase(current => (current === "closed" ? "closed" : "leaving"));
    const timer = setTimeout(() => setPhase("closed"), durationMs);
    return () => clearTimeout(timer);
  }, [visible, durationMs]);
  return phase;
}

/** The grab band along the card's top edge, and the pill that shows it is there. */
/** How many times one panel may be rebuilt before its error is shown for good. */
const DOCK_RESTART_BUDGET = 2;

const DOCK_GRIP_HEIGHT = 8;
const DOCK_GRIP_PILL = { width: 40, height: 3 } as const;

/**
 * The window-local storage both preferences live in: the dismissal rule and the
 * height this reader dragged the card to.
 *
 * The dismissal preference is read when a press arrives rather than captured at
 * mount, so a settings switch applies to the next click without a reload. The
 * height is read once at mount and updated by the dock's own resize handle.
 */
function deviceStorage(): DockHeightStorage | undefined {
  try {
    return typeof localStorage === "undefined" ? undefined : localStorage;
  } catch {
    return undefined;
  }
}

/**
 * The custom property the dock publishes for its surface.
 *
 * Read by every painted piece of chrome (including the lazy chunk's xterm theme)
 * so one opaque colour defines the dock; `--dsw-alias-*` remains the fallback for
 * the first frame, before the layout effect has measured the token. There is only
 * one surface on purpose: a second, slightly different fill for the panels reads
 * as a card inside a card.
 */
const SURFACE_PANEL = "--dsh-dock-surface";

/**
 * Measure the card's fixed box from the column and the composer row.
 *
 * Runs on the dock's own mount and on every resize of the row or an ancestor:
 * the composer grows with the draft, and the window moves all of them. The first
 * frames are re-read because the dock mounts while the session view is still
 * settling, and a single early reading can catch a column that has not finished
 * sizing.
 * @param anchor - the zero-size marker left in the composer row.
 * @param visible - whether the card is on screen; a hidden card has no box.
 * @returns the frame to render, or undefined before the first measurement.
 */
/**
 * The top of the composer the card has to clear.
 *
 * `[data-composer-dock]` is only the slot row inside the composer. The usage
 * strip and the input panel sit above it, inside one bottom-anchored stack whose
 * own box starts higher: anchoring on the slot row put the card's bottom edge
 * inside that stack, so the composer's opaque panel painted over the terminal.
 * The stack has no stable class or attribute, so it is found by shape: climb
 * while the ancestor still ends with the slot row at (about) the same bottom and
 * stays too short to be the page's scroll body. The first box that fails is the
 * page, and the last accepted top is the composer's.
 * @param wrap - the dock slot row inside the composer.
 * @returns the viewport y the card must end above.
 */
function composerTop(wrap: HTMLElement): number {
  const slot = wrap.getBoundingClientRect();
  const limit = window.innerHeight * 0.8;
  let top = slot.top;
  let node: Element | null = wrap.parentElement;
  for (let hop = 0; hop < 6 && node !== null && node !== document.body; hop += 1) {
    const box = node.getBoundingClientRect();
    if (box.height === 0) {
      node = node.parentElement;
      continue;
    }
    if (Math.abs(box.bottom - slot.bottom) > 8 || box.height > limit) break;
    top = box.top;
    node = node.parentElement;
  }
  return top;
}

function useDockFrame(anchor: RefObject<HTMLElement | null>, visible: boolean): DockFrame | undefined {
  const [frame, setFrame] = useState<DockFrame | undefined>(undefined);
  useLayoutEffect(() => {
    if (!visible) return;
    // The card itself is portalled to `body`, so the row it belongs to is found
    // through the marker that stays behind in the slot.
    const wrap = anchor.current?.closest("[data-composer-dock]") ?? null;
    if (!(wrap instanceof HTMLElement)) return;

    const ancestors: Element[] = [];
    let node: Element | null = wrap.parentElement;
    for (let hop = 0; hop < 8 && node !== null; hop += 1) {
      ancestors.push(node);
      node = node.parentElement;
    }

    const measure = (): void => {
      const column = pickColumn(ancestors.map(ancestor => ({
        box: ancestor.getBoundingClientRect(),
        isDocument: ancestor.tagName === "BODY" || ancestor.tagName === "HTML",
      })));
      if (column === undefined) return;
      const next = dockFrame({
        column: { left: column.left, width: column.right - column.left },
        anchorTop: composerTop(wrap),
        viewportHeight: window.innerHeight,
        inset: DOCK_INSET,
        gap: DOCK_GAP,
        minWidth: DOCK_MIN_WIDTH,
        topInset: DOCK_TOP_INSET,
      });
      setFrame(current => current
        && current.left === next.left
        && current.width === next.width
        && current.bottom === next.bottom
        && current.maxHeight === next.maxHeight
        ? current
        : next);
    };

    measure();
    const frames: number[] = [];
    if (typeof requestAnimationFrame === "function") {
      for (let index = 0; index < 3; index += 1) frames.push(requestAnimationFrame(measure));
    }

    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : undefined;
    observer?.observe(wrap);
    for (const ancestor of ancestors) observer?.observe(ancestor);
    window.addEventListener("resize", measure);
    return () => {
      for (const frame of frames) cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [anchor, visible]);
  return frame;
}

/**
 * Publish the dock's opaque surfaces as custom properties.
 *
 * Reading the tokens happens here rather than in CSS because a skin's token is
 * `#rrggbbaa`: computed styles hand the text back verbatim, and no CSS function
 * removes an alpha. `readSolidToken` strips it, keeping the skin's hue, so the
 * terminal is a solid panel of the skin's ground instead of a window onto the
 * moving picture. The values are written to the dock root and inherited by the
 * panels and the emulator's theme, so one measurement describes the whole dock.
 * @param ref - the dock root.
 * @param visible - whether the dock is on screen; a hidden dock still computes.
 */
function useDockSurface(ref: RefObject<HTMLDivElement | null>, visible: boolean): void {
  useLayoutEffect(() => {
    if (!visible) return;
    const node = ref.current;
    if (node === null) return;
    const read = (): void => {
      const base = readSolidToken(node, "--dsw-alias-bg-base", "");
      if (base === "") return;
      const surface = readSolidToken(node, "--dsw-alias-bg-layer-1", base);
      const next = surface === "" ? base : surface;
      if (node.style.getPropertyValue(SURFACE_PANEL) !== next) node.style.setProperty(SURFACE_PANEL, next);
    };
    read();
    return watchSurfaceColors(read);
  }, [ref, visible]);
}

const rootStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  // The card is out of flow on purpose: the conversation keeps its height and
  // the terminal hangs over the transcript instead of pushing it up. Geometry
  // comes from `useDockFrame`, one measured box per layout event.
  position: "fixed",
  // Above the conversation, below the host's right panel (z 10) and its
  // fullscreen presentation (40): a side panel the reader opened must not be
  // covered by a terminal that happens to be open too.
  zIndex: 8,
  border: "1px solid color-mix(in srgb, currentColor 14%, transparent)",
  borderRadius: 14,
  boxShadow: "var(--dsw-elevation-prominent)",
  // Children paint to the rounded edge so the card reads as one surface. Not a
  // clip-path: an inset round() clips the border stroke itself, and the four
  // corners lose their line.
  overflow: "hidden",
  // Solid, not a wash: the dock can hang over a skin's moving background, and a
  // terminal needs one stable ground. `--dsh-dock-surface` is the token with its
  // alpha stripped; the token itself is only the first-frame fallback.
  background: `var(${SURFACE_PANEL}, var(--dsw-alias-bg-layer-1))`,
  boxSizing: "border-box",
  // The dock body owns its scrolling; a wheel at an end must not chain into the
  // conversation scroller this panel is nested in.
  overscrollBehavior: "contain",
};
// The top edge is the height grip. It sits above the header in paint order (a
// two-pixel band would otherwise lose to the tab strip's hover state) and is
// invisible except for the pill, so the card reads as one surface until the
// pointer arrives.
const gripStyle: CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  height: DOCK_GRIP_HEIGHT,
  zIndex: 2,
  cursor: "ns-resize",
  touchAction: "none",
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "center",
  // The band is a hit target, not a surface: it must not swallow the header's
  // own clicks outside those few pixels.
  background: "transparent",
};
const gripPillStyle: CSSProperties = {
  width: DOCK_GRIP_PILL.width,
  height: DOCK_GRIP_PILL.height,
  marginTop: 2,
  borderRadius: 2,
  background: "color-mix(in srgb, currentColor 18%, transparent)",
  pointerEvents: "none",
};

// No rule under the header and no border around the panes: the dock is one
// surface, and every nested edge made it look like cards stacked in a card.
const headerStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 8,
  padding: "5px 12px",
};
const actionsStyle: CSSProperties = { display: "flex", alignItems: "center", gap: 2 };
// Mid-section of the single-row header: session tabs with inline close, then
// the new-terminal button. No own border, the header's bottom rule is enough.
const tabStripStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 4,
  minWidth: 0,
  overflow: "hidden",
};
const scopeChipStyle: CSSProperties = {
  flex: "none",
  maxWidth: 160,
  marginRight: 2,
  fontSize: 11,
  lineHeight: 1.6,
  opacity: 0.55,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};
// The panes tile the body edge to edge. The only line between them is the left
// border of every pane but the first, which keeps the dock one surface and still
// lets a panel body paint its own transparent background.
const bodyStyle: CSSProperties = {
  display: "grid",
  flex: 1,
  minHeight: 0,
  padding: 0,
  boxSizing: "border-box",
  overscrollBehavior: "contain",
};
const paneCellStyle: CSSProperties = {
  display: "grid",
  minWidth: 0,
  minHeight: 0,
};
const emptyStyle: CSSProperties = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 6,
  padding: 24,
  textAlign: "center",
  fontSize: 12,
};
const buttonStyle: CSSProperties = {
  border: "none",
  background: "transparent",
  color: "inherit",
  cursor: "pointer",
  fontSize: 12,
  opacity: 0.72,
  padding: "2px 6px",
  borderRadius: 6,
};
const tabStyle: CSSProperties = {
  ...buttonStyle,
  fontSize: 11,
  padding: "2px 8px",
  borderRadius: 5,
};
const tabActiveStyle: CSSProperties = {
  ...tabStyle,
  opacity: 1,
  background: "color-mix(in srgb, currentColor 9%, transparent)",
};

/** One header control. */
function IconButton({
  label,
  onClick,
  title,
  children,
}: {
  readonly label: string;
  readonly onClick: () => void;
  readonly title?: string;
  readonly children: ReactNode;
}) {
  return (
    <button type="button" aria-label={label} title={title ?? label} onClick={onClick} style={buttonStyle}>
      {children}
    </button>
  );
}

const menuStyle: CSSProperties = {
  position: "absolute",
  top: "100%",
  left: 0,
  zIndex: 30,
  display: "flex",
  flexDirection: "column",
  minWidth: 120,
  padding: 4,
  borderRadius: 8,
  border: "1px solid color-mix(in srgb, currentColor 18%, transparent)",
  background: "color-mix(in srgb, currentColor 6%, var(--dsh-dock-surface, var(--dsh-bg, inherit)))",
  // The dock body scrolls its own panels; the picker must escape it, and the
  // dock root clips overflow so the popup also has to sit above it in paint.
  boxShadow: "0 8px 24px rgb(0 0 0 / 0.35)",
};

/**
 * The secondary interaction on `+`: pick a registered kind.
 *
 * The plain `+` click keeps opening a terminal (muscle memory), so the kinds
 * live behind this chevron and only while at least one is registered. The
 * menu is a `role="menu"`, which the dock's Escape routing already treats as
 * "a popup owns Escape", so closing on Escape here is the whole contract.
 */
function PlusPicker({
  choices,
  onPick,
  t,
}: {
  readonly choices: readonly { readonly kind: string; readonly title: string }[];
  readonly onPick: (kind: string) => void;
  readonly t: Translate;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent): void => {
      if (rootRef.current === null) return;
      if (event.target instanceof Node && rootRef.current.contains(event.target)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  if (choices.length === 0) return null;
  return (
    <span ref={rootRef} style={{ position: "relative", display: "inline-flex" }}>
      <IconButton label={t("dock.newKind")} onClick={() => setOpen(value => !value)}>
        ▾
      </IconButton>
      {open && (
        <div role="menu" aria-label={t("dock.newKind")} style={menuStyle}
          onKeyDown={event => {
            if (event.key === "Escape") {
              event.stopPropagation();
              setOpen(false);
            }
          }}
        >
          {choices.map(choice => (
            <button
              key={choice.kind}
              type="button"
              role="menuitem"
              data-panel-kind-option={choice.kind}
              style={buttonStyle}
              onClick={() => {
                setOpen(false);
                onPick(choice.kind);
              }}
            >
              {choice.title}
            </button>
          ))}
        </div>
      )}
    </span>
  );
}

/**
 * The mount lifecycle identity of one kind body: the registered kind, its
 * mount closure and the session. The plan object itself is rebuilt on every
 * render (`planPanelBody` re-runs against a fresh registry snapshot), so
 * keying the mount effect on it would dispose and remount the panel on every
 * dock state change. The mount closure is the stable stand-in: the core's
 * kind ledger hands out the same descriptor until the kind is re-registered,
 * and a new closure is exactly the edge that must remount.
 */
export function kindMountIdentity(
  plan: Extract<PanelBodyPlan, { readonly plan: "kind" }>,
  sessionId: string,
): readonly [string, PanelKindDescriptor["mount"], string] {
  return [plan.kind, plan.mount, sessionId];
}

/**
 * Build the dock component for one mount.
 * @param wiring - dock state, view rack, host seams and the translate seat.
 * @returns the component registered into the conversation dock slot.
 */
export function createTermDockView({ dock, rack, host, t, visibility, scopes }: DockWiring): ComponentType {
  const TerminalPanel = createTerminalPanel({ t });
  let panelSeq = 0;
  const nextPanelId = (kind: DockPanelKind): string => `${kind}-${(panelSeq += 1)}`;

  /** The tab title for one panel: its kind's title, or the terminal ordinal. */
  const panelLabel = (panel: DockPanel, index: number): string =>
    panel.kind === TERMINAL_PANEL_KIND
      ? `${t("dock.panel")} ${String(index + 1)}`
      : (host.panelKinds().find(entry => entry.kind === panel.kind)?.title ?? panel.kind);

  /** One registered-kind body; the mount owns everything inside its element. */
  function KindPanelBody({ plan, sessionId, label }: {
    readonly plan: Extract<PanelBodyPlan, { readonly plan: "kind" }>;
    readonly sessionId: string;
    readonly label: string;
  }) {
    const hostRef = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
      const element = hostRef.current;
      if (element === null) return;
      const dispose = plan.mount(element, { sessionId });
      return () => {
        if (typeof dispose === "function") dispose();
      };
    }, kindMountIdentity(plan, sessionId));
    return (
      <div
        ref={hostRef}
        aria-label={label}
        data-panel-kind={plan.kind}
        style={{ width: "100%", height: "100%", minHeight: 0, overflow: "hidden", boxSizing: "border-box" }}
      />
    );
  }

  /** One panel body; owns the first `rack.open` for a terminal panel. */
  function DockBody({ panel, label, focusToken, onRestart }: {
    panel: DockPanel;
    label: string;
    focusToken: number;
    onRestart: () => void;
  }) {
    const plan = planPanelBody(panel.kind, host.panelKinds());
    if (plan.plan === "unknown") {
      return (
        <div style={emptyStyle} role="note">{`${t("dock.unknownKind")} · ${panel.kind}`}</div>
      );
    }
    if (plan.plan === "kind") {
      const sessionId = panel.sessionId ?? "";
      return <KindPanelBody plan={plan} sessionId={sessionId} label={label} />;
    }
    const [binding] = useState(() =>
      panel.sessionId === undefined ? undefined : rack.open(panel.scopeKey, panel.id, panel.sessionId),
    );
    if (binding === undefined) {
      return (
        <div style={emptyStyle}>{t("dock.serviceMissing")}</div>
      );
    }
    return <TerminalPanel binding={binding} label={label} focusToken={focusToken} onRestart={onRestart} />;
  }

  function TermDock() {
    const visible = useDockVisible(visibility);
    const snapshot = useSyncExternalStore(dock.subscribe, dock.snapshot);
    // A restart replaces the panel's view, and a view is bound at mount, so the
    // cell is keyed by attempt: bumping it is what mounts the new process. The
    // count is capped because a shell that cannot spawn would otherwise be
    // restarted by every fresh mount and never let its reason reach the reader.
    const [attempts, setAttempts] = useState<Record<string, number>>({});
    const restartPanel = (scopeKey: string, panelId: string, anchor: string | undefined): void => {
      if (anchor === undefined) return;
      const key = `${scopeKey}:${panelId}`;
      if ((attempts[key] ?? 0) >= DOCK_RESTART_BUDGET) return;
      if (rack.restart(scopeKey, panelId, anchor) === undefined) return;
      setAttempts(current => ({ ...current, [key]: (current[key] ?? 0) + 1 }));
    };
    const shown = visible && snapshot.mode !== "minimized";
    const [focusState, setFocusState] = useState<FocusState>(() => initialFocusState(shown));
    if (focusState.shown !== shown) setFocusState(noteShown(focusState, shown));

    const sessionId = host.currentSessionId();
    const terminals = host.terminals();

    // The scope is fetched per (session, visible edge). The session id is kept
    // beside the answer so the auto-open below never runs against the previous
    // session's scope while the new one is in flight.
    const [resolved, setResolved] = useState<{ sessionId: string; resolution: ScopeResolution } | null>(null);
    useEffect(() => {
      if (!visible || sessionId === undefined) return undefined;
      const controller = new AbortController();
      let live = true;
      void scopes.resolve(sessionId, controller.signal).then(next => {
        if (!live) return;
        setResolved({ sessionId, resolution: next ?? sessionScope(sessionId) });
      });
      return () => {
        live = false;
        controller.abort();
      };
    }, [scopes, sessionId, visible]);

    // The previous resolution keeps rendering while the next one is in flight:
    // a session switch inside one checkout must not unmount the emulators, and a
    // switch across scopes swaps the panels only once the answer is known.
    const resolution = resolved?.resolution;
    const scope = resolution?.scope;
    const anchor = resolution?.anchor;
    const resolvedForCurrent = resolved !== null && resolved.sessionId === sessionId;
    const scopeKey = scope?.key;
    const panels = panelsForScope(snapshot.panels, scopeKey);
    const activeId = activePanelOfScope(snapshot.panels, snapshot.activeId, scopeKey);

    const claimFocus = (panelId: string | undefined): void => {
      if (panelId === undefined) return;
      setFocusState(state => requestFocus(state, panelId));
    };

    // A scope switch must not carry a pending focus claim into the next scope's
    // freshly mounted panes.
    useEffect(() => {
      setFocusState(state => clearFocus(state));
    }, [scopeKey]);

    // Opening the dock can create its first panel in the same commit: the
    // visibility edge names no target, so the auto-open below takes the caret
    // when it opens one. The row is only mounted while the core says the dock is
    // visible, which is why the initial value is the first observation's state —
    // the very first `⌘⇧M` has no hidden-to-shown edge to observe. A later
    // session switch never sets this flag, which is what keeps it from dragging
    // the caret out of the conversation.
    const pendingOpenFocus = useRef(shown);
    const previousShown = useRef(shown);
    useEffect(() => {
      const was = previousShown.current;
      previousShown.current = shown;
      if (!shown || was) return;
      const target = activePanelOfScope(dock.snapshot().panels, dock.snapshot().activeId, scopeKey);
      if (target !== undefined) claimFocus(target);
      else pendingOpenFocus.current = true;
    }, [shown, scopeKey, dock]);

    // A dock with no panel for this scope has nothing to show; opening one is the
    // dock's own responsibility (there is no session props to carry it). Only
    // while the dock is open: a hidden dock that kept following the session
    // would start a shell for every conversation browsed, and a reader who never
    // opens the terminal must not pay that.
    useEffect(() => {
      if (!visible || scope === undefined || !resolvedForCurrent) return;
      const current = dock.snapshot();
      const key = scope.key;
      if (!shouldOpenForScope({ visible, panels: current.panels, scopeKey: key })) {
        pendingOpenFocus.current = false;
        const target = activePanelOfScope(current.panels, current.activeId, key);
        if (target !== undefined && current.activeId !== target) dock.activate(target);
        return;
      }
      const id = nextPanelId(TERMINAL_PANEL_KIND);
      dock.open(id, { scopeKey: key, ...(anchor === undefined ? {} : { sessionId: anchor }) });
      if (pendingOpenFocus.current) {
        pendingOpenFocus.current = false;
        claimFocus(id);
      }
    }, [dock, visible, scope, resolvedForCurrent]);

    const splitPanel = (): void => {
      const current = dock.snapshot();
      const target = activePanelOfScope(current.panels, current.activeId, scopeKey);
      if (target === undefined) return;
      dock.split(target);
      const after = dock.snapshot();
      if (after.panels.length === current.panels.length) return;
      claimFocus(after.activeId ?? undefined);
    };

    const openPanel = (kind: string): void => {
      if (scope === undefined) return;
      const id = nextPanelId(kind);
      dock.open(id, { scopeKey: scope.key, kind, ...(anchor === undefined ? {} : { sessionId: anchor }) });
      claimFocus(id);
    };

    const closePanel = (id: string): void => {
      const panel = dock.snapshot().panels.find(entry => entry.id === id);
      if (panel === undefined) return;
      rack.release(panel.scopeKey, panel.id);
      dock.close(id);
    };

    // The mark names one panel and a deadline. It lives in a ref because the
    // second press has to see the first one synchronously, and in state because
    // the tab's close mark has to repaint. A timer drops it when the deadline
    // passes with no second press.
    const armRef = useRef<CloseArm>(IDLE_ARM);
    const [armedId, setArmedId] = useState<string | null>(null);
    const armTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const setArm = (arm: CloseArm): void => {
      armRef.current = arm;
      setArmedId(arm.panelId);
      if (armTimer.current !== undefined) clearTimeout(armTimer.current);
      armTimer.current = arm.panelId === null ? undefined : setTimeout(() => setArm(IDLE_ARM), CLOSE_ARM_MS);
    };
    useEffect(() => () => {
      if (armTimer.current !== undefined) clearTimeout(armTimer.current);
    }, []);
    const reconciled = reconcileArm(armRef.current, panels.map(panel => panel.id));
    if (reconciled !== armRef.current) setArm(reconciled);

    // Escape is handled on the document, where it also works while the reader's
    // focus is in the composer. What is left here is the dock's own keymap.
    const handleKeyDown = (event: KeyboardEvent<HTMLElement>): void => {
      const action = dockAction(event.nativeEvent, detectPlatform());
      if (action === undefined) return;
      event.preventDefault();
      event.stopPropagation();
      if (action === "split") {
        splitPanel();
        return;
      }
      const target = activePanelOfScope(dock.snapshot().panels, dock.snapshot().activeId, scopeKey);
      if (target === undefined) return;
      const pressed = pressClose(armRef.current, target, Date.now());
      setArm(pressed.arm);
      if (pressed.close) closePanel(target);
    };

    const rootRef = useRef<HTMLDivElement | null>(null);
    // The marker stays in the composer row; the card itself is portalled out of
    // the conversation subtree so its fixed box keeps meaning the viewport.
    const anchorRef = useRef<HTMLSpanElement | null>(null);
    const frame = useDockFrame(anchorRef, visible);
    useDockSurface(rootRef, visible);
    const motion = prefersReducedMotion() ? 0 : DOCK_SLIDE_MS;
    const presence = useDockPresence(visible, motion);

    // The remembered height is the reader's, the live one is the drag's. Both are
    // bounded on use rather than on write: a short window clamps what is drawn
    // without discarding what a tall window was told.
    const [rememberedHeight, setRememberedHeight] = useState<number | null>(() => readDockHeight(deviceStorage()));
    const [dragHeight, setDragHeight] = useState<number | null>(null);

    const gripRef = useRef<HTMLDivElement | null>(null);
    const resizeState = useRef({ frame, dragHeight, rememberedHeight });
    resizeState.current = { frame, dragHeight, rememberedHeight };
    const measureDockHeight = (): number => {
      const height = rootRef.current?.getBoundingClientRect().height ?? 0;
      return height > 0 ? height : resizeState.current.dragHeight ?? resizeState.current.rememberedHeight ?? DOCK_MIN_HEIGHT;
    };
    // The fluid default may be shorter than the interactive resize floor.
    const accessibleMinHeight = (): number => Math.min(
      DOCK_MIN_HEIGHT,
      resizeState.current.frame?.maxHeight ?? DOCK_MIN_HEIGHT,
      Math.round(measureDockHeight()),
    );
    useEffect(() => {
      const grip = gripRef.current;
      if (!visible || snapshot.mode !== "docked" || grip === null) return undefined;
      return attachResizeHandle(grip, {
        axis: "y",
        direction: -1,
        bounds: () => ({
          min: Math.min(DOCK_MIN_HEIGHT, resizeState.current.frame?.maxHeight ?? DOCK_MIN_HEIGHT),
          max: resizeState.current.frame?.maxHeight ?? DOCK_MIN_HEIGHT + 1_000_000,
        }),
        measure: measureDockHeight,
        get valuemin() { return accessibleMinHeight(); },
        value: () => resizeState.current.dragHeight ?? resizeState.current.rememberedHeight,
        preview: height => {
          resizeState.current.dragHeight = height;
          setDragHeight(height);
        },
        commit: height => {
          resizeState.current.dragHeight = null;
          setDragHeight(null);
          // A frame shorter than the normal minimum has no adjustable range.
          if (height < DOCK_MIN_HEIGHT) return;
          resizeState.current.rememberedHeight = height;
          setRememberedHeight(height);
          writeDockHeight(deviceStorage(), height);
        },
        restore: () => {
          resizeState.current.dragHeight = null;
          setDragHeight(null);
        },
        onReset: () => {
          resizeState.current.dragHeight = null;
          resizeState.current.rememberedHeight = null;
          setDragHeight(null);
          setRememberedHeight(null);
          clearDockHeight(deviceStorage());
        },
        onElastic: offset => {
          const root = rootRef.current;
          if (root === null) return;
          root.style.setProperty("--dsh-term-dock-elastic", `${offset}px`);
          // The shared settle already animates per frame; a second tween would lag.
          if (offset === 0) root.style.removeProperty("--dsh-term-dock-elastic-duration");
          else root.style.setProperty("--dsh-term-dock-elastic-duration", "0ms");
        },
        limit: elasticLimitFor("height"),
        label: t("dock.resize"),
      });
    }, [visible, snapshot.mode, t]);
    useLayoutEffect(() => {
      const grip = gripRef.current;
      const root = rootRef.current;
      if (!visible || snapshot.mode !== "docked" || frame === undefined || grip === null || root === null) return;
      const min = accessibleMinHeight();
      const height = measureDockHeight();
      grip.setAttribute("aria-valuemin", String(min));
      grip.setAttribute("aria-valuemax", String(frame.maxHeight));
      grip.setAttribute("aria-valuenow", String(Math.min(frame.maxHeight, Math.max(min, height))));
    }, [visible, snapshot.mode, frame]);
    useEffect(() => {
      const root = rootRef.current;
      if (root === null) return undefined;
      // Leaving the dock cancels the confirmation. A focus move inside the dock
      // (tab to tab, or into the emulator) keeps it, which is what the second
      // press needs.
      const disarm = (event: FocusEvent): void => {
        if (event.relatedTarget instanceof Node && root.contains(event.relatedTarget)) return;
        if (armRef.current.panelId !== null) setArm(IDLE_ARM);
      };
      root.addEventListener("focusout", disarm);
      return () => root.removeEventListener("focusout", disarm);
    }, []);
    useEffect(() => {
      if (!visible) return undefined;
      // The dismissal rule, shared with the floating right panel: a press that
      // lands outside every float collapses the dock through the core's own
      // switch, which is the same transition the keyboard command publishes, so
      // the processes stay alive exactly as a manual collapse leaves them.
      const dismissal = createDockDismissal(visibility, host);
      const onPointerDown = (event: PointerEvent): void => {
        if (!readDismissOutside(deviceStorage())) return;
        if (!isOutsideFloats(event.target)) return;
        dismissal.hide();
      };
      // Window rather than document: capture order is window first, so a host
      // that stops the press at its own root still reaches this rule. The
      // predicate below is what decides "outside", not where the listener sits.
      window.addEventListener("pointerdown", onPointerDown, true);
      return () => window.removeEventListener("pointerdown", onPointerDown, true);
    }, [visible, visibility]);

    useEffect(() => {
      if (!visible) return undefined;
      /**
       * Escape hides the dock, on the same terms as a press outside it.
       *
       * The listener sits on the document rather than the card because the
       * reader's focus is usually in the composer when they reach for Escape.
       * It runs in the capture phase so the terminal's own keymap does not get
       * a second say: the emulator never received Escape while the dock owned
       * it anyway, and the armed close-confirmation keeps the first press for
       * itself the way it always has.
       */
      const onKeyDown = (event: globalThis.KeyboardEvent): void => {
        if (event.key !== "Escape" || event.isComposing || event.defaultPrevented) return;
        if (armRef.current.panelId !== null) {
          setArm(IDLE_ARM);
          return;
        }
        if (hasOpenPopup(document)) return;
        // Same dismissal as a press outside, including the compat fallbacks:
        // an older core must still answer the key instead of swallowing it.
        if (!createDockDismissal(visibility, host).hide()) return;
        event.preventDefault();
        event.stopPropagation();
      };
      // Same layer as the press rule: window capture is the first stop, so a
      // host that swallows Escape at its own root cannot take it from the dock.
      // Keep the resize listener first when a mode change remounts the grip.
      window.addEventListener("keydown", onKeyDown, true);
      return () => window.removeEventListener("keydown", onKeyDown, true);
    }, [visible, visibility, host, snapshot.mode]);

    useEffect(() => {
      const root = rootRef.current;
      if (root === null) return undefined;
      // Wheel isolation: the dock sits inside the conversation's scroll body, so a
      // wheel that no descendant consumed would scroll the conversation behind
      // the terminal. xterm cancels the wheel when the emulator consumed it; what
      // is left is the dock's own chrome and a terminal with nothing to scroll,
      // and neither may move the page. Ctrl/Cmd+wheel is the browser's zoom
      // gesture and is not scrolling, so it stays with the browser.
      const isolate = (event: WheelEvent): void => {
        if (event.defaultPrevented || event.ctrlKey || event.metaKey) return;
        event.preventDefault();
      };
      root.addEventListener("wheel", isolate, { passive: false });
      return () => root.removeEventListener("wheel", isolate);
    }, []);

    // Rest height: the reader's drag, then their remembered height, then the
    // clamp the module ships with. Fullscreen keeps its own fraction of the
    // viewport: it is a mode, not a size the reader dialled.
    const dialled = dragHeight ?? rememberedHeight;
    const height = snapshot.mode === "minimized"
      ? "auto"
      : snapshot.mode === "fullscreen"
        ? "min(72vh, 900px)"
        : dialled === null
          ? DOCK_REST_HEIGHT
          : clampDockHeight(dialled, frame?.maxHeight);
    const minimized = snapshot.mode === "minimized";
    const branch = scope === undefined ? undefined : scopeLabel(scope);
    const scopeTitle = scope === undefined
      ? undefined
      : [scope.workspace, scope.branch ?? ""].filter(part => part !== "").join(" · ");

    // Hiding keeps the subtree mounted: display:none releases the height
    // without detaching a terminal or replaying its scrollback, which is what
    // "收起 dock" means for the processes living behind these panels.
    const card = (
      <section
        aria-label={t("dock.title")}
        data-workbench-dock="term-dock"
        data-dsh-float-surface
        data-dock-mode={snapshot.mode}
        data-dock-visible={visible ? "true" : "false"}
        data-panel-count={panels.length}
        data-dock-session={sessionId ?? ""}
        data-dock-scope={scopeKey ?? ""}
        ref={rootRef}
        style={{
          ...rootStyle,
          height,
          maxHeight: frame?.maxHeight,
          left: frame?.left,
          width: frame?.width,
          bottom: frame?.bottom,
          // Before the first measurement there is no box to draw in; the layout
          // effect lands before paint, so this only covers a host that never
          // renders the composer row.
          visibility: frame === undefined ? "hidden" : undefined,
          display: presence === "closed" ? "none" : "flex",
          // The entrance and exit mirror the frame's own slide: same duration,
          // same easing, plus a fade because nothing masks this card's edge.
          transform: `translate3d(0, calc(${presence === "open" ? 0 : DOCK_SLIDE_OFFSET}px + var(--dsh-term-dock-elastic, 0px)), 0)`,
          opacity: presence === "open" ? 1 : 0,
          transition: motion === 0
            ? undefined
            : `transform var(--dsh-term-dock-elastic-duration, ${motion}ms) ${DOCK_SLIDE_EASE}, opacity ${motion}ms ${DOCK_SLIDE_EASE}`,
          pointerEvents: presence === "open" ? undefined : "none",
        }}
        onKeyDownCapture={handleKeyDown}
      >
        {/* The grip resizes the docked card. Minimized has no height and
            fullscreen is a mode with its own fraction, so neither gets one. */}
        {snapshot.mode === "docked" ? (
          <div
            ref={gripRef}
            data-dock-resize="top"
            data-testid="dock-resize-handle"
            tabIndex={0}
            style={gripStyle}
          >
            <span aria-hidden="true" style={gripPillStyle} />
          </div>
        ) : null}
        <header style={headerStyle}>
          <div style={tabStripStyle}>
            {branch === undefined ? null : (
              <span data-dock-scope-label={scopeKey} title={scopeTitle} style={scopeChipStyle}>
                {branch}
              </span>
            )}
            {panels.map((panel: DockPanel, index: number) => (
              <button
                key={panel.id}
                type="button"
                aria-pressed={panel.id === activeId}
                data-panel-tab={panel.id}
                data-panel-kind={panel.kind}
                data-active={panel.id === activeId ? "true" : "false"}
                onClick={() => {
                  dock.activate(panel.id);
                  claimFocus(panel.id);
                }}
                style={panel.id === activeId ? tabActiveStyle : tabStyle}
              >
                {panelLabel(panel, index)}
                <span
                  role="button"
                  aria-label={panel.id === armedId && isArmed(armRef.current, Date.now()) ? t("dock.closeConfirm") : t("dock.closePanel")}
                  data-testid={`dock-tab-close-${panel.id}`}
                  data-close-armed={panel.id === armedId ? "true" : "false"}
                  onClick={event => {
                    event.stopPropagation();
                    closePanel(panel.id);
                  }}
                  style={panel.id === armedId
                    ? { marginLeft: 4, opacity: 1, color: "#c4483c", fontWeight: 700 }
                    : { marginLeft: 4, opacity: 0.55 }}
                >
                  ×
                </span>
              </button>
            ))}
            <IconButton label={t("dock.new")} onClick={() => openPanel(TERMINAL_PANEL_KIND)}>
              +
            </IconButton>
            <PlusPicker
              choices={kindPickerChoices(host.panelKinds())}
              t={t}
              onPick={kind => openPanel(kind)}
            />
          </div>
          <div style={actionsStyle}>
            <IconButton label={minimized ? t("dock.restore") : t("dock.minimize")} onClick={() => (minimized ? dock.restore() : dock.minimize())}>
              {minimized ? "▢" : "—"}
            </IconButton>
            <IconButton
              label={snapshot.mode === "fullscreen" ? t("dock.exitFullscreen") : t("dock.fullscreen")}
              onClick={() => dock.toggleFullscreen()}
            >
              {snapshot.mode === "fullscreen" ? "⤡" : "⤢"}
            </IconButton>
            <IconButton label={t("dock.split")} onClick={splitPanel}>
              ◫
            </IconButton>
            <IconButton
              label={t("dock.closePanel")}
              onClick={() => {
                const target = activeId ?? panels[0]?.id;
                if (target !== undefined) closePanel(target);
              }}
            >
              ×
            </IconButton>
          </div>
        </header>

        {sessionId === undefined ? (
          <div style={emptyStyle} role="note">
            {t("dock.sessionRequired")}
          </div>
        ) : terminals === undefined ? (
          <div style={emptyStyle} role="note">
            {t("dock.serviceMissing")}
          </div>
        ) : scope === undefined ? (
          <div style={emptyStyle} role="status">
            {t("dock.resolving")}
          </div>
        ) : (
          // Minimizing hides the body but keeps it mounted: unmounting would
          // detach every emulator and replay the session on restore, which costs
          // the scrollback the user is looking at.
          <div
            style={{
              ...bodyStyle,
              display: minimized ? "none" : "grid",
              gridTemplateColumns: panels.length > 1 ? "1fr 1fr" : "1fr",
            }}
          >
            {panels.map((panel: DockPanel, index: number) => (
              <div
                key={`${panel.scopeKey}:${panel.id}:${attempts[`${panel.scopeKey}:${panel.id}`] ?? 0}`}
                data-dock-cell={panel.id}
                style={index === 0
                  ? paneCellStyle
                  : { ...paneCellStyle, borderLeft: "1px solid color-mix(in srgb, currentColor 11%, transparent)" }}
              >
                <DockBody
                  panel={panel}
                  label={panelLabel(panel, index)}
                  focusToken={focusTokenFor(focusState, panel.id)}
                  onRestart={() => restartPanel(panel.scopeKey, panel.id, panel.sessionId)}
                />
              </div>
            ))}
          </div>
        )}
      </section>
    );
    const portal = resolvePortal();
    return (
      <>
        <span ref={anchorRef} data-dock-anchor="" hidden />
        {portal === undefined ? card : portal(card, document.body)}
      </>
    );
  }

  return TermDock;
}
