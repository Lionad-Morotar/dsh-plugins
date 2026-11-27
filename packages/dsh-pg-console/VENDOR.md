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

## 改写原则

- **状态即数据**：行树是只读数据，可见行由「树 + 展开 id 集合」导出，不存在两份需要同步的树。
- **类型来自列描述符**：PostgreSQL 的列类型名是唯一事实源，不再有 codec 树。
- **词汇保留**：括号行、尾逗号、缩进层级沿用源实现，样式表因此仍能描述模型。
- **品牌不回传**：用户可见面（包名、tab 文案、README 标题）不出现源项目名称与资产；
  源仓路径只在本文件与被 gitignore 的调研材料中出现。
