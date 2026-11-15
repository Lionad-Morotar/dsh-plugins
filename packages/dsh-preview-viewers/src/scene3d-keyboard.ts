/**
 * Keyboard orbit and zoom for the 3D viewport.
 *
 * OrbitControls answers pointer drags and the wheel, which leaves a keyboard
 * reader with a canvas they cannot reach and a view they cannot change. Its own
 * `listenToKeyEvents` pans rather than orbits and wants a window-level target,
 * so this module binds to the canvas alone: the keys only act while the canvas
 * holds focus, and anything else on the page keeps its keys.
 *
 * The steps go through the controls' public `rotateLeft` / `rotateUp` /
 * `dollyIn` / `dollyOut`, so damping, polar limits and distance clamps apply
 * exactly as they do to a drag.
 */
import type { OrbitControls } from "three/addons/controls/OrbitControls.js";

/** One keyboard binding on one canvas. */
export interface SceneKeyboard {
  /** Name the canvas for assistive technology. */
  describe(label: string): void;
  /** Remove the listener; the canvas stops answering keys. */
  dispose(): void;
}

/** Ten degrees per press: a full turn in 36 presses, small enough to aim. */
const ROTATE_STEP = Math.PI / 18;
/**
 * Zoom factor per press. OrbitControls takes a factor below 1 for both
 * directions (its wheel handler does the same): `dollyIn` multiplies the
 * distance by it, `dollyOut` divides.
 */
const DOLLY_STEP = 0.87;

type Action = (controls: OrbitControls) => void;

/**
 * The keys this viewport owns. `=` is the unshifted `+` on US layouts, so a
 * reader does not need Shift to zoom in; Tab, Escape and the page keys are
 * absent on purpose so focus can always leave and the host keeps its paging.
 */
const ACTIONS: Readonly<Record<string, Action>> = {
  ArrowLeft: (controls) => controls.rotateLeft(ROTATE_STEP),
  ArrowRight: (controls) => controls.rotateLeft(-ROTATE_STEP),
  ArrowUp: (controls) => controls.rotateUp(ROTATE_STEP),
  ArrowDown: (controls) => controls.rotateUp(-ROTATE_STEP),
  "+": (controls) => controls.dollyIn(DOLLY_STEP),
  "=": (controls) => controls.dollyIn(DOLLY_STEP),
  "-": (controls) => controls.dollyOut(DOLLY_STEP),
};

const bound = new WeakMap<HTMLCanvasElement, SceneKeyboard>();

/**
 * Make one canvas focusable and let the keyboard orbit and zoom its camera.
 *
 * Attaching twice returns the existing binding: a second listener would apply
 * every step twice.
 * @param canvas - the renderer's canvas.
 * @param controls - the controls already driving that canvas's camera.
 * @returns the binding, whose `dispose` the viewport calls on teardown.
 */
export function attachSceneKeyboard(canvas: HTMLCanvasElement, controls: OrbitControls): SceneKeyboard {
  const existing = bound.get(canvas);
  if (existing !== undefined) return existing;

  const onKeyDown = (event: KeyboardEvent): void => {
    // Cmd/Ctrl with +/- is the browser's page zoom and Alt+arrow is history
    // navigation on some platforms; those stay with the browser.
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const action = ACTIONS[event.key];
    if (action === undefined) return;
    event.preventDefault();
    action(controls);
  };

  canvas.tabIndex = 0;
  // A bare canvas has no role, so screen readers drop its label; `application`
  // also tells a reader in browse mode to hand the arrow keys to the canvas
  // instead of using them to move its own cursor.
  canvas.setAttribute("role", "application");
  canvas.addEventListener("keydown", onKeyDown);

  const keyboard: SceneKeyboard = {
    describe(label: string): void {
      canvas.setAttribute("aria-label", label);
    },
    dispose(): void {
      canvas.removeEventListener("keydown", onKeyDown);
      bound.delete(canvas);
    },
  };
  bound.set(canvas, keyboard);
  return keyboard;
}
