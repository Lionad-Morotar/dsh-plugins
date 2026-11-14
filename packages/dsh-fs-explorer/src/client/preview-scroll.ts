/**
 * Where the reader stopped in one preview panel.
 *
 * A panel's page is the pane's business, but the pixel offset lives in whatever
 * box the current body scrolls in: the preview column itself for the built-in
 * Markdown reader, CodeMirror's scroller for source and plugin editors, and a
 * plain `<pre>` when no editor is available. The pane therefore records one
 * offset per surface and hands the same box back to the reader when the panel
 * mounts again, which is what a conversation switch does to the whole view.
 *
 * A tab switch does not unmount the panel, but hiding it with `display: none`
 * lets a browser clamp the hidden scroller to zero. The pane restores on the
 * way back in for the same reason, from the last offset it saw while visible.
 * Hidden scroll events are ignored: a clamp is not the reader's gesture.
 */
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from "react";

/** Which body a pixel offset belongs to. */
export type PreviewScrollSurface = "reading" | "source";

/** Everything one panel remembers about its reading place. */
export interface PreviewScrollMemory {
  /** First line of the page held, 1-based. Omitted until a page lands. */
  offset?: number;
  /** Offset the pane last had while in Markdown reading mode. */
  reading?: number;
  /** Offset the pane last had outside reading mode: CodeMirror, a plugin editor or a `<pre>`. */
  source?: number;
}

/**
 * The boxes a text body scrolls in, most specific first.
 *
 * `data-preview-scroll` is the seam a contributed renderer can use when its
 * scroller is none of the shipped ones. The rest are the containers this
 * package and `dsh-fs-markdown` already mount.
 */
export const PREVIEW_SCROLL_SELECTORS: readonly string[] = [
  "[data-preview-scroll]",
  ".cm-scroller",
  ".fmd-source",
  ".fmd-langs-placeholder",
  ".fx-plaintext",
  ".fx-pre",
];

/** Join the selector list once; matching runs on every scroll event. */
const SCROLLER_QUERY = PREVIEW_SCROLL_SELECTORS.join(",");

/** How long a restore keeps retrying while a lazy body is still empty. */
const RESTORE_WINDOW_MS = 3000;

/**
 * The box the current body scrolls in.
 *
 * The inner container wins even in Markdown reading mode: with a renderer
 * plugin installed, reading mode is still CodeMirror, and the pane's own column
 * only scrolls for the built-in fallback reader. Looking at the DOM rather than
 * at the pane's mode is what keeps both arrangements working.
 * @param host - the preview body wrapper.
 * @returns the scroller, or the wrapper when nothing inside scrolls.
 */
export function previewScroller(host: HTMLElement | null): HTMLElement | null {
  if (host === null) return null;
  return host.querySelector<HTMLElement>(SCROLLER_QUERY) ?? host;
}

/**
 * Whether one scroll event came from the box this pane owns.
 *
 * Scroll does not bubble, but it does capture, so the pane listens once on the
 * body wrapper instead of attaching to every editor a renderer may mount.
 * @param target - the event target.
 * @param host - the preview body wrapper.
 * @returns true when the offset belongs to this pane's body.
 */
export function isPreviewScroller(target: EventTarget | null, host: HTMLElement | null): target is HTMLElement {
  if (host === null || target === null) return false;
  const view = host.ownerDocument.defaultView;
  if (view === null || !(target instanceof view.HTMLElement)) return false;
  if (target === host) return true;
  if (!host.contains(target)) return false;
  return target.matches(SCROLLER_QUERY);
}

/** What {@link usePreviewScrollMemory} needs from the pane. */
export interface PreviewScrollOptions {
  /** The body wrapper the pane renders under its toolbar. */
  readonly hostRef: RefObject<HTMLElement | null>;
  /** Whether the pane is in Markdown reading mode. */
  readonly reading: boolean;
  /** Whether the body's page has landed; before that the host is only a skeleton. */
  readonly ready: boolean;
  /** Whether this panel is the one on screen. */
  readonly visible: boolean;
  /** What the session remembered for this panel; read once at mount. */
  readonly initial?: PreviewScrollMemory;
  /** Called with the live record whenever it changes. */
  readonly onChange?: (memory: PreviewScrollMemory) => void;
  /**
   * Changes whenever the body under the host may have been replaced.
   *
   * The mutation observer catches DOM arrivals; this catches state changes
   * that may not touch the DOM yet, such as the page landing.
   */
  readonly stamp: string;
}

/** The operations a pane has on its panel's record. */
export interface PreviewScrollHandle {
  /** Record a page change and tell the session's memory about it. */
  rememberOffset(offset: number): void;
  /** A new page starts at the top, and so does its remembered offset. */
  resetSurface(): void;
}

/**
 * Keep one panel's reading place and put it back on the way in.
 *
 * Mounting, and being shown again after a tab switch, both owe the reader the
 * offset the panel last had. The restore retries across a few frames because
 * the body that mounts first is often a loader page or an empty editor, and the
 * real scroller arrives a chunk later; a mutation observer catches that arrival
 * even when the window is in the background and frames are not painted. A
 * wheel, a pointer press or a key cancels a pending restore: the reader
 * outranks the memory.
 * @param options - host, surface, visibility and the remembered offset.
 * @returns the live record and the pane's three operations on it.
 */
export function usePreviewScrollMemory({
  hostRef,
  reading,
  ready,
  visible,
  initial,
  onChange,
  stamp,
}: PreviewScrollOptions): PreviewScrollHandle {
  const memory = useRef<PreviewScrollMemory>({ ...initial });
  const readingRef = useRef(reading);
  readingRef.current = reading;
  const readyRef = useRef(ready);
  readyRef.current = ready;
  const visibleRef = useRef(visible);
  visibleRef.current = visible;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  /** A restore is owed: the pane mounts, or comes back from a hidden tab. */
  const wanted = useRef(false);
  /** The box and target of the restore in flight, so its own events are ignored. */
  const restoring = useRef<{ readonly element: HTMLElement | null; readonly target: number } | null>(null);
  /** Invalidate an in-flight frame chain; every new attempt takes the next token. */
  const token = useRef(0);
  /**
   * The scroller each surface last used.
   *
   * A plugin editor may serve both Markdown modes with one box. When it does,
   * the two offsets describe the same place and have to move together, or a
   * restore in one mode would use a position from the other mode's last visit.
   */
  const elements = useRef<Record<PreviewScrollSurface, HTMLElement | null>>({ reading: null, source: null });

  const publish = useCallback((): void => {
    onChangeRef.current?.(memory.current);
  }, []);

  /**
   * Write one offset, and mirror it when both surfaces share a box.
   * @param surface - the surface the reader is looking at.
   * @param element - the box the offset came from.
   * @param top - the pixel offset.
   */
  const record = useCallback(
    (surface: PreviewScrollSurface, element: HTMLElement, top: number): void => {
      elements.current[surface] = element;
      let changed = false;
      if (memory.current[surface] !== top) {
        memory.current[surface] = top;
        changed = true;
      }
      const other: PreviewScrollSurface = surface === "reading" ? "source" : "reading";
      if (elements.current[other] === element && memory.current[other] !== top) {
        memory.current[other] = top;
        changed = true;
      }
      if (changed) publish();
    },
    [publish],
  );

  const cancel = useCallback((): void => {
    token.current += 1;
    restoring.current = null;
    wanted.current = false;
  }, []);

  const attempt = useCallback((): void => {
    if (!wanted.current || visibleRef.current === false) return;
    const surface: PreviewScrollSurface = readingRef.current ? "reading" : "source";
    const target = memory.current[surface] ?? 0;
    if (target <= 0) {
      restoring.current = null;
      wanted.current = false;
      return;
    }
    const mine = (token.current += 1);
    const deadline = Date.now() + RESTORE_WINDOW_MS;
    // Two frames at the target, not one: CodeMirror measures after a panel is
    // shown again and may clamp the box a frame later. The second frame either
    // confirms the place or puts it back, and both happen before the reader has
    // a chance to act.
    let stable = 0;
    const step = (): void => {
      if (mine !== token.current) return;
      const host = hostRef.current;
      if (host === null || visibleRef.current === false) {
        restoring.current = null;
        wanted.current = false;
        return;
      }
      const element = previewScroller(host);
      restoring.current = { element, target };
      if (element !== null) {
        elements.current[readingRef.current ? "reading" : "source"] = element;
        if (Math.abs(element.scrollTop - target) > 1) {
          element.scrollTop = target;
          stable = 0;
        } else if (element !== host || (readingRef.current && readyRef.current)) {
          stable += 1;
        } else {
          // The pane's own column is the scroller only for the built-in
          // Markdown reader, and only once its page has landed; in source mode
          // an editor or `<pre>` always scrolls inside it. Settling on the
          // skeleton now would leave the real body at the top.
          stable = 0;
        }
        if (stable >= 2) {
          record(surface, element, element.scrollTop);
          restoring.current = null;
          wanted.current = false;
          return;
        }
      } else {
        stable = 0;
      }
      if (Date.now() >= deadline) {
        // The body never grew tall enough (a short file, a failed renderer).
        // Nothing is owed any more; the offset stays for the next mount.
        restoring.current = null;
        wanted.current = false;
        return;
      }
      window.requestAnimationFrame(step);
    };
    step();
  }, [hostRef, record]);

  useLayoutEffect(() => {
    if (visible === false) {
      cancel();
      return;
    }
    wanted.current = true;
    attempt();
    return cancel;
  }, [visible, cancel, attempt]);

  useLayoutEffect(() => {
    if (!wanted.current) return;
    attempt();
  }, [stamp, attempt]);

  // Record only what the reader did while the panel could be seen. A browser
  // clamping a hidden box fires a scroll event too, and that value is exactly
  // the one this feature exists to survive.
  useEffect(() => {
    const host = hostRef.current;
    if (host === null) return;
    const onScroll = (event: Event): void => {
      if (visibleRef.current === false) return;
      if (!isPreviewScroller(event.target, host)) return;
      if (restoring.current !== null) return;
      const surface: PreviewScrollSurface = readingRef.current ? "reading" : "source";
      record(surface, event.target, event.target.scrollTop);
    };
    host.addEventListener("scroll", onScroll, true);
    return () => host.removeEventListener("scroll", onScroll, true);
  }, [hostRef, record]);

  // A lazy renderer mounts its editor after the pane is already on screen, and
  // a background tab stops painting frames, so the retry cannot be a frame
  // chain alone. Observing the body catches the editor as soon as it appears,
  // whether or not the window is visible.
  useEffect(() => {
    const host = hostRef.current;
    if (host === null || typeof MutationObserver === "undefined") return;
    const observer = new MutationObserver(() => {
      if (wanted.current) attempt();
    });
    observer.observe(host, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [hostRef, attempt]);

  // A gesture says the reader is moving on purpose. Drop the restore rather
  // than fight it; the next scroll event records where they went.
  useEffect(() => {
    const host = hostRef.current;
    if (host === null) return;
    const onGesture = (): void => {
      if (restoring.current === null) return;
      cancel();
    };
    const passive = { capture: true, passive: true } as const;
    host.addEventListener("wheel", onGesture, passive);
    host.addEventListener("pointerdown", onGesture, passive);
    host.addEventListener("keydown", onGesture, true);
    return () => {
      host.removeEventListener("wheel", onGesture, passive);
      host.removeEventListener("pointerdown", onGesture, passive);
      host.removeEventListener("keydown", onGesture, true);
    };
  }, [hostRef, cancel]);

  const rememberOffset = useCallback(
    (offset: number): void => {
      if (!Number.isFinite(offset) || offset < 1) return;
      const next = Math.trunc(offset);
      if (memory.current.offset === next) return;
      memory.current.offset = next;
      publish();
    },
    [publish],
  );

  const resetSurface = useCallback((): void => {
    const surface: PreviewScrollSurface = readingRef.current ? "reading" : "source";
    if (memory.current[surface] !== 0) {
      memory.current[surface] = 0;
      publish();
    }
    const element = previewScroller(hostRef.current);
    if (element !== null && element.scrollTop !== 0) element.scrollTop = 0;
  }, [hostRef, publish]);

  return useMemo(() => ({ rememberOffset, resetSurface }), [rememberOffset, resetSurface]);
}
