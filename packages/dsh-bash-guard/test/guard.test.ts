import { mkdtempSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

import { afterEach, describe, expect, it } from "vitest"

import { commandOf, decideCall, identityOf, loadPolicy, type Policy } from "../src/index.js"

const scratch = (): string => mkdtempSync(join(tmpdir(), "bash-guard-"))

const writeJson = (path: string, value: unknown): void =>
  writeFileSync(path, JSON.stringify(value, null, 2), "utf8")

afterEach(() => {
  // 每个用例自建临时目录，不主动删：路径唯一，删不删不影响后续用例。
})

describe("loadPolicy", () => {
  it("把指针文件里的会话 id 解析进作用域", () => {
    const dir = scratch()
    const sessionFile = join(dir, "router-session.txt")
    writeFileSync(sessionFile, "session-abc\n", "utf8")
    const rulesFile = join(dir, "rules.json")
    writeJson(rulesFile, {
      defaultAllow: true,
      scopes: [{ id: "router", sessionFile, defaultAllow: false, rules: ["node gate.mjs*", "!adb*"] }],
    })

    const policy = loadPolicy(rulesFile, dir)
    expect(policy.scopes).toHaveLength(1)
    expect(policy.scopes[0].sessionId).toBe("session-abc")
    expect(policy.scopes[0].includeDescendants).toBe(true)
    expect(policy.scopes[0].rules.defaultAllow).toBe(false)
  })

  it("指针文件缺失时跳过该作用域，不把全库锁死", () => {
    const dir = scratch()
    const rulesFile = join(dir, "rules.json")
    writeJson(rulesFile, {
      scopes: [{ id: "router", sessionFile: join(dir, "missing.txt"), rules: ["!adb*"] }],
    })
    expect(loadPolicy(rulesFile, dir).scopes).toEqual([])
  })

  it("规则文件不存在时返回空策略", () => {
    expect(loadPolicy(join(scratch(), "nope.json"), "/tmp").scopes).toEqual([])
  })

  it("坏 JSON 当作空策略而不是抛异常", () => {
    const dir = scratch()
    const rulesFile = join(dir, "rules.json")
    writeFileSync(rulesFile, "{ 这不是 json", "utf8")
    expect(loadPolicy(rulesFile, dir).scopes).toEqual([])
  })

  it("作用域没写 defaultAllow 时继承文件顶层", () => {
    const dir = scratch()
    const sessionFile = join(dir, "s.txt")
    writeFileSync(sessionFile, "session-x", "utf8")
    const rulesFile = join(dir, "rules.json")
    writeJson(rulesFile, { defaultAllow: false, scopes: [{ id: "a", sessionFile, rules: [] }] })
    expect(loadPolicy(rulesFile, dir).scopes[0].rules.defaultAllow).toBe(false)
  })
})

describe("commandOf", () => {
  it("从对象参数里取 command", () => {
    expect(commandOf({ command: "ls -la" })).toBe("ls -la")
  })

  it("参数形状不认识时返回空串，交给上层当无事发生", () => {
    expect(commandOf({ cmd: "ls" })).toBe("")
    expect(commandOf(undefined)).toBe("")
    expect(commandOf(null)).toBe("")
  })
})

describe("identityOf", () => {
  it("自己开树根的 worker 也要能追到派出它的会话", () => {
    // 261127 漏拦的真实形态：runner 在 rootOf 里是它自己的根，
    // 但会话头写着 parentSession = router。
    const tree: Record<string, string | null> = { runner: "router-root", "router-root": null }
    expect(identityOf("runner", (id) => tree[id] ?? null)).toEqual(["runner", "router-root"])
  })

  it("中间再套一层也跑不掉", () => {
    const tree: Record<string, string | null> = { leaf: "runner", runner: "router-root", "router-root": null }
    expect(identityOf("leaf", (id) => tree[id] ?? null)).toContain("router-root")
  })

  it("拿不到谱系时只认自身", () => {
    expect(identityOf("router-root", undefined)).toEqual(["router-root"])
  })

  it("读父会话抛异常时不阻塞判定", () => {
    expect(identityOf("a", () => { throw new Error("no such session") })).toEqual(["a"])
  })

  it("根会话的链只有它一个", () => {
    expect(identityOf("a", () => null)).toEqual(["a"])
  })
})

describe("decideCall", () => {
  const makePolicy = (): Policy => ({
    scopes: [
      {
        id: "router",
        sessionId: "router-root",
        includeDescendants: true,
        rules: {
          defaultAllow: false,
          allow: [/^node gate\.mjs[\s\S]*$/],
          allowSource: ["node gate.mjs*"],
          deny: [/^adb[\s\S]*$/],
          denySource: ["adb*"],
        },
      },
    ],
  })

  it("作用域内的会话跑清单内动作放行", () => {
    expect(decideCall(makePolicy(), { command: "node gate.mjs --run" }, ["router-root"])).toBeUndefined()
  })

  it("作用域内的会话跑清单外动作被拦，并指出作用域名", () => {
    const got = decideCall(makePolicy(), { command: "osascript -e 'x'" }, ["router-root"])
    expect(got?.scope).toBe("router")
    expect(got?.decision.denied).toBe(true)
  })

  it("派生 worker 以树根身份同样被拦", () => {
    const got = decideCall(makePolicy(), { command: "adb devices" }, ["worker-9", "router-root"])
    expect(got?.decision.denied).toBe(true)
  })

  it("作用域外的会话完全不受影响", () => {
    expect(decideCall(makePolicy(), { command: "adb devices" }, ["someone-else"])).toBeUndefined()
  })

  it("空命令不触发任何判定", () => {
    expect(decideCall(makePolicy(), { command: "   " }, ["router-root"])).toBeUndefined()
  })

  it("includeDescendants=false 时只认自身会话", () => {
    const policy = makePolicy()
    const strict: Policy = {
      scopes: [{ ...policy.scopes[0], includeDescendants: false }],
    }
    expect(decideCall(strict, { command: "adb devices" }, ["worker-9", "router-root"])).toBeUndefined()
    expect(decideCall(strict, { command: "adb devices" }, ["router-root"])?.decision.denied).toBe(true)
  })
})
