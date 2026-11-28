# dsh-pr-review

会话顶栏的「Gitee PR」标签：把一个 Gitee 仓库的开放 pull request 读成一个评审队列，选中一个 PR 即铺开它的改动文件、整文件 diff 与行评论线程。仓库默认取会话工作区的 Gitee 远端：挂载时按会话记忆优先，否则读工作区 git remote 预填输入框并自动加载列表，无远端时保留手动输入。宿主数据层读 Gitee 的 compare、contents 与 comments 接口，客户端把补丁拼进新侧全文，按语言懒加载着色，评论按新侧行号锚在对应代码行下。PR、文件与拖选的行区间能以引用 chip 插进会话输入框；外部以 `pr:gitee:` focus 到达时本视图加载仓库、选中 PR、打开文件并定位行区间。队列有阅读状态：没读过的开放 PR 与读后又有新活动的 PR 算未读，标签右上角以红色数量徽标透出（盒整体自角点向左下偏 0.5em，数字在盒内上移 1.5px），选中即清除。

与 Git 面板的分工：那个读本地 git 的 x...y 区间（对比模式在同一个 Git 标签内切换），这个读远端 Gitee 平台的 PR。两者都是 `conversation.view` 标签，order 116 排在 Git 110 与架构 120 之间。

## 读写口径

写方法原则上允许：宿主不以 405 硬拒非 GET 请求，未知路径无论方法一律 404。本切片只注册读路由，发评论与批准在下一切片（需先实证 Gitee 的 position 语义）；Gitee 客户端的读路径仍钉在 GET，路径来自契约的构造器，token 只随查询串发往唯一 origin。工作区 git 取数只跑白名单内的只读命令（`remote` 与 `remote get-url <name>` 两种形状），argv 直达 spawn，固定只读环境，不拼 shell，不写 git。凭据值只在宿主内存里流动，响应体、日志与客户端 bundle 都不携带它。

## 界面

- 头部：标题、凭据徽章（已配置 / 未配置）、仓库输入框（`owner/repo`）、加载与重新读取。挂载时按会话记忆优先，否则取会话工作区的 Gitee 远端（`repo-default`）预填输入框并自动加载列表；无远端保留手动输入，idle 提示中性不报错。输入框随时可覆盖手动加载，在途的默认答案让位于手动加载与 focus 到达。
- 读数：开放 PR 数量；满页时提示列表已截断（Gitee 不下发总数，满页是唯一诚实的截断信号）。
- 左栏评审队列：按最近更新倒序（同刻按编号大的在前），每行显示编号、标题、作者、源 → 目标分支、状态与草稿标记。列表是一个 tab 停靠点，上下键移动、PageUp/PageDown 移十行、Home/End 到两端。
- 右栏元信息头：编号、标题、状态、作者、源 → 目标分支、评审人及其接受态（已接受 / 待评审），下面是 PR 描述（markdown 渲染）。
- 描述是一条有界带：正文超过约九行（`max-height: 15em`）就裁切，末行渐隐、带下多一颗「展开描述」，点开则描述独占 pane 自己滚动（文件清单与 diff 让位，按钮变「收起描述」钉在底部）再点回来。裁切是纯 CSS 的，所以再长的描述也挤不掉评审面；展开态是 pane 的状态（`data-expanded` 落在 `pull-meta` 上，靠 `:has()` 收起兄弟件）。
- 文件清单：三点比较（merge-base）的改动文件，按增删之和降序、同量按路径升序；每行状态标记（A/M/D/R）、目录弱化的路径与增删读数。清单与队列共用同一套键盘语法。对比被截断时明示仅显示部分文件。
- 右键与快速动作：PR 行右键（或在行上按 Shift+F10 / ContextMenu 键）打开「在浏览器中打开 / 复制 PR 链接 / 引用到输入框」，文件行右键打开「复制路径 / 引用到输入框」。动作只认被右击的那一行，不移动选中项、不写已读水位；菜单关闭后焦点回到该行，复制被拒或新标签可能被拦截时在头部下方留一行状态句。详情身份头另有常驻的「在浏览器中打开」，作用于当前选中的 PR。

- 整文件 diff：新侧全文铺开，删除行插回它在旧侧的位置，双列新旧行号加符号列，增删底色，hunk 头只在补丁视图出现。打开文件即落在第一处改动上方三行上下文。新增文件按纯文件画：单列行号、无符号列、无底色；删除文件读旧侧全文；二进制只报大小。
- 补丁或全文超预算（1MB / 5000 行）、hunk 被截断、或全文盖不住 hunk 时退回只画变更块，并明示补丁已截断。
- 语法着色与文件面板、评审地图同源（`dsh-text-highlight`）：首个 diff 取 `client.highlight.js`（74 行语言目录），再取该语言那一个语法块；无块或失败静默保持单色，着色只加不改结构。
- 行评论线程：评论按 `(path, new_line)` 锚在新侧行号上，线程卡渲染在锚定行的正下方，随 diff 一起滚动；`in_reply_to_id` 聚合成回复，缩进加左竖线挂在根评论下。Gitee 不下发 resolved 态，卡片也不画勾选。回复指向不存在的评论时按根评论容忍渲染，同一行多个根按时间先后排。PR 级总评（无行锚）收在元信息头下的「总评」区，限高可滚。评论读失败只换一行提示，diff 照常可读。
- 引用到输入框：元信息头的「引用」写整个 PR，文件清单头的「引用文件」写打开的文件，diff 工具栏的「引用行」写拖选区间（在行上按下、另一行抬起即成区间，单击即单行；工具栏左侧显示当前区间）。chip 标签读作「PR #51 · src/StatCard.ts#L4-L8」，模型文本读作 `[gitee pr owner/repo#51] path#L4-L8`。写入只经宿主 composer 接缝：span 来自 `captureInsertion()`，chip 经会话 facade 的 `insertReference`，修订过期被拒就重取 span 再试一次，两次都拒才退化为纯文本；触发器 source 未注册时直接走文本，因为无 codec 的 chip 会在发送时搁浅整份草稿。facade 每次点击现解，会话代际释放后不缓存旧引用。点击 chip 按 request、switch、take-if-delivered 的顺序跳回本视图并定位。
- focus 入站：`pr:gitee:owner/repo:number[:path][#La-Lb]`，两条交付路径都消费（持宿主 `openView` 能力的调用方经 owner props 的 `viewRequest` 直交并 ack，没有该能力的走 `viewFocus` 队列，挂载时 take 并持续订阅）。到达即加载仓库、选中 PR；path 须在文件清单里，赢过自动打开的最大改动；行区间在 diff 落地后标记并滚动定位（新侧行号，反序区间自动排序）。畸形 focus（多段、绝对路径、`..` 逃逸、零负行号、无文件的锚）整条拒绝而不是截断；不认识的 focus 也 ack，不让 shell 空等；PR 不在列表里则静默丢弃，队列不坏。
- 按会话记住仓库、选中 PR 与打开的文件：宿主切标签会卸载视图，记忆放在视图工厂闭包的 per-session 记录里，切回来仍停在原处并重读该文件；记录只在内存，页面重载从头开始。
- 未读与标签徽标：每个仓库按 PR 记阅读水位（`updated_at` 时刻、head sha、评论最高 id），落 `localStorage` 的 `dsh-pr-review.read-state`（版本化文档，坏形状逐字段丢弃，隐私模式退内存）。未读 = 从未读过的开放 PR，或活动新于水位的 PR（时刻按 instant 比，不认偏移拼写；head 变了时刻没变也算；评论水位只在两边都记过时比）。选中 PR 即写当前水位，刷新以新事实重写，评论落地补记最高 id。徽标是未读 PR 的个数，画在标签条「Gitee PR」按钮右上角：盒整体自角点向左下偏 0.5em（em 随徽标自身字号），计数包一层内 span 在盒内上移 1.5px，`badge.textContent` 仍是计数本身。宿主 `conversation.view` 契约只有 `{id, label}`，没有原生徽标面，故按 dsh-better 同一接缝寻址（`[data-conversation-tabs]` 容器、`role="tab"` 子按钮、语义 `tabLabel` span 的文本，不认哈希类名），注入一个绝对定位 span（角点定位走内联 top/right，跨角与偏移走启动样式表的 transform），MutationObserver 在宿主重建标签条时补画，宿主把标签挪进 More 或改名时静默消失而不是误标。计数与注入在启动半：标签条先于视图可见，启动时对上次仓库拉一次列表（无凭据或失败即静默，不轮询），视图落地列表、选中、刷新时重算。0 不渲染。颜色走 `--dsw-alias-state-error-primary` 与 `--dsw-alias-label-on-color`，亮暗自随。
- 降级态各有自己的句子：未配置凭据、凭据无效、仓库或 PR 不存在、限流、响应过大、超时、读取失败、格式错误。域失败是 200 带错误码，客户端渲染成态而不是坏面板；文件读失败保留清单，只换 diff 区的句子。
- 窄面板让步：详情 pane 是尺寸容器，窄于 560px 时文件清单折成 diff 上方的一条横带，而不是把 diff 列挤成零宽；此时队列与详情之间的竖直分隔条隐藏（折叠态让位），读者钉过的宽度仍生效，窗口放宽到折叠线以上分隔条回来。
- 两条可拖分隔条：队列与详情之间竖直一条（`pr-review-split-resizer`），总评区底边水平一条（`pr-review-overall-resizer`，无 PR 级总评时不渲染）。两条都由共享 `dsh-resize` 接入器驱动，使用原生 pointer 序列与 `setPointerCapture`，拖拽中 body 挂 `dsh-resize-dragging` 及轴向类，禁文本选区并钉住 col-resize / row-resize 光标。栏宽 clamp 200–520px 且给详情留 280px 底，总评高 clamp 96px 起、上限取「pane 高留 200px 给评审区」与「视口 60%」的较小者；拖过之后的总评高度是一个尺寸而不是上限（`data-pinned` + `height: var(--rm-overall-h)`）：只写 max-height 时短讨论永远撑不到新的上限，分隔条两个方向都不跟手，读起来像卡住，所以钉过的值就是高度，复位才回到按内容限高；双击复位出厂默认（栏宽回 fluid 网格、总评回 32%），聚焦后方向键微调 16px、Home/End 到两端、Delete/Backspace 复位。宽度落 `localStorage` 的 `dsh-pr-review.split-width`、高度落 `dsh-pr-review.overall-height`，全局一份，读时不夹用时才夹（term-dock.height 同一纪律），坏形状与低于下限回默认。拖拽被取消（`pointercancel`、丢失 capture 或卸载）时恢复拖前值且不写存储；落点回到起点也恢复原状态。分隔条平时一条弱发丝线，hover / 聚焦 / 拖拽中取 `--rm-accent` 强调色，亮暗自随；三个网格子件显式占列，折叠卸载分隔条时详情不会滑进手柄轨。拖拽中途 pane 折到 560px 以下会卸载手柄，落点仍落库不丢手势。

## 凭据

宿主注入 `credentials` 服务，键为 `dsh-pr-review/gitee`（两段都符合 seam 键文法 `^[a-z][a-z0-9-]*$`，平台 host 由插件用途隐含，id 不带域名）。记录格式是 api-key：

```json
{ "kind": "api-key", "key": "<Gitee 私人令牌>" }
```

读取走 `readRecord`（取 token，仅宿主内存），状态走 `describeRecord`（只回 `{configured, writable}`，永不回值）。token 按请求读取而非启动时缓存，轮换存储的密钥下一次读取即生效。配置入口由宿主凭据面提供。

## 路由

前缀 `/pr-review/api`，读路由 GET；写方法原则上允许，写入口后续切片。`no-store`，同源相对路径：

| 路由 | 答案 |
| --- | --- |
| `GET /credential` | `{configured, writable}`，永不带值 |
| `GET /repo-default?sessionId=` | 会话工作区的默认 Gitee 仓库 `{ok, owner, repo}`；无会话/无 cwd/非仓库/无 gitee 远端/git 读失败是 200 域失败 `{ok:false, error}`，sessionId 缺失或超长是 400 |
| `GET /pulls?owner=&repo=&state=` | 列表投影 `{ok, pulls, truncated}`；state 默认 open |
| `GET /pull?owner=&repo=&number=` | 详情投影 `{ok, pull}`（含 body，供后续切片） |
| `GET /files?owner=&repo=&number=` | 三点比较的文件清单 `{ok, files, mergeBaseSha, truncated}` |
| `GET /diff?owner=&repo=&number=&path=` | 单文件 diff `{ok, diff}`；path 是仓库相对路径，越界即 400 |
| `GET /comments?owner=&repo=&number=` | 评论投影 `{ok, comments}`；锚点字段缺失归一为 null，坏条目丢弃 |

`repo-default` 先解析会话 cwd（活会话头优先，持久化兜底，realpath 归一），再跑白名单 git 只读命令：`git remote` 列名，`git remote get-url <name>` 取地址，origin 优先、再任一 gitee 远端；从 `gitee.com[:/]owner/repo(.git)` 解析两段，https/http/ssh/git URL 与 scp 拼写都认，深路径与非 gitee 主机拒绝。答案只带 owner/repo，远端 URL 可能嵌 userinfo，永不回传。

`files` 与 `diff` 都先读 PR 详情拿 base/head sha，再读 `compare/{base}...{head}`；`diff` 另按 ref 读 contents 拿整侧全文（删除文件读 base 侧）。base64 解码失败（二进制）只报大小，不猜文本。`comments` 读 `pulls/{n}/comments`（单页 100 条），投影只留渲染所需字段：id、path、new_line、body、作者名与登录名、创建时间、in_reply_to_id。

域失败 200 带 `{ok:false, error:<码>}`；参数畸形 4xx；依赖抛错 500（body 是码不是消息，上游消息可能引用带 token 的 URL）。纯 handler 与注册分离，状态码无需活服务器即可测。

## 安装

profile 的 `package.json` 里用 `link:` 指向本包：

```json
{
  "dependencies": {
    "dsh-pr-review": "link:../dsh-plugins/packages/dsh-pr-review"
  }
}
```

本包自带 `cordis.patch.yml`，`dsh.bundle.patch` 指向它：

```yaml
- insert:
    - id: pr-review
      name: 'dsh-pr-review'
```

宿主按包名同时挂载两半：宿主半 `lib/index.js` 注册七条路由（读路由 GET），客户端半 `lib/client.js` 注册 `conversation.view` 的「Gitee PR」标签（order 116）。宿主半 `inject` 声明 `credentials`、`subprocess`、`sessions`、`sessionPersistence`（工作区默认仓库读数的宿主保证，与 PR 对比同一口径），`webServer` 仍走轮询不声明。`dsh.client.inject` 声明 `dsh-workbench-core`，focus 队列与 chip 回跳经它；触发器 source 经 `inputTriggers` 的软探针注册，缺席时引用退化为纯文本。装完要重启宿主。

## 开发

在包目录下直跑 `.bin`（本 worktree 不跑 pnpm）：

```bash
node scripts/build.mjs                    # 产出 lib/ 19 个文件（启动半 ≤54KB，实测 53,923B）
node scripts/build.mjs --check            # 不写盘，比对 committed lib/ 是否过期
../../node_modules/.bin/vitest run        # 全部测试
../../node_modules/.bin/tsc -p tsconfig.json
```

`lib/` 是提交入库的构建产物，profile 安装态不跑构建。宿主半保持未压缩以便阅读，客户端半压缩并受启动预算约束；预算从 48KB 抬到 54KB，本批实测 `lib/client.js` 为 53,923B，因为共享 `dsh-resize` 接入器随首帧分隔条进入启动包约增加 4.6KB。CodeMirror 与高亮目录仍由构建断言留在懒 chunk，不随预算抬升进入首屏。启动半之外是懒 chunk：`client.detail.js` 带 diff 行渲染、评论卡、语法调色板、PR 身份头、选区工具栏、行右键菜单、引用写入状态机与 focus 语法解析（引用只能从渲染出的 diff 发起，字节随 chunk 按需取），选中 PR 时取，行菜单在首次右键时也会取本 chunk；focus 入站也先取本 chunk 再由其解析交付，外部焦点不触发取 chunk。`client.styles.js` 带视图样式表，首次挂载视图时取：表里每条规则都 scoped 在视图根下，启动页花不到它；启动半只留根尺寸规则（宿主先于 chunk 量面板高度，`--rm-*` 变量也定义在这）与徽标规则（标签条先于视图可见）。样式取失败静默：面板功能完整只是少了修饰，根规则仍撑住尺寸，下次挂载重试。`client.highlight.js` 带语言目录与路由，14 个 `client.lang-*.js` 各带一个语法块（与文件面板、评审地图共用 `dsh-text-highlight` 的源码，按消费包各打一份）。启动半保留引用 codec 与 chip 点击的同步交付（发送期与首次点击不依赖 chunk）、PR 与文件列表（chunk 取失败仍渲染）、阅读状态判定与徽标注入（标签条的未读数先于视图挂载）。构建断言目录、语法、详情渲染、meta/工具栏词汇与视图布局网格不进启动半、chunk 集合与目录逐块对齐。

## 预览

不装宿主也能看：fixture 预览页用同一份视图、样式与文案，对 committed fixture 渲染。列表走宿主自己的 raw→wire 投影，文件清单与 diff 走宿主自己的 Gitee 客户端对 fixture fetch 的读取（compare 投影、base64 解码、整文件拼接都是出厂代码），高亮加载器与路由也出厂，只有传输换成内存里的 chunk。因此预览所示即宿主所产。

```bash
node scripts/preview.mjs                  # 产出 ../../temp/pr-review-preview（index.html + assets.js）
node scripts/serve-preview.mjs            # 构建并起 http://127.0.0.1:5853/
```

`?state=` 直达各态：`list`（默认，自动选中首行；阅读状态全已读，标签条 replica 无徽标）、`default`（fixture 模拟 repo-default 命中 `acme/widget`，无脚本点击，输入框自动预填并加载列表）、`unread`（#37 已读、#51 与 #42 未读，标签条 replica 右上角徽标读 2，不自动选中）、`diff`（选中 fixture PR，自动打开最大改动并落在第一处变化）、`comments`（同 diff，另渲染 fixture 评论：行 4 双线程含孤儿根、行 8 单线程、总评区一问一答）、`comments-long`（总评重复成八条长讨论，默认限高裁切、拖拽展开后完整可见，resizer 验收态）、`body-long`（描述换成整页长文——变更树、验证清单、说明，验收描述的裁切、渐隐、展开与收起；修复前这一态会把文件清单与 diff 挤出 pane 且无处可滚）、`focus`（经队列交付 `pr:gitee:acme/widget:51:src/dashboard/StatCard.ts#L4-L8`，无脚本点击，自动加载并标记行区间）、`select`（focus 之上再模拟拖选 L2-L5，展示选中标记与启用的引用行按钮）、`empty`、`no-credential`、`error`、`loading`、`idle`（无远端的手动态，中性提示）；`?theme=dark` 切暗色。`unread` 与 `list` 两态渲染宿主标签条的同构 replica（`data-conversation-tabs` + `role="tab"` + 语义 `tabLabel` span，几何照宿主 `.tab` 规则），跑的是出厂同一份徽标注入代码；阅读状态用内存存储双替身保证静态态跨刷新确定。页面也可从 `file://` 打开。端口 5853 是本 worktree 的唯一端口（`npx -y @lionad/port-key gitee-pr-review`）。

## 当前范围

已交付工作区默认仓库（repo-default 自动预填加载，记忆优先）、列表与详情投影、凭据状态、三点文件清单、整文件 diff 与懒加载语法高亮、行评论线程与总评、引用 chip（PR / 文件 / 行区间三级，两次被拒退纯文本）、PR 行与文件行的右键菜单（浏览器打开 / 复制链接 / 复制路径 / 引用）、详情头的浏览器打开按钮、focus 入站双路径与行定位、会话记忆、阅读状态与标签未读徽标、预览。当前范围不含：评论写回与批准（下一切片，需先实证 Gitee position 语义）、resolved 态（Gitee 不下发）、跨 PR 的引用候选菜单（source 只给 chip 身份，不产 `@` 候选行）、未读的自动轮询（启动拉一次，视图动作重算）。fixture 为合成数据（`acme/widget`），不含真实仓库数据或真实 token。