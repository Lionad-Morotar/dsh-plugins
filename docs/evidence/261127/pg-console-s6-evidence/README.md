# dsh-pg-console S6 证据：SQL 会话与配置面板

日期：2026-11-27
切片：S6（锚点 `/Users/lionad/.flow-workflow/devmap/run/261127/gel-ui-pg-port/slices/slice-s6.md`）
状态：浏览器断言 16 条 `ALL PASS`（收尾审查修复后复跑）；沙箱 12 条与既有 17 条合计 29 条全绿。

## 环境

- worktree：`/Users/lionad/Github/Lionad-Morotar/dsh-plugins/.claude/worktrees/261127-pg-console-session`，分支 `worktree-261127-pg-console-session`，基 ref `d2cbf7ba71824ecd4173bfeba277bfe2391d4159`（交付分支 `devmap/gel-ui-pg-port` HEAD）
- 宿主：`dsh --profile pg-verify-s6 --port 39629`（临时 profile；端口由 `@lionad/port-key pgconsole-verify-six -d 5` 发号，`lsof` 探活后使用）
- 浏览器：headless Chromium（playwright-core + ms-playwright `chromium-1255`），视口 1440×900 @2x
- 数据库：ai86 本地只读条目（env 引用 `/Users/lionad/Github/86Links/ai.86links.com/.env.local` 的 `DATABASE_URL`）。浏览器语句面只有 `SHOW search_path` 与一次被网关拒绝的 `SET`（没有到达数据库）；SET/BEGIN/事务态验收全部在一次性沙箱容器里完成，ai86 零写入

## 浏览器断言（`assertions.json` 有逐条原文）

| # | 断言 | 结果 |
| --- | --- | --- |
| 1 | 会话视图里有「PG 控制台」标签 | PASS |
| 2 | 网关就绪（`data-pgc-state=ready`） | PASS |
| 3 | 会话条随 REPL 挂载（`data-pgc-panel=session`） | PASS |
| 4 | 默认值来自宿主存储域（`data-pgc-session-storage=domain`） | PASS |
| 5 | 会话条恰好 8 行，名称等于白名单顺序 | PASS |
| 6 | 面板没有可改 `default_transaction_read_only` 的行 | PASS |
| 7 | 绑定解析到条目（没有「未绑定」提示） | PASS |
| 8 | 初始状态为未打开 | PASS |
| 9 | `SHOW search_path` 执行成功 | PASS |
| 10 | 执行后会话条接上钉住连接（state=idle） | PASS |
| 11 | 运行态 `search_path` 读出 `"$user", public` | PASS |
| 12 | 后端进程号显示（261320） | PASS |
| 13 | 控制台改读写模式被网关拒绝（`read-only-guard`） | PASS |
| 14 | 拒绝后会话仍为 idle（语句没有到达数据库） | PASS |
| 15 | 面板没有 `default_transaction_read_only` 输入框 | PASS |
| 16 | 非法值被保存端点拒绝（`statement_timeout: not a number`，校验只读 `pg_settings`，未发 SET） | PASS |

## 截图

| 文件 | 内容 |
| --- | --- |
| `01-session-bar.png` | REPL 页初始态：会话条 8 行、状态未打开、默认值列为空 |
| `02-live-session.png` | `SHOW search_path` 之后：状态空闲、后端进程 261320、运行态 8 项取值 |
| `03-session-bar-rows.png` | 会话条本体裁图，八行 GUC 与「控制台 SET 只影响当前连接」说明 |
| `04-guard-refusal.png` | 「此条目只读」错误卡裁图：网关 `read-only-guard` 的完整信息 |
| `04-guard-refusal-page.png` | 同一时刻的整页视角（REPL 输入、错误卡与会话条同框） |
| `05-invalid-guc.png` | 在默认值输入框填 `soon` 后保存，会话条报 `statement_timeout: not a number` |

## 沙箱断言（`test/sandbox/session-sandbox.test.ts`，12 条）

- 两个 `search_path` 值 `"$user", public` 与 `public, drizzle` 保存后 `SHOW search_path` 逐字回读一致，`current_schemas(false)::text` 分别为 `{public}` 与 `{public,drizzle}`（列表未被当成单个 schema 名、多 schema 真生效）。
- `role` 经 `SET ROLE` 应用、`current_user`/`SHOW role` 回读一致；清除默认后 `RESET ROLE` 回到登录角色。
- 保存的 role 被 DROP 后，新会话应用失败即 degraded，执行答 `sql-session-degraded`；清除默认后恢复。
- `statement_timeout` 默认 5s 生效；带 200ms 的 per-execution 执行超时后，`GET sql-session` 与钉住连接上的 `SHOW` 都仍是 5s（不污染会话 GUC）。
- 控制台 `SET statement_timeout='2s'` 只改运行态，`session_config` 仍为空（只运行态，不持久化）。
- 清除默认后，先前应用过的 `work_mem` 回到连接基线、`statement_timeout` 回到 30s（不会把已清掉的默认留在连接上）。
- 关闭带默认的会话后重开，连接不残留 `SET ROLE` 或 `search_path`（连接池卫生）。
- 只读条目：六形 + `RESET ALL` 全部被网关拒绝（`read-only-guard`），且一次都没有钉住会话；普通 `SET search_path` 仍可执行。
- 事务态走 I → T → E → I（BEGIN、错句、ROLLBACK），`GET sql-session` 的 state 同步变化。
- 关闭会话前先收口游标：保留游标的执行在 `close` 后 fetch 答 `cursor-released`，同一 DSH 会话可重新钉住并继续查询。
- 白名单外的名字与非法值在 save 时被 `invalid-guc` 拒绝，且不落库。

## 复现

```sh
# 1) 构建产物（lib/ 提交入库）
pnpm --filter dsh-pg-console build

# 2) 沙箱（一次性容器，trap 回收）
node packages/dsh-pg-console/scripts/sandbox.mjs s6

# 3) 临时 profile（link 本 worktree 的 pg-console 与 workbench-core）
DSH_HOME=$HOME/.dsh dsh --profile pg-verify-s6 --port 39629 --no-open
grep -o 'token=[A-Za-z0-9_-]*' <启动日志> | head -1

# 4) 浏览器断言（脚本在 worktree 的 zRefs/verify/verify-session.mjs，gitignored）
node zRefs/verify/verify-session.mjs \
  'http://127.0.0.1:39629/?token=<token>' \
  docs/evidence/261127/pg-console-s6-evidence
```

临时 profile 目录 `~/.dsh/profiles/pg-verify-s6` 保留未删；验证结束已停止宿主进程，端口 39629 已释放。

## 本片发现并修复的真缺陷

- **默认预算覆盖会话默认（R14）**：执行引擎原先在每次执行都 `SET LOCAL statement_timeout = 30s`/`lock_timeout = 5s`，即便请求没点名预算。结果读者保存的 `statement_timeout` 永远被 30s 盖住（沙箱首轮实测 `SHOW` 回 30s 而不是 5s）。修法按 R14：请求没点名就一条 SET 都不发；30s/5s 改为连接基线，在池取到连接时安装，会话默认在其上覆盖。
- **连接池残留 GUC**：关闭的会话把 `SET ROLE` 与 `search_path` 留在连接上，下一次取用会继承。`RESET ALL` 不重置当前角色（角色没有 `pg_settings` 行），必须单独 `RESET ROLE`；现在每次取连接先 `RESET ROLE`、`RESET ALL` 再装基线，沙箱的泄漏用例守住这条。

## 收尾审查后修复

- 清除默认时不复位已移除的 GUC（代码审查 P1）：保存 `{work_mem}` 后再清空，活动会话仍带着 `work_mem`。现在按 `appliedGucs` 逐个复位未再出现的项，超时回连接基线、其余 `RESET`，reader 自己 SET 的值不动。
- 并发首次打开可能钉两条连接（代码审查 P1）：`openFor` 与注册表 `ensure` 都加了 per-key 在途共享，默认只应用一次。
- 只读守卫可被带引号的 GUC 名或伪造 `source:data-read` 绕过（需求对账 partial）：守卫增加「保留双引号标识符」的第二遍扫描，并对所有 source 生效（含 data-read）。
- 事务态用例缺 COMMIT（需求对账 partial）：沙箱补 BEGIN → COMMIT → I，再 BEGIN → E → ROLLBACK → I。
- 多会话应用失败只显示第一条（需求对账 partial）：会话条现在列出每个失败会话的 id、GUC 与原因。
- 浏览器缺 invalid-guc 断言（需求对账 partial）：新增第 16 条，非法值经真实保存端点被拒，校验只读 `pg_settings`，ai86 未收到 SET。

## 未修但已登记

- `name[]`（以及同类无解析器的数组 OID）经驱动仍是 PostgreSQL 字面量字符串（`{public}`），不是 wire 契约要求的 JSON 数组。S6 的 `current_schemas` 断言用 `::text` 规避；数据网格（S9）要渲染 `text[]` 列时必须补解析器或改 SQL 转型，已记入 worker 报告的 new_ticket_candidates。
