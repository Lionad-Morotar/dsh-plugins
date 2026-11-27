# dsh-pg-console S4 证据：执行引擎与 REPL 单语句

日期：2026-11-27
切片：S4（锚点 `/Users/lionad/.flow-workflow/devmap/run/261127/gel-ui-pg-port/slices/slice-s4.md`）
状态：全部断言通过（`ALL PASS`，25 条）

## 环境

- worktree：`/Users/lionad/Github/Lionad-Morotar/dsh-plugins/.claude/worktrees/261127-pg-console-execute`，分支 `worktree-261127-pg-console-execute`，基 ref `3b39a743`
- 宿主：`dsh --profile pg-verify-s4 --port 32605`（临时 profile，独占端口由 `@lionad/port-key dsh-pg-console-s4 -d 5` 发号）
- 浏览器：headless Chromium（playwright-core + ms-playwright `chromium-1255`，`Google Chrome for Testing`）
- 数据库：ai86 本地只读条目（env 引用 `.env.local` 的 `DATABASE_URL`），语句面全部 SELECT；写拒绝由 `CREATE TABLE` 探针断言在网关/服务器侧被拒（**未执行任何写**）

## 断言清单（脚本逐条打印 PASS/FAIL）

| # | 断言 | 结果 |
| --- | --- | --- |
| 1 | 进入会话并打开「PG 控制台」标签 | PASS |
| 2 | 网关就绪（`data-pgc-state=ready`） | PASS |
| 3 | 注册表里存在可绑定条目（ai86 只读条目） | PASS |
| 4 | 「本会话使用」把条目绑到当前会话 | PASS |
| 5 | REPL 子页打开、懒分块 `client.repl.js` 加载出 textarea | PASS |
| 6 | 单语句 SELECT 出结果面板 | PASS |
| 7 | 扁平行原语渲染（4 个 row 节点） | PASS |
| 8 | bigint 带 `n` 后缀 | PASS |
| 9 | numeric 保持标度 | PASS |
| 10 | timestamptz 显示为本地时区（不是 wire 的 UTC 拼写） | PASS |
| 11 | `9007199254740993`（2^53+1）逐位保留 | PASS |
| 12 | numeric 19 位整数 + 9 位小数逐位保留 | PASS |
| 13 | 语法错归 `syntax` 态 | PASS |
| 14 | 错误卡带 SQLSTATE 42601 | PASS |
| 15 | position 标记（`data-pgc-position` 与行内 `^`） | PASS |
| 16 | JOIN 两个同名列都画出来（`id: 7` 与 `id: 9`） | PASS |
| 17 | 左右 id 值分别可取 | PASS |
| 18 | 真实表 `agent_tools` 可查询 | PASS |
| 19 | command tag 为 SELECT | PASS |
| 20 | 多语句（`SELECT 1; SELECT 2`）出两个结果面板 | PASS |
| 21 | 多语句回退有 notice（「共 2 条语句的结果」） | PASS |
| 22 | 只读条目拒写（`CREATE TABLE` 被拒） | PASS |
| 23 | 拒绝归 `read-only-guard` 态 | PASS |
| 24 | 错误卡说明「此条目只读」 | PASS |

## 截图

| 文件 | 内容 |
| --- | --- |
| `01-overview.png` | 「总览 / REPL」两个子页；注册表里 ai86 只读条目与沙箱条目（沙箱条目来自并行切片，不参与本片断言） |
| `02-binding.png` | 「本会话使用」后绑定到当前会话 |
| `03-repl-empty.png` | REPL 空态（未执行） |
| `04-select.png` | `SELECT 1::bigint, 1.5::numeric, '2026-11-27 08:00:00+08'::timestamptz, 'x'::text` 的扁平行；`1n` / `1.5` / `2026-11-27 08:00:00`（本地时区，wire 上是 `2026-11-27T00:00:00.000Z`）/ `'x'` |
| `05-precision.png` | 2^53+1 与 19 位 numeric 逐位保留 |
| `06-syntax.png` | `SELEC 1` → 语法错误 + SQLSTATE 42601 + 「第 1 行第 1 列」`^` 标记 + 服务器原文 |
| `07-join.png` | `SELECT a.id, b.id FROM (VALUES (7)) …, (VALUES (9)) …` → 两行同名 `id`，值 7 与 9 |
| `08-real-table.png` | `SELECT id, created_at FROM agent_tools LIMIT 3` |
| `09-multi.png` | 多语句两段结果 + 「共 2 条语句的结果」 |
| `10-read-only-guard.png` | `CREATE TABLE` 被 readOnly 护栏拒绝（SQLSTATE 25006，「此条目只读」） |

## 复现

```sh
# 1) 临时 profile（独占端口与 profile 名）
npx -y @lionad/port-key dsh-pg-console-s4 -d 5
mkdir -p ~/.dsh/profiles/pg-verify-s4/node_modules
ln -sfn <worktree>/packages/dsh-pg-console ~/.dsh/profiles/pg-verify-s4/node_modules/dsh-pg-console
ln -sfn <worktree>/packages/dsh-workbench-core ~/.dsh/profiles/pg-verify-s4/node_modules/dsh-workbench-core
# package.json: dependencies 两条 link: 绝对路径；dsh.profile.bundles 最小集
DSH_HOME=$HOME/.dsh dsh --profile pg-verify-s4 --port <port> --no-open   # 后台起
grep -o 'token=[A-Za-z0-9_-]*' <启动日志> | head -1

# 2) 浏览器断言（脚本在 worktree 的 zRefs/verify/verify.mjs，gitignored）
node zRefs/verify/verify.mjs 'http://127.0.0.1:<port>/?token=<token>' zRefs/verify/shots
```

## 备注

- 验收期间发现并修掉两个真缺陷（都补了契约测试）：
  1. 网关自持事务在成功路径没有 `COMMIT`，会话留在 T 态，下一次执行被误判成「用户事务」，语法错因此返回 25P02；
  2. `pg-cursor` 与 simple 回退都没传 `rowMode: "array"`，驱动默认按列名返回对象行——JSON 同名列覆盖、序列化按列错位。
- 收尾双审查（代码全量 + 需求对账）又修掉四条并复测（截图与断言已按修复后的构建重跑）：
  1. simple 回退在 `ROLLBACK` 后丢失执行/锁超时预算（回退前改用会话级 budget，执行后按原值复位）；
  2. 池指纹补入密码，env 密码轮换后池会重建而不是继续用旧密码；
  3. 多行 SQL 的语法错光标按服务器字符偏移落位（原来非首行一律跳到末尾）；
  4. `timestamptz` 展示改本地时区（wire 仍是 ISO UTC），并断言不再以 UTC 拼写出现。
- 本片未覆盖（后续切片）：`POST fetch` 续取、`POST cancel`（其取消台账也是 57014 取消/超时二分的契约要求）、`POST release`、cell 级 `$trunc` 与 retention 预算、SQL 会话面板（E 组）；simple 回退路径无服务端行上限（结果全量进宿主内存后按 rowLimit 截断），游标分页只覆盖 extended 单语句。
