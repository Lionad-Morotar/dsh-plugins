# dsh-pg-console S13 证据：收尾基线

日期：2026-11-27
切片：S13（锚点 `/Users/lionad/.flow-workflow/devmap/run/261127/gel-ui-pg-port/slices/slice-s13.md`）
状态：浏览器断言 35/35 全部通过（`RESULT ALL PASS`）；门禁与 testboard 读数见下。

## 环境

- worktree：`/Users/lionad/Github/Lionad-Morotar/dsh-plugins/.claude/worktrees/261127-pg-console-finale`，分支 `worktree-261127-pg-console-finale`，基 ref `6b5ccc8263cb06b5ac210e944a2a37267c61bfd2`
- 宿主：`dsh --profile pg-verify-s13 --port 3260`（临时 profile，链接本 worktree 的 `dsh-pg-console`、`dsh-workbench-core`、`dsh-better-keybindings`、`dsh-testboard`；验收后停止，profile 目录保留在 `~/.dsh/profiles/pg-verify-s13`）
- 浏览器：headless Chromium 1255（playwright-core），1440×900；窄屏扫掠与前后对照用 720×900 与 560×900 两个视口
- 读语料：共享注册表里的 ai86 只读实例（`DATABASE_URL` 从 `/Users/lionad/Github/86Links/ai.86links.com/.env.local` 取，口令只在宿主进程内）
- 写语料：一次性 `pgvector/pgvector:pg16` 容器（`dsh-pg-sandbox-s13-browser`，标签 `dsh-pg-console.sandbox=browser-s13`，宿主端口 59458），种子 `zRefs/verify/browser-seed.sql`；验收后 `docker rm -f`
- 共享注册表里保留了前序切片留下的 `sandbox-s3` 实例（容器已不在）。本轮沙箱条目的 label 因此改成唯一的 `sandbox-write`，避免按 label 选到那条死连接

## 浏览器扫掠（`zRefs/verify/verify-s13.cjs`，35 条）

| # | 断言 | 结果 |
| --- | --- | --- |
| 1 | tab bar carries the six panels | PASS（overview,schema,data,repl,editor,perf） |
| 2 | registry: create an env-credential instance through the form | PASS（127.0.0.1:15432 · appuser · ssl prefer · env DATABASE_URL (/Users/lionad/Github/86Links/ai.86links.com/.env.local)） |
| 3 | registry: add a read-only entry and probe the real server | PASS（Connected: PostgreSQL 16.14 (Debian 16.14-1.pgdg12+1) / 9 non-template databases (maintenance: postgres)） |
| 4 | registry: workspace default binding, session override and clear | PASS（Bound entry: bf8d7061-9eb0-4492-8d03-7bef8615100c (workspace default) -> Bound entry: bf8d7061-9eb0-4492-8d03-7bef8615100c (session override)） |
| 5 | registry: env candidates list host/port/db and never the password | PASS（host/port/db listed, password absent） |
| 6 | registry: a wrong password surfaces the 28P01 credential error | PASS（Credential rejected (28P01): password authentication failed for user "appuser"） |
| 7 | registry: env-file-not-found and env-parse-failed become their own states | PASS（env file unavailable: /tmp/s13-does-not-exist.env does not exist / env file could not be parsed: /tmp/s13-bad.env has no PostgreSQL URL under DATABASE_URL） |
| 8 | registry: delete an instance cascades its entries with a real count | PASS（Delete instance "s13-crud"? Its 1 entries will be deleted too, along with their history and session defaults. Delete Cancel / Deleted: 0 history records, 0 session defaults; released 0 executions and 0 SQL sessions.） |
| 9 | registry: create the writable sandbox entry | PASS（sandbox instance + writable entry, session override set） |
| 10 | schema: ai86 public scope lists 86 tables and the nine groups | PASS（tables,views,matviews,sequences,functions,triggers,enums,types,extensions） |
| 11 | schema: scope=all lists 87 tables | PASS（87 tables with drizzle） |
| 12 | schema: DDL preview covers the eight kinds ai86 really has | PASS（table,view,function,index,constraint,sequence,enum,type） |
| 13 | schema: sandbox supplies matview, procedure and trigger DDL | PASS（matview,procedure,trigger） |
| 14 | data: agents shows 26 columns in a horizontally scrollable grid | PASS（26 columns, scrollWidth 4113 > 864） |
| 15 | data: chat_messages jsonb drawer folds and unfolds its tree | PASS（3 -> 4 toggles） |
| 16 | data: text[] / enum / bytea / vector viewers render their own faces | PASS（{"embed_hosts":"array","workspace_yjs_updates":"hex","kb_chunks":"vector","chat_messages.role":"enum"}） |
| 17 | data: an empty table still draws its column header | PASS（10 columns with zero rows） |
| 18 | repl: precision, time zone and a JOIN keep each column | PASS（13 ms Transaction: IDLE SELECT 1 rows · 5 columns ▾ [ ▾ #1: { big: 9007199254740993n , num: 1.50 , ts: 2026-11-27 15:27:01.813 , a: 1 , b: 2 } ]） |
| 19 | repl: a syntax error marks the position and names the state | PASS（state syntax） |
| 20 | repl: a mid-batch failure draws the results before it | PASS（partial results + error card） |
| 21 | repl: sandbox 25P02 keeps the transaction and offers ROLLBACK | PASS（25P02 + rollback back to idle） |
| 22 | repl: cancel turns a running pg_sleep into the canceled state | PASS（canceled） |
| 23 | session bar: save a default, see it applied, clear resets it | PASS（Applied to 1 sessions; 0 not applied.） |
| 24 | session defaults: search_path list reaches read and write alike | PASS（search_path applied; read path entry 77ee5f73-3ba3-4365-9170-09a9f769711c） |
| 25 | editor: completion offers a real table and its columns | PASS（agent_tools in the completion list） |
| 26 | perf: treemap draws one node per plan node and scales by time | PASS（2 nodes, areas 1,0.75） |
| 27 | write: staging a new row with a missing required field blocks review | PASS（review names the missing field and submit is disabled） |
| 28 | write: a staged row referencing another staged row is rejected at review | PASS（review flags the cross-staged reference） |
| 29 | write: a valid staged edit commits in one transaction and lands in history | PASS（committed in one transaction） |
| 30 | history: a REPL read row loads text, the write audit row does not | PASS（REPL row loads into the composer; write row has no load affordance） |
| 31 | narrow: the tab strip scrolls, the data panel stacks, the page does not widen | PASS（{"pageScroll":720,"pageClient":720,"stripScroll":657,"stripClient":657,"stripOverflow":"auto","dataDirection":"column"}） |
| 32 | keyboard: PageDown scrolls the console pane, not the conversation | PASS（grid 0 -> 250, chat unchanged） |
| 33 | keyboard: the workbench digit chord reaches the console tab | PASS（last-tab digit lands on PG Console） |
| 34 | keyboard sweep: console declares no page-key ownership | PASS（zero data-page-keys inside the console） |
| 35 | cleanup: delete the temporary instances through the registry | PASS（temporary instances removed） |

## testboard 包组发现（`zRefs/verify/tb-live.cjs`）

主扫掠所在的会话工作区是主仓 checkout（分支 `main`），它按定义不含新包，testboard 在那里无论怎么跑都不会列出 `dsh-pg-console`。这一条改在隔离宿主里验：

- 宿主：`DSH_HOME=zRefs/verify/dsh-home-tb`、`--profile pg-verify-s13 --port 5255`（home 与 profile 都是临时目录，不共享日常存储）
- 会话：一个工作区指向本 worktree 的会话，首条用户消息让会话离开英雄页、渲染出视图 tab 条（模型未配置，回答失败与本节无关）
- 报告：`pnpm --filter dsh-pg-console exec vitest run --reporter=json --outputFile=logs/testboard/pg-console.vitest.json`（testboard 的外部报告导入通道，见 `packages/dsh-testboard/src/host/report-import.ts`），板子把这 69 文件 732 用例收进历史
- 断言：Tests tab 里出现 `dsh-pg-console` 分组，文件行按包内测试文件铺开；`RESULT PASS`
- 截图：`tb-live-05-testboard.png`（Tests finished · 732 passed · 0 failed）、`tb-live-04-after-turn.png`（tab 条：Chat / Trajectory / Tests / PG Console）

## 窄屏前后对照

同一段 560×900 的视口（720 下结论相同），只换 profile 里 `dsh-pg-console` 的链接目标（`zRefs/before-pg-console` 是基 ref 的包快照）：

| 读数 | 前（基 ref） | 后（本切片） |
| --- | --- | --- |
| `document.scrollWidth / clientWidth` | 560 / 560 | 560 / 560 |
| tab 条 `scrollWidth / clientWidth` | 497 / 497 | 497 / 497 |
| 数据页 `flex-direction` | row | column |

可见的变化在数据页：基 ref 下两栏在 497px 的容器里横向溢出，右栏提示文字被裁掉；本切片在 900px 以下改成纵向堆叠，提示全文可见。tab 条这一版把按钮改成不收缩（`flex:none`）并自己承担横滚（`overflow-x:auto`），560 与 720 下六个标签仍放得下，所以看不到滚动条；扫掠用计算样式断言了这条契约（`stripOverflow: auto`），真正的滚动要更窄的容器才出现。整页宽度两版都没有被撑宽。图片：`before-narrow-560.png` / `after-narrow-560.png`。

## 键盘与响应式继承

- 控制台内 `[data-page-keys]` 数量为 0：页键不被控制台认领，PageDown 由宿主的半屏翻页接管（扫掠断言读数 `grid 0 -> 252`，对话区不动）
- `⌘0`（web 端先认 `⌥0`）仍由 workbench 数字键路由落到 PG Console tab
- tab 条在 720px 下自身横滚、页面不横滚；数据页两栏改单列（见上表）

## 门禁

- `env -u NODE_OPTIONS pnpm -r build`：32 个发行包全部通过（exit 0），`git status` 无 `lib/` 漂移
- `env -u NODE_OPTIONS pnpm -r typecheck`：38 个包 `tsc -p tsconfig.json` 全部通过
- `env -u NODE_OPTIONS pnpm -r --no-bail test`：36 个包绿、2 个包红。`dsh-fs-markdown` 是已记录的已知红：`client.editor.js` 221,969 B gzip，超 221,325 B 上限 644 B（它自己的 `build --check` 先于 vitest 退出，用例未跑）。`dsh-pg-console` 在整仓并发下有一条补全用例偶发（`editor-model.test.ts > offers a matching public table while typing after FROM`，同一份代码单文件连跑三次 20/20、单包重跑 69 文件 732 用例全绿），按环境噪声记录，不作为产品缺陷
- 真 git 套件要用 env 关掉本机全局提交钩子与签名，否则临时仓库的 `git commit` 会停在 `~/.config/git/hooks/commit-msg` 里（本次实测残留进程挂起一个半小时）：`GIT_CONFIG_COUNT=2 GIT_CONFIG_KEY_0=hooks.readcheck GIT_CONFIG_VALUE_0=false GIT_CONFIG_KEY_1=commit.gpgsign GIT_CONFIG_VALUE_1=false`，不改任何配置文件
- `env -u NODE_OPTIONS pnpm --filter dsh-pg-console run test:sandbox`：7 文件 63 用例全绿（真容器；本轮把取消用例改成等 `pg_sleep` 真正出现在 `pg_stat_activity` 再取消，轮询查询用 `pid <> pg_backend_pid()` 排除自身）
- `dsh-pg-console` 包内门：`build --check` 7 产物通过；69 文件 732 用例全绿

## 预算重钉

`scripts/build.mjs` 的七条上限与实测（构建产物提交入库）：

| 产物 | 上限 | 实测 |
| --- | --- | --- |
| `index.js`（宿主半） | 256 KiB | 246,352 B |
| `client.js`（启动包） | 144 KiB | 139,936 B |
| `client.repl.js` | 92 KiB | 89,386 B |
| `client.editor.js` | 480 KiB | 457,425 B |
| `client.perf.js` | 24 KiB | 16,632 B |
| `client.data.js` | 48 KiB | 40,571 B |
| `client.schema.js` | 80 KiB | 70,151 B |

## 合并与回滚

收编由用户事后执行，三步顺序是硬约束（同 `packages/dsh-pg-console/README.md`）：

1. 沙箱孤儿清扫（必须先做）：`docker ps -aq --filter label=dsh-pg-console.sandbox | xargs -r docker rm -f`
2. 临时 profile 实例停止：杀掉 `dsh --profile pg-verify-*` 进程；profile 目录按需保留或删除，删除时在交付说明里披露
3. 交付分支处置：主仓 `git merge --no-ff devmap/gel-ui-pg-port`；daily profile 加 `link:` 依赖与 `dsh.profile.bundles` 条目并重启宿主。放弃则删分支。merge 失败时禁止先删 worktree 或分支

回滚：`git merge --abort` 或 `git reset --hard <merge 前>`；删交付分支与临时 profile；清扫沙箱孤儿；删 `~/.dsh` 里 `dsh_pg_console` 存储域的测试条目（随实例删除级联）。

## 复跑

```bash
# 起沙箱（打印端口与口令）
node zRefs/verify/start-sandbox.mjs

# 主扫掠（参数：宿主 URL、Chromium 路径、截图目录、沙箱端口、沙箱口令、标签）
node zRefs/verify/verify-s13.cjs "<url>" "<chrome>" "<out-dir>" <port> <password> after

# testboard（隔离 home；先产报告再打开 Tests）
pnpm --filter dsh-pg-console exec vitest run --reporter=json --outputFile=logs/testboard/pg-console.vitest.json
node zRefs/verify/tb-live.cjs "<url>" "<chrome>" "<out-dir>"
```
