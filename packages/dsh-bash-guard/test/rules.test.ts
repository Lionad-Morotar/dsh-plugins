import { describe, expect, it } from "vitest"

import {
  compileRules,
  decide,
  expandHome,
  globToRegExp,
  normalizeCommand,
  parseRules,
} from "../src/rules.js"

describe("globToRegExp", () => {
  it("星号匹配任意串，锚在两端", () => {
    const re = globToRegExp("adb *")
    expect(re.test("adb devices -l")).toBe(true)
    expect(re.test("cd /tmp && adb devices")).toBe(false)
  })

  it("问号只吃一个字符", () => {
    const re = globToRegExp("git pus?")
    expect(re.test("git push")).toBe(true)
    expect(re.test("git pus")).toBe(false)
    expect(re.test("git pusss")).toBe(false)
  })

  it("正则元字符按字面处理，不当作模式", () => {
    const re = globToRegExp("curl http://127.0.0.1:62073/wakeup/api")
    expect(re.test("curl http://127.0.0.1:62073/wakeup/api")).toBe(true)
    // 点号若没转义，会连任意字符一起匹配
    expect(re.test("curl http://127x0x0x1:62073/wakeup/api")).toBe(false)
  })
})

describe("normalizeCommand", () => {
  it("压缩空白并去掉首尾空白", () => {
    expect(normalizeCommand("  cd   /tmp\n")).toBe("cd /tmp")
  })

  it("保留换行，多行命令不能被折叠成一行", () => {
    expect(normalizeCommand("python3 - <<'EOF'\nprint(1)\nEOF")).toBe("python3 - <<'EOF'\nprint(1)\nEOF")
  })
})

describe("parseRules", () => {
  it("叹号前缀是拒绝规则，其余是允许规则", () => {
    const parsed = parseRules(["node scripts/gate.mjs*", "!adb*", "  ! osascript *  "])
    expect(parsed.allow).toEqual(["node scripts/gate.mjs*"])
    expect(parsed.deny).toEqual(["adb*", "osascript *"])
  })

  it("空串与纯注释行被丢弃，注释用 # 开头", () => {
    const parsed = parseRules(["# 这行是注释", "", "   ", "ls *"])
    expect(parsed.allow).toEqual(["ls *"])
    expect(parsed.deny).toEqual([])
  })
})

describe("decide：拒绝优先", () => {
  const rules = compileRules({
    defaultAllow: false,
    allow: ["npm *", "node scripts/*"],
    deny: ["npm publish*"],
  })

  it("命中最宽的允许规则就放行", () => {
    expect(decide("npm install", rules).denied).toBe(false)
    expect(decide("node scripts/gate.mjs --run x", rules).denied).toBe(false)
  })

  it("允许规则罩着也要被更具体的拒绝规则挡住", () => {
    const got = decide("npm publish --access public", rules)
    expect(got.denied).toBe(true)
    expect(got.reason).toContain("npm publish*")
  })

  it("默认拒绝：没命中任何允许规则就挡", () => {
    const got = decide("osascript -e 'x'", rules)
    expect(got.denied).toBe(true)
    expect(got.reason).toContain("不在允许清单")
  })

  it("默认放行：只挡显式拒绝规则", () => {
    const permissive = compileRules({ defaultAllow: true, allow: [], deny: ["adb*"] })
    expect(decide("ls -la", permissive).denied).toBe(false)
    expect(decide("adb devices", permissive).denied).toBe(true)
  })
})

describe("decide：拒绝规则逐行比对", () => {
  const rules = compileRules({ defaultAllow: true, allow: [], deny: ["adb*"] })

  it("链式命令里藏一条被拒的子命令也要挡", () => {
    const got = decide("cd /tmp && adb shell settings put system screen_off_timeout 1", rules)
    expect(got.denied).toBe(true)
  })

  it("多行脚本里任一被拒行都算命中", () => {
    const got = decide("echo start\nadb shell input keyevent 3\necho end", rules)
    expect(got.denied).toBe(true)
    expect(got.matched).toBe("adb shell input keyevent 3")
  })
})

describe("decide：允许规则对整条命令匹配", () => {
  const rules = compileRules({ defaultAllow: false, allow: ["node scripts/gate.mjs*"], deny: [] })

  it("前面挂 cd 就整条不匹配，除非允许规则自己带通配", () => {
    expect(decide("cd /w && node scripts/gate.mjs --run", rules).denied).toBe(true)
    expect(decide("node scripts/gate.mjs --run", rules).denied).toBe(false)
  })
})

describe("expandHome", () => {
  it("展开开头的波浪号", () => {
    expect(expandHome("~/.dsh/x.json", "/Users/x")).toBe("/Users/x/.dsh/x.json")
  })

  it("不碰中间的波浪号", () => {
    expect(expandHome("/a/~/b", "/Users/x")).toBe("/a/~/b")
  })
})

describe("denial 文案", () => {
  const rules = compileRules({ defaultAllow: false, allow: [], deny: ["adb*"] })

  it("带命中规则原文，便于被挡方知道踩了哪条", () => {
    const got = decide("adb devices", rules)
    expect(got.reason).toContain("adb*")
  })

  it("说明该走通知而不是自己动手", () => {
    const got = decide("rm -rf /tmp/x", rules)
    expect(got.reason).toMatch(/通知|编排者/)
  })
})
