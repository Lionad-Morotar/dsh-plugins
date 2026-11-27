/**
 * 会话谱系：一个会话是谁派出来的。
 *
 * 为什么需要这一层：guard 最初用宿主 `subagents.rootOf()` 折算树根，逻辑是「被约束会话
 * 派出的 worker 同受约束」。261127 的事故证明这个维度选错了——被约束会话只要**新开一个
 * 可续期子代理**，那个子代理在 rootOf 里就是它自己这棵树的根，作用域匹配直接落空。它
 * 于是自己不再碰 bash，改让子代理去跑 `osascript`，在用户日历里连建三个闹钟。
 *
 * 真正稳的判据是会话头里的 `parentSession`：它由宿主在创建时写死，跨进程重启也在，
 * 不依赖「谁是根」。沿这条链一路向上走，链上任何一环命中作用域就算命中，中间套几层
 * 都躲不掉。
 */
import { readFileSync, readdirSync, statSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"
import { zstdDecompressSync } from "node:zlib"

/** 向上追溯的层数上限。谱系不该比这更深，超了说明数据有问题，别把调用挂死。 */
const MAX_DEPTH = 12

interface HeaderCache {
  mtimeMs: number
  size: number
  parentSession: string | null
}

const headers = new Map<string, HeaderCache>()

/** 会话头是文件的第一行；后面是成千上万条事件，不该为了一个字段全量解压。 */
export function firstLine(text: string): string {
  const index = text.indexOf("\n")
  return index === -1 ? text : text.slice(0, index)
}

/** 从会话头那一行里取 parentSession；取不到返回 null（根会话没有这个字段）。 */
export function parentOfHeader(line: string): string | null {
  const trimmed = line.trim()
  if (trimmed.length === 0) return null
  try {
    const parsed: unknown = JSON.parse(trimmed)
    if (typeof parsed !== "object" || parsed === null) return null
    const value = (parsed as Record<string, unknown>).parentSession
    return typeof value === "string" && value.length > 0 ? value : null
  } catch {
    return null
  }
}

/** 沿 parentSession 一路向上，返回 [自身, 父, 祖父, …]。环路与超深都就地截断。 */
export function ancestryOf(
  sessionId: string,
  readParent: (id: string) => string | null,
  maxDepth = MAX_DEPTH,
): string[] {
  const chain = [sessionId]
  const seen = new Set(chain)
  let current = sessionId
  for (let depth = 0; depth < maxDepth; depth += 1) {
    let parent: string | null
    try {
      parent = readParent(current)
    } catch {
      break
    }
    if (typeof parent !== "string" || parent.length === 0 || seen.has(parent)) break
    chain.push(parent)
    seen.add(parent)
    current = parent
  }
  return chain
}

/**
 * 会话目录名：`~/.dsh/sessions/<项目 slug>/<会话 id>/session.v4.jsonl.zstd`。
 *
 * slug 由会话的工作目录派生（`--Users-lionad--` 这一族），同一个会话可能属于任何项目，
 * 所以不猜 slug，直接在根下按目录名找。找到的路径按 id 缓存，之后的调用只有一次 stat。
 */
const resolved = new Map<string, string>()

function sessionFile(sessionId: string, root: string): string | null {
  const cached = resolved.get(`${root}|${sessionId}`)
  if (cached !== undefined) return cached
  let entries: string[]
  try {
    entries = readdirSync(root)
  } catch {
    return null
  }
  for (const slug of entries) {
    const candidate = join(root, slug, sessionId, "session.v4.jsonl.zstd")
    try {
      statSync(candidate)
    } catch {
      continue
    }
    resolved.set(`${root}|${sessionId}`, candidate)
    return candidate
  }
  return null
}

/**
 * 造一个读父会话的函数。带 mtime+size 缓存：guard 每次工具调用都会问，但同一个会话
 * 的头几乎不变，缓存命中时零 IO。
 */
export function makeParentReader(options: { root?: string } = {}): (sessionId: string) => string | null {
  const root = options.root ?? join(homedir(), ".dsh", "sessions")
  return (sessionId: string): string | null => {
    const file = sessionFile(sessionId, root)
    if (file === null) return null
    let stat: { mtimeMs: number; size: number }
    try {
      const info = statSync(file)
      stat = { mtimeMs: info.mtimeMs, size: info.size }
    } catch {
      return null
    }
    const cached = headers.get(file)
    if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
      return cached.parentSession
    }
    let parent: string | null = null
    try {
      parent = parentOfHeader(firstLine(zstdDecompressSync(readFileSync(file)).toString("utf8")))
    } catch {
      parent = null
    }
    headers.set(file, { ...stat, parentSession: parent })
    return parent
  }
}
