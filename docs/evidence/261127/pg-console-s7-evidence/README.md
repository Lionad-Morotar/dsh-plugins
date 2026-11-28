# dsh-pg-console S7 证据：查询编辑器 tab

日期：2026-11-27
切片：S7（锚点 `/Users/lionad/.flow-workflow/devmap/run/261127/gel-ui-pg-port/slices/slice-s7.md`）
状态：全部断言通过（`ALL PASS`，15 条；收尾审查修复后复跑）

## 环境

- worktree：`/Users/lionad/Github/Lionad-Morotar/dsh-plugins/.claude/worktrees/261127-pg-console-editor`，分支 `worktree-261127-pg-console-editor`，基 ref `6ba629f1deae0ca4a9746f083cc56a16a982fc3a`（交付分支 `devmap/gel-ui-pg-port` HEAD）
- 宿主：`dsh --profile pg-verify-s7 --port 32605`（临时 profile，端口由 `@lionad/port-key dsh-pg-console-s7 -d 5` 发号，`lsof` 探活后使用）
- 浏览器：headless Chromium（playwright-core + ms-playwright `chromium-1255`，`Google Chrome for Testing`），视口 1440×900 @2x
- 数据库：ai86 本地只读条目（env 引用 `/Users/lionad/Github/86Links/ai.86links.com/.env.local` 的 `DATABASE_URL`），语句面全部 SELECT；未执行任何写

## 断言清单（脚本逐条打印 PASS/FAIL）

| # | 断言 | 结果 |
| --- | --- | --- |
| 1 | 会话视图里有「PG 控制台」标签 | PASS |
| 2 | 网关就绪（`data-pgc-state=ready`） | PASS |
| 3 | 总览里有「本会话使用」绑定入口 | PASS |
| 4 | 会话绑定到 ai86 只读条目 | PASS |
| 5 | tab 条为 overview / schema / repl / editor（REPL 按钮回归已修） | PASS |
| 6 | 「编辑器」页挂载 CodeMirror（`client.editor.js` 懒分块） | PASS |
| 7 | 补全域加载并带回目录指纹 `28159c31…` | PASS |
| 8 | 敲 `SELECT * FROM agent_to` 的候选含 `agent_tools`（真实表名） | PASS |
| 9 | 敲 `SELECT * FROM agent_tools.` 的候选含 `id/agent_id/tool_id/created_at/deleted_at`（真实列名） | PASS |
| 10 | 网络层拦截返回新指纹后，「刷新补全」采纳 `stub-version-2` | PASS |
| 11 | 重配置后的编辑器候选含新表 `agent_stub`（Compartment 真换语言扩展） | PASS |
| 12 | `SELECT 1 AS amount$1`（标识符含 `$1`）不生成参数输入框 | PASS |
| 13 | 该语句照常执行成功，不出现 08P01 bind 数量不符 | PASS |
| 14 | `$1` 参数被扫描成输入框 | PASS |
| 15 | 带参数语句经执行引擎返回 `SELECT`（24ms，0 行 1 列） | PASS |

## 截图

| 文件 | 内容 |
| --- | --- |
| `01-complete-table.png` | 编辑器里敲 `SELECT * FROM agent_to`，候选弹层列出 `agent_tools` 等四个真实表名 |
| `02-complete-columns.png` | 敲 `SELECT * FROM agent_tools.`，候选弹层列出五个真实列名 |
| `03-reconfigured.png` | 拦截器把 completion 域换为 `stub-version-2` 后，候选出现 `agent_stub`（版本变化触发重配置） |
| `04-parameter-run.png` | `WHERE agent_id = $1` 生成参数输入框，执行后结果卡显示 `SELECT 0 行 · 1 列` 与 24ms |

## 复现

```sh
# 1) 构建产物（lib/ 提交入库，改动 src 后必须重建）
pnpm --filter dsh-pg-console build

# 2) 临时 profile：link 本 worktree 的 pg-console 与 workbench-core，bundles 最小集
#    ~/.dsh/profiles/pg-verify-s7/package.json（profile 目录保留，见收尾披露）
DSH_HOME=$HOME/.dsh dsh --profile pg-verify-s7 --port 32605 --no-open
grep -o 'token=[A-Za-z0-9_-]*' <启动日志> | head -1

# 3) 浏览器断言（脚本在 worktree 的 zRefs/verify/verify-editor.mjs，gitignored）
node zRefs/verify/verify-editor.mjs 'http://127.0.0.1:32605/?token=<token>' docs/evidence/261127/pg-console-s7-evidence
```

## 本片发现并修复的真缺陷

- **completion 域列名全空**：`array_agg(a.attname)` 的返回类型是 `name[]`，`pg-types` 没有为
  这个 OID 注册数组解析器，驱动把值原样交给上层（`{id,agent_id,…}` 字符串）。S3 的形状契约
  测试用 fake driver 直接给 JS 数组，所以三层静默通过；浏览器验收才暴露：表名补全正常、列名
  补全为空。修复两处：SQL 改为 `array_agg(a.attname::text …)`（`text[]` 有解析器），宿主半加
  `textArrayOf` 兜底解析 PostgreSQL 数组字面量（含引号与转义），并补单测覆盖两种输入形态。
- **REPL 子页不可达**（前序合并回归）：6ba629f1 的合并把 `repl` 从 tab 数组里丢了，面板代码
  还在。本片把 tab 条改为显式四页并加 `view-tabs` 测试守住集合与按钮可达性。
- **标识符里的 `$n` 被误当参数**（收尾代码审查 finding）：`amount$1` 是合法未加引号标识符，
  扫描器却生成参数，服务端以 08P01 拒绝该语句。扫描器改为按前导字符判定 `$` 归属，补单测与
  浏览器断言（上表 12/13）。
