// @vitest-environment jsdom
/**
 * The 3D viewport's keyboard path.
 *
 * OrbitControls gives a pointer reader drag-to-orbit and wheel-to-zoom; a
 * keyboard reader had neither, and the canvas could not even take focus. These
 * cases drive the real camera and controls the viewport uses and assert where
 * the camera ends up, because "the handler ran" says nothing about whether the
 * reader's view changed. jsdom has no WebGL, so nothing is drawn: the camera's
 * position is the observable result.
 */
import { PerspectiveCamera, Vector3 } from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { attachSceneKeyboard } from "../src/scene3d-keyboard.ts";

describe("scene keyboard", () => {
  let canvas: HTMLCanvasElement;
  let camera: PerspectiveCamera;
  let controls: OrbitControls;

  beforeEach(() => {
    canvas = document.createElement("canvas");
    document.body.append(canvas);
    camera = new PerspectiveCamera(45, 1, 0.1, 1000);
    camera.position.set(5, 3, 5);
    controls = new OrbitControls(camera, canvas);
    // The viewport ships with damping on; the keys must still move the camera.
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.update();
  });

  afterEach(() => {
    controls.dispose();
    canvas.remove();
  });

  /** Press one key on the canvas and report whether the page default was taken. */
  function press(key: string, init: KeyboardEventInit = {}): boolean {
    const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...init });
    canvas.dispatchEvent(event);
    return event.defaultPrevented;
  }

  const distance = (): number => camera.position.distanceTo(controls.target);

  it("makes the canvas a named, focusable stop", () => {
    const keyboard = attachSceneKeyboard(canvas, controls);
    keyboard.describe("3D model, 2 meshes. Arrow keys rotate, + and - zoom");

    expect(canvas.tabIndex).toBe(0);
    expect(canvas.getAttribute("aria-label")).toBe("3D model, 2 meshes. Arrow keys rotate, + and - zoom");
    canvas.focus();
    expect(document.activeElement).toBe(canvas);
  });

  it("orbits the camera on the arrow keys", () => {
    attachSceneKeyboard(canvas, controls);
    for (const key of ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]) {
      const before = camera.position.clone();
      expect(press(key), key).toBe(true);
      expect(camera.position.distanceTo(before), key).toBeGreaterThan(1e-3);
    }
  });

  it("turns opposite ways for left and right", () => {
    // Two rigs, because damping carries part of each step into later updates
    // and would blend the two presses on one camera.
    const rig = (): { camera: PerspectiveCamera; canvas: HTMLCanvasElement; controls: OrbitControls } => {
      const own = new PerspectiveCamera(45, 1, 0.1, 1000);
      own.position.set(5, 3, 5);
      const surface = document.createElement("canvas");
      const orbit = new OrbitControls(own, surface);
      orbit.enableDamping = true;
      orbit.dampingFactor = 0.08;
      orbit.update();
      attachSceneKeyboard(surface, orbit);
      return { camera: own, canvas: surface, controls: orbit };
    };
    const left = rig();
    const right = rig();
    const start = left.camera.position.clone();
    const azimuth = left.controls.getAzimuthalAngle();
    left.canvas.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", cancelable: true }));
    right.canvas.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", cancelable: true }));

    expect(left.camera.position.distanceTo(start)).toBeGreaterThan(1e-3);
    expect(right.camera.position.distanceTo(start)).toBeGreaterThan(1e-3);
    const turned = left.controls.getAzimuthalAngle() - azimuth;
    expect(Math.abs(turned)).toBeGreaterThan(1e-3);
    expect(right.controls.getAzimuthalAngle() - azimuth).toBeCloseTo(-turned, 6);
    left.controls.dispose();
    right.controls.dispose();
  });

  it("moves closer on + and farther on -", () => {
    attachSceneKeyboard(canvas, controls);
    const start = distance();
    expect(press("+")).toBe(true);
    const closer = distance();
    expect(closer).toBeLessThan(start - 1e-3);
    expect(press("-")).toBe(true);
    expect(press("-")).toBe(true);
    expect(distance()).toBeGreaterThan(closer + 1e-3);
  });

  it("reads the unshifted = key as zoom in, as on a US layout", () => {
    attachSceneKeyboard(canvas, controls);
    const start = distance();
    press("=");
    expect(distance()).toBeLessThan(start - 1e-3);
  });

  it("leaves navigation keys and browser shortcuts to the page", () => {
    attachSceneKeyboard(canvas, controls);
    const before = camera.position.clone();
    for (const key of ["Tab", "Escape", "PageUp", "PageDown", "Enter", "a"]) {
      expect(press(key), key).toBe(false);
    }
    // Cmd/Ctrl with + or - is the browser's page zoom, not the model's.
    expect(press("+", { metaKey: true })).toBe(false);
    expect(press("-", { ctrlKey: true })).toBe(false);
    expect(press("ArrowLeft", { altKey: true })).toBe(false);
    expect(camera.position.distanceTo(before)).toBe(0);
  });

  it("binds once even when attached twice", () => {
    attachSceneKeyboard(canvas, controls);
    attachSceneKeyboard(canvas, controls);
    const start = distance();
    press("+");
    const once = distance();

    // A second listener would apply the step twice.
    const single = new PerspectiveCamera(45, 1, 0.1, 1000);
    single.position.set(5, 3, 5);
    const other = document.createElement("canvas");
    const reference = new OrbitControls(single, other);
    reference.enableDamping = true;
    reference.dampingFactor = 0.08;
    reference.update();
    attachSceneKeyboard(other, reference);
    other.dispatchEvent(new KeyboardEvent("keydown", { key: "+", cancelable: true }));
    expect(once).toBeLessThan(start);
    expect(once).toBeCloseTo(single.position.distanceTo(reference.target), 6);
    reference.dispose();
  });

  it("stops listening once disposed", () => {
    const keyboard = attachSceneKeyboard(canvas, controls);
    keyboard.dispose();
    const before = camera.position.clone();

    expect(press("ArrowLeft")).toBe(false);
    expect(press("+")).toBe(false);
    expect(camera.position.distanceTo(before)).toBe(0);
  });

  it("does not move the camera for keys typed elsewhere on the page", () => {
    attachSceneKeyboard(canvas, controls);
    const input = document.createElement("input");
    document.body.append(input);
    const before = new Vector3().copy(camera.position);
    const event = new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true, cancelable: true });
    input.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(false);
    expect(camera.position.distanceTo(before)).toBe(0);
    input.remove();
  });
});
