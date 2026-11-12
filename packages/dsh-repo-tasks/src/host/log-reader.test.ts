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
    expect(result?.chunk.length).toBeLessThanOrEqual(65536);
    expect(result?.chunk.startsWith("中")).toBe(true);
    expect(result?.chunk.endsWith("中")).toBe(true);
    expect(result?.chunk.includes("�")).toBe(false);
  });

  it("anchors logBytes at the read position on truncation, not the file size", async () => {
    await writeLog("root-dev-0001", "中".repeat(100000));

    const result = await readLogTail(dataDir, HASH, "root-dev-0001", 0);

    expect(result).toBeDefined();
    // 截断路径：logBytes = after + 实际返回字节数。报文件总大小会让
    // 客户端 cursor 跳到文件尾，未送达的 64KiB 之后内容永久丢失。
    expect(result?.logBytes).toBe(Buffer.byteLength(result!.chunk));
    expect(result?.logBytes).toBeLessThan(300000);
  });

  it("lets the client continue from the truncated logBytes without losing bytes", async () => {
    const content = "中".repeat(100000);
    await writeLog("root-dev-0001", content);

    // 以返回的 logBytes 为 cursor 循环续读：拼接结果必须不重不漏还原全文。
    let cursor = 0;
    let assembled = "";
    for (let i = 0; i < 10; i += 1) {
      const slice = await readLogTail(dataDir, HASH, "root-dev-0001", cursor);
      expect(slice).toBeDefined();
      assembled += slice!.chunk;
      if (slice!.chunk === "" && slice!.logBytes === cursor) break;
      expect(slice!.logBytes).toBeGreaterThan(cursor);
      cursor = slice!.logBytes;
    }

    expect(assembled).toBe(content);
    // 最后一程读到文件尾，非截断路径恢复如实报文件总大小。
    expect(cursor).toBe(300000);
  });
});
