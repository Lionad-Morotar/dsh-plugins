# PG 控制台 schema 关系图证据（S11）

切片：schema 关系图。
验收口径：`client.schema.js` webcola 懒分块、FK 拓扑（ai86 51 边，public 与全用户 schema
同值）图渲染 + minimap；tree/fk 两域 data 形状契约测试；`table:<schema>.<name>` focus 跳
数据网格；86 节点（scope=public）/87 节点（scope=all，含 drizzle）。

## 环境

| 项 | 值 |
| --- | --- |
| 宿主 | `dsh` CLI（本机 node v24.22.3 一系） |
| profile | `pg-verify-s11`（临时；link 本 worktree 的 `dsh-pg-console` 与 `dsh-workbench-core`） |
| 端口 | 3260（`npx -y @lionad/port-key dsh-pg-console-s11` 发号，`lsof` 实测空闲） |
| 浏览器 | Chromium 1255 headless（playwright-core 驱动，1440×900） |
| 会话语料 | 宿主共享存储里的最新会话（本轮为 `Improving codebase architecture`） |
| 数据库 | ai86 本地 docker `agent-platform-postgres-1`（宿主 15432），只读条目，凭据经 `.env.local` 的 `DATABASE_URL` 引用，全程只读 |
| 复测快照 | 261127 只读复测：public 86 表 / 全用户 schema 87 表；FK 51 边（public 与全用户 schema 同值），与票面快照一致 |

## 证据清单

| 文件 | 内容 | 判读 |
| --- | --- | --- |
| `01-graph-public.png` | ai86 `scope=public` 的关系图：86 个节点、51 条带箭头外键、右下角 minimap 与视口矩形；工具栏「放大 / 缩小 / 适应」 | 拓扑规模、可读性、minimap |
| `02-graph-node-opens-grid.png` | 点 `public.agents` 节点后切到「数据」页，网格标题为 `public.agents`，200 行 / 26 列 | `table:<schema>.<name>` focus 跳数据网格 |
| `03-graph-all-schemas.png` | 切到「全部 schema」：87 个节点，每个节点带 schema 标签（PUBLIC / drizzle），FK 仍 51 条 | scope=all 含 drizzle；口径切换 |
| `04-graph-zoom-and-minimap.png` | 放大后 minimap 视口矩形变窄，点「适应」恢复为全图 | minimap 与缩放联动 |
| `verify-run.log` | 25 条断言输出（全部 PASS，exit 0） | 机器可读判据 |

## 关键读数

- 节点数：`[data-pgc-graph-node]` 在 public 口径 86、all 口径 87；`drizzle.__drizzle_migrations`
  只在 all 口径出现。
- 边数：`[data-pgc-graph-edge]` 两口径均 51；两端不在当前节点集的边不画，页面 `data-pgc-graph-dangling`
  在 ai86 public 为 0。
- 懒分块：进关系图之前 `performance.getEntriesByType("resource")` 没有 `client.schema.js`；
  点「关系图」后出现，且启动包（`lib/client.js`）不含 `data-pgc-graph` 与引擎字面量（构建门断言）。
- 首屏比例：`data-pgc-graph-scale = 0.8`（可读刻度），节点盒屏幕尺寸 160×48；「适应」把
  1121×482 的画框装下整图（比例约 0.15，作为总览）。
- 点击投递：真实指针点击节点中心后内部 tab 切到 `data`，`[data-pgc-grid-table]` 等于
  `public.agents`，网格加载 200 行（分页首页）。
- 契约测试：`test/schema-graph-model.test.ts` 16 用例（节点/边字段键集、口径、focus 解析、
  布局有限且不重叠、视口缩放锚点、fit 与 minimap 映射、首屏刻度）；`test/introspect-service.test.ts`
  增补 fk 域键集与 scope 过滤断言；`test/schema-render.test.tsx` 16 用例（模式切换、fk 按
  entry×scope 缓存、chunk 失败重试、fk 失败重试、节点点击回调）；`test/schema-focus.test.tsx`
  6 用例（宿主 `viewRequest`、workbench focus 队列、非法/异视图请求）；`test/data-render.test.tsx`
  3 条 focus 用例（首次消费、同 nonce 不抢回、缺表提示）。

## 复现

```sh
# 1. 包内门
env -u NODE_OPTIONS pnpm --filter dsh-pg-console run build
env -u NODE_OPTIONS pnpm --filter dsh-pg-console run test       # build --check + 592 用例
env -u NODE_OPTIONS pnpm --filter dsh-pg-console run typecheck

# 2. 临时 profile（不触碰 daily profile）
dsh --profile pg-verify-s11 --from-default-profile web --help
mkdir -p ~/.dsh/profiles/pg-verify-s11/node_modules
ln -sfn <worktree>/packages/dsh-pg-console ~/.dsh/profiles/pg-verify-s11/node_modules/dsh-pg-console
ln -sfn <worktree>/packages/dsh-workbench-core ~/.dsh/profiles/pg-verify-s11/node_modules/dsh-workbench-core
# profile package.json：dependencies 两条 link:<绝对路径>；dsh.profile.bundles 加两个包名
DSH_HOME=$HOME/.dsh dsh --profile pg-verify-s11 --port 3260 --no-open   # run_in_background
grep -o 'token=[A-Za-z0-9_-]*' <启动日志> | head -1

# 3. 浏览器驱动（本会话临时脚本 zRefs/verify/verify-s11.cjs，gitignore 面，不入库）
node zRefs/verify/verify-s11.cjs "http://127.0.0.1:3260/?token=<token>" docs/evidence/261127/pg-console-s11-evidence
```

改 `lib/` 后必须重启宿主：客户端产物在启动时组装并带 immutable 缓存头。

## 已知边界

- 边是三次贝塞尔加箭头，不做 aStar 正交避障；86/51 规模下按同对表扇出曲率，穿盒风险由
  节点间距兜底（决策 D3，反转条件见包内决策台账）。
- 首屏按可读刻度（0.8）居中打开，不是整图适应；整图用 minimap 与「适应」查看。
- 关系图分块实测 70,109 B（21.2 KB gzip），预算临时 160 KiB；S13 按全量 tab 重钉。
