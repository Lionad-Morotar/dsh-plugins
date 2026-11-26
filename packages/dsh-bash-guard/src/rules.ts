/**
 * 规则匹配的纯函数层：不碰宿主、不读文件，所有判断都能单测。
 *
 * 语义照 Claude Code 的 deny rule 口径，但只有两条：
 *   1. 拒绝优先。一条命令只要有任何一行命中拒绝规则，整条挡下。
 *   2. 允许规则对整条命令做glob匹配。作用域一旦声明了允许清单，没命中的一律拒绝
 *      （默认拒绝），否则只挡显式拒绝规则（默认放行）。
 *
 * 为什么要按行拆：`cd /tmp && adb shell settings put ...` 是一条命令，但真正动作在
 * 后半句。只对整串做前缀匹配等于给链式命令开后门，而链式恰恰是绕过拒绝清单最常见
 * 的写法。拆分只认 shell 的分隔符，宁可多拆——多拆只会让拒绝更容易命中。
 */

/** 一个作用域编译后的形态。 */
export interface CompiledRules {
  readonly defaultAllow: boolean
  readonly allow: readonly RegExp[]
  readonly allowSource: readonly string[]
  readonly deny: readonly RegExp[]
  readonly denySource: readonly string[]
}

/** 规则文件的原始形态（每条是字符串，`!` 开头表示拒绝）。 */
export interface RawRules {
  defaultAllow: boolean
  allow: readonly string[]
  deny: readonly string[]
}

/** 判定结果。放行时 denied=false，其余字段为空。 */
export interface Decision {
  readonly denied: boolean
  readonly reason?: string
  /** 命中的那条规则原文（拒绝规则优先，其次允许规则） */
  readonly matched?: string
}

/** 链式命令的分隔符。`|` 也拆，因为管道右端同样会真执行。 */
const SEGMENT_SPLIT = /\s*(?:&&|\|\||[;|\n])\s*/

/** 把 glob 转成正则：`*` 任意串、`?` 单字符，其余字面。 */
export function globToRegExp(pattern: string): RegExp {
  let out = "^"
  for (const ch of pattern) {
    if (ch === "*") out += "[\\s\\S]*"
    else if (ch === "?") out += "[\\s\\S]"
    else out += ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  }
  return new RegExp(`${out}$`)
}

/** 压缩空白，但保留换行——多行脚本的结构不能被压平。 */
export function normalizeCommand(command: string): string {
  return command
    .split("\n")
    .map((line) => line.trim().replace(/[ \t]+/g, " "))
    .join("\n")
    .trim()
}

/** 把一条命令拆成真正会被执行的若干段。 */
export function segmentsOf(command: string): string[] {
  return normalizeCommand(command)
    .split(SEGMENT_SPLIT)
    .map((part) => part.trim())
    .filter((part) => part.length > 0)
}

/** 解析规则原文：`!` 前缀是拒绝，`#` 开头是注释，空串丢弃。 */
export function parseRules(entries: readonly string[]): { allow: string[]; deny: string[] } {
  const allow: string[] = []
  const deny: string[] = []
  for (const raw of entries) {
    const text = String(raw ?? "").trim()
    if (text.length === 0 || text.startsWith("#")) continue
    if (text.startsWith("!")) {
      const pattern = text.slice(1).trim()
      if (pattern.length > 0) deny.push(pattern)
      continue
    }
    allow.push(text)
  }
  return { allow, deny }
}

export function compileRules(raw: RawRules): CompiledRules {
  return {
    defaultAllow: raw.defaultAllow,
    allow: raw.allow.map(globToRegExp),
    allowSource: [...raw.allow],
    deny: raw.deny.map(globToRegExp),
    denySource: [...raw.deny],
  }
}

const denyReason = (rule: string, matched: string): string =>
  `bash 被拒绝：命中拒绝规则 "${rule}"（被挡下的片段：${matched}）。` +
  "这类动作不在本会话的职责范围内，需要做就通知编排者，由它派发给对应的 worker。"

const notAllowedReason = (command: string): string =>
  `bash 被拒绝：这条命令不在允许清单里（${command.length > 80 ? `${command.slice(0, 80)}…` : command}）。` +
  "本会话只允许执行清单内的核心动作，其余工作请通知编排者，由它派发给对应的 worker。"

/** 判定一条命令是否允许执行。 */
export function decide(command: string, rules: CompiledRules): Decision {
  const normalized = normalizeCommand(command)
  if (normalized.length === 0) return { denied: false }

  const segments = segmentsOf(normalized)
  for (let index = 0; index < rules.deny.length; index += 1) {
    const re = rules.deny[index]
    const rule = rules.denySource[index]
    const hit = segments.find((segment) => re.test(segment))
    if (hit !== undefined) return { denied: true, reason: denyReason(rule, hit), matched: hit }
  }

  for (let index = 0; index < rules.allow.length; index += 1) {
    if (rules.allow[index].test(normalized)) {
      return { denied: false, matched: rules.allowSource[index] }
    }
  }

  if (rules.defaultAllow) return { denied: false }
  return { denied: true, reason: notAllowedReason(normalized) }
}

/** 展开开头的波浪号；不碰中间与结尾的。 */
export function expandHome(input: string, home: string): string {
  if (!input.startsWith("~")) return input
  if (input === "~") return home
  if (input.startsWith("~/")) return `${home}/${input.slice(2)}`
  return input
}
