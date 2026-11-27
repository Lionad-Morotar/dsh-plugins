# dsh-git-explorer

会话工作目录的 Git 面板：左边是工作区变更，右边是提交图和选中提交的详情。宿主半承担取数与解析，浏览器半边只做两栏视图；它以 `conversation.view` 的「Git」标签出现，排在「文件」之后，会话顶栏另有一个分支切换器，切换作用在会话工作树上。同一个面板还有一个对比模式，把左栏换成一条 `base...head` 区间、右栏读它的提交或文件，见「对比模式」。

## 安装

```jsonc
// ~/.dsh/profiles/web/package.json
{
  "dependencies": {
    "dsh-workbench-core": "link:<checkout>/packages/dsh-workbench-core",
    "dsh-git-explorer": "link:<checkout>/packages/dsh-git-explorer"
  },
  "dsh": { "profile": { "bundles": ["…", "dsh-workbench-core", "dsh-git-explorer"] } }
}
```

```yaml
# ~/.dsh/profiles/web/cordis.patch.yml
- insert:
    - id: core
      name: 'dsh-workbench-core'
    - id: git-explorer
      name: 'dsh-git-explorer'
```

`dsh plugin --profile web install` 后重启宿主；desktop 用插件管理器装同一个 `link:` 路径。本包有宿主半边，Loader 行必须在宿主侧解析成功；客户端半边另需核心包的 `workbench` 服务。`lib/` 是提交入库的产物，安装态不跑构建。

## 核心能力

- 宿主服务 `GitExplorerService`：Typert Remote 服务，服务名与线命名空间都是 `gitExplorer`，向客户端暴露 `snapshot` / `query` / `commit` / `show` / `branches` / `switchBranch` / `run` 七个端点。`branches` 是只读的分支清单；`show` 按 `<hash>:<path>` 只读读取某个提交版本的单文件内容页；`switchBranch` 切换已有本地分支；`run` 是唯一的通用写端点，封闭的十二种 operation（建标签、建分支、检出提交、检出标签、拣选、回退提交、合并、变基、reset、删除标签、重命名分支、删除分支）逐项校验后各建一条 git 命令，既没有自由 argv，也不接受客户端给目录。十二种里只有检出标签不带对象 id：它发标签名，由宿主剥成提交。
- 客户端传输走连接服务的原生 RPC：`ctx.get("connection").rpc.call(rpc, "/api", "gitExplorer/<method>", { args: { request } }, signal)`，返回值是 `{ ok, value }` 传输封套。之所以不用 `ctx.remote.gitExplorer`：那个类型化命名空间只存在于「用 `ctx.remote.$mount()` 挂载了生成贡献物」的包里，第三方包没有生成物；宿主侧的 `typertRemote` 绑定会被网关的 source-mode 发现枚举，路由 `/api/gitExplorer/<method>` 因此开箱可用。
- 只走 argv：所有 git 调用都是数组，从 `git` 开始，不拼 shell；每条命令 20s 超时、4MB 输出预算，超出走 spill 回读，stdout 有损时明确失败而不是交出半页数据。
- 仓库快照：仓库根、当前分支与 HEAD（含游离 HEAD、领先 / 落后）、按 hash 分组的引用、工作区变更、逐文件增删行数、首页提交与泳道、原始 `git status --porcelain=v2 -z` 文本（供文件树着色复用）。快照还带 `remotes`：`git remote -v` 的远端清单，每个名字一条、按名字字典序，同时有 fetch 与 push 时取 fetch URL，只有 push 时用 push URL；URL 原样保留不做归一化（归一化与 provider 识别在客户端），所以 `git@host:owner/repo.git` 与 `https://host/owner/repo` 在这里是两个不同的字符串。
- 提交查询：`git log --topo-order --parents`，多取一条判断 `hasMore` 后丢掉。查询端点支持 `skip` / `limit`、`--grep` 与 `--author`（面板本身只用分页）；ref 只接受分支、标签或提交名，带修订语法或 `..` 的一律拒绝。
- 泳道布局：单次扫描加最小堆复用泳道，线性历史同泳道、分叉换道、同层不撞道；父提交不在本页时只留悬空边，不占道。3000 commit 的解析与泳道分配在本机是 5ms 量级，判据门槛是 300ms。
- 两栏视图：左侧变更按目录分组，状态字母（A/M/D/R/C/T/U/!）加每文件 `+n −n`；点非目录文件会跳到文件面板并打开对应行。右侧提交图只渲染视口内的行，选中提交在下方展开父提交、说明与变更文件清单。左栏可整栏收起：过滤框同一行右端的「«」收起，原位留下一条窄轨放「»」展开；收起与否按工作区记在 `localStorage`（`dsh-git-explorer.sidebar-collapsed.<仓库根绝对路径>`，取自快照的 `root`），另一个仓库的变更栏不受影响。
- 历史栏是分栏表格，列序固定为 Graph | Description | Date | Author | Commit。refs chips 并入描述列、位于提交正文之前：独立成列时大部分行这一列是空白，分支名长短差异又大（`origin/codex/feature/fullstack-migration-design`），把它并进弹性列让空白变成描述空间，chips 挤不下时按 flex 收缩先截自己再让描述截尾。chips 按分支家族与 tag 模式固定配色，色相只由宿主语义 token（`--dsw-alias-*`）派生，亮暗主题跟随。标签按 40 字预算中段截断成 `worktree-xxx...xxxxxxxx`：同族分支名共享长前缀，截头留尾才分得清两个 worktree，悬停 chip 出全名。短哈希从第二列移到最后一列，它是查证用的次要信息，占第二列会把描述挤开。表头常驻在滚动容器外面，滚动列表时列标签与拖拽手柄不会滚走。
- 三列可拖宽：日期 / 作者 / 提交各在表头右缘有一个 `role="separator"` 手柄，指针拖拽加键盘同构（`←`/`→` 微调 16px、`Home`/`End` 到该列最小 / 最大、双击或 `Delete` / `Backspace` 复位）。描述列是 `minmax(140px, 1fr)` 吸收剩余宽度，graph 列宽由泳道数算出（36–116px，最小宽度受表头列名约束：单泳道只要求 12px，那样 10px 字号的 `Graph` 会被截成 `Gr…`，所以地板取列名加左右各 4px 余量），两者都不提供手柄。列宽写 `localStorage` 的单键 `git-explorer.historyColumns`，值是稀疏 JSON：只写与缺省不同的列，所以缺省调整后没被拖过的列会自动跟随新缺省。一份宽度对所有会话、所有仓库生效。读取时键缺失、JSON 损坏、顶层不是对象、某列非有限数或越界，都只让那一列回落缺省而不做夹取，因为旧规则写下的数不是今天的意图；其它列不受牵连。refs 曾经是可拖列，旧存储里的 `refs` 宽度按未知键忽略，不污染新表。
- 未提交变更行：工作区脏时历史列表首行是「未提交的变更 (N)」，与提交行同高并共用同一套 grid 模板。graph 列画空心圆环（`fill: none`，描边走 accent），与下方实心提交点在读文字前就能区分；日期列显示 `+A −D` 合计，只有未跟踪路径时留空而不是报 `+0 -0`；引用 chips 不渲染、作者与提交两列留空。它是键盘光标停靠点，`Home` 脏时落在这里，移动光标即选中。选中它时右栏换成工作区摘要：标题、文件数与总 `+A −D`，正文按目录分组列出变更文件，行是原生按钮、点击打开文件。数据全部来自内存快照，不发新请求，也不改 `commit` 端点。工作区干净时该行不出现，也不留空行占位。
- 两条分隔条：左栏与右栏之间是竖向分隔条（调宽度），历史列表与提交详情之间是横向分隔条（调高度），两者交互同构：指针拖拽、方向键微调、双击或 `Delete` 恢复默认。竖向用 `←`/`→`、`Home`/`End` 分别对应最小与最大宽度，横向用 `↑`/`↓`、`Home`/`End` 分别对应最高与最低高度（手柄在详情上方，`Home` 落在轴起点即详情最高的位置）。三类手柄都接入共享 `dsh-resize`，到达边界后显示有限的弹性位移，松手后回弹；取消、丢失指针捕获或卸载会恢复拖动前的值，不写存储。拖动期间由 `body.dsh-resize-dragging` 和轴类统一提供光标与禁止选文，键位不向宿主的快捷键目录注册。历史列宽手柄是第三套同类交互，键位语义与竖向分隔条一致。
- 详情高度的存储口径：存的是右栏高度的百分比而非像素，所以在高屏上拖出的分割换到矮窗仍然是同一个比例，不会变成一个矮窗才合理的固定值。默认不写存储，交给样式表的 `38%`；拖动落回原位则不写入（与宽度一致，见 `dragReturnedToBase`）。像素夹取在 `detail-height.ts`：下界是详情自身的 `180px` 地板，上界给上方历史列表留 `120px`，因此拖到顶也吃不掉列表；`Home`/`End` 落点走同一套像素夹取再换算成百分比，避免存下一个样式框根本不采用的比例。列高测不到时（隐藏挂载、jsdom）用 `FALLBACK_COLUMN_HEIGHT` 兜底，键盘不至于静默失效。详情手柄的 `aria-valuemin`、`aria-valuemax` 与 `aria-valuenow` 按当前像素上下限和像素值报告，存储仍保持百分比。
- 行光标（变更与历史两栏共用一套语义）：滚动容器可聚焦，`↑` / `↓` 在渲染出来的行上移动光标，`Home` / `End` 到首尾，`Enter` 在变更栏打开文件、在历史栏选中提交。变更栏的光标把目录头也当成停靠点，它在屏幕上占一行，跳过它会让人觉得漏了一步；`Enter` 落在目录头或目录行上不做事，因为那后面没有可打开的文件。历史栏光标移动即等于点击：详情面板跟着换，不会要求再按一次 `Enter`。历史栏的行集合在工作区脏时是「未提交行 + 提交」，光标索引基于这个集合，所以 `Home` 脏时落到未提交行；靠近末尾自动取下一页的判据仍按提交数计算，合成行既不提前触发也不压住它。
- 页键翻半屏：`PageUp` / `PageDown` 以半个视口为步长移动行光标，与方向键共用同一套 `stepCursor`，只是步长换成 `pageRowCount(视口, 行高)`；变更栏的行高不统一（目录头比文件行矮），从已挂载的行实测，历史栏直接用 `rowHeight`。滚动容器带 `data-page-keys="bare"`：行光标只认无修饰的那一下，全局翻页插件据此让出裸键，Shift 和弦（翻会话列表）与 Ctrl/Meta 翻页仍归全局层。
- 最小位移跟随：光标已完整可见时不动滚动位置，越出视口才移动刚好够用的距离（不是居中）。历史栏是虚拟列表，跟随因此需要「按行下标反求 `scrollTop`」的反向计算，它与 `computeWindow` 共用同一个行高常量 `HISTORY_ROW_HEIGHT`；两处各写一个数字的话，每次移动都会差一行。变更栏的目录头与文件行高度不同，跟随交给浏览器量出来的 `scrollIntoView({ block: "nearest" })`。
- 字号跟随宿主：面板的设计基线是对话正文 14px 下的 12px，样式表里每个字号都写成 `calc(var(--gx-fs) * 原px/14)`，等宽语义的文字（哈希、refs chip、提交体、路径、diff 读数）用 `calc(var(--gx-fs-code) * 原px/11)`；两个轴分别是宿主写在 `body` 上的 `--dsh-content-font-size`（默认 14px）与 `--dsh-code-font-size`（默认 11px），所以 desktop 上 ⌘+/⌘- 缩放对话正文时本面板同步缩放，默认字号下渲染结果与改动前一致。行高同样不是 CSS 单方面的事：`font-scale.ts` 用 `ctx.inject(["theme"])` 读宿主 `theme` 服务的 `fontSizes.text` 并订阅 `theme/change`，注入不可用或宿主没挂主题服务时读 `body` 上的变量再退回 14；历史栏用 `useSyncExternalStore` 拿到当前字号后按 `round(24 * text/14)` 算行高，并把这个整数作为内联 `--gx-row-h` 写到历史栏根容器上（列头在滚动容器外，必须一起覆盖）：行盒高度、行绝对定位、vlist 总高、光标跟随、泳道 SVG 的行高与未提交行圆环的圆心都用同一个整数，不存在「CSS 比例值 vs JS 取整值」的第二来源；样式表里的 `--gx-row-h: max(24px, calc(var(--gx-fs) * 1.7143))` 只作无 JS 时的兜底。顶栏分支触发器在会话顶栏、浮层 portal 到 `body`，都在 `.gx-root` 之外，因此两者自带同一对变量。
- 按会话记住浏览位置：宿主切换会话标签时会把当前视图整个卸载，所以选中提交、历史光标、变更栏光标与过滤、两栏滚动位置都记在视图工厂闭包的 per-session 记录里（`view-memory.ts`），切到「文件」或「对话」再回来时读回原处；两个会话各记各的，不会串台。记录只在内存里，页面重载从仓库当前 HEAD 重新开始。恢复的选中提交即使不在首屏 400 条里也保持选中，右栏详情按 hash 单独加载；历史搜索与变更过滤会连同记下的查询一起复原。写入是同步的：点击变更文件会顺带切到文件面板，卸载可能快于 passive effect，所以光标与选中在 setter 里就落进记录，而不是等 effect 再读一次 React state。
- 光标与选中是两件事：`data-cursor` 只是键盘落点，`data-selected` 是被选中的提交。历史栏里移动光标会顺带改变选中（等同于点击），但点击或跨面板跳转也会改选中，此时光标跟着过去，让第一次方向键从读者正看的地方继续。光标接近已加载末尾时自动取下一页，取完继续走。
- 变更栏过滤：面板头的输入框按路径子串过滤，大小写不敏感；匹配范围是完整仓库路径，因此目录名天然也匹配。过滤只减行不重组：目录分组是「这个文件在哪里」的答案，重组会把问题换成另一个。命中为空给专门文案；被过滤掉的光标会落到附近的可见行，不会留在隐藏行上等一个指向空气的 `Enter`。
- 历史栏搜索：面板头的输入框按提交信息搜整个仓库历史（宿主 `git log -F --grep`），结果整页替换列表，泳道图随新页重排；清空查询直接还原视图已持有的快照页，不再请求一次。搜索态下分页带着同一个查询继续取，否则「本页没有、下页才有」时会出假空态。输入 250ms 防抖，因为每次搜索都是一个 `git log` 进程，逐字母发请求不划算。`-F` 让查询按字面文本匹配：搜索框不是正则编辑器，读者打 `[` 或 `(.` 时想找的就是这些字符，而当模式解释时它们要么是另一个查询，要么直接 fatal。只在已加载页里过滤被明确排除：那是另一个功能，会给错答案。
- 预览范围：历史列表默认走 `git log --all`，仓库里每个 ref 的提交都在同一张图上，所以「看别人的分支」本身就是既有能力；缺的是能把它收窄成一条。面板头与搜索框同属一个 filter bar 的范围触发器（`⎇ 所有分支 ▾`）就是这道收窄：点开按「所有分支 / 本地分支 / 远端分支 / 标签」分组列出快照里的全部 ref，选中即只走那条 ref 的历史。它只切列表，不碰工作区：review 别的分支是阅读任务，为看一眼就 checkout 会把读者未提交的东西一起搬走。第二个入口是键盘：在搜索框里打 `branch:<名称>` 或 `ref:<名称>`，用空格或 `Enter` 收尾，token 就从框里消失、变成 chip 上的范围，剩下的文字仍是提交信息搜索——token 只是一次性的输入手势，不是框里的第二份状态，否则同一个分支名会在 chip 和输入框里各显示一次。未收尾的 `branch:dev` 与 `branch:` 都留在框里当搜索词，所以打字过程不会把列表跳到读者没点名的分支。范围内分页带着同一条 ref 继续取；`历史 N / M` 的 M 在收窄后换成该 ref 的提交数（宿主在首页多跑一次 `rev-list --count`，后续页不再问）。预览当前分支以外的 ref 时未提交变更行让位：那些改动挂在工作区检出的分支上，摆在别的分支的历史前面等于声称它们属于那条分支。范围按会话记住，与其他浏览位置一起复原。
- 提交详情文件行：悬浮 200 毫秒后显示该提交版本的轻量预览卡，移出、滚动或 `Esc` 收起；点击先打开评审视图里该提交的这个文件（见「提交版本跳转协议」），评审不可用时才打开文件工作台的面板。删除的文件读第一父版本并在卡片与面板标注；重命名按新路径读取，标题用新路径；子模块显示对象 id 并明确不可预览；二进制与超限各有状态，不渲染半份正文。
- 进入视图时的焦点：从标签栏点进 Git 面板，键盘焦点落在左侧变更列表的第一个文件行（目录行只做分组，跳过）。这次认领只在视图挂载后的第一份快照渲染时兑现一次，快照刷新不会重来；焦点已经落在变更区内、或列表里没有文件行时不动，免得把读者从已选的行上拽走。显式的 `commit:<hash>` 跳转优先，此时不抢焦点。
- 焦点跳转：接受 `openView("git-explorer", "commit:<hash>")`（hash 为 4-64 位十六进制，大小写归一为小写），命令面板输入提交前缀跳转即按此协议寻址。焦点有两个来源：宿主经 `openView` 交下来的 `viewRequest`，以及 `workbench.viewFocus` 队列（视图已挂载时命令面板走的通道，挂载时取走等待中的请求并持续订阅）。命中即选中该提交，详情面板按 hash 经 `commit` 端点独立加载，hash 不在已加载列表也能展示；历史列表不插行以保住拓扑泳道序。解析失败也回执完成，宿主才会清掉这条请求。
- 提交评审：详情头部的「评审」按钮把当前选中提交交给 `review-map` 的 `commit:<完整小写 hash>` focus，打开的是该提交相对第一父的改动，不是当前 HEAD 的变更。根提交相对空树，合并提交只比较第一父。跳转顺序是跨视图跳转的那一套：先入队，再切视图，只有直接交付成功才取走队列；仅切到已有标签时保留队列给目标消费。没有切换能力时不绘制按钮。「与 HEAD 对比」不再跨视图，它在本面板内切到对比模式，把这个提交当 base、`HEAD` 当 head。
- 顶栏分支切换器：会话顶栏 action 行的分支触发器显示当前分支（游离 HEAD 显示短 hash），点开是本地分支浮层。图标、面板与配色都自带（`--dsw-alias-*` 语义 token），不借宿主的 action 类名，那些类名带构建哈希，每次宿主构建都会变。浮层与工作区切换、提交悬浮预览卡都画实色：填充色的 alpha 先固定成 1 再叠自己的高光渐变，因为磨砂只在背后本身不透明时才成立，而皮肤会把 sidebar fill 与 layer-2 调成半透明。
- 顶栏远端分叉读数：当前分支有 upstream 时，分支名后先出 `（↓5 ↑10）`，读作落后 5 个提交、领先 10 个提交，为零的一侧整个省略（只领先时是 `（↑10）`，纯落后时 `（↓56）`）；再出 `+9511 −9313`，它是 `git diff --numstat @{upstream} HEAD` 的合计，描述两个 tip 的净行差——从远端指向本地 HEAD，所以纯落后的分支也有数，不会退化成 `+0 −0`。两段都为零、或上游已被删除（`gone`）时整段不出现，只剩分支名；分支从未配置 upstream 时同样安静。提交数与行数来自两条独立探针：行数探针单独 5 秒截止，超时、失败或输出超预算只丢行数，提交数照常显示。两者与仓库清单同一批发出，正常仓库多花一次 git 进程的几十毫秒；打开浮层或窗口重新获得焦点时强制重读一次，所以在终端里 fetch 完切回窗口就能看到新读数，不靠轮询。`+` 走 success、`−` 走 error 语义色，`（↓…↑…）` 走 caption 色。
- 顶栏仓库名切换工作区：Git 视图顶栏的仓库名在宿主提供 `workspaces` 与 `uiWorkspace` 两个服务时变成按钮，点开的浮层列出已注册工作区（主文是标题，次要文本是路径，当前目录那行标 `data-current`），选中一行走 `uiWorkspace.startSession(workspaceId)` 切换会话，不打开系统选文件夹，也不走宿主的应用内目录浏览。路径比较只去掉末尾分隔符，不解析软链、不折叠大小写，所以两个不同写法就是两个不同工作区。两个服务缺任一个时仓库名仍是纯文本，不出死按钮；目录不属于任何已注册工作区时同样没有当前行。两个服务晚于视图挂载时，由 `ctx.inject` 通知一次重渲染，不靠轮询；`workspaces` 与 `uiWorkspace` 因此不进插件 `inject` 列表，宿主没有这两个服务时面板照样挂载。浮层搜索按标题或路径做大小写不敏感的子串匹配并保持宿主原序，`↓` / `↑` 停在两端不循环，`Enter` 选中光标行（输入法组合中的 `Enter` 不算），`Esc` 关闭并把焦点还给按钮，点浮层外关闭。`startSession` 抛错时浮层保持打开并显示错误文案。
- 工作区判脏读数：分叉读数之后紧跟工作区的 `+128 −34`（`+` 走 success 语义色、`−` 走 error 语义色，11px 表格数字），为零的一侧省略；两数皆零但工作区脏（只加了未跟踪文件、或只发生 rename）时显示 `•`，干净时不出任何数字。两种 `+/−` 同时在场时中间隔一个 caption 色的 `·`：前一对是「相对远端」，后一对是「工作区」。触发器 `title` 把两句话连起来，例如「相对 origin/main 落后 5 个提交，领先 10 个提交，改动 +9511 −9313 行，工作区 +128 −34，3 个文件变更，1 个未跟踪文件」；干净时仍以「工作区干净」收尾；`aria-label` 同样包含分叉句，工作区句只在脏时出现。分支名过长先截断名字（名字自身另有完整 `title`），读数与 chevron 保留；整个触发器 `max-width: min(320px, 40vw)`。
- 浮层作用域：顶部一行 `gx-branch-scope` 说明切换作用在这个工作树上，显示仓库或工作树名，父路径先被截断，`title` 是完整绝对路径。linked worktree 的根路径本身就带 `.claude/worktrees/<name>` 或 `.agents/worktrees/<name>`，直接显示，不做额外探测。非仓库会话整个触发器不渲染；游离 HEAD 时作用域行照常显示。
- 分支列举与占用：只列 `refs/heads` 下的本地分支，当前分支带标记；已被另一个工作树检出的分支禁用，`title` 给出占用它的工作树路径。分支名按完整 ref 读取，同名 tag 存在时不会被染成 `heads/<name>`。
- 搜索与键盘：浮层打开即聚焦搜索框，输入按子序列匹配分支名（大小写不敏感），命中片段高亮。`↓` / `↑` 移动光标并跳过被占用的行，停在两端不循环；`Enter` 切换到光标行，输入法组合中的 `Enter` 不算；`Esc` 关闭并把焦点还给触发器，点击浮层外部关闭时只有焦点没有落在别的控件上才回收。切换被拒绝时浮层保持打开，错误行带重试。
- 切换后的刷新闭环：切换成功让共享 store 的 `revision` 自增，Git 面板订阅这个值后复用自身的重新加载路径重取快照，于是历史首行的 refs、工作区变更与 HEAD 一起更新。顶栏同时重读分支清单，脏读数随宿主回报的新工作区状态更新（脏转干净时数字消失）；前端不自行把计数清零，避免与真实工作区短暂不一致。
- 宿主端点：`branches` 只读，回 `refs/heads` 清单、当前标记、游离 HEAD 的短 hash、每个分支的工作树占用与工作区脏状态（`worktree: { dirty, additions, deletions, trackedFiles, untrackedFiles }`；行数只统计已跟踪路径，未跟踪文件按个数回报），以及当前分支相对 upstream 的分叉（`diverge: { upstream, behind, ahead, changes?: { additions, deletions } }`；没有 upstream 时整项缺席，行数探针失败时只缺 `changes`）；仓库外返回 `isRepository: false` 而不是错误。这几个端点里 `switchBranch` 是唯一的写端点，只执行 `git switch --no-guess <分支名>`，不 fetch、不 push、不 reset，也不新建、改名或删除分支。名称先按形状过滤（NUL、空格、`..`、`~`、`^`、`@{`、前导 `-`、尾随 `/`），再拿完整 ref 清单核对，所以 `HEAD~1` 这类修订表达式进不来；`--no-guess` 让只存在于远程跟踪引用的名字不会被悄悄建成新分支。同一服务另有三个只读的对比读端点：`refs` 收 `sessionId` 与可选 `cwd`，回仓库名、当前 HEAD（分支或游离）、分支 / 远端 / 标签三类 ref 清单与默认基线；`compare` 收 `sessionId`、可选 `cwd` 与 `base` / `head`，回 pin 住的三点读数（两端对象 id、merge-base、ahead / behind）、提交列表与变更文件；`compareDiff` 在前者之上再收一个仓库相对的 `path`，回单文件详情。三个端点都不写仓库，也不接受客户端给目录之外的取数参数；两端 ref 先解析成完整对象 id 再读，所以列表与详情永远落在同一个范围上。
- 自动 stash（只属于顶栏的分支切换）：工作区脏时先 `git stash push --include-untracked` 再切换，成功后 `stash pop` 把改动放回，浮层静默关闭；`pop` 冲突时保留 stash 条目并回 `stash: { stashed: true, restored: false, conflict: true, message }`，浮层保持打开，顶部黄色警告写明「改动已保存在 stash，恢复时发生冲突」并附 stderr 摘要，仍可继续选别的分支。切换本身失败时先 `pop` 回滚再报错，浮层沿用错误行，不额外承诺。空操作识别：`stash push` 前后比对栈顶对象 id，没入栈就跳过恢复与回滚，绝不 pop 用户既有条目。`stash push` 超时或被取消时不宣称工作树未变：错误行注明改动可能已经进入 stash，带 `repository` 字段的检出动作按 `unknown` 回报。`switchBranch` 与提交动作端点共用按工作树根串行化的写队列，两个写入口不会并发改同一工作树。
- 提交版本跳转协议：提交详情文件行先交给评审视图的 `commit:<hash>:<path>`，到达后切到该提交范围并打开这个文件的详情。评审视图可用与否由工作台的切换面回答（`openViewOrSwitch` 的 `opened`）：未装评审标签的 profile 会答 false，此时退回文件工作台的 `git:<hash>:<line>:<path>`，也就是这个点击在评审视图出现之前的原有行为；两条路都拒绝时把文件工作台的 focus 留在 `viewFocus` 队列里等它挂载。文件工作台按 `(revision, path)` 建标签，同一路径在不同提交下各占一条标签。宿主缺 `show` 端点时文件行仍可点，悬浮卡降级为“预览不可用”。
- 分页：首屏默认 400 条（Loader 行 `config.maxCommits`），历史列表每点一次"加载更多"取 100 条，单次请求上限 5000。
- 对比模式：面板头多一组「历史 / 对比」切换，对比面读一条 `base...head` 区间（三点语义，提交集是 head 独有、文件集按 merge-base..head，ahead / behind 同一次 pin），整块是懒 chunk，第一次进对比模式才取。它不新增会话标签，与历史模式共享同一个左栏宽度与收起状态；细节见「对比模式」。
- 空态与错误态：未选会话、Git 服务不可用、不是 git 仓库、空仓库、读取失败各有文案与重试；头部有刷新按钮。

## ref chip 配色

历史行的 chips 是这套配色唯一的落点：客户端按引用名算出家族，写进 chip 的 `data-tone`，样式表只把家族映射成色相。家族表在 `ref-tone.ts`，色相映射在 `styles.ts` 的 `.gx-ref` 段。

判定规则：

1. 分支按首个 `/` 之前的那一段取家族（`feat/skill-aliases` 是 feature，`fix/ref-chip-tones` 是 fix），没有 `/` 时整名就是那一段（`main`、`staging`）；比较前统一转小写，所以 `Main` 与 `main` 同族。
2. 远端引用先剥掉远端名再按分支判：`origin/main` 归 trunk，`origin/feat/x` 归 feature，`upstream/develop` 归 develop。剥完是 `HEAD` 这类 git 路标时没有家族可归，落 other。
3. 标签按四种形状判，顺序是预发布、发行版、包标签、其他：预发布排最前，因为 `dsh-jump@0.1.0-rc.1` 同时带着包标签的 `@` 与预发布后缀，后缀是更具体的那件事。

| `tone` | 命中名字或形状 | 色相来源 token | 观感说明 |
| --- | --- | --- | --- |
| `trunk` | `main` `master` `trunk` `prod` `production` `stable` | `--dsw-alias-brand-primary` | 品牌主色，与面板 accent 同一个色，改动前所有 chip 都是它 |
| `develop` | `develop` `development` `dev` `devel` `next` `staging` `stage` `preview` `integration` `nightly` | `--dsw-alias-state-business-primary` | 业务蓝，比品牌色偏冷 |
| `feature` | `feat` `feature` `features` | `--dsw-alias-state-success-primary` | 成功绿 |
| `fix` | `fix` `fixes` `bugfix` `bugfixes` `hotfix` `hotfixes` `bug` `bugs` | `--dsw-alias-state-error-primary` | 错误红 |
| `release` | `release` `releases` `rel` `rc` `publish` `dist` `deploy` | `--dsw-alias-state-warn-primary` | 警告琥珀 |
| `docs` | `docs` `doc` `documentation` `readme` `notes` | `--dsw-alias-label-tertiary` | 三级文字灰，十二族里最淡的一档 |
| `chore` | `chore` `chores` `build` `ci` `test` `tests` `testing` `refactor` `perf` `style` `lint` `deps` `dependabot` `renovate` | `color-mix(in oklab, var(--dsw-alias-state-business-primary) 55%, var(--dsw-alias-state-success-primary))` | 业务蓝与成功绿按 55 : 45 中和，介于 develop 与 feature 之间 |
| `other` | 首个 `/` 前的段不在上表；远端剥完仍是 `HEAD` 这类路标也在此 | `--dsw-alias-brand-primary` | 与 trunk 完全同色，未知名不另给色相 |
| `tag-release` | `v1.0.0` `1.2.3` `v2.1` `v1.2.3+build.7` | `--dsw-alias-state-warn-primary` | 与 release 同一琥珀，另叠 10% 同色填充 |
| `tag-package` | `dsh-jump@0.1.0` `pkg@1.2` `@scope/pkg@1.2.3` | `--dsw-alias-state-business-primary` | 与 develop 同一蓝，另叠 10% 同色填充 |
| `tag-prerelease` | `v1.2.3-rc.1` `2.0.0-beta` `1.0.0-alpha.2` `dsh-jump@0.1.0-rc.1` | `color-mix(in oklab, var(--dsw-alias-state-warn-primary) 55%, var(--dsw-alias-state-error-primary))` | 警告琥珀偏红，另叠 10% 同色填充 |
| `tag-other` | `260927` `latest` `baseline` 这类不以版本号形状开头的标签 | `--dsw-alias-label-tertiary` | 与 docs 同一灰，另叠 10% 同色填充 |

设计口径：

- trunk 与 other 都落到 `--dsw-alias-brand-primary`，而面板的 `--gx-accent` 正是同一个 token，所以这两族拿到的是改动前所有 chip 的颜色：名字没被任何约定认领时不会被硬猜进某一族，已经存在的分支名也不会因为分色而换色。
- 四种 tag 在各自色相上再叠一层 `color-mix(in srgb, var(--gx-ref-tone) 10%, transparent)` 底色，分支 chip 只描边不填充。`release/1.3`（分支，release 族）与 `v1.3.0`（标签，tag-release）色相相同，靠这层填充在同一条历史里仍然分得开。
- 颜色是名字的冗余编码，不是唯一信号：chip 里有名字文本，悬浮出全名，右键菜单按引用名说话，所以灰度截图与色觉差异都不影响读懂一行。
- 不加图例控件，也没有设置项：十二行表本身就是图例，而让读者逐仓库挑颜色，会把「哪一族是哪一色」变成每个仓库一份的地方知识。

边界：范围浮层与顶栏分支切换器都不上色，只有历史行的 chips 走这套表。

- 范围浮层（按所有分支 / 本地分支 / 远端分支 / 标签分组的那层）不上色：类别已经由分组标题给出，再按家族上同一件事两遍，而浮层行还要放「当前」标记与选中勾。
- 顶栏分支切换器不上色：颜色在那一处会被读成工作区状态（红＝有问题），而它回答的只是「当前在哪个分支」，每行已有「当前」标记与被其他工作树占用态。

## 对比模式

面板的第二个模式读一条 `base...head` 区间：左栏换成这一区间的提交清单或文件清单，右栏读选中那一行的内容。它是同一个会话标签的第二种读法，不新增标签，也不 checkout 任何东西。

- 三点语义：`x...y` 的提交集是 y 独有的提交，文件集是 merge-base..y 的改动，ahead / behind 也取自同一个 merge-base。两点 diff 会把基线自己后来的提交算成本分支的改动，那回答的是另一个问题。两端在 pin 的时候就解析成完整对象 id，提交列表、文件列表与单文件详情读的都是这一份 pin，所以 ref 在两次读之间移动不会把两份列表拆到不同范围上。基线解析按远端 `origin/HEAD`、本地 `main`、本地 `master` 依次回退，都没有则让读者自己选；游离 HEAD 照常可用。
- 入口三条：面板头「历史 / 对比」两个按钮直接切模式（不新增会话标签，切回来还是离开时的模式）；提交详情头部的「与 HEAD 对比」把选中提交当 base、`HEAD` 当 head 直接进对比模式；外部以 `compare:<base>:<head>` focus 交下来（命令面板与别的视图都经 workbench 服务投递），到达后切模式并把这一对交给对比面。focus 可能早于懒 chunk 落地，所以它先在视图状态里等，对比面挂载后自己取走并回执。
- 出口：模式切换回「历史」；提交详情头的「在 Git 面板打开」把该提交交回历史栏（切回历史并选中它）。另有一条跨视图出口，「在文件面板打开」把该文件路径交给文件工作台。
- 只读边界：子命令走八条白名单（`rev-parse`、`symbolic-ref`、`merge-base`、`rev-list`、`log`、`diff`、`for-each-ref`、`cat-file`，`config` 故意不在内），每条 diff 一律带 `--no-ext-diff --no-textconv`，spawn 环境固定 `GIT_EXTERNAL_DIFF` 为空（`READ_ONLY_ENV`）；路径只接受工作树内的仓库相对路径，反斜杠在两侧都按分隔符处理，`../` 出不去。只读是代码性质而非纪律：检查落在 spawn 之前，新加的调用方忘不掉。
- 懒 chunk：对比面整块在 `lib/client.compare.js`，第一次进对比模式才取，之后常驻；取失败给错误行与重试，失败不缓存，所以一次瞬时 404 不会让对比模式在整页生命周期里不可达。没接上对比面的宿主不画模式切换，而不是画一个点了什么也不发生的按钮。
- 与历史模式共享左栏：宽度走同一套 `pane-width` 存储，收起状态用同一个键（按视图 id 而不是按模式），所以在一个模式里收起的左栏在另一个模式也收起。窄窗（≤720px）下两栏上下堆叠，左栏保住一条可读的高度带并在带内滚动，右栏拿走剩下的空间。
- per-session 记忆：模式、pin 的两端、当前页签（提交 / 文件）、选中的提交或文件都记在视图的会话记录里（`view-memory.ts` 的 `mode` 与 `compare` 两个字段），切到别的标签再回来落在原处。记录只在内存里，页面重载从仓库当前的默认对开始。
- 读数口径：未知不是零。二进制文件没有行数、读失败没有数字，两者都写成「二进制」或「未知」而不是 `+0 −0`；区间读不出来时整块读数不出现，只留错误行。

## 提交行右键动作

历史列表的提交行右键即先选中该行，菜单按新建标签、新建分支、检出、拣选、回退、合入、变基、重置、复制哈希、复制描述的次序排列，共十项。菜单与表单都绑定打开时的会话：会话切换后再提交会被放弃并提示，不会把旧提交的哈希发到新工作树。写动作只在宿主承认对应 operation 已实现时才出现（探针用一个不存在的对象 id，宿主在写之前就停），更老的宿主只看到两行复制；哈希不是完整对象 id 的行整组禁用并写明原因。

- 新建标签：轻量标签直接指向提交；附注标签必须填说明，落成一个 tag 对象。名称先按形状过滤（不能以 `-` 开头、不能带 `refs/` 前缀、不能是 `HEAD`、不能含空白 / `..` / `@{`），再交给 `git check-ref-format` 与 `show-ref` 判重。只写引用，不移动 HEAD。
- 新建分支：同一套名称校验。默认只建引用，勾「同时检出」才切过去，脏工作区沿用切换分支的自动 stash；同名分支已存在时拒绝，不覆盖。
- 检出此提交：`git switch --detach <hash>` 进入游离 HEAD，不建分支；工作区脏时先自动 stash 再放回，`pop` 冲突保留 stash 条目。它只移 HEAD，不碰任何分支。
- 拣选此提交：`git cherry-pick`，在当前 HEAD 上生成一个新提交。要求工作区干净且没有未完成的合并 / 变基 / 拣选 / 回退；合并提交必须选主线父（1 到父数，Host 用真实父列表复核）；表单打开时主线父未选择，选好之前提交按钮不可用。冲突保留现场（未合并的索引项与 sentinel），不自动 `--continue` / `--abort`，由读者在终端里继续或中止。空改动按 sentinel 识别后 `--skip` 清序列并回报「已跳过」；其他失败会中止序列并把仓库标成 `unknown`，面板先刷新才允许下一次写。
- 回退此提交：`git revert --no-edit`，生成反向提交；前置、主线父与冲突口径同拣选。
- 合入当前分支：`git merge --no-edit`，默认走 git 自己的判据，能快进就快进；勾「即使可以快进也生成合并提交」才加 `--no-ff`。游离 HEAD、脏工作区、未完成序列都拒绝。冲突保留 `MERGE_HEAD` 与未合并路径；exit 0 但 HEAD 没动报 `noop`，不冒充成功。
- 变基当前分支到此提交：只跑非交互 `git rebase <hash>`，`-i` 永远不出现，因为本端点没有编辑器可等。会改写本分支的提交哈希，是唯一让旧哈希消失的动作。冲突按 `rebase-merge` / `rebase-apply` 识别并保留现场。游离 HEAD、脏工作区、未完成序列都拒绝。
- 重置当前分支到此提交：`git reset --soft|--mixed|--hard <hash>`。表单默认 Soft，三档各自写明对 HEAD、索引、工作区的影响：
  - Soft 只移 HEAD；索引与工作区原样保留，原来的改动仍留在暂存区。
  - Mixed 移 HEAD 并把索引重置为目标的树；工作区文件不动，原改动变回未暂存，只存在于被丢弃提交里的路径变成未跟踪文件。
  - Hard 把 HEAD、索引与工作区都换成目标的树，未提交的改动会被丢弃；目标树里已成受跟踪文件的同名未跟踪文件也会被覆盖（git 自己的规则，不做保护）。
  前置是「本地分支 + `expectedHead` 匹配 + 哈希是 commit」；游离 HEAD 三档都拒绝，工作区脏不拦 Soft / Mixed，也不额外拦 Hard，丢弃未提交改动正是它的语义。不自动 stash，不跑 `git clean`（目标树之外的未跟踪文件原样保留），也不检查未完成序列：`--hard` 正是中止一次合并 / 拣选 / 回退的手段。Hard 还要求先输入当前分支名，输入不一致时确认按钮不可用；Host 收到 `mode: "hard"` 时用仓库当前分支再复核一次，手写请求绕不过去。成功后右栏选中目标提交，快照、历史、分支清单与工作区摘要一起刷新。
- 复制提交哈希：写完整对象 id，不是行上显示的七位。
- 复制提交描述：写未截断的 subject 原文。

十项共同的边界：写请求是封闭 union，没有自由 argv，也没有 `cwd`，哈希必须是完整对象 id；`expectedHead` / `expectedBranch` 是前置，Host 在动手前复核（后者对 Hard 必填），拒绝时仓库保持 `unchanged`。冲突一律不自动解决。首期不做 push、强制更新、签名与交互式 rebase，也不做 `git clean`。

## 提交行与 ref 的右键菜单

提交行本身的十项动作见上一节，这一节说的是同一行上的引用。历史行的分支、标签与远程分支 chip 各自可右键：chip 上的菜单回答「对这个引用做什么」，行空白处的右键仍是提交菜单。两者不共用一套 action id（`commit.*` 与 `ref.*`），也不互相顶替。`Shift+F10` 与 ContextMenu 键永远开提交菜单，键盘没有「指针下是哪个 chip」这回事。所有写行与提交菜单一样绑定打开时的会话：会话切换之后，表单行会放弃并提示，分支检出直接不执行，都不会把旧工作树的引用发到新工作树去改。

- 标签 chip 三项：检出此标签、删除标签…、复制标签名。
  - 检出由宿主自己 `git rev-parse <ref>^{commit}` 剥离，再 `git switch --detach <commit>`。客户端只发标签名，不发对象 id，所以标签在页面加载之后被改写时仍落在它现在指向的提交上。附注标签（以及标签指向标签）由 `^{commit}` 一次剥到底，不手写 peel 循环；标签不存在时按 `invalid-request` 拒绝，HEAD 不动。
  - 它进入游离 HEAD，不创建本地分支，也不动任何分支指针。工作区脏时沿用检出提交的自动 stash：先暂存，切换后放回，恢复冲突时保留 stash 条目并把结果标成 `partial`。
  - 删除先用 `show-ref --verify` 证明 `refs/tags/<name>` 存在，缺失就拒绝，不靠 git 的文案。
- 本地分支 chip 四项：检出此分支、重命名分支…、删除分支…、复制分支名。
  - 检出直接走顶栏那个 `switchBranch` 端点（`git switch --no-guess <分支名>`）：自动 stash、被其他工作树占用、名字形状校验全是同一条路径，不另造一份切换或暂存逻辑。被别的工作树检出的分支由 git 原样拒绝，本面板不改写那句原因。
  - HEAD 已经在该分支上时这一行禁用并写明「已经在当前分支」，不是隐藏：菜单的第一行在两个分支之间变没，读起来就是另一个菜单。
- 远程分支 chip 一项：复制远程分支名。远程引用在本面板里只读：要检出得先建本地跟踪分支，那不在这个面板的范围内。
- 删除分支只用 `git branch -d`，不做 `-D`。`-d` 会拒绝还没并入当前分支或上游的分支，那句拒绝就是面板承诺的安全边界；`-D` 会把它绕过去，而右键菜单不该有一个「明知会被 git 拒绝却照样删掉」的入口。
- 检出成功后的落点按动作选：检出标签选它剥出来的那个提交（游离），检出分支选该分支的 HEAD。两条路径都刷新快照、历史、分支清单与工作区摘要；分支检出复用顶栏共享 store 的 revision，所以面板与顶栏不会对「当前是哪个分支」有不同说法。
- 五件不做的事，各有理由：
  - Push Tag：本面板不联网，也不 fetch、不 push。推远端要凭据、要处理 non-fast-forward 与权限拒绝，那是终端的活。
  - Push Branch：同上；而且「推到哪个远端、用哪个远端分支名」是一次右键承担不了的对话。
  - Create Archive：`git archive` 产出的是一个文件而不是仓库状态，本面板没有「把文件放哪」的对话，生成物会落在一个读者没选过的位置。
  - Unselect in Branches Dropdown：这个动作描述的是另一个客户端下拉框里的选中状态。本面板的分支选中就是历史光标与顶栏当前分支，右键引用菜单不拥有它们。
  - View Details：提交详情已经在右栏，选中那一行就是看详情；再放一行只会把读者刚做过的点击重复一遍。

## 引用提交

提交详情面板头部右侧有一个「引用」按钮，把当前选中的提交插进输入框，成为一颗结构化 chip。

- 三种拼写：chip 显示 `<短哈希> <subject>`（subject 单行、超过 60 字符按词边界截断加 `…`）；草稿里的可见文本是 `[git commit <短哈希>]`；发送给模型的是 `[git commit <完整 hash>] <subject> · <refs> · <作者> · <YYYY-MM-DD>`。refs 为空时该段整段不出现，不会留下空 `()` 或连续分隔符。
- 为什么不是 `@path` 那种写法：`@` 开头会被宿主的文件引用 prompt 当成路径，`/` 开头会被 Enter 裁决当命令，`dsh-session:` 会触发会话解析。`[git commit …]` 三种解析器都碰不到。
- 日期按读者本地时区算，与面板里提交行显示的日期同源；两处口径不同会读成 bug。
- 写入是双通道：span 只从槽位 props 的 `captureInsertion()` 取（它是 detect 坐标加 `draftRev`，`InputState.draft.length` 是 clipboard 长度，草稿里有 chip 时两者不等，拿后者当 span 会越界），chip 走 `conversation.input.for(sessions.scope(id)).insertReference(...)`。`insertReference` 对过期 revision 是静默 `false` 而不是抛错，所以失败后用新 span 重试一次，仍失败降级 `insertText(clipboardText)`，再失败给 notice 与 console 提示，不抛错。
- source 名 `lionad.git`，trigger `@`，`showGroupTitle: false`，`candidates()` 恒返回空数组：它只做发送时的身份，不参与 `@` 菜单。发送时宿主按 source 名找 `codec.serialize`，找不到就拒绝发送并保留草稿，所以 chip 与 source 必须同包同版本发行。
- chip 的 `ref` 是 JSON（`hash` / `subject` / `refs` / `author` / `date` / `short`），`codec.serialize` 从它重建模型文本；解析失败回退 `[git commit <ref>]` 而不抛错，否则一颗坏 chip 会让整条草稿发不出去。
- 点击 chip：跳到 Git 视图并选中对应提交（历史行光标与右栏详情都跟着走）。source 的 `openReference` 把 `ref` 里的 `hash` 解析成 `commit:<小写 hash>` 再交给工作台：先走会话寻址的 `views.open`，它不可用时先把 focus 排进 `viewFocus` 队列再切视图（视图懒挂载，队列必须早于切换），切换没落地就把排队的 focus 撤回，免得下一次无关挂载把光标挪走。拿不到会话、`ref` 解析不出或 `hash` 不是 4-64 位十六进制、会话不匹配、宿主没有切换能力时返回 `false`，点击退回编辑器默认手势。
- 禁用条件：没有会话、宿主没给输入面、输入阶段不是 `plain`（正在发送 / 裁决 / 命令态）时按钮 `disabled`，原因写在 `title` 与 `aria-disabled` 上。缺 `insertReference` 不禁用，因为那时会降级成纯文本，引用仍然可读。宿主不发布输入阶段时按「未知」处理而不是当成忙，否则老宿主上按钮会永远灰着。
- 兼容边界：结构化引用面（`insertReference` / `InputTriggerSource` / `codec`）从宿主 0.2.0-rc.2 就有，`engines.dsh` 地板不用抬。`inputTriggers` 与 `conversation` / `sessions` 都是软探测：没有 `inputTriggers` 时 source 不注册、插入降级纯文本；没有输入面时按钮禁用并给原因。插件被卸载后草稿里留下的 chip 发不出去，这是可恢复状态（删掉 chip 即可发），不是数据损坏。
- 本轮不做气泡渲染：发送后用户消息按模型文本原文显示，自定义 `UserText` 规则留到后续。

## 快捷键

| 动作 | 键 | 说明 |
| --- | --- | --- |
| 打开 Git 面板 | `⌘⇧G` | 由核心包注册，desktop 承诺；web 点标签栏「Git」 |
| 刷新快照 | — | 头部 `↻` 按钮；刻意不占全局刷新键 |
| 移动变更栏光标 | `↑` / `↓` / `Home` / `End` | 光标走过目录头与文件行；进入视图时已落在第一个文件行上，方向键从这里继续 |
| 打开光标下的文件 | `Enter` | 只在文件行上生效；目录头与目录行不打开任何东西 |
| 移动历史栏光标 | `↑` / `↓` / `Home` / `End` | 跳过没有行的位置；移动即选中，详情面板跟着换 |
| 选中光标下的提交 | `Enter` | 光标已经选中了它，`Enter` 只是把同一件事说第二遍，供只按 `Enter` 的心智模型使用 |
| 移动对比清单光标 | `↑` / `↓` / `PageUp` / `PageDown` | 对比模式左栏的提交页签与文件页签共用；页键按半屏步长移动（与变更、历史两栏同一口径，量自左栏可视高度与已挂载行高）且只认裸键（`data-page-keys="bare"`），Shift 和弦与 Ctrl/Meta 翻页仍归全局层 |
| 打开对比清单光标行 | `Enter` / `Space` | 提交页签选中该提交，文件页签打开该文件；移动光标本身不发请求 |
| 过滤变更 / 搜索提交 | 直接输入 | 各栏面板头的输入框；变更按路径子串，历史按提交信息搜整个仓库 |
| 预览某条分支的历史 | 点范围触发器，或在搜索框打 `branch:<名称>` | 触发器按本地 / 远端 / 标签分组列出全部 ref；token 用空格或 `Enter` 收尾后变成 chip，不 checkout、不动工作区 |
| 选择提交 / 跳转文件 | — | 指针操作（提交行、变更行、父提交 chip、提交详情文件行）；文件行是原生按钮，Tab 可达，Enter / Space 与触屏单击同样触发打开 |
| 提交行右键动作 | 右键提交行 | 右键即选中该行并列出复制与写动作；菜单关闭后焦点回到原行 |
| ref chip 右键动作 | 右键分支 / 标签 / 远程分支 chip | 只对该 chip 出 ref 菜单（检出、删除、重命名、复制），不改变行选中；行空白处仍是提交菜单 |
| 看完整引用名 | 悬浮 | 历史行上的分支 / 标签 chip 最多显示两个、超出 12ch 截断；悬浮弹出完整名字 |
| 过滤本地分支 | 直接输入 | 浮层打开即聚焦搜索框；子序列匹配，命中片段高亮 |
| 移动分支光标 | `↓` / `↑` | 跳过被其他工作树占用的行，两端不循环 |
| 切换到光标行 | `Enter` | 输入法组合中的 `Enter` 不触发切换 |
| 关闭分支浮层 | `Esc` | 焦点归还分支触发器；外部点击关闭只在焦点没落到别的控件上时回收 |
| 调整左栏宽度 | `←` / `→` / `Home` / `End` | 焦点在左栏分隔条上时生效；`Home` / `End` 到最小 / 最大宽度 |
| 调整详情高度 | `↑` / `↓` / `Home` / `End` | 焦点在行分隔条上时生效；`↑` 让详情变高，`Home` 最高、`End` 最低 |
| 调整历史列宽 | `←` / `→` / `Home` / `End` | 焦点在表头某列的列宽手柄上时生效；`←` 变窄、`→` 变宽，每次 16px，`Home` / `End` 到该列最小 / 最大 |
| 恢复单列默认宽度 | 双击列宽手柄 / `Delete` / `Backspace` | 只复位该列，其它三列保持各自宽度；差异全空时整键移除 |
| 恢复全部分隔条默认 | 双击分隔条 / `Delete` / `Backspace` | 清掉存储值，回到样式表的比例默认 |

面板的键盘处理挂在两个滚动容器上，只在焦点落在栏内时生效，不向全局注册；带修饰键的组合一律不接管，留给宿主的快捷键目录。顶栏浮层的键盘处理只作用于浮层自己的搜索框和文档级 `Esc`。

## 已知边界

- 面板不是完整客户端：会写仓库的只有提交行右键菜单里的十项动作、ref chip 菜单里的检出与三种引用编辑，以及顶栏的分支切换。暂存、提交、推送、拉取与 `git clean` 都不在这里做，也没有自由 argv 入口。
- 分支清单只列本地分支：不列远程跟踪分支，也不自动建跟踪分支。`--no-guess` 之后，只在 `origin` 上存在的名字不会被悄悄建成同名本地分支，需要先在终端里 checkout 或 `git branch --track`。
- 自动 stash 只负责切换前后的保存与放回：不做自动合并，冲突时改动留在 stash 条目里等人工处理；也不清理 stash 列表（本插件创建的条目带 `git-explorer: 切换 <分支> 前自动暂存` 说明，需要时自行 drop）。
- 被另一个工作树检出的分支在浮层里禁用，键盘也会跳过：判定来自 `git worktree list --porcelain` 与当前工作树根的字符串比较。
- 单条命令 20s 超时、4MB 单流预算。超大仓库的第一次 `git log` 可能先撞超时；stdout 被截断时查询整体失败，不会拿半页数据画一张缺边的图。
- 首屏只取 400 条提交；更早的历史要点"加载更多"，按 100 条递增，单次请求硬上限 5000，`skip` 上限 1000000。
- ref 过滤是白名单：分支、标签、提交名可用，`HEAD~3` 这类修订语法与 `..` 范围不进来。
- 宿主半需要 `subprocess`、`sessions`、`sessionPersistence` 三个服务；缺 `subprocess` 时服务构造即失败，客户端会显示"Git 服务不可用"。
- 提交详情文件清单是可读入口：悬浮给该提交版本的轻量预览，点击交给文件工作台打开同版本面板；两条路径都只读。
- 仓库目录取自会话的工作目录，会话没绑定目录时回落到宿主默认目录；不是仓库就给空态，不猜父目录。
- 窄窗（≤720px）只隐藏竖向分隔条：那里变更栏与右栏已经上下堆叠，横向分割没有可拖的轴，存储的宽度随样式表规则失效但不会被清除。行分隔条在窄窗照常可用，因为右栏内部「历史 / 详情」始终是竖直方向的分割，换窗口宽度不影响它要分的那个轴。窄窗同时隐藏历史栏的作者列，表头与数据行的 grid 模板同步少一列，否则隐藏后每个标签都会错位；作者列的手柄随单元格一起消失。
- 历史列宽是全局的：一份宽度对所有会话、所有仓库生效，不按仓库区分。未提交行只在工作区脏时出现，干净时不留空行占位。搜索态下该行仍然显示，因为「工作区有未提交改动」是面板常驻事实，与当前查询无关；它不参与「这一页是哪个查询的第几页」的推导，分页与行索引仍以提交数组为准。收窄到当前分支以外的 ref 时该行不出现：那些改动属于工作区检出的分支，不是被预览的那条。
- 行分隔条的高度百分比以右栏高度为分母。窗口改变高度时详情跟着等比缩放，这正是按比例存的目的；代价是拖到一个极矮的窗口时，`180px` 的地板可能占掉超过存储比例的高度。

- 对比模式不做 diff 语法高亮：行内只有增删底色与单色文字，语言着色仍只在评审视图里。
- 对比模式没有 composer 引用 chip：提交与文件都不能以 chip 插进输入框。
- 对比模式不接 PR 平台 API：它读本地 git，不登录、不调远端接口，也不按 commit 聚合文件（提交页签只给提交与改动文件数，单文件 diff 始终按整条区间读）。
- 对比模式只有 RPC：宿主半的三个读端点是 Typert Remote 方法，客户端经连接服务的 `rpc.call` 调用，没有自己的 HTTP 路由。
## 验证

判据脚本以仓库根为 cwd：

```sh
node .nsl/chain/accept-s2-git-data.mjs  # 父边集合对 oracle、泳道不变量、3000 commit < 300ms、argv-only
node .nsl/chain/accept-s3-git-view.mjs  # 变更对真实 status、提交详情对 git show、跳转参数、行窗口
```

单包：`pnpm --filter dsh-git-explorer test`（1106 用例）、`typecheck`、`build`。`test/real-repo.test.ts` 会直接读本仓库，把快照的父边与 `git log --parents` 对一遍。

## 结构

宿主半在 `src/host/`：`parse.ts`（log / refs / porcelain v2）、`lanes.ts`（泳道）、`git.ts`（argv runner 与预算）、`snapshot.ts` / `query.ts` / `detail.ts` / `show.ts` / `branches.ts`（数据端点）、`switch.ts`（切换已有本地分支）、`actions/`（封闭的写端点：`run.ts` 校验与分发、`state.ts` 读动作前置、`names.ts` 校验引用名、`refs.ts` 建标签与分支、删除与改名、剥标签、`history.ts` 拣选与回退提交、`integrate.ts` 合并与变基、`reset.ts` 三档 reset、`queue.ts` 按工作树根串行、`stash.ts` 自动暂存）、`failure.ts`（错误码）。客户端 `model.ts` 负责分组、图布局、行窗口与提交跳转，`cursor.ts` 是两栏共用的键位表与光标落点/跟随计算，`filter.ts` 是变更栏的路径过滤，`history-query.ts` 把「当前这一页是哪个查询的第几页」变成一个请求构造函数（搜索与分页共用它，所以分页不会丢掉查询），`ref-scope.ts` 只决定搜索框里的 `branch:<名称>` 在什么时候算一次收尾、收尾后剩下什么，`scope-picker.tsx` 是面板头的范围触发器与其浮层（分组、过滤、键盘与 portal 定位），`pane-width.ts` 与 `detail-height.ts` 分别是竖向与横向分隔条的存储、夹取与键位翻译（纯函数，测试注入 store），`history-columns.ts` 是历史栏三列的宽度模型与稀疏持久化（同样纯函数、同样可注入 store），`font-scale.ts` 是宿主字号轴、历史行高换算与 `theme` 服务的注入订阅，`view-memory.ts` 是按会话保存浏览位置的记录与其注册表，`working-tree-pane.tsx` 是选中未提交行时的右栏工作区摘要，`view.tsx` 只做装配、拖拽与跳转；顶栏分支面在 `branch-action.tsx`（触发器与浮层）、`branch-search.ts`（子序列匹配与光标移动）、`branch-store.ts`（客户端半共享的分支清单与 revision）。对比读端点在 `src/host/compare/`：`contract.ts` 是八条只读白名单、禁用的 flag、`runReadOnly` 与路径越界守卫，`compare.ts` 负责 pin 两端并读提交集与文件集，`diff.ts` 读单文件详情（带读取预算与 hunk 截断），`types.ts` 是线格式。对比面在 `src/client/compare/`：`view.tsx` 是两栏与头部，`model.ts` 是纯判定（无 React、无 DOM），`copy.ts` 是文案，`runtime.ts` 是三条读的接缝（测试与预览各自注入），`interop.ts` 是 `compare:<base>:<head>` 语法，`chunk-loader.ts` 与 `chunk-entry.ts` 是懒 chunk 的两端（前者只导出 chunk 名与工厂，后者决定 chunk 的公开面，启动包不含 diff 渲染器的断言就靠这条边界），`styles.ts` 是 chunk 自带的样式表，`view-memory.ts` 只是把会话记录的类型再导出一次。判据脚本从 `lib/index.js` 取 `__test`，在没有宿主上下文的情况下驱动解析与泳道。
