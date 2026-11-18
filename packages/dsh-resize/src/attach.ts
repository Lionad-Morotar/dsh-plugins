import { elasticLimitFor, type ResizeAxis } from "./elastic.ts";
import { beginResize, type ResizeBounds, type ResizeSession } from "./session.ts";
import { resizeKeyAction } from "./keys.ts";
import { installResizeStyle, RESIZE_STYLE_ATTRIBUTE } from "./style.ts";

export interface ResizeHandleSpec {
  axis: ResizeAxis;
  /** 指针位移换算成尺寸位移的符号：左侧栏向右变宽 = 1；右侧栏/底部面板/向上增高的浮窗 = -1。 */
  direction?: 1 | -1;
  /** 手势开始时的合法区间。 */
  bounds: () => ResizeBounds;
  /** 手势开始时屏上的合法尺寸（流体布局没有存值时也能量到）。 */
  measure: () => number;
  /** 手势开始时的休止状态：固定 px，或 null 表示流体默认。 */
  value: () => number | null;
  /** 拖动过程中的合法尺寸（写布局）。 */
  preview: (value: number) => void;
  /** 有真实位移的落定（写存储）。 */
  commit: (value: number) => void;
  /** 恢复手势开始前的休止状态（null 或原值），不写存储。参数是手势开始时的休止值。 */
  restore: (rest: number | null) => void;
  /** 双击 / Delete / Backspace 复位；缺省时复位键不动作。 */
  onReset?: () => void;
  /** 弹性上限，默认 elasticLimitFor("pane")。 */
  limit?: number;
  /** 自绘弹性时接管；偏移为屏幕坐标像素，向右或向下为正。默认写 CSS 变量。 */
  onElastic?: (offset: number) => void;
  /** 返回 true 时忽略手势（窄窗、折叠等）。 */
  disabled?: () => boolean;
  /** 无障碍名称。 */
  label: string;
  /** 静态上下限；缺省读 bounds()。 */
  valuemin?: number;
  valuemax?: number;
}

interface ScheduledFrame {
  cancel: () => void;
}

interface Gesture {
  pointerId: number;
  startPosition: number;
  base: number;
  direction: 1 | -1;
  axis: ResizeAxis;
  session: ResizeSession;
  previewValue: number | null;
  /** What the caller called the resting value when the gesture started. */
  rest: number | null;
}

interface BodyActivity {
  total: number;
  x: number;
  y: number;
}

const BODY_ACTIVITY = new WeakMap<Document, BodyActivity>();
const ELASTIC_PROPERTY = "--dsh-resize-elastic";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const SETTLE_DURATION = 220;

function pointerIdOf(event: Event): number | null {
  const pointerId = (event as PointerEvent).pointerId;
  return typeof pointerId === "number" ? pointerId : null;
}

function clamp(value: number, bounds: ResizeBounds): number {
  return Math.min(Math.max(value, bounds.min), bounds.max);
}

function coordinateOf(event: PointerEvent, axis: ResizeAxis): number {
  return axis === "x" ? event.clientX : event.clientY;
}

function scheduleFrame(view: Window | null, callback: (time: number) => void, fallbackDelay = 16): ScheduledFrame {
  if (view !== null && typeof view.requestAnimationFrame === "function") {
    const frame = view.requestAnimationFrame(callback);
    return {
      cancel: () => {
        if (typeof view.cancelAnimationFrame === "function") view.cancelAnimationFrame(frame);
      },
    };
  }

  const timer = setTimeout(() => callback(currentTime(view)), fallbackDelay);
  return { cancel: () => clearTimeout(timer) };
}

function currentTime(view: Window | null): number {
  if (view !== null && typeof view.performance?.now === "function") return view.performance.now();
  return Date.now();
}

function addBodyActivity(document: Document, axis: ResizeAxis): void {
  let activity = BODY_ACTIVITY.get(document);
  if (activity === undefined) {
    activity = { total: 0, x: 0, y: 0 };
    BODY_ACTIVITY.set(document, activity);
  }

  activity.total += 1;
  activity[axis] += 1;
  const body = document.body;
  body?.classList.add("dsh-resize-dragging", `dsh-resize-${axis}`);
}

function removeBodyActivity(document: Document, axis: ResizeAxis): void {
  const activity = BODY_ACTIVITY.get(document);
  if (activity === undefined) return;

  activity.total = Math.max(0, activity.total - 1);
  activity[axis] = Math.max(0, activity[axis] - 1);
  const body = document.body;
  if (activity.total === 0) body?.classList.remove("dsh-resize-dragging");
  if (activity[axis] === 0) body?.classList.remove(`dsh-resize-${axis}`);
  if (activity.total === 0) BODY_ACTIVITY.delete(document);
}

/** Connect one resize separator to pointer, keyboard, and accessibility behavior. */
export function attachResizeHandle(handle: HTMLElement, spec: ResizeHandleSpec): () => void {
  const document = handle.ownerDocument;
  const view = document.defaultView;
  const disposeStyle = installResizeStyle(document);
  let active: Gesture | null = null;
  let pendingPosition: number | null = null;
  let moveFrame: ScheduledFrame | null = null;
  let settleFrame: ScheduledFrame | null = null;
  let ariaFrame: ScheduledFrame | null = null;
  let lastElastic = 0;
  let disposed = false;

  handle.setAttribute(RESIZE_STYLE_ATTRIBUTE, "");
  handle.setAttribute("data-dsh-resize-axis", spec.axis);
  handle.setAttribute("role", "separator");
  handle.setAttribute("aria-orientation", spec.axis === "x" ? "vertical" : "horizontal");
  handle.setAttribute("aria-label", spec.label);
  refreshAria();

  function isReducedMotion(): boolean {
    if (view === null || typeof view.matchMedia !== "function") return false;
    try {
      return view.matchMedia(REDUCED_MOTION_QUERY).matches;
    } catch {
      return false;
    }
  }

  function setElastic(offset: number): void {
    const visualOffset = isReducedMotion() ? 0 : offset;
    lastElastic = visualOffset;
    if (spec.onElastic !== undefined) {
      spec.onElastic(visualOffset);
      return;
    }
    handle.style.setProperty(ELASTIC_PROPERTY, `${visualOffset}px`);
  }

  function clearElastic(): void {
    settleFrame?.cancel();
    settleFrame = null;
    lastElastic = 0;
    spec.onElastic?.(0);
    handle.style.setProperty(ELASTIC_PROPERTY, "0px");
  }

  function stopSettle(): void {
    settleFrame?.cancel();
    settleFrame = null;
    if (lastElastic !== 0 || handle.style.getPropertyValue(ELASTIC_PROPERTY) !== "") setElastic(0);
  }

  function settleElastic(): void {
    const from = lastElastic;
    if (from === 0 || isReducedMotion()) {
      setElastic(0);
      return;
    }

    settleFrame?.cancel();
    const started = currentTime(view);
    let scheduled: ScheduledFrame;
    const tick = (time: number): void => {
      if (settleFrame !== scheduled) return;
      const progress = Math.min(1, Math.max(0, (time - started) / SETTLE_DURATION));
      if (progress >= 1) {
        settleFrame = null;
        setElastic(0);
        return;
      }
      setElastic(from * (1 - progress) ** 3);
      scheduled = scheduleFrame(view, tick);
      settleFrame = scheduled;
    };

    scheduled = scheduleFrame(view, tick);
    settleFrame = scheduled;
  }

  function ariaBounds(): ResizeBounds {
    const bounds = spec.bounds();
    return { min: spec.valuemin ?? bounds.min, max: spec.valuemax ?? bounds.max };
  }

  function refreshAria(): void {
    const bounds = ariaBounds();
    handle.setAttribute("aria-valuemin", String(bounds.min));
    handle.setAttribute("aria-valuemax", String(bounds.max));
    refreshAriaValue(undefined, bounds);
  }

  function refreshAriaNextFrame(): void {
    if (disposed || ariaFrame !== null) return;
    ariaFrame = scheduleFrame(view, () => {
      ariaFrame = null;
      if (!disposed) refreshAria();
    }, 0);
  }

  function refreshAriaValue(override?: number | null, bounds = ariaBounds()): void {
    const value = override === undefined ? active?.previewValue ?? spec.value() : override;
    handle.setAttribute("aria-valuenow", String(clamp(value ?? spec.measure(), bounds)));
  }

  function desiredFor(gesture: Gesture, position: number): number {
    return gesture.base + gesture.direction * (position - gesture.startPosition);
  }

  function applyPosition(gesture: Gesture, position: number): void {
    const desired = desiredFor(gesture, position);
    const frame = gesture.session.move(desired);
    gesture.previewValue = frame.value;
    refreshAriaValue(frame.value);
    spec.preview(frame.value);
    setElastic(frame.elastic * gesture.direction);
  }

  function cancelMoveFrame(): void {
    moveFrame?.cancel();
    moveFrame = null;
    pendingPosition = null;
  }

  function flushMove(): void {
    const gesture = active;
    const position = pendingPosition;
    pendingPosition = null;
    if (gesture === null || position === null) return;
    applyPosition(gesture, position);
  }

  function releasePointer(gesture: Gesture): void {
    if (typeof handle.releasePointerCapture !== "function") return;
    try {
      handle.releasePointerCapture(gesture.pointerId);
    } catch {
      // The pointer may already have left the document when the gesture closes.
    }
  }

  function finishGesture(event: PointerEvent): void {
    const gesture = active;
    if (gesture === null || pointerIdOf(event) !== gesture.pointerId) return;

    cancelMoveFrame();
    const position = coordinateOf(event, gesture.axis);
    applyPosition(gesture, position);
    const outcome = gesture.session.finish(desiredFor(gesture, position));
    active = null;
    removeBodyActivity(document, gesture.axis);
    releasePointer(gesture);

    if (outcome.kind === "commit") {
      spec.commit(outcome.value);
      refreshAriaValue(outcome.value);
    } else {
      spec.restore(gesture.rest);
      refreshAriaValue();
    }
    refreshAriaNextFrame();
    settleElastic();
  }

  function cancelGesture(animateElastic: boolean): void {
    const gesture = active;
    if (gesture === null) return;

    cancelMoveFrame();
    active = null;
    gesture.session.cancel();
    removeBodyActivity(document, gesture.axis);
    releasePointer(gesture);
    spec.restore(gesture.rest);
    refreshAriaValue();
    refreshAriaNextFrame();
    if (animateElastic) settleElastic();
  }

  function onPointerDown(event: PointerEvent): void {
    if (disposed || event.button !== 0 || active !== null || spec.disabled?.() === true) return;
    const pointerId = pointerIdOf(event);
    if (pointerId === null) return;

    event.preventDefault();
    if (typeof handle.setPointerCapture !== "function") return;
    try {
      handle.setPointerCapture(pointerId);
    } catch {
      return;
    }

    stopSettle();
    const measured = spec.measure();
    const rest = spec.value();
    const bounds = spec.bounds();
    const base = measured === 0 ? rest ?? bounds.min : measured;
    active = {
      pointerId,
      startPosition: coordinateOf(event, spec.axis),
      base,
      direction: spec.direction ?? 1,
      axis: spec.axis,
      previewValue: null,
      rest,
      session: beginResize({
        base,
        rest,
        bounds,
        limit: spec.limit ?? elasticLimitFor("pane"),
      }),
    };
    addBodyActivity(document, spec.axis);
  }

  function onPointerMove(event: PointerEvent): void {
    const gesture = active;
    if (gesture === null || pointerIdOf(event) !== gesture.pointerId) return;
    pendingPosition = coordinateOf(event, gesture.axis);
    if (moveFrame !== null) return;
    let scheduled: ScheduledFrame;
    const tick = (): void => {
      if (moveFrame !== scheduled) return;
      moveFrame = null;
      flushMove();
    };
    scheduled = scheduleFrame(view, tick);
    moveFrame = scheduled;
  }

  function onPointerUp(event: PointerEvent): void {
    finishGesture(event);
  }

  function onPointerCancel(event: PointerEvent): void {
    const gesture = active;
    if (gesture === null || pointerIdOf(event) !== gesture.pointerId) return;
    cancelGesture(true);
  }

  function onLostPointerCapture(event: PointerEvent): void {
    const gesture = active;
    if (gesture === null || pointerIdOf(event) !== gesture.pointerId) return;
    cancelGesture(true);
  }

  function onWindowKeydown(event: KeyboardEvent): void {
    if (disposed || active === null || event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    cancelGesture(true);
  }

  function onKeydown(event: KeyboardEvent): void {
    if (disposed || event.isComposing || event.keyCode === 229 || active !== null) return;
    const modifierHeld = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
    const action = resizeKeyAction(event.key, modifierHeld, spec.axis);
    if (action === null) return;

    event.preventDefault();
    event.stopPropagation();
    if (action.kind === "reset") {
      spec.onReset?.();
      refreshAriaValue();
      refreshAriaNextFrame();
      return;
    }

    const bounds = spec.bounds();
    const direction = spec.direction ?? 1;
    const target = action.kind === "min"
      ? direction === 1 ? bounds.min : bounds.max
      : action.kind === "max"
        ? direction === 1 ? bounds.max : bounds.min
        : clamp(spec.measure() + action.delta * direction, bounds);
    spec.commit(target);
    refreshAriaValue(target);
    refreshAriaNextFrame();
  }

  function onDoubleClick(): void {
    if (disposed) return;
    spec.onReset?.();
    refreshAriaValue();
    refreshAriaNextFrame();
  }

  handle.addEventListener("pointerenter", refreshAria);
  handle.addEventListener("focus", refreshAria);
  handle.addEventListener("pointerdown", onPointerDown);
  handle.addEventListener("pointermove", onPointerMove);
  handle.addEventListener("pointerup", onPointerUp);
  handle.addEventListener("pointercancel", onPointerCancel);
  handle.addEventListener("lostpointercapture", onLostPointerCapture);
  handle.addEventListener("keydown", onKeydown);
  handle.addEventListener("dblclick", onDoubleClick);
  view?.addEventListener("keydown", onWindowKeydown, true);
  view?.addEventListener("resize", refreshAria);

  return () => {
    if (disposed) return;
    disposed = true;
    handle.removeEventListener("pointerenter", refreshAria);
    handle.removeEventListener("focus", refreshAria);
    handle.removeEventListener("pointerdown", onPointerDown);
    handle.removeEventListener("pointermove", onPointerMove);
    handle.removeEventListener("pointerup", onPointerUp);
    handle.removeEventListener("pointercancel", onPointerCancel);
    handle.removeEventListener("lostpointercapture", onLostPointerCapture);
    handle.removeEventListener("keydown", onKeydown);
    handle.removeEventListener("dblclick", onDoubleClick);
    view?.removeEventListener("keydown", onWindowKeydown, true);
    view?.removeEventListener("resize", refreshAria);

    ariaFrame?.cancel();
    ariaFrame = null;
    cancelMoveFrame();
    if (active !== null) cancelGesture(false);
    stopSettle();
    clearElastic();
    handle.removeAttribute(RESIZE_STYLE_ATTRIBUTE);
    handle.removeAttribute("data-dsh-resize-axis");
    disposeStyle();
  };
}
