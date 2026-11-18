# dsh-fs-markdown

文件浏览器 `dsh-fs-explorer` 的 Markdown 编辑器插件。它把自己注册成 `.md` / `.markdown` 的正文渲染器：经宿主整篇文档通道读入文件，正文直接进入可编辑的 CodeMirror 6。光标所在块显示 Markdown 标记，离开后恢复排版；源码模式复用同一个编辑器实例，只关掉装饰层。

## 它接管什么

文件浏览器把「谁来画正文」做成了一张注册表，本包在客户端 `apply` 时注册一条贡献：

| 字段 | 值 |
| --- | --- |
| `id` | `markdown` |
| `label` | `Markdown` |
| `match.extensions` | `.md`、`.markdown` |
| `priority` | `10`，高于文件浏览器的内置 Markdown 渲染器 `builtin.markdown`（priority `0`） |
| `load()` | 立即 resolve `{ Body: MarkdownBody, renderer: "markdown" }`；CodeMirror 不在启动包里，正文挂载后才去取懒 chunk `client.editor.js` |

只有命中后缀的文件才会挂载这个 Body，别的格式不为本包付出任何解析成本。启动包 `lib/client.js` 里不允许出现 `@codemirror` 字样，构建脚本会断言这条边界。

## 两种模式

| 模式 | 行为 |
| --- | --- |
| 阅读态 `reading` | 装饰层开启。标题按 `fmd-h1`…`fmd-h6` 放大，粗体 / 斜体 / 行内代码 / 链接 / 引用 / 列表标记只保留排版结果；与光标相交的块（活动块）不隐藏任何标记，方便就地改源码。不活动的表格整块渲染成真正的表格 |
| 源码态 `source` | 同一个 `EditorView`，只把装饰 compartment 换成空扩展，全文按等宽源码呈现 |

两种模式共享滚动位置、选区和撤销历史：切换不是重建编辑器。装饰规划由纯函数 `planDecorations(text, selection)` 产出，规则覆盖标题、加粗、斜体、行内代码、链接、引用、列表标记、围栏代码块与表格源码。

## 预览查找

预览工具栏的「查找」在编辑器面上由本包提供搜索源：`EditorBody` 通过正文 props 的 `find` 通道发布 `{ scope: "document", text, select, clear }`，所以计数条说「全文 n/m」而不是「本页」——`text` 每次调用都从 `EditorView.state` 取整份文档（`doc.toString()`，未保存草稿也在内；偏移用编辑器位置坐标系，CRLF 文件也不会错位），`select(from, to)` dispatch 一个选区并 `scrollIntoView`，`clear()` 在大致当前位置折叠回去。

- 查找覆盖整份文档，不受翻页器那一页（`PREVIEW_MAX_LINES = 200`）的约束：编辑器从来读整份文件。这对长文档是必须的，CodeMirror 只把视口附近的行放进 DOM，读 DOM 的查找在靠后的内容上永远「无匹配」。
- 定位不夺焦。在失焦的 CodeMirror 上 dispatch 选区不会把选区写进 contenteditable，键盘留在查找输入框里；命中高亮由 `drawSelection` 的选区层绘制，`styles.ts` 的 `.cm-selectionBackground` 规则不要求 `.cm-focused`，所以失焦时命中的仍是本包配的 accent 底色而不是宿主 base theme 的选中灰。
- 正文被编辑或 reload 时调 `find.invalidate?.()` 重新计数：查找框开着、人在编辑器里改字时，`n/m` 会跟着变，但不会把选区/光标拽回命中（重新定位只发生在查找框拿着键盘时）。

## 右键引用

编辑器面经正文 props 的 `quote` 通道向面板发布引用源（`QuoteSourceFace`），分工与查找完全一致：正文拥有文档与选区，面板拥有输入框与菜单。

- 右键时正文经 `sink.menu(anchor, facts)` 上报指针位置与选区行事实（`QuoteSelection`：`fromLine` / `toLine` 为 1-based 整篇行号，本编辑器持整份文件、无页偏移；`empty` 表示光标无选区），面板据此画「引用到输入框 L<a>-L<b>」一行，把 `@<工作区相对路径>#L<a>-L<b>`（单行 `#L<n>`）以 chip 插进会话。
- `QuoteSourceFace` 回答面板派回的手势：`scope: "document"`（整份文件，引用回跳无需翻页）、`selection()`、`copy()`（无选区时复制光标所在行）、`selectAll()`、`insert(text)`（按用户编辑处理，草稿听见）、`revealLines(from, to)`（把整篇行区间恢复成选区并滚动到可见）。
- 行锚口径与只读面一致：选区终点恰落在某行起点时算到上一行（半开区间）。
- 通道缺席时（正文独立挂载、没有可应答的面板输入框）保留原生右键菜单，行为零变化。

## 表格

阅读态里，不活动的 GFM 表格由 `planTables(text)` 扫出来后整块换成 `<table>` 块 widget，而不是等宽源码：

- 表头、分隔行与表体按 GFM 规则识别：外置竖线可省，`\|` 属于单元格内容，分隔行按 `:---` / `:---:` / `---:` 声明左 / 中 / 右对齐，短行补空、长行截断到表头列数，行内代码里的裸竖线照 GFM 一样会切开单元格。
- 单元格里的粗体、斜体、行内代码与链接标签复用编辑器的行内标记折叠（`planInline`），`\|` 还原成竖线；代码块之外的 Markdown 转义按 GFM 还原，代码 span 内保持原样。
- 表格与其它块共用同一条活动规则：光标或选区一旦碰到表格，widget 消失、该表格按等宽源码呈现；点表格里的任意单元格会把光标落到该单元格内容开头并切换到源码，所以编辑面仍然只有一份。
- 阅读态表头每列右缘各带一条调宽手柄（n 列 n 条，末列右缘也有）：拖拽改宽、双击复位，手柄聚焦后 `←` / `→` 逐步调宽、`Home` / `End` 直接到最窄 / 最宽、`Delete` 复位；拖动中按 `Escape` 或手势被取消时恢复原来的列宽，不写入缓存。调末列右缘改变的是表格自身的总宽；列宽按文件记进 `localStorage`（键 `dsh-fs-markdown:table-col-widths:v1`），同文件重开时恢复，未调过的列保持内容自适应、存的是稀疏差量，复位后条目回收；列宽只进缓存，不改 markdown 源文本。
- 边界：块引用或列表项里嵌套的表格不扫描（容器整体按引用 / 列表呈现）；围栏代码块与文首 frontmatter 里的表格不扫描；未闭合围栏按普通文本处理，与块规划一致。

## 图片

阅读态里，单独占一行的 `![alt](path)` 会渲染成真正的图片，不再是一行源码。

- 规则窄到只有一条：图片必须是那一行的全部内容。句子中间的行内图片、引用样式的 `![alt][ref]`、块引用或列表项里的图片都保持源码——行内层没有盒模型，半渲染的句子比诚实的源码更糟。
- 地址按「本文档所在目录优先，再工作区根」解析，与「跟随跳转」共用同一套候选顺序（`../debug/a.png` 先按文档目录拼、再按工作区根拼）。解析出的后缀必须在图片家族的 MIME 表里（png / jpg / jpeg / gif / webp / bmp / ico / svg），读不到的地址回落到那一行的源码，不留空白框。
- 字节由文件浏览器通过正文的 `media` 通道送来，本包负责画：`blob:` URL 由 widget 自己创建、在 widget 离开 DOM 时释放（CodeMirror 的 `destroy`）。入口包与编辑器 chunk 都不关心文件服务长什么样。
- 手势与表格一致：普通点击把光标落到那一行、退回源码（编辑面仍然只有一份）；按住 `⌘` / `Ctrl` 点击则打开那张图所在的面板。
- 边界：远程 `http(s)` 图片不下载——打开文档不该对外发请求，这种地址按读不到处理；图片不参与「跟随跳转」的行内代码规则，`![](...)` 里的地址只由图片自身使用。

## 跟随跳转

阅读态是一页纸，不是编辑器：里面的路径和链接本来就是给人点开的。手势用平台自己的那一个——按住 `⌘` / `Ctrl` 再点，浏览器用它「后台打开」、各家编辑器用它「跳到定义」。普通点击仍然是编辑器的意思：把光标放进那块、让源码露出来。

- 两种形状按顺序识别：装饰规划器已经认识的结构（链接的目的地、行内代码的文本），然后是正文里写着的裸路径。前者的边界来自画这一页的同一次扫描，所以精确；后者只收「读起来像名字」的文本——有分隔符，或形如 `README.md` 的单段文件名，因此 `v1.2`、`1.0`、`--force` 不会被当成文件。
- 行内代码的内容也要过同一道判断：文档里满是 `` `npm run build` ``，跟过去什么都不会开。链接的目的地则照原样交给面板，作者已经说过那是链接。
- 表格单元格里的代码 span 与链接标签带 `data-fmd-ref`（源码位置），所以指针落在渲染出来的表格上也能精确回到文档位置，不需要量文本。
- 按键在编辑器宿主上捕获并 `stopPropagation`：如果让按下先到 CodeMirror，选区一移动那块就不再是渲染态、被点中的元素已经没了，点击到达时无处可跟。手势结尾那一次 `click` 在 `window` 上被截走（先于 `document` 的捕获），否则会话正文的路径识别会把同一个名字按工作区根再解析一次——文档写的是相对自己目录的路径时，那是另一个文件。
- 只跟「这一次」，不改选区、不改模式：跟完仍然停在原来那一页。
- 目标是什么由面板决定（见 `dsh-fs-explorer` 的 `follow` 契约）：相对路径先按本文档所在目录解析，再按工作区根解析；确认存在才打开，文件进面板栈、目录进文件树、`http(s)` / `mailto` 交给系统浏览器。名字不存在时什么都不做。
- 边界：围栏代码块里的路径也能跟（扫描按行，围栏不拦）；`#anchor` 没有可打开的东西，忽略；`~` 开头的家目录路径这一层展开不了，忽略；行内代码里的 `docs/a.md:12` 只取路径部分，不定位到行。

## 字号

编辑器不再写死字号，跟随宿主 `ui-theme` 的两个字体角色：

| 用途 | 变量 | 宿主默认 |
| --- | --- | --- |
| 阅读态正文、状态文案、表格（表格用 `--dsh-content-font-size-secondary`） | `--dsh-content-font-size` | 14px |
| 围栏代码块、行内代码（+1px）、源码模式（+1px）、只读源码面 | `--dsh-code-font-size` | 11px |

桌面端的 `⌘+` / `⌘-`（宿主「增大字号 / 减小字号」）会同时调大三档字体，因此绑定到这两个变量的面会随对话正文一起缩放。

## 版式

正文铺满预览面板的可用宽度，不再在面板内部限一道固定阅读宽度：工作台的文件区域本来就可拖拽分栏，面板宽度是读者自己定的，正文再收一道上限等于替读者把宽度退回去。左右各留 24px 内边距，阅读态、源码态与非 Markdown 文本共用同一条宽度规则；表格按内容取自然宽度，超出面板时在表格块内部横向滚动，不撑宽正文。

## 语法高亮

语言与只读面同源：`languageOf` 是 `dsh-text-languages` 目录包 `languageFor` 的薄 re-export（同一函数实例），所以同一份文件在预览面板与编辑器里解析成同一个语言 id。编辑器按 descriptor id 选方言，十个激活 id 各有工厂：`javascript` 是纯 JavaScript（不带 JSX 与 TypeScript），`typescript` 只开 TypeScript，`typescriptreact` 两个都开，`javascriptreact` 只开 JSX，其余 `json` / `css` / `html` / `markdown` / `yaml` / `python` 各用自己的语法包。名表外的 id 得到空扩展，文件照样可编辑，只是不着色。

`.js` 从「JSX 与 TypeScript 全开」收敛为纯 javascript，与 VS Code 一致：旧配置让普通脚本里的类型标注看起来合法，也让没有 JSX 的文件接受 JSX。`.mdx` 由目录包归到 markdown，这里不再另写后缀判断。

十个语法色变量 `--fmd-syn-*`（keyword / string / number / comment / function / type / property / heading / link / invalid）逐条镜像只读面的 `--fx-syn-*`，这是两面同色的前提。这组变量与整套 `--fmd-*` 版式变量一起定义在 `.fmd-read, .fmd-source-editor` 上，所以编辑器根节点按模式穿上对应的类；没有这个类，所有 `var(--fmd-syn-*)` 会回落到 `currentColor`，整篇渲染成一片正文字色。

十个在役语法静态留在 `client.editor.js` 一个块里，因为宿主 chunk 契约下每个 chunk 是独立 bundle，`require` 不解析 `@codemirror/*`，跨 bundle 传扩展会在运行期抛 `multiple instances of @codemirror/state`。其余 44 门语言不塞进这个块（那会把 `.md` 首开从约 214 KB 抬到约 400 KB），改为按批量拆成四个可编辑块。

### 编辑面的四个可编辑块

`client.editor-langs-<block>.js` 共四个，块名取自目录包 `LANGUAGE_CHUNK_LANGUAGES` 的四个 `batch-*` 键：`batch-systems`、`batch-script`、`batch-webstyle`、`batch-datadoc`。每块内联一份 CodeMirror、该块的语法表与 `mountEditable`，导出 `renderer`（块名）、`ids`（与目录逐条一致）与 `mount`。

`EditorBody` 按 `BLOCK_ASSIGNMENT[language]` 决定委派：命中这四个块的语言走块内编辑器，`.md` 与十个在役语言的路径一字未改。块未就绪时渲染只读占位 `<pre>`（本地 fetch，预期远低于一秒），失败回落 shell 的单色编辑器，文件始终可编辑。外部文本变更走 `setText`（不回声为 `onChange`），用户编辑走 `onChange`，`find` 通道按 `document` 作用域发布，卸载时销毁块编辑器。

体积（gzip，实测）：`batch-datadoc` 136,774 B、`batch-systems` 154,237 B、`batch-script` 194,961 B、`batch-webstyle` 234,950 B，四块合计 720,922 B。webstyle 最重是因为它九门语言里有四个真语法包（php、html、less、sass），其余批量块多靠 legacy stream mode。

块内若需要宿主 `require`（例如再懒加载更细的块），必须由加载方在 resolve 后注入（`chunk.boot?.(require)`）：每个 chunk 有自己的一份模块实例，启动包里初始化的那份到不了块内。编辑面委派曾因此在真实产物里静默回落单色，修复见 `docs/qa/261111/highlight-catalog-slice3-evidence/README.md`。

## 第一期的呈现边界

- 数学公式不做渲染：行内 `$…$` 与块级 `$$…$$` 都按普通文本保留，没有等宽或公式样式。
- 文首 frontmatter（两条 `---` 夹住的块）呈现中性：整块原样保留，任何标记都不隐藏、不改样式。
- 图片 `![alt](url)` 保持字面，不内联。
- 任务列表 `- [ ]` 只当普通列表项，不画复选框。

这些都是留给后续切片的边界，不是遗漏：编辑器当前只做「标记折叠 + 排版投影」，唯一的 widget 是表格块（`TableWidget`），没有引入 Markdown AST，也没有通用 widget 系统。

## 文档通道：草稿与保存

### 草稿

正文的草稿来自文件浏览器客户端服务 `ctx.fsExplorer.documents`：

- `acquire(sessionId, path)` 按 `sessionId + path` 复用一个会话，引用计数归零才释放。同一份文档被面板重挂载、或被别的渲染器同时打开时，拿到的是同一份草稿。
- `setDraft(text)` 只改内存草稿，`dirty` 由 `text !== savedText` 推出；标签页上的未保存圆点读的是同一份快照。
- 文件浏览器客户端版本过旧、服务上没有 `documents` 成员时，正文显示「文档通道不可用」并提供重试，不会让面板停在加载中。

整篇读取走 `remote.fsExplorerDocuments.open({ sessionId, path })`，不复用文件浏览器的分页预览。同一会话里同一份文档只在首次可见时读取一次；模式切换复用同一个会话与编辑器实例；面板卸载会释放会话引用。

失败按通道错误码出人话：

| 错误码 | 提示 |
| --- | --- |
| `too-large` | 文件超过 2 MiB，请用源码分页阅读 |
| `not-text` | 这不是文本文件，无法按文档读取 |
| `no-workspace` | 当前会话缺少工作目录，无法定位这个文件 |
| `no-session` | 没有会话上下文，无法读取这个文件 |
| 其他 | 后端返回的原始 message |

### 保存

`save()` 把当前草稿整篇写回，请求体是 `{ sessionId, path, text, expectedVersion }`，`expectedVersion` 是这次文本被读入时的版本。规则如下：

- 草稿不脏时不发写请求，直接返回当前版本。
- 另有保存正在进行时返回 `busy`；文档尚未读完时返回 `not-ready`。
- 宿主只有读通道、没有写通道时返回 `unavailable`，界面明说保存不可用，不假装写成功。
- 写入成功才推进 `savedText` 与 `version`；保存期间继续输入的文字仍是脏的，不会被这次响应顺手标记为已保存。
- 版本守卫失败（`stale-version`）进入冲突态：草稿原样保留，面板给出「重新读取」与「复制草稿」两条路。冲突只能靠重新读取清掉，重新读取会用磁盘内容替换草稿。
- 保存按钮与 `⌘S` 走同一个会话方法；脏面板关闭前必须三选一：保存并关闭、放弃修改、取消。

草稿只在内存里，没有 localStorage / IndexedDB 兜底。页面刷新、宿主崩溃或选择「放弃修改」后，未保存内容就没了；冲突时先复制草稿再重新读取。

## 快捷键

| 动作 | 键 | 说明 |
| --- | --- | --- |
| 保存草稿 | `⌘S` / `Ctrl+S` | CodeMirror keymap 里的 `Mod-s`，`preventDefault`，不会落到浏览器的保存页面 |
| 跟随引用 | `⌘+click` / `Ctrl+click` | 打开指针下的路径或链接，阅读态保持不变；见「跟随跳转」 |
| 翻半屏 | `PageUp` / `PageDown` | 覆盖 `defaultKeymap` 的整屏 `cursorPageDown`：光标按视口高度的一半逐行上下移动，再 `scrollIntoView` 让视窗跟着光标走 |
| 扩选半屏 | `Shift+PageUp` / `Shift+PageDown` | 锚点不动，只移动选区另一端，步长同上 |
| 撤销 / 重做 / 行移动等 | CodeMirror 默认键位 | 由 `defaultKeymap` 提供（翻页两键已被上面的绑定抢先） |
| 下一个 / 上一个面板 | `⌘⌥↓` / `⌘⌥↑` | 文件浏览器提供，输入框聚焦时不抢 |
| 关闭当前面板 | `Ctrl+W` | 桌面端承诺；web 上浏览器先关标签页，见「已知边界」 |

阅读态 / 源码态由面板工具栏的「源码」/「阅读」按钮切换，没有单独键位。

## 安装

本包是仓库内的私有包（`private: true`），依赖文件浏览器 `dsh-fs-explorer` 的客户端服务 `fsExplorer`。

### profile 依赖

```jsonc
// ~/.dsh/profiles/web/package.json
{
  "dependencies": {
    "dsh-fs-explorer": "link:<checkout>/packages/dsh-fs-explorer",
    "dsh-fs-markdown": "link:<checkout>/packages/dsh-fs-markdown"
  },
  "dsh": { "profile": { "bundles": ["…", "dsh-fs-explorer", "dsh-fs-markdown"] } }
}
```

### cordis patch

```yaml
# ~/.dsh/profiles/web/cordis.patch.yml
- insert:
    - id: fs-markdown
      name: 'dsh-fs-markdown'
```

`dsh plugin --profile web install` 后重启宿主。客户端半边在 `package.json` 里声明 `dsh.client.inject: ["dsh-fs-explorer", "remote"]`，入口再 `inject` 等待 `fsExplorer`、`locale`、`remote`，所以 row 的先后顺序无关紧要；没装文件浏览器时本包不会激活，也不会让 boot 失败。

## 已知边界

- web 上的 `Ctrl+W` / `⌘W` 先被浏览器用来关标签页，宿主拦不到；面板的关闭按钮与标签栏的 `Delete` 才是可靠入口。desktop 端才把 `Ctrl+W` 当面板关闭键。
- 整篇通道默认上限 2 MiB（文件浏览器宿主半的 `documents.maxBytes` 可调，范围 64 KiB 到 16 MiB），读取与保存都受同一预算约束：超过上限的草稿不会被写盘，否则会写出一个本通道再也打不开的文件。
- 第一期没有插件内的分页回退。超过上限时正文显示 `too-large` 失败态，提示语里的「源码分页阅读」需要临时停用本渲染器或用别的工具打开；文件浏览器的内置分页阅读不再参与，因为 `.md` 已被本包接管。
- 草稿只存在内存中，崩溃或刷新不持久化。
- 编辑器 chunk 取不到时（网络 404、加载竞态）正文降级为只读 `<pre>`，内容仍可读，但不能再编辑；重新打开面板会重试。
- 每次保存都写整篇，不做增量或 diff 写；2 MiB 以内这是可接受的代价。
- 装饰规划在每次文档或选区变化时整篇重算，没有按视口或按块增量；2 MiB 上限内这是一次可接受的同步开销。

## 构建与测试

```bash
pnpm --filter dsh-fs-markdown build
pnpm --filter dsh-fs-markdown test
pnpm --filter dsh-fs-markdown typecheck
```

`lib/` 是提交入库的构建产物，profile 安装态不跑构建。`test` 先跑一次 `build --check`，防止 `src/` 与提交的 `lib/` 脱节；`check:lib` 只比较不写盘。

第三方归属见 [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md)。
