import { describe, expect, it } from "vitest"

import { ancestryOf, firstLine, parentOfHeader } from "../src/ancestry.js"

const HEADER =
  '{"type":"session","version":4,"id":"90326573","cwd":"/Users/x","parentSession":"session-c2adba04","origin":"subagent","delegationDepth":1}'

describe("firstLine", () => {
  it("只取第一行，不把后面几千条事件读进来", () => {
    expect(firstLine(`${HEADER}\n{"type":"turn/start"}\n`)).toBe(HEADER)
  })

  it("只有一行时原样返回", () => {
    expect(firstLine(HEADER)).toBe(HEADER)
  })
})

describe("parentOfHeader", () => {
  it("取出 parentSession", () => {
    expect(parentOfHeader(HEADER)).toBe("session-c2adba04")
  })

  it("根会话没有 parentSession 时返回 null", () => {
    expect(parentOfHeader('{"type":"session","id":"root"}')).toBeNull()
  })

  it("坏 JSON 返回 null 而不是抛异常", () => {
    expect(parentOfHeader("{ 这不是 json")).toBeNull()
    expect(parentOfHeader("")).toBeNull()
  })

  it("parentSession 不是字符串时当没有", () => {
    expect(parentOfHeader('{"parentSession":123}')).toBeNull()
    expect(parentOfHeader('{"parentSession":""}')).toBeNull()
  })
})

describe("ancestryOf", () => {
  // 真实形态：Router 派出 router-ops-runner，runner 自己再派一层。
  const tree: Record<string, string | null> = {
    "worker-nested": "runner",
    runner: "router",
    router: null,
  }
  const read = (id: string) => tree[id] ?? null

  it("沿链向上取到根", () => {
    expect(ancestryOf("worker-nested", read)).toEqual(["worker-nested", "runner", "router"])
  })

  it("被约束会话自己的链只有它一个", () => {
    expect(ancestryOf("router", read)).toEqual(["router"])
  })

  it("中间套两层也能一路走到被约束会话（这正是漏拦的那条路径）", () => {
    const chain = ancestryOf("worker-nested", read)
    expect(chain).toContain("router")
  })

  it("环路不会把循环挂死", () => {
    const loop: Record<string, string | null> = { a: "b", b: "a" }
    expect(ancestryOf("a", (id) => loop[id] ?? null)).toEqual(["a", "b"])
  })

  it("读父会话抛异常时停在已知的一段", () => {
    const chain = ancestryOf("a", () => { throw new Error("boom") })
    expect(chain).toEqual(["a"])
  })

  it("深度上限生效", () => {
    const deep: Record<string, string | null> = {}
    for (let i = 0; i < 30; i += 1) deep[`s${i}`] = `s${i + 1}`
    expect(ancestryOf("s0", (id) => deep[id] ?? null, 5)).toHaveLength(6)
  })
})
