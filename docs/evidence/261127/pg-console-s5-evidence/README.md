# dsh-pg-console S5 证据：多语句 / 游标 / 取消 / 大 cell

日期：2026-11-27
切片：S5（锚点 `/Users/lionad/.flow-workflow/devmap/run/261127/gel-ui-pg-port/slices/slice-s5.md`）
状态：浏览器断言全部通过（`RESULT ALL PASS`，17 条）；ai86 真实语料与沙箱测试同批通过。收尾审查修复后在最终构建 `b043adf8` 上复跑同一脚本，17 条仍全部通过，截图已按该构建刷新。

## 环境

- worktree：`/Users/lionad/Github/Lionad-Morotar/dsh-plugins/.claude/worktrees/261127-pg-console-cursor`，分支 `worktree-261127-pg-console-cursor`，基 ref `6ba629f1`
- 宿主：`dsh --profile pg-verify-s5 --port 32606`（临时 profile，独占端口由 `@lionad/port-key dsh-pg-console-s5-ui -d 5` 发号；验收后停止，profile 目录保留在 `~/.dsh/profiles/pg-verify-s5`）
- 浏览器：headless Chromium（playwright-core + ms-playwright `chromium-1255`，`Google Chrome for Testing`）
- 数据库两条：
  - ai86 本地库（容器 `agent-platform-postgres-1`，宿主端口 15432）只读条目，凭据经 env 文件引用，全部 SELECT；**本片未对业务表做任何写**
  - 一次性沙箱容器（`pgvector/pgvector:pg16`，标签 `dsh-pg-console.sandbox`，宿主端口 60657，库 `sandbox` / 用户 `sandbox`）；事务态与部分结果断言在沙箱内执行，验收后 `docker rm -f`，不触碰 ai86 写路径

## 断言清单（`zRefs/verify/verify-s5.mjs` 逐条打印 PASS/FAIL）

| # | 断言 | 结果 |
| --- | --- | --- |
| 1 | 注册表列出三条可绑定条目（ai86 只读 + 历史沙箱 + 本次沙箱） | PASS |
| 2 | REPL 子页打开、懒分块 `client.repl.js` 加载出 textarea | PASS |
| 3 | `SELECT id FROM agent_tools` 首页恰好 500 行（`data-pgc-rows=500`） | PASS |
| 4 | 首页之后出现「加载更多」（游标待续取） | PASS |
| 5 | 点「加载更多」追加下一页，行数变 1000 | PASS |
| 6 | 2.4 MB jsonb cell 在 wire 上带 `$trunc` 信封 | PASS |
| 7 | 截断徽章报出全值字节数（「已截断，共 2434398 字节」） | PASS |
| 8 | 执行期间「取消」控件出现 | PASS |
| 9 | `pg_sleep(10)` 取消后落在 `canceled` 态 | PASS |
| 10 | 用户 `BEGIN` 之后会话停在 T（`data-pgc-transaction='T'`） | PASS |
| 11 | 读者事务内多语句 `SELECT 1; SELECT 2` 答 25P02（`transaction-aborted`），不回落 simple、不自动回滚 | PASS |
| 12 | 25P02 错误卡提供「回滚事务」按钮 | PASS |
| 13 | 点「回滚事务」执行 `ROLLBACK` 后回到 I | PASS |
| 14 | ROLLBACK 的 command tag 正常渲染 | PASS |
| 15 | `SELECT 1; SELECT 1/0; SELECT 3` 错误卡上方列出失败前已完成语句的结果 | PASS |
| 16 | 部分结果计数与已完成语句一致（「失败前的 1 条语句」） | PASS |
| 17 | 本轮创建的临时注册表条目 `sandbox-s5` 删除成功（条目随级联清理） | PASS |

## 同批的自动化验证

- 沙箱（真实 PostgreSQL 16）：`pnpm --filter dsh-pg-console run test:sandbox` → 17 用例通过。覆盖 5000 行游标续取、release 后 backendPid 不变、多语句隐式回滚、T/E 态 25P02 与显式 ROLLBACK、`statement_timeout` 复位、CancelRequest、200 KB cell 截断与全值取回、`SET LOCAL` 还原。
- ai86 真实语料（`env S5_AI86=1 pnpm exec vitest run --config zRefs/verify/vitest.ai86.config.ts`）→ 3 用例通过：
  - `agent_tools` 全量 36,432 行经服务端游标 73 页取完（首页 500 行，不把整表拿进内存）；
  - 最大 jsonb cell 2,434,398 字节被截断并可从 `POST cell` 取回全值；
  - 多语句中途报错的 simple 路径返回失败前的部分结果。

## 截图

| 文件 | 内容 |
| --- | --- |
| `10-cursor-first.png` | ai86 `SELECT id FROM agent_tools` 首页 500 行，底部「加载更多」 |
| `11-cursor-more.png` | 续取一页后 1000 行，按钮仍在（游标未尽） |
| `12-big-cell.png` | `chat_messages.payload` 最长 cell：徽章「已截断，共 2434398 字节」+ 前缀预览 |
| `13-canceled.png` | `pg_sleep(10)` 取消后的 `canceled` 态与 SQLSTATE 57014 |
| `14-begin.png` | 沙箱库 `BEGIN` 后事务徽章为 T |
| `15-aborted.png` | 读者事务内多语句 → 25P02「事务已中止」+「回滚事务」按钮 |
| `16-rollback.png` | 回滚后事务徽章回到 I，结果区有 ROLLBACK |
| `17-partial.png` | `SELECT 1; SELECT 1/0; SELECT 3` 的错误卡与「失败前的 1 条语句」结果 |

## 复现

```sh
# 0) 沙箱库（事务态与部分结果需要可写库；容器一次性，用后删除）
docker run -d --name dsh-pg-sandbox-s5ui --label dsh-pg-console.sandbox \
  -e POSTGRES_USER=sandbox -e POSTGRES_PASSWORD=s5verify -e POSTGRES_DB=sandbox \
  -p 60657:5432 pgvector/pgvector:pg16

# 1) 临时 profile（独占端口与 profile 名）
npx -y @lionad/port-key dsh-pg-console-s5-ui -d 5
mkdir -p ~/.dsh/profiles/pg-verify-s5/node_modules
ln -sfn <worktree>/packages/dsh-pg-console ~/.dsh/profiles/pg-verify-s5/node_modules/dsh-pg-console
ln -sfn <worktree>/packages/dsh-workbench-core ~/.dsh/profiles/pg-verify-s5/node_modules/dsh-workbench-core
# package.json: dependencies 两条 link: 绝对路径；dsh.profile.bundles 最小集
DSH_HOME=$HOME/.dsh dsh --profile pg-verify-s5 --port 32606 --no-open   # 后台起
grep -o 'token=[A-Za-z0-9_-]*' <启动日志> | head -1

# 2) 浏览器断言（脚本在 worktree 的 zRefs/verify/verify-s5.mjs，gitignored）
node zRefs/verify/verify-s5.mjs 'http://127.0.0.1:32606/?token=<token>' 60657
```

## 证据分级

- 断言 1–17：真浏览器、真宿主、真数据库，用户可见 DOM 事实（行数、徽章文案、事务徽章、按钮、部分结果计数）。**强证据**。
- 截图：同一次运行的旁证，逐张人工核对过（徽章在可视区内、行数读数与断言一致）。
- 沙箱 17 用例：真 PostgreSQL 协议行为（游标、CancelRequest、隐式回滚、SET LOCAL 复位），**强证据**。
- ai86 3 用例：用户真实数据规模（36,432 行、2.43 MB cell），**强证据**。

## 已知边界与披露

- 徽章里的 2,434,398 与服务器 `octet_length(payload::text)` 的 2,434,429 相差 31 字节：前者是网关保留的紧凑 JSON 重新序列化后的字节数，后者是服务器文本表示的字节数。两者都是真实测量，口径不同，界面按保留值的实际字节报数。
- simple 路径没有服务端行上限，多语句的大结果会整段进宿主内存后再按 `rowLimit` 截断；游标分页只覆盖 extended 单语句。这是本片明确的边界，写进 README。
- 构建预算：`client.js` 80,553 B（上限 80 KiB）、`client.repl.js` 45,012 B（上限本片从 40 KiB 抬到 48 KiB）。抬预算的注释标了 S13 复核，届时压缩或再拆块。
- 验收期间发现并修掉两个真缺陷（均有回归测试）：
  1. S3+S4 合并把 REPL 标签从 `view.tsx` 的标签数组里丢了（`["overview","schema"]`），补 `test/view-tabs.test.tsx`；
  2. 用户 `BEGIN` 被套进网关自持事务、随即被网关的 `COMMIT` 收掉：改为事务控制语句打头时走无包装路径，补 `test/execute-transaction.test.ts`（先红后绿）。
- 临时注册表条目与沙箱容器均已清理；ai86 上无任何写操作。
