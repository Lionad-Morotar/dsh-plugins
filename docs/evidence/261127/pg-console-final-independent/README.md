# dsh-pg-console 收尾独立复核

日期：2026-11-27 16:40–16:50
对象：交付分支 `devmap/gel-ui-pg-port` 的终态（含 main 并入，`7ca0d86e`）

## 做法

- 新建一次性 profile `pg-verify-final`（`--from-default-profile web`），四个包以 `link:` 指向交付 worktree：`dsh-pg-console`、`dsh-workbench-core`、`dsh-better-keybindings`、`dsh-testboard`
- 宿主 `dsh --profile pg-verify-final --port 3260`，headless Chromium 1255（playwright-core），1440×900
- 读语料：共享注册表里的 ai86 只读实例（`appdb`，只跑 SELECT）；不触碰 daily profile 与运行中的宿主

## 读数

| 断言 | 结果 |
| --- | --- |
| 顶栏出现「PG 控制台」标签并可点开 | PASS |
| 六页 tab 齐全且顺序为 概览/结构/数据/REPL/编辑器/性能 | PASS（`["overview","schema","data","repl","editor","perf"]`） |
| 概览页渲染真实注册表（ai86 本地只读 + appdb 只读条目），网关在线 | PASS（截图 01） |
| 数据页选 `public.agents` 出网格：26 列 × 200 行，横滚 `4113 > 864` | PASS（截图 03） |
| 结构页关系图：86 节点、minimap 在位、按 FK 连边 | PASS（截图 04） |
| 全程 console 零错误 | PASS（四个页面均 `consoleErrors: []`） |

## 与 S13 的关系

S13 的 35 条浏览器断言跑在 S13 自己的 worktree HEAD 上；本次复核跑在合并 main 之后的交付终态上，只做「插件仍能挂载并渲染真实数据」的独立确认，不重复 S13 的功能级断言。功能级证据见 `docs/evidence/261127/pg-console-s13-evidence/`。

## 残留

- profile `~/.dsh/profiles/pg-verify-final`：保留，宿主已停
- 截图为 1440×900 原尺寸，未裁剪
