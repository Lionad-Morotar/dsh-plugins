# dsh-pg-console S9 证据：数据网格只读面

日期：2026-11-27
切片：S9（锚点 `/Users/lionad/.flow-workflow/devmap/run/261127/gel-ui-pg-port/slices/slice-s9.md`）
状态：浏览器断言 25 条全部通过（`RESULT ALL PASS`，见 `verify-run.log`）；包内 401 用例、沙箱 23 用例（含 6 条会话默认一致性）通过。收尾审查的 13 条发现与修复处置记录在 run 产物（`docs/qa/261127-pg-console-data-grid-run-review.md`，按仓库口径不入库）。

## 环境

- worktree：`/Users/lionad/Github/Lionad-Morotar/dsh-plugins/.claude/worktrees/261127-pg-console-data-grid`，分支 `worktree-261127-pg-console-data-grid`，基 ref `d2cbf7ba`
- 宿主：`dsh --profile pg-verify-s9 --port 5434`（临时 profile；链接本 worktree 的 `dsh-pg-console` 与 `dsh-workbench-core`；最终构建验收后停止，profile 目录保留在 `~/.dsh/profiles/pg-verify-s9`）
- 浏览器：headless Chromium 1255（playwright-core + ms-playwright `chromium-1255`），1440×900
- 会话：共享存储里的 `Follow Commits`（86links-2027 工作区，绑定到 ai86 只读条目 `8bca9c9b…`）
- 数据库：ai86 本地 docker `agent-platform-postgres-1`（宿主 15432），凭据经 `.env.local` 的 `DATABASE_URL` 引用；本片全部 SELECT，**未对业务表做任何写**
- 沙箱：一次性 `pgvector/pgvector:pg16` 容器（标签 `dsh-pg-console.sandbox`），由 `scripts/sandbox.mjs` 起停；种子新增 `drizzle.seed_items` 与 `sandbox_limited` 角色

## 浏览器断言（`zRefs/verify/verify-s9.cjs`，25 条）

| # | 断言 | 结果 |
| --- | --- | --- |
| 1 | 会话顶栏出现「PG 控制台」标签 | PASS |
| 2 | 控制台进入 ready 态（`data` 子页可达） | PASS |
| 3 | 数据分块加载出表清单（89 个表/视图，`scope=all` 默认口径） | PASS |
| 4 | 当前会话绑定到 ai86 只读条目（`8bca9c9b…`） | PASS |
| 5 | `agents` 渲染 26 列 | PASS |
| 6 | `agents` 首页有 200 行 | PASS |
| 7 | 宽表在自己的滚动容器里横向滚动（scrollWidth 4113 > clientWidth 864） | PASS |
| 8 | 表头与首列 `position: sticky` | PASS |
| 9 | `eval_scores` 空表仍渲染 10 列，并显示「这张表没有行」 | PASS |
| 10 | `kb_chunks.embedding` 摘要徽章为 `1024 dims` | PASS |
| 11 | 向量抽屉列出 `data-pgc-vector-dims=1024` 与 1024 个数值 | PASS |
| 12 | `workspace_yjs_updates.update` 显示 `\x` 前缀 + 字节数徽章 | PASS |
| 13 | bytea 抽屉是十六进制 dump，带真实字节数 | PASS |
| 14 | `embed_hosts.origins` 渲染数组摘要 | PASS |
| 15 | text[] 抽屉的 PG 字面量与元素逐字一致（`{http://127.0.0.1:3000}`） | PASS |
| 16 | `chat_messages.role` 渲染枚举标签（`user`） | PASS |
| 17 | `chat_messages.payload` 的 jsonb 对象格存在 | PASS |
| 18 | 点开 jsonb 格得到可折叠树（11 个节点） | PASS |
| 19 | 展开子节点后节点数增加（11 → 18） | PASS |
| 20 | 首页存在被截断的 payload 格（83.4 KB，`$trunc` 信封） | PASS |
| 21 | 截断格抽屉显示「已截断，共 85418 字节」并提供「加载完整值」 | PASS |
| 22 | 取回全值后渲染出树（7 键，role/usage/content 等） | PASS |
| 23 | `app_config.value` 的 jsonb 字符串标量走文本面，不是树（typeof 分流） | PASS |
| 24 | 大表首页之后出现「加载更多」 | PASS |
| 25 | 续取一页后行数增加（200 → 307） | PASS |

## 截图

| 文件 | 内容 |
| --- | --- |
| `01-agents-wide-grid.png` | `public.agents`：26 列、sticky 表头/首列、横向滚动、右侧「200 行 26 列」读数 |
| `02-eval-scores-empty.png` | `public.eval_scores` 0 行仍显示 10 列（含 uuid/text/boolean/timestamptz/real 标签） |
| `03-vector-1024.png` | `kb_chunks.embedding`：`vector(1024)` 列标签、摘要、抽屉里的 1024 个数值 |
| `04-bytea-hex.png` | `workspace_yjs_updates.update`：`\x0000` 前缀、`2 B` 徽章、十六进制 dump |
| `05-text-array-literal.png` | `embed_hosts.origins`：数组摘要、抽屉元素与 PG 字面量 `{http://127.0.0.1:3000}` |
| `06-jsonb-tree.png` | `chat_messages.payload` 可折叠树；`usage` 展开后 18 个节点 |
| `07-jsonb-truncated-full.png` | 截断 payload（83.4 KB）取回全值后的树（7 键、content 折叠） |
| `08-jsonb-string-face.png` | `app_config.value` 的 jsonb 字符串标量以文本面呈现 |
| `09-pagination.png` | `agents` 续取一页后 200 → 307 行 |

## 同批的自动化验证

- 包内门：`pnpm --filter dsh-pg-console run build` / `test`（`build --check` + 401 用例）/ `typecheck` 全绿。
- 新增单测：
  - `data-model.test.ts`（18 例）：类型键控分类（bytea/vector/text[]/jsonb 三 typeof/timestamptz/enum）、摘要与徽章、PG 字面量转义、时间本地化、目录列元数据解析。
  - `data-render.test.tsx`（16 例）：26 列宽表、JOIN 同名列不丢列、空表 10 列、jsonb 树节点数增减、jsonb 字符串走文本面、截断格取全值、text[] 字面量、vector 1024 维、bytea hex、enum 标签、分页；另有换表丢弃在途续取页、续取页截断格不提供取全值、数组 100 项分页与超大数组省略字面量四条回归。
  - `execute-defaults.test.ts`（12 例）：data-read 应用并按会话配置 > 条目 searchPath 的优先级取默认；游标期间保持、release 后复位；钉住会话只应用一次、关闭时复位；`defaults-apply-failed` 带 `context.guc` 与 SQLSTATE 且 fail-closed；配置的 `statement_timeout`/`lock_timeout` 不被网关默认覆盖、请求选项仍可覆盖；恢复失败与钉住应用失败都销毁连接。
  - `execute-retention.test.ts`（3 例）：跨记录总量预算最旧先逐、被逐执行的行仍可读、单执行上限仍生效。
  - `pool-types.test.ts`（4 例）：按条目学习 `pg_type` 用户类型名、条目间不串、条目改库后重学、目录读失败保留内建表。
  - `execute-cursor.test.ts` 追加 data-read 分页用例；`registry-store.test.ts` 追加 session_config 双 tier 往返。
- 沙箱档（真实 PostgreSQL 16）：`test:sandbox` 23 用例通过。新增 `session-defaults-sandbox.test.ts` 6 例：
  - data-read 与钉住会话读到同一个 `current_user=sandbox_limited` 与同一 `current_schemas`，未限定表名 `seed_items` 经 `public, drizzle` 解析；
  - 钉住会话关闭后连接复位回 `sandbox`，且后续 pin 复用同一 backend pid；
  - data-read 归还连接后同一 backend pid 回到服务器默认身份；
  - 游标未读完时默认保持，release 后复位；
  - `work_mem` 被拒时 `defaults-apply-failed`，池仍可用；
  - `session_config` 配的 `statement_timeout=7s` / `lock_timeout=3s` 在 data-read 的 `current_setting` 里原样生效，不被网关 30s/5s 覆盖。

## 关键读数

- 宽表：`agents` 26 列，首页 200 行，grid 内容宽 4113 px、可视宽 864 px；`th` 与首列 `td` 的 computed `position` 均为 `sticky`。
- 空态：`eval_scores` 10 列（id/run_case_id/online_sample_id/check_id/source/verdict/required_at_score/rationale/created_at/score），0 行。
- 查看器：`vector(1024)` 抽屉 1024 个数值；`text[]` 字面量 `{http://127.0.0.1:3000}` 与元素列表逐字一致；bytea `\x0000` + `2 B`；jsonb 树 11 → 18 节点。
- 截断：首页最大截断 payload 为 85,418 字节（83.4 KB），抽屉显示真实字节数并可取回全值。
- 分页：`agents` 200 → 307 行（第二页 107 行）。

## 复现

```sh
# 0) 包内门
env -u NODE_OPTIONS pnpm --filter dsh-pg-console run build
env -u NODE_OPTIONS pnpm --filter dsh-pg-console run test
env -u NODE_OPTIONS pnpm --filter dsh-pg-console run typecheck
env -u NODE_OPTIONS pnpm --filter dsh-pg-console run test:sandbox

# 1) 临时 profile（不触碰 daily profile）
dsh --profile pg-verify-s9 --from-default-profile web --help
mkdir -p ~/.dsh/profiles/pg-verify-s9/node_modules
ln -sfn <worktree>/packages/dsh-pg-console ~/.dsh/profiles/pg-verify-s9/node_modules/dsh-pg-console
ln -sfn <worktree>/packages/dsh-workbench-core ~/.dsh/profiles/pg-verify-s9/node_modules/dsh-workbench-core
# profile package.json：dependencies 两条 link:<绝对路径>；dsh.profile.bundles 加两个包名
DSH_HOME=$HOME/.dsh dsh --profile pg-verify-s9 --port 5434 --no-open   # run_in_background
grep -o 'token=[A-Za-z0-9_-]*' <启动日志> | head -1

# 2) 浏览器断言（脚本在 worktree 的 zRefs/verify/verify-s9.cjs，gitignored）
node zRefs/verify/verify-s9.cjs '<带 token 的 URL>'
```

## 证据分级

- 断言 1–25：真浏览器、真宿主、真 ai86 数据库，用户可见 DOM 与几何（列数、scrollWidth/clientWidth、computed position、徽章文案、树节点数、行数）。**强证据**。
- 截图：同一次运行的旁证，逐张人工核对过（截图与断言读数一致）。
- 沙箱 5 例会话默认：真 PostgreSQL 的 `SET ROLE` / `search_path` / 池复用行为。**强证据**。
- 401 条单测：协议、序列化、retention、网格渲染与查看器分类。**强证据**。

## 已知边界与披露

- 浏览器里被截断的 jsonb 格是 `chat_messages` 首页中最大的 83.4 KB payload，不是语料极值 2.4 MB 那一行（2.4 MB 行不在前 200 行内，网格没有排序入口，不通过 API 绕过 UI 去取）。2.4 MB 的 `$trunc` 与 `POST cell` 全值路径由 S5 的 REPL 验收（2,434,398 字节）与本次单测的 2,434,429 字节用例覆盖；网格用的是同一条信封/取全值路径。
- 网格每页 200 行；未做虚拟滚动与列排序，宽表靠横向滚动 + sticky 首列。排序、就地编辑与写路径分别归后续切片（S10 写路径；排序未在蓝图内）。
- 全值只为首页的行保留：续取页的截断格不显示「加载完整值」，抽屉写明原因；读者要展开该行时重新读取后到首页打开。表清单默认 `scope=all`，可切回 public。
- 会话默认的浏览器验收走沙箱测试而不是页面：面板保存 `session_config` 的 UI 属于 S6；本片只保证 data-read 连接应用与复位同一套默认。
- 验收在宿主共享存储里复用了既有 ai86 只读条目与 `Follow Commits` 会话；没有创建或修改注册表条目，没有发送任何模型消息。
- 临时 profile `pg-verify-s9` 目录保留在 `~/.dsh/profiles/pg-verify-s9`，宿主进程已停止，端口 5434 已释放。
- 启动包预算从 84 KiB 抬到 100 KiB（新增数据面板样式随启动包内联，最终构建 99,208 B）；REPL 分块 48 → 56 KiB（共享 copy 字典变大，52,519 B）；数据分块 23,696 B（上限 32 KiB）。S13 重钉。

## 合流后补记（S9 并入交付分支，会话默认收敛）

S6 与 S9 各实现了一套会话默认，合流时收敛为一套：白名单与解析在 `shared.ts` / `guc.ts`，
`session-service` 是唯一属主（钉住会话在 `openFor` 里应用，无状态读经 `resolve` + `apply`
两个入口拿同一张 map 和同一个应用器）；S9 的 `src/host/session-defaults.ts` 已删除，
不保留第二份白名单、第二个应用器或第二份配置记录解析。

三处取舍（相对 S9 分支的实现）：

- 归还连接前不再单独复位：池在每次取用时先 `RESET ROLE` / `RESET ALL` 再装基线预算，
  这是唯一的复位点；S9 的 `AppliedSessionDefaults.reset()` 与「复位失败即丢弃」随之删除。
- 预算按「请求没点名就不发 SET」处理，连接上的值（基线或保存的默认）自己生效；
  S9 的「请求 > 配置 > 网关上限」三级取值不再需要，避免同一语义两套实现。
- 钉住会话失败仍是会话服务的 degraded 标记与 `sql-session-degraded`；无状态读失败是
  `defaults-apply-failed` 并丢弃该连接。

合流后的读数（本 worktree 实测）：

- `node scripts/build.mjs --check`：5 产物一致；`client.js` 105,948 B（上限 108 KiB）、
  `client.repl.js` 64,532 B（64 KiB）、`client.editor.js` 432,311 B（480 KiB）、
  `client.data.js` 23,710 B（32 KiB）、`index.js` 167,152 B。
- `pnpm --filter dsh-pg-console exec tsc --noEmit`：绿。
- `pnpm exec vitest run`：45 文件 / 489 用例绿（S6 侧 437 + S9 新增，去重后并集）。
- `node scripts/sandbox.mjs s9`：4 文件 / 35 用例绿（真 PostgreSQL 16；S6 的 29 与 S9 的 23 并集）。
- 真浏览器 9/9 断言 PASS（脚本 `zRefs/verify/verify-merge-s9.cjs`，gitignored）：五个视图 tab
  同屏可达、数据网格 89 张表 + 选中表列渲染、REPL 会话条八行 GUC 与「打开会话」动作。
  截图 `10-merged-data-grid.png`、`11-merged-repl-session-bar.png`。
- 临时 profile `pg-verify-merge-s9`（端口 39629，已停止并释放）；`pg-verify-s9` 目录保持原样。
- 备注：宿主左侧栏宽度手柄（`data-width-handle="left"`，10px）压在 REPL tab 中点上，
  真实指针点 tab 左侧可正常切换；本包 DOM 无此手柄，属宿主布局面，记观察不改。
