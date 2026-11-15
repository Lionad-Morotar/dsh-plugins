/**
 * Test-only stand-in for the build's `virtual:draco-assets` module.
 *
 * Like the pdf worker stub, the real payload only exists inside a consumer's
 * build. The surfaces under test never reach a Draco decode (jsdom has no
 * WebGL, so the viewport fails before any model is parsed), so empty payloads
 * are enough to let the chunk module evaluate.
 */
export const wasmWrapper = "";
export const wasmBinary = new Uint8Array(0);
