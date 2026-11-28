# dsh-pg-console S8 证据：查询历史与持久化

日期：2026-11-27
切片：S8（锚点 `/Users/lionad/.flow-workflow/devmap/run/261127/gel-ui-pg-port/slices/slice-s8.md`）
状态：浏览器断言 30 条 `ALL PASS`（A 轮 16 条 + B 轮 14 条），沙箱 8 条与本片单测全绿。

## 环境

- worktree：`/Users/lionad/Github/Lionad-Morotar/dsh-plugins/.claude/worktrees/261127-pg-console-history`，分支 `worktree-261127-pg-console-history`，基 ref `0239d78d4bc60887b4abb5436022506072ce2382`（交付分支 `devmap/gel-ui-pg-port` HEAD）
- 宿主：`dsh --profile pg-verify-s8 --port 32605`（临时 profile；端口由 `@lionad/port-key dsh-pg-console-s8 -d 5` 发号，`lsof` 探活后使用）
- 浏览器：headless Chromium（playwright-core + ms-playwright `chromium-1255`，可执行文件 `chrome-mac-arm64/Google Chrome for Testing.app`），视口 1440×980 @2x
- 数据库：ai86 本地只读条目（env 引用 `/Users/lionad/Github/86Links/ai.86links.com/.env.local` 的 `DATABASE_URL`），会话 `86links-2027 编排者` 的工作区默认绑定到该条目；浏览器语句面只有 SELECT，零写入
- 存储：宿主存储域（`data-pgc-history-storage=domain`，物理 `~/.dsh/storages/dsh_pg_console.json`）

## 两轮浏览器断言

B 轮需要 `data-write` 与 `perf` 两种历史条目，而写路径归 S10、`POST explain` 归 S12。B 轮前把两条**形状与写入器一致**的记录（ticket 09 §3 字段集）种进该条目的历史，重启宿主后再断言；验证结束已清除种子（保留本轮真实产生的 3 条）。种子的 id 前缀 `seed-s8-`，脚本在 worktree 的 `zRefs/verify/seed.mjs`（gitignored）。

A 轮（真实执行，`assertions-a.json`）：

| # | 断言 | 结果 |
| --- | --- | --- |
| 1 | PG 控制台标签挂载且网关就绪 | PASS |
| 2 | REPL 绑定到 ai86 只读条目 | PASS |
| 3 | REPL 执行后历史出现一条 repl 记录 | PASS |
| 4 | 最新一条来源是 REPL | PASS |
| 5 | 状态为成功 | PASS |
| 6 | 行数为 1（服务器返回的行数进了历史） | PASS |
| 7 | 单语句显示 1 条语句 | PASS |
| 8 | 完整文本条目有加载按钮 | PASS |
| 9 | `select 1; select 2; select 3` 条目显示 3 条语句 | PASS |
| 10 | 多语句条目留在最新位置（最新在前） | PASS |
| 11 | 加载把历史文本填进输入框 | PASS |
| 12 | 加载不产生执行（结果卡未新增） | PASS |
| 13 | 面板说明「按运行才会执行」 | PASS |
| 14 | 编辑器执行以 `source=editor` 落历史 | PASS |
| 15 | 带参数条目标注「带参数」 | PASS |
| 16 | 带参数条目没有加载按钮 | PASS |

B 轮（重启后读，`assertions-b.json`）：

| # | 断言 | 结果 |
| --- | --- | --- |
| 1 | PG 控制台标签挂载且网关就绪 | PASS |
| 2 | REPL 绑定到 ai86 只读条目 | PASS |
| 3 | 重启后仍能读到上一轮的 REPL 记录（持久化） | PASS |
| 4 | 重启后仍能读到上一轮的编辑器记录（持久化） | PASS |
| 5 | 写入审计条目出现在历史中 | PASS |
| 6 | 写入审计条目没有加载按钮 | PASS |
| 7 | 写入审计条目带只读说明 | PASS |
| 8 | 写入审计条目显示语句数（2 条语句） | PASS |
| 9 | 写入审计条目显示结果状态 | PASS |
| 10 | 点击写入审计条目不产生执行 | PASS |
| 11 | 点击写入审计条目不填充输入框 | PASS |
| 12 | explain 条目以 `source=perf` 呈现 | PASS |
| 13 | perf 条目存的是 EXPLAIN 包络文本 | PASS |
| 14 | perf 条目可加载（参数化=false） | PASS |

## 截图

| 文件 | 内容 |
| --- | --- |
| `01-history-open.png` | REPL 页：`select 1 as one` 之后打开历史，一条 repl 记录（来源/状态/1 条语句/1 行/耗时）与加载、删除按钮 |
| `02-history-statements.png` | 多语句 `select 1; select 2; select 3` 的最新媒体条目显示「3 条语句」 |
| `03-history-loaded.png` | 点「加载」后输入框填回语句，面板提示「已填入输入框；按运行才会执行」，结果区没有新增执行 |
| `04-editor-parameterized.png` | 编辑器页：`select $1::int` 执行后历史出现 editor 条目，带「带参数」标记且没有加载按钮；同屏可见多语句与单语句 repl 条目的差别 |
| `05-audit-write.png` | 重启后：perf 条目（可加载）、data-write 条目（2 条语句、带参数、无加载按钮、只读说明）、编辑器与 repl 条目同屏，历史计数 5 |
| `06-perf-row.png` | perf 条目单独取景（EXPLAIN 包络文本 + 加载/删除） |

## 沙箱断言（`test/sandbox/history-sandbox.test.ts`，8 条）

- 真实 `select generate_series(1,5)` 结算后历史记下 rowCount=5、source=repl、status=ok、workspace realpath，且响应里的 historyId 就是条目 id。
- 三命令 simple 批次记 statementCount=3、rowCount=3。
- 缺表语句记 status=error、sqlState=42P01、错误消息保留。
- `pg_sleep(10)` 被 `POST cancel` 取消后记 status=canceled、sqlState=57014（取消台账判别，不是 error）。
- 40 KiB 语句在服务器上真执行，存储文本按码点截到 ≤32 KiB 并带 `sqlTruncated.originalBytes`。
- 带参数执行记 `parameterized=true`，落库记录里不含参数值（`hunter2` 全文检索不到）。
- 三条记录按最新在前分页（limit=2 + before=上一页最旧 id），单条删除与整条清空后读回正确。
- 34 条 33 KiB 语句连续结算后记录仍 ≤1 MiB 且条数被逐（字节预算生效）。

## 复现

```sh
# 1) 构建产物（lib/ 提交入库）
pnpm --filter dsh-pg-console build

# 2) 沙箱（一次性容器，trap 回收）
node packages/dsh-pg-console/scripts/sandbox.mjs s8

# 3) 临时 profile（link 本 worktree 的 pg-console 与 workbench-core）
DSH_HOME=$HOME/.dsh dsh --profile pg-verify-s8 --port 32605 --no-open
grep -o 'token=[A-Za-z0-9_-]*' <启动日志> | head -1

# 4) 浏览器断言（脚本在 worktree 的 zRefs/verify/，gitignored）
node zRefs/verify/verify-history.mjs 'http://127.0.0.1:32605/?token=<token>' <out-dir> a
node zRefs/verify/seed.mjs seed      # 停宿主后种 data-write + perf 两条，再起宿主
node zRefs/verify/verify-history.mjs 'http://127.0.0.1:32605/?token=<token>' <out-dir> b
node zRefs/verify/seed.mjs clean     # 停宿主后清除种子
```

临时 profile 目录 `~/.dsh/profiles/pg-verify-s8` 保留未删；验证结束已停止宿主进程，端口 32605 已释放。

## 收尾审查后复跑

收尾双审查（代码审查 + 需求对账）各提出一条实质缺陷，修复后全量复跑：

- 面板在绑定被清除后仍显示上一个条目的记录（代码审查）：页状态现在带 entryId，只有与当前条目一致的页才渲染，绑定清空即清列表。
- 批次首句失败时 statementCount 缺失、面板显示 1（需求对账）：执行器在 Parse 42601 确立「多语句」事实后一律带计数（含 0），面板如实显示「0 条语句」。
- 条目删除与结算写入竞争留下的孤儿记录（代码审查）：写入在条目队列内先确认条目仍存在，域打开清扫仍是兜底。

复跑结果：包内 504 用例全绿、沙箱 37 例全绿、`build --check` 一致；两组浏览器断言在修复后的构建上重跑，仍是 30 条 ALL PASS，截图与本目录同名文件为复跑版本。

## 覆盖缺口

- 「explain 响应带 historyId 后按该 id 定位高亮」的端到端触发归 S12（`POST explain` 尚不存在）：本片交付并单测了定位机制（`History` 的 `focus` prop 逐页走到目标、高亮、滚动，REPL 透传），B 轮只证明 perf 条目按规则渲染。
- 字节预算的 1 MiB 边界在沙箱里用 33 KiB × 34 条覆盖；500 条条数边界在单测里覆盖（沙箱跑 500 次真实执行不划算）。
