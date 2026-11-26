/**
 * dsh-bash-guard — 给 bash 工具挂一层按作用域的允许/拒绝表。
 *
 * 动机来自一次真实事故：一个只负责转发的会话（Router）因为拿的是 standard 预设加
 * full-access，直接改了手机设置、建了日历事件、还扫了三小时微信。它的协议写着「只做
 * 路由」，但工具面允许它做任何事——提示词不是权限，靠它挡不住。
 *
 * 这一层只做一件事：命中规则就拒绝，并把「该找谁」写进返回给模型的错误里，让被挡的
 * 会话知道正确出路是通知编排者，而不是换个写法再试一次。
 *
 * 三处判断口径：
 *   1. 作用域按会话解析。规则文件里每个作用域用 `sessionFile` 指向一个记录当前会话 id
 *      的文件（例如 Router 的 `router-session.txt`），宿主每次投递都会重读它，所以会话
 *      被重建后规则自动跟着走，不需要改规则文件。
 *   2. 派生子会话跟着父作用域走。用宿主的 `subagents.rootOf` 折算到树根，Router 派的
 *      worker 因此同样受约束——它们是同一个「谁在干活」。
 *   3. 只拦 bash。其余工具不动，避免影响与职责无关的能力（读协议、发消息、派 worker）。
 */
import { readFileSync, statSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"

import {
  compileRules,
  decide,
  expandHome,
  normalizeCommand,
  parseRules,
  type CompiledRules,
  type Decision,
} from "./rules.js"

export { compileRules, decide, expandHome, globToRegExp, normalizeCommand, parseRules } from "./rules.js"
export type { CompiledRules, Decision } from "./rules.js"

export const name = "bash-guard"
// 硬依赖 tools：这个插件存在的全部意义就是往工具管线上挂 guard，宿主没有工具注册表时
// 挂上去也没有意义。用 inject 而不是软探针，顺带保证 guard 在任何工具调用之前就位。
export const inject = ["tools"]

/** 被拦的工具名。目前只做 bash。 */
const TARGET_TOOL = "bash"

export interface Config {
  /** 规则文件路径，缺省 `~/.dsh/bash-guard/rules.json`。 */
  rulesFile?: string
}

/** 规则文件里一个作用域。 */
export interface ScopeRule {
  /** 作用域标识，只用于日志与拒绝文案。 */
  id: string
  /** 记录当前会话 id 的文件；`~` 会展开。 */
  sessionFile: string
  /** 该作用域自己的默认策略，缺省继承文件顶层。 */
  defaultAllow?: boolean
  /** 是否连带约束该会话派生的子会话，缺省 true。 */
  includeDescendants?: boolean
  /** 规则原文，`!` 开头是拒绝。 */
  rules: readonly string[]
}

export interface RulesFile {
  version?: number
  defaultAllow?: boolean
  scopes?: readonly ScopeRule[]
}

/** 编译好的作用域：会话 id 已经解析出来，规则已经编译。 */
export interface ResolvedScope {
  id: string
  sessionId: string
  includeDescendants: boolean
  rules: CompiledRules
}

export interface Policy {
  scopes: readonly ResolvedScope[]
}

interface CacheEntry {
  mtimeMs: number
  value: unknown
}

const cache = new Map<string, CacheEntry>()

/** 按 mtime 缓存地读一个文件并解析成 JSON；读不到或坏掉返回 undefined，绝不抛出。 */
function readJsonCached(path: string): unknown {
  let mtimeMs: number
  try {
    mtimeMs = statSync(path).mtimeMs
  } catch {
    return undefined
  }
  const cached = cache.get(path)
  if (cached !== undefined && cached.mtimeMs === mtimeMs) return cached.value
  let value: unknown
  try {
    value = JSON.parse(readFileSync(path, "utf8"))
  } catch {
    value = undefined
  }
  cache.set(path, { mtimeMs, value })
  return value
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value)

const asStringArray = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : []

/**
 * 把规则文件编译成可按会话判定的策略。会话 id 读不到时该作用域整体跳过——
 * 宁可少拦一层，也不要因为指针文件暂时缺失而把正常会话全锁死。
 */
export function loadPolicy(file: string, home = homedir()): Policy {
  const raw = readJsonCached(expandHome(file, home))
  if (!isRecord(raw)) return { scopes: [] }
  const fileDefault = typeof raw.defaultAllow === "boolean" ? raw.defaultAllow : true
  const entries = Array.isArray(raw.scopes) ? raw.scopes : []
  const scopes: ResolvedScope[] = []
  for (const entry of entries) {
    if (!isRecord(entry)) continue
    const id = typeof entry.id === "string" ? entry.id : ""
    const sessionFile = typeof entry.sessionFile === "string" ? entry.sessionFile : ""
    if (id === "" || sessionFile === "") continue
    // 指针文件是纯文本（一行会话 id），不是 JSON；宿主每次投递都会重写它。
    const resolved = (readSessionIdPointer(expandHome(sessionFile, home)) ?? "").trim()
    if (resolved === "") continue
    const parsed = parseRules(asStringArray(entry.rules))
    scopes.push({
      id,
      sessionId: resolved,
      includeDescendants: entry.includeDescendants !== false,
      rules: compileRules({
        defaultAllow: typeof entry.defaultAllow === "boolean" ? entry.defaultAllow : fileDefault,
        allow: parsed.allow,
        deny: parsed.deny,
      }),
    })
  }
  return { scopes }
}

/** `router-session.txt` 这类指针文件是纯文本，不是 JSON。 */
function readSessionIdPointer(path: string): string | undefined {
  let mtimeMs: number
  try {
    mtimeMs = statSync(path).mtimeMs
  } catch {
    return undefined
  }
  const key = `${path}#text`
  const cached = cache.get(key)
  if (cached !== undefined && cached.mtimeMs === mtimeMs) return cached.value as string | undefined
  let text: string | undefined
  try {
    text = readFileSync(path, "utf8").trim()
  } catch {
    text = undefined
  }
  cache.set(key, { mtimeMs, value: text })
  return text
}

/** 从工具调用参数里取命令文本。宿主给的是已解析的对象，但形状不由我们定。 */
export function commandOf(args: unknown): string {
  if (typeof args === "string") return args
  if (!isRecord(args)) return ""
  const command = args.command
  if (typeof command === "string") return command
  return ""
}

/** 调用方会话及其树根（去重、去空）。 */
export function identityOf(
  sessionId: string,
  rootOf: ((id: string) => string | undefined) | undefined,
): string[] {
  const ids = [sessionId]
  if (rootOf !== undefined) {
    try {
      const root = rootOf(sessionId)
      if (typeof root === "string" && root.length > 0 && root !== sessionId) ids.push(root)
    } catch {
      // 宿主没有这个服务或认不出该会话时按自身判定。
    }
  }
  return ids.filter((id) => typeof id === "string" && id.length > 0)
}

/** 一个调用是否落在某个作用域里，落在就给出该作用域的判定。 */
export function decideCall(
  policy: Policy,
  args: unknown,
  identities: readonly string[],
): { scope: string; decision: Decision } | undefined {
  const command = commandOf(args)
  if (normalizeCommand(command).length === 0) return undefined
  for (const scope of policy.scopes) {
    const hit = scope.includeDescendants
      ? identities.includes(scope.sessionId)
      : identities[0] === scope.sessionId
    if (!hit) continue
    const decision = decide(command, scope.rules)
    if (decision.denied) return { scope: scope.id, decision }
  }
  return undefined
}

interface GuardExecutionLike {
  readonly name: string
  readonly arguments: unknown
  readonly agent?: { readonly id: string }
}

interface SubagentsLike {
  rootOf(caller: { readonly id: string }): { readonly id: string } | undefined
}

interface ToolsLike {
  guard(guard: (execution: GuardExecutionLike) => string | undefined): () => void
}

interface ContextLike {
  get?(name: string): unknown
  tools?: ToolsLike
}

export function apply(ctx: ContextLike, config: Config = {}): void {
  const rulesFile = typeof config.rulesFile === "string" && config.rulesFile.length > 0
    ? config.rulesFile
    : join(homedir(), ".dsh", "bash-guard", "rules.json")

  const tools: ToolsLike | undefined = ctx.tools
  if (tools === undefined || typeof tools.guard !== "function") return

  const subagents = (typeof ctx.get === "function" ? ctx.get("subagents") as SubagentsLike | undefined : undefined)
  const rootOf = subagents !== undefined && typeof subagents.rootOf === "function"
    ? (id: string): string | undefined => {
        try {
          return subagents.rootOf({ id })?.id
        } catch {
          return undefined
        }
      }
    : undefined

  tools.guard((execution) => {
    if (execution.name !== TARGET_TOOL) return undefined
    const sessionId = execution.agent?.id
    if (typeof sessionId !== "string" || sessionId.length === 0) return undefined
    const policy = loadPolicy(rulesFile)
    if (policy.scopes.length === 0) return undefined
    const identities = identityOf(sessionId, rootOf)
    return decideCall(policy, execution.arguments, identities)?.decision.reason
  })
}
