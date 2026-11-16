/**
 * One terminal panel in the dock.
 *
 * The panel owns the lifetime of its view: attach on mount (which starts or
 * reconnects the shell), detach on unmount (which leaves the process alive), and
 * let the rack close it when the user closes the panel or the plugin unloads.
 *
 * The renderer is behind `React.lazy`: this file is part of the startup bundle,
 * so the only thing it may know about xterm is that a chunk exports a component.
 */
import { Suspense, lazy, useEffect, useRef, useSyncExternalStore, type ComponentType, type CSSProperties } from "react";

import type { TerminalBinding } from "./binding.ts";
import type { Translate } from "./copy.ts";
import { loadTerminalChunk } from "./chunk-loader.ts";
import { createTerminalRecovery } from "./recovery.ts";
import { describeTerminal, type StatusTone } from "./status.ts";

/**
 * The renderer, fetched on first mount.
 *
 * Rejections are deliberately not caught here: React caches a rejected lazy
 * import for the life of the page, and pretending otherwise would mount an empty
 * screen forever. The dock reports the failure at the page level instead.
 */
const LazyTerminalScreen = lazy(() => loadTerminalChunk().then(chunk => ({ default: chunk.TerminalScreen })));

const TONE_COLOR: Record<StatusTone, string> = {
  info: "currentColor",
  warn: "#c08a2e",
  error: "#c4483c",
};

// The panel is the dock's surface, edge to edge: it has no frame or radius of
// its own, and the body's one-pixel gap draws the only separation between panes.
// It stays opaque because a terminal needs one stable ground behind its glyphs;
// `--dsh-dock-surface` is the host's token with any alpha stripped (see
// surface.ts), and the raw token covers the first frame before the root measured.
const panelStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  minWidth: 0,
  minHeight: 0,
  overflow: "hidden",
  background: "var(--dsh-dock-surface, var(--dsw-alias-bg-layer-1))",
  overscrollBehavior: "contain",
};
const screenStyle: CSSProperties = { flex: 1, minHeight: 0, minWidth: 0 };
const retryStyle: CSSProperties = {
  marginLeft: 8,
  border: "1px solid color-mix(in srgb, currentColor 28%, transparent)",
  borderRadius: 4,
  background: "transparent",
  color: "inherit",
  cursor: "pointer",
  fontSize: 11,
  padding: "0 6px",
  lineHeight: 1.5,
};
// A caption, not a footer bar: no rule and no fill, so a visible status does not
// add another band to the dock.
const statusStyle: CSSProperties = {
  fontSize: 11,
  lineHeight: 1.5,
  padding: "0 10px 4px",
};
const loadingStyle: CSSProperties = { padding: "10px 12px", fontSize: 12, opacity: 0.68 };

/** What one panel renders. */
export interface TerminalPanelProps {
  readonly binding: TerminalBinding;
  /** Visible panel title, also the emulator's accessible name. */
  readonly label: string;
  /**
   * Latest focus request for this panel. Passed through even when it is not the
   * active one: the screen only acts on a change, so a stale token is inert.
   */
  readonly focusToken?: number;
  /**
   * Replace this panel's dead process with a fresh one.
   *
   * `retry` cannot do it: the view was created against a saved terminal id that
   * no longer exists, so it refuses to allocate. Only the dock can drop that
   * association and mount a new view, which is what this asks for.
   */
  readonly onRestart?: () => void;
}

/**
 * Build the panel component for one dock.
 * @param wiring - the translate seat.
 * @returns the component the dock lays out per panel.
 */
export function createTerminalPanel({ t }: { t: Translate }): ComponentType<TerminalPanelProps> {
  function TerminalPanel({ binding, label, focusToken, onRestart }: TerminalPanelProps) {
    const view = useSyncExternalStore(binding.state.subscribe, binding.state.getSnapshot);
    const status = describeTerminal(view, t);
    const recovery = useRef(createTerminalRecovery());

    useEffect(() => binding.attach(), [binding]);

    // A process that died with the host is restarted here rather than reported:
    // the association survives the restart, so the dock would otherwise open on
    // an error the reader did not cause and cannot fix.
    useEffect(() => {
      if (!recovery.current.observe(view)) return;
      if (onRestart !== undefined) onRestart();
      else binding.retry();
    }, [binding, view, onRestart]);

    return (
      <div data-workbench-terminal-panel={label} data-terminal-phase={view.phase} style={panelStyle}>
        <div style={screenStyle}>
          <Suspense fallback={<span style={loadingStyle}>{t("dock.chunkLoading")}</span>}>
            <LazyTerminalScreen binding={binding} label={label} readOnly={status.readOnly} focusToken={focusToken} />
          </Suspense>
        </div>
        {status.label === undefined ? null : (
          <div role="status" data-tone={status.tone} style={{ ...statusStyle, color: TONE_COLOR[status.tone] }}>
            <span>{status.label}</span>
            {status.retryable ? (
              <button
                type="button"
                data-testid="dock-retry"
                onClick={() => binding.retry()}
                style={retryStyle}
              >
                {t("dock.retry")}
              </button>
            ) : null}
          </div>
        )}
      </div>
    );
  }

  return TerminalPanel;
}
