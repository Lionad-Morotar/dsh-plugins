# 架构（Architecture）

更新: 2026-11-27

## 系统总览

```text
DSH 宿主（Cordis 上下文 + 模块加载器 + webServer / sessionProjections / web 面服务）
├─ 宿主进程内的插件半边（31 条 Loader row：main 的 30 条 + `dsh-pg-console` 1 条）
│   ├─ HTTP 数据面（webServer.register：10 个包、62 个端点路径；多数只读，写入口只有 testboard run、repo-tasks start/stop、arch state 与 wakeup）
│   │   ├─ /arch/api · /testboard/api · /review-map/api
│   │   ├─ /pr-review/api · /repo-tasks/api · /chat-search/api · /better/api
│   │   ├─ /term-dock/api · /wakeup/api
│   │   └─ 下游：git 子进程 / vitest / Gitee / LikeC4 模型 / PTY 台账 / 文件系统
│   ├─ Typert 远程服务（TypertRemoteService + @Remote，5 个包，不占 HTTP 前缀）
│   │   └─ fsExplorer（整篇文档与外部路径）/ gitExplorer / workspaceFiles 桥 / 收藏配置 / 预览定位
│   └─ 会话投影（sessionProjections.register，5 个包）
│       └─ sessionTiming / sessionActivity / sessionInterruption / turnClock / sessionCompaction / skillUsage
├─ web 面（window.__ModuleLoader__ 工厂，React 由宿主种子提供单副本）
│   ├─ 工作台核心 dsh-workbench-core：workbench 服务、视图 seam、面板台账、dock 注册、键位矩阵
│   │   ├─ 文件视图 fs-explorer（渲染器注册表）→ fs-markdown / preview-more / text-highlight / text-languages / fs-address
│   │   ├─ Git 视图 git-explorer │ 终端 dock term-dock
│   │   ├─ 评审 review-map │ PR 评审 pr-review
│   │   └─ 架构 arch │ 测试看板 testboard
│   ├─ 会话与侧栏增强：better / better-keybindings / chat-search / command-panel / fav-explorer / repo-tasks
│   │   ├─ 投影读数（客户端半边）：session-timing / session-activity / session-interruption / turn-clock
│   │   └─ 导航与外观：archive-landing / blank-new-chat / workspace-open-local / more-config
│   ├─ 皮肤 client-ui-skin-ascii-rest → ascii-rest-scenes（DOM-free）；slash 命令双半边
│   └─ 构建期展开：6 个内部源码包按消费包各自打进 chunk，运行期零跨包 import
└─ tui 面：commands 服务（dsh-slash-commands 宿主半边）
```

运行态之外还有两条不参与挂载的支路，它们读源码/元数据而不被宿主读取：

```text
构建期工具链（产物提交入库，安装态零构建）
├─ packages/*/scripts/build.mjs（33 个包有 build 脚本：32 个产 lib/，加皮肤场景目录的 generate-catalog.mjs）
│   └─ packages/ascii-rest-scenes/scripts/generate-catalog.mjs → src/catalog.generated.ts
├─ 根 scripts/ 三件（市场投稿，当前只服务 dsh-jump 一个可投稿包）
│   ├─ check-market-manifest.mjs  逐条断言宿主真正读取的字段
│   ├─ build-market-index.mjs   → market/index.json（format 1，icon 内联 base64）
│   └─ build-awesome-entry.mjs  → market/awesome/*.yml（社区目录条目）
└─ refs/：4 个只读 submodule（ignore = all）；packages/dsh-jump 与 dsh-notify-me 也是 submodule 挂载点
```

`packages/` 在 HEAD 上是 40 个条目：38 棵带 `package.json` 的包树，加 `dsh-jump` 与 `dsh-notify-me` 两个 submodule 挂载点。38 棵树按发行形态分三类：28 个带客户端半边的 Loader 包、4 个纯宿主包（`dsh-repo-harness`、`dsh-wakeup`、`dsh-time-reminder`、`dsh-bash-guard`）、6 个内部源码包（`ascii-rest-scenes`、`dsh-preview-viewers`、`dsh-fs-address`、`dsh-resize`、`dsh-text-highlight`、`dsh-text-languages`）。32 条 Loader row 每条在包根 `cordis.patch.yml` 插一行（`id` 短名、`name` 包名），32 个包的 `lib/` 构建产物提交入库，共 167 个文件（约 37.0 MiB）；6 个内部源码包的 `exports` 直指 `src/`，没有 `lib/`、没有 Loader row、不进市场索引，只在构建期被消费包打进各自的 chunk。

发行纪律是「安装态零构建」：profile 直接读包内 `lib/`，所以改源码必须重建并把产物一起提交。客户端半边的注册有两条依赖声明：`package.json` 的 `dsh.client.inject` 写包名，决定 Loader row 的激活顺序（工作台消费方都写 `dsh-workbench-core`）；模块级 `export const inject` 写 Cordis 服务名（`slots`、`locale`、`workbench`、`remote`、`commandPanel`、`fsExplorer`、`sessions`），决定服务就绪后才 apply。跨包协作只走三条通道——workbench 服务、Typert 远程服务、会话投影——功能包不 import 另一个包的客户端模块。`dsh-jump` 已独立成仓，本仓以 submodule 挂在 `packages/dsh-jump`（`ignore = all`），改它要进 submodule 提交再更新指针；38 棵包树都是 `private: true`，`market/` 因此只收录独立仓的 `dsh-jump` 一条，`scripts/` 仍从包元数据派生索引与社区条目，宿主与 profile 从不读它。

## 组件职责

| 组件 | 职责 | 文件 |
|------|------|------|
| 目录 | 34 个场景 meta 构建期生成、加载时一次校验缓存 | `packages/ascii-rest-scenes/src/catalog.ts`、`catalog.generated.ts`、`builtin.ts` |
| cover 取景 | contain/cover 拟合、九宫格 anchor、zoom | `packages/ascii-rest-scenes/src/cover.ts` |
| 调色板 | 纸色翻转（paperify）、HSL/Hex 数学、对比度 | `packages/ascii-rest-scenes/src/palette.ts` |
| 设置归一化 | 默认值 + 不受信输入清洗 | `packages/ascii-rest-scenes/src/options.ts` |
| 装载器桥 | 承接工厂 require，模块作用域外传递 | `packages/dsh-client-ui-skin-ascii-rest/src/client/loader.ts` |
| 宿主契约 | 手写 DSH/Cordis 结构化类型，零 SDK 依赖 | `packages/dsh-client-ui-skin-ascii-rest/src/client/dsh.ts` |
| 皮肤行为 | body 属性、token 层、挂画、完整 teardown | `packages/dsh-client-ui-skin-ascii-rest/src/client/app.ts` |
| 背景画布 | fixed 层 z-index -1、复用 vendored 渲染器、换主题重挂载 | `packages/dsh-client-ui-skin-ascii-rest/src/client/surface.ts` |
| 渲染器（vendored） | ascii.rest canvas mount，摘掉 pre 路径 | `packages/dsh-client-ui-skin-ascii-rest/src/mount.ts` |
| 主题 token | 只动表面 token + 品牌强调色 | `packages/dsh-client-ui-skin-ascii-rest/src/client/tokens.ts` |
| 设置页 | React 联络表 + 实时画布预览 | `packages/dsh-client-ui-skin-ascii-rest/src/client/page.ts` |
| 场景加载 | salt-flat 内联兜底，其余 require.async | `packages/dsh-client-ui-skin-ascii-rest/src/client/scenes.ts` |
| 设置存储 | localStorage 文档 + 订阅 | `packages/dsh-client-ui-skin-ascii-rest/src/client/store.ts` |
| 调参面板 | lil-gui 独立分块，CSS 内联 | `packages/dsh-client-ui-skin-ascii-rest/src/client/gui.ts`、`gui-chunk.ts` |
| 构建 | 产出 lib/：ESM 宿主 + 加载器包装 CJS 分块 | `packages/dsh-client-ui-skin-ascii-rest/scripts/build.mjs` |
| 跳跃接线 | 捕获阶段 keydown、事件字段封装、浮层驱动、命中执行 click/focus、对称 teardown；激活键按次读 store 而非挂载时固定 | `packages/dsh-jump/src/client/app.ts` |
| 激活键模型 | Chord 数据模型（key + 四个修饰键全显式）、平台默认值（mac 用 meta、其它用 ctrl）、旧单字母配置的兼容归一、保留键表、去重校验、匹配与打印形式；运行时与录制器共用 | `packages/dsh-jump/src/client/bindings.ts` |
| 激活键存储 | localStorage 文档 + 订阅；每次读都按 action 兜底、每次写先归一，损坏文档不抛 | `packages/dsh-jump/src/client/store.ts` |
| 激活键录制 | 一次 keydown → pending/cancel/accepted/rejected；录制侧与匹配侧共用 `bindingIssue`，拒绝理由有具体优先级 | `packages/dsh-jump/src/client/recorder.ts` |
| 设置行状态机 | begin/press/reset/subscribe 的状态与规则（修饰键单按不算、拒绝保持录制、Esc 放弃），不依赖渲染器 | `packages/dsh-jump/src/client/settings-controller.ts` |
| 设置页视图 | 设置导航里的一个分区：每个模式一行（标题、说明、可重录的键帽、自己的恢复默认）；录制期在捕获阶段独占键盘；状态经 `useSyncExternalStore` 投影；不 import React 而由调用方传入切片 | `packages/dsh-jump/src/client/settings-page.ts` |
| 运行时组装 | 一个 store 同时喂导航与设置页，`ctx.inject(["slots"], …)` 等服务就绪后注册 `settings.section`（id `jump`、order 25、`label` 为 thunk） | `packages/dsh-jump/src/client/runtime.ts` |
| 激活语义分派 | 纯函数判定目标要 click 还是 focus：contenteditable > 标签（textarea/带光标的 input）> role；按钮类即使 `role=combobox` 也归 click | `packages/dsh-jump/src/client/target.ts` |
| 设置行文案 | 中英两份字典，三种拒绝理由与 keycap 可访问名随语言成对切换 | `packages/dsh-jump/src/client/copy.ts` |
| 投稿清单校验 | 逐条断言宿主真正读取的字段：`engines.dsh` 兼容门、经 `exports` 解析 icon、`dsh.bundle.patch` 可挂载、pack 产物不含 src/test、禁 install 生命周期脚本、locale/en.json 存在 | `scripts/check-market-manifest.mjs` |
| 市场索引生成 | 从包自身派生 format-1 索引（icon 内联 base64、source 默认钉 npm 精确版本、`publishTimestamp` 取自 registry），写前用宿主校验器再解析一遍；`--check` 读落盘文件并与新构建逐字节比对 | `scripts/build-market-index.mjs` |
| 社区目录条目 | 产出 awesome 目录 YAML（要求 180px 光栅 icon），有外部 checkout 时交给它的校验器 | `scripts/build-awesome-entry.mjs` |
| 键盘修正接线 | 捕获阶段 keydown：分类目标、取消默认动作、执行光标移动、补齐光标可见性、对称 teardown | `packages/dsh-better-keybindings/src/client/app.ts` |
| 键位映射 | Home/End -> 方向 + 粒度 + 是否扩选；目标三分类；翻页落点路由（指针优先，指针下无可滚动容器时才按焦点与对话区回落）纯数据无 DOM | `packages/dsh-better-keybindings/src/client/keys.ts` |
| 光标原语 | 文本框按 `\n` 字符串算术；富文本交给 `Selection.modify` 的 lineboundary/documentboundary | `packages/dsh-better-keybindings/src/client/caret.ts` |
| 光标可见性 | 被取消的 scroll-into-view 的替代：最小滚动增量，会话滚动容器显式排除 | `packages/dsh-better-keybindings/src/client/reveal.ts` |
| hint 快照 | 视口裁剪 + 可见性判定 + 最深元素去重 + 等长 label 分派 | `packages/dsh-jump/src/client/hints.ts` |
| 键位状态机 | idle/click/focus 三态、前缀累积与死路清空，纯数据无 DOM | `packages/dsh-jump/src/client/keys.ts` |
| label 浮层 | 单容器 fixed 全屏、pointer-events:none、按前缀亮暗 | `packages/dsh-jump/src/client/overlay.ts` |
| 候选面与固定键 | 首页行九键、候选选择器三族（原生 / `[tabindex]` / ARIA 角色）、文本输入 role；激活键不在这里 | `packages/dsh-jump/src/client/config.ts` |
| 客户端工厂 | 返回 {name,inject,apply}，配置从 apply 第二参读；另有顶层 `boot(require)` 供工厂注入 loader 的 require，`inject` 声明为空——服务在 runtime 侧软探测，缺设置面也要有导航 | `packages/dsh-jump/src/client/entry.ts` |
| 命令文法（copy） | `/copy [n] [--all]` 解析，非法输入直接拒绝而非猜范围 | `packages/dsh-slash-commands/src/arguments.ts` |
| 命令文法（rename） | `/rename <title>` 解析：只去首尾空白，空标题按用法错误拒绝 | `packages/dsh-slash-commands/src/rename.ts` |
| 改名命令组装 | 标题交给 `sessionTitle` 归一化，失败按输入非法/会话不在活动态/服务停用分三类 | `packages/dsh-slash-commands/src/rename-command.ts` |
| 端别分派 | 按终端能力决定 `/copy` 是否注册；`/rename`、`/archive`、`/placeholder` 无条件注册 | `packages/dsh-slash-commands/src/index.ts` |
| 客户端装配 | `inject = ["commandUi", "sessions", "workspaces", "uiWorkspace"]`，用 `ctx.effect` 注册有界剪贴板与 `/resume` 两件事，两者都随卸载回收 | `packages/dsh-slash-commands/src/client/entry.ts` |
| `/resume` 行集与范围 | 从会话目录投影出弹层行集：丢空白、丢弃归档、丢子代理、按 cwd 限项目档；范围行是 tab，纯数据无 DOM | `packages/dsh-slash-commands/src/client/resume.ts` |
| `/resume` 接线 | 打开时读 `sessions.list` 与 `workspaces.list` 快照；范围行经 `commandUi.popupFor(actx).open()` 重开弹层，会话行调 `uiWorkspace.openSession` | `packages/dsh-slash-commands/src/client/resume-command.ts` |
| 有界剪贴板 | 包装页面全局 `navigator.clipboard.writeText`：120 ms 预算 + `execCommand('copy')` 兜底，必然结算，卸载时还原 | `packages/dsh-slash-commands/src/client/clipboard-shim.ts` |
| 半屏翻页 | PageUp/PageDown 落点计算与钳制，到底部不写 scrollTop | `packages/dsh-better-keybindings/src/client/reveal.ts` |
| 轮次选取 | 从会话日志选最后 n 轮「最后一条非空正文」，渲染为剪贴板文本 | `packages/dsh-slash-commands/src/history.ts` |
| 剪贴板三路 | native / tmux-buffer / OSC 52 并发触发、attempted/landed/degraded 判定 | `packages/dsh-slash-commands/src/clipboard.ts` |
| 命令组装与注册 | 宿主中介路径优先、未准入回落 `commands.register`、toast 播报 | `packages/dsh-slash-commands/src/command.ts` |
| 宿主激活 | `inject = ["commands", "sessionTitle"]`、延后一宏任务注册各命令、helper 2 秒上限 | `packages/dsh-slash-commands/src/index.ts` |
| 构建（jump） | ESM 宿主 + CJS client 包进 ModuleLoader factory | `packages/dsh-jump/scripts/build.mjs` |
| 构建（copy） | host ESM 产物不压缩 + client CJS 压缩后套 ModuleLoader 工厂 | `packages/dsh-slash-commands/scripts/build.mjs` |
| 开屏与分区 | 冷启动全屏开屏 + 默认关闭的「新对话开屏」、时长滑杆；`skin.json` 分区透出与摆放 | `packages/dsh-client-ui-skin-ascii-rest/src/client/splash.ts`、`new-chat-splash.ts`、`regions.ts` |
| 半屏翻页巡航 | 200ms ease-in-out 半屏翻页、按住巡航、指针优先路由、`data-page-keys` 声明放行、`Command+]` 开关变更请求面板 | `packages/dsh-better-keybindings/src/client/navigation-runtime.ts`、`navigation.ts`、`shortcuts.ts` |
| 归档命令 | `/archive` 与 `/unarchive`：宿主半读归档集并写入，客户端半提供恢复贡献 | `packages/dsh-slash-commands/src/archive.ts`、`archive-command.ts`、`src/client/unarchive-contribution.ts` |
| 占位命令与顿号折叠 | `/placeholder` 只追加可回放用户消息、不触发模型；客户端半把行首顿号折叠成斜杠 | `packages/dsh-slash-commands/src/placeholder.ts`、`placeholder-command.ts`、`src/client/comma-fold.ts` |
| 工作台服务 | `workbench` 客户端服务的三个 seam：面板台账、视图切换、宿主适配器；dock 与面板种类注册 | `packages/dsh-workbench-core/src/client/service.ts`、`panels.ts`、`adapters.ts` |
| 视图 seam | `openView` / `openViewOrSwitch` 三级回退（seam → 宿主标签 → 溢出项），focus 走 request → switch → take-if-delivered | `packages/dsh-workbench-core/src/client/views.ts`、`view-focus.ts`、`view-switcher.ts` |
| 工作台键位 | 三组默认键位与 `⌘1…⌘9`/`⌘0` 视图数字键（按内联 `style.order` 的视觉位次寻址） | `packages/dsh-workbench-core/src/client/keymap.ts`、`view-digits.ts`、`shortcut-router.ts` |
| 关闭页回退认领 | 包装 `shortcuts.closeWindow`，desktop 的 ⌘W 在文件视图里关活动面板而不是关应用 | `packages/dsh-workbench-core/src/client/page-close.ts` |
| 文件视图 | 懒加载树、面板栈、渲染器注册表、书签栏、两套右键菜单、焦点协议五种拼写 | `packages/dsh-fs-explorer/src/client/entry.ts`、`renderer-registry.ts`、`panels.ts` |
| 文件宿主半边 | 整篇文档 `open` / `save`（版本守卫）与 `capabilities` / `info` / `reveal`，走 Typert 远程服务 | `packages/dsh-fs-explorer/src/index.ts`、`src/host/documents.ts`、`external.ts` |
| Markdown 渲染贡献 | `markdown`（priority 10）与 `text-editor`（priority 5）共用草稿与版本守卫；表格块列宽走共享 resize 手势 | `packages/dsh-fs-markdown/src/client/entry.ts`、`body.tsx`、`claims.ts` |
| Git 视图 | 变更 / 历史两栏、泳道图、ref 范围预览、十项提交动作，以及同一标签内的对比模式（x...y 三点范围与单文件 diff，整块是懒 chunk）；宿主半是 `gitExplorer` 远程服务，对比读走它的 `refs` / `compare` / `compareDiff` | `packages/dsh-git-explorer/src/client/entry.ts`、`src/host/actions/`、`src/client/compare/view.tsx` |
| 终端 dock | 按工作区-分支共享的 PTY dock，宿主半只解析 scope，xterm 在懒 chunk | `packages/dsh-term-dock/src/client/dock-controller.ts`、`src/host/scope.ts` |
| 架构视图 | LikeC4 模型在宿主进程内布局经 `/arch/api` 下发，客户端自建 SVG 渲染器（懒 chunk） | `packages/dsh-arch/src/client/view.tsx`、`src/host/render.ts`、`routes.ts` |
| 测试看板 | subprocess 跑 vitest、逐用例增量事件、面积图与矩阵、源码面板；`/testboard/api` 五条路由 | `packages/dsh-testboard/src/client/view.tsx`、`src/host/run-engine.ts`、`routes.ts` |
| 评审视图 | 未提交 / 分支 / 提交三个范围、整文件 diff、导入读数；`/review-map/api` 三条只读路由 | `packages/dsh-review-map/src/client/view.tsx`、`src/host/diff.ts`、`imports.ts` |
| 对比模式（Git 面板内） | `x...y` 三点范围，refs / compare / compareDiff 三个只读 Remote 方法（无独立 HTTP 路由） | `packages/dsh-git-explorer/src/client/compare/view.tsx`、`src/host/compare/compare.ts`、`contract.ts` |
| PR 评审 | 外部平台（Gitee）评审队列与文件 diff，七条只读路由，token 不外传 | `packages/dsh-pr-review/src/client/view.tsx`、`src/host/gitee.ts`、`routes.ts` |
| 仓库任务 | 宿主托管脚本进程与跨重启 re-adopt，五条 `/repo-tasks/api/*` 路由 | `packages/dsh-repo-tasks/src/host/spawn.ts`、`registry.ts`、`src/client/RepoTasksAction.tsx` |
| 合并提醒 | 监视活跃仓库 reflog，分支被合并时给同仓库 running 会话发 steer | `packages/dsh-repo-harness/src/merge-steer/core.ts` |
| 外部唤醒 | `POST /wakeup/api` 与 watch 目录把消息以用户身份 steer 进会话 | `packages/dsh-wakeup/src/index.ts` |
| 对话内搜索 | 宿主半正则检索路由 + 客户端两层高亮、按行锚点落地 | `packages/dsh-chat-search/src/host/search.ts`、`src/client/panel.ts` |
| 原生能力增强 | `/model` 供应商搜索、附件剪贴板往返、压缩读数、Tab 管理、技能别名与增强、右侧栏浮窗 | `packages/dsh-better/src/client/entry.ts`、`src/index.ts` |
| 命令面板 | `⌘P` / `⌘⇧P` / `⌘O` / `⌘⇧O` 四模式与路径、提交匹配 | `packages/dsh-command-panel/src/client/runtime.ts`、`catalog.ts` |
| 收藏导航 | VSCode Fav 平铺检索、`/` 分组添加、Remote 与 raw RPC 双通道 | `packages/dsh-fav-explorer/src/client/entry.ts`、`src/host/store.ts` |
| 会话投影族 | 五个宿主投影（计时 / 活跃度 / 中断 / Turn 净时长 / 压缩）加技能用量投影与客户端读数 | `packages/dsh-session-timing/src/projection.ts`、`dsh-session-activity/src/projection.ts`、`dsh-session-interruption/src/projection.ts`、`dsh-turn-clock/src/projection.ts` |
| 导航与外观小件 | 归档落点、空白新会话、工作区菜单「在本地打开」、MCP 超时 shadow | `packages/dsh-archive-landing/src/client/landing.ts`、`dsh-blank-new-chat/src/client/entry.tsx`、`dsh-workspace-open-local/src/client/menu.ts`、`dsh-more-config/src/shadow.ts` |
| 共享源码包 | resize 手势（六个消费包）、预览格式目录与四引擎、文件地址策略、只读高亮与语言目录 | `packages/dsh-resize/`、`dsh-preview-viewers/src/formats.ts`、`dsh-fs-address/`、`dsh-text-highlight/`、`dsh-text-languages/` |

## 模式总览

**总体：** 多形态插件集合（28 个 web 客户端半边 / 32 个宿主半边 / 6 个构建期源码包）+ 三套宿主数据面（HTTP 路由、Typert 远程服务、会话投影）+ 工作台视图体系（`conversation.view` + workbench seam）+ 构建期代码生成 + 按需分块加载 + Loader row 挂载发行；发行之外再挂一条从包元数据派生市场产物的投稿工具链

**关键特征：**
- 纯/DOM 边界硬隔离：`ascii-rest-scenes` 零 DOM，`dsh-jump` 的 `keys.ts`/`hints.ts` 与 `dsh-slash-commands` 的 `arguments.ts`/`history.ts`/`resume.ts` 同样纯函数，`clipboard-shim.ts` 也不触全局 DOM（`document` 与 scheduler 都从参数进来）。`/resume` 的切换语义整段都能脱离浏览器断言，DOM 与副作用只在最外层适配器
- 「提交构建产物」的发行模型：31 个 Loader 包的 `lib/` 全部入库（合并后实测 166 个文件），安装态零构建；6 个内部源码包直发源码（`exports` 指向 `src/`），由消费包在构建期打进各自 chunk
- 视图即插件：会话顶栏的每个标签都是一个包（文件 100 / Git 110 / PR 评审 116 / 架构 120 / 测试 130 / 评审 140 / PG 控制台 150），注册与切换归 workbench，功能包只声明 `conversation.view` 与 `VIEW_*` 常量
- 宿主数据面按需选型：要 HTTP 语义（外部唤醒、子进程状态、轮询快照）走 `webServer.register`；要按会话解析工作区并返回结构化快照走 Typert 远程服务；要跨轮累计的读数走 `sessionProjections`
- 只读是代码性质而非纪律：Git 取数一律 argv-only 白名单、`--no-ext-diff --no-textconv`、`GIT_EXTERNAL_DIFF` 置空；评审与 PR 路由不做写操作
- 内部源码包即构建期库：`dsh-resize` / `dsh-preview-viewers` / `dsh-fs-address` / `dsh-text-highlight` / `dsh-text-languages` 没有运行期身份，改它们要重建所有消费包的 `lib/`
- 手写结构化契约替代 SDK 类型依赖（`src/client/dsh.ts`、`dsh-slash-commands/src/command.ts` 的 `HostContextLike`）
- 校验前移：不受信数据（生成目录、localStorage、上游 meta、`/copy` 参数）在入口清洗为 null/默认值/错误结果，不抛异常
- 半边形态由平台决定：web 面必须给工厂返回值，tui 面只有一个宿主 apply；两侧可以并存于一个包（`dsh-slash-commands`），此时它们是同一条 Loader row 下的两个入口，不是两套身份
- 可配置状态走「纯数据 → 存储 → 状态机 → 视图」四段，`dsh-jump` 的激活键即样板：`bindings.ts` 只判据、`store.ts` 只持文档与通知、`settings-controller.ts` 只持录制模式、`settings-page.ts` 只投影。每段都能用 node 直测，React 只出现在最后一段且是参数
- 派生优于手写：`market/` 下两份产物与 `catalog.generated.ts` 同一立场——改包元数据后重跑脚本，而不是编辑产物

## 分层

**构建期源码层：** `packages/dsh-resize/`、`dsh-preview-viewers/`、`dsh-fs-address/`、`dsh-text-highlight/`、`dsh-text-languages/` 与 `ascii-rest-scenes/`；`exports` 直指 `src/`，无 `lib`、无 Loader row，只在构建期被消费包各自打包。核心文件刻意 DOM-free（`resize/elastic.ts`、`fs-address/kind.ts`、`text-highlight/lines.ts`），数值与判据可脱离浏览器断言；`ascii-rest-scenes` 仅内部互引 + 构建期消费上游，被皮肤、其测试与生成脚本共用（jump 与 copy 不依赖它）
**客户端行为层：** 28 个包的 `src/client/`；依赖 DOM 与宿主 slots 服务。视图包以 `src/shared.ts` 的 `VIEW_SLOT` / `VIEW_ID` / `VIEW_ORDER` 为契约、`entry.ts` 里声明 `inject` 并以 `{name, inject, apply}` 工厂挂载；纯逻辑（model / rules / keys / focus 队列）单独成文件以便 node 直测。模块作用域禁止调 `getLoader()`（bundle 顶层先于 boot 运行），`dsh-jump` 只经 `boot(require)` 拿 React（平台种子，不是依赖）、`entry.ts` 只做交接、`runtime.ts` 才是组装点；`dsh-slash-commands` 的客户端半边读四个宿主服务（命令 UI、会话目录、归档集、会话导航），把它们当注入的协作者而非全局
**宿主半边：** 32 个包的 `src/index.ts`。三类职责：HTTP 路由（`src/host/routes.ts`）、Typert 远程服务（`src/index.ts` 里的 `@Remote` 方法）、会话投影（`src/projection.ts`）；纯客户端包的宿主入口是空 apply（皮肤、`dsh-jump`、`dsh-better-keybindings`、`dsh-blank-new-chat` 等），但 Loader 双侧挂载要求 main 可解析
**进程副作用层：** 宿主半边内的 git / vitest / PTY / 文件系统 / Gitee / PostgreSQL 调用集中在 `src/host/`，参数与结果结构化后可脱离宿主测试。`dsh-pg-console` 是这条纪律最重的一例：`pg` 驱动惰性加载（缺驱动答 `driver-unavailable`），池、会话、游标、取消、只读守卫、GUC 与写路径各成一个模块，路由层只有 `handleRequest` 纯函数分派 31 个端点，所有端点可脱离 HTTP 测；凭据只留在宿主进程，浏览器读不到密码。

## 共享交互内核

`packages/dsh-resize/` 是共享 resize 核心（越界阻尼、会话结算、键盘动作、DOM 接入器），与本仓其它内部源码包同类：无 `lib`、不挂 Loader、不发行。它是源码包而不是客户端服务，因为宿主 chunk 契约下每个 chunk 是独立 bundle，运行期共享服务反而要求跨 bundle 单副本协商（React 单副本纪律同理）；源码在构建期打进各消费包自己的 chunk，零运行期依赖，接入器随首帧手柄进启动包（约 5KB）。核心（`elastic.ts` / `session.ts` / `keys.ts`）刻意 DOM-free，数值映射与会话结局可脱离浏览器断言，DOM 与样式副作用只留在可选的接入层（`attach.ts` / `style.ts`）。消费方接线一句话：在手柄元素上显式调 `attachResizeHandle(handle, spec)`，自己实现 `preview` / `commit` / `restore` / `onReset` 决定布局与存储如何落定。六个消费包：PR 评审（栏宽 + 总评高）、测试看板（分栏）、Git 面板（左栏宽 + 详情高 + 历史三列）、文件面板（树栏）、终端 dock（高度，自绘弹性位移整张卡片）、Markdown 编辑器（表格每列）。

## 两种半边形态

| 维度 | web 半边（28 个包的 `src/client/`） | host 半边（32 个包的 `src/index.ts`） |
|------|------|------|
| 宿主入口 | `src/index.ts`；纯客户端包的宿主入口是空 apply（皮肤、`dsh-jump`、`dsh-better-keybindings`、`dsh-blank-new-chat` 等），带数据面的包承载路由、远程服务或投影 | `src/index.ts` 即 apply 本体 |
| 客户端入口 | `exports["./client"]` 指向 `lib/client.js`，构建期包进 `window.__ModuleLoader__.load({id, factory})`；分块按需 `require.async` | 无 |
| id 契约 | `id` 必须等于包名（分块为 `<package>/<file>`），加载器以它作模块表键 | 不适用 |
| 工厂返回值 | `{name, inject, apply}`；esbuild 的单 default 导出需 `module.exports.default ?? module.exports` 解包 | 不适用 |
| apply 签名 | cordis 统一按 `apply(ctx, config)` 调用：配置只从第二参读 | `apply(ctx)` |
| 依赖声明 | 两层：`package.json` 的 `dsh.client.inject` 写包名（如 `["dsh-workbench-core"]`，决定 Loader row 顺序），模块级 `export const inject` 写服务名（`slots` / `locale` / `workbench` / `remote` / `commandPanel` / `fsExplorer` / `sessions`） | `inject` 写服务名，模块级导出（如 `["commands", "sessionTitle"]`、`["sessionProjections"]`） |
| 注册时机 | Cordis 按 inject 依赖顺序激活；设置行与需要 slots 的分区再等 `ctx.inject(["slots"], …)` | 声明 inject 之外再延后一个宏任务，等别的 row 挂载的服务就绪 |
| 宿主插槽 | 会话顶栏 `conversation.view`（7 个视图）、设置页 `settings.section`、编辑器 `conversation.*` seat 等 | 不适用 |
| 宿主数据面 | 无（客户端只经路由 / 远程服务 / 投影读宿主） | 四类接入点：`webServer.register`、`TypertRemoteService`、`sessionProjections.register`、`contextMenus.register` |
| 准入回落 | 无 | `tuiPluginHost.registerCommand` 未准入时回落 `commands.register`，命令可用但不带归属 |
| 产物 | `lib/index.js`（ESM）+ `lib/client.js`（+ 视图包的懒分块） | `lib/index.js`（单文件 ESM，不压缩） |

两个半边可以同住一个包：`dsh-slash-commands` 的 `package.json` 同时有 `main` 与 `dsh.client.platform: "web"`，于是三端装它的宿主半边、web 与 desktop 另装客户端半边，两侧共用包名与 Loader row，`dsh-plugin.json` 里的 `facets.host.entry` 只指宿主入口。纯 client 的包必须保留一个可解析的空宿主入口，因为 Loader 按包名双侧挂载。

## 数据流

### 主路径（渲染背景）

1. Loader 执行 `lib/client.js` 工厂 → `boot(require)` 安装 loader（`src/client/entry.ts`、`loader.ts`）
2. 宿主调 `apply(ctx)`（`src/client/app.ts`）：设 `body[data-dsh-ascii-rest]` → `theme.overrideTokens` 打开表面 token → `loadScene`（salt-flat 内联，其余 `require.async('./client.<id>.js')`）→ `mount.ts` 挂帧循环
3. 主题/设置变化 → 按 scheme 重挂载带主题调色板的 piece（`surface.ts`），不原地改色

### 设置流（皮肤）

1. 设置页/调参面板 → `store.update` 写 localStorage 并广播（`store.ts`）
2. 读出必经 `normalizeSettings`（`ascii-rest-scenes/src/options.ts`）
3. 值真实变化才通知（`settingsEqual` 短路）

### 跳跃流（`dsh-jump`）

1. 激活：捕获阶段 keydown 先装成 `KeyEventLike`，交给 `matchKey`（`keys.ts`）；idle 态只认 `matchesBinding`（`bindings.ts`）判定的两条 chord——默认 mac 是 Cmd+H / Cmd+U、其它平台是 Ctrl+H / Ctrl+U，用户可在设置里改。chord 每一次都从 `BindingSource.get()` 现读，监听器不缓存挂载时的值，所以改完立刻生效、无需刷新
2. 快照：`collectRound` 调 `collectHints`（`hints.ts`），按 `candidateSelector` 取候选 → 视口矩形相交 + 可见性判定 → 丢弃包住其它候选的祖先 → 按序分派 label；`keysPerLabel` 按候选数一次性定长度（≤9 单键 / ≤81 两键 / ≤729 三键），同轮恒等长
3. 渲染：`overlay.render(hints, pending)`（`overlay.ts`）画 fixed 全屏容器与 label 徽章，未匹配前缀的徽章降透明度
4. 消费：每次 keydown 仍进 `matchKey`；命中完整 label 即 `overlay.destroy`、模式归 idle，再按 `activationOf`（`target.ts`）分派——文本输入面走 `focusTextEntry`（focus + 选区折叠到末尾），其余在 click 模式按 pointerdown→mousedown→pointerup→mouseup→click 真实序列派发（构造器取自目标 realm）、focus 模式调 `el.focus()`。分派依据是目标而非模式：合成鼠标事件不可信，不触发聚焦默认动作，而 focus 不让按钮产生行为
5. 退出：Esc 或任意带 meta/ctrl/alt 的组合键（Shift 不算，它是打错标签的吞掉而非退出）；模式激活期间所有 keydown 一律 `preventDefault + stopPropagation`，避免泄漏给宿主快捷键

### 设置流（激活键，`dsh-jump`）

1. 组装：`runtime.ts` 建一个 store，交给 `createApp`（`bindings` 参数）与设置行控制器同一份实例。两半各建 store 在纸面上也能跑，坏的是通知——设置行存了新 chord、文档也写了，监听器仍匹配旧值直到刷新
2. 注册：有 React 时 `ctx.inject(["slots"], …)` 等服务就绪再 `slots.inject("settings.general.item", …)` + `slots.register({id:"jump", order:18})`；用 `ctx.get` 采样一次是本仓明确规避的写法（slots 后挂时采样为 undefined，插件看着装上了却没处配置）
3. 录制：设置行 `begin(action)` → 捕获阶段 keydown 全部 `preventDefault + stopPropagation` 并喂给 `recordChord` → `pending`（只有修饰键 / IME 中）继续等、`cancel`（Esc）放弃、`rejected` 保持录制并显示理由、`accepted` 直接写 store；`taken` 是另一条动作的 chord，重录自己已有的那条不算重复
4. 持久化：`store.set` 先 `normalizeBindings` 再写 `localStorage["dsh-jump:bindings:v1"]`，值真变才通知；读路径 total——损坏或半写的文档按 action 逐条兜底，不抛
5. 视图：状态经 `useSyncExternalStore` 投影（`useState` + effect 在并发渲染下会撕裂）；组件不 import React，由 `entry.ts` 经 loader 的 `require("react")` 解析后当参数传入

### 复制流（`dsh-slash-commands`）

1. 参数：`/copy` 原始输入进 `parseCopyInput`（`arguments.ts`）：计数须是正整数、超过 50 按 50 夹取（`MAX_COUNT`），`--all`/`-a` 可任意顺序，重复计数或非法 token 一律报用法
2. 选轮次：`collectTurns`（`history.ts`）按 `turn/start`、`step/start` 跟踪当前轮，取每轮最后一条非空 `assistant/message`；`--all` 只拼 `source.kind === 'user'` 的真人输入
3. 渲染：`renderTurns` 轮间空行、末尾不留换行
4. 落板：`copyToClipboard`（`clipboard.ts`）并发触发 native（非 SSH）、tmux-buffer（`$TMUX` 存在，iTerm2 去掉 `-w`）与 OSC 52（总是发），native 先起后等，输出 attempted/landed/bytes/degraded
5. 反馈：命令 handler 经 `tuiToast` 播报，无 toast 时回落到命令结果文本；降级时改警告色并说明取决于终端设置

### 切换流（/resume，客户端半边）

1. 打开：`client/entry.ts` 用 `ctx.effect` 注册的贡献被弹出层调用（`available: () => true`，没有可切换的会话也显示，空态由弹层自己给），`options` 现读两份快照——`ctx.sessions.list.getSnapshot()` 与会话行里的 `cwd` 定项目档，`ctx.workspaces.list.getSnapshot().archivedSessionIds` 定归档集；`resumeRows` 逐条投影：丢空白、丢归档、丢子代理、丢弃不在当前 cwd 的（范围是 project 时；当前会话没有 cwd 时退回全部会话，而不是给一个空弹层），`switchTo` 对同会话 no-op
2. 分节与范围：选项列表分两组，顶部两行范围行（`scope:project` / `scope:all`）在「范围」标题下，会话行在「会话」标题下。弹层按 `option.group` 渲染 sticky 标题，会话行不带分组时会归入前一组、直接接在「范围」标题下面，两个开关与一串会话由此读成同一个列表里的一类东西；分组标题是弹层唯一的块级分隔，所以分节只能靠它，搜索会滤掉整个空组因此不会留孤立标题。范围行另带灰色尾注说明选它的后果（「只看本目录」/「含其他项目」），当前会话没有目录时 project 档实际等于全部，尾注如实写「无目录，等同全部」。当前档带 `当前` 徽标而不是 `active` 高亮位——高亮位是宿主弹层的默认选中行，用它标范围会让「不看屏幕直接回车」选中范围而不是会话
3. 切档：宿主弹层没有 tab 控件，范围行被选中时用 `ctx.commandUi.popupFor(ctx.sessions.scope(id)).open(...)` 重开同一个弹层，新的一次打开带着另一档行集；契约写明重开会取代旧的 shell，旧结算在 binding 不匹配时直接退出，既不消费 token 也不关新弹层。重开是全新弹层状态，所以重开前从 `popup.state` 读出搜索词、重开后用 `setSearch` 设回（空串不调），用户过滤到一半切档不必重打。`popupFor` 在会话 generation 已释放时会抛，调用点 catch 后降级为「不切档」，不弹错误
4. 切会话：会话行被选中时调 `ctx.uiWorkspace.openSession(id)`，等同在侧边栏点击那个会话——不续写、不加载上下文、不产生第二轮对话

### 剪贴板包装流（客户端半边）

1. 安装：`entry.ts` 的 `apply` 立刻 `installBoundedClipboard(navigator.clipboard, …)`，包装页面全局的 `writeText`（按钮在插件加载前就已挂载，晚装的那个按钮正好是会卡住的那个）
2. 写入：`writeBounded` 给平台调用 120 ms 预算，成功即返回；超时或失败则走 `execCommand('copy')` 兜底（临时 textarea + select + copy，同步、悬不住）。`select()` 会聚焦临时字段，字段一移除焦点就落回 body，所以兜底前先捕获 `document.activeElement`、退出路径（含失败）再 `focus()` 还回去——否则在 composer 里输入时触发兜底，复制救活了但输入被打断
3. 结算：两条路都失败时包装版 `writeText` reject，让调用方走它自己的失败分支；关键是它必然结算，调用方的「复制中」标志因此总能释放。`activeElement` 是 body 或 null 时不还原焦点，免得给页面一个它本没有的焦点目标
4. 卸载：`effect` 的 disposer 还原原方法（原本挂在原型上时删掉自己装的影子属性，原本是自有属性时原样写回），profile 重载不会叠第二道上限

### 视图流（`conversation.view` → workbench）

1. 注册：视图包在 `src/shared.ts` 声明 `VIEW_SLOT` / `VIEW_ID` / `VIEW_ORDER`（文件 100、Git 110、PR 评审 116、架构 120、测试 130、评审 140），`entry.ts` 的模块级 `inject` 声明 `slots` / `locale`（工作台消费方再加 `workbench`），再由 slots 挂进会话顶栏
2. 打开：`workbench.openView(id, focus)` 先试视图 seam，再回退宿主标签，最后回退「更多会话视图」溢出项（按下触发器后在微任务里点那一条）；`viewFocus` 队列承接尚未挂载的视图，交付顺序是 request → switch → take-if-delivered
3. 焦点：`path:` / `commit:<hash>` / `compare:<base>:<head>` / `git:<hash>:<line>:<path>` / `reveal:` / `enter:` 这些拼写由目标视图自己解析，调用方只传字符串
4. 记忆：视图把选中项与滚动位置留在 per-session 闭包或宿主存储；切 tab 只卸载重挂，插件本身只注册一次

### 只读评审流（`review-map` / `git-explorer` 的对比端点）

1. 请求：客户端带 `sessionId` 与范围（`worktree` / `branch` / `commit:<hash>`，或 `base` / `head`）打 `/review-map/api`，或经 Typert Remote 调 `gitExplorer` 的 `compare` / `compareDiff`
2. 宿主：先把 `sessionId` 解析成工作区，再校验路径不越界（`safeRelativePath`），最后只跑白名单 git 子命令（`--no-ext-diff --no-textconv`，`GIT_EXTERNAL_DIFF` 置空）
3. 响应：域失败（`no-base`、`no-session`、二进制、超限）作为 200 的 body 码返回，由客户端渲染；只有协议错误才是 4xx/5xx
4. 呈现：整文件 diff 先铺新侧全文再按 hunk 拼删除行；超出读取预算或 hunk 被截断时退回只画 hunk

**状态管理：** 无全局状态框架：每个插件把状态收在自己的闭包与 Set 监听器里——皮肤一个 `SettingsStore`，跳跃一个 `KeyState`（一轮内的模式与前缀）加一个 `BindingsStore`（跨轮、跨刷新，落在 localStorage），workbench 一个 `WorkbenchService` 加 per-session 的视图闭包，`/resume` 无状态。跨插件共享只走宿主服务（`workbench`、`sessionProjections`、`remote`）与按会话的宿主存储。跳跃侧的三层分工是刻意的——`bindings.ts` 纯数据判据、`store.ts` 持文档与通知、`settings-controller.ts` 持录制状态机，视图只投影。`/resume` 没有状态：范围是「这一次打开」的入参，每次打开都从 `DEFAULT_SCOPE`（project）起，不跨次记忆——命令回答的是「我现在去哪」，起手就答当前项目，不需要读。

## 关键抽象

**SceneEntry / SceneCatalog：** 场景构建期快照（`ascii-rest-scenes/src/types.ts`），含 repository/commit/version 溯源，过期构建可诊断
**LoaderRequire：** `{ (specifier), async(specifier) }`（`loader.ts`）——工厂 require 的最小形状，也是测试的 stub 缝
**MountHandle：** stop + pause/resume/now（`mount.ts`）——暂停不同于 fps:0：暂停零开销保帧，供窗口失焦
**ClientBundleRegistration：** `{id, factory}`——加载器收下的唯一形状，factory 返回插件对象（`dsh-jump/scripts/build.mjs` 的 `wrap`）
**Hint / KeyState：** `{element, label, rect}` 快照与 `{mode, pending}` 状态（`dsh-jump/src/client/hints.ts`、`keys.ts`）——DOM 只进参数，状态机可无 DOM 测试
**CopyRequest / CopyTurn：** 一次复制的范围（`count`/`includeUser`）与已归约的一轮文本（`dsh-slash-commands/src/arguments.ts`、`history.ts`）——文法与选取、渲染三段可分别验证
**ClipboardOutcome：** `{attempted, landed, bytes, degraded}`（`clipboard.ts`）——「试了什么」「哪条确认成功」「是否需要降级提示」分开表达
**JumpBinding / JumpBindings：** `{key, meta, alt, ctrl, shift}` 全字段显式，`{click, focus}` 各一条（`dsh-jump/src/client/bindings.ts`）——修饰键不靠「缺字段即 false」推断，匹配因此每个修饰键一次比较；`BindingIssue` 是 `no-modifier | reserved-key | duplicate` 三个码，视图再翻成文案
**BindingsStore：** `get/set/reset/reload/subscribe`（`dsh-jump/src/client/store.ts`）——storage 与 platform 都是入参，所以「存储抛错」「另一标签页改了」「半写文档」都能在不碰浏览器的情况下断言
**RecordResult：** `pending | cancel | accepted | rejected`（`recorder.ts`）——录制不是布尔，四种结局对应视图的四种处理，`rejected` 还带要显示的理由
**ResumeRow / ResumeScope：** 弹层行与它所属的范围（`src/client/resume.ts`）——行集由 `SessionListLike` 加一份归档集投影得出，范围是行集上的一层过滤，两者都可无浏览器断言
**平台剪贴板缝：** `PlatformClipboard`（只有 `writeText`）与 `ClipboardFallback`（文本 → 是否落地）（`src/client/clipboard-shim.ts`）——包装的对象与兜底的动作都是参数，预算用的 scheduler 也是，所以「永不结算」可以靠一个永不 resolve 的 promise 精确复现

**WorkbenchService / PanelStore：** `workbench` 客户端服务的形状（`dsh-workbench-core/src/client/service.ts`）——面板台账、视图切换、宿主适配器三块；`version` 先读再信可选成员，功能包只 `inject: ["workbench"]` 而不 import 本模块
**ViewSwitchSeam / ViewFocusQueue：** `openView` / `openViewOrSwitch` 的三级回退与 focus 队列（`views.ts`、`view-focus.ts`）——seam 未绑定、标签被折叠、目标未挂载三种情况各有兜底
**ViewDescriptor：** `VIEW_SLOT` / `VIEW_ID` / `VIEW_ORDER` 三个常量加各视图包的 `shared.ts`——视图的身份与位次是包级事实，不在运行时协商
**HostRouteDeps：** 每条 `/…/api` 路由接的依赖对象（`src/host/routes.ts`）——`resolveWorkspaceRoot`、`readState`、`loadDiff` 都是注入的函数，路由层因此可脱离 HTTP 测
**SessionProjectionDefinition：** `{ key, schema, init, fold }` 一类的投影单元（`dsh-session-timing/src/projection.ts` 等）——注册进 `sessionProjections`，卸载随 fiber 回收
**RemoteService：** `TypertRemoteService` 子类加 `@Remote` 方法（`dsh-git-explorer/src/index.ts`、`dsh-fs-explorer/src/index.ts`）——按会话解析工作区、返回结构化快照的宿主面，不占 HTTP 前缀
**InternalPackageExports：** 内部源码包的 `exports` 表（`dsh-fs-address/package.json`、`dsh-resize/package.json`）——逐文件导出，消费方只取需要的模块，构建期打进自己 chunk

## 入口点

**构建：** `generate-catalog.mjs`（`build`/`build:catalog`，支持 `--check`）；33 个包有 `build` 脚本（32 个产 `lib/`，另一个是场景目录生成），根 `build` 走 `pnpm -r build`；`check:lib`（`build.mjs --check`）比对落盘产物与全新构建
**运行：** 32 个 `lib/index.js`（宿主 apply）与 28 个 `lib/client.js`（`__ModuleLoader__.load` 工厂）。多分块家族：皮肤 37 个文件（`client.js` + `client.gui.js` + 34 个 `client.<scene>.js`）、`dsh-fs-explorer` 24（预览五家族、注释器、mermaid、十个语言块）、`dsh-pr-review` 19、`dsh-review-map` 17、`dsh-fs-markdown` 7（`client.editor.js` + 四个 `client.editor-langs-*.js`）、`dsh-preview-more` 7、`dsh-arch` / `dsh-term-dock` / `dsh-testboard` 各 3。32 个包合计 167 个产物文件；分块 id 必须形如 `<package>/<file>`，否则加载器拒收
**构建期（不进产物）：** 根 `scripts/` 三个脚本与 `market/` 产物是第三类入口——`pnpm check:market` / `build:market` / `check:market-index` / `build:awesome`，只在本机或 CI 跑，宿主与 profile 从不读

## 架构约束

- **加载器时序：** 模块作用域不得触 loader；boot 与 apply 分离使 bundle 可无 loader 测试
- **包装器不可重排：** 各包 `scripts/build.mjs` 的 `wrap` 禁止缩进 bundle 文本——压缩代码含多行模板字面量，历史上缩进曾把空格写进每行画面（git 97406ea）；`dsh-jump` 独立仓的 `build.mjs` 沿用同一条纪律
- **React 单副本：** 所有 client bundle 必须 external React 系，双副本即启动失败。各 `build.mjs` 的 `external` 表按包不同但立场一致（渲染设置页的包要带 `react-dom`/`react-dom/client`，只渲染一行的只带 `react`/`react/jsx-runtime`）；运行期靠 loader 种子，宿主没种 React 时插件降级为不注册设置行而不是崩
- **设置行要等服务就绪，且 order 不能撞：** `dsh-jump` 的设置行必须走 `ctx.inject(["slots"], …)`（`ctx.get` 采样一次会在 slots 后挂时静默跳过，插件看着装上了却没处配置）；`order` 取 18 而不是 17——17 已被 ui-chat 的 link-opening 占用，撞号后渲染顺序由注册时序决定（git 3cda464 的运维事实）
- **录制器与匹配器同一判据：** 录制侧和运行侧都调 `bindingIssue` / `normalizeBinding`，两边判据分叉就会存下一条运行时不认的 chord——设置页看起来保存成功，按键却毫无反应
- **分块命名契约：** 场景 id 须匹配 `/^[a-z0-9][a-z0-9-]*$/`（`build.mjs` 的 `chunkFile`、`catalog.ts` 的 `SCENE_ID`）；分块 id 必须形如 `<package>/<file>`
- **ModuleLoader 工厂不可改形：** `window.__ModuleLoader__.load` 只收 `{id, factory}`，`id` 必须等于包名（加载器按它建模块表，注册名不符即整包加载失败），factory 必须返回插件对象 `{name, inject, apply}` 而非 IIFE 结果；esbuild 的单 default 导出要 `module.exports.default ?? module.exports` 解包
- **apply 签名：** web 侧 `apply(ctx, config)` 的第二参才是插件配置；从第一参读配置会抛错并带崩整个 web boot（git a5414cc 修的就是这条）
- **客户端重依赖必须落在懒分块：** 入口 `client.js` 只放首帧需要的东西，CodeMirror / xterm / three / mermaid / LikeC4 渲染器各自在 `client.<x>.js` 或按语言块拆开（`dsh-fs-explorer` 24 个分块、`dsh-pr-review` 19、`dsh-review-map` 17）；新增依赖先问是否值得让每个 web profile 都背上，入口包有构建期断言（如 `dsh-fs-explorer` 的 `check:lib`）
- **剪贴板 helper 必须有时限：** 所有 spawn 统一 2 秒上限（`HELPER_TIMEOUT_MS`），超时按失败处理并 kill 子进程；无上限的 helper 会让 `/copy` 永远没有反馈
- **apply 早于服务挂载：** 依赖的服务必须进 `inject`（`dsh-slash-commands` 宿主半边的 `["commands", "sessionTitle"]`、客户端半边的 `["commandUi", "sessions", "workspaces", "uiWorkspace"]`），而 `tuiPluginHost` 这类由别的 row 后挂的服务只能软探测（`ctx.get(name, false)`）并延后一宏任务注册
- **客户端注册必须经 effect：** `/resume` 与剪贴板包装都包在 `ctx.effect` 里，卸载时各自回收；直接注册的重复命令会让第二次激活抛错，重复包装会叠两道上限。同理 `dsh-jump` 的设置行交给 `slots.inject` 自己管生命周期——再包一层 `ctx.effect` 会注册两次
- **弹层重开要用宿主给的替换路径：** 范围切换只能走 `ctx.commandUi.popupFor(actx).open(...)`，不能自己造弹层；`popupFor` 在 Session generation 已释放时抛错，调用点必须 catch 后降级（放弃这次切档），不能把异常抛给命令通道
- **注册上下文不可伪造：** 宿主中介路径校验 Cordis 激活标记，必须原样传 `apply` 收到的 `ctx`；effects 另开参数，不与身份上下文混用
- **跨包依赖只走声明：** 未发现循环依赖。运行期依赖单向：功能包 → 宿主服务（`workbench` / `remote` / `sessionProjections`）/ `slots`；包与包之间不 import 对方模块（`dsh-fs-markdown` 经 `fsExplorer` 服务接文件面板，`dsh-preview-more` 经 `workspaceFiles` 接宿主，视图之间经 workbench focus 字符串跳转）。内部源码包只在构建期被消费包展开，不进运行期依赖图
- **宿主数据面只经四类接入点：** HTTP 走 `webServer.register`（路由表与依赖对象在 `src/host/routes.ts`），结构化快照走 `TypertRemoteService`，跨轮读数走 `sessionProjections.register`，菜单行走 `contextMenus.register`；绕过它们直接读宿主内部形状的做法（例如自己扫描文件系统冒充 git 结果）不在本仓
- **视图位次是常量：** `VIEW_ORDER` 100 / 110 / 115 / 116 / 120 / 130 / 140 已分配，新视图必须取空位并写进 `shared.ts`；位次重复会让顶栏顺序由注册时序决定
- **只读路由的边界在参数校验：** 每个 `/…/api` 先校验 `sessionId`，再解析工作区，路径在解析工作区之前就用 `safeRelativePath` 拒绝越界；域失败作为 200 的错误码返回，不抛给 HTTP 层
- **市场产物只能派生，不能手改：** `market/index.json` 与 `market/awesome/*.yml` 由 `scripts/` 从包元数据生成；手写会在版本号一动的瞬间过期。当前 `market/` 只收录独立仓的 `dsh-jump`（1 条 plugin、1 条社区条目），本仓 38 份包清单全部 `private: true`，清单检查器会断言它们保持 private。索引为 npm source 并钉精确版本，`publishTimestamp` 取自 registry 的真实发布时刻。发版后仍须重跑 `build:market` / `build:awesome`；`check:market-index` 会读落盘文件并与全新构建逐字节比对，忘记重跑即红灯
- **`refs/` 只读：** submodule 设 `ignore = all`，不参与构建与测试、不进任何依赖图；只用于查阅上游实现细节，改动一律不进本仓

## 反模式（本仓库明令规避的）

### 运行时枚举上游模块

**问题：** ascii.rest 的 pieces 是带顶层工作的 ESM，浏览器无法不加载就枚举。
**本仓库做法：** 构建期生成目录（`generate-catalog.mjs`），页面只见 meta 不见代码。

### 观察宿主 DOM 变异再回写同一属性

**问题：** 曾因响应 `data-ds-dark-theme` 变异而发布 token，触发 theme/change → 宿主重写属性 → 死循环 100% CPU。
**本仓库做法：** 回归测试钉死（`test/bundle.test.ts`「does not republish the token layer…」），皮肤侧规避等值 setAttribute 变异环。

### 让未消费的按键漏给宿主快捷键

**问题：** `dsh-vscode-keyboard` 在 window 冒泡阶段转发 `defaultPrevented === false` 的 keydown；跳跃模式里一个没吃掉的 Cmd+H、Enter 或方向键，会同时触发嵌入式 VS Code 的绑定或提交 composer。
**本仓库做法：** 监听器挂捕获阶段；模式激活期间所有 keydown 无条件 `preventDefault + stopPropagation`（`dsh-jump/src/client/app.ts`），回归用例断言 `defaultPrevented` 与冒泡层未被调用。

### 在 apply 里同步注册依赖别的 row 的服务

**问题：** 插件行激活早于命令服务与 `tuiPluginHost` 挂载；`dsh-slash-commands` 首次真机启动即「装完但静默无效」——apply 跑了，什么也没注册上。
**本仓库做法：** 声明 `inject = ["commands", "sessionTitle"]` 固定命令服务；对后挂的 `tuiPluginHost` 用软探测加一个宏任务延后注册，两条路都走不通才抛错。客户端半边同理：`commandUi`、`sessions`、`workspaces`、`uiWorkspace` 四个服务全部写进 `inject`，不在 apply 里猜哪个已就绪。

### 让导航与设置行各持一份跳转键 store

**问题：** 两半各建一个 store 在纸面上都能跑通：都读同一份 localStorage 文档、都能正确写回。真正坏掉的是通知——设置行存了新 chord，文档也落了盘，导航监听器仍按内存里的旧值匹配，直到刷新页面才生效，表现为「设置看起来生效了但按键没反应」。
**本仓库做法：** 组装收敛到 `runtime.ts` 一个函数，同一个 `BindingsStore` 实例既作 `createApp` 的 `BindingSource` 又作控制器的 store；`entry.ts` 只做交接（`boot` 的 require、平台检测、React 解析），不决定组合。

### 在设置行里用 `useState` 跟 store

**问题：** `useState` + effect 在并发渲染下会撕裂：store 可能恰好在 render 与 subscribe 之间变化，那一帧就永远看不到新值。
**本仓库做法：** `settings-page.ts` 只用 `useSyncExternalStore` 投影控制器状态；录制期的 keydown 监听器把回调放进 `useRef`，effect 只依赖 `recording`，否则每次按键都重挂监听、还可能漏掉结束录制的那一击。

### 剪贴板只走一条路

**问题：** native 在 SSH 下写的是远端机器；tmux buffer 不是系统剪贴板；OSC 52 可能被终端静默忽略。任何单独一条都会让人粘到旧内容。
**本仓库做法：** 三条并发触发，用 `attempted`/`landed`/`degraded` 如实表达结果，降级时明确说「是否落地取决于终端设置」而不假装成功。

### 让平台剪贴板调用无限期挂住调用方

**问题：** 浏览器侧的 `navigator.clipboard.writeText` 在文档失焦、没有活用户激活时可能既不 resolve 也不 reject。harness 渲染的复制按钮 `await` 它时置了一个「复制中」标志，于是标志永不释放，第一次点击永不结束，之后每次点击都被当重复操作丢掉——按钮从此死掉，而它看起来只是「点了没反应」。
**本仓库做法：** 客户端半边包装页面全局的 `writeText`：120 ms 预算 + 同步的 `execCommand('copy')` 兜底，必然结算。代价是这层包装是全局副作用，且平台调用真的悬住时真实写入与兜底写入各发生一次（同一段文本，用户分辨不出）。

### 让功能包 import 工作台的客户端模块

**问题：** 功能包与工作台在同一个 `__ModuleLoader__` 里，直接 import 也能跑；代价是每个功能包都把工作台的模块图复制一份，或者让工作台变成所有包的公共祖先，任一侧改形状都要重发所有包。
**本仓库做法：** 功能包把 `workbench` 声明进 `inject` 并从自己的 ctx 取服务（`dsh-workbench-core/src/client/service.ts` 头注释写明「Feature packages never import this module at runtime」）；包间跳转只传 focus 字符串（`path:` / `commit:` / `compare:`）。

### 把域失败翻译成 HTTP 错误

**问题：** 不存在的会话、没有 merge-base 的提交、二进制文件与超大文件都是产品状态，客户端本来就画得出来；把它们变成 4xx/5xx 会让面板只剩一句网络错误。
**本仓库做法：** 路由把域结果原样放进 body（`no-session`、`no-base`、`binary`、`too-large`），只有方法、参数缺失与路径越界这类协议错误才用 4xx/5xx（`dsh-review-map/src/host/routes.ts`、`dsh-git-explorer/src/host/compare/contract.ts`）。

## 错误处理

**策略：** 校验返回 null/默认值/错误结果而非抛出，调用方负责告警。可选 service（locale、tuiToast、`webServer`、`sessionProjections`）用 `ctx.get` 容缺；必需 service（slots/theme/commands、客户端侧的 commandUi/sessions/workspaces/uiWorkspace、工作台消费方的 workbench/remote）声明进 `inject`。宿主路由把参数错误与域失败分开：`sessionId` 缺失、路径越界、方法不对回 4xx，工作区里没有这个东西作为 200 的 body 码返回（`no-session`、`no-base`、`unreadable`）。`/resume` 的范围重开把 `popupFor` 的抛错就地 catch 后降级为「这次不切档」——切档失败不值得弹错误条，用户重开一次即可；剪贴板包装在两条路都失败时 reject，让调用方走自己的失败分支而不是永远挂着。唯一刻意的抛出：命令两条注册路都不存在时（`dsh-slash-commands/src/command.ts`）——静默失效比激活报错更难诊断。

## 横切关注

**日志：** 无框架。皮肤对不可恢复契约违背抛带 `ascii-rest:` 前缀的 Error；`dsh-slash-commands` 用宿主 `ctx.logger` 的 `info`/`warn`（常规回落记 info，真失败记 warn）；`dsh-jump` 只对标签空间耗尽抛 `dsh-jump: label space exhausted`；视图与宿主半边的降级多数静默（无 storage、无 slots、无 React、无 `webServer` 都只让对应能力缺席，不阻断其余部分）。
**校验：** 集中在 `ascii-rest-scenes` 的 `catalog.ts`/`options.ts`、`dsh-slash-commands/src/arguments.ts`（输入文法）、`dsh-jump/src/client/hints.ts`（候选裁剪）、`dsh-jump/src/client/bindings.ts`（chord 归一与三类拒绝理由，读写两侧共用）、`dsh-slash-commands/src/client/resume.ts`（行集过滤：空白/归档/子代理/cwd 四类排除）；宿主侧统一在每个 `src/host/routes.ts` 里校验 `sessionId`、范围与 `safeRelativePath`（越界路径在解析工作区之前就被拒绝），git 子命令走 argv 白名单。
**认证：** 插件自身不做账号体系，只有两处凭据面：`dsh-pr-review` 从配置取 Gitee token 并逐请求带上，返回体只给凭据可用性与评审数据，上游错误信息被丢弃以免带出 URL 里的 token（`src/host/gitee.ts`）；`dsh-wakeup` 的 `POST /wakeup/api` 可选 Bearer token（`config.token`，缺省放行并在日志里标明）。`dsh-slash-commands` 的 `commands.invoke` 权限声明在 `dsh-plugin.json`，由宿主在命令通道侧执行，插件自身不做鉴权。