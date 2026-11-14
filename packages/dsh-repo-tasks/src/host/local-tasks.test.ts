import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LOCAL_TASKS_RELATIVE_PATH } from "../shared.ts";
import { readLocalTasks } from "./local-tasks.ts";

let root: string;

beforeEach(async () => {
  root = await mkdtemp(path.join(tmpdir(), "repo-tasks-local-"));
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

/** Write the local task file exactly as given, creating its parent directory. */
async function writeRaw(text: string): Promise<void> {
  const abs = path.join(root, LOCAL_TASKS_RELATIVE_PATH);
  await mkdir(path.dirname(abs), { recursive: true });
  await writeFile(abs, text, "utf8");
}

async function writeValue(value: unknown): Promise<void> {
  await writeRaw(JSON.stringify(value, null, 2));
}

describe("readLocalTasks", () => {
  it("reports absent and no tasks when the file does not exist", async () => {
    const result = await readLocalTasks(root);
    expect(result).toEqual({ status: { path: LOCAL_TASKS_RELATIVE_PATH, state: "absent" }, tasks: [] });
  });

  it("loads a valid file, keeping declaration order and trimming every field", async () => {
    await writeValue({
      tasks: [
        { name: "  dev  ", command: "  pnpm dev  ", description: "  start the dev server  " },
        { name: "lint", command: "eslint ." },
      ],
    });

    const result = await readLocalTasks(root);

    expect(result.status).toEqual({ path: LOCAL_TASKS_RELATIVE_PATH, state: "loaded" });
    expect(result.tasks).toEqual([
      { name: "dev", command: "pnpm dev", description: "start the dev server" },
      { name: "lint", command: "eslint ." },
    ]);
  });

  it("treats an empty task array as a loaded file", async () => {
    await writeValue({ tasks: [] });
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("loaded");
    expect(result.tasks).toEqual([]);
  });

  it("drops a description that is blank after trimming", async () => {
    await writeValue({ tasks: [{ name: "dev", command: "vite", description: "   " }] });
    const result = await readLocalTasks(root);
    expect(result.tasks).toEqual([{ name: "dev", command: "vite" }]);
  });

  it("rejects a file that is not JSON", async () => {
    await writeRaw("this is not json");
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.status.message).toContain("JSON");
    expect(result.tasks).toEqual([]);
  });

  it("rejects a root that is not an object", async () => {
    await writeValue([{ name: "dev", command: "vite" }]);
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.status.message).toContain("顶层");
    expect(result.tasks).toEqual([]);
  });

  it("rejects a root whose tasks is not an array", async () => {
    await writeValue({ tasks: { name: "dev" } });
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.status.message).toContain("tasks");
    expect(result.tasks).toEqual([]);
  });

  it("rejects a root without a tasks key", async () => {
    await writeValue({});
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.tasks).toEqual([]);
  });

  it("rejects an entry that is not an object", async () => {
    await writeValue({ tasks: ["dev"] });
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.status.message).toContain("第 1 条");
    expect(result.tasks).toEqual([]);
  });

  it("rejects an entry without a name", async () => {
    await writeValue({ tasks: [{ command: "vite" }] });
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.status.message).toContain("name");
    expect(result.tasks).toEqual([]);
  });

  it("rejects a blank name", async () => {
    await writeValue({ tasks: [{ name: "   ", command: "vite" }] });
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.status.message).toContain("name");
    expect(result.tasks).toEqual([]);
  });

  it("rejects a name longer than 80 characters", async () => {
    await writeValue({ tasks: [{ name: "x".repeat(81), command: "vite" }] });
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.status.message).toContain("80");
    expect(result.tasks).toEqual([]);
  });

  it("accepts a name of exactly 80 characters", async () => {
    await writeValue({ tasks: [{ name: "x".repeat(80), command: "vite" }] });
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("loaded");
  });

  it("rejects a duplicated name and points at both entries", async () => {
    await writeValue({
      tasks: [
        { name: "dev", command: "vite" },
        { name: "lint", command: "eslint ." },
        { name: "dev", command: "vite --host" },
      ],
    });
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.status.message).toContain("第 3 条");
    expect(result.status.message).toContain("dev");
    expect(result.tasks).toEqual([]);
  });

  it("rejects a command that is not a string", async () => {
    await writeValue({ tasks: [{ name: "dev", command: 42 }] });
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.status.message).toContain("command");
    expect(result.tasks).toEqual([]);
  });

  it("rejects a blank command", async () => {
    await writeValue({ tasks: [{ name: "dev", command: "  " }] });
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.status.message).toContain("command");
    expect(result.tasks).toEqual([]);
  });

  it("rejects a command longer than 4000 characters", async () => {
    await writeValue({ tasks: [{ name: "dev", command: "x".repeat(4001) }] });
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.status.message).toContain("4000");
    expect(result.tasks).toEqual([]);
  });

  it("rejects an unknown key and names it", async () => {
    await writeValue({ tasks: [{ name: "dev", command: "vite", cwd: "." }] });
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.status.message).toContain("cwd");
    expect(result.tasks).toEqual([]);
  });

  it("rejects a description that is not a string", async () => {
    await writeValue({ tasks: [{ name: "dev", command: "vite", description: 7 }] });
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.status.message).toContain("description");
    expect(result.tasks).toEqual([]);
  });

  it("rejects a description longer than 200 characters", async () => {
    await writeValue({ tasks: [{ name: "dev", command: "vite", description: "x".repeat(201) }] });
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.status.message).toContain("200");
    expect(result.tasks).toEqual([]);
  });

  it("rejects the whole file when only one entry is bad", async () => {
    await writeValue({
      tasks: [
        { name: "dev", command: "vite" },
        { name: "bad", command: "" },
      ],
    });
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.status.message).toContain("第 2 条");
    expect(result.tasks).toEqual([]);
  });

  it("reports invalid when the path cannot be read as a file", async () => {
    await mkdir(path.join(root, LOCAL_TASKS_RELATIVE_PATH), { recursive: true });
    const result = await readLocalTasks(root);
    expect(result.status.state).toBe("invalid");
    expect(result.status.message).toContain(LOCAL_TASKS_RELATIVE_PATH);
    expect(result.tasks).toEqual([]);
  });

  it("always reports the fixed relative path, never an absolute one", async () => {
    const result = await readLocalTasks(root);
    expect(result.status.path).toBe(".dsh/repo-tasks/repo-tasks.local.json");
    expect(result.status.path).not.toContain(root);
  });
});
