# PG 控制台连接注册表证据（S2）

切片：连接注册表与 overview。
验收口径：UI 注册 ai86 只读条目（env 引用 `.env.local`）→ probe 成功 → databases 列 9 非模板库；
凭据不进浏览器、storageDomain `dsh_pg_console` 主存 + 降级链；A/B 组 11 端点 `handleRequest`
纯函数测试绿；注册表管理面浏览器断言：新增/编辑实例（inline 与 env 凭据）、删实例级联
（entries/history/sessionConfig）、删条目级联+释放池/会话、工作区默认绑定与会话覆盖/清除回落、
env/candidates 候选展示 host/port/db 且密码脱敏、env-file-not-found / env-parse-failed 与
probe 28P01 凭据错误态。

## 环境

| 项 | 值 |
| --- | --- |
| 宿主 | `dsh` 0.2.1-rc.5（CLI），node v24.15.0 |
| profile | `pg-verify-s2`（临时；`--from-default-profile web` 后 link 本 worktree 的 `dsh-pg-console` 与 `dsh-workbench-core`） |
| 端口 | 3260（`npx -y @lionad/port-key dsh-pg-console-s2` 发号，`lsof` 实测空闲） |
| 浏览器 | Chromium 1255 headless（playwright-core CDP 驱动，1440×900） |
| 会话语料 | 宿主既有会话 `Follow Commits`（`86links-2027` 工作区） |
| 数据库 | ai86 本地 docker `agent-platform-postgres-1`（宿主 15432），PG 16.14，凭据经 `.env.local` 的 `DATABASE_URL` 引用 |
| 复测快照 | 261127：9 个非模板库（agent_obs / appdb / flowdev_hashmig×2 / goose_probe×4 / postgres），与票面快照一致 |

## 证据清单

| 文件 | 内容 | 判读 |
| --- | --- | --- |
| `01-overview-empty.png` | 空注册表：存储徽章「宿主存储」、绑定行「当前会话没有绑定条目」、空态提示 | 网关在线但无实例时是显式空态 |
| `02-env-candidates.png` | 从 `.env.local` 读出的候选：`DATABASE_URL → localhost:15432/appdb · appuser · 密码已保存`、`OBS_DATABASE_URL → agent_obs` | 候选只显示 host/port/db/user，密码只报有无 |
| `03-instance-registered.png` | 选中候选后一次建好实例与条目：env 引用文案、`appdb 只读` | 条目默认只读；env 文件与变量名可见（非秘密） |
| `04-probe-databases.png` | `连接成功：PostgreSQL 16.14 (Debian 16.14-1.pgdg12+1)`、`9 个非模板库（维护库 postgres）` | 真库探针与非模板库清单 |
| `05-session-override.png` | 绑定行从「工作区默认」切到「会话覆盖」，出现「清除会话覆盖」 | 会话覆盖生效 |
| `06-entries.png` | 实例下两条条目（appdb 只读、postgres 维护库只读），刚保存条目的通知 | 条目增改面 |
| `07a-inline-credential.png` | 浏览器新增的 inline 凭据实例（`密码已保存`），标签经编辑改为 `wrong-credential` | inline 凭据的新增与编辑（编辑不重输密码） |
| `07-credential-error.png` | `凭据被拒绝（28P01）：password authentication failed for user "appuser"` | 错误密码的凭据错误态 |
| `08-env-parse-failed.png` | `env 文件解析失败：/tmp/pgc-verify-bad.env has no PostgreSQL URL under DATABASE_URL` | 保存 env 凭据时的解析失败态 |
| `09-env-file-not-found.png` | `env 文件不可用：/tmp/pgc-no-such-file.env does not exist` | 导入不存在的 env 文件 |
| `verify-run.log` | 驱动脚本的 33 条断言输出（全部 PASS，exit 0） | 机器可读判据 |

## 关键读数

- 探针：`serverVersion = 16.14 (Debian 16.14-1.pgdg12+1)`；`GET databases` 返回 9 条、维护库 `postgres`。
- 凭据边界：页面上下文 `fetch("/pg-console/api/registry")` 的原文与 `document.body.innerText` 均不含
  `.env.local` 里的密码字符串（驱动脚本运行时从文件读取密码后做子串断言，密码不落盘、不进日志）。
- inline 凭据：浏览器新增实例（表单里直接填密码）→ 列表只显示「密码已保存」；编辑表单的密码框为空
  （不回传已存密码），只改标签直接保存成功，随后用这个未重输的密码探针得到 28P01。
- malformed percent escape：代码审查抓到 `decodeURIComponent` 的 `URIError` 会逃出成 HTTP 500
  （`postgresql://user:%ZZ@host/db`），已改为候选 `parseError` / `env-parse-failed`，
  单测 `env-candidates.test.ts` 两个方向各一条。
- 存储层：`GET registry` 的 `storage` 字段实测 `domain`（宿主 storageDomain 可用）。
- 级联：删条目/删实例的提示写明级联范围，结果行报 `历史 0 条、会话默认 0 条、释放执行 0 个、
  SQL 会话 0 个`——记录者（历史/会话默认）与执行台账分别归 S8 与 S4/S5，本片的级联钩子已接线，
  真实计数由后续切片写入后自然出现。
- 工作区绑定：设默认后绑定行显示工作区默认；会话覆盖后显示会话覆盖；清除后回落工作区默认。

## 复现

```sh
# 1. 包内门
env -u NODE_OPTIONS pnpm --filter dsh-pg-console run build
env -u NODE_OPTIONS pnpm --filter dsh-pg-console run test      # build --check + 145 用例
env -u NODE_OPTIONS pnpm --filter dsh-pg-console run typecheck

# 2. 临时 profile（不触碰 daily profile）
dsh --profile pg-verify-s2 --from-default-profile web --help
mkdir -p ~/.dsh/profiles/pg-verify-s2/node_modules
ln -sfn <worktree>/packages/dsh-pg-console ~/.dsh/profiles/pg-verify-s2/node_modules/dsh-pg-console
ln -sfn <worktree>/packages/dsh-workbench-core ~/.dsh/profiles/pg-verify-s2/node_modules/dsh-workbench-core
# profile package.json：dependencies 两条 link:<绝对路径>；dsh.profile.bundles 加两个包名
DSH_HOME=$HOME/.dsh dsh --profile pg-verify-s2 --port 3260 --no-open   # run_in_background
grep -o 'token=[A-Za-z0-9_-]*' <启动日志> | head -1

# 3. 浏览器驱动（本会话临时脚本，temp/ 已 gitignore，不入提交面）
env -u NODE_OPTIONS node temp/verify-s2.mjs <token>
```

## 证据等级

- **测过**：33 条浏览器断言（见 `verify-run.log`）；包内 147 条单测（A/B 11 端点纯函数、
  三档存储与级联、env 解析、探针错误折叠、overview 模型与渲染）；`build --check` 与 `typecheck`。
- **模拟**：本片未跑暗色截图；S1 已证明 token 桥随亮暗，本片新增样式沿用同一套 `--pgc-*` 变量。
- **本片不覆盖**：历史/会话默认记录的真实计数与「释放池/会话」的非零读数（记录者与执行台账归
  S8 与 S4/S5）；执行、编辑器、schema、数据、perf 面；多实例并发。

## 已知边界

- 验收结束时 ai86 实例（label `ai86 本地只读`）与 `appdb` 只读条目、工作区默认绑定保留在宿主
  共享存储 `~/.dsh/storages/`（临时 profile 与 daily profile 共用 `DSH_HOME`），这是交付状态而非残留；
  驱动脚本每次启动会先清空上一轮实例，保证可重复运行。
- 临时 profile `pg-verify-s2` 目录保留在 `~/.dsh/profiles/pg-verify-s2`，宿主进程已停止（按 devmap
  收尾纪律披露而不删除）。
- 浏览器驱动对宿主侧栏宽度手柄的遮挡做了两处规避（条目表单的只读勾选改为 DOM 点击），
  不改变产品代码。
