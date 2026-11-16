/**
 * The annotation save endpoint: decoded bytes on disk, named and bounded.
 *
 * The directory is injected, so every case writes into a fresh mkdtemp and the
 * real `~/.data/dsh-fs-explorer/tmp` is never touched: the default directory is
 * asserted as a string, not exercised. The clock and the suffix are injected
 * too, which is what makes a collision sequence reproducible.
 */
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { Context } from "@deepseek-ai/cordis";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  ANNOTATION_MAX_BYTES,
  annotationDirectory,
  saveAnnotation,
  type AnnotationDeps,
} from "../src/host/documents.ts";
import { FsExplorerDocumentsService } from "../src/index.ts";

/** A real 1x1 PNG: the signature and IHDR are checked, not just any bytes. */
const PNG_BASE64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";
const PNG_BYTES = Buffer.from(PNG_BASE64, "base64");
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

/** The pinned clock: 2026-11-16 12:30:45 local, the filename's timestamp half. */
const STAMP = "261116-123045";
const pinnedNow = (): Date => new Date(2026, 10, 16, 12, 30, 45);

const NUL = String.fromCharCode(0);
const UNIT_SEPARATOR = String.fromCharCode(31);
const DELETE = String.fromCharCode(127);

let root: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "fs-explorer-annotation-"));
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

function deps(overrides: Partial<AnnotationDeps> = {}): AnnotationDeps {
  return { directory: join(root, "tmp"), now: pinnedNow, random: () => "ab12", ...overrides };
}

function request(overrides: Partial<{ sessionId: string; sourceName: string; dataBase64: string }> = {}) {
  return { sessionId: "s1", sourceName: "photo.png", dataBase64: PNG_BASE64, ...overrides };
}

/** The sanitized basename half of one saved filename, without stamp or suffix. */
function baseNameOf(absolutePath: string): string {
  const name = absolutePath.split("/").pop() ?? "";
  return name.slice(0, name.length - `-${STAMP}-ab12.png`.length);
}

describe("annotationDirectory", () => {
  it("names the plugin's own global tmp directory, not the OS one", () => {
    // macOS cleans os.tmpdir() after a few days, which would break the absolute
    // references older sessions still carry; the default must stay under ~/.data.
    expect(annotationDirectory()).toBe(join(homedir(), ".data", "dsh-fs-explorer", "tmp"));
  });

  it("budgets 32 MiB of decoded bytes", () => {
    expect(ANNOTATION_MAX_BYTES).toBe(32 * 1024 * 1024);
  });
});

describe("saveAnnotation", () => {
  it("writes the decoded PNG and answers its absolute path and byte count", async () => {
    const result = await saveAnnotation(deps(), request());
    const absolutePath = join(root, "tmp", `photo.png-${STAMP}-ab12.png`);
    expect(result).toEqual({ ok: true, absolutePath, bytes: PNG_BYTES.length });
    const written = await readFile(absolutePath);
    expect(written.equals(PNG_BYTES)).toBe(true);
    expect(written.subarray(0, 8).equals(PNG_SIGNATURE)).toBe(true);
    expect(written.readUInt32BE(16)).toBe(1);
    expect(written.readUInt32BE(20)).toBe(1);
  });

  it("creates the directory recursively when it does not exist", async () => {
    const directory = join(root, "nested", "deeper", "tmp");
    const result = await saveAnnotation(deps({ directory }), request());
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.absolutePath.startsWith(directory)).toBe(true);
    expect(await readdir(directory)).toHaveLength(1);
  });

  it.each([
    ["../evil/photo.png", "photo.png"],
    ["C:\\Users\\x\\pic.jpg", "pic.jpg"],
    [`a${NUL}b${UNIT_SEPARATOR}c${DELETE}.png`, "abc.png"],
    ["x".repeat(100), "x".repeat(60)],
    ["", "image"],
    [`${NUL}${UNIT_SEPARATOR}`, "image"],
    ["///", "image"],
  ])("sanitizes %j into the basename %j", async (sourceName, expected) => {
    const result = await saveAnnotation(deps(), request({ sourceName }));
    expect(result.ok).toBe(true);
    if (result.ok) expect(baseNameOf(result.absolutePath)).toBe(expected);
  });

  it("refuses a decoded payload over the budget without writing anything", async () => {
    const data = Buffer.alloc(9, 7);
    const result = await saveAnnotation(deps({ maxBytes: 8 }), request({ dataBase64: data.toString("base64") }));
    expect(result).toMatchObject({ ok: false, error: { code: "too-large" } });
    // The budget is spent before the directory exists: nothing was created.
    await expect(readdir(join(root, "tmp"))).rejects.toThrow();
  });

  it("accepts a payload exactly at the budget", async () => {
    const data = Buffer.alloc(8, 7);
    const result = await saveAnnotation(deps({ maxBytes: 8 }), request({ dataBase64: data.toString("base64") }));
    expect(result).toMatchObject({ ok: true, bytes: 8 });
  });

  it.each(["not!base64", "abc", "====", "", "A===", "AB=C", "ab cd"]) (
    "rejects the invalid base64 %j with an io-error message",
    async dataBase64 => {
      const result = await saveAnnotation(deps(), request({ dataBase64 }));
      expect(result).toMatchObject({ ok: false, error: { code: "io-error" } });
      if (!result.ok) expect(result.error.message).not.toBe("");
      await expect(readdir(join(root, "tmp"))).rejects.toThrow();
    },
  );

  it("retries a colliding name with a fresh suffix", async () => {
    const directory = join(root, "tmp");
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, `photo.png-${STAMP}-aaaa.png`), "occupied");
    await writeFile(join(directory, `photo.png-${STAMP}-bbbb.png`), "occupied");
    const suffixes = ["aaaa", "bbbb", "cccc"];
    const random = vi.fn(() => suffixes.shift() ?? "eeee");
    const result = await saveAnnotation(deps({ random }), request());
    expect(result).toMatchObject({ ok: true, absolutePath: join(directory, `photo.png-${STAMP}-cccc.png`) });
    expect(random).toHaveBeenCalledTimes(3);
    expect(await readdir(directory)).toHaveLength(3);
  });

  it("gives up after a bounded number of collisions instead of looping", async () => {
    const directory = join(root, "tmp");
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, `photo.png-${STAMP}-aaaa.png`), "occupied");
    const random = vi.fn(() => "aaaa");
    const result = await saveAnnotation(deps({ random }), request());
    expect(result).toMatchObject({ ok: false, error: { code: "io-error" } });
    expect(random).toHaveBeenCalledTimes(5);
    expect(await readdir(directory)).toEqual([`photo.png-${STAMP}-aaaa.png`]);
  });

  it("reports a write failure that is not a collision", async () => {
    // The directory path is occupied by a regular file: mkdir cannot create it.
    const directory = join(root, "tmp");
    await writeFile(directory, "not a directory");
    const result = await saveAnnotation(deps({ directory }), request());
    expect(result).toMatchObject({ ok: false, error: { code: "io-error" } });
  });
});

describe("FsExplorerDocumentsService.saveAnnotation", () => {
  it("answers without a workspace: the global directory needs no session cwd", async () => {
    const ctx = new Context();
    ctx.provide("fs", {});
    const service = new FsExplorerDocumentsService(ctx, {});
    // Invalid base64 is refused before any disk touch, so this exercises the
    // delegation without writing into the real global directory.
    const result = await service.saveAnnotation({ sessionId: "ghost", sourceName: "a.png", dataBase64: "!!!" });
    expect(result).toMatchObject({ ok: false, error: { code: "io-error" } });
  });
});