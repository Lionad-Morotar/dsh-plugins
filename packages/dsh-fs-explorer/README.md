# dsh-fs-explorer

工作台的文件面板：左边是懒加载的工作区目录树（带 Git 状态着色），右边是多标签预览——文本按页读，3D 模型、CAD 图纸与高位深图片交给对应家族的渲染器。它以 `conversation.view` 的「文件」标签挂进会话视图行，标签名跟随宿主语言（中文「文件」、英文「Files」）。

## 安装

```jsonc
// ~/.dsh/profiles/web/package.json
{
  "dependencies": {
    "dsh-workbench-core": "link:<checkout>/packages/dsh-workbench-core",
    "dsh-fs-explorer": "link:<checkout>/packages/dsh-fs-explorer"
  },
  "dsh": { "profile": { "bundles": ["…", "dsh-workbench-core", "dsh-fs-explorer"] } }
}
```

```yaml
# ~/.dsh/profiles/web/cordis.patch.yml
- insert:
    - id: core
      name: 'dsh-workbench-core'
    - id: fs-explorer
      name: 'dsh-fs-explorer'
```

`dsh plugin --profile web install` 后重启宿主；desktop 用应用内的插件管理器装同样的 `link:` 路径。核心包必须先装：本包的客户端半边声明 `inject: ["workbench"]`，缺了它会停在"已安装但标签不出现"。包内 `lib/` 是提交入库的产物，安装态不跑构建。

## 核心能力

- 目录树：每层按需调用 `workspaceFiles.list(sessionId, path)`，根节点用 `"."`。目录优先、同类按名称自然排序（`file2` 在 `file10` 前）。文件行前面的彩色类型徽章与文件夹图标是 `src/client/entry-mark.tsx` 里的 `EntryMark`，命令面板的文件行直接渲染同一个组件，不再各画一份。只有 `.git` 恒隐藏（版本库内部结构，任何 SCM 界面都不列）；被 git 忽略的条目默认照常出现并整体灰显，目录连同整棵子树继承灰显，悬停或光标落上去时回升到可读。头部工具条的开关可一键隐藏忽略项并记住偏好（`localStorage` 的 `dsh-fs-explorer.show-ignored`）。工作区不是 Git 仓库、宿主没有 git、或命令失败时降级为「不灰显」，不报错也不弹错误态。
- 目录树的授权门：目录解析到工作区之外时（典型是软链的数据目录），宿主 `workspaceFiles.list` 的越界拒绝不再以「重试」死循环收场——失败行会多出一颗「授权」按钮，点击即显式同意，宿主半把解析后的绝对目标记进按工作区的 grant 记录（`dsh_fs_explorer_access` 存储域，键为工作区规范路径；宿主没有 `storageDomain` 时降级为本次运行的记忆记录）并直接返回列表。一次授权覆盖整个子树，子目录展开时走同一条 `listExternal` 通道，不再白付一次注定被拒的工作区列举；授权按钮的悬停提示写出真实指向，让读者知道同意的是什么。右键菜单在走授权通道的目录行上提供「撤销外部目录授权」，撤销移除覆盖该路径的 grant 并重读列表，行随即回到待授权态。`needs-authorization` 是树画按钮的唯一依据，其余失败仍是普通失败行；宿主半缺这三个端点时行为退回改造前的样子。
- 忽略清单：host 半在会话工作目录跑只读、argv-only 的 `git ls-files --others --ignored --exclude-standard --directory -z`（不拼 shell 字符串），收成工作区相对路径清单。`--directory` 把整目录折叠成一条，所以 `node_modules` 只出现一次而不是逐个文件列出；`-z` 是因为路径可能含换行。不加 `--full-name`：输出天然是 cwd 相对路径，与文件树的路径键空间一致，工作区是仓库子目录时也不会冒出 `pkg/` 前缀。超过 20000 条截断并置 `truncated`，stdout 采集上限 8 MiB，命令超时 10 秒。
- 右键菜单：文件行、目录行与树空白处都能右键（`Shift+F10` / ContextMenu 键在光标行上同效）。菜单顶部是「新建文件」「新建文件夹」，落在被右击的目录里（文件行落到它所在的目录，空白处落到工作区根）；名称卡片校验后提交，新建文件随即打开，新建文件夹随即展开并把光标放上去。行上还有「在 Finder / 资源管理器中显示」、「复制路径 → 绝对路径 / 相对路径（工作区）」与两个远端动作：「复制远端地址」与「在浏览器中打开」，两者各自按远端列出一层子项。远端地址按 provider 生成 GitHub / GitLab / Gitee / Bitbucket / Codeberg 的文件与目录链接（GitLab 走 `/-/`，Bitbucket 与 Codeberg 走 `src`），未知 host 回退到 `/blob/`；remote URL 在这里归一化成 https 基址，ref 取当前分支、游离 HEAD 取提交哈希，路径段逐段编码但保留 `/`。仓库没有可用远端（含 URL 不可解析）时两项都禁用并说明原因；「在浏览器中打开」成功时不提示，被弹窗拦截时在面板内给出原因。reveal 由本包 host 半按平台 spawn（darwin `open -R`、win32 `explorer.exe /select,`、linux `xdg-open <父目录>`、WSL 先 `wslpath -w`），路径先 `fs.resolve` + `fs.stat` + `fs.contains` 校验，工作区外与不存在的路径直接拒绝。宿主没装 UI 原语时菜单退化为本包自有的按钮卡片，不崩。动作结果优先交给宿主 `Toast` 原语反馈（portal 到 shell 顶部、沿用宿主的材质、动效与 3 秒驻留 + 1 秒淡出，成功带对勾图标、拒绝带警告图标，由 `platform.ts` 在运行时从 `@deepseek-ai/dsh-client-ui-primitives` 解析）；宿主没有该原语时退化为头部下的一条提示条，4 秒自动消失。
- 虚拟化：只挂视口内的行加少量 overscan，展开一个几千项的大目录不会把整棵树塞进 DOM。
- 字号跟随宿主：面板的设计基线是对话正文 14px 下的 12px，样式表里每个字号都写成 `calc(var(--fx-fs) * 原px/14)`，等宽语义的文字（大小、diff、徽标、路径、源码预览）用 `calc(var(--fx-fs-code) * 原px/11)`；两个轴分别是宿主写在 `body` 上的 `--dsh-content-font-size`（默认 14px）与 `--dsh-code-font-size`（默认 11px），所以 desktop 上 ⌘+/⌘- 缩放对话正文时本面板同步缩放，默认字号下渲染结果与改动前一致。行高不是 CSS 单方面的事：`font-scale.ts` 用 `ctx.inject(["theme"])` 读宿主 `theme` 服务的 `fontSizes.text` 并订阅 `theme/change`，注入不可用或宿主没挂主题服务时读 `body` 上的变量再退回 14；树用 `useSyncExternalStore` 拿到当前字号后按 `round(22 * text/14)` 算行高，并把这个整数作为内联 `--fx-row-h` 写到树的滚动容器上：行盒高度、行的绝对定位、vlist 总高、光标跟随与右键菜单锚点因此是同一个整数，不存在「CSS 比例值 vs JS 取整值」的第二来源；样式表里的 `--fx-row-h: max(22px, calc(var(--fx-fs) * 1.5714))` 只作无 JS 时的兜底。头部、工具条与输入框等承载文字的高度按同一比例缩放，放大后不挤出边界。
- 截断提示：宿主返回 `truncated` 时，目录下多一行"目录过大，仅显示前 N 项"。`workspaceFiles.list` 没有分页参数，所以这里只陈述事实，不画一个点了没用的"继续加载"。
- 状态着色：从 Git 面板的 `remote.gitExplorer.snapshot` 里取原始 `git status --porcelain=v2 -z`，折叠成六类（修改 / 新增 / 删除 / 重命名 / 未跟踪 / 冲突），文件行给字母徽标，目录行给变更计数，头部给总数。Git 面板没装时降级为无色，不是错误态。
- 绝对拼写按位置归位：一条 `abs:` 打开请求会先问宿主 `workspaceFiles.info` 它究竟落在哪里，答案带回工作区内的相对拼写（`relativePath`）时按相对拼写开面板。同一个文件因此不会因为写法不同变成两个标签，面包屑、树行、保存草稿与分页读取也都走回工作区通道；工作区外与旧宿主没有这个字段时保持绝对拼写。面包屑浮层遇到 `listExternal` 的 `inside-workspace` 拒绝时同理改问工作区列举，不再把「这条路径本来就在工作区里」报成读取失败。

- 工作树会话的第二拼写：会话的 `cwd` 是工作区根（文件通道解析相对路径的基准），但会话可以把自己的工作目录挪进工作树（宿主的 `working-directory/change`）。聊天链接先用工作目录把相对链接拼成绝对路径、再按工作区根写成地址，前缀于是出现两次，而那条路径并不存在，对它的任何探测都不可能成功。相对路径的打开请求因此多问一句：先问写就的拼写（作者按工作目录写的链接真住在那儿），缺失时去掉工作目录前缀再问一次（作者按仓库根写的链接的真身），两次都没有才按原样打开、落回「文件已被删除」。前缀由会话列表里的 `workingDirectory` 投影与 `cwd` 现算（投影格先看 `state === "ready"` 的共享值，再退到行上的缓存块），两者相等、宿主不提供该投影、或读取抛错都读作「没有可去掉的前缀」，非工作树会话一个请求都不多发；探测本身报错就停在这一步，不拿另一个路径的名字去开文件。

- 预览面包屑：预览工具栏的路径按 `>` 分段显示（`~/x` 的 `~` 自己也是一段，点它列家目录，不会因为省掉前缀而看起来像工作区里的同名目录），点任一段打开该段所在目录的条目浮层。浮层里选文件把同级文件开成一个新面板，选目录则在浮层内下钻到它的子项，不关浮层也不换面板。工作区内的路径走会话的文件服务（宿主把它关在工作区内）；工作区外的绝对路径走带授权门的 `listExternal`，没有授权时浮层就地给出「授权访问此目录」按钮；这类目录列出的同级文件按绝对拼写开面板，前导 `/` 不会被当成工作区路径剥掉，授权落成按工作区的 grant 记录，与文件树行的授权按钮是同一份同意。两个通道都缺席时面包屑只作标签，不可交互，容器上写明原因；提交版本住在对象存储里，没有目录可列，永远只是标签。目录段沉为灰色的那行就是不可交互的形态，不再靠点击试错。
- 按页预览：每次只读一页、默认最多 200 行，带当前页范围、上一页 / 下一页、复制路径与重试。工作区外的绝对路径在宿主的分页读取被拒（`workspace-file/not-found` 或 `outside-workspace`）时回退文档通道整读一份，在客户端按宿主同款语义切页（1 起始、`\n` 连接、无尾换行），回退自身失败则保留原始拒绝，真被删除的文件仍读作已删除；文档通道缺席的部署不回退，行为与改造前一致。源码页由 CodeMirror 6 只读高亮；Markdown 由 `dsh-fs-markdown` 插件接管整篇编辑，未安装时回退内置分页阅读（默认阅读态、可切回源码）。内置阅读态的正文与插件接管时同宽：铺满面板，不在正文里再限一道阅读宽度。未安装插件时，内置的 Markdown 与源码正文都在 `client.preview.js` 这个懒 chunk 里，选中文件时才取，且只取一次。
- 文本高亮按语言懒加载：语言由 `dsh-text-languages` 目录包判定（`languageFor` / `matchLanguage` 直接 re-export，与编辑面同一函数实例），面板按四档顺序判定：文件名精确、glob 模式、后缀、首行（首行只在第一页提供，shebang 类无后缀文件由此命中）。14 个块覆盖 64 行：10 个单语言块（javascript / json / markdown / css / html / yaml / python / typescript / typescriptreact / javascriptreact）加 4 个批量块（batch-systems / batch-script / batch-webstyle / batch-datadoc），`vue` / `svelte` / `razor` 复用 html 块、markdown 家族五个 id 复用 markdown 块、`dockercompose` 复用 yaml 块，同块多语言只 fetch 一次。每个块自带一份 CodeMirror 与自己的语法，命中块时面板只取那一个 chunk，不取 `client.preview.js`；打开 `.py` 只下载 `client.lang-python.js`。编辑器、调色板与语言块路由来自共享源码包 `dsh-text-highlight`（评审 diff 用同一套，见它的 README）：本包只挂 `mountReadOnly` / `mountPlain`、调 `createLanguageRouter`，块入口也在那边，构建期打进本包的 `lib/client.lang-*.js`。为什么块文件不能跨包共享：宿主 chunk 契约下每个 chunk 是独立 bundle、`require.async` 只收包内相对路径，`require` 也只解析 react 系与 UI 原语，没有 `@codemirror/*`；跨 bundle 传语法扩展会在运行期抛 `multiple instances of @codemirror/state`（已用 headless Chrome 实证）。纯文本文件（`.txt`、`.log`、`LICENSE`、`Makefile` 等）由 `builtin.plaintext` 直出文本加行号，一个块都不取；未知后缀仍走 `client.preview.js` 的单色只读面，因为首行判定需要编辑器实体。块加载失败时静默回落到单色面，文档文本不变，且不缓存失败，下次打开会重试。竞态用单调令牌，应用前重新推导语言。编辑面同源：`dsh-fs-markdown` 的编辑器也从这个目录包取语言判定（`languageOf` 与 `languageFor` 是同一函数实例），并按同一块归属委派到它自己的四个可编辑块（`client.editor-langs-<block>.js`），所以同一份文件在只读面与编辑面解析成同一个语言 id、按同一个块着色。测量脚本 `node scripts/measure-highlight.mjs` 打印启动包与各块的 gzip 对照并逐条判定 M1 / M1b / M3 / M3b / M5，`--json` 出机器可读结果。
- 二进制家族：后缀落在共享格式目录里的文件不走分页，整份字节交给对应家族的渲染器——`scene3d`（glb / gltf / obj / stl / 3mf）、`raster`（tif / tiff / avif）、`cad`（dxf）。每个家族一个懒 chunk（`client.scene3d.js` / `client.raster.js` / `client.cad.js`），只在打开该家族文件时才取；入口 bundle 里没有任何引擎符号，构建会断言这一点以及每个 chunk 的 gzip 体积上限。渲染器来自 `dsh-preview-viewers`，本包只做 props 适配（见 `src/client/chunks/`）。二进制家族也跟随符号链接：宿主拒绝末端链接后，读取器拿 `locate` 给出的真实地址整份重读，工作区内的模型、图纸与图片照样能画；目标不是普通文件时走地址失败态，落在工作区外的普通文件照常跟随（工作区是作用域不是读权限墙，同一个文件按真实绝对路径本来就能读），见下一节的「错误态」。
- 内置回退的 Markdown 安全：首帧用零依赖的元素树渲染器画出标题、列表、引用、代码块与链接，chunk 到达后升级为 `react-markdown` + `remark-gfm`。两条路径都不拼 HTML 字符串，文档里的原始 HTML 只是文本（`skipHtml`）。全包唯一的 `dangerouslySetInnerHTML` 在 mermaid 图容器上，接的是 mermaid 自己序列化出的 SVG：`securityLevel: "strict"` 已让它过一遍 DOMPurify，而围栏里的定义始终是数据。
- Mermaid 图：内置阅读态里 ```mermaid 围栏渲染成 SVG。识别只看 `code` 的 `className` 是否含 `language-mermaid`（大小写不敏感），其余代码块原样渲染；`react-markdown` 会把每个围栏包进 `<pre>`，所以另有一层 `pre` 覆盖只对 mermaid 那一个解包，判断依据是子节点的类名。渲染器在独立的懒 chunk `client.mermaid.js`（gzip 约 1.53 MB，整包 mermaid 12，不裁剪图表类型），只在文档里真的出现围栏时才取；没有围栏的文档对它的请求数为 0，这一点由 `test/markdown-view.test.ts` 与 `docs/qa/261112` 的 `control` 用例各自证明。同一篇文档的多张图共用一次 chunk 加载，渲染本身串行排队（mermaid 的配置与解析器是全局的）、每次唯一 id，并在 finally 里清掉 mermaid 留在 `body` 上的临时容器。首帧与渲染中显示可选中源码，成功后换成图加可折叠源码，失败则保留源码并给出文案加 mermaid 自己的解析信息；失败不缓存，同一文档后续围栏仍会尝试。颜色不写死：渲染前从图容器的 `getComputedStyle` 取 `--fx-panel` / `--fx-text` / `--fx-border` / `--fx-accent` / `--fx-text-2` 映射成 mermaid 的 `themeVariables`，透明背景回落到 `body` 背景再回落白色；根元素的属性变化与 `prefers-color-scheme` 都会触发重新取样并重绘。边界：预览按页取文本，跨页的围栏本来就不完整，不渲染；不做缩放、平移、导出。体积与「引擎不进启动包和预览 chunk」由 `measure-highlight.mjs` 的 M6 判定。
- 多面板：一个会话一套标签栈。打开去重、新标签插在当前标签之后、关闭后回落到相邻标签；切去 Git 或聊天再回来，标签还在。关闭手势在 desktop 上走宿主的 `page.close`（⌘W）：工作台核心包住宿主的关窗口回退，当前视图有面板时改为关掉活动面板——视图不是右栏页，宿主没有别的办法知道这里能关什么；没有面板时仍由宿主关窗口，与桌面上其他位置一致。未激活的面板不卸载，只隐藏并给渲染器 `visible=false`：`scene3d` 跳过每帧绘制（rAF 链不断，切回来不重建上下文），`cad` 本就没有每帧循环，切回时补一帧重绘。
- 标签页右键：菜单三项「关闭 / 关闭其他标签页 / 关闭右侧标签页」。左右按条带的显示序判定，与打开先后无关——`closeBatch` 读的是标签栈快照里的数组序。「关闭其他」在只剩一个标签时保留条目但禁用并给出原因，「关闭右侧」在已是最右时整项省略，与宿主右侧栏自己的 tab 菜单同构。批量关闭中干净的标签立即关闭，脏标签按条带序排队逐个询问；取消只拒绝那一个面板，批次继续；「保存并关闭」等写入落盘后才移除面板。菜单复用树右键那套 `ContextMenu`：宿主 `Menu` 原语在时用它，缺原语时退化到本包自绘卡片。
- 自动定位：激活面板变化——打开、标签点击、⌘⌥ 箭头、关闭回落、从 Git 面板或地址桥跳入、切回会话——时，目录树自动展开该文件的祖先链并滚到可见；绝对路径（树外文件）没有行可对齐，跳过即可。对齐只由激活变化驱动：手动收起后激活不变就保持收起，所以不需要"自动展开"开关。
- 页键翻半屏：`PageUp` / `PageDown` 以半个视口为步长移动树光标，光标领先、视窗按最小位移跟上；步长按 `clientHeight / 2 / 行高` 现算，窗口变高就多翻几行，光标未落定时向下从第一行、向上从最后一行开始。滚动容器带 `data-page-keys="bare"`：树光标只认无修饰的那一下，全局翻页插件据此让出裸键，Shift 和弦（翻会话列表）与 Ctrl/Meta 翻页仍归全局层。
- 进入即就位：切到本视图时键盘焦点落在左侧树上，不用先点一下才能按方向键。标签栈为空的那次进入，如果工作区根目录有 README（`README` / `.md` / `.markdown` / `.mdx` / `.txt`，大小写不敏感），顺手把它打开——右栏从空白变成工作区门面，光标停在这一行上；没有 README 就只把焦点放在树上。标签栈里已经有面板时只接管焦点，不动读者已经开着的东西。嵌套的子目录 README 不算，那是读者没问的问题。
- 按会话记住树的落点：宿主切换会话标签时会卸载整个视图，已开面板由面板栈按会话保留，树自己的展开目录、键盘光标与滚动位置记在视图工厂闭包的 per-session 记录里（`view-memory.ts`），切到别的标签再回来读回原处；显式的 `path:` / `reveal:` / `enter:` 到达仍优先于记下的光标，刷新按钮收起展开并从根重读。两个会话各记各的；记录只在内存里，页面重载从工作区根开始。
- 按会话记住预览的落点：每个打开的面板在会话记录里各有一条读取位置（`previews`，按标签栈的 key 存放，所以同一路径的提交版本与工作区版本各记各的），含当前页首行与正文滚动偏移。会话切换卸载整视图再回来时，面板按记住的页重新读，正文滚回原像素；切换文件标签并不卸载面板，但 `display: none` 可能把被隐藏的滚动容器夹回 0，所以重新显示时同样恢复。翻页视为换位置：新页从顶部开始，记住的页也随之更新；记住的页在保存后越过文件末尾时退回第一页，而不是留一个空白页。滚动只记「面板可见时」的值，隐藏期间浏览器夹出来的 0 不算读者的行为；恢复期间读者滚轮、按下指针或按键，就放弃恢复，手势优先。正文的滚动容器按 `[data-preview-scroll]`、`.cm-scroller`、`.fmd-source`、`.fmd-langs-placeholder`、`.fx-plaintext`、`.fx-pre` 的顺序认，未装渲染器插件时内置阅读态用预览列本身；恢复在布局阶段先落位，等页面就绪后再用两帧确认，避免 CodeMirror 在显示后补量一次时把位置夹掉；懒挂载的编辑器由正文的 DOM 变更唤醒，后台标签不绘制帧也能接上。记录只在内存里。
- 错误态：未选会话、文件服务不可用、工作区为空、目录读失败、预览的删除 / 无权限 / 断链 / 非文本 / 超上限各有文案与恢复动作。面板切回标签时若上一次落在失败态，会自己重试一次再定态，停摆的旧结果不会一直挂在屏上。指向普通文件的符号链接不算错误：预览跟随链接读取目标，路径栏在链接路径后标出真实地址，复制路径也拿的是真实地址；目标是工作区外的普通文件同样跟随，宿主 `locate` 只把 `outsideWorkspace` 作为事实回报，不拿它当拒绝。断链与指向目录的链接不是笼统的读取失败：失败块写出地址与目标种类。目录链接的地址是真实目标，可以「打开目标目录」；断链的地址是链接自身（fs 面没有 readlink，真实目标无从得知），只给「复制链接路径」与「在文件管理器显示链接所在目录」。按部署能力还提供「复制目标路径」，二进制家族面也至少保留复制这一颗。这里没有「重试」：判断是纯函数，重试只会拿同一份事实再问一遍，能改变结果的是读者补上目标或换一个地址。动作清单由宿主半用共享包 `dsh-fs-address` 算好随 `locate` 下发，面板只决定这颗按钮在本部署有没有入口。
- 打开即聚焦：从文件面板之外发起的打开（命令面板的 `⌘↵`、Git 面板跳转、地址桥）把键盘交给文件正文，落点是 `.fx-preview-body`（可编辑面则交给编辑器），不再留在 `body` 上；这类请求若指向工作区外的绝对路径，树里没有对应行，光标会被清空，不会停在上一次停留的那一行上。
- 跨面板跳转：接受 `openView("fs-explorer", "path:<工作区相对路径>:<行号>")`，Git 变更面板点文件即按这个格式跳过来并打开对应行。工作区外的文件走 `abs:<绝对路径>:<行号>`：绝对路径不剥前导 `/`，树里没有对应行所以跳过 reveal，读取仍交给 `workspaceFiles.read(sessionId, 绝对路径)`（宿主明确接受绝对路径）。提交详情里的文件行走 `git:<hash>:<line>:<path>`：行号段必填，路径取剩余全部内容；面板按 `(revision, path)` 建标签，同一路径在不同提交下各占一条标签，标签带短哈希。提交版本的二进制家族文件显示“提交版本的二进制预览暂不支持”，不会读工作区当前文件；文本文件走 `pageOnly` 那三张内置脸（Markdown 的 GFM、纯文本、源码），所以一份从提交打开的 README 会正常渲染表格，而不是退成管道符段落。会自己开草稿或读字节的插件渲染器（`dsh-fs-markdown` 的编辑器面、二进制家族）在这一模式下不参与，因为它们的真源是工作区而不是提交对象。第四种拼写 `reveal:<工作区相对路径>` 只要光标、不要面板：展开祖先链并逐级读 listing，把树光标选到该行，目录则同时展开，但不 `stack.open`。侧边栏的目录引用用它（正文里的目录引用走下一句的 `enter:`），因为把目录当面板打开会用一个空标签页换掉读者正在看的东西。`reveal:` 只认工作区相对路径，不解析行号段（光标停在行上，没有行内位置可言），也不支持绝对路径。第五种拼写 `enter:<路径>` 是目录入口：像 `reveal:` 一样展开并选中该目录，再打开它自己的首页——按 `README.md` / `README.MD` 等 README 变体、`index.md`、`index.markdown` 的顺序取第一个存在的普通文件；目录里没有首页就等价于 `reveal:`，不凭空 `stack.open` 任何东西。首页只在目录 listing 落地后才开，慢目录不会先闪一个空标签。绝对拼写（前导 `/`、盘符、UNC）保留原样传进来，视图先用 `workspaceFiles.list` 把它归一成工作区相对路径再走同一套展开；宿主只列工作区内的路径，工作区外的绝对目录落空，不再回头试工作区拼写。视图挂载时的到达手势（自动打开工作区根 README）在收到 `enter:` 时被抑制，否则读者会先看到根 README 再被换掉。
- 地址桥：宿主原生打开面（聊天里的文件链接、工具行的 `file:line`、`@` 引用、present 卡片）都经 `ctx.sidebarRight.openResource(address)`。
- 先认领那次调用，再谈 tab：只认领 tab 时宿主会先把右侧栏打开、挂上转发 tab，转发完再自关，读到的是一次点击弹出预览面板又打开文件面板两个面。本包因此把 `sidebarRight.openResource` 本身接过来：地址属于当前会话、后缀在允许清单内、且工作台接过 focus 时直接切视图并返回，宿主的打开函数根本不会被调用，右侧栏不闪；工作台没接（宿主更旧或缺 seam）或格式归宿主（Office、csv 等）时才原样调回宿主。接法与还原都记账：只在原位仍是自己那个函数时才把宿主的方法放回去，重复 apply 不会把旧包装器复活。
- 转发 tab 仍然保留，作为不经这个服务的打开路径（宿主恢复历史 tab 等）的兜底。本包在 `sidebarRightTabs` 注册一个「转发 tab」（`dsh-fs-explorer:bridge`，`dsh-resource://file/**`，extension 档），正文把 `dsh-resource://file/session/<sid>/<path>` 转成上面的 focus、切到本视图并自关，所以这些入口最终落在同一套树、标签栈与家族渲染器里。认领范围是允许清单：共享格式目录的家族后缀 + 文本后缀 + 无后缀白名单（Makefile / Dockerfile / LICENSE / README / CHANGELOG），宿主更强的后缀（Office、csv 等）即使出现在清单里也不认领，留给内置预览。会话不一致时保留 tab 并打一条诊断，绝不把别的会话的文件开进当前视图。
- 树列可整栏收起：搜索条右端的「«」收起，树原位留下一条窄轨放「»」展开；引用 chip 的 `reveal:` / `enter:` 落进来时若树是收起的会先自动展开再选行，不然选中的是一行谁也看不见的行。收起与否按工作区记在 `localStorage`（`dsh-fs-explorer.sidebar-collapsed.<仓库根绝对路径>`，取自 Git 快照的 `root`，非仓库工作区落到无仓库桶），另一个工作区的树不受影响；快照未就绪时的点击只改屏幕不落盘，等仓库根到达再补写进正确的桶。
- 面板级搜索（树）：头部放大镜打开搜索条，只搜当前面板、不碰命令面板的全局入口。主路径走宿主的 `remote.fileReferences.list(agentId, query, signal)` 工作区模糊索引——与 `⌘P`、`@` 补全同源，所以能搜到从未展开过的深目录；结果行是扁平列表，名字后面跟一条变暗的目录前缀，方向键在结果间移动、回车打开文件并展开祖先链、`Esc` 清空并把键盘交还树。搜索条放在 `.fx-tree-pane` 内、`.fx-scroll` 之外：滚动容器上挂着树的键盘处理（含同级前缀跳转），输入框若嵌进去，每个字母都会被前缀跳转吃掉。宿主没挂 `fileReferences` 时退化为「只在已加载的目录里按名字过滤」并在搜索条上标出范围（`索引` / `已加载`），不报错也不空白；降级找的是已读过的目录台账而非当前可见行，否则大仓里几乎永远搜不到。
- 面板级搜索（预览）：工具栏的「查找」在预览正文里查找，命中计数写作「本页 n/m」或「全文 n/m」。搜什么、怎么选中、覆盖多大，都由正文自己声明：能给出自身文本与选区的渲染器通过正文 props 的 `find` 通道发布 `{ scope, text, select, clear }`（`dsh-fs-markdown` 的编辑器面发布 `scope: "document"`，所以计数说「全文」，`PREVIEW_MAX_LINES = 200` 的分页不约束它），偏移与选区同源；定位不夺焦是这些自带编辑器实现的保证，不是通道契约，第三方源若在 `select` 里 focus 就会夺焦。没有发布的正文（内置 Markdown 回退面、纯文本 `<pre>`）回退到读渲染后的文本节点，那类正文把整段文本都渲染在 DOM 里，计数说「本页」；虚拟化编辑器必须发布源，否则只搜得到视口附近渲染过的行。查找条因此只存「第几个命中」，映射留给各自的 provider。搜索不改文档、不产生草稿变更。
- 焦点有两个来源：宿主经 `openView` 交下来的 `viewRequest`，以及 `workbench.viewFocus` 队列。后者给"宿主没交出 focus 能力"的调用方（如命令面板 `⌘↵` 与地址桥）用：视图挂载时取走等待的请求，挂载后收到新请求也立刻消费，所以懒挂载不会丢目标。地址桥先入队再切换：宿主回退到自己的视图切换器时不携带 focus，队列是那条路上唯一的通道。

## 渲染器注册

客户端半边用 `ctx.provide("fsExplorer", service)` 暴露渲染器注册表，别的插件注入 `fsExplorer` 后调用 `registerRenderer(contribution)` 就能接管一类文件的正文，返回的注销函数把它摘掉。contribution 声明 `id`、`label`、`match`（`extensions` 后缀与 `families` 家族，任一命中即候选，两者都不写就是兜底）、`priority` 与懒加载的 `load()`；`load()` 解析出 `{ Body }`，正文拿到的 props 含 `path`、`sessionId`、`files`、`t`、`visible`、`mode`、`find`、`follow`、`media`，文字路径还会带上当前页 `page`。

```ts
const off = ctx.fsExplorer.registerRenderer({
  id: "markdown",
  label: "Markdown",
  match: { extensions: [".md", ".markdown"] },
  priority: 10,
  load: async () => ({ Body: MarkdownBody, renderer: "markdown" }),
});
```

`find` 是预览查找的反向通道。正文拥有自己的文本与选区时（`dsh-fs-markdown` 的编辑器面），调 `find.register({ scope, text, select, clear })` 把搜索文本、覆盖范围与选中手势交给查找条，卸载时 `register(null)` 撤销；`text` 的偏移必须就是 `select` 的坐标系（编辑器面用 CM6 文档位置，CRLF 文件也不能拿 `\r\n` 拼字符串），查找条只负责匹配与序号，偏移语义留在正文自己的空间里。`scope` 缺省是 `page`，`document` 让计数改说「全文」。正文在查找过程中改了文本（用户输入或外部 reload）时调 `find.invalidate?.()` 只要重新计数、不要重新定位，否则会把人正在编辑的光标拽走。不注册的正文由查找条读渲染后的文本节点，那适合非虚拟化的回退面：虚拟化编辑器只把视口附近的行放进 DOM，不注册就只搜得到屏幕上渲染过的那一段。

服务同时暴露 `version`（契约版本，当前 `1`）与 `documents` 草稿存储：需要整篇文档的渲染器用 `documents.acquire(sessionId, path)` 复用同一份内存草稿，保存的版本守卫也由那份会话统一实现（`dsh-fs-markdown` 就是这么接的）。`documents` 是可选的，旧版客户端半边没有它，渲染器要按「通道不可用」降级而不是崩溃。

`media(target)` 是同一套解析顺序上的字节通道，给需要画图片的正文用：它返回 `{ data, mime }`，路径按「文档所在目录优先，再工作区根」探查，后缀必须在图片家族的 MIME 表里（表来自 `dsh-preview-viewers/image.ts`），远程地址一律不读——打开文档不该对外发请求。URL 的创建与释放留在正文自己手里（它在懒 chunk 里，入口包不该沾 object-URL 的管道，build 会断言入口包不含 `createObjectURL`）。每个面板一个 resolver，同一地址读一次就缓存。

`follow(target)` 是「打开正文里写着的这个东西」的反向通道。正文只负责说指针下面是哪个名字——链接的目的地、行内代码的文本——名字是什么意思由面板解释：面板持有文件服务与面板栈，正文两样都没有。解析顺序固定，也是人写链接时的想法：相对路径先按**本文档所在目录**拼，再按工作区根拼；`/` 开头先按工作区根、再按文件系统绝对路径；Windows 盘符与 UNC 直接当绝对路径；`~` 这一层展开不了，直接忽略。候选按顺序用 `files.list` 探父目录，第一个被确认的才打开——文件进面板栈（绝对路径走 `absolute` 面板），目录进文件树（展开并考虑首页），`http(s)` / `mailto` 交给 `window.open` 由宿主路由到系统浏览器。一个都没确认就什么都不做：跟着一个猜出来的路径开空面板，比不跟更糟。基准始终是**写这句话的文档**，不是面板当前显示的文件——两者只在跟过一条链接之后才分叉。`follow` 在面板挂在视图之外（探针、独立挂载）时不提供，正文据此不挂手势，免得许诺一次点不动的手势。内置的 GFM 阅读器不用它：它是本包自己的代码，链接由宿主渲染。

正文若自带滚动容器，给滚动元素加 `data-preview-scroll` 属性，面板会把它当作读取位置的落点，在切会话、切标签回来时恢复；不标也可以，CodeMirror 的 `.cm-scroller` 与内置的 `.fx-pre` / `.fx-plaintext` 已在默认选择器里，只有自定义容器才需要这个属性。属性要落在真正滚动的那一层，不是它的外壳。

选择是同步纯函数：后缀按小写含点比较，家族走 `familyOf`，命中多条时 `priority` 大者胜、同优先级按 id 字典序，只有胜出者会被 `load()`。查询可以带 `pageOnly`：它只接受声明了 `pageOnly: true` 的贡献，也就是只画面板已持有文本的渲染器；提交版本面板用它把「会去读工作区文档或字节」的插件挡在外面，同时保留内置 Markdown 的 GFM、纯文本与源码三张脸。重复 id 保留先注册者并报告一次。内置的 Markdown、源码与三个二进制家族就在同一张表里（`builtin.markdown`、`builtin.source` 与 `builtin.family.*`，源码是 priority -1000 的兜底），所以没装任何渲染器插件时行为不变；没有候选或 `load()` 失败时回到内置的降级正文（Markdown 走零依赖元素树、源码走纯文本、家族显示失败块）。引擎仍然只在选中文件时才取，入口 bundle 里没有编辑器或引擎符号。

## 引用文件与目录

树行右键菜单与页签右键菜单各有一行「引用到输入框」，把该路径作为结构化 chip 插进当前会话的输入框。

- 拼写：chip 显示文件名或目录名；草稿文本与发送给模型的文本都是 `@<工作区相对路径>`，目录带尾斜杠（`@src/client/`）。这里刻意复用宿主自己的 `@` 文件引用语义：模型按文件引用理解它，发送后的气泡也由宿主规则画成文件 chip，本包不需要注册 `UserText` 规则。chip 的 `appearance` 是 `file` / `folder`，这是文件与目录在输入框里唯一的区别。
- 路径规范化：反斜杠转 `/`、去 `./` 前缀、去首尾 `/`，所以 Windows 分隔符与绝对写法都不会漏进草稿。`@` 开头是允许的（就是宿主语义），`/` 开头与 `dsh-session:` 开头仍然禁止。
- 写入是双通道：span 只从槽位 props 的 `captureInsertion()` 取（detect 坐标加 `draftRev`，`InputState.draft.length` 是 clipboard 长度，草稿里有 chip 时两者不等），chip 走 `conversation.input.for(sessions.scope(id)).insertReference(...)`。`insertReference` 对过期 revision 是静默 `false` 而不是抛错，所以失败后用新 span 重试一次，仍失败降级 `insertText(clipboardText)`（此时给一条提示，因为结果不是 chip），再失败给 notice 与 console，不抛错。
- source 名 `lionad.fs`，trigger `@`，`showGroupTitle: false`，`candidates()` 恒返回空数组：它只做发送时的身份，不参与 `@` 菜单（那个菜单是宿主的文件引用）。发送时宿主按 source 名找 `codec.serialize`，找不到就拒绝发送并保留草稿，所以 chip 与 source 必须同包同版本发行。chip 的 `ref` 是 JSON（`path` / `label` / `kind`），`codec.serialize` 从它重建文本；解析失败回退 `@<ref>` 而不抛错，否则一颗坏 chip 会让整条草稿发不出去。
- 点击 chip：跳到文件视图并把树光标放到该路径（目录即聚焦该目录行，不打开面板）。source 的 `openReference` 把 `ref` 解析成 `reveal:<工作区相对路径>` 再交给工作台：先走会话寻址的 `views.open`，它不可用时先把 focus 排进 `viewFocus` 队列再切视图（视图懒挂载，队列必须早于切换），切换没落地就把排队的 focus 撤回，免得下一次无关挂载把树挪走。拿不到会话、会话不匹配、`ref` 坏掉或归一化后路径为空、宿主没有切换能力时返回 `false`，点击退回编辑器默认手势。
- 菜单行禁用条件：没有会话、宿主没给输入面、facade 没有 `insertReference` 时 `disabled` 并给原因。缺 `inputTriggers` 不禁用：source 不注册只影响发送时的序列化，插入本身仍会降级成纯文本。空白区（没有行）不出现该行。
- 页签边界：页签路径是工作区外的绝对路径（`absolute`）或提交版本（`revision` 非空）时禁用并给专门原因。两者都不是工作区路径，`@<path>` 会让模型去找一个在工作区里不存在的东西；同时成立时按 `revision` 报，因为它是更具体的那条。页签的目录/文件判定查已加载的树层级，查不到按文件处理。
- 兼容边界：结构化引用面（`insertReference` / `InputTriggerSource` / `codec`）从宿主 0.2.0-rc.2 就有，`engines.dsh` 地板不用抬。`inputTriggers`、`sessions`、`conversation` 都是软探测，缺任何一个都只降级不报错。插件被卸载后草稿里留下的 chip 发不出去，这是可恢复状态（删掉 chip 即可发），不是数据损坏。

### 引用选区行（行锚）

预览正文的右键菜单顶部另有一行「引用到输入框」，把当前选区按行锚插进会话，与上面的整路径引用是两条独立的行：

- 拼写：`@<工作区相对路径>#L<a>-L<b>`（区间）或 `@<工作区相对路径>#L<n>`（光标无选区时单行）。菜单行的标签随选区实时写作「引用到输入框 L<a>-L<b>」/「L<n>」。行号是 1-based 的整篇文档行号：只读分页面把页内选区加上页首行偏移换算成整篇行号，编辑面持整份文件、无偏移。
- 行锚口径：选区终点恰好落在某行起点时算到上一行为止（半开区间），与 `dsh-text-highlight` 只读面上报的行事实一致，免得「选到第 7 行开头」被报成含第 7 行。
- 菜单其余行按面而定：只读源码面是「复制 / 全选」（没有粘贴，文档只读）；`dsh-fs-markdown` 编辑面是「复制 / 粘贴 / 全选」。菜单复用树右键那套 `ContextMenu`（宿主 `Menu` 原语在时用它，缺原语退化本包自绘卡片）。
- 通道分工与查找一致：正文拥有选区，面板拥有输入框与菜单。只读面经 `dsh-text-highlight` 的可选 `quote` option 上报右键（见它的 README）；编辑面经 `dsh-fs-markdown` 的 `quote` 通道发布 `QuoteSourceFace`。正文独立挂载、没有面板输入框时保留原生右键菜单。
- 点击行锚 chip 回跳：切到文件视图、打开该文件并恢复选区。只读分页面先翻到行锚所在页，再把整篇行号夹回页内偏移恢复选区（`revealLines`）；编辑面直接在整篇文档上恢复。路径不存在或行号越界时夹到有效范围，不抛错。

## 图片批注

图片预览工具栏在「复制路径」左侧多一个「编辑」入口，进入一张覆盖在图片上的批注面，把标注后的整图导出成 PNG 并引用进会话。入口只对可编辑的图片 MIME 出现（png / jpeg / webp / gif / bmp / x-icon）；svg 不在表内，没有编辑入口。

- 五种工具：形状（矩形 / 椭圆 / 直线，可填充、线型、粗细、圆角、颜色）、铅笔（线型、粗细、颜色）、箭头（线型、粗细、颜色）、文本（字号、颜色）、序号（字号、颜色）。每个工具的二级配置独立记忆，配置 popover 随当前工具只显示相关字段。
- 不可变操作模型：每一笔是一条不可变 op，画布是 op 列表的重放结果，不在像素上就地改。撤销 / 重做（`⌘Z` / `⌘Y`，也认 `Ctrl`；焦点在输入框 / 文本域时让给原生，焦点不在批注面内时交还宿主）按 op 栈回放；已落定的笔画不能再选中或拖动，点它不产生新 op。序号下一条恒为当前最大序号 +1（撤销后重画也按现存最大序号续），编号半径取字号的 0.75、白色数字写在工具色圆底上。
- 几何：画布背板按图片自然分辨率开（导出即原尺寸），显示用 contain 矩形 letterbox 适配预览框，指针坐标按同一 contain 矩形反算回自然坐标，所以落点与导出像素精确对齐，缩放预览框不改标注位置。
- 原生拖拽拒斥：letterbox 留白属于 img 盒子、canvas 又是 replaced element，两者默认都是浏览器图片拖拽源；编辑态给 img 与 canvas 同时挂 `draggable={false}` 与 `onDragStart` preventDefault，留白上按下拖动不再拖出鬼影、也不吞笔画手势。只挂这两个元素而不挂整个舞台，文本域里的文字拖选保留。
- 像素上限：自然宽 × 高超过 4000 万（`MAX_PIXELS = 40_000_000`，严格大于）时拒绝进入编辑，提示「图片超过 4000 万像素，无法进入编辑」；恰好 4000 万可编辑。动图（gif）按首帧编辑，批注面给出「动图按首帧编辑」提示。
- 完成：把照片与笔画在自然分辨率下合成一张 PNG，经 host 半落到全局 tmp 目录 `~/.data/dsh-fs-explorer/tmp/<净化基名>-<YYMMDD-HHmmss>.png`（刻意不用 `os.tmpdir()`，macOS 会定期清它），把绝对路径写进剪贴板并以 `@<绝对路径>` chip 插进会话，然后退出编辑面。原图不被改写。保存失败给「标注保存失败」提示，不静默丢图。
- 工具与配置记忆：最近一次用的工具与各工具样式存全局 `localStorage` 的 `dsh-fs-explorer:annotate:v1`，跨工作区共享（序号计数是场景状态，不进记忆，每次进入编辑从现存 op 重算）。

## 快捷键

| 动作 | 键 | 说明 |
| --- | --- | --- |
| 下一个 / 上一个面板 | `⌘⌥↓` / `⌘⌥↑` | 面板内生效，循环；输入框聚焦时不抢 |
| 关闭当前面板 | `⌘W` / `Ctrl+W` | desktop 上 ⌘W 是宿主的「关闭页面」命令，工作台在它退到关窗口之前认领手势（脏草稿仍先问保存还是放弃）；Ctrl+W 是面板内的兜底键。web 上两者都由浏览器先接管，请用标签上的关闭按钮 |
| 焦点回输入框 | `Esc` | 有弹窗时让给弹窗，不 preventDefault |
| 标签间移动 / 关闭 | `←` `→` / `Delete` | 焦点在标签栏时生效 |
| 同级前缀跳转 | 连续字符 | 焦点在目录上时搜它已展开的直接子级，在文件上时搜同级；快速连按累加成前缀（`docs` 命中 `docs(.*)`），停顿后再按同一字符循环下一个。命中文件即打开预览，命中目录只移光标 |
| 搜索面板（树） | 头部放大镜 | 打开搜索条；`↑` `↓` 走结果、`↵` 打开、`Esc` 退出并把焦点交还树 |
| 预览查找 | 工具栏「查找」 | 焦点留在输入框；`↵` / `⇧↵` 循环到下一个 / 上一个命中（到末尾绕回开头，反向同理），`Esc` 关闭 |
| 钻入 / 返回 | `→` / `←` | `→` 展开当前目录并把光标落到它的第一项，已展开时直接进入第一项；`←` 收起已展开的目录且光标留在该目录上，否则回到父级。右侧已打开的文件不参与这两次移动 |

`⌘O` 刻意不绑：宿主 `workspace.add` 占着它，抢走文件选择器比没有快捷键更糟。

## 已知边界

- 右键「添加书签」支持多级组：选择器从根目录开始逐层进入，每层都能「添加到这里」或「新建组…」，空组同样可用。书签行右侧的 `⋯` 提供重命名、移除、上移 / 下移与「移到组…」；顶层 chip 可拖拽重排，数组顺序即显示顺序。
- 书签栏在文件面板头部的中段（`.fx-scope` 与项数之间）：顶层按 `tree.roots` 的数组顺序渲染，不按创建时间重排。点文件书签打开它，点目录书签展开祖先链、读取缺失层并把光标落到该目录。书签组悬浮或聚焦弹出浮层，组可以任意嵌套（宿主 `Menu` 只展开一级，所以这里自绘浮层）；浮层用 `position: fixed` 按 chip 的 rect 定位，避开 `.fx-root` 的 `overflow: hidden`，关闭有 120ms 宽限，指针从 chip 移到卡片不会闪断。
- 书签走宿主 `storageDomain`（领域 `dsh_fs_explorer`，表 `bookmarks`，键是工作区 realpath），所以同一工作区的多个会话共享一份，不同工作区互不污染，也不会脏 `git status`。宿主没有这个服务时（或调用失败时）回退到 `localStorage` 的 `dsh-fs-explorer.bookmarks.<sessionId>`，不报错也不丢内存里的书签；两者都不可用时静默降级为空树。
- 目录列表由宿主按 `maxEntries` 截断，DSH 默认 2000 项（profile 可调，调到 4000 就按 4000 截断）。面板显示宿主回报的实际截断数，不写死数字，也不提供"继续加载"。
- 标签栈没有淘汰、也没有上限：打开过的文件会一直留在标签栏，直到手动关闭或换会话。
- 文本按页读，家族文件整份读。家族文件超过宿主的 `maxFileBytes` 时按"超上限"失败，不会拿到半份字节去解码；不属于三个家族、又不是 UTF-8 文本的文件仍落到"不是文本文件"，无权限、文件已删除同样落到对应错误态。宿主的 `workspaceFiles.read` 拒绝末端符号链接，预览改走本包的 `locate`：链接解析成工作区内的普通文件时按真实路径重读，二进制家族同样如此；越出工作区的目标不跟随，失败块说明它指向工作区外。断链与指向目录的链接落进带地址、目标种类与恢复动作的错误态，断链给的是链接自身的路径，不再只剩一句链接不可读。
- 提交版本只支持文本预览。提交里的二进制文件（包括家族后缀）显示“提交版本的二进制预览暂不支持”，子模块显示不可预览，两者都不回退到工作区当前版本。删除的文件读第一父版本并在面板顶部标注。
- 部署只挂了 `workspaceFiles.list` 而没有 `read` 时，树正常、文本预览显示"预览不可用"；没有 `readBytes` 时家族文件显示同一句，文本预览不受影响。两者是各自独立的可选方法。
- 状态着色依赖 `remote.gitExplorer`；没有它时整棵树无颜色、头部显示"无状态"，不影响浏览。
- 树搜索的降级路径只看已加载过的目录，范围严格小于工作区；搜索条上的 `索引` / `已加载` 是唯一能区分这两种答案的地方。索引缺席是合法的部署形态（`fileReferences` 是可选命名空间），不弹错误。
- 预览查找的计数范围由正文自己声明的 `scope` 决定，计数条会写明「本页」还是「全文」：`dsh-fs-markdown` 的编辑器面搜整份文档，翻页器的 `PREVIEW_MAX_LINES = 200` 不约束它；内置只读源码面与回退面说「本页」，翻页后计数重算，第几个命中不跨页保留。内置只读源码面（没有 `drawSelection`、`editable = false`）在失焦时 dispatch 的选区不会写进 DOM，跳转有计数但看不到高亮。二进制家族（`scene3d` / `raster` / `cad`）没有文本面，不显示查找按钮。
- 每个打开的 3D / CAD 面板各持有一个 WebGL 上下文，隐藏只暂停绘制、不释放上下文。浏览器对同时存在的上下文有上限（常见约 16 个，超了丢最旧的），本包不做淘汰，所以同时开很多模型面板仍可能把更早的面板顶掉。
- 忽略项不参与变更计数与徽标：灰显是「git 忽略」这一事实，不是工作区变更状态，所以忽略行不带状态字母、也不计入目录的变更数。
- 隐藏态下，一个目录的子项若全是忽略项，目录行下面显示「已隐藏 N 个忽略项」，而不是「空目录」：读者是自己把它们藏起来的，说成空目录会误导。
- 忽略信息不随文件系统变化自动刷新：新建或删掉一个被忽略的文件不会自己出现在清单里，走头部刷新重新取。清单只在切换会话、刷新或重挂载时拉取。
- `workbench.viewFocus` 队列按视图 id 存一条请求，没有会话维度：请求入队后、目标视图挂载前若切换了会话，这条 focus 会被新会话的视图取走。目前只在切视图与切会话几乎同时发生时可见。
- 右键菜单的「在 Finder 中显示」只在 host 半能 spawn 时可用：headless Linux（没有 `DISPLAY` / `WAYLAND_DISPLAY` 且不是 WSL）没有文件管理器，该项禁用并给出原因。web 部署同样走本包 host 半，因为它在读者自己的机器上；宿主 session 命名空间的 `openWorkspacePath` 在 web 上是关掉的，所以这里不依赖它。
- 「复制绝对路径」需要 host 半先回答 `info`；通道缺席或 `info` 失败时该项禁用并说明原因，相对路径不受影响（它就是行自己的路径）。
- 新建文件夹没有 `mkdir` 抽象可用：host 半写一个 `.dsh-mkdir-<uuid>` 哨兵文件（`fs-local` 的原子写会递归建父目录），再把它删掉，目录作为哨兵的父目录留下来。后端没有 `deleteFile` 时整项答 `unsupported` 而不是留一个哨兵在树里。哨兵删不掉时返回 `io-error` 并在 message 里带上它的绝对路径。
- 名称校验在两侧都做：卡片给即时反馈，host 端再判一次（trim 后非空、不是 `.` / `..`、不含 `/` `\` NUL、≤ 200 字符）。扩展名不参与判断，`Makefile` 与 `a.md` 都是原样创建。
- 新建只做空文件与空目录，不做重命名、删除或移动已有条目。
- 需要一个已选择的会话；没有会话时显示"请先选择会话"。
- "进入即就位"只在挂载后认领一次：之后刷新目录、展开别的目录都不会把光标拽回来。有弹窗开着（`aria-modal` / `dialog[open]` / `data-dsh-modal`）时整个动作让路且不消耗这次认领，但要到行数据或标签栈下一次变化才会重试——弹窗把输入权交还给了它的触发点，那之后焦点归宿主管。认领读的是标签栈的实时快照而不是本次渲染的：宿主经 `viewRequest` 或 `workbench.viewFocus` 交下来的目标已经落栈时，读者要看的就是那个文件，不会被 README 抢走。

## 验证

判据脚本以仓库根为 cwd：

```sh
node .nsl/chain/accept-s4-fs-tree.mjs     # 树形状、真实目录名称集合、截断状态、图标、行窗口
node .nsl/chain/accept-s5-fs-status.mjs   # 手写 porcelain v2（rename/空格/中文）独立 oracle、徽标映射
node .nsl/chain/accept-s6-fs-preview.mjs  # 分页 offset/limit、Markdown 无 raw HTML、懒 chunk
node .nsl/chain/accept-s7-fs-panels.mjs   # 面板状态机、键位表、Esc 交还焦点、viewRequest
```

单包：`pnpm --filter dsh-fs-explorer test`（836 用例）、`typecheck`、`build`。

`lib/` 是提交进仓库的构建产物，profile 安装态不跑构建，所以改源码后必须重跑 `build`。陈旧的 `lib/` 会让插件在宿主里激活失败，而单插件激活失败会连带整个 Web 端启动中断。`pnpm --filter dsh-fs-explorer check:lib` 把这件事变成可自动判定的门（构建到内存后与磁盘 `lib/` 逐文件比对字节，不一致即失败，且不会删除 `lib/`），`test` 已经前置调用它。

## 第三方组件

`lib/` 里的家族 chunk 打包了五个第三方库：three.js（MIT）、utif（MIT）、dxf-viewer（MPL-2.0）、Google Draco（Apache-2.0）、pdf.js（Apache-2.0）。完整许可文本与源码地址见 [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md)。本包自身是 MIT。

## 结构

`model.ts`（树、排序、图标、行窗口）、`panels.ts`（标签栈与会话注册表）、`preview.ts`（分页、家族判定与失败归类）、`status.ts`（porcelain 解析）都是无 DOM 的纯逻辑，判据脚本直接在 Node 里驱动；`font-scale.ts` 把宿主字号轴、行高换算与 React 订阅收在一处；`view.tsx` 只做装配与宿主 seam；`wire.ts` 把直接服务与 Remote 载体两种数据面收窄成同一张脸（分页的 `read` 与整份的 `readBytes`）；`find.ts`（页内命中与文本布局）与 `tree-search.ts`（索引解析、结果行与降级过滤）是无 DOM 的纯逻辑，`find-surface.ts` 把编辑器与 DOM 两种 reveal 各自封装成一个 `FindSurface`；`context-menu.ts` 是右键菜单的纯函数（行、空白、能力、绝对路径、新建目标目录、远端链接 → 菜单项），`remote-url.ts` 是远端地址的纯转换（remote URL 归一化、provider 表、ref 与路径编码），`context-menu-view.tsx` 只负责把它画成宿主 `Menu` 或自有卡片，`name-prompt.tsx` 是新建的名称卡片与它的纯校验，`platform.ts` 捕获 loader 的 `require` 并解析 UI 原语，`workspace-face.ts` 是 `fsExplorerWorkspace` 的客户端脸（裸 RPC + 结果折叠）；`ignored.ts` 是忽略索引与祖先判定（`indexIgnoredPaths` / `isIgnoredPath`，按段向上回查而不是字符串前缀，因为 `--directory` 把整目录折叠成一条、子项不会单独列出），host 半的 `host/ignored.ts` 是忽略清单端点与 argv-only 的 git runner；`preview-chunk.ts` 是两条懒路由的唯一名字表（语言块部分委托给 `dsh-text-highlight` 的 router），`chunks/` 下的三个入口只做共享渲染器的 props 适配。
