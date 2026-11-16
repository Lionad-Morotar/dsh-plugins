/**
 * Line-anchored and absolute file references: the spellings a quote chip
 * carries, the codec round trip, and the focus each record opens with.
 *
 * The anchor is the product decision under test: a quote names lines, not
 * characters, so the model reads `@path#La-Lb` the way the harness reads any
 * line anchor, and the chip stays clickable. Absolute records must keep their
 * leading slash: the workspace normalizer strips it, so the branch happens
 * before normalization or the chip would name a different file.
 */
import { describe, expect, it } from "vitest";

import {
  fsRefClipboardText,
  fsRefModelText,
  fsReferencePayload,
  openFsReference,
  type FsReferenceSeam,
} from "../src/client/reference.ts";

/** A seam that records the focus each delivery path carried. */
function recordingSeam(options: { readonly current?: string; readonly queue?: boolean } = {}): {
  readonly seam: FsReferenceSeam;
  readonly focuses: string[];
} {
  const focuses: string[] = [];
  const seam: FsReferenceSeam = {
    currentSessionId: () => options.current ?? "s1",
    ...(options.queue === true
      ? {
          requestFocus: (_view, focus) => void focuses.push(focus),
          openViewOrSwitch: () => ({ opened: true, focused: false }),
          takeFocus: () => {},
        }
      : {
          openView: (_sessionId, _view, focus) => {
            focuses.push(focus);
            return true;
          },
        }),
  };
  return { seam, focuses };
}

describe("line-anchored payload", () => {
  it("spells a selection as a line range in both texts", () => {
    const payload = fsReferencePayload("src/a.ts", "a.ts", "file", { lines: [3, 5] });
    expect(payload.clipboardText).toBe("@src/a.ts#L3-L5");
    expect(payload.modelText).toBe("@src/a.ts#L3-L5");
    expect(payload.path).toBe("src/a.ts");
    expect(payload.label).toBe("a.ts");
  });

  it("spells a single line without a range", () => {
    const payload = fsReferencePayload("src/a.ts", "a.ts", "file", { lines: [7, 7] });
    expect(payload.clipboardText).toBe("@src/a.ts#L7");
  });

  it("keeps the plain spelling when no lines are given", () => {
    const payload = fsReferencePayload("src/a.ts", "a.ts", "file");
    expect(payload.clipboardText).toBe("@src/a.ts");
    expect(payload.modelText).toBe("@src/a.ts");
  });

  it("normalizes the path before anchoring", () => {
    const payload = fsReferencePayload("./src\\a.ts", "", "file", { lines: [2, 4] });
    expect(payload.clipboardText).toBe("@src/a.ts#L2-L4");
    expect(payload.label).toBe("a.ts");
  });

  it("does not anchor a directory", () => {
    const payload = fsReferencePayload("src", "src", "directory", { lines: [2, 4] });
    expect(payload.clipboardText).toBe("@src/");
  });

  it("round-trips the anchor through the chip's ref", () => {
    const payload = fsReferencePayload("src/a.ts", "a.ts", "file", { lines: [3, 5] });
    expect(fsRefClipboardText(payload.ref)).toBe("@src/a.ts#L3-L5");
    expect(fsRefModelText(payload.ref)).toBe("@src/a.ts#L3-L5");
    const single = fsReferencePayload("src/a.ts", "a.ts", "file", { lines: [7, 7] });
    expect(fsRefClipboardText(single.ref)).toBe("@src/a.ts#L7");
  });

  it("ignores malformed line facts instead of stranding the chip", () => {
    const ref = JSON.stringify({ path: "src/a.ts", label: "a.ts", kind: "file", lines: [0, 3] });
    expect(fsRefClipboardText(ref)).toBe("@src/a.ts");
    const swapped = JSON.stringify({ path: "src/a.ts", label: "a.ts", kind: "file", lines: [5, 3] });
    expect(fsRefClipboardText(swapped)).toBe("@src/a.ts#L3-L5");
    const notNumbers = JSON.stringify({ path: "src/a.ts", label: "a.ts", kind: "file", lines: ["x", 2] });
    expect(fsRefClipboardText(notNumbers)).toBe("@src/a.ts");
  });
});

describe("absolute payload", () => {
  it("keeps the leading slash the workspace normalizer would strip", () => {
    const payload = fsReferencePayload("/Users/x/tmp/a.png", "a.png", "file", { absolute: true });
    expect(payload.clipboardText).toBe("@/Users/x/tmp/a.png");
    expect(payload.modelText).toBe("@/Users/x/tmp/a.png");
    expect(payload.path).toBe("/Users/x/tmp/a.png");
    expect(fsRefClipboardText(payload.ref)).toBe("@/Users/x/tmp/a.png");
  });

  it("normalizes separators without touching the root", () => {
    const payload = fsReferencePayload("C:\\work\\a.png", "", "file", { absolute: true });
    expect(payload.clipboardText).toBe("@C:/work/a.png");
    expect(payload.label).toBe("a.png");
  });

  it("carries lines on an absolute record too", () => {
    const payload = fsReferencePayload("/Users/x/a.ts", "a.ts", "file", { absolute: true, lines: [2, 4] });
    expect(payload.clipboardText).toBe("@/Users/x/a.ts#L2-L4");
    expect(fsRefModelText(payload.ref)).toBe("@/Users/x/a.ts#L2-L4");
  });
});

describe("openFsReference focus branches", () => {
  it("opens a line range with the path spelling", () => {
    const { seam, focuses } = recordingSeam();
    const payload = fsReferencePayload("src/a.ts", "a.ts", "file", { lines: [3, 5] });
    expect(openFsReference(seam, "s1", payload.ref)).toBe(true);
    expect(focuses).toEqual(["path:src/a.ts:3-5"]);
  });

  it("opens a single line as an explicit degenerate range", () => {
    const { seam, focuses } = recordingSeam();
    const payload = fsReferencePayload("src/a.ts", "a.ts", "file", { lines: [7, 7] });
    expect(openFsReference(seam, "s1", payload.ref)).toBe(true);
    expect(focuses).toEqual(["path:src/a.ts:7-7"]);
  });

  it("opens line one as an explicit degenerate range, not the legacy default", () => {
    // `:1` without a range is the view's "default position" spelling and is
    // deliberately not delivered; a line-one quote must spell itself `1-1` so
    // the click restores the caret instead of keeping the remembered page.
    const { seam, focuses } = recordingSeam();
    const payload = fsReferencePayload("src/a.ts", "a.ts", "file", { lines: [1, 1] });
    expect(openFsReference(seam, "s1", payload.ref)).toBe(true);
    expect(focuses).toEqual(["path:src/a.ts:1-1"]);
  });

  it("opens an absolute single line as an explicit degenerate range", () => {
    const { seam, focuses } = recordingSeam();
    const payload = fsReferencePayload("/Users/x/a.ts", "a.ts", "file", { absolute: true, lines: [1, 1] });
    expect(openFsReference(seam, "s1", payload.ref)).toBe(true);
    expect(focuses).toEqual(["abs:/Users/x/a.ts:1-1"]);
  });

  it("opens an absolute record with the abs spelling", () => {
    const { seam, focuses } = recordingSeam();
    const payload = fsReferencePayload("/Users/x/tmp/a.png", "a.png", "file", { absolute: true });
    expect(openFsReference(seam, "s1", payload.ref)).toBe(true);
    expect(focuses).toEqual(["abs:/Users/x/tmp/a.png"]);
  });

  it("opens an absolute range with the abs spelling and a line suffix", () => {
    const { seam, focuses } = recordingSeam();
    const payload = fsReferencePayload("/Users/x/a.ts", "a.ts", "file", { absolute: true, lines: [2, 4] });
    expect(openFsReference(seam, "s1", payload.ref)).toBe(true);
    expect(focuses).toEqual(["abs:/Users/x/a.ts:2-4"]);
  });

  it("keeps reveal for a record without lines", () => {
    const { seam, focuses } = recordingSeam();
    const payload = fsReferencePayload("src/a.ts", "a.ts", "file");
    expect(openFsReference(seam, "s1", payload.ref)).toBe(true);
    expect(focuses).toEqual(["reveal:src/a.ts"]);
  });

  it("carries the same focus through the queue path", () => {
    const { seam, focuses } = recordingSeam({ queue: true });
    const payload = fsReferencePayload("src/a.ts", "a.ts", "file", { lines: [3, 5] });
    expect(openFsReference(seam, "s1", payload.ref)).toBe(true);
    expect(focuses).toEqual(["path:src/a.ts:3-5"]);
  });

  it("refuses a chip from another session before any focus is built", () => {
    const { seam, focuses } = recordingSeam({ current: "s2" });
    const payload = fsReferencePayload("/Users/x/tmp/a.png", "a.png", "file", { absolute: true });
    expect(openFsReference(seam, "s1", payload.ref)).toBe(false);
    expect(focuses).toEqual([]);
  });
});
