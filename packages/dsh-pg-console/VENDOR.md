# Vendor 记录

本包的**结果行渲染原语**取自 gel-ui（Apache-2.0）的一次性快照，随后去 MobX 化、
去 Gel codec 化并改写为 PostgreSQL 语义。此文件是来源与改写的事实记录，不随 UI 出现。

## 来源

| 项 | 值 |
| --- | --- |
| 仓 | `https://github.com/geldata/gel-ui`（本地快照 `/Users/lionad/Github/Source/gel-ui`） |
| 修订 | `f5160a97e26adea5bd718c8f554c0975a1312bb7`（2026-11-27 实测 `git rev-parse HEAD`） |
| 许可 | Apache-2.0，全文见同目录 `LICENSE` |

许可义务：保留版权与许可声明（`LICENSE` 随包分发，`files` 已列入），并在修改过的文件上
说明改动（本文件逐项列出）。本包整体以 Apache-2.0 分发。

## 移植的文件与改写

| 源文件 | 落点 | 改写 |
| --- | --- | --- |
| `shared/inspector/buildItem.tsx` | `src/client/inspector/items.ts` | 保留 `ItemType`、开闭括号行、尾逗号、逐行 `depth` 的词汇；展开/折叠从 `_items.splice` 的命令式状态改为纯函数 `visibleRows(root, expanded)`；`parent` 从对象引用改为 id；codec 驱动的形状判定改为值形状 + 列类型名（`classifyScalar`）；删除 Gel 的 set/tuple/record 分支与 nested-data 加载 |
| `shared/inspector/buildScalar.tsx` | `src/client/inspector/render.tsx`（`scalarText`） | Gel 类型分支改为 PostgreSQL 类型名分类；保留字符串单引号转义、bigint/numeric 的 `n` 后缀、bytea 的 `\x` 字面量；enum/range/几何/向量专属渲染留给后续切片的值查看器注册表 |
| `shared/inspector/index.tsx` | `src/client/inspector/render.tsx`（`Inspector`） | `mobx-react-lite` 的 `observer` 与 `react-window` 虚拟列表移除，展开集合改用 React `useState`；键盘导航与复制/扩展查看动作留给后续切片 |
| `shared/inspector/inspector.module.scss` | `src/client/styles/_inspector.scss` | CSS Modules 改为 BEM 类名；`.dark-theme` 选择器改为宿主写入的 `body[data-ds-dark-theme]`；颜色全部改走 `--pgc-*` token 桥（`_tokens.scss`） |
| `shared/common/mixins.scss` | 未直接复制 | 仅参考其断点与滚动条写法；本包暂不需要断点 |
| `shared/studio/components/explainVis/treemapLayout.tsx` | `src/client/perf/plan.ts`（`computeLayout`）与 `src/client/perf/Treemap.tsx` | 只 vendor squarified 布局算法（保持子矩形接近方形、面积严格按权重），保留原注释所述的贪心分行策略；React 渲染骨架重写为 hooks，去掉 MobX/`mobx-react-lite` 与过渡动画；计划解析不沿用源实现的 EdgeDB `coarse_grained` 模型，按 PostgreSQL `EXPLAIN (FORMAT JSON)` 重写（`Actual Total Time × Actual Loops`） |
| `shared/studio/components/explainVis/index.tsx` | `src/client/perf/Perf.tsx`（细节卡） | 参考「悬停/选中节点出细节」的交互与字段选择；flamegraph 与代码上下文高亮未移植，v1 只做 treemap |

未移植：`shared/inspector/state.ts`（mobx-keystone 模型）、`context.ts`（React context
注入 store）、`buildScalar.tsx` 的 Gel 运行时值类型（`Range`/`MultiRange`/`Geometry`/
`SparseVector`/`Float16Array`）。

## schema 关系图（S11）

关系图按票 05 Q7 的 V/A 档移植：布局算法与渲染骨架保留，节点类型与连线机制按 PostgreSQL
语料重写。图本身在 `client.schema.js` 懒分块里，启动包不含 webcola。

### 上游布局引擎：webcola 3.4.0（MIT）

| 项 | 值 |
| --- | --- |
| 包 | `webcola@3.4.0`（npm 快照在 gel-ui 的 `node_modules/webcola`，2019-08 发布） |
| 许可 | MIT，Copyright (c) 2013 Tim Dwyer；全文随包分发为包根 `LICENSE-WEBCOLA`（同一份文本也在 `src/client/schema/vendor/webcola/LICENSE`） |

`src/client/schema/vendor/webcola/` 是 `Layout` 与 `removeOverlaps` 的**依赖闭包**，共 11 个
`.js` + 11 个 `.d.ts`：`layout`、`powergraph`、`linklengths`、`descent`、`rectangle`、
`shortestpaths`、`geom`、`handledisconnected`、`vpsc`、`rbtree`、`pqueue`。改动只有三处：

- 删除每个 `.js` 末尾的 `//# sourceMappingURL=` 行（没有随包分发 `.map`，留着只会让打包器
  报缺源文件）。
- 同目录 `package.json` 写 `{ "type": "commonjs" }`：本包的 `"type": "module"` 会让 Node 与
  Vite 把 `.js` 当 ESM 解释，而快照是 CommonJS。
- 不 vendor `adaptor`/`d3adaptor`/`d3v3adaptor`/`d3v4adaptor`：它们的 d3 运行时依赖只服务于
  交互 adapter，本包的布局是主线程同步调用，不经过这些入口。

### gel-ui 图代码

| 源文件 | 落点 | 改写 |
| --- | --- | --- |
| `shared/schemaGraph/core/webcolaLayout.ts` | `src/client/schema/graph-layout.ts` | 保留 webcola `Layout` 的调用形态（`avoidOverlaps`、`removeOverlaps` 后回写坐标）与网格起点思路；去掉 gel 的 object/linkprop/virtual 节点类型、`GRID_SIZE` 网格对齐与 margins 语义（改为固定边距），布局迭代次数改为固定三段常量；边从 aStar 正交路由改为按节点边框裁剪的三次贝塞尔，同对节点多边按序号扇出 |
| `shared/schemaGraph/components/schemaMinimap/index.tsx`、`schemaMinimap.module.scss` | `src/client/schema/Graph.tsx`（minimap 部分）与 `src/client/styles/_graph.scss` | 保留「缩略图 + 视口矩形 + 点击居中 + 缩放按钮」的骨架；MobX 状态改为 React state，`useDragHandler` 改为原生指针事件，颜色改走 `--pgc-*` token |
| `shared/schemaGraph/components/schemaGraph/SchemaNode.tsx`、`SchemaLink.tsx` | `src/client/schema/Graph.tsx`（节点与边部分） | 保留节点盒、名称行与悬停/选中描边的视觉骨架；节点内容改为「表名 + 列数」；边改为带箭头 marker 的路径，去掉端口与避障 |

未移植（按 Q7「linkprop/virtual/inherit 无 PG 对应物弃用」推断）：`core/aStar.ts`、
`core/grid.ts`、`core/linkLayout.ts`、`core/routeLinks.ts`、`core/focusedLayout.ts`、
`core/worker/*`、`state/*`。它们的输入是 linkprop 节点与按属性数量派生的端口，PG 映射里
不存在这两类；本片验收只要求 FK 拓扑与 minimap，不需要正交避障。`state/*` 的 FK 拓扑查询
按 `pg_constraint` 重写在宿主半（`src/host/introspect.ts` 的 fk 域）。

## 改写原则

- **状态即数据**：行树是只读数据，可见行由「树 + 展开 id 集合」导出，不存在两份需要同步的树。
- **类型来自列描述符**：PostgreSQL 的列类型名是唯一事实源，不再有 codec 树。
- **词汇保留**：括号行、尾逗号、缩进层级沿用源实现，样式表因此仍能描述模型。
- **品牌不回传**：用户可见面（包名、tab 文案、README 标题）不出现源项目名称与资产；
  源仓路径只在本文件与被 gitignore 的调研材料中出现。
