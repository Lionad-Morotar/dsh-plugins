/**
 * Jump engine for in-conversation search.
 *
 * Lands on a DOM Range by expanding searchable hidden ancestors (`beforematch`)
 * and clipped host disclosures, scrolling scrollable ancestors from innermost
 * out while declaring reader intent (`bubbles: false` keydown), and verifying
 * stability after host fold/paging batches settle.
 *
 * @module dsh-chat-search/jump
 */
import {
  clippingAncestor,
  collapsedDisclosure,
  elementForRange,
  hostAnimationsRunning,
  isRowSettled,
  liveContainer,
  rangeForText,
  rangeIsVisible,
  rangeRect,
  rangeScrollports,
  textOffsetWithin,
  type SettleRect,
} from "./jump/dom.ts";
import { animateScroll, performScroll } from "./jump/scroll.ts";

export { isRowSettled, type SettleRect };

/** How a jump ended, so the caller can pick its wording. */
export interface JumpOutcome {
  readonly status: "landed" | "unreachable" | "failed" | "cancelled";
  readonly attempts: number;
  /** Replacement range when a collapsed disclosure re-rendered the subtree. */
  readonly range?: Range;
}

/** Injectable seams for the jump engine. */
export interface JumperDeps {
  readonly scrollport?: () => HTMLElement | null;
  readonly loadThrough?: (seq: number) => Promise<void>;
  readonly nextFrame?: (run: () => void) => void;
  readonly maxRetries?: number;
  readonly schedule?: (run: () => void, ms: number) => ReturnType<typeof setTimeout>;
  readonly cancel?: (handle: ReturnType<typeof setTimeout>) => void;
}

const MOUNT_FRAMES = 40;
const SETTLE_FRAMES = 40;
const HISTORY_EDGE_GAP = 24;
const DEFAULT_MAX_RETRIES = 2;
const SCROLLPORT_SELECTOR = "[data-conversation-scroll]";

/** Attribute put on the landed row; data attribute survives host class rewrites. */
export const LANDED_ATTRIBUTE = "data-chat-search-landed";

/** Duration before the landing flash attribute is removed. */
export const LANDED_FLASH_MS = 1200;

/** Create a jumper over the current transcript. */
export function createJumper(deps: JumperDeps = {}): {
  jumpRange(range: Range): Promise<JumpOutcome>;
  page(seq: number, ready?: () => boolean): Promise<"ready" | "unreachable" | "cancelled">;
  cancel(): void;
  dispose(): void;
} {
  const maxRetries = deps.maxRetries ?? DEFAULT_MAX_RETRIES;
  const nextFrame = deps.nextFrame ?? ((run: () => void) => void requestAnimationFrame(run));
  const schedule = deps.schedule ?? ((run: () => void, ms: number) => setTimeout(run, ms));
  const cancel = deps.cancel ?? ((handle: ReturnType<typeof setTimeout>) => clearTimeout(handle));
  const flashTimers = new Map<HTMLElement, ReturnType<typeof setTimeout>>();
  let generation = 0;
  const activeScrollports = new Map<HTMLElement, number>();

  function stopScroll(port: HTMLElement): void {
    if (typeof port.scrollTo === "function") {
      port.scrollTo({ top: port.scrollTop, behavior: "instant" });
    }
  }

  function cancelNavigation(): void {
    generation += 1;
    for (const port of activeScrollports.keys()) stopScroll(port);
    activeScrollports.clear();
  }

  function flash(row: HTMLElement): void {
    const previous = flashTimers.get(row);
    if (previous !== undefined) cancel(previous);
    row.setAttribute(LANDED_ATTRIBUTE, "");
    const handle = schedule(() => {
      flashTimers.delete(row);
      row.removeAttribute(LANDED_ATTRIBUTE);
    }, LANDED_FLASH_MS);
    flashTimers.set(row, handle);
  }

  function clearFlashes(): void {
    for (const [row, handle] of flashTimers) {
      cancel(handle);
      row.removeAttribute(LANDED_ATTRIBUTE);
    }
    flashTimers.clear();
  }

  function documentOf(): Document | undefined {
    return (globalThis as { document?: Document }).document;
  }

  function resolveScrollport(): HTMLElement | null {
    if (deps.scrollport !== undefined) return deps.scrollport();
    return documentOf()?.querySelector<HTMLElement>(SCROLLPORT_SELECTOR) ?? null;
  }

  function viewportRect(): SettleRect {
    const scrollport = resolveScrollport();
    if (scrollport !== null) return scrollport.getBoundingClientRect();
    const height = documentOf()?.defaultView?.innerHeight ?? 0;
    return { top: 0, bottom: height, height };
  }

  function frame(): Promise<void> {
    return new Promise<void>(resolve => nextFrame(() => resolve()));
  }

  async function waitForSettled(row: HTMLElement, ticket: number): Promise<boolean> {
    for (let frames = 0; frames < SETTLE_FRAMES && ticket === generation; frames += 1) {
      await frame();
      if (ticket === generation && isRowSettled(row.getBoundingClientRect(), viewportRect())) return true;
    }
    return ticket === generation && isRowSettled(row.getBoundingClientRect(), viewportRect());
  }

  async function revealFallback(row: HTMLElement, ticket: number): Promise<{ landed: boolean; attempts: number }> {
    let attempts = 0;
    while (ticket === generation) {
      await performScroll(row);
      if (ticket !== generation) break;
      if (await waitForSettled(row, ticket)) return { landed: true, attempts };
      if (attempts >= maxRetries) break;
      attempts += 1;
    }
    return { landed: false, attempts };
  }

  async function openRangeAncestors(range: Range, ticket: number): Promise<boolean> {
    const hidden: HTMLElement[] = [];
    let parent = range.startContainer.parentElement;
    while (parent !== null) {
      if (parent.hasAttribute("hidden")) {
        if (parent.getAttribute("hidden") !== "until-found") return false;
        hidden.push(parent);
      }
      parent = parent.parentElement;
    }
    hidden.reverse();
    for (const element of hidden) {
      if (ticket !== generation || !element.isConnected) return false;
      const EventCtor = element.ownerDocument.defaultView?.Event ?? Event;
      element.dispatchEvent(new EventCtor("beforematch"));
      for (let i = 0; i < SETTLE_FRAMES && element.hasAttribute("hidden") && ticket === generation; i += 1) {
        await frame();
      }
      if (element.hasAttribute("hidden") || ticket !== generation) return false;
      await frame();
    }
    return range.startContainer.isConnected;
  }

  async function waitForTranscriptSettled(ticket: number): Promise<boolean> {
    const port = resolveScrollport();
    if (port === null) return true;
    let previous = "";
    let quiet = 0;
    for (let i = 0; i < SETTLE_FRAMES * 3 && ticket === generation; i += 1) {
      const current = [port.scrollTop, port.scrollHeight, port.clientHeight].join(":");
      quiet = current === previous ? quiet + 1 : 0;
      if (quiet >= 4) return true;
      previous = current;
      await frame();
    }
    return ticket === generation;
  }

  async function waitForLayoutStable(range: Range, ticket: number): Promise<boolean> {
    const stop = resolveScrollport();
    let previous = "";
    let stable = 0;
    for (let i = 0; i < SETTLE_FRAMES * 3 && ticket === generation; i += 1) {
      if (!range.startContainer.isConnected) return false;
      const rect = rangeRect(range);
      const ports = rangeScrollports(range, stop).map(({ port }) =>
        [port.scrollTop, port.scrollHeight, port.clientHeight, port.scrollWidth, port.clientWidth].join(":"));
      const current = [rect?.top, rect?.left, rect?.width, rect?.height, ...ports].join("|");
      const quiet = !hostAnimationsRunning(range, stop);
      stable = quiet && current === previous ? stable + 1 : 0;
      if (stable >= 6) return true;
      previous = current;
      await frame();
    }
    return range.startContainer.isConnected;
  }

  async function expandClippedRange(
    range: Range,
    ticket: number,
  ): Promise<{ range: Range; container: Element | null } | null> {
    const stop = resolveScrollport();
    if (clippingAncestor(range, stop) === null) return { range, container: null };
    const disclosure = collapsedDisclosure(range, stop);
    if (disclosure === null) return null;
    const container = disclosure.closest("[data-chat-node-key]") ?? disclosure.parentElement;
    if (container === null) return null;
    const text = range.toString();
    if (text === "") return null;
    const preferred = textOffsetWithin(container, range.startContainer, range.startOffset);
    disclosure.click();

    for (let i = 0; i < SETTLE_FRAMES && ticket === generation; i += 1) {
      await frame();
      const live = liveContainer(container);
      if (live === null) continue;
      const liveDisclosure = live.querySelector<HTMLElement>(
        '[role="button"][data-disclosure-row], [role="button"][data-expandable]',
      );
      if (liveDisclosure?.getAttribute("aria-expanded") === "true" || liveDisclosure === null) break;
    }
    if (ticket !== generation) return null;
    for (let i = 0; i < SETTLE_FRAMES && ticket === generation; i += 1) {
      const live = liveContainer(container);
      if (live !== null) {
        const next = rangeForText(live, text, preferred, stop);
        if (next !== null && next.startContainer.isConnected) {
          if (!(await waitForLayoutStable(next, ticket))) continue;
          if (next.startContainer.isConnected) return { range: next, container };
        }
      }
      await frame();
    }
    return null;
  }

  async function revealRange(range: Range, ticket: number): Promise<boolean> {
    const stop = resolveScrollport();
    for (let attempt = 0; attempt < 3 && ticket === generation; attempt += 1) {
      if (!(await waitForTranscriptSettled(ticket))) return false;
      if (!(await waitForLayoutStable(range, ticket))) return false;
      const ports = rangeScrollports(range, stop);
      for (const port of activeScrollports.keys()) {
        if (!ports.some(item => item.port === port)) {
          stopScroll(port);
          activeScrollports.delete(port);
        }
      }
      let focus: Element | null = null;
      for (const { port, x, y } of ports) {
        if (ticket !== generation) return false;
        // Signal reader intent via `beforematch` rather than a synthetic
        // `PageDown` keydown: a non-bubbling keydown still runs through window
        // capture listeners, where dsh-better-keybindings intercepts PageDown
        // and starts an unreleased continuous cruise scroll.
        const EventCtor = port.ownerDocument.defaultView?.Event ?? Event;
        port.dispatchEvent(new EventCtor("beforematch", { bubbles: false }));
        const rect = focus === null ? rangeRect(range) : focus.getBoundingClientRect();
        if (rect === null) return false;
        const bounds = port.getBoundingClientRect();
        const contentTop = port.scrollTop + rect.top - bounds.top;
        const limit = port.scrollHeight - port.clientHeight;
        const top = y
          ? Math.min(
              Math.max(Math.min(HISTORY_EDGE_GAP, limit), contentTop - port.clientHeight / 2 + rect.height / 2),
              limit,
            )
          : port.scrollTop;
        const left = x
          ? Math.min(
              Math.max(0, port.scrollLeft + rect.left + rect.width / 2 - bounds.left - port.clientWidth / 2),
              port.scrollWidth - port.clientWidth,
            )
          : port.scrollLeft;
        focus = port;
        if (Math.abs(top - port.scrollTop) > 1 || Math.abs(left - port.scrollLeft) > 1) {
          activeScrollports.set(port, ticket);
          await animateScroll(port, top, left, () => ticket === generation, frame);
          if (activeScrollports.get(port) === ticket) activeScrollports.delete(port);
        } else if (activeScrollports.has(port)) {
          stopScroll(port);
          activeScrollports.delete(port);
        }
      }
      if (ticket !== generation) return false;
      if (rangeIsVisible(range, stop)) return true;
    }
    return false;
  }

  async function holdVisible(range: Range, ticket: number): Promise<boolean> {
    const stop = resolveScrollport();
    let corrections = 0;
    let previous = "";
    let quiet = 0;
    let steady = 0;
    for (let sample = 0; sample < 60 && ticket === generation; sample += 1) {
      await frame();
      if (ticket !== generation || !range.startContainer.isConnected) return false;
      const rect = rangeRect(range);
      const ports = rangeScrollports(range, stop).map(({ port }) =>
        [port.scrollTop, port.scrollHeight, port.clientHeight].join(":"));
      const current = [rect?.top, rect?.height, ...ports].join("|");
      quiet = current === previous ? quiet + 1 : 0;
      previous = current;
      if (rangeIsVisible(range, stop)) {
        steady += 1;
        if (steady >= 12 && quiet >= 4) return true;
        continue;
      }
      steady = 0;
      if (quiet < 6) continue;
      if (!(await waitForTranscriptSettled(ticket))) return false;
      if (corrections >= 2) return false;
      corrections += 1;
      if (!(await revealRange(range, ticket))) return false;
      quiet = 0;
    }
    return ticket === generation && range.startContainer.isConnected && rangeIsVisible(range, stop);
  }

  return {
    async jumpRange(range: Range): Promise<JumpOutcome> {
      const ticket = ++generation;
      const opened = await openRangeAncestors(range, ticket);
      if (ticket !== generation) return { status: "cancelled", attempts: 0 };
      if (!opened) return { status: "unreachable", attempts: 0 };
      const expanded = await expandClippedRange(range, ticket);
      if (ticket !== generation) return { status: "cancelled", attempts: 0 };
      if (expanded === null) return { status: "unreachable", attempts: 0 };

      const landingRange = expanded.range;
      const container = expanded.container;
      if (!landingRange.startContainer.isConnected) return { status: "unreachable", attempts: 0 };
      const target = elementForRange(landingRange);
      if (target === null || !target.isConnected) return { status: "unreachable", attempts: 0 };

      const measured = rangeRect(landingRange) !== null;
      const result = measured
        ? { landed: await revealRange(landingRange, ticket), attempts: 0 }
        : await revealFallback(target, ticket);
      if (ticket !== generation) return { status: "cancelled", attempts: result.attempts };

      let held = result.landed && measured ? await holdVisible(landingRange, ticket) : result.landed;
      if (ticket !== generation) return { status: "cancelled", attempts: result.attempts };

      const stop = resolveScrollport();
      let finalRange = landingRange;
      if (container !== null) {
        const live = liveContainer(container);
        const text = range.toString();
        if (live !== null && text !== "") {
          const again = rangeForText(
            live,
            text,
            textOffsetWithin(live, landingRange.startContainer, landingRange.startOffset),
            stop,
          );
          if (again !== null && again.startContainer.isConnected) finalRange = again;
        }
        const row = live?.querySelector<HTMLElement>('[role="button"][data-disclosure-row], [role="button"][data-expandable]');
        if (row?.getAttribute("aria-expanded") !== "true") held = false;
        if (held && !rangeIsVisible(finalRange, stop)) held = await revealRange(finalRange, ticket);
      }
      if (held && measured) {
        await frame();
        await frame();
        held = finalRange.startContainer.isConnected && rangeIsVisible(finalRange, stop);
      }
      if (held) flash(target);
      return {
        status: held ? "landed" : container === null ? "failed" : "unreachable",
        attempts: result.attempts,
        ...(finalRange === range ? {} : { range: finalRange }),
      };
    },

    async page(seq: number, ready?: () => boolean): Promise<"ready" | "unreachable" | "cancelled"> {
      cancelNavigation();
      const ticket = generation;
      if (deps.loadThrough === undefined) return "unreachable";
      try {
        await deps.loadThrough(seq);
      } catch {
        return ticket === generation ? "unreachable" : "cancelled";
      }
      for (let i = 0; i < MOUNT_FRAMES && ticket === generation; i += 1) {
        await frame();
        if (ready?.() ?? i >= 1) return "ready";
      }
      return ticket === generation ? "unreachable" : "cancelled";
    },

    cancel(): void {
      cancelNavigation();
    },

    dispose(): void {
      cancelNavigation();
      clearFlashes();
    },
  };
}
