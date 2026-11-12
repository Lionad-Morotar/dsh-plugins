import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { readLogTail } from "./log-reader.ts";

const HASH = "0123456789abcdef";

let dataDir: string;

beforeEach(async () => {
  dataDir = await mkdtemp(path.join(tmpdir(), "repo-tasks-log-"));
  await mkdir(path.join(dataDir, HASH), { recursive: true });
});

afterEach(async () => {
  await rm(dataDir, { recursive: true, force: true });
});

async function writeLog(taskId: string, content: string): Promise<string> {
  const file = path.join(dataDir, HASH, `${taskId}.log`);
  await writeFile(file, content, "utf8");
  return file;
}

describe("readLogTail", () => {
  it("returns undefined when the log file does not exist", async () => {
    expect(await readLogTail(dataDir, HASH, "root-dev-0001", 0)).toBeUndefined();
  });

  it("returns an empty chunk for an empty file", async () => {
    await writeLog("root-dev-0001", "");
    expect(await readLogTail(dataDir, HASH, "root-dev-0001", 0)).toEqual({ chunk: "", logBytes: 0 });
  });

  it("reads the whole file when after is 0", async () => {
    await writeLog("root-dev-0001", "hello\nworld\n");
    expect(await readLogTail(dataDir, HASH, "root-dev-0001", 0)).toEqual({ chunk: "hello\nworld\n", logBytes: 12 });
  });

  it("reads the increment after a mid-file byte cursor and reports the full size as logBytes", async () => {
    // '中' is 3 bytes in UTF-8: after must count bytes, so skipping 4 bytes
    // skips exactly '中a' and leaves '中b中c' regardless of character count.
    await writeLog("root-dev-0001", "中a中b中c");
    expect(await readLogTail(dataDir, HASH, "root-dev-0001", 4)).toEqual({ chunk: "中b中c", logBytes: 12 });
  });

  it("returns an empty chunk once after has reached the end", async () => {
    await writeLog("root-dev-0001", "done");
    expect(await readLogTail(dataDir, HASH, "root-dev-0001", 4)).toEqual({ chunk: "", logBytes: 4 });
  });

  it("rejects a taskId that could escape the workspace-hash directory", async () => {
    await expect(readLogTail(dataDir, HASH, "../evil", 0)).rejects.toThrow(/taskId/u);
    await expect(readLogTail(dataDir, HASH, "a/b", 0)).rejects.toThrow(/taskId/u);
  });

  it("caps an oversized multi-byte log at 64KiB with whole characters on both ends", async () => {
    // 100000 '中' is 300000 bytes: the 64KiB byte cap must cut inside the file,
    // at a whole-character boundary, never leaving a dangling U+FFFD the
    // client would misread as real output.
    await writeLog("root-dev-0001", "中".repeat(100000));

    const result = await readLogTail(dataDir, HASH, "root-dev-0001", 0);

    expect(result).toBeDefined();
    expect(result?.logBytes).toBe(300000);
    expect(result?.chunk.length).toBeLessThanOrEqual(65536);
    expect(result?.chunk.startsWith("中")).toBe(true);
    expect(result?.chunk.endsWith("中")).toBe(true);
    expect(result?.chunk.includes("�")).toBe(false);
  });
});
