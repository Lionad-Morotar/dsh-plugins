/**
 * Reader for the workspace's hand-written task file.
 *
 * Design assumptions, in the order they decide the code below:
 *
 * - The file is validated as one atomic unit. A partially valid file is worse
 *   than a rejected one: the user would see a task list that silently lost
 *   entries and have no way to tell a typo from a task they never wrote. So
 *   one bad entry invalidates the whole file and the reader returns no tasks
 *   at all, with a message that names where the problem is.
 * - Validation fails closed. This file is a command line waiting to be run, so
 *   an unrecognised key is an error rather than something to ignore: `cwd` or
 *   `env` would look supported and then be dropped, and the task would run in
 *   the wrong place while the file claimed otherwise. Rejecting the key makes
 *   the limitation visible at read time instead of at run time.
 * - Absence is not an error. Most workspaces have no local task file, and the
 *   caller renders the same panel either way, so a missing file is a state,
 *   not a failure.
 * - The reader never throws. It answers with a status the route can forward
 *   verbatim, because a read error here must not take down the script list
 *   that shares the response.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";

import { LOCAL_TASKS_RELATIVE_PATH, type LocalTaskEntry, type LocalTasksStatus } from "../shared.ts";

/** Longest accepted task name; also the width the UI reserves for one row. */
const MAX_NAME_LENGTH = 80;

/** Longest accepted command line. Generous, but bounded so one file cannot become a payload. */
const MAX_COMMAND_LENGTH = 4000;

/** Longest accepted description, which renders as a single secondary line. */
const MAX_DESCRIPTION_LENGTH = 200;

/** The only keys an entry may carry; anything else is a rejected typo. */
const ENTRY_KEYS = ["name", "command", "description"] as const;

type Validation = { ok: true; tasks: LocalTaskEntry[] } | { ok: false; message: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Validate one entry. `index` is 1-based so the message can point at the row
 * the user sees in their editor rather than at a zero-based array offset.
 */
function validateEntry(value: unknown, index: number): { ok: true; task: LocalTaskEntry } | { ok: false; message: string } {
  const where = `第 ${index} 条`;
  if (!isRecord(value)) return { ok: false, message: `${where}必须是一个对象` };

  for (const key of Object.keys(value)) {
    if (!(ENTRY_KEYS as readonly string[]).includes(key)) {
      return { ok: false, message: `${where}含未知字段 ${key}，只允许 name / command / description` };
    }
  }

  const name = value.name;
  if (typeof name !== "string") return { ok: false, message: `${where}的 name 必须是字符串` };
  const trimmedName = name.trim();
  if (trimmedName === "") return { ok: false, message: `${where}的 name 不能为空` };
  if (trimmedName.length > MAX_NAME_LENGTH) {
    return { ok: false, message: `${where}的 name 超过 ${MAX_NAME_LENGTH} 个字符` };
  }

  const command = value.command;
  if (typeof command !== "string") return { ok: false, message: `${where}的 command 必须是字符串` };
  const trimmedCommand = command.trim();
  if (trimmedCommand === "") return { ok: false, message: `${where}的 command 不能为空` };
  if (trimmedCommand.length > MAX_COMMAND_LENGTH) {
    return { ok: false, message: `${where}的 command 超过 ${MAX_COMMAND_LENGTH} 个字符` };
  }

  const description = value.description;
  if (description !== undefined) {
    if (typeof description !== "string") return { ok: false, message: `${where}的 description 必须是字符串` };
    if (description.trim().length > MAX_DESCRIPTION_LENGTH) {
      return { ok: false, message: `${where}的 description 超过 ${MAX_DESCRIPTION_LENGTH} 个字符` };
    }
  }

  const task: LocalTaskEntry = { name: trimmedName, command: trimmedCommand };
  // A blank description is dropped rather than kept as "": an empty secondary
  // line would render as a gap the user cannot explain from the file.
  if (description !== undefined && description.trim() !== "") task.description = description.trim();
  return { ok: true, task };
}

/** Validate the whole parsed document, enforcing name uniqueness across entries. */
function validateDocument(parsed: unknown): Validation {
  if (!isRecord(parsed)) return { ok: false, message: "顶层必须是一个对象" };
  const tasks = parsed.tasks;
  if (!Array.isArray(tasks)) return { ok: false, message: "顶层 tasks 必须是数组" };

  const entries: LocalTaskEntry[] = [];
  const seen = new Map<string, number>();
  for (const [offset, raw] of tasks.entries()) {
    const index = offset + 1;
    const result = validateEntry(raw, index);
    if (!result.ok) return result;
    const firstIndex = seen.get(result.task.name);
    if (firstIndex !== undefined) {
      return {
        ok: false,
        message: `第 ${index} 条的 name ${result.task.name} 与第 ${firstIndex} 条重名`,
      };
    }
    seen.set(result.task.name, index);
    entries.push(result.task);
  }
  return { ok: true, tasks: entries };
}

/**
 * Read and validate `<root>/.dsh/repo-tasks/repo-tasks.local.json`.
 * @param root - absolute workspace root.
 * @returns the file's status plus its tasks, in declaration order, trimmed.
 */
export async function readLocalTasks(root: string): Promise<{ status: LocalTasksStatus; tasks: LocalTaskEntry[] }> {
  const absent: LocalTasksStatus = { path: LOCAL_TASKS_RELATIVE_PATH, state: "absent" };
  const invalid = (message: string): { status: LocalTasksStatus; tasks: LocalTaskEntry[] } => ({
    status: { path: LOCAL_TASKS_RELATIVE_PATH, state: "invalid", message },
    tasks: [],
  });

  let text: string;
  try {
    text = await readFile(path.join(root, LOCAL_TASKS_RELATIVE_PATH), "utf8");
  } catch (err) {
    // Only a genuinely missing file is "absent"; a directory in its place or a
    // permission failure is a broken setup the user needs told about.
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return { status: absent, tasks: [] };
    return invalid(`无法读取 ${LOCAL_TASKS_RELATIVE_PATH}：${String(err)}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text) as unknown;
  } catch (err) {
    return invalid(`${LOCAL_TASKS_RELATIVE_PATH} 不是合法的 JSON：${String(err)}`);
  }

  const result = validateDocument(parsed);
  if (!result.ok) return invalid(result.message);
  return { status: { path: LOCAL_TASKS_RELATIVE_PATH, state: "loaded" }, tasks: result.tasks };
}
