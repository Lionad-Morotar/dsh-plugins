# CONTEXT.md

领域术语表与架构决策记录（ADR）布局。消费规则：代理在读写本仓库时，术语以本表口径为准；新增领域概念或做出可逆性低的架构决策时，在本文件追加词条或 ADR 小节，而不是散落进代码注释。

## 领域术语表

| 术语 | 含义 |
| --- | --- |
| DSH | DeepSeek Harness，运行时宿主；插件以 Loader row 形式挂进其 web 客户端或 TUI |
| profile | DSH 的用户配置目录形态（如 `~/.dsh/profiles/desktop`、`web`、`dsh-tui`），经 `dsh plugin --profile <name> install` 安装插件 |
| Loader row | DSH 配置中声明插件启用的一条记录；`cordis.patch.yml` 以 insert 方式注入 |
| cordis.patch.yml | 各插件包自带的 patch 文件，向 profile 的 patch 数组追加 Loader row；顶层必须是 YAML 数组 |
| host 半边 / client 半边 | 插件按运行环境切分的两半：host 跑在 DSH 进程（Node），client 跑在 web 客户端浏览器。皮肤与 dsh-jump 有两半（host 为空壳）；dsh-slash-commands 两半都有——TUI 只装 host，web 与 desktop 同时装 host 与 client |
| ModuleLoader 工厂 | web 客户端半边的加载契约：`window.__ModuleLoader__.load({id, factory})`，`id` 必须等于包名，factory 返回 `{name, inject, apply}` |
| 皮肤（skin） | 替换 DSH 客户端工作区背景/配色的 UI 插件；`skin.json` 描述皮肤元数据 |
| 场景（scene） | ascii.rest 的一个 ASCII 图形作品；皮肤内置 34 个场景，可在设置页切换 |
| 场景目录（catalog） | `ascii-rest-scenes` 生成的场景元数据集合（`catalog.generated.ts`，脚本产物勿手改） |
| cover 取景 | 从场景 ASCII 中裁选背景窗口的几何逻辑（`cover.ts`） |
| 墨水-纸色（ink-on-paper） | 皮肤调色板模型：亮主题=深墨浅纸，暗主题反转（`palette.ts`） |
| 设置归一化 | 用户 GUI 调参到内部 options 的规范化（`options.ts`） |
| lil-gui | 设置面板调参控件库 |
| 跳跃模式（jump mode） | dsh-jump 的激活态：视口内可交互元素各得一个 label，按键命中即执行。分点击模式与聚焦模式，各自绑一个可改的组合键（默认 Cmd+H / Cmd+U，非 Mac 为 Ctrl+H / Ctrl+U） |
| label / hint | jump 模式给候选元素打的键盘徽标。按本轮候选数一次性定长度：≤9 单键 `a s d f g h j k l`、≤81 两键、≤729 三键。同轮恒等长，否则短 label 会吞掉长 label 的首字符 |
| 候选（candidate） | 由 `candidateSelector` 枚举出的可标注元素，激活时快照一次。三族：原生控件与 `[tabindex]`、Harness 实际渲染的可激活 ARIA widget 角色（`config.ts` 的 `ACTIVATABLE_ROLES`，不含 `row`/`columnheader`/`gridcell` 这类结构角色）、可编辑宿主与 `[role=textbox]`/`[role=searchbox]` |
| 激活语义（activation） | label 命中后执行哪种动作，由目标而非按键模式决定：文本输入面 focus 并把光标折叠到末尾，其余控件派发真实鼠标序列。依据是合成鼠标事件不可信、浏览器不为其执行聚焦默认动作，而 focus 又不让按钮产生行为 |
| 一轮（round） | dsh-slash-commands 的复制单位：一次完整交流，取该轮最后一条非空正文回复；同轮内的注入消息（文件变更通知、技能正文、cron 通知）不算发言 |
| 半屏翻页（half page） | 一次 PageUp/PageDown 的位移口径：视口高度的一半。整屏翻页两屏之间没有共用行，读者会丢失阅读锚点；半屏恒定保留上一屏的一半内容 |
| 端别归属（surface gate） | 同一条命令是否在某端注册。判据取能力而非 profile 名：`/copy` 需要终端（探 `tuiPluginHost` 与 `tuiToast`），`/rename` 只需要命令注册表，`/resume` 需要客户端导航服务（`uiWorkspace`）因此只存在于 client 半边 |
| 剪贴板三路（native / tmux-buffer / osc52） | dsh-slash-commands 一次复制并发触发的三条落地路径：本地工具（pbcopy 等）、tmux 缓冲、终端转义序列。只有 native 与 tmux 能靠退出码确认成功 |
| dsh-plugin.json | Community Draft 0.15 清单形态：声明 facets/requires/permissions/contributes，宿主按 `commands.invoke` 逐插件管控命令 |
| 光标动作（caret action） | better-keybindings 的纯映射输出：方向（forward/backward）+ 粒度（lineboundary/documentboundary）+ 是否扩选（extend）。键事件到该结构的转换不碰 DOM |
| 行边界（line boundary） | 一次 Home/End 的落点口径。文本框按 `\n` 字符串算术求，富文本交给 `Selection.modify` 的 lineboundary，两者都不按视觉换行切 |
| 目标分类（caretTarget） | 事件目标的三种归类：`text-field`（textarea 与文本类 input）、`contenteditable`、`none`。none 表示这条 Home/End 不是本插件的 |
| resume 范围（scope） | `/resume` 列表的两档行集：`project`（当前会话所在目录）与 `all`（全部会话）。默认 `project`，切换方式是重开弹层而不是弹层内的 tab 控件——宿主没有 tab 控件 |
| 有界剪贴板（bounded clipboard） | dsh-slash-commands 客户端半给页面 `navigator.clipboard.writeText` 加的包装：平台调用限时，超时后用 `execCommand('copy')` 兜底，两种结果都必然结算。理由见 ADR-5 |
| 光标补齐（reveal） | 取消默认动作后浏览器不再做 scroll-into-view，由插件用盒模型算术把光标滚回可见区；会话滚动容器被显式排除在补齐范围外 |
| 组合键（chord） | 一次激活的键位声明：物理键 + 完整修饰键集合，而非裸字母。运行时匹配（`matchesBinding`）与设置页录制（`recordChord`）共用同一份校验，两侧判定不许分叉——录制接受而匹配认不出的组合键，用户会存下一个什么都不做的键 |
| 绑定文档（bindings document） | dsh-jump 存在浏览器 `localStorage`（键 `dsh-jump:bindings:v1`）的一份设置：按动作各存一条组合键。读必全量容错（半截文档按动作回退默认值而不是抛错），写必先归一化，因此永远不会同时存在两种形态 |
| 设置行（settings row） | 插件往宿主设置面注入的一行 UI，经 `ctx.slots.inject` + `slots.register` 注册。jump 的行挂 `settings.general.item`、id `jump`、order 18（17 已被 ui-chat 的 link-opening 占用）；皮肤挂 `settings.section`、order 116 |
| 市场投稿面（market submission） | 三个 web 类包对外承诺「别人装得上」的那一面：`engines.dsh` 兼容区间、`exports` 里的 icon 与 locale、`dsh.bundle.patch` 可挂载、`files` 白名单与 `npm pack` 产物面。由 `scripts/check-market-manifest.mjs` 逐条断言，任一失败即为「不可发布」而非「不整齐」 |
| 市场索引（market index） | `market/index.json`，format 1：由包自身元数据派生（不手写），icon 内联为 data URI，安装来源默认钉 git commit + `path:/packages/<name>`。写完用宿主自己的 `parseMarketIndex` 复解一遍，因此成功运行是一次正向测试 |
| awesome 条目（catalog entry） | `market/awesome/*.yml`，给 awesome-dsh-plugin 社区目录的投稿形态，文件名按 `owner__repo--<sub-dir>.yml` 折叠。社区目录拒收 SVG，因此必须提供 GitHub raw 可达的 `assets/icon-180.png` 光栅图 |
| 皮肤透底（skin bleed） | 皮肤把宿主面板 token 发布成带 alpha 的地面色，场景、正文与图表从面板里透出来的现象。浮在内容之上的表面必须自己画实色来阻断它，见 ADR-8 |
| 实色底（solid twin） | 浮层的背景用 `rgb(from <token> r g b / 1)` 把同一 token 的 alpha 固定为 1，保留皮肤色相；前一条保留普通 token 声明，给不支持相对颜色语法的浏览器回落。见 ADR-8 |
| PG 控制台（pg console） | `dsh-pg-console` 的会话视图：概览 / 结构 / 数据 / REPL / 编辑器 / 性能六页，order 150 挂在 `conversation.view` |
| 条目（entry） | 控制台的数据源单位：一个实例下的一个 database，带 `readOnly` 标记。实例（instance）只负责连接与凭据；绑定、历史与会话默认都以条目为键 |
| 只读条目（read-only entry） | `readOnly: true` 的条目：关掉数据编辑入口，连接上 `SET default_transaction_read_only = on`。这是事故护栏不是安全边界（GUC 是 `context=user`，会话内可关），真正的边界是数据库角色 |
| 钉住会话（pinned SQL session） | REPL 与编辑器共用的 SQL 会话：按「条目 × DSH 会话」钉一条连接跑多轮，事务态取自服务器的 ReadyForQuery 指示；数据读走无状态「取连接→执行→归还」 |
| 会话默认（session defaults） | 八项白名单 GUC（`search_path`、`role`、两个 timeout、事务隔离、`TimeZone`、`work_mem` 等）的显式保存值，落 `session_config` 表；控制台里的 `SET` 只改运行态，永不自动保存 |
| 写意图（write intent） | 客户端发给 `POST write` 的封闭联合（insert / update / delete + schema/table + 行标识 + 类型化值）；SQL 与参数化由宿主生成，任何值都不拼进 SQL 文本 |
| 结果查看器（viewer registry） | 数据网格按类型选面的一组渲染器：text / hex / json / vector / array / time / enum；抽屉里展开全值，单元格只放摘要 |
| 计划树（plan treemap） | 性能页把 `EXPLAIN (FORMAT JSON)` 的节点画成矩形，面积是节点在父节点权重中的占比；时间模式按 `Actual Total Time × Actual Loops`，成本模式按 `Total Cost` |

## ADR 布局

重大决策以 `## ADR-<序号>: <标题>` 小节追加于本文件尾部，记录背景、决策、后果。

### ADR-1: lib/ 构建产物入库

背景：DSH profile 安装插件后直接读包内 `lib/`，不执行任何构建步骤。
决策：`packages/*/lib/` 提交进仓库，`.gitignore` 以 `!packages/*/lib/` 显式豁免。
后果：改 `src/` 后必须重新 `pnpm build` 并提交，否则安装态跑旧代码；换来安装零构建的确定性。当前 32 个有 `lib/` 的包一致适用（实测入库 167 个文件、约 37.0 MiB），新包照这条落 `scripts/build.mjs` 与提交产物；6 个内部源码包（`ascii-rest-scenes`、`dsh-fs-address`、`dsh-preview-viewers`、`dsh-resize`、`dsh-text-highlight`、`dsh-text-languages`）不经 `lib/`，`exports` 直指 `src/`，产物由消费方构建时一并编译。

### ADR-2: 插件按 profile 分家，不追求单包跨端

背景：web 客户端与 TUI 的宿主契约完全不同——web 侧需要 ModuleLoader 工厂与 browser bundle，TUI 侧需要 `commands` 服务注册与 Node 进程能力。
决策：一个包只服务一个 profile 的构建形态。dsh-jump 是 web-only（`dsh.client.platform: web`）。共用逻辑若出现，抽独立纯逻辑包而不是把两半塞进一个包。

例外（`/resume` 引入）：dsh-slash-commands 原本是 host-only，加入 client 半边是因为会话切换只能由客户端做——`ctx.uiWorkspace.openSession` 是客户端导航服务，宿主没有对应能力。同一个包同时带两半，是因为两者共享一个命令名与一套端别判据；拆成两个包会让「`/resume` 到底注册在哪」变成两个 Loader row 的装配问题，而不是一处判断。
后果：dsh-slash-commands 的 host 半边可以同时被三端装载，因为 slash 命令的消费面是 harness 全局的命令注册表而非某一端 UI；此时按端区分的是命令本身（见 ADR-4），不是包。client 半边只在带客户端 UI 的 profile 里被发现，TUI profile 不装它也不受影响。
后果：包数量随 profile 增长；换来每个包的构建目标、依赖面与失败面都单一，装错 profile 时表现为「不生效」而非「启动失败」。

### ADR-4: 命令按能力分派到端，不按 profile 名硬编码

背景：`/copy` 写的是本进程所在机器的剪贴板（本地 helper、tmux buffer、OSC 52），装到 web 或 desktop 上会是一条把内容复制进用户永远粘不到的地方的死命令；`/rename` 只改会话标题，走全局命令注册表，三端读的是同一份目录。
决策：判据取能力而非 profile 名（profile 只是标签）。`/copy` 在探到终端服务时才注册，`/rename` 无条件注册。`/resume` 压根不在 host 半：它需要 `uiWorkspace` 这个客户端导航服务，因此只在 client 半边注册，TUI 侧不装 client 也就自然没有它。
后果：web 端的命令面板里不会出现 `/copy`（实测确认）。代价是同一条命令的可见性依赖运行期探测而非静态声明，写测试时必须把有终端与无终端两种上下文都覆盖。

### ADR-3: 键盘修正靠取消默认动作 + 浏览器自己的 Selection.modify

背景：输入框（含 Lexical 富文本 composer）里按 Home/End 时，Chromium 执行的是「移动光标，再把所有可滚动祖先滚进视野」。在 DSH 里最近的祖先正是 `[data-conversation-scroll]`，于是聊天区被滚到顶/底而光标没动；光标已在边界时再按一次，只剩滚动可做，因此会反复滚动。同一个按键在纯 DOM 复现里把滚动容器从 589 拖到 0。
决策：在 window 捕获阶段拦下可编辑目标上的 Home/End，一律 `preventDefault`，然后自己执行移动：文本框用字符串算行边界并调 `setSelectionRange`；富文本调 `Selection.modify(alter, direction, granularity)`，粒度按是否持有 Ctrl/Meta 取 lineboundary 或 documentboundary。取消默认动作同时取消了 scroll-into-view，因此由插件用盒模型算术补齐光标可见性，并显式排除会话滚动容器。
后果：文本框方案完全可单测（纯字符串）；富文本方案依赖 `Selection.modify`，这是三家引擎内部用于 Home/End 的原语，天然处理 bidi 与软换行，但 jsdom 没有它，测试里只能注入桩、靠真机浏览器验证。规则一旦要支持别的键位，仍需同样走捕获阶段，否则 UI 会在默认动作之后才拿到事件。

### ADR-5: 复制按钮的问题在调用方无界，因此插件包住平台方法

背景：web 与 desktop 的复制按钮点了没反应。根因是 harness 的 `writeClipboard` 先 `await navigator.clipboard.writeText()`，再回去释放调用方的「复制中」标志；而那个 promise 在文档失焦时可能永不 settle（实测 2500 ms 与 8548 ms 仍在 pending，干净未聚焦标签页则直接 `NotAllowedError: Document is not focused`）。标志不释放，第一次点击永不结束，之后每次点击都被当成重复操作丢弃，按钮从此失效。

决策：不去改那些按钮（它们由 harness 渲染，插件换不掉），而是在客户端半包装页面的 `navigator.clipboard.writeText`——所有复制按钮都走这个口子。包装给平台调用 120 ms 预算，超时即用 `execCommand('copy')` 兜底，两条都失败则 reject。包装的安装与还原走 `ctx.effect`，因此 profile 重载不会留下第二层。

后果：全局生效，页面上任何调用 `writeText` 的地方都会经过它，这是换取覆盖 harness 按钮的代价。平台调用真的悬住时，真实写入与兜底写入各发生一次（同一段文本，用户分辨不出）。兜底路径的 `select()` 会短暂夺走焦点，因此必须把焦点还给原来持有它的元素，否则用户正在输入的输入框会静默失焦。这是替运行环境兜底而不是本包的产品功能，host 侧不得依赖它；真正的上游修法是在 harness 里给这次 await 加上限并补兜底，届时这一层应删除。

### ADR-6: resume 的范围用重开弹层表达，不用弹层内 tab

背景：`/resume` 需要「当前项目 / 全部」两档范围，但宿主接入的 `dsh-client-ui-commands` 弹层没有 tab 或 segmented 控件（在 bundle 里 grep `tabs` / `tabBar` / `segmentedControl` 零命中）。有两种成形方案：把两档压成一个分组列表（项目组在前、其余在后），或让范围切换重开弹层。

决策：走重开。`PopupSelectController` 是公开类，`open(command, spec, context, segment)` 的契约原文写着「A reopen supersedes the previous shell」，且 `settle()` 在 `onSelect` 返回后先比对 binding，不匹配就直接 return——既不消费 token 也不关闭弹层。所以从 `onSelect` 里重开是安全的，正是宿主给出的替换路径。

后果：范围是真的两档而不是分组列表的视觉暗示，用户可以来回切而不会丢失「我现在在看哪一档」。重开是全新弹层状态，因此搜索词要在重开前读出、重开后设回，否则切档会丢掉用户已输入的过滤条件。代价是业务代码要读 `ctx.commandUi.popupFor(actx)` 这个面（`actx` 由 `ctx.sessions.scope(sessionId)` 得到）；`popupFor` 在 Session generation 已释放时会抛错，因此调用点必须 catch 并降级为不做切换。档位不跨次记忆——每次打开都从 `project` 起，因为这条命令回答的是「我现在去哪」。

范围行与会话行是两个分组（「范围」与「会话」）。弹层按 `option.group` 渲染 sticky 标题，不分组时会话行会归入前一个分组、接在「范围」标题下面，两个开关与一串会话由此读成同一个列表里的一类东西。分组标题是弹层唯一能提供的块级分隔，所以分节只能靠它；搜索滤掉整个空组，因此不会留下孤立标题。范围行另带灰色尾注说明选它的后果（「只看本目录」/「含其他项目」），会话行只有标题——这条差异让两类行在样式上不再可互换。

### ADR-7: 市场条目从包自身派生，产物入库但人工触发重算

背景：三个 web 类包要投进 DSH 插件市场与 awesome 社区目录。手写索引的失败方式很具体：字段是一次安装承诺，而版本、icon、兼容区间都会随包漂移，手写的那份只会在别人装不上时才暴露。反过来，把生成塞进 postinstall 或 pre-commit 也不成立，后者会让每次提交都改一个 8 KB 的 JSON。

决策：索引与目录条目都是生成物，且生成器自己就是校验器。`scripts/build-market-index.mjs` 从 `package.json` 与 `locale` 派生 `market/index.json`，写完立刻用宿主自己的 `parseMarketIndex` 复解；`scripts/check-market-manifest.mjs` 单独断言宿主真正读取的字段（`engines.dsh` 区间、icon 可解析、`dsh.bundle.patch` 在 `files` 里、`npm pack` 产物不含源码与测试、禁 install 生命周期脚本）。重算由人显式运行，不挂进 git hook。

后果：产物入库，所以托管地址指向的是仓库里的一份静态文件，加索引 URL 就能装；代价是产物会相对 HEAD 过期（当前索引钉在生成时的 commit，之后每次提交都会拉大这个差），需要发版或投稿前记得重跑。`--source npm` 与 `--source git` 两条来源形态都支持，但默认走 git：三个包还没发布，git 来源能让「索引已托管、包未上 npm」这段过渡期也可安装。若日后接上 CI，正确的位置是发布流程里重算并校验，而不是提交期。

另外两个相关裁决一起记在这里：三个可投稿包移除了 `private: true`（私有包出现在市场条目里就是承诺一次装不上的安装），皮肤包保持私有不受检；市场的宿主兼容门读 `engines.dsh` 的显式 `>=floor <ceiling` 区间，字符串形态（如皮肤 `skin.json` 里的 `dshCompatibility: "0.2.1rc2"`）不在该检查面内。

### ADR-8: 浮在内容之上的表面自己画实色，不继承皮肤的 alpha

背景：ascii-rest 皮肤把 shell 的面板 token 发布成当前场景地面色的半透明混合（`--dsw-alias-bg-layer-2` 等带 alpha），场景因此能从应用自己的面板里透出来，这是皮肤的产品行为。插件一旦把需要阅读或操作的表面直接铺在这个 token 上，透出来的是任意内容：对话正文、用例行、架构连线、星空壁纸。261103 曾给 Git 分支浮层做磨砂玻璃（`1602d75`），动态场景下对比度不稳定，之后逐包回退；261112 的设置弹层（`bdc5355`）与 Git 悬浮预览卡（`e161ca6`）、261111 的 fs 面包屑浮层（`73c5774`）也各自补过一次；261113 一天内六个包集中收口：git-explorer 的分支/工作区浮层与提交预览卡、better 的技能与链接浮层、command-panel 的卡片、testboard 的右键菜单与底注、arch 的关系浮层、fs-explorer 的 Toast。

决策：凡是浮在任意内容之上、读者需要持续阅读或操作的表面（dialog、popover、menu、toast、hover card、command palette、带文字提示），背景由该表面自己保证 alpha=1，色相仍取自宿主 token：

```css
background: var(--dsw-alias-bg-layer-2, #ffffff);
background: rgb(from var(--dsw-alias-bg-layer-2, #ffffff) r g b / 1);
```

第一条是旧浏览器的回落，第二条把同一 token 的 alpha 固定为 1，亮暗主题与皮肤换色都跟着 token 走。作用域用宿主稳定标记（如 `[data-shortcut-modal="settings"]`、`role="alert"` 加 portal 标记），不用哈希类名；样式表按固定 id 幂等安装，dispose 时移除；portal 到 body 的节点在选择器里认领它自己的标记。canvas 或 xterm 这类拿不到 CSS 变量的表面，在 JS 里读 token、去 alpha 后传具体色值（`dsh-term-dock/src/client/surface.ts`）。

例外：与宿主菜单并排、属于同一菜单族的面（技能别名菜单旁的工作流目录）沿用它旁边那个菜单的半透明底与模糊，否则会读成第二层菜单。除此之外不要自造第二层磨砂：磨砂只决定"看见什么"，不决定"能不能读"。

后果：每个浮层多两行声明与一个稳定选择器，换来文字对比度不随皮肤场景、正文内容与滚动位置变化。漏掉这条的浮层通常在自己的测试数据上好看，真机上字被壁纸吃掉。审查判据一句话：这个面下面能滚过任意内容吗？能，就必须自己画底。
