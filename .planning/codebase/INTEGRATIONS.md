# 外部集成（External Integrations）

更新: 2026-11-27

## 外部服务

**上游场景源（唯一外部内容依赖）：**
- ascii.rest（作者 bas3line，MIT）——git 依赖：`ascii.rest@github:bas3line/ascii#c556be4284a97599f78197c09ba744ad11c0145e`（包版本 0.4.0）
  - 构建期用法 1：`packages/ascii-rest-scenes/scripts/generate-catalog.mjs` 遍历其 `dist/pieces/*.js` 抽 `meta` 生成 `src/catalog.generated.ts`（生成头写明 `Scenes: 34`；产物烧录 `repository: bas3line/ascii, commit: c556be4, packageVersion: 0.4.0`）
  - 构建期用法 2：`packages/dsh-client-ui-skin-ascii-rest/scripts/build.mjs` 逐个把 `ascii.rest/pieces/<id>.js` 打成 `lib/client.<id>.js` 分块（实测 34 个场景分块）
  - 运行期用法：`src/client/scenes.ts` 静态内联默认场景的 import——默认场景随入口走，取块失败也有兜底
  - Auth：无，运行期零网络请求

**PostgreSQL（`packages/dsh-pg-console`，唯一由读者配置的外部数据库）：**
- 客户端：宿主半的 `src/host/pg.ts` / `pool.ts`，用 `pg` ^8.23.1 与 `pg-cursor` ^2.22.1 建连接池。地址与凭据全部来自注册表条目（读者在面板里手填，或从一个 `.env` 文件的 `DATABASE_URL` 取；`src/host/env.ts` 只解析 URL 里的口令与缺省库名，host/port/db 以条目为准）
- 凭据不回落：读响应只报 `hasPassword`，口令永不出宿主半；`registry.json` 降级文件 0600 原子写
- 只读守卫（`src/host/guard.ts`）：只读条目是事故闸而不是安全边界，因此守卫在 SQL 会话入口拦下六种把会话或事务翻回读写的语句形态与 `RESET ALL`，并且先对字符串、引用标识符、注释与美元体做等长遮罩再匹配（`SELECT 'SET default_transaction_read_only = off'` 不会被误拒，`SET …; DELETE …` 粘贴成一条仍被拦）。写动作只走封闭的写意图联合类型（`src/host/write.ts`），不拼 SQL
- 每会话默认：8 个 GUC 经 `set_config` 施加，`RESET ALL` 恢复；长查询可取消（CancelRequest）
- 网络面：只在读者配置了条目之后连那一个 PostgreSQL；无遥测、无第三方服务

**Gitee API v5（`packages/dsh-pr-review`，唯一会出网拉平台数据的集成）：**
- 客户端：`packages/dsh-pr-review/src/host/gitee.ts`，单 origin、GET only、每请求一个 token
  - 基址常量 `GITEE_API_BASE = "https://gitee.com/api/v5"`（`src/shared.ts`），路径由 `src/host/contract.ts` 的 `pullsPath` / `pullPath` / `contentsPath` / `comparePath` / `commentsPath` 五个 builder 生成，token 只挂到这一个 origin 的查询串上
  - 三条预算（面板可交互、平台在远端，`src/host/gitee.ts` 顶部注释写明）：`TIMEOUT_MS = 15_000` 的 AbortController 死线、`MAX_BYTES = 4 MiB` 的增量输出上限、`MAX_RETRIES = 2` 的 429 退避（`RETRY_DELAY_MS = 1_000` 起翻倍、尊重 `Retry-After`）。限流响应头实测并不下发，退避是唯一的配额防线
  - 错误面不外泄：上游消息可能回显 URL 而 URL 带 token，因此 `src/host/routes.ts` 只回错误码，原始 body 不出这个模块
  - Auth：宿主 `credentials` 服务里的 Gitee 令牌（`inject` 含 `credentials`）；未配置时面板显示「未配置凭据」，不是报错
- 面板侧路由（`/pr-review/api/*`，见下方「DSH Web 宿主」）与本地 `git` 取数分离：PR 列表、详情、文件与 diff 走 Gitee；`repo-default` 与仓库识别走本地 `git`（argv-only spawn、固定只读环境，`src/host/workspace.ts`）

**DSH 市场索引与社区目录（构建期发布面，`scripts/` 三个根脚本）：**
- `@deepseek-ai/dsh-plugin-market-index` 0.2.1-rc.4（根 devDependency，传递依赖 `@deepseek-ai/dsh-package-manifest@0.2.1-rc.4` + `semver ^7.8.5`，peer `@deepseek-ai/cordis ~4.0.5`）
  - 用法：`scripts/build-market-index.mjs` 动态 `import()` 它，拿 `parseMarketIndex(index, INDEX_URL)` 按宿主 format 1 规则重解析刚生成的 `market/index.json`，再用 `marketInstallTarget(name, version)` 打印解析出的安装 spec。校验失败即抛，脚本不会写出坏索引
  - 索引里的绝对 URL 由脚本常量提供：`INDEX_URL = https://raw.githubusercontent.com/Lionad-Morotar/dsh-plugins/main/market/index.json`（相对 icon 引用与条目身份都相对它解析）。库址与目录不再有第二个常量，一律取自包 `repository` 字段的 `url` 与 `directory`
  - Auth：无，纯本地 npm 包，不发网络请求
- awesome-dsh-plugin 社区目录（外部开源项目，非本仓依赖）：`scripts/build-awesome-entry.mjs` 把条目 YAML 写到 `market/awesome/`，若 `$AWESOME_DSH_PLUGIN_ROOT`（默认 `/tmp/awesome-check`）下存在 `scripts/lib/entries.mjs`，就 import 它的 `validateEntries` 用目录自己的规则复核；还要 `js-yaml` 解析，二者任一缺失只 warn 跳过
  - 目录约定（脚本里写死）：文件名 `<owner>__<repo>--packages-<name>.yml`，`url` 指向 `github.com/<owner>/<repo>`（有 `repository.directory` 时才拼 `tree/main/<directory>`），`name` 形如 `<owner>/<repo>#<name>`，`icon` 必须是 `raw.githubusercontent.com/.../assets/icon-180.png`（目录拒收 SVG）
  - 当前唯一产物 `market/awesome/Lionad-Morotar__dsh-jump.yml` 指向独立仓 `Lionad-Morotar/dsh-jump`，不是本仓的 `tree/main/packages/...`
- `npm`（外部命令）：`scripts/check-market-manifest.mjs` 对每个可投稿包跑 `npm pack --dry-run --json --ignore-scripts`，把返回的文件清单当事实源——断言 `package.json`/`cordis.patch.yml`/`README.md`/`LICENSE` 在包内、`lib/` 与 `locale/` 至少各有一个文件、`icon` 指向的文件在包内，且清单里不含任何 `src/`、`test/` 前缀
- `xmllint`（外部命令）：同一脚本对 SVG 图标跑 `xmllint --noout`；命令不存在（`error.code === "ENOENT"`）时静默跳过，其他失败记为「图标不是合法 XML」

**系统剪贴板（`packages/dsh-slash-commands`，唯一会拉起外部进程做剪贴板写入的集成）：**
- 三条路径一次复制同时触发，探测面全在 `src/clipboard.ts`：

| 路径 | 触发判据 | 外部调用 | 可否验证 |
| --- | --- | --- | --- |
| `native` | `process.platform` 且 `SSH_CONNECTION` 未设置 | darwin `pbcopy`；win32 `clip`；linux 依次 `wl-copy` → `xclip -selection clipboard` → `xsel --clipboard --input` | 能，看退出码 |
| `tmux-buffer` | `$TMUX` 非空 | `tmux load-buffer -w -`；`LC_TERMINAL=iTerm2` 时去掉 `-w` | 能，看退出码 |
| `osc52` | 总是 | 无子进程，`process.stdout.write` 发 `ESC ] 52 ; c ; <base64> BEL`；tmux 内改发 DCS 透传包装（内部 ESC 全部双写） | 不能，终端可静默忽略 |

- 探测面与判定：`SSH_CONNECTION` 存在即彻底跳过 native（否则写的是远端机器剪贴板）；`TMUX` 决定 buffer 与透传包装；`LC_TERMINAL` 决定 tmux 参数。进程不存在（`ENOENT`）记为 `MISSING_TOOL = -2`，与「跑了但失败」区分——机器上根本没有工具时不算降级
- 每次 helper 统一 2 秒上限（`HELPER_TIMEOUT_MS`，`src/index.ts`），超时按失败处理并 kill 子进程；native 先发、最后 await，避免复制进程比用户切换窗口慢
- OSC 52 内容只写进终端 fd，不经日志（日志会转义控制字符，破坏序列）

**输入法轮次（`packages/dsh-better`，唯一碰操作系统输入法的集成）：**
- 页面在浏览器沙箱里没有切系统输入法的 API，因此这件事由宿主半做：`/better/api/ime` 收一个词，`begin` 打开一轮、`end` 收尾（`src/host/ime-route.ts`）。实现是 `src/host/ime-switch.ts` 的 `createInputMethodRound`，用 `osascript` 跑一段事件 tap 脚本，敲一次 Shift 把输入法切到英文、再敲一次切回
- 刻意不切「输入源」：`im-select` 切到 ABC 再切回来会让 macOS 把这个输入上下文从 Chromium 输入框上摘掉，之后 `compositionstart` 不再到达，候选窗与中文在整窗生命周期内失效（代码里记了真机实测）。Shift 是各中文输入法都有的中/英开关，且是对合运算，因此一轮下来用户原本的模式必然复原
- 平台边界：非 darwin 一律安静返回 true（没有可对位的输入法开关）。失败也安静按契约处理——这是输入框打字前的顺水人情，报错会把输入功能一起带走；`end` 失败则保持这一轮打开等重试，`sweep` 给一轮设上限，防止页面开轮后崩掉把机器永久留在英文态

**DSH Web 宿主（Cordis 上下文，全部 28 个声明 `dsh.client.platform: "web"` 的包）：**
- 宿主半的服务面按包收窄，`inject` 声明如下（实测各包 `src/index.ts`）：

| 服务组 | 消费包 |
| --- | --- |
| `["subprocess", "sessions", "sessionPersistence"]` | `dsh-git-explorer`、`dsh-pr-explorer`、`dsh-review-map`、`dsh-term-dock`、`dsh-testboard` |
| `["sessions", "sessionPersistence"]` | `dsh-pg-console`（`storageDomain` 与 `webServer` 都是有界软探测，不算 inject） |
| 同上 + `credentials` | `dsh-pr-review` |
| `["fs", "sessions", "sessionPersistence"]` | `dsh-fs-explorer`、`dsh-preview-more` |
| `["sessionProjections"]` | `dsh-session-activity`、`dsh-session-interruption`、`dsh-session-timing`、`dsh-turn-clock` |
| `["commands", "settings", "configEditor"]` | `dsh-more-config` |
| `["commands", "sessionTitle"]` | `dsh-slash-commands` |
| `["agents", "subprocess"]` | `dsh-repo-harness` |
| `[]`（全部软探测） | 其余 22 个发行包，含 `dsh-arch`（`storageDomain` 软探测）、`dsh-better`、`dsh-chat-search`、`dsh-wakeup`（后三者经 `ctx.get("webServer")` 有界轮询，等宿主把 web server 挂上来再注册路由） |

- 客户端半的服务面（各包 `src/client/entry.ts` 的 `inject`）比宿主半宽，按能力分四层：`slots` + `locale`（几乎所有视图包）、`workbench`（`dsh-arch`、`dsh-fs-explorer`、`dsh-git-explorer`、`dsh-pr-explorer`、`dsh-pr-review`、`dsh-review-map`、`dsh-term-dock`、`dsh-fav-explorer`）、`remote`（`dsh-fs-explorer`、`dsh-fs-markdown`、`dsh-git-explorer`、`dsh-fav-explorer`）、具体业务服务（`commandUi` / `sessions` / `workspaces` / `uiWorkspace` 给 `dsh-slash-commands`，`contextMenus` 给 `dsh-workspace-open-local`，`configForms` 给 `dsh-more-config` 与 `dsh-session-timing`，`fsExplorer` 给 `dsh-fs-markdown`，`commandPanel` 给 `dsh-fav-explorer`）
- 包与包之间的客户端依赖写在 `package.json` 的 `dsh.client.inject` 里（宿主据此排序与门控）：`dsh-workbench-core` 被 8 个包声明为前置（`dsh-arch`、`dsh-fav-explorer`、`dsh-fs-explorer`、`dsh-git-explorer`、`dsh-pr-explorer`、`dsh-pr-review`、`dsh-review-map`、`dsh-term-dock`），`dsh-fs-markdown` 等 `dsh-fs-explorer`，`dsh-fav-explorer` 另等 `dsh-command-panel`；三个包等宿主自己的客户端插件（`dsh-archive-landing` → `@deepseek-ai/dsh-client-ui-workspace`，`dsh-blank-new-chat` → `-ui-conversation`，`dsh-repo-tasks` → `-client-ui-primitives` / `-client-locale` / `-ui-conversation`）。这类前置只是运行期顺序，不必然是 `dependencies` 里的构建期依赖
- 宿主半注册的 HTTP 路由（全部经 `webServer.register({ kind: "prefix" | "exact" })`，11 个包有路由面）：

| 包 | 前缀 | 子路径（读/写） |
| --- | --- | --- |
| `dsh-arch` | `/arch/api` | `GET views`、`GET model`、`GET state`、`POST state` |
| `dsh-better` | `/better/api/skill-profile`（prefix）、`/better/api/image-path`（exact）、`/better/api/ime`（exact） | 技能参数与元数据重读、附件图片路径反查、输入法中英轮次（`begin` / `end`，见上方「输入法轮次」） |
| `dsh-chat-search` | `/chat-search/api` | `GET /search`（一次正则检索，双预算） |
| `dsh-pg-console` | `/pg-console/api` | 31 个端点一个前缀（`handleRequest` 纯函数分派）：`health`、注册表、`schema` 四域、`ddl` 11 kind、`execute` / `fetch` / `cell` / `cancel` / `release`、SQL 会话与 `session-config`、`history`、`write` / `write-catalog`、`perf-stats` / `explain` / `status`；凭据只在宿主侧，读响应只报有无密码 |
| `dsh-pr-explorer` | `/pr-explorer/api` | `refs`、`compare`、`diff`（全部只读，`base` / `head` 必填） |
| `dsh-pr-review` | `/pr-review/api` | `credential`、`repo-default`、`pulls`、`pull`、`files`、`diff`、`comments` |
| `dsh-repo-tasks` | `/repo-tasks/api` | `GET scripts`、`GET roster`、`POST start`、`POST stop`、`GET output` |
| `dsh-review-map` | `/review-map/api` | `state`、`diff`、`index`（全部只读） |
| `dsh-term-dock` | `/term-dock/api` | `GET scope`（会话 → 规范化 cwd 与 git 分支） |
| `dsh-testboard` | `/testboard/api` | `state`、`run`、`history`、`cancel`、`source` |
| `dsh-wakeup` | `/wakeup/api` | `POST` 投递、`GET /status` 只读探测 |

- 宿主半注册的会话投影（`sessionProjections.register`，6 个单元、5 个包）：`sessionActivity`（`dsh-session-activity`）、`sessionInterruption`（`dsh-session-interruption`）、`sessionTiming`（`dsh-session-timing`）、`turnClock`（`dsh-turn-clock`）、`sessionCompaction` 与 `skillUsage`（同在 `dsh-better`）
- 客户端插槽面：实测 33 个具名 slot，按前缀分四族——`conversation.*` 12 个（`view`、`chat.flow`、`chat.turnTail`、`composer.dock`、`hero.frame`、`input.attachments` / `.model` / `.overlay`、`session.header.actions` / `.utilities` / `.views.actions`、`user.text.node`）、`settings.*` 1 个（`section`）、`sidebar.*` 10 个（`collapse`、`expand`、`left.toggle`、`right.pane.tab`、`right.tab.document` 与其 `.actions`、`session.row.hover` / `.leading`、`settings`、`workspaces.session.menu.item`）、`workbench.*` 9 个（`files.toggle`、`git.toggle`、`term.toggle`、`panel.close` / `.next` / `.previous`、`return-to-chat`、`view.digit` / `.last`）；完整清单归 `PAGES.md`
- `webServer` 的到达时序是本仓反复踩过的契约点：`apply` 时读一次 `ctx.get("webServer")` 在 desktop 组合里会永久拿不到，因此有路由的包都写成有界轮询（250ms 起、15s 上限）再加注册，超时即放弃且插件保持存活
- 客户端半的装载协议：`lib/client.js` 顶层调用 `window.__ModuleLoader__.load({ id, factory })`，`id` 必须等于包名（loader 用它做模块表键），`factory(require)` 返回插件对象 `{name, inject, apply}`；所有客户端包都在 `package.json` 的 `exports["./client"]` 指向该文件、`dsh.client.platform: "web"`，构建期把 `react` 与 `react/jsx-runtime` 列为 external，运行时经 loader 取宿主副本
- cordis 调用 `apply(ctx, config)`：客户端入口只从第二参读配置，第一参保持原样（读它会抛 "cannot get property without inject"，直接拖垮整个 web boot）
- 注入点：32 份 `packages/*/cordis.patch.yml` 各 `insert` 一条 Loader row，实测 32 条。`name` 等于包名（皮肤那一条是带 scope 的 `@lionad/dsh-client-ui-skin-ascii-rest`），`id` 是短形：多数等于包名去掉 `dsh-` 前缀（`arch`、`fs-explorer`、`pr-review`），皮肤用 `ui-skin-ascii-rest`、工作台核心用 `core`、`dsh-slash-commands` 保留全名
- 第三条发现通道（市场）：宿主读 `market/index.json`（format 1）里的 `plugins[]`，每条取 `versions[0].source` 安装。当前索引只有 `dsh-jump` 一个条目（0.3.0），source 是 `{type: "npm"}`，安装 spec 钉 registry 上的精确版本；条目里的 `engines.dsh` 是兼容门（`>=0.2.0-rc.2 <0.3.0-0`），`icon` 是 data URI（format 1 允许到 32 KiB 解码后），`author`/`homepage`/`repository.directory` 与 `package.json` 逐字一致——它们不是手写的，是 `scripts/build-market-index.mjs` 从包里抄的
- 安装后的包还必须满足 `exports` 与 `files` 的约定，宿主据此定位 client 半边与图标：`exports["./client"]`（client bundle）、`exports["./icon"]`（市场图标）、`exports["./locale/*.json"]`（`meta.title`/`meta.description`）；`files` 必须包含 `lib`、`assets`、`locale`、`cordis.patch.yml`、`README.md`、`LICENSE`（`dsh-slash-commands` 另含 `dsh-plugin.json`），且不得包含 `src` 与 `test`
- 安装方式 A（推荐）：profile 依赖（本机实测 `desktop` / `web` 两个 profile 装本仓绝大多数 web 面插件，均同时写 `dependencies` 与 `dsh.profile.bundles`，值为 `link:` 指向本仓或独立仓）；方式 B：手工往 profile 的 `cordis.patch.yml` 追加 insert（顶层必须是 YAML 数组，只写注释会让 boot 失败）
- `skin.json` 是皮肤管理器读取的清单：id `ascii-rest`、`bodyAttr: data-dsh-ascii-rest`、`dshCompatibility: 0.2.1rc2`、`wiring.bundleWired: false`、`wiring.id: ui-skin-ascii-rest`（与 patch row 对齐）、`order: 20`

**dsh-tui 宿主（`packages/dsh-slash-commands`，本机实测 dsh-tui 0.17.0 / dsh 0.2.1-rc.2）：**
- 服务依赖：`export const inject = ["commands", "sessionTitle"]`（`src/index.ts`）。插件行的激活早于命令服务挂载，不声明就会出现 `apply` 先跑、注册不到、装完即失效（首次真机启动即如此）；`sessionTitle` 是 `/rename` 的归一化入口，漏声明时 Cordis 抛 gateway 契约错误，被 catch 吞掉后表现为「命令执行失败」却给不出原因
- 注册双路（`src/command.ts` 的 `registerCopyCommand`）：
  1. 优先宿主中介路径 `ctx.tuiPluginHost.registerCommand(ctx, definition)`——第一参必须是 `apply` 收到的那个活激活 ctx（宿主用 `Context.is` 校验 Cordis 激活标记），由宿主盖上 Component 身份，invoke 检查点才能按 `commands.invoke` 逐插件管控
  2. 中介路径抛错时回落 `ctx.get("commands").register(definition)`，命令仍可用但不带归属（宿主文档里的 C-070 trusted-in-process 边界），日志按 info 记而非 warn
  3. 两条都没有才抛错，让问题在日志里显形
- 软探测纪律（宿主 #183）：`tuiPluginHost` 用 `ctx.get("tuiPluginHost", false)` 取——`strict: false` 才能找到提供者 fiber 尚未激活的服务；严格取值会把活着的服务报成缺失。同理注册延后一个宏任务（`setTimeout(..., 0)`），因为 `tuiPluginHost` 由另一行挂载，实测 `apply` 时缺失、约 250ms 后出现
- 准入现状：本机 dsh-tui 组合未向第三方激活授予 Component 身份（`componentIdentityOf` 返回 undefined，实测），因此实际生效的是 `commands.register` 回落；命令完全可用，只是不带按插件撤销的归属。dsh-tui 的 `admission-loader` 会在包根存在 `dsh-plugin.json` 时绑定身份，被拒的激活仍继续运行但处于所有中介能力之外
- 命令定义契约（结构类型，见 `src/command.ts` 的 `CommandDefinitionLike`）：`{ name, description, input: { hint }, handler(invocation) }`；`invocation` 读 `agent.session` 与 `rawInput`；返回 `{ kind: "success" | "error", text? }`，其中 error 结果必须带正文（注册表对 `{kind:"error", text:""}` 抛 TypeError）
- 会话日志读取：`session.snapshotEvents?.() ?? session.events`，逐事件读 `type`/`data.turn`/`data.message.content`/`data.content`/`data.source.kind`（`src/history.ts`）；`snapshotEvents` 在宿主类型里标了 deprecated 但仍是唯一能读完整事件流的入口
- 反馈通道：`ctx.get("tuiToast")` 有则 `toast.show(text, { color })`，无则退回命令结果文本；toast 已送达的成功提示不再重复回显
- `dsh-plugin.json`（Community Draft manifestVersion `0.15`，版本钉 `0.1.2`）：id `lionad.dsh-slash-commands`、`facets.host.entry: ./lib/index.js` + `apiVersion: v1alpha1`、`requires.contracts[0] = { apiVersion: "commands.dsh/v1alpha1", kind: "Command" }`、四条 `permissions`（各自的 `commands.invoke`，scope 分别是 `.copy`、`.rename`、`.archive`、`.placeholder`）、`contributes.commands` 四条（末段必须与各 `*_COMMAND_NAME` 一致，宿主按 id 最后一段解析命令名）、`subscriptions: []`。清单只覆盖宿主侧命令：`/resume` 与 `/unarchive` 的客户端贡献不写进 `contributes`，写进去反而与实现对不上——它们靠 `package.json` 的 `dsh.client` 与 `exports["./client"]` 被发现
- 两种清单形态并存：`skin.json` 是 DSH Web 皮肤管理器专用（含展示字段与 `order`）；`dsh-plugin.json` 是 TUI 生态的准入清单（含 facets / requires / permissions / contributes），二者不互认

## 数据存储

**数据库：** 本仓不提供数据库；`dsh-pg-console` 连接的是读者自己配置的 PostgreSQL 实例（见上方「PostgreSQL」），本仓只存连接条目元数据
**文件存储：** 无数据库型存储，只有五个落盘点，全部在宿主机器本地：`~/.data/dsh-fav-explorer/favorites.json`（收藏导航的配置，宿主构造时做一次 VSCode Insiders 非覆盖导入）、`~/.data/dsh-fs-explorer/tmp/<净化基名>-<YYMMDD-HHmmss>.png`（图片批注完成后的合成图，不自动清理）、`~/.dsh/repo-tasks/<hash>/`（任务日志与状态，跨重启 re-adopt 用）、`<workspace>/.dsh/repo-tasks/repo-tasks.local.json`（工作区级本地任务，随仓库走、被 `.gitignore` 排除）、`~/.data/dsh-pg-console/registry.json`（无 storageDomain 时的注册表降级文件，0600 原子写）。`dsh-arch` 的架构模型与 `dsh-fs-explorer` 的预览面板不写自有目录，状态走宿主存储域
**持久化：** 三套并存。① 宿主 `storageDomain`：三个域名，`dsh_arch`（版本 1，`invalidRecords: "backup-and-skip"`，一张 `readableState` 表存视口与偏移）、`dsh_fs_explorer` / `dsh_fs_explorer_access`（书签表与工作区外目录授权表）与 `dsh_pg_console`（五张表：instances / entries / bindings / history / session_config，历史与会话默认带严格值 schema，坏记录 backup-and-skip）；域缺失时 `dsh-arch` 的路由回 `degraded: true`、授权退化为运行内记忆，控制台则降级 `~/.data/dsh-pg-console/registry.json`（0600 原子写），两者皆不可用落运行内并标「仅本次运行」。② 浏览器 `localStorage`：实测 15 个具名键（皮肤 `dsh-skin:ascii-rest:settings`、jump 的 `dsh-jump:bindings:v1`、`dsh-better.layout-widths` / `.tabs` / `.skill-aliases` / `.sidebar-float` / `.panel-grow`、共享文档 `dsh.float-dismiss`、`dsh-term-dock.height`、`dsh-pg-console.history`、`dsh-fs-explorer:annotate:v1`、`dsh-fs-markdown:table-col-widths:v1`、`dsh-pr-review.read-state` / `.split-width` / `.overall-height`），读出必经各自的 `normalize*` 清洗，坏文档静默回退默认值。③ 宿主 `sessions` / `sessionPersistence`：会话历史只读消费，不写
**生成的入库产物：** `market/index.json` 与 `market/awesome/*.yml` 是脚本产物但同样提交在仓内，供宿主与目录直接拉取；它们不是运行时状态，重跑脚本即可重建。`packages/*/lib/` 同理：32 包的构建产物入库，安装态直接读
**缓存：** 无外部缓存。`dsh-chat-search` 的检索结果与 `dsh-testboard` 的运行结果都是进程内/工作区内缓存：后者按 `logs/testboard/YYMMDD/HHmmss/result.json` 落盘（`/logs/` 被 `.gitignore` 排除），重开面板时载入上一次结果

## 认证与身份

- 皮肤、jump、better-keybindings 与绝大多数视图包：不适用，无账号、无凭据、无网络身份
- `packages/dsh-pr-review`：Gitee 令牌取自宿主 `credentials` 服务（`inject` 声明 `credentials`），面板只显示「凭据已配置 / 未配置」，插件自己不写凭据、不落盘、不回显；每个请求把令牌挂在查询串上，限死在 `https://gitee.com/api/v5` 一个 origin
- `packages/dsh-wakeup`：可选 Bearer。插件行配置里的 `token` 字符串为空即不校验，非空时比对 `Authorization: Bearer <token>`（`src/index.ts`）；这是「本机进程间唤醒」的粗门，不是多租户鉴权
- `packages/dsh-slash-commands`：准入清单为四条宿主侧命令各申请一个权限 `commands.invoke`（scope `lionad.dsh-slash-commands.{copy,rename,archive,placeholder}`），并在 `requires.contracts` 声明 `commands.dsh/v1alpha1#Command`；宿主侧的实际授予走 Component 身份中介（`tuiPluginHost.registerCommand`）。本机组合未授予第三方 Component 身份，实际落在 `commands.register` 回落路径，因此没有可撤销的按插件归属。客户端半边的 `/resume`、`/unarchive` 与剪贴板包装不申请任何权限：它们只经注入的客户端服务工作，不碰命令通道。仓库内无任何密钥

## 监控与可观测性

- 无错误上报、无遥测。只有 `dsh-fav-explorer` 用宿主日志服务（`ctx.logger`）；其余包的失败路径分两类：一类用 `console.warn` / `console.info` 打一行（`dsh-arch`、`dsh-better`、`dsh-wakeup` 的「监听在哪个前缀」、`dsh-git-explorer` 与 `dsh-testboard` 的降级说明等），一类完全静默
- 静默是明确设计而非遗漏：畸形目录项 `normalizeSceneEntry` 返回 null 由调用方告警；损坏的 localStorage 文档静默回退默认值；`webServer` 15 秒内不出现就放弃注册并让插件保持存活；`storageDomain` 缺失时 `dsh-arch` 用 `degraded: true` 表达而不是抛错；jump 的设置行在宿主没种 React 时静默不注册（`resolveReact()` 返回 null），只有导航继续工作
- `dsh-wakeup` 是唯一有运维读数的包：`GET /wakeup/api/status` 只查 agents 注册表与持久化会话头，不投递、不 steer，给常驻巡检代替「发一条测试消息」；投递响应带 `via: steer | cold-resume | root-resume` 说明实际走了哪条路

## CI/CD 与部署

- 无 CI 配置（无 `.github/workflows`）。质量门是本地命令：`pnpm build`、`pnpm test`、`pnpm typecheck`（根 scripts 均 `pnpm -r`），投稿前另加 `pnpm check:market`（自跑 `--selftest` 再跑真检查）与 `pnpm check:market-index`（本机实测通过，输出 `market manifest check passed for dsh-jump against desktop runtime 0.2.2-rc.5 (asar)`）
- `check:market` 的运行时版本预言机优先读桌面 app.asar 内的 `dsh/package.json`，其次 `/Applications/DeepSeek Harness.app/Contents/Info.plist`，`dsh --version`（全局 CLI 0.2.1-rc.5）只作兜底；`DSH_RUNTIME_VERSION` 可直接覆盖版本，`DSH_DESKTOP_APP` 可改 app 路径。同一脚本对所有声明了 `engines.dsh` 的包单独断言区间（32 个包 = 31 份 tracked 清单 + submodule 里的 `dsh-jump`），不只验可投稿包
- 索引已与 HEAD 解耦：`market/index.json` 只有一个 `dsh-jump` 条目、source 是 npm 精确版本，不再钉 commit；发版或改包元数据后仍要重跑 `pnpm build:market` 并同批提交，否则索引继续指向旧版本。`--source git` 只用于发布前预览尚未上 registry 的版本
- 「部署」有两条通道。通道一 = 包被 profile 安装（本机开发态）：`desktop` 与 `web` 两个 profile 装本仓绝大多数 web 面插件（`link:` 指向本仓或独立仓），`dsh-tui` 只装 `dsh-slash-commands` 与 `dsh-repo-harness`，`headless` 不装本仓包。同包在不同 profile 装的半边不同——tui profile 只装宿主半边（拿到 `/copy` 与 TUI 自带的 `/rename`），web 与 desktop profile 同时装宿主半边与客户端半边（拿到 `/rename`、`/resume`、`/archive`，另带有界剪贴板）。32 包都靠 `cordis.patch.yml` 插 Loader row，`lib/` 必须随源码同步提交（`.gitignore` 反排除 `!packages/*/lib/`）
- 通道二 = 市场分发：宿主读 `market/index.json`，当前唯一条目 `dsh-jump` 的 source 是 npm 精确版本，从 registry 安装；它必须保持非 `private` 且元数据完整（`pnpm check:market` 就是把这条通道的可安装性写成断言）。其余 38 份 tracked 包清单都保持 private，不上市场

## 环境变量

**必需：** 无。**密钥位置：** 不适用（仓库无 .env、无凭据文件）；Gitee 令牌由宿主 `credentials` 服务保管。
**运行期只读消费：** `packages/dsh-slash-commands` 的宿主半边读 `TMUX`、`SSH_CONNECTION`、`LC_TERMINAL` 选择剪贴板路径；`packages/dsh-repo-tasks` 的宿主半读 `DSH_HOME`（缺省 `~/.dsh`）定位任务目录。它们缺失时都有默认分支，不影响启动。客户端半边不读环境变量，只看 `localStorage`、`navigator.clipboard` 与 `document` 是否存在。
**构建期可选：** `AWESOME_DSH_PLUGIN_ROOT`（默认 `/tmp/awesome-check`）、`DSH_RUNTIME_VERSION` 与 `DSH_DESKTOP_APP`（市场校验的版本预言机覆盖）。其余两个市场脚本不读环境变量。

## Webhook 与回调

**入站：** 一个 HTTP 入口，`packages/dsh-wakeup` 的 `POST /wakeup/api`（与 Web GUI 同端口、同宿主 web server），外加只读的 `GET /wakeup/api/status`。请求体是 `{ text, sessionId?, source?, meta? }`，`source` 查插件配置的 `routes` 表（值支持 `@file:<path>` 间接寻址），缺省投递到最近活跃的非 subagent 根会话。`token` 非空时要求 `Authorization: Bearer`。第二个入站面是同一包的 watch 目录（配置 `watchDir` 才启用）：写 `*.json` 即消费，处理完 move 到 `processed/`。**出站：** 无 webhook；唯一的出站 HTTP 是 `dsh-pr-review` 对 `https://gitee.com/api/v5` 的只读 GET（见「外部服务」）。

## 小结

「零后端、仓内零密钥」仍然成立，但「零网络」已不成立：`dsh-pr-review` 会带宿主凭据去 Gitee 读 PR 数据（GET only、单 origin、15s / 4 MiB / 两次退避三条预算），`dsh-pg-console` 会连读者自己配置的 PostgreSQL（无仓内凭据，口令只存于条目或读者的 env 文件）。其余 37 个包（38 份 tracked 清单 + submodule `dsh-jump` 去掉这两个）运行期不发请求、不需要凭据。集成面分五层：构建期对上游 ascii.rest 的代码与 meta 复用（两个包）；构建期/发布期的市场链（`@deepseek-ai/dsh-plugin-market-index` 校验索引、`npm pack --dry-run` 核对打包面、`xmllint` 验图标、awesome 目录自带的 `validateEntries` 复核条目）；运行期对 DSH 宿主的契约对接（11 个包、34 个子路径的 HTTP 路由面、6 个会话投影、`subprocess` / `fs` / `sessions` / `credentials` / `storageDomain` 五个宿主服务面、33 个客户端 slot，以及 `dsh.client.inject` 表达的包间运行期前置）；纯 DOM 键盘与弹层接管（`dsh-better-keybindings`、`dsh-jump`、`dsh-term-dock` 的 window 捕获层）、一次操作系统输入法轮次（`dsh-better` 经 `osascript` 敲 Shift 切中/英）；以及三条系统剪贴板外部路径（native 工具、tmux buffer、OSC 52 终端转义）与一个可选的进程间唤醒入口（`/wakeup/api` + watch 目录）。
