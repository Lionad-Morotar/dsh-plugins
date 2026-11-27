# 页面与入口清单

<!-- refreshed: 261127 -->

数据来源：本仓没有前端路由体系（web 客户端半边以 ModuleLoader 工厂挂载，不是页面路由），页面族不适用；命令族取自根 `package.json` 的 scripts 与各包各自的 scripts，静态提取。另附两张本仓真正对外的入口表：插件挂载入口（profile 里的 Loader row 由哪个 patch 文件提供、带哪份清单）与客户端半边入口（`src/client/entry.ts` 对应哪个产物、注册在哪个 slot，文件面板的地址桥另列两条登记）。市场分发产物（`market/`）单列一节，它是本仓对外承诺安装形态的那一面。

## 命令总览

| 命令 | 实现文件 | 子命令数 | 说明 |
| ---- | -------- | -------- | ---- |
| `pnpm build` | `pnpm -r build` | 1 | 递归所有包：有 `build` 脚本的产出 `lib/` 或 `src/catalog.generated.ts`；`dsh-preview-viewers` 只有 test 与 typecheck |
| `pnpm test` | `pnpm -r test` | 1 | 递归所有包的 `vitest run` |
| `pnpm typecheck` | `pnpm -r typecheck` | 1 | 递归所有包的 `tsc -p tsconfig.json`，`noEmit` |
| `pnpm check:market` | `scripts/check-market-manifest.mjs` | 1 | 断言可投稿包面向市场索引的暴露面（宿主真正读取的字段），断言自用包保持 `private: true`，并验证所有声明 `engines.dsh` 的包都容纳当前桌面运行时 |
| `pnpm build:market` | `scripts/build-market-index.mjs` | 1 | 从包自身元数据派生 `market/index.json`（format 1，默认 npm source） |
| `pnpm check:market-index` | `scripts/build-market-index.mjs --check` | 1 | 只校验不写盘，输出每个包的安装 spec |
| `pnpm build:awesome` | `scripts/build-awesome-entry.mjs` | 1 | 产出 awesome 社区目录条目 YAML，须带 `assets/icon-180.png` 光栅图 |

## 命令明细

### 市场投稿三件套（`scripts/`）

三个脚本都不是一次性的搬运工，而是把「一个市场条目就是一次别人机器上的安装承诺」写成可执行断言：

| 脚本 | 用法 | 说明 |
| ---- | ---- | ---- |
| `check-market-manifest.mjs` | `node scripts/check-market-manifest.mjs [包名…] [--selftest]` | 省略包名则检查全部可投稿包；运行时版本优先读桌面 app.asar 的 `dsh/package.json`（`DSH_RUNTIME_VERSION` 可覆盖），Info.plist 次之，`dsh --version` 兜底，输出标明来源；断言 `engines.dsh` 是显式 `>=floor <ceiling` 区间且容纳该运行时，并对所有声明了 `engines.dsh` 的包单独跑同一区间断言；`exports` 能解析到 icon、`dsh.bundle.patch` 是 `./` 相对路径且在 `files` 里、`locale/en.json` 有 `meta.title/description`、禁 `preinstall/install/postinstall/prepublish/prepare` 生命周期脚本、`npm pack --dry-run` 产物不含 `src/` 与 `test/` |
| `build-market-index.mjs` | `node scripts/build-market-index.mjs [--source git\|npm] [--check]` | 默认 `--source npm`（安装 spec 出 registry 上的精确版本）；`--source git` 预览未发布的版本，把 spec 钉成当前 HEAD 的 commit + `path:/packages/<name>`；icon 内联 base64（上限 32 KiB）；写完用宿主自己的 `parseMarketIndex` 解析一遍，所以成功是一次正向测试而不只是格式化 |
| `build-awesome-entry.mjs` | `node scripts/build-awesome-entry.mjs <包名> [--check]` | 按 `owner__repo--<subdir>.yml` 命名写 `market/awesome/`；社区目录拒收 SVG，因此要求 `assets/icon-180.png`；检出 awesome-dsh-plugin 仓库时（`AWESOME_DSH_PLUGIN_ROOT`，默认 `/tmp/awesome-check`）交给它自带的 `validateEntries` 复核 |

### 包内脚本（`packages/*/package.json`）

| 包 | 脚本 | 命令 | 说明 |
| -- | ---- | ---- | ---- |
| 有 `build` 脚本的包 | `build` | `node scripts/build.mjs`（`ascii-rest-scenes` 为 `node scripts/generate-catalog.mjs`） | 唯一的产物生成入口，`lib/` 只允许被它写 |
| 各包 | `test` | `vitest run` | 单包测试；`dsh-preview-more` 与 `dsh-fs-explorer` 另带 `build.mjs --check` 前置 |
| 各包 | `typecheck` | `tsc -p tsconfig.json` | 单包类型检查 |
| `dsh-preview-more`、`dsh-fs-explorer` | `check:lib` | `node scripts/build.mjs --check` | 构建到内存后与磁盘 `lib/` 逐文件比对，不一致即失败（不删 `lib/`）；两者的 `test` 已前置调用 |
| `ascii-rest-scenes` | `build:catalog` | `node scripts/generate-catalog.mjs` | 与 `build` 同一条命令，语义化别名：升级上游 ascii.rest commit 后重跑它 |

## 插件挂载入口

本仓的对外入口不是路由也不是子命令，而是 profile 里的一条 Loader row：`cordis.patch.yml` 以 `insert` 方式注入，`id` 为短名、`name` 为包名。没有 Loader row 的有六个，全是源码包：`ascii-rest-scenes` 只被皮肤以 `workspace:*` 依赖（`exports` 指向源码，没有产物）、`dsh-preview-viewers` 被 `dsh-preview-more` 与 `dsh-fs-explorer` 消费、`dsh-fs-address` 被文件面板与右侧栏预览消费、`dsh-resize` 被六个消费包打包、`dsh-text-highlight` 与 `dsh-text-languages` 被文件面板与评审视图打包；它们的产物一律落在消费包的 `lib/` 里。有 Loader row 的是 33 个包（本仓 32 份 `cordis.patch.yml`，加 submodule `dsh-jump` 自带的一条）。

| 包 | Loader row `id` | `name` | patch 文件 | 附加清单 |
| -- | ---------------- | ------ | ---------- | -------- |
| `dsh-client-ui-skin-ascii-rest` | `ui-skin-ascii-rest` | `@lionad/dsh-client-ui-skin-ascii-rest` | `packages/dsh-client-ui-skin-ascii-rest/cordis.patch.yml` | `skin.json`（皮肤管理器读，`id: ascii-rest`） |
| `dsh-jump` | `jump` | `dsh-jump` | `packages/dsh-jump/cordis.patch.yml` | 无；市场文案走 `locale/{zh,en}.json` 的 `meta` |
| `dsh-better-keybindings` | `better-keybindings` | `dsh-better-keybindings` | `packages/dsh-better-keybindings/cordis.patch.yml` | 无；同上 |
| `dsh-preview-more` | `preview-more` | `dsh-preview-more` | `packages/dsh-preview-more/cordis.patch.yml` | `icon.svg` + `locale/{zh,en}.json` |
| `dsh-slash-commands` | `dsh-slash-commands` | `dsh-slash-commands` | `packages/dsh-slash-commands/cordis.patch.yml` | `dsh-plugin.json`（Community Draft 0.15 准入清单，声明宿主侧 `/copy`、`/rename`、`/archive` 与 `/placeholder`；`/unarchive` 为运行时注册） |
| `dsh-session-timing` | `session-timing` | `dsh-session-timing` | `packages/dsh-session-timing/cordis.patch.yml` | 无；宿主半注册 `sessionTiming` projection，市场文案走 `locale/{zh,en}.json` 的 `meta` |
| `dsh-turn-clock` | `turn-clock` | `dsh-turn-clock` | `packages/dsh-turn-clock/cordis.patch.yml` | 无；宿主半注册 `turnClock` projection（`wire.summary: false`，只走打开会话的控制流），市场文案走 `locale/{zh,en}.json` 的 `meta` |
| `dsh-session-interruption` | `session-interruption` | `dsh-session-interruption` | `packages/dsh-session-interruption/cordis.patch.yml` | 无；宿主半注册 `sessionInterruption` projection，市场文案走 `locale/{zh,en}.json` 的 `meta` |
| `dsh-workspace-open-local` | `workspace-open-local` | `dsh-workspace-open-local` | `packages/dsh-workspace-open-local/cordis.patch.yml` | 无；宿主半为空壳，功能全在客户端半 |
| `dsh-better` | `better` | `dsh-better` | `packages/dsh-better/cordis.patch.yml` | 无；宿主半经 `ctx.inject(["sessionProjections"])` 软探测注册 `sessionCompaction` projection，并经 `ctx.get("webServer")` 有界轮询（250ms / 15s）注册 `/better/api/image-path` 只读路由（`sha256` → `AttachmentStore.imageHostPath()` 的存储路径；其余功能在客户端半边），宿主缺对应 seam 时该面不出现而其余面照旧 |
| `dsh-more-config` | `more-config` | `dsh-more-config` | `packages/dsh-more-config/cordis.patch.yml` | 无；`id` 同时是其设置命名空间 |
| `dsh-command-panel` | `command-panel` | `dsh-command-panel` | `packages/dsh-command-panel/cordis.patch.yml` | `icon.svg` + `locale/{zh,en}.json`；Loader 行可带 `config.takeoverSwitch` |
| `dsh-fav-explorer` | `fav-explorer` | `dsh-fav-explorer` | `packages/dsh-fav-explorer/cordis.patch.yml` | 宿主半导出 `favStorage`（list / add / resolve）；`dsh.client.inject: ["dsh-command-panel", "dsh-workbench-core"]` |
| `dsh-repo-harness` | `repo-harness` | `dsh-repo-harness` | `packages/dsh-repo-harness/cordis.patch.yml` | 无；宿主侧 merge-steer，无客户端入口 |
| `dsh-workbench-core` | `core` | `dsh-workbench-core` | `packages/dsh-workbench-core/cordis.patch.yml` | 无；客户端半 `provide("workbench")`，三件套都按这个名字等它 |
| `dsh-fs-explorer` | `fs-explorer` | `dsh-fs-explorer` | `packages/dsh-fs-explorer/cordis.patch.yml` | 无；`dsh.client.inject: ["dsh-workbench-core"]` |
| `dsh-git-explorer` | `git-explorer` | `dsh-git-explorer` | `packages/dsh-git-explorer/cordis.patch.yml` | 无；宿主半导出 Typert 命名空间 `gitExplorer`，客户端半 `dsh.client.inject: ["dsh-workbench-core"]` |
| `dsh-term-dock` | `term-dock` | `dsh-term-dock` | `packages/dsh-term-dock/cordis.patch.yml` | `/term-dock/api` 前缀路由（`scope`：会话 → 规范化 cwd + git 分支，返回该作用域 anchor）；`dsh.client.inject: ["dsh-workbench-core"]`，占 `conversation.composer.dock` |
| `dsh-arch` | `arch` | `dsh-arch` | `packages/dsh-arch/cordis.patch.yml` | `/arch/api` 前缀路由（views / model / state；`model` 响应除 `elements` / `relations` / `specification` 外还有两个可选 map：`elementSources`（元素在 `.c4` 的定义文件与 1-based 行号）与 `elementCode`（按 title→包内路径约定解析出的代码文件），老宿主不返回时客户端按缺失处理），`dsh.client.inject: ["dsh-workbench-core"]`，会话顶栏 `conversation.view` 挂「架构」标签，另可选经面板种类挂进 term-dock 的 `shell.bottom` |
| `dsh-testboard` | `testboard` | `dsh-testboard` | `packages/dsh-testboard/cordis.patch.yml` | 无；宿主半为空壳，功能全在客户端半边，`dsh.client.inject: []`，会话顶栏 `conversation.view` 挂「测试」标签 |
| `dsh-review-map` | `review-map` | `dsh-review-map` | `packages/dsh-review-map/cordis.patch.yml` | 无；宿主半注册 `/review-map/api` 三条只读路由（`state` 出仓库名、HEAD、范围与变更清单，`diff` 出单文件详情，`index` 出结构索引），`inject = ["subprocess", "sessions", "sessionPersistence"]`，`webServer` 不写进 inject 而是经 `ctx.get` 轮询（250ms、15s 上限），`dsh.client.inject: ["dsh-workbench-core"]`，会话顶栏 `conversation.view` 挂「评审」标签 |
| `dsh-pr-explorer` | `pr-explorer` | `dsh-pr-explorer` | `packages/dsh-pr-explorer/cordis.patch.yml` | 无；宿主半注册 `/pr-explorer/api` 三条只读路由（`refs` 出分支/远端/tag 清单与默认基线，`compare` 出 pin 住的三点范围加提交列表与变更文件，`diff` 出单文件详情），`inject = ["subprocess", "sessions", "sessionPersistence"]`，`webServer` 经 `ctx.get` 轮询（250ms、15s 上限），`dsh.client.inject: ["dsh-workbench-core"]`，会话顶栏 `conversation.view` 挂「PR」标签 |
| `dsh-chat-search` | `chat-search` | `dsh-chat-search` | `packages/dsh-chat-search/cordis.patch.yml` | 无；宿主半注册 `/chat-search/api/search` 一条只读路由（全会话正则扫描，双预算与 `stopReason`），软探测 `sessionQuery` 与 `webServer`；客户端半 `dsh.client.inject: []`，面板经快捷键与 `conversation.session.header.utilities` 打开 |
| `dsh-pg-console` | `pg-console` | `dsh-pg-console` | `packages/dsh-pg-console/cordis.patch.yml` | 无；宿主半注册 `/pg-console/api` 前缀（`handleRequest` 纯函数分派 31 个端点：registry / introspect / execute / session / history / write / perf），`inject = ["sessions", "sessionPersistence"]`，`storageDomain` 与 `webServer` 走软探针；`dsh.client.inject: ["dsh-workbench-core"]`，会话顶栏 `conversation.view` 挂「PG 控制台」标签（order 150） |
| `dsh-session-activity` | `session-activity` | `dsh-session-activity` | `packages/dsh-session-activity/cordis.patch.yml` | 无；宿主半只注册 `sessionActivity` projection（按提交事件折叠真实最后活动时刻），客户端半按行 CSS 着色，不注册 slot |
| `dsh-fs-markdown` | `fs-markdown` | `dsh-fs-markdown` | `packages/dsh-fs-markdown/cordis.patch.yml` | 无；`dsh.client.inject: ["dsh-fs-explorer"]`，客户端半向文件面板的渲染器注册表贡献 `markdown` 与 `text-editor` 两条，因此与 Loader 行顺序无关 |
| `dsh-repo-tasks` | `repo-tasks` | `dsh-repo-tasks` | `packages/dsh-repo-tasks/cordis.patch.yml` | 无；宿主半托管脚本进程并注册五条 `/repo-tasks/api/{scripts,roster,start,stop,output}`，客户端半占会话顶栏 `conversation.session.header.actions`（order 30） |
| `dsh-pr-review` | `pr-review` | `dsh-pr-review` | `packages/dsh-pr-review/cordis.patch.yml` | 无；宿主半持代码托管数据层与凭证读取（`/pr-review/api` 前缀），客户端半 `dsh.client.inject: ["dsh-workbench-core"]`，会话顶栏 `conversation.view` 挂「Gitee PR」标签并自带未读角标 |
| `dsh-archive-landing` | `archive-landing` | `dsh-archive-landing` | `packages/dsh-archive-landing/cordis.patch.yml` | 无；宿主行只为让 bundle 有 Loader 入口，归档后的落点策略全在浏览器半、不持宿主状态 |
| `dsh-blank-new-chat` | `blank-new-chat` | `dsh-blank-new-chat` | `packages/dsh-blank-new-chat/cordis.patch.yml` | 无；客户端半在 `conversation.hero.frame` 激活合成的视图 target，让空白会话按 active 渲染 |
| `dsh-wakeup` | `wakeup` | `dsh-wakeup` | `packages/dsh-wakeup/cordis.patch.yml` | 无；仅宿主侧：`POST /wakeup/api` 投递用户消息、`GET /wakeup/api/status` 只读自检，另可配 watch 目录 |

## 客户端半边入口

多数包有客户端半边（本仓 `exports["./client"]` 28 个，加 submodule `dsh-jump` 共 29 个），产物一律指向 `lib/client.js`，顶层包进 `window.__ModuleLoader__.load({id, factory})`。注册位置是宿主派生的 slot，不是页面路由。

| 包 | 源码入口 | 产物 | 注册位置 |
| -- | -------- | ---- | -------- |
| `dsh-client-ui-skin-ascii-rest` | `src/client/entry.ts` | `lib/client.js` + `lib/client.gui.js` + 34 个 `lib/client.<scene>.js` | `slots.register({ name: "settings.section", id: SETTINGS_ID, order: 116 })`；`inject = ["slots", "theme"]` |
| `dsh-jump` | `src/client/entry.ts` → `createRuntime` | `lib/client.js` | `slots.register({ name: "settings.section", id: "jump", order: 25 })`（整页三行：点击 / 聚焦 / 引用模式）；另在 `conversation.input.overlay` 注册 `id: jump.session-bridge`、`order: 95` 的无渲染桥，发布 `{ sessionId, inputActions }` 供引用模式写入；服务经 `ctx` 软探测而非 `inject`，缺设置面时导航仍然可用 |
| `dsh-better-keybindings` | `src/client/entry.ts` | `lib/client.js` | 不注册 slot：只挂一个捕获阶段 `keydown` |
| `dsh-preview-more` | `src/client/entry.ts` | `lib/client.js` + 按需 chunk（五个家族都建，但只注册认领面为 `sidebar` 的三个） | `slots.register({ name: "sidebar.right.tab.document", key, locale })`，`readFile` 经 `inject` 注入；3D / CAD / HDR 渲染器分块懒加载，图片与 PDF 按格式目录的 `claims` 让回宿主内置预览 |
| `dsh-slash-commands` | `src/client/entry.ts` | `lib/client.js` | 不经命令注册表：用 `ctx.effect` 注册有界剪贴板、`/resume` 贡献与行首顿号折叠监听（capture 阶段 `beforeinput`，`execCommand` 写回）；`inject = ["commandUi", "sessions", "workspaces", "uiWorkspace"]` |
| `dsh-session-timing` | `src/client/entry.ts` | `lib/client.js` | 以 `id: activity`、`priority: -1` 接管 `conversation.composer.dock` 的统计 pill；`inject = ["slots", "locale", "configForms"]`，模式偏好镜像 `ui-chat` 的 `performanceUsage` |
| `dsh-turn-clock` | `src/client/entry.ts` | `lib/client.js` | 在 `conversation.composer.dock` 注册 `id: turn-clock`、`order: 100` 的不可见 seat（渲染 `null`）；seat 的 effect 起一个每秒 tick 加一个 `MutationObserver` 的补丁器，按 `useProjection("turnClock")` 改写 `[data-chat-running]` 内那句（找含 `···` 的文本节点的父元素，避开同行 aria 副本）与 `[data-turn-process]` 行的时长片段，只写文本节点、不增删节点；`inject = ["slots"]` |
| `dsh-better` | `src/client/entry.ts` | `lib/client.js` | 以 `id: command-popup`、`priority: -100` 遮蔽 `conversation.input.overlay` 接管 `/model` 弹窗；另以 `priority: -50` 遮蔽 `conversation.input.model` 的 seat，把输入框触发器接到同一个弹窗，caption 自己从目录快照画（provider 显示名加模型名，名称为空回落 id），因为 `conversation.input.model.label` 子 slot 不可二次声明；另在 `conversation.composer.dock` 注册 `id: better-compaction`、slot `order: -1` 的压缩次数读数（宿主半 `sessionCompaction` 投影提供数字；视觉位置靠自身 CSS `order: 1` 与负 slot 顺序配对，落在占用环右侧、docked 终端上方）；另向 `ctx.shortcuts` 声明一条命令 `better.focusComposer`（`⌘Space` 聚焦输入框，web 与 Linux 上 `Space` 被宿主判 reserved，故只声明 desktop:macos / desktop:windows / web:macos / web:windows 四个默认），经 `ctx.inject(["shortcuts"])` 软探测注册；标签隐藏不走 slot：`settings.section` 的 Tab 管理页（id `tabs`，order 55）只管勾选，规则以样式表落在 `[data-conversation-tabs] > button` 的 DOM seam 上（位置按 ledger 位寻址、文本核验，对不上退化为唯一 label 匹配；宿主 `conversation.session.header` 是自占 single slot、`registerOptions: []`，pin 闭包无旁路，插同优先级注册会把 web boot 打挂）；另注册「技能别名」设置页（`settings.section`，id `aliases`，order 56）与 `/` 源（name `alias`，order -1），并在 `conversation.input.overlay` 挂一个无渲染 watcher（id `alias-watcher`），裸词经 `inputTriggers.sessionOf(...).toggleSource` 打开同一个原生菜单；`inject = ["slots"]`；另在 `conversation.chat.turnTail`（list、session scope）注册 `id: better-continue`、`order: 20` 的「继续」按钮，占用层主已给的 owner props `turn`（其 `.end` 就是 `turn/end` 事件本体）与标准套件的 `useChat`/`useSession`/`t`，经 `inject` 拿发送动作 `submitContinue`，点击后走 `ctx.sessions.binding(sessionId).session.prompt([{type:"text",text:"continue"}], "queue")` 发一条用户消息（与用户敲回车同一入口，故零宿主半改动），出现条件三条同时在位：`turn.end.data.reason.kind` 为宿主画「已停止」的 `aborted` 或 `interrupted`、是 `timeline.turnOrder` 末位、无未落定提交；另向 `ctx.contextMenus` 贡献 `target: "image"` 的「引用路径」行（id `better.image.reference`，order 40，消息图片 / Markdown 图片 / 右侧栏预览三处共用，图标键 `better.image.reference` 注册在 `contextMenu.icon`），经 `ctx.inject(["inputTriggers"])` 软探测注册 `@` 源 `lionad.image`（只提供 codec 与 chip 点击，不产出候选行），写入走 `captureInsertion` + 会话 facade 的 `insertReference`；另注册 `conversation.user.text.node` key `better.image-attachment` 的静态 chip 与 order 20 的用户文本规则，把发送气泡里的附件对象路径标成同一个短标签 |
| `dsh-more-config` | `src/client/entry.ts` | `lib/client.js` | `slots.register({ name: "settings.section", id: "mcp", order: 10 })` 注册 MCP 配置栏；`inject = ["slots", "locale", "configForms"]`，读写走 `more-config` 命名空间的 volatile 数组字段 |
| `dsh-workspace-open-local` | `src/client/entry.ts` | `lib/client.js` | `ctx.contextMenus.register({ id: "open-local.workspace", target: "workspace", order: 250, resolve })` 贡献「在本地打开」父行与应用子菜单，宿主从「…」/ 右键 / `Shift+F10` 三个入口捕获 `{ workspaceId, path, displayTitle }`；图标注册 `contextMenu.icon` 的 `open-local.application` 键；`inject = ["slots", "contextMenus", "locale"]`；旧方案的 `sidebar.workspaces.session.row.action` 探针与 `shell.overlay` 浮层锚定已删 |
| `dsh-session-interruption` | `src/client/entry.ts` | `lib/client.js` | `sidebar.session.row.leading` 红点、`sidebar.session.row.hover` 中断说明与 `sidebar.workspaces.session.menu.item` 忽略项三座共享一个读数面（legacy 菜单槽在共享菜单内容区渲染，忽略行排在 footer 的 Archive 之前）；`inject = ["slots", "locale", "sessions"]`，投影值走列表快照 `projectionsBySession` 并按 `running` 排除进行中会话 |
| `dsh-command-panel` | `src/client/entry.ts` → `createRuntime` | `lib/client.js` | 内建 navigate / command / switch 三模式与外源注册共用面板；公共 `commandPanel.registerMode` / `registerCommand` 让其他插件贡献模式与命令，`open` / `refresh` 负责打开与重读。`slots.register({ name: "shell.overlay", id: "command-panel.palette", order: 50 })` 承载面板（组件内 portal 到 body），另在 `conversation.input.overlay` 挂 `id: command-panel.bridge` 的隐形会话桥以取当前会话与 `inputActions`；`inject = ["slots", "shortcuts", "sessions", "workspaces", "uiWorkspace", "conversation", "remote", "remote.fileReferences", "remote.commands", "locale"]`（Remote 命名空间是独立的点号服务） |
| `dsh-fav-explorer` | `src/client/entry.ts` | `lib/index.js` + `lib/client.js` | 不注册 slot 或会话 tab：向 `commandPanel` 注册 `fav` 模式（prefix `fav `，`interaction: "paths"`）与 `fav.edit` / `fav.add` 命令；收藏叶按文档顺序平铺，`origin: "filesystem"` 复用插入与 `abs:` 打开语义；编辑命令先 `viewFocus.request("fs-explorer", "abs:<configPath>")` 再 `openViewOrSwitch`，focused / unavailable 时清理队列，switched 未 focused 时保留；添加命令先关闭面板，再以 body portal 打开二次模态，提交走 `favStorage.add`，成功后 refresh 与 notify；`inject = ["commandPanel", "workbench", "locale", "remote", "sessions"]`，Remote 缺席时走 `connection.rpc`；宿主首次 list/add 前从 VSCode Insiders 自动非覆盖导入，且与 add 共用串行队列 |
| `dsh-workbench-core` | `src/client/entry.ts` | `lib/client.js` | `provide("workbench")` 后再注册 `slots.register({ name: "settings.section", id: "workbench", order: 60 })` 与 `conversation.session.header.views.actions`（id `workbench.return-to-chat`）；另注册九条 `workbench.view.digit1..9`（设置页开关控制，关掉即释放）并在 web 端装一个 `⌥+数字` 的捕获阶段本地路由；`inject = ["slots", "locale", "shortcuts"]` |
| `dsh-fs-explorer` | `src/client/entry.ts` | `lib/client.js` + `lib/client.preview.js` + 五个家族 chunk（`lib/client.scene3d.js` / `lib/client.raster.js` / `lib/client.cad.js` / `lib/client.image.js` / `lib/client.pdf.js`） | `slots.register({ name: "conversation.view", id: "fs-explorer", order: 100 })`；另有可选地址桥（详见下文）；`inject = ["slots", "locale", "workbench", "remote"]`；CodeMirror 与 Markdown 渲染器在懒 chunk，二进制家族渲染器按家族懒加载；引用 chip 的点击先走 `workbench.views.open`，不可用时以 `viewFocus` 排队加 `openViewOrSwitch` 切回本视图并投递 `reveal:` |
| `dsh-git-explorer` | `src/client/entry.ts` | `lib/client.js`（宿主半 `lib/index.js`） | `slots.register({ name: "conversation.view", id: "git-explorer", order: 110 })`；`inject` 同文件面板，数据走 `remote.gitExplorer` 的 snapshot / query / commit；引用 chip 的点击走同一套 `views.open` / `viewFocus` 加 `openViewOrSwitch` 兜底，焦点为 `commit:<小写 hash>` |
| `dsh-term-dock` | `src/client/entry.ts` | `lib/index.js` + `lib/client.js` + `lib/client.terminal.js` | `slots.register({ name: "conversation.composer.dock", id: "term-dock" })`，仅在 core 的 `dockVisible` 为真时注册；客户端 `inject = ["slots", "locale", "workbench"]`，宿主半 `inject = ["subprocess", "sessions", "sessionPersistence"]` 并轮询 `webServer`；xterm 在懒 chunk |
| `dsh-arch` | `src/client/entry.ts` | `lib/client.js` + `lib/client.diagram.js` | `slots.register({ name: "conversation.view", id: "arch", order: 120 })` 会话标签（文件 100、Git 110 之后），另经 `workbench.registerDockPanelKind` 可选注册 kind `arch`；SVG 渲染器在懒 chunk；宿主半 `lib/index.js` 提供 `/arch/api` 三路由；`inject = ["slots", "locale", "workbench"]`；引用 chip 的点击不走工作台：按 `copy.ts` 的 `arch.tabTitle` 精确匹配 `[data-conversation-tabs]` 里的 `[role="tab"]` 点击切 tab，焦点经同包 `focus-store` 交给图 |
| `dsh-testboard` | `src/client/entry.ts` | `lib/client.js` + `lib/client.snapshot.js` | `slots.register({ name: "conversation.view", id: "testboard", order: 130 })` 会话标签（架构 120 之后）；`inject = ["slots", "locale"]`；快照在懒 chunk（`lib/client.snapshot.js`）里，首次打开标签经 `require.async` 拉取，启动包不含快照字段；宿主半 `lib/index.js` 为空壳 |
| `dsh-review-map` | `src/client/entry.ts` | `lib/client.js` + `lib/client.highlight.js` + 14 个 `lib/client.lang-<block>.js` | `slots.register({ name: "conversation.view", id: "review-map", order: 140 })` 会话标签（测试 130 之后）；`inject = ["slots", "locale", "workbench"]`；启动包 48KB（预算 50KB），语言目录与路由在 `client.highlight.js`（25.4KB raw / 7KB gzip）里、语法按块懒加载（块入口来自 `dsh-text-highlight`）；数据走同源相对的 `/review-map/api/{state,diff,index}`；清单是一个 tab 停靠点（roving tabindex），`Enter`/`Space` 开详情、`Esc` 关、上下键移动选中；diff 行内 span 由共享包的行级 tokenizer 产出 |
| `dsh-pr-explorer` | `src/client/entry.ts` | `lib/client.js` | `slots.register({ name: "conversation.view", id: "pr-explorer", order: 115 })` 会话标签（Git 110 之后、架构 120 之前）；`inject = ["slots", "locale"]`，`workbench` 走可选读；无懒 chunk，启动包 37KB（预算 48KB）；数据走同源相对的 `/pr-explorer/api/{refs,compare,diff}`；清单是一个 tab 停靠点（roving tabindex），上下键与 PageUp/PageDown 移动、Enter 打开；三向联动经 workbench：消费 `compare:<x>:<y>` focus，用 `path:<path>` 跳文件面板、`commit:<hash>` 跳 Git 面板 |
| `dsh-chat-search` | `src/client/entry.ts` | `lib/client.js` + `lib/index.js` | 不注册 slot 面板之外的入口：快捷键 `chat-search.open`（六 profile 均 `primary+F`）与会话头 `conversation.session.header.utilities` 触发按钮（order 80）打开面板；正文高亮走 `conversation.chat.flow` 的装饰层而不是插槽行；`inject = ["slots", "locale", "sessions"]`，宿主缺 `/chat-search/api/search` 时不出现 |
| `dsh-pg-console` | `src/client/entry.ts` | `lib/client.js` + `lib/client.repl.js` / `client.editor.js` / `client.data.js` / `client.perf.js` / `client.schema.js` | `slots.register({ name: "conversation.view", id: "pg-console", order: 150 })`；`inject = ["slots", "locale", "workbench"]`；六页里 REPL / 编辑器 / 数据 / 性能 / 结构关系图各一块懒分块，首次点开才取；focus 支持 `table:<schema>.<name>`（结构图节点跳数据页） |
| `dsh-session-activity` | `src/client/entry.ts` | `lib/client.js` | 不注册 slot：读 `sessionActivity` 投影后按会话行/工作区行写逐行 CSS（`data-row-key` 上着色、工作区标题加粗），标题文字不动 |
| `dsh-fs-markdown` | `src/client/entry.ts` | `lib/client.js` + `lib/client.editor.js` + 四个 `lib/client.editor-langs-<block>.js` | 不注册 slot：向文件面板的渲染器注册表贡献 `markdown`（priority 10，`.md` / `.markdown`）与 `text-editor`（priority 5，其余可写文本），经 `dsh.client.inject: ["dsh-fs-explorer"]` 等面板起来再挂；语法块按批量四个懒 chunk，未就绪渲染只读占位 |
| `dsh-pr-review` | `src/client/entry.ts` | `lib/client.js` | `slots.register({ name: "conversation.view", id: "pr-review" })` 会话标签（自带未读角标）；`inject = ["slots", "locale", "workbench"]`，数据走同源相对的 `/pr-review/api` |
| `dsh-repo-tasks` | `src/client/index.ts` | `lib/client.js` | `conversation.session.header.actions` 注册 `id: repo-tasks`、order 30 的顶栏 action（会话顶栏动作表另列）；`inject` 声明 `@deepseek-ai/dsh-client-ui-primitives` 等三个宿主包，数据全走 `/repo-tasks/api/*` |
| `dsh-blank-new-chat` | `src/client/entry.tsx` | `lib/client.js` | `conversation.hero.frame` 注册一个合成视图 target（`isActive` 恒真、无数据），激活一次后宿主按 active 渲染该会话；不注册设置面与快捷键 |
| `dsh-archive-landing` | `src/client/entry.ts` | `lib/client.js` + `lib/index.js` | 不注册 slot：订阅归档集变化，取 sidebar 实际绘制的行顺序算出相邻会话，等宿主清空主视图后经 workspace 导航切过去 |

宿主 0.2.2 的共享菜单另有两个 keyed slot：`contextMenu.content` 是菜单的内容槽（`scope: root`，按 target 的 kind 取 key，宿主菜单覆盖层负责渲染），本仓不注册它——工作区菜单走 `ctx.contextMenus.register` 的数据动作；`contextMenu.icon` 是内联的图标槽，动作按 `icon.key` 取，`dsh-workspace-open-local` 注册 `open-local.application`。

### 引用 source（五包，`@` 触发）

表中四个包各注册一个 `inputTriggers` source，只做发送时的身份：`candidates()` 恒返回空数组，因此不参与宿主的 `@` 菜单（那个菜单属于宿主的文件引用），也不占菜单行。发送时宿主按 source 名查 `codec.serialize`，查不到就拒绝发送并保留草稿，所以 chip 与 source 必须同包同版本发行。

| 包 | source `name` | trigger | chip 的 `ref` | 模型文本 | `openReference` 点击 |
| -- | ------------- | ------- | ------------- | -------- | -------------------- |
| `dsh-git-explorer` | `lionad.git` | `@` | JSON：`hash` / `subject` / `refs` / `author` / `date` / `short` | `[git commit <完整 hash>] <subject> · <refs> · <作者> · <YYYY-MM-DD>`，空段整段省略 | `commit:<小写 hash>`，切到 Git 视图并选中提交，历史行光标与右栏详情一起走 |
| `dsh-fs-explorer` | `lionad.fs` | `@` | JSON：`path` / `label` / `kind` | `@<工作区相对路径>`，目录带尾斜杠；刻意复用宿主自己的文件引用语义 | `reveal:<工作区相对路径>`，切到文件视图并把树光标放到该行，目录同时展开且不开面板 |
| `dsh-arch` | `lionad.arch` | `@` | JSON：`id` / `title` / `kind` / `technology` / `c4File` / `c4Line` / `codeFile` | `[arch element <id>] <title> · <kind> · <technology> · def <c4>:<行号> · code <代码文件>`，段按可用性取舍 | 按精确 label 点击「架构」tab 后按 id 选中元素，不在视口内时平移居中；已在该 tab 时只交付 id |
| `dsh-jump` | `lionad.jump` | `@` | JSON：`tag` / `id` / `testId` / `classes` / `role` / `ariaLabel` / `text` | `[ui element] <tag> data-testid="…" id="…" role=… aria-label="…" class="…" text="…"` | 不切视图：按描述符在页面里反查 DOM，命中就滚动居中并聚焦 |

第五个是 `dsh-better` 的 `lionad.image`（图片右键「引用路径」）：同样 `candidates()` 恒空、只做发送身份；chip 的 `ref` 记图片身份（绝对路径，附件对象另带摘要），模型文本给路径而不是图片字节；`openReference` 只在目标是带图片后缀的真实文件时打开，附件对象没有可预览后缀时返回 `false`，chip 保持惰性。

四者的 `codec.serialize` 都从 chip 的 JSON `ref` 重建文本，解析失败回退 `[git commit <ref>]` / `@<ref>` / `[arch element <ref>]` / `[ui element <ref>]` 而不抛错：抛出会被宿主当成发送失败并保留草稿，一颗坏 chip 就会让整条草稿发不出去。写入通道四包同形：span 只取槽位 props 的 `captureInsertion()`，chip 走 `conversation.input.for(sessions.scope(id)).insertReference(...)`，失败换新 span 重试一次，再失败降级 `insertText(clipboardText)`。`inputTriggers` / `sessions` / `conversation` 全部软探测，缺任何一个只降级不报错。

点击 chip 走 source 的 `openReference(session, { ref })`。fs 与 git 把 ref 折成工作台焦点（`reveal:<路径>` / `commit:<小写 hash>`），按三层递降交付：先 `workbench.views.open(sessionId, 视图, focus)` 连焦点一起打开；它不可用时先把焦点排进 `workbench.viewFocus` 再用 `openViewOrSwitch` 切视图（视图懒挂载，队列必须先于切换），切换没落地就撤回队列，免得下一次无关挂载把光标挪走；连队列都没有时只试 `openViewOrSwitch(视图, focus)` 并要它回报 `focused`。arch 是普通 `conversation.view` tab，拿不到工作台的视图切换 seam，改按 `copy.ts` 的 `arch.tabTitle`（「架构」/「Arch」）在 `[data-conversation-tabs]` 里精确匹配 `[role="tab"]` 并点击，焦点经同包 `focus-store` 交给已挂载或即将挂载的图。jump 不经过工作台：按 chip 描述符（`data-testid` > `id` > tag 加有含义 class > `role` / `aria-label` > 文本）在页面里重查元素，命中就 `scrollIntoView` 居中再 `focus({ preventScroll: true })`，位于 `contenteditable` 输入框里的元素不在候选里。拿不到会话、会话不匹配、ref 坏掉（fs 归一化后路径为空、git 哈希不是 4-64 位十六进制、arch id 为空）或宿主没有切换能力时，fs / git / arch 返回 `false`；jump 在 ref 坏掉或页面里找不到元素时同样返回 `false`。宿主拿到 `false` 就保留编辑器自己的点击手势。

### 右栏地址桥（`dsh-fs-explorer`，可选）

宿主原生打开面（聊天里的文件链接、工具行的 `file:line`、`@` 引用、present 卡片）都经 `ctx.sidebarRight.openResource(address)` 落到右侧栏 tab。本包注册一个转发 tab 认领会话文件地址，把地址转成工作台视图的 focus；切到视图后自关，切换失败或会话不一致时保留 tab 并打一条诊断，不把别的会话的文件开进当前视图。没有右侧栏的宿主不注册，文件面板本身不受影响。

| 入口 | 标识 | 说明 |
| ---- | ---- | ---- |
| slot `sidebar.right.pane.tab` | key `dsh-fs-explorer:bridge` | 转发 tab 的正文注册位；宿主经 `useTabInfo` 交出当前 tab 与地址，正文在挂载与关闭之间不画东西 |
| 类型注册表 `sidebarRightTabs` | id `dsh-fs-explorer:bridge`，kind `fs-explorer-bridge`，patterns `dsh-resource://file/**`，priority `extension` | `canOpen` 走允许清单（共享格式目录的家族后缀 + 文本后缀 + 无后缀白名单），让位名单只剩 Office 与 `csv` / `tsv`（图片与 PDF 已改由工作台认领）；命中后按 `abs:<绝对路径>:<行号>`（相对路径用 `path:`，行号缺省 1）交给 `workbench` |

### 会话顶栏动作（`conversation.session.header.actions`）

| occupant | order | 来源 | 说明 |
| -------- | ----- | ---- | ---- |
| job-list | 20 | 宿主自带 | 后台任务列表控件，hover/pin 交互、460px 容器断点与行形状的定义者，本仓控件对齐的基准 |
| `dsh-repo-tasks` | 30 | 本仓 | 会话顶栏「仓库任务」action（id `repo-tasks`）：宿主五条 `/repo-tasks/api/{scripts,roster,start,stop,output}` 路由做数据面，视觉与交互逐项对齐 job-list |

## 市场分发产物

| 产物 | 消费者 | 说明 |
| ---- | ------ | ---- |
| `market/index.json` | DSH 插件管理器（Discover 加索引 URL） | format 1 索引，一个条目（`dsh-jump`），source 是 `{type: "npm"}` 并钉精确版本；icon 已内联为 data URI，索引自足 |
| `market/awesome/*.yml` | awesome-dsh-plugin 社区目录 | 每包一条，字段从 `package.json` 与 `locale` 派生，`icon` 指向 GitHub raw 上的 `assets/icon-180.png` |

两份产物都是生成物，改包元数据后应重跑 `pnpm build:market` 与 `pnpm build:awesome <包名>`，而不是手改。
