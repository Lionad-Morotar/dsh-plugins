/**
 * Turning a written image destination into a URL.
 *
 * The two things worth asserting are the ones a reader would notice: the
 * document's own folder wins over the workspace root, and the same picture read
 * twice costs one read. Everything else — mime, refusal, lifetime — is the
 * plumbing that makes those two true in a browser.
 */
import { describe, expect, it, vi } from "vitest";

import { createImageLinks } from "../src/client/image-links.ts";
import type { WorkspaceFilesFace } from "../src/client/wire.ts";

/** One read the fake file service answered. */
interface Read {
  readonly sessionId: string;
  readonly path: string;
}

/**
 * A file service that knows a fixed set of paths.
 * @param known - path → file bytes.
 * @returns the face plus the reads it recorded.
 */
function fakeFiles(known: Record<string, Uint8Array>): {
  readonly files: WorkspaceFilesFace;
  readonly reads: Read[];
} {
  const reads: Read[] = [];
  return {
    reads,
    files: {
      list: () => Promise.resolve({ ok: true, value: { entries: [], path: "" } }),
      readBytes(sessionId: string, path: string): Promise<unknown> {
        reads.push({ sessionId, path });
        const data = known[path];
        if (data === undefined) return Promise.reject(new Error("missing"));
        return Promise.resolve({ ok: true, value: { data } });
      },
    },
  };
}

const BYTES = new Uint8Array([1, 2, 3]);

describe("createImageLinks", () => {
  it("reads the file beside the document before the same name at the root", async () => {
    const { files, reads } = fakeFiles({
      "docs/qa/debug/a.png": BYTES,
      "debug/a.png": BYTES,
    });
    const links = createImageLinks({
      files,
      sessionId: "s1",
      documentPath: "docs/qa/report.md",
    });

    await expect(links.load("debug/a.png")).resolves.toEqual({ data: BYTES, mime: "image/png" });
    expect(reads.map(read => read.path)).toEqual(["docs/qa/debug/a.png"]);
  });

  it("resolves dot segments against the document's own folder", async () => {
    // `../debug/a.png` written in docs/qa/ names docs/debug/a.png, not a folder
    // called ".." beside the document.
    const { files, reads } = fakeFiles({ "docs/debug/a.png": BYTES });
    const links = createImageLinks({ files, sessionId: "s1", documentPath: "docs/qa/report.md" });

    await links.load("../debug/a.png");

    expect(reads.map(read => read.path)).toEqual(["docs/debug/a.png"]);
  });

  it("falls back to the workspace root when the folder has no such file", async () => {
    const { files, reads } = fakeFiles({ "debug/a.png": BYTES });
    const links = createImageLinks({
      files,
      sessionId: "s1",
      documentPath: "docs/qa/report.md",
    });

    await expect(links.load("debug/a.png")).resolves.toEqual({ data: BYTES, mime: "image/png" });
    expect(reads.map(read => read.path)).toEqual(["docs/qa/debug/a.png", "debug/a.png"]);
  });

  it("answers nothing when no reading resolves", async () => {
    const { files } = fakeFiles({});
    const links = createImageLinks({ files, sessionId: "s1" });

    await expect(links.load("docs/missing.png")).resolves.toBeUndefined();
  });

  it("never reads a suffix this renderer cannot display", async () => {
    const { files, reads } = fakeFiles({ "docs/a.md": BYTES });
    const links = createImageLinks({ files, sessionId: "s1" });

    await expect(links.load("docs/a.md")).resolves.toBeUndefined();
    expect(reads).toEqual([]);
  });

  it("never fetches a remote address", async () => {
    const { files, reads } = fakeFiles({});
    const links = createImageLinks({ files, sessionId: "s1" });

    await expect(links.load("https://example.com/a.png")).resolves.toBeUndefined();
    expect(reads).toEqual([]);
  });

  it("reads one picture once however often it is asked for", async () => {
    const { files, reads } = fakeFiles({ "docs/a.png": BYTES });
    const links = createImageLinks({ files, sessionId: "s1" });

    await links.load("docs/a.png");
    await links.load("docs/a.png");

    expect(reads).toHaveLength(1);
  });

  it("keeps one document's reading separate from another's", async () => {
    const { files, reads } = fakeFiles({
      "docs/qa/debug/a.png": BYTES,
      "docs/reports/debug/a.png": BYTES,
    });
    const first = createImageLinks({ files, sessionId: "s1", documentPath: "docs/qa/r.md" });
    const second = createImageLinks({ files, sessionId: "s1", documentPath: "docs/reports/r.md" });

    await first.load("debug/a.png");
    await second.load("debug/a.png");

    expect(reads.map(read => read.path)).toEqual(["docs/qa/debug/a.png", "docs/reports/debug/a.png"]);
  });

  it("answers the type the suffix names, not one guessed from the bytes", async () => {
    const { files } = fakeFiles({ "docs/a.svg": BYTES });
    const links = createImageLinks({ files, sessionId: "s1" });

    await expect(links.load("docs/a.svg")).resolves.toEqual({ data: BYTES, mime: "image/svg+xml" });
  });

  it("sends the session it was built for", async () => {
    const { files, reads } = fakeFiles({ "docs/a.png": BYTES });
    const links = createImageLinks({ files, sessionId: "session-7" });

    await links.load("docs/a.png");

    expect(reads[0]?.sessionId).toBe("session-7");
  });

  it("survives a file service that has no byte reader", async () => {
    const links = createImageLinks({
      files: { list: () => Promise.resolve({ ok: true, value: { entries: [], path: "" } }) },
      sessionId: "s1",
    });
    await expect(links.load("docs/a.png")).resolves.toBeUndefined();
    expect(vi.isMockFunction(links.load)).toBe(false);
  });
});
