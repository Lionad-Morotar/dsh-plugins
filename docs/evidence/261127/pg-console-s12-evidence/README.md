# PG 控制台 S12 证据：性能与执行计划

验收对象：`dsh-pg-console` 的性能 tab（`pg_stat_statements` 宽表 + EXPLAIN 计划 treemap）、
宿主半的 `GET perf-stats` / `POST explain` / `GET status` 三个端点，以及 explain 写历史的
返回形状。

## 环境与复现

- 宿主：临时 profile `pg-verify-s12`（`--from-default-profile web`，link 本 worktree 的
  `dsh-pg-console` 与 `dsh-workbench-core`），端口 3260（`npx -y @lionad/port-key dsh-pg-console-s12`），
  `DSH_HOME=~/.dsh`，验收后已停止；profile 目录保留以便复拍。
- 数据库：一次性容器 `dsh-pg-browser-s12`（`pgvector/pgvector:pg16`，
  标签 `dsh-pg-console.sandbox=browser-s12`，宿主端口 60603），种子见
  `zRefs/verify/browser-seed.sql`：`perf_fixture` 500 行、`perf_schema.perf_fixture` 10 行、
  受限角色 `sandbox_limited`（无 `pg_read_all_stats`），并重置过 `pg_stat_statements`。
  验收后容器已 `docker rm -f`。
- 驱动：`zRefs/verify/verify-s12.cjs`（playwright-core + 缓存内的 Chromium，一条导航完成
  全部状态与截图）。命令：

  ```sh
  node zRefs/verify/verify-s12.cjs "http://127.0.0.1:3260/?token=<token>" 60603 <本目录>
  ```

  本轮结果 `RESULT ALL PASS (15 checks)`，逐条记录见 `verify-run.log`。

## 断言与截图

| 断言 | 证据 |
| --- | --- |
| 统计表列出 `pg_stat_statements` 行；bigint 列保留十进制字符串、右对齐 | `01-perf-stats.png` |
| 四列白名单排序真走服务端（calls 降序首行 5 > 升序首行 1） | `verify-run.log` |
| treemap 节点数 = 计划树节点数（2/2：Aggregate + Seq Scan） | `02-treemap-time.png` |
| 面积按 `Actual Total Time × Loops` 缩放（Seq Scan 0.754，根 1.0） | `02-treemap-time.png` |
| 悬停详情给出实际总时间乘循环数（0.046 ms × 1） | `03-hover-detail.png` |
| 切到成本模式后面积按 `Total Cost` 缩放（Seq Scan 0.927） | `04-treemap-cost.png` |
| 受限角色看到 text-restricted 提示与 `<insufficient privilege>` 文本，统计数字仍在 | `05-text-restricted.png` |
| 两个验证实例通过界面删除（列表里剩余的是用户自己的实例） | `verify-run.log` |

## 沙箱与单测

- `pnpm -C packages/dsh-pg-console run test:sandbox -- s12`：37 用例绿，其中本片 8 条
  真链路：stats 字段类型与服务端排序、受限角色降级、plain EXPLAIN、ANALYZE 写入回滚、
  GUC 拷贝改变扫描目标（10 行 shadow 表）、失败 explain 的 SQLSTATE 与历史、坏默认
  fail-closed、status 计数与能力。
- 包内全量 `pnpm exec vitest run`：488 用例绿；`tsc -p tsconfig.json --noEmit` 绿；
  `node scripts/build.mjs` 5 产物、`--check` 绿。

## 边界

- 本轮没有在 ai86 上跑任何 EXPLAIN（含 plain），语句面只有 SELECT/SHOW；所有计划验收
  都在上述一次性容器。
- 历史面板的「按 historyId 定位/高亮」归 S8（并行切片）；本片验证到记录落库形状
  （`source=perf`、包络后 SQL、id 回传）为止。
- 启动包临时上限抬到 112 KiB，REPL 分块距 64 KiB 上限只剩约 1 KiB；S13 收尾统一重钉。
