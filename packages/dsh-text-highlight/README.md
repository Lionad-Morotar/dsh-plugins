# dsh-text-highlight

只读文本高亮的共享源码包。同一套编辑器、调色板、行级 tokenizer 与语言块路由，`dsh-fs-explorer` 的文件面板与 `dsh-review-map` 的评审 diff 在构建期各自打包。

内部源码包：没有 `lib/`，`exports` 直指 `src/` 下的 TS 源，不挂 Loader、不进市场索引。产物由两个消费包在构建期生成。

## 为什么有这一包

评审视图原先只有增删底色，打开一个几百行的 diff 全是一片单色；文件面板早就有按语言的着色，两套代码各写一遍意味着同一个关键字在两边颜色不同、同一份语言表维护两遍。这一包把「怎么上色」收成一处：语言判定仍归 `dsh-text-languages`（它决定「这是什么语言」），这里决定「这个语言怎么画」。

两条消费路径共享同一份实现，但形态不同：

- 编辑器：文件面板把一个整页交给只读 CodeMirror，行号从该页的首行开始编号；
- 行级 token：diff 的每一行不属于任何文档（hunk 之间有跳跃），所以只把该 hunk 的一侧当成一段连续文本做 tokenize，返回每行的样式区间，由 React 自己画行。

同一个 `HighlightStyle` 同时服务两者，因此 diff 里的 `const` 与文件面板里的 `const` 是同一个类、同一个变量、同一个颜色。

## 模块

| 文件 | 作用 |
| --- | --- |
| `src/contract.ts` | 消费面与语言块之间的形状：`LanguageChunkModule`、`LanguageHandle`、`TokenSpan`、`LoaderRequire`。纯类型，esbuild 会擦掉，启动包不会因此带上 CodeMirror |
| `src/palette.ts` | 十个语法角色与它们的 CSS 变量名；`syntaxStyles(root, prefix)` 生成 `<root> { --<prefix>-syn-*: … }` 与 `.hl-syn-*` 的类规则 |
| `src/style.ts` | 角色到 lezer tag 的映射，以及共用的 `SYNTAX_HIGHLIGHT`（class-based，不内联颜色） |
| `src/lines.ts` | `highlightLines(text, grammar)`：`EditorState` 解析一段文本，返回每行的 `TokenSpan[]`，不需要 DOM |
| `src/mount.tsx` | `mountReadOnly`（带语法）与 `mountPlain`（单色），只读编辑器、行号、选区、查找高亮，可选右键引用通道 |
| `src/router.ts` | `createLanguageRouter(packageName)`：语言 id → 块文件 → 懒加载，按产物缓存、失败不缓存、marker 校验 |
| `src/chunks/*.tsx` | 14 个语言块的入口，每个同时导出 `renderer`、`mount`、`tokenize` |

## 语言块是构建单位，不是语言

块的归属由 `dsh-text-languages` 的 `BLOCK_ASSIGNMENT` 决定：10 个单语言块加 4 个批量块覆盖 64 行，9 行复用既有块，12 行诚实单色。每个块内联一份 CodeMirror 与自己的语法，所以：

- 一个块只在该语言第一次出现时取一次；
- 同一个块内的多个语言（`vue` / `svelte` / `razor` 共用 html 块）只付一次下载；
- 没有块的语言一次请求都不发，直接单色。

宿主 chunk 契约要求 `require.async("./<file>")` 且产物属于调用方自己的包，所以块文件无法跨包共享。共享的是源码：`src/chunks/*.tsx` 由两个消费包各自 build，各自的 `lib/client.lang-<block>.js` 是同一份源码的产物。这与 `dsh-preview-viewers` 的模型相同。

## 调色板

`--<prefix>-syn-<role>` 是消费面包内前缀：文件面板用 `--fx-syn-*`，评审用 `--rm-syn-*`。一个主题要改哪个面就覆盖哪个前缀，不会连带另一个面板。值全部落到宿主 `--dsw-alias-*` 语义 token（`currentColor` 兜底），亮暗主题由宿主切换，不需要第二份色表。

`dsh-fs-markdown` 的编辑面仍维护自己的 `--fmd-syn-*` 表（它的编辑器是另一套写入态实现），`test/syntax-palette.test.ts` 断言它与只读面的取值一致。

## 消费方

| 包 | 用法 |
| --- | --- |
| `dsh-fs-explorer` | `mountReadOnly` / `mountPlain` 挂编辑器；`createLanguageRouter` 取块；构建时从 `src/chunks` 产出自己的 14 个块 |
| `dsh-review-map` | `createLanguageRouter` 的目录在 `client.highlight.js` 懒 chunk 里；`chunks/*.tsx` 的 `tokenize` 产出每行区间，视图把区间画成 span |

## 右键引用通道（可选）

只读编辑器可以把右键交给消费面，用来把选区引用进会话输入框。通道是可选的，按 mount 逐个开通：

- `LanguageMountOptions.quote.menu(anchor, facts)`：给了它，mount 在 `contextmenu` 时拦下原生菜单，把指针位置与当前选区的行事实（`QuoteSelection`）上报给消费面，由消费面自绘菜单（文件面板据此画「引用到输入框」一行）。不给，原生菜单原样保留——评审 diff 从不传这个选项，行为零变化。
- `LanguageHandle.selection()`：返回当前选区的整篇文档行事实（`fromLine` / `toLine` 为 1-based、已加页偏移，`empty` 表示光标无选区）。声明成可选是为了兼容引用通道之前构建的语言块：缺席时消费面读作「页首行的空选区」，而不是拒绝挂载那个块。
- `LanguageHandle.revealRange(from, to)`：把页内偏移区间恢复成选区并滚动到可见。只 dispatch 选区，不改只读文档，所以引用回跳与查找定位都不会把草稿标脏。

行事实有一处口径与引用行锚对齐：选区终点恰好落在某行起点时，算到上一行为止（半开区间），免得「选到第 7 行开头」被报成含第 7 行。

## 开发

```bash
../../node_modules/.bin/vitest run
../../node_modules/.bin/tsc -p tsconfig.json
```

改 `src/` 之后必须重建两个消费包的 `lib/`（`dsh-fs-explorer`、`dsh-review-map`），它们是提交入库的产物；`dsh-fs-explorer` 的 `test` 与 `dsh-review-map` 的 `test` 都会先跑 `build --check`，产物落后会直接失败。

新增一门语言只改 `dsh-text-languages`：目录行加了块名，两个消费包的构建就会自动多产出一个块文件；这一包不需要改，除非新语言需要新的语法角色。
