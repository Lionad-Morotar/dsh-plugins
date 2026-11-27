# PG 控制台内省与 schema 文本面证据（S3）

切片：内省与 schema 文本面。
验收口径：schema 文本树按 `GET schema?scope=` 返回（tree 九数组、`scope=public|all` 默认
public、口径字段落 wire）；`scope=public` 现 86 表、`scope=all` 现 87 表（含 drizzle）；
DDL 预览覆盖 `GET ddl` 全 11 kind；`GET ddl` 对象身份（function 的 oid/args、constraint/
trigger 的 table 可选、`ambiguous-object` 候选与 `undefined-object`）；四域 data 形状契约
测试；指纹缓存 `knownVersion` 短路；沙箱 `CREATE TABLE` 后指纹变树刷新；extensions 门控。

## 环境

| 项 | 值 |
| --- | --- |
| 宿主 | `dsh` CLI（本机 0.2.1-rc.5 一系，node v24.15.0） |
| profile | `pg-verify-s3`（临时；link 本 worktree 的 `dsh-pg-console` 与 `dsh-workbench-core`） |
| 端口 | 3260（`npx -y @lionad/port-key dsh-pg-console-s3` 发号，`lsof` 实测空闲） |
| 浏览器 | Chromium 1255 headless（playwright-core 驱动，1440×900） |
| 会话语料 | 宿主共享存储里当时最新的会话（`run24h Router 261126-222801`） |
| 数据库 A | ai86 本地 docker `agent-platform-postgres-1`（宿主 15432），PG 16.14，凭据经 `.env.local` 的 `DATABASE_URL` 引用，全程只读 |
| 数据库 B | 一次性 `pgvector/pgvector:pg16` 容器（宿主随机端口 52490，user/db `sandbox`），浏览器验收期间常驻，验后 `docker rm -f` |
| 复测快照 | 261127 复测：public 86 表 / 2 视图 / 211 索引 / 3 序列 / 148 f + 4 a 函数 / 13 枚举 / 154 约束 / 0 触发器 / 0 物化视图 / 0 procedure；全用户 schema 87 表 / 212 索引 / 155 约束；与票面快照一致 |

## 证据清单

| 文件 | 内容 | 判读 |
| --- | --- | --- |
| `01-schema-public.png` | ai86 `scope=public`：表 86、视图 2、物化视图 0、序列 3、函数 152、触发器 0、枚举 13、类型 4；展开的表行下同时列出列、约束与索引 | 九类树与 public 口径 |
| `02-schema-all.png` | 切到「全部 schema」：表 87、序列 4；展开后约束 155、索引 212 | `scope=all` 含 drizzle |
| `03-ddl-table-view.png` | `agent_tools` 的建表 DDL（目录重建）与 `pg_stat_statements` 视图 DDL（目录函数） | table / view 两 kind 的预览与来源标注 |
| `04-ddl-function.png` | 从树的函数行点开 `array_to_vector` 的一个重载（树携带 oid，不产生歧义） | function kind 可达；同名的歧义分支由 API 断言（见 verify-run.log） |
| `05-ddl-aggregate.png` | `public.avg` 答 `ddl-unavailable`，消息写明是聚合函数 | 聚合/窗口不假装有定义 |
| `06-ddl-sequence-enum-type.png` | 序列 `chat_messages_seq_seq`、枚举 `chat_role`、类型 `vector`（基础类型给出说明性注释而不是编造 CREATE） | sequence / enum / type 三类；基础类型诚实降级 |
| `07-refresh-extensions.png` | 刷新后提示「目录未变化」；扩展组列出 plpgsql 等 | 指纹短路与扩展门控 |
| `08-overview-sandbox.png` | 浏览器里新增的 `sandbox-s3` 实例（inline 凭据）与 `sandbox` 可写条目 | 沙箱条目的注册走产品路径 |
| `09-sandbox-kinds.png` | 沙箱条目下的物化视图 / procedure / trigger 的 DDL 预览，来源徽章「目录函数」 | ai86 缺的三类由沙箱补种后断言 |
| `10-sandbox-refresh.png` | 外部 `CREATE TABLE sandbox_browser_probe` 后刷新：表数 2 → 3、指纹 `5848e88c…` → 新值、提示「已刷新」 | 指纹变树刷新 |
| `verify-run.log` | 47 条断言输出（全部 PASS，exit 0） | 机器可读判据 |

## 关键读数

- ai86 计数（只读 `SELECT` 复测，非 reltuples 估算）：public 86 表 / 2 视图 / 211 索引 /
  3 序列 / 148 `prokind=f` + 4 聚合 / 13 枚举 / 154 约束 / 0 用户触发器 / 0 物化视图 /
  0 procedure；全用户 schema（含 drizzle）87 表 / 212 索引 / 155 约束。页面断言的展开行计数
  （constraint 154/155、index 211/212）与 SQL 复测一致。
- `GET ddl` 身份：`array_to_vector` 不带身份返回 `ambiguous-object`，候选 oid 28105–28108；
  `oid=28107` 与 `args=double precision[], integer, boolean` 都精确命中该重载；不存在对象返回
  `undefined-object`。该组断言由页面上下文调用产品 API 完成（树行自带 oid，UI 不产生歧义分支）。
- 指纹：ai86 public 的指纹为 `28159c31653821ed143683cc283de538`（与调研探针逐字节一致）；
  沙箱 `CREATE TABLE` 前后 `5848e88c…` → 新值，页面刷新后树中出现新表。
- 契约测试：`test/introspect-service.test.ts` 31 用例覆盖四域形状（tree 用键集断言九数组）、
  scope 过滤、指纹短路与 scope 匹配、DDL 11 kind、身份歧义与 `ddl-unavailable`；
  `test/routes-c.test.ts` 13 用例覆盖 C 组协议边界（含空 `args=` 保留）；
  `test/schema-model.test.ts` 7 用例覆盖树分组与每类节点的身份；
  `test/schema-render.test.tsx` 11 用例覆盖渲染、作用域缓存、同 entry 重选不清树、歧义候选与扩展门控。
- 沙箱档：`test/sandbox/introspect-sandbox.test.ts` 9 用例（真实 PG 16 容器）覆盖物化视图 /
  procedure / trigger / 同名约束与触发器 / 函数重载 / 聚合 / `CREATE TABLE` 与 `CREATE TRIGGER`
  的指纹刷新 / 扩展清单。
- 收尾代码审查修复（提交 `733c794e`）：目录指纹补 `pg_trigger` 分支，`CREATE TRIGGER` 不再被判
  unchanged。ai86 用户触发器为 0，故本页 public 指纹 `28159c31…` 与截图读数不变；沙箱档新增了
  真实触发器变更的刷新用例。

## 复现

```sh
# 1. 包内门
env -u NODE_OPTIONS pnpm --filter dsh-pg-console run build
env -u NODE_OPTIONS pnpm --filter dsh-pg-console run test       # build --check + 209 用例
env -u NODE_OPTIONS pnpm --filter dsh-pg-console run typecheck
env -u NODE_OPTIONS pnpm --filter dsh-pg-console run test:sandbox  # 一次性容器 + 9 用例

# 2. 临时 profile（不触碰 daily profile）
dsh --profile pg-verify-s3 --from-default-profile web --help
mkdir -p ~/.dsh/profiles/pg-verify-s3/node_modules
ln -sfn <worktree>/packages/dsh-pg-console ~/.dsh/profiles/pg-verify-s3/node_modules/dsh-pg-console
ln -sfn <worktree>/packages/dsh-workbench-core ~/.dsh/profiles/pg-verify-s3/node_modules/dsh-workbench-core
# profile package.json：dependencies 两条 link:<绝对路径>；dsh.profile.bundles 加两个包名
DSH_HOME=$HOME/.dsh dsh --profile pg-verify-s3 --port 3260 --no-open   # run_in_background
grep -o 'token=[A-Za-z0-9_-]*' <启动日志> | head -1

# 3. 浏览器驱动（本会话临时脚本 temp/verify-s3.mjs，gitignore 面，不入库）
env -u NODE_OPTIONS node temp/verify-s3.mjs '<带 token 的 URL>'
```

驱动脚本一次导航跑完全部断言：关掉「预览版说明」弹层 → 打开当时最新的会话 → 切「PG 控制台」
→ 切「结构」→ 选 ai86 条目 → 计数/展开计数 → scope 切换 → 各 kind DDL → API 身份断言 →
刷新短路 → 扩展 → 在 overview 注册沙箱实例与条目 → 沙箱 kind DDL → 外部 `CREATE TABLE`
→ 刷新。截图在关键状态采集，判读离线完成。

## 证据等级

- **测过**：47 条浏览器断言（PASS 全量，见 `verify-run.log`）；包内 209 条单测；沙箱档 9 条
  （真实 PG 容器）；`build --check` 与 `typecheck`；ai86 计数用只读 `SELECT` 复测。
- **推断**：万表级库的指纹成本（线性外推，票 11 已登记 assumption）；非本机宿主对
  `pg_get_function_identity_arguments` 命名参数的显示（本机实测：命名参数会带上参数名）。
- **本片不覆盖**：编辑器补全接线（S7 消费 completion 域）、关系图（S11 消费 fk 域）、
  数据网格与执行面；暗色截图未重拍（面板沿用 S1 的 `--pgc-*` token 桥，S2 亦未重拍）。

## 已知边界

- 验收在宿主共享存储里新增了 `sandbox-s3` 实例（inline 密码 `pgcverify`）与 `sandbox` 可写条目；
  对应的一次性容器已删除（`docker ps -aq --filter label=dsh-pg-console.sandbox` 为空），
  条目保留是交付状态，重跑脚本会复用它并重建探针表。
- 临时 profile `pg-verify-s3` 目录保留在 `~/.dsh/profiles/pg-verify-s3`，宿主进程已停止
  （按 devmap 收尾纪律披露而不删除）。
- ai86 的只读条目来自 S2 交付（env 引用 `.env.local`），本片没有改动它。
