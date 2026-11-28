# dsh-pg-console S10 证据：数据编辑写路径

日期：2026-11-27
切片：S10（锚点 `/Users/lionad/.flow-workflow/devmap/run/261127/gel-ui-pg-port/slices/slice-s10.md`）
状态：浏览器断言 32 条全部通过（`RESULT ALL PASS`）；包内 617 用例、沙箱 55 用例（含 11 条写路径集成，连续三次全绿）通过；`build --check`、`tsc` 绿。

## 环境

- worktree：`/Users/lionad/Github/Lionad-Morotar/dsh-plugins/.claude/worktrees/261127-pg-console-write-path`，分支 `worktree-261127-pg-console-write-path`，基 ref `c87a292e8c26894e6ac9faa242839cb53f287d60`（交付分支 HEAD 实测）
- 宿主：`dsh --profile pg-verify-s10 --port 3260`（临时 profile；链接本 worktree 的 `dsh-pg-console` 与 `dsh-workbench-core`；验收后停止，profile 目录保留在 `~/.dsh/profiles/pg-verify-s10`）
- 浏览器：headless Chromium 1255（playwright-core + ms-playwright `chromium-1255`），1440×900
- 会话：共享存储里的 `Follow Commits`（86links-2027 工作区）
- 沙箱：一次性 `pgvector/pgvector:pg16` 容器（标签 `dsh-pg-console.sandbox=s10-browser`，随机宿主端口 59905，验收后 `docker rm -f`）；种子 `browser_todos` 三行 + `browser_nokey` 无键表
- 注册表：沙箱实例与两个条目（`sandbox-write` 可写、`sandbox-ro` 只读）由概览表单通过 UI 注册，验收后经插件路由删除；共享注册表只剩既有 `ai86 本地只读` 与 `sandbox-s3`

## 浏览器断言（`zRefs/verify/verify-s10.cjs`，32 条）

| # | 断言 | 结果 |
| --- | --- | --- |
| 1 | 会话顶栏出现「PG 控制台」标签 | PASS |
| 2 | 控制台进入 ready 态 | PASS |
| 3 | 概览表单注册沙箱实例 | PASS |
| 4 | 注册可写条目 `sandbox-write` | PASS |
| 5 | 注册只读条目 `sandbox-ro` | PASS |
| 6 | `browser_todos` 渲染 5 列 3 行 | PASS |
| 7 | 可写条目出现编辑入口 | PASS |
| 8 | 进入编辑态出现暂存条 | PASS |
| 9 | 单元格修改在网格里显示为新值 | PASS |
| 10 | 暂存计数 1 | PASS |
| 11 | 新增行出现在草稿列表 | PASS |
| 12 | 删除行被标记 | PASS |
| 13 | 审阅逐条列出 3 个意图 | PASS |
| 14 | 审阅顺序为 insert/update/delete | PASS |
| 15 | 预览语句只含 `$n` 占位、不含值 | PASS |
| 16 | 无问题时提交按钮可用 | PASS |
| 17 | 提交后报「已提交 3 条语句」 | PASS |
| 18 | 提交后暂存清零 | PASS |
| 19 | 网格重载出现新行 | PASS |
| 20 | 数据库落库结果 = alpha-renamed/beta/browser-new（gamma 已删、browser-new qty=7） | PASS |
| 21 | 重载后能定位被改名的行 | PASS |
| 22 | 外部改动后提交旧值答 write-conflict | PASS |
| 23 | 审阅里标出失败意图 | PASS |
| 24 | 冲突后暂存保留 | PASS |
| 25 | 冲突后重载显示对方的新值 | PASS |
| 26 | 重载丢弃过期暂存 | PASS |
| 27 | 缺必填字段在审阅里点名 title | PASS |
| 28 | 有问题时提交按钮禁用 | PASS |
| 29 | 跨暂存行 FK 在审阅里被拒绝并给出原因 | PASS |
| 30 | 跨暂存行 FK 时提交禁用，且该条预览不生成 SQL | PASS |
| 31 | 无行标识表写明原因且无编辑入口 | PASS |
| 32 | 只读条目写明原因且无编辑入口 | PASS |

## 截图

| 文件 | 内容 |
| --- | --- |
| `01-cell-staged.png` | 单元格改为 `alpha-renamed`，格子带「已改」徽章，暂存计数 1 |
| `02-three-staged.png` | 三条暂存：改单元格、`draft-1 title=browser-new,qty=7`、gamma 行撤销删除态；「暂存 3 项」 |
| `03-review.png` | 审阅面板：INSERT/UPDATE/DELETE 三条语句预览，`$1::text` 等占位与 `IS NOT DISTINCT FROM` 守卫 |
| `04-submitted.png` | 提交成功横幅「已提交 3 条语句，影响 3 行」，暂存清零，网格重载 |
| `05-conflict.png` | 外部改动后提交：`write-conflict` 错误条、失败语句下标、暂存保留 |
| `06-missing-field.png` | 新增行缺 title：审阅标出「缺必填字段：title」，提交禁用 |
| `07-no-row-identity.png` | `browser_nokey`：写明没有主键或合格唯一键，无编辑入口 |
| `08-read-only-entry.png` | `sandbox-ro` 条目：写明只读护栏，无编辑入口 |
| `09-cross-staged-fk.png` | `browser_tree`：第二条新增行引用第一条的 id，审阅拒绝、该条无 SQL 预览、提交禁用 |

## 同批的自动化验证

- 包内门：`pnpm --filter dsh-pg-console run build`（`--check` 6 产物）/ `test`（58 文件 613 用例）/ `typecheck` 全绿。
- 新增单测：
  - `write-plan.test.ts`（21 例）：复合主键与唯一键回退、无键/relkind 拒绝、identity-ALWAYS 与生成列、缺必填、键集与守卫覆盖、重复行、跨暂存 FK、值编码六族、闭联合解析、`isHistoryLoadable`。
  - `write-service.test.ts`（11 例）：一个 BEGIN/COMMIT、网关自有游标先收口、读者事务拒绝、失败回滚与 failedIndex/statementCount 历史口径、write-conflict、连接中断 `repository:"unknown"`、25006、校验先行不 BEGIN、取消台账 57014、write-forbidden。
  - `routes-write.test.ts`（8 例）：POST write 形状与域错误 200、畸形体 400、重复执行 id 400、GET write-catalog 参数与域错误。
  - `data-edit.test.ts`（15 例）：草稿/单元格/删除转意图、缺必填与格式错误、跨暂存 FK、顺序、删除抑制编辑、预览不含值、编辑列过滤。
  - `data-write-render.test.tsx`（11 例）：只读条目/无行标识/视图三种无编辑入口、暂存显示、生成列无编辑器、缺必填禁用提交、跨暂存 FK 禁用提交且无 SQL 预览、提交结果与冲突保留暂存。
- 沙箱档（真实 PostgreSQL 16）：6 文件 55 用例通过，连续三次运行全绿。新增 `write-sandbox.test.ts` 11 例：
  - 一次事务提交 INSERT/UPDATE/DELETE，默认列由服务端填、RETURNING 取回主键，写历史 `source=data-write, parameterized=true, statementCount=3`；
  - 复合主键更新与唯一键回退更新（jsonb/text[] 值往返）；
  - 无键/偏唯一/可空唯一三种表答 `write-forbidden{reason:"no-row-identity"}`；
  - 原值守卫冲突：外部改行后旧 original 提交答 `write-conflict`，行值保持外部值；
  - 失败批 23503：failedIndex=1、results 只含前一条、整批零落地、历史 statementCount=1；
  - identity-ALWAYS 与 STORED 生成列拒写；跨暂存 FK 与缺必填在 BEGIN 前拒绝；
  - 受限角色 INSERT 答 42501；只读条目写答 25006；
  - 只读 SQL 会话面六形 + `RESET ALL` 各接一条写入：全部 `read-only-guard`，目标行零落地，服务器默认 `default_transaction_read_only` 仍为 off。

## 关键读数与已知边界

- 提交批：`browser_todos` 由 alpha/beta/gamma 变为 alpha-renamed/beta/browser-new（1+2+7 行读数与截图一致）。
- 预算（临时值，S13 重钉）：启动包 126,004B（128KiB 上限）、`client.repl.js` 75,491B（80KiB）、`client.editor.js` 443,270B（512KiB）、`client.data.js` 39,864B（48KiB）。
- 已知边界：1440×900 下审阅面板底部会被宿主输入框浮层遮住，需要滚动才能看到提交按钮（点击与断言不受影响）；已作为后续候选登记。
- 沙箱跑动中暴露并修复的既有缺陷：perf 宽表按 `calls`/`rows` 排序时，`ORDER BY` 命中了 select 里的 `::text` 别名，得到字典序（「14」排在「2」前）。本片把排序改为表限定列后，该用例连续三次随全量沙箱绿；修复提交 `4285b37e`。
