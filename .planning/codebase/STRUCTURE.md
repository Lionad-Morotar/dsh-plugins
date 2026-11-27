# 代码库结构（Codebase Structure）

更新: 2026-11-27

## 目录布局

```text
dsh-plugins/
├── Agents.md            # 项目上下文（Claude.md 是指向它的符号链接）
├── CONTEXT.md           # 领域术语表与 ADR 布局
├── PRODUCT.md           # 产品定位与持久产品事实
├── README.md            # 安装、开发命令、上游升级流程
├── CHANGELOG.md         # dsh-jump 独立仓的版本变更记录
├── LICENSE
├── package.json         # 根：private、ESM、pnpm@10.15.0；build/test/typecheck 走 pnpm -r，另有市场与 lib 校验脚本
├── pnpm-workspace.yaml  # packages/* + onlyBuiltDependencies（esbuild）
├── tsconfig.base.json   # strict 全开、noEmit、ES2022
├── pnpm-lock.yaml
├── .gitignore           # 反排除 packages/*/lib/（构建产物提交入库）
├── .gitmodules          # refs/ 四个只读 submodule + packages/dsh-jump、packages/dsh-notify-me
├── .agents/skills/      # 项目技能 post-dsh-plugin（.claude/skills 是指向它的符号链接）
├── .planning/           # codebase 文档与 LikeC4 模型
├── docs/                # 已入库的过程材料（epic-reports / evidence / qa / polaris）
├── scripts/             # 市场投稿三件套（构建期，不进运行态）
├── market/              # 脚本产物，刻意提交（当前只有 dsh-jump 一条）
├── refs/                # 四个只读 submodule（ignore = all）
└── packages/            # 38 棵包树 + 2 个 submodule 挂载点（git 跟踪口径 40 目录 / 38 清单）
    ├── dsh-workbench-core/            # 工作台：workbench 服务、视图 seam、面板台账、键位矩阵
    ├── dsh-fs-explorer/               # 文件视图：懒加载树、面板栈、渲染器注册表、批注
    ├── dsh-fs-markdown/               # 文件视图的 Markdown / 文本编辑器渲染贡献
    ├── dsh-git-explorer/              # Git 视图：变更、泳道图、提交详情与动作
    ├── dsh-term-dock/                 # 终端 dock：宿主 scope 路由 + xterm 懒分块
    ├── dsh-arch/                      # 架构视图：LikeC4 模型与 /arch/api
    ├── dsh-testboard/                 # 测试看板：/testboard/api + vitest 子进程
    ├── dsh-review-map/                # 评审视图：/review-map/api 三条只读路由
    ├── dsh-pr-explorer/               # PR 对比视图：/pr-explorer/api 三条只读路由
    ├── dsh-pr-review/                 # PR 评审视图：Gitee + /pr-review/api 七条路由
    ├── dsh-pg-console/                # PostgreSQL 控制台：六页、注册表、写路径、钉住会话、六个懒分块
    ├── dsh-better/                    # 原生能力增强：模型选择、附件、Tab、技能面板、浮窗
    ├── dsh-better-keybindings/        # 键盘修正：Home/End、半屏翻页、导航快捷键
    ├── dsh-chat-search/               # 对话内搜索：/chat-search/api + 两层高亮
    ├── dsh-command-panel/             # 命令面板四模式与路径 / 提交匹配
    ├── dsh-fav-explorer/              # VSCode Fav 收藏导航
    ├── dsh-session-activity/          # sessionActivity 投影 + 侧栏活跃度着色
    ├── dsh-session-timing/            # sessionTiming 投影 + 统计读数
    ├── dsh-session-interruption/      # sessionInterruption 投影 + 中断标记
    ├── dsh-turn-clock/                # turnClock 投影 + 对话计时改写
    ├── dsh-repo-tasks/                # 仓库任务面板 + /repo-tasks/api 五条路由
    ├── dsh-repo-harness/              # 纯宿主治理 harness（merge-steer）
    ├── dsh-wakeup/                    # 纯宿主外部唤醒：/wakeup/api + watch 目录
    ├── dsh-archive-landing/           # 归档当前会话后的主视图落点
    ├── dsh-blank-new-chat/            # 新会话直接进 active 布局
    ├── dsh-workspace-open-local/      # 工作区菜单「在本地打开」
    ├── dsh-more-config/               # MCP 超时配置
    ├── dsh-slash-commands/            # 三端 slash 命令（宿主 + 客户端双半边）
    ├── dsh-preview-more/              # 右侧栏 3D / CAD / HDR 预览
    ├── dsh-client-ui-skin-ascii-rest/ # 皮肤：宿主空半边 + 客户端（含 34 个场景分块）
    ├── ascii-rest-scenes/             # 场景目录 / cover / 调色板 / 设置归一化（源码包）
    ├── dsh-resize/                    # resize 手势源码包
    ├── dsh-preview-viewers/           # 预览渲染器与格式目录源码包
    ├── dsh-fs-address/                # 文件地址策略源码包
    ├── dsh-text-highlight/            # 只读高亮源码包
    ├── dsh-text-languages/            # 语言目录源码包
    ├── dsh-jump/                      # submodule：web 键盘跳跃导航（独立仓）
    └── dsh-notify-me/                 # submodule 挂载点（独立仓）
```

## 目录用途

**`packages/ascii-rest-scenes/src/`：** 场景目录、cover 几何、调色板数学、设置归一化。每文件一个关注点，`index.ts` 是唯一出口（barrel）。
**`packages/dsh-client-ui-skin-ascii-rest/src/client/`：** 16 个 ts，客户端行为。`app.ts`（662 行）是行为汇点，`page.ts`（553 行）是唯一的 React 设置页，`styles.ts`（501 行）内联全部 CSS，`splash.ts` 与 `new-chat-splash.ts` 是两处开屏，`regions.ts` 管分区透出。
**`packages/dsh-jump/src/client/`：** 14 个 ts，按「判据 / 状态 / 视图 / 接线」四层分：

- 判据（纯数据，无 DOM）：`bindings.ts`（246 行，chord 模型与全部校验）、`config.ts`（104 行，候选选择器三族、`ACTIVATABLE_ROLES`、`TEXT_ENTRY_ROLES`、`HOME_ROW_KEYS`）、`target.ts`（78 行，click 还是 focus）、`copy.ts`（62 行）
- 状态：`keys.ts`（103 行，一轮内的三态与前缀）、`hints.ts`（123 行，视口快照与等长 label）、`store.ts`（132 行，跨轮的 localStorage 文档）、`settings-controller.ts`（106 行，录制模式）
- 视图：`overlay.ts`（74 行）画徽章，`settings-page.ts`（284 行）是唯一含内联 CSS 与样式标签注入的 React 视图（`react.ts` 50 行提供 React 切片与录制监听器）、`recorder.ts`（61 行）把 keydown 读成候选 chord
- 接线：`app.ts`（260 行，唯一接窗口事件与派发真实点击的模块，另含对称 teardown）、`runtime.ts`（140 行，唯一组装点）、`entry.ts`（78 行，只做交接：require、平台、React，不决定组合）

新增模块先问它属于哪一层：能写成纯函数就别进 `app.ts`/`settings-page.ts`。

**`packages/dsh-better-keybindings/src/client/`：** 9 个 ts（2456 行）：`app.ts` 是唯一的窗口事件接线与 DOM 副作用汇点（光标补齐、半屏翻页、排除会话滚动容器的写入），`keys.ts`/`caret.ts`/`reveal.ts` 全为纯逻辑（映射、光标原语、盒模型与翻页落点算术），`navigation-runtime.ts` / `navigation.ts` / `shortcuts.ts` 负责半屏翻页巡航、指针优先路由与 `Command+]` 快捷键，`entry.ts` 只组装插件对象。
**`packages/dsh-slash-commands/src/`：** 18 个 ts（2452 行），按命令与运行半边分文件。宿主侧 11 个：`arguments.ts`/`history.ts`/`clipboard.ts`/`command.ts` 归 `/copy`，`rename.ts`/`rename-command.ts` 归 `/rename`，`archive.ts`/`archive-command.ts` 归 `/archive` 与 `/unarchive`，`placeholder.ts`/`placeholder-command.ts` 归 `/placeholder`，`index.ts` 是宿主装配点（声明 `inject = ["commands", "sessionTitle"]`、按终端能力分派哪条命令注册）。客户端侧 7 个，全在 `src/client/`：`entry.ts` 是客户端装配点（声明 `inject = ["commandUi", "sessions", "workspaces", "uiWorkspace"]`，用 `ctx.effect` 注册有界剪贴板、`/resume` 与顿号折叠），`resume.ts` 是 `/resume` 的全部纯判定（行集、范围、切换派发，DOM-free），`resume-command.ts` 只做接线，`clipboard-shim.ts` 是有界剪贴板写入，`comma-fold.ts` / `comma-listener.ts` 把行首顿号折成斜杠，`unarchive-contribution.ts` 提供恢复入口。行数：宿主侧 `index.ts` 209、`command.ts` 203、`clipboard.ts` 165、`rename-command.ts` 153、`history.ts` 115、`arguments.ts` 56、`rename.ts` 35；客户端侧 `resume.ts` 225、`clipboard-shim.ts` 203、`resume-command.ts` 182、`entry.ts` 112。

**`packages/dsh-preview-viewers/src/`：** 共享预览渲染器的源码包，无 `lib`、无 Loader row、不进市场索引，`exports` 直指 `src/`。`formats.ts` 是格式目录的唯一事实源（家族、后缀、标题键、chunk 名与认领面），`address.ts` 解析 `dsh-resource://file/session/<id>/<path>`，四个引擎按家族分开（`scene3d.ts` 触 canvas，`cad.ts` 把字节转成 blob URL 交给 dxf-viewer，`raster.ts` 纯解码、无 DOM，`pdf.ts` 放页码与 fit-width 算术、引擎在 chunk 里），图片家族无引擎、浏览器自解码，`contracts.ts` 收窄两种挂载形态的 props，`chunks/*.tsx` 每个同时导出原生 `Body` 与侧栏 `Viewer`。目录同时声明认领面：图片与 PDF 只由工作台认领，侧栏让回宿主内置预览（宿主那两套有缩放视口与可选文本层），`familiesFor(surface)` 是按面取家族的入口。两个消费者（`dsh-preview-more`、`dsh-fs-explorer`）在构建期用 esbuild 把源码打进各自的分块，运行期互不 import。

**`packages/dsh-workbench-core/src/client/`：** 23 个 ts，工作台的三个 seam 与两处宿主接缝。`service.ts` 是服务形状与工厂，`views.ts` / `view-focus.ts` / `view-switcher.ts` 管视图切换与 focus 队列，`panels.ts` / `dock-visibility.ts` 管面板台账与 dock 显隐，`keymap.ts` / `view-digits.ts` / `shortcut-router.ts` / `commands.ts` 管键位矩阵与视图数字键，`adapters.ts` / `session.ts` / `page-close.ts` 是与宿主打交道的地方，`section.tsx` 是设置页分区。功能包只 `inject: ["workbench"]`，不 import 这里任何模块。

**`packages/dsh-fs-explorer/src/client/`：** 65 个文件，文件视图的全部行为。`entry.ts` 装配与地址桥，`tree.tsx` / `panels.ts` 树与面板栈，`renderer-registry.ts` 按后缀 / 家族 / 无后缀文件名选面，`preview.ts` / `preview-pane.tsx` / `preview-crumbs.tsx` 预览面，`find.ts` / `find-surface.ts` / `preview-find.tsx` 搜索通道，`context-menu.ts` / `context-menu-view.tsx` 右键菜单，`annotate-model.ts` / `chunks/annotate.tsx` 图片批注；宿主侧的整篇文档与外部路径在 `../index.ts` 加 `../host/`。

**`packages/dsh-git-explorer/src/client/`：** 33 个文件，两栏视图与提交动作。`changes-pane.tsx` / `history-pane.tsx` / `history-columns.ts` 出两栏与分栏表头，`commit-menu.ts` / `commit-action.ts` / `branch-action.tsx` 出十项动作与逐项重验，`filter.ts` / `branch-search.ts` / `history-query.ts` 出搜索与 ref 范围；宿主侧 `../host/actions/` 按动作分文件。

**`packages/dsh-term-dock/src/client/`：** 27 个文件，dock 的控制器、面板、分割与懒挂载。`dock-controller.ts` / `dock-state.ts` / `column.ts` / `binding.ts` 是核心，`chunk/terminal.tsx` 装 xterm，`host.ts` 读宿主 scope 路由。

**视图包（`dsh-arch` / `dsh-testboard` / `dsh-review-map` / `dsh-pr-explorer` / `dsh-pr-review`）：** 四段式同名骨架：`src/shared.ts` 声明视图身份、线格式与 focus 拼写，`src/client/view.tsx` 出界面，`src/client/model.ts`（或 `model.ts` + `details.tsx`）出纯判定，`src/host/routes.ts` 出数据面；`entry.ts` 只注册视图与快捷键，`runtime.ts` / `view-memory.ts` 持 per-session 状态。

**`packages/dsh-pg-console/src/`：** 宿主半按组拆 `host/routes.ts`（`handleRequest` 纯函数分派 31 个端点）、`registry` / `introspect` / `execute` / `session-service` / `history` / `write` / `perf` 七组，`pg.ts` / `pool.ts` / `serialize.ts` / `guard.ts` / `guc.ts` / `storage.ts` 是驱动、池、序列化、只读守卫、GUC 与存储域；客户端 `client/view.tsx` 出六页框架与五个懒分块的加载/失败/重试，`overview/` 是注册表与两份表单，`schema/` 是九类树、DDL 预览与 webcola 关系图（vendor 在 `schema/vendor/webcola/`，来源见 `VENDOR.md`），`data/` 是网格、暂存编辑、六类查看器与抽屉，`repl/` 与 `editor/` 共用 `results.tsx` + `inspector/`（结果卡只有一份），`session/` 是八 GUC 会话条，`history/` 是两页共用的历史面板，`perf/` 是统计宽表与计划 treemap，`styles/` 是唯一 SCSS 源（构建期编译成压缩 CSS 后内联进启动包）。

**`packages/dsh-better/src/`：** 宿主半（`index.ts`、`host/*-route.ts`、`compaction.ts`、`skill-usage.ts`、`skill-profile.ts`、`assist-spec.ts`）注册投影、三条只读路由与 `set_reasoning_effort` 工具；客户端 66 个文件按功能分（模型选择、附件与剪贴板、Tab 管理、技能别名与增强、右侧栏浮窗、链接悬浮、会话标题与图片引用）。

**投影包（`dsh-session-timing` / `dsh-session-activity` / `dsh-session-interruption` / `dsh-turn-clock`）：** 每个都是「`src/index.ts` 注册 → `src/projection.ts` 折叠 → `src/schema.ts` 定线格式 → `src/client/` 只负责读与画」；`session-timing` 另有 `format.ts` / `rows.ts` / `stats-pill.tsx`，`turn-clock` 另有 `net.ts` / `watch.tsx`（改写宿主渲染的时长片段）。

**`packages/dsh-repo-tasks/src/`：** 35 个文件，宿主侧 `host/` 里 `scripts` / `roster` / `start` / `stop` / `output` 五条路由加 `spawn.ts` / `registry.ts` / `reaper.ts` / `log-reader.ts`，客户端 `RepoTasksAction.tsx` 是顶栏 action，`tree.ts` / `search.ts` / `pinned.ts` / `trigger-label.ts` 是纯判定。

**其余内部源码包：** `dsh-resize/src/`（6 个文件：`elastic.ts` / `session.ts` / `keys.ts` 纯逻辑，`attach.ts` / `style.ts` / `index.ts` 接入层）、`dsh-fs-address/src/`（5 个文件：kind / follow / actions / copy / index，全是纯函数）、`dsh-text-highlight/src/`（20 个文件：contract / palette / style / lines / mount / router 加 `chunks/` 的 14 个语言块）、`dsh-text-languages/src/`（5 个文件：`catalog.ts` 是语言目录唯一事实源，`build/lang-chunks.mjs` 生成分块清单）。

## 关键文件位置

**入口点：**
- `packages/ascii-rest-scenes/src/index.ts`：纯逻辑层 barrel（`exports: "." → ./src/index.ts`，消费方直接吃源码）
- `packages/dsh-client-ui-skin-ascii-rest/src/index.ts`：宿主半边 → `lib/index.js`（main）
- `packages/dsh-client-ui-skin-ascii-rest/src/client/entry.ts`：客户端半边 → `lib/client.js`（`exports["./client"]`）
- `packages/dsh-client-ui-skin-ascii-rest/src/client/gui-chunk.ts`：调参面板 → `lib/client.gui.js`
- `packages/dsh-jump/src/index.ts`：web 宿主半边 → `lib/index.js`（空 apply，7 行）
- `packages/dsh-jump/src/client/entry.ts`：web 客户端半边 → `lib/client.js`（工厂返回值 `{name, inject, apply}`；`boot(require)` 是第二条顶层导出，工厂内被调用）
- `packages/dsh-jump/src/client/runtime.ts`：插件组装点，`entry.ts` 与 `test/runtime.test.ts` 都从这里进
- `packages/dsh-jump/src/client/settings-page.ts`：设置导航里的一个分区（slot `settings.section` / id `jump` / order 25），由 `runtime.ts` 注册
- `packages/dsh-better-keybindings/src/index.ts`：web 宿主半边 → `lib/index.js`（空 apply）
- `packages/dsh-better-keybindings/src/client/entry.ts`：web 客户端半边 → `lib/client.js`
- `packages/dsh-slash-commands/src/index.ts`：宿主半边 → `lib/index.js`（apply 本体，三端共用）
- `packages/dsh-slash-commands/src/client/entry.ts`：web 与 desktop 客户端半边 → `lib/client.js`（`exports["./client"]`）
- `packages/dsh-workbench-core/src/client/entry.ts`：工作台服务安装 → `lib/client.js`（同时注册设置页分区与顶栏 view-actions 行）
- `packages/dsh-fs-explorer/src/client/entry.ts`：文件视图 `conversation.view`（id `fs-explorer` / order 100）→ `lib/client.js`；宿主半在 `src/index.ts`（Typert 远程服务）
- `packages/dsh-fs-markdown/src/client/entry.ts`：两条渲染器贡献（`markdown` / `text-editor`）→ `lib/client.js` + `client.editor*.js`
- `packages/dsh-git-explorer/src/client/entry.ts`：Git 视图（order 110）→ `lib/client.js`；宿主半 `src/index.ts`
- `packages/dsh-term-dock/src/client/entry.ts`：终端 dock → `lib/client.js` + `client.terminal.js`；宿主路由 `src/host/routes.ts`
- `packages/{dsh-arch,dsh-testboard,dsh-review-map,dsh-pr-explorer,dsh-pr-review}/src/index.ts`：五个视图包的宿主入口（`/arch/api`、`/testboard/api`、`/review-map/api`、`/pr-explorer/api`、`/pr-review/api`）→ 各自 `lib/index.js`
- `packages/{dsh-arch,dsh-testboard,dsh-review-map,dsh-pr-explorer,dsh-pr-review}/src/client/entry.ts`：视图注册 → 各自 `lib/client.js`（order 120 / 130 / 140 / 115 / 116）
- `packages/dsh-better/src/index.ts` 与 `src/client/entry.ts`：投影、三条 `/better/api` 路由、`set_reasoning_effort` 工具与全部客户端增强
- `packages/dsh-session-timing/src/index.ts`、`dsh-session-activity/src/index.ts`、`dsh-session-interruption/src/index.ts`、`dsh-turn-clock/src/index.ts`：四个 `sessionProjections` 注册入口
- `packages/dsh-repo-tasks/src/index.ts` 与 `dsh-wakeup/src/index.ts`：两条宿主侧数据面（`/repo-tasks/api`、`/wakeup/api`）

**发行与分发：** 32 个 Loader 包都带 `main`，其中 28 个还带 `dsh.client.platform: "web"`；可投稿面当前只有独立仓的 `dsh-jump`（`author`/`homepage`/`repository`/`icon`/`engines.dsh` 与 `assets/icon-180.png`），本仓 38 份包清单全部 `private: true`；产物 `market/index.json` 与 `market/awesome/*.yml` 由根 `scripts/` 派生，不手写（详见「特殊目录」）
**配置：** 根 `tsconfig.base.json`；38 份 `tsconfig.json`（每个清单一份；皮肤包 `paths` 把 `ascii-rest-scenes` 映到源码；`dsh-jump` 的 `types` 为空数组，`dsh-slash-commands` 的为 `["node"]`）；36 份 `vitest.config.ts`（`dsh-pg-console` 两份；`ascii-rest-scenes`、`dsh-bash-guard`、`dsh-wakeup` 没有）；32 份 `cordis.patch.yml`（每个 Loader 包一份）；另有 `skin.json`（皮肤）、`dsh-plugin.json`（只有 `dsh-slash-commands`）与 14 个包的 `locale/{zh,en}.json`
**核心逻辑：** `catalog.ts`、`options.ts`（校验）；`app.ts`、`surface.ts`、`mount.ts`（渲染）；`keys.ts`、`hints.ts`、`bindings.ts`、`target.ts`（跳跃纯逻辑）；`runtime.ts`、`settings-controller.ts`、`settings-page.ts`、`react.ts`（跳跃的组装与设置面）；`arguments.ts`、`history.ts`、`clipboard.ts`、`archive.ts`、`placeholder.ts`（命令纯逻辑与效果注入）；`resume.ts`、`resume-command.ts`、`clipboard-shim.ts`、`comma-fold.ts`（客户端半边）；`workbench-core` 的 `service.ts` / `views.ts` / `view-focus.ts`（视图体系）；各视图包的 `src/host/*.ts`（数据面）与 `src/client/model.ts`（纯判定）；各投影包的 `projection.ts` / `schema.ts`
**测试：** `packages/*/test/*.test.ts`，多数与 src/ 分离（非共置；`dsh-fs-explorer` 最多，`dsh-repo-tasks` 等少数包把测试放在 `src/` 旁）；HEAD 实测 669 个 `*.test.ts(x)` 文件，用例数未在本轮重跑（pg-console 单包 732 例）

## 命名约定

**文件：** 全小写 kebab-case（`gui-chunk.ts`、`catalog.generated.ts`）；测试 `*.test.ts`；生成产物 `*.generated.ts`；分块 `client.<id>.js`；清单 `dsh-plugin.json`、`skin.json`；Loader patch 一律 `cordis.patch.yml`
**目录：** 按运行半边划分：`src/` 是宿主入口，`src/client/` 是浏览器入口，两者并列（27 个包有 `src/client/`）；视图包与带数据面的包把宿主侧再分进 `src/host/`（路由、git / vitest / 文件系统调用），纯判定留在 `src/` 根或 `src/client/model.ts`。包内构建脚本固定 `scripts/`，测试多数在 `test/`；仓根另有 `scripts/`（市场投稿，与包内 `scripts/` 不是一回事）、`market/`（产物）、`docs/`（过程材料）与 `refs/`（只读 submodule）
**市场产物：** `market/index.json` 单文件；条目文件名是 `<owner>__<repo>--<包路径用短横连接>.yml`（如 `Lionad-Morotar__dsh-plugins--packages-dsh-jump.yml`），由脚本生成，不手改。图标固定 `assets/icon.svg`（矢量，进索引）与 `assets/icon-180.png`（社区目录要的光栅图），`dsh-jump` 另有 `assets/icon.png`
**Loader row：** `cordis.patch.yml` 的 `id` 用短名（多数是去掉 `dsh-` 前缀的包名：`fs-explorer`、`review-map`、`term-dock`、`better`；皮肤是 `ui-skin-ascii-rest`），`name` 用包名（`dsh-fs-explorer`、`@lionad/dsh-client-ui-skin-ascii-rest`）。32 条 row 与 32 个有 `lib/` 的包一一对应

## 新代码往哪加

**新纯逻辑能力：** `packages/ascii-rest-scenes/src/<topic>.ts` + `test/<topic>.test.ts`，并从 `src/index.ts` barrel 导出——皮肤侧只经 `ascii-rest-scenes` 包名导入
**新皮肤客户端行为：** `packages/dsh-client-ui-skin-ascii-rest/src/client/` 下新模块，由该包 `app.ts` 汇聚；不要绕过 app.ts 直接在子模块做宿主副作用
**新键盘修正行为：** `packages/dsh-better-keybindings/src/client/`——键位规则进 `keys.ts`（Home/End 与 PageUp/PageDown 各一个映射函数），光标落点进 `caret.ts`，滚动补齐与翻页落点进 `reveal.ts`，窗口监听与 DOM 读写只留在 `app.ts`；测试按模块对应（`keys` / `caret` / `reveal` / `app` / `navigation` / `shortcuts` / `bundle` 各一份）
**新 slash 命令：** 先定半边。宿主侧命令（如 `/copy`、`/rename`、`/archive`、`/placeholder`）进 `packages/dsh-slash-commands/src/`：文法单独一个文件（纯函数、可脱离宿主测），命令组装一个文件（结构化切片，不 import 宿主类型），两者一并在 `index.ts` 里决定「哪一端注册」，端别归属写在这个文件里，因为它需要知道运行期有哪些服务；客户端侧命令（如 `/resume`）进 `packages/dsh-slash-commands/src/client/`：判定单独一个文件（DOM-free、协作者走结构化类型），接线一个文件，在 `entry.ts` 里用 `ctx.effect` 注册，所需服务全部写进该文件的 `inject`
**新跳跃行为：** `packages/dsh-jump/src/client/`，先定层：

- 新的「什么算可跳」判据 → `config.ts` 的选择器或 `target.ts` 的 `activationOf`（测试随 `target.test.ts`）
- 新的「跳到它算什么动作」→ `app.ts` 的命中分支，只在那里出现 DOM 副作用
- 新的可配置项 → 默认值与校验进 `bindings.ts` 同级模块（纯数据），持久化进 `store.ts`，编辑状态进 `settings-controller.ts`，UI 进 `settings-page.ts`；四段各写各的测试，别把规则塞进 React 组件
- 新的 chord 规则（保留键、修饰键约束）只改 `bindings.ts` 的 `bindingIssue`/`normalizeBinding`——录制器与运行时共用同一判据，改一处两侧同时生效；文案同步 `copy.ts` 的 `issues`
- 新开一项设置行：slot 与 order 在 `runtime.ts`（当前 `settings.general.item` / 18，17 已被 ui-chat 占用），注册必须走 `ctx.inject(["slots"], …)`
- 只改文案 → `copy.ts` 两份字典成对改（不要碰 `locale/*.json`，那里只有市场用的 2 个 meta 键）
**新场景：** 不加代码——升级上游 commit 后重跑 `build:catalog` + `pnpm build`，目录与分块自动跟上
**新预览格式 / 新渲染家族：** 只改 `packages/dsh-preview-viewers/src/formats.ts` 的家族、后缀、标题键与认领面（`claims`），再在两个消费者的构建里补齐：`dsh-preview-more` 的 `CHUNKS` 与 `dsh-fs-explorer` 的 `FAMILY_CHUNKS` 都按这份目录断言，漏一处是构建失败而不是运行期 404；chunk 的 gzip 上限留在各自包的 `SIZE_BUDGETS`。注册面按 `familiesFor(surface)` 取，所以新家族不会因为目录变大而自动被某个消费面接管
**新设置项：** `ascii-rest-scenes/src/options.ts`（默认值 + normalize 函数）→ `client/store.ts` 消费 → `client/page.ts`/`gui.ts` 出 UI，测试随 `options.test.ts`
**新 locale 文案：** `locale/zh.json` + `locale/en.json` 成对增删。皮肤是界面文案（HEAD 实测各 51 个叶子键）；视图与其他包的 `locale/` 只放界面文案，市场用的 `meta.title`/`meta.description` 另有约定，纯逻辑字典在源码内（`dsh-jump/src/client/copy.ts`、各包 `copy.ts`）
**新增市场投稿包：** 只有可被装到别人机器上的包才投稿。本仓当前 38 个包全部 `private: true`，索引里只有独立仓的 `dsh-jump`，清单检查器会断言其余包保持 private；真要投稿时先把它移出 private 白名单再走下面四步：
- 补齐 `package.json` 的 `author`/`homepage`/`repository`/`bugs`/`keywords`/`icon`/`engines.dsh`/`files` 与 `exports["./icon"]`、`exports["./locale/*.json"]`；去掉 `private: true`
- 放 `assets/icon.svg` 与 `assets/icon-180.png`（社区目录要 180px 光栅图）、`locale/{zh,en}.json` 各两个 meta 键
- 把包名加进 `scripts/check-market-manifest.mjs` 的 `PUBLISHABLE`、`scripts/build-market-index.mjs` 与 `scripts/build-awesome-entry.mjs` 的分类表
- 跑 `pnpm check:market` → `pnpm build:market` → `pnpm build:awesome`，提交 `market/` 下产物；不要手写 `index.json`

**新增 web 插件包：** `packages/<新包>/`，照 `dsh-jump` 的骨架：
- `package.json` 带 `main: lib/index.js`、`exports["./client"]`、`dsh.client.platform: "web"`、`dsh.client.inject`（依赖的包名）与 `dsh.bundle.patch`
- `src/index.ts` 空 apply（Loader 要 main 可解析；有数据面时在这里接路由 / 远程服务 / 投影），`src/client/entry.ts` 返回 `{name: 包名, inject, apply}`，模块级 `inject` 写服务名
- `scripts/build.mjs` 产两件：ESM 宿主 + CJS client 套 `wrap(包名, code)`；纯逻辑（键位 / model / rules）单独成文件以便 node 环境直测；重依赖做成懒分块
- `cordis.patch.yml` 插一条 Loader row；`test/` 至少覆盖 bundle 形状（读 `lib/client.js` 断言 wrapper 与 id）
**新会话视图：** `packages/<新包>/`，照 `dsh-review-map` 的四段骨架：`src/shared.ts` 定 `VIEW_SLOT = "conversation.view"`、`VIEW_ID`、`VIEW_ORDER`（位次见「架构约束」已分配表）与 focus 拼写；`src/client/entry.ts` 声明 `inject = ["slots", "locale", "workbench"]` 并用 `ctx.slots.register` 挂标签；界面与纯判定分文件（`view.tsx` / `model.ts`），per-session 状态留在闭包或 `view-memory.ts`
**新宿主数据面：** 需要 HTTP 语义就在 `src/host/routes.ts` 用 `webServer.register` 挂一条前缀，依赖全部走 `HostRouteDeps` 注入；需要按会话解析工作区的结构化快照就在 `src/index.ts` 写 `TypertRemoteService` 子类 + `@Remote` 方法；需要跨轮累计就读事件流注册 `sessionProjections`
**新会话投影：** 四件套 `src/schema.ts`（线格式）→ `src/projection.ts`（`fold`）→ `src/index.ts`（注册）→ `src/client/`（读与画）；投影键名要在读侧常量里同步（`PROJECTION_KEY`）
**新内部源码包：** `packages/<新包>/`，无 `build`、无 `lib`、无 `cordis.patch.yml`，`exports` 逐文件指向 `src/`；消费方在自己的 `scripts/build.mjs` 里把它打进 chunk，改源码要重建全部消费包的 `lib/`
**新增 tui 命令插件：** `packages/<新包>/`，照 `dsh-slash-commands` 的骨架：
- `src/index.ts` 是全部行为（`apply(ctx)`），依赖的服务写进 `inject`，后挂服务用 `ctx.get(name, false)` 软探测并延后一宏任务注册
- 命令定义放 `src/command.ts`、文法与选取各自成纯函数文件（`arguments.ts`、`history.ts` 的先例），所有进程副作用注入
- `dsh-plugin.json` 声明 id / contributes.commands / permissions（`commands.invoke` 的 scope 必须等于贡献命令 id）、`requires.contracts`；`manifest.test.ts` 校验清单与实现一致。这份清单只覆盖宿主侧命令，纯客户端贡献不写进 `contributes`
- 命令需要浏览器侧能力时另加 `src/client/`：`entry.ts` 声明 `inject` 并在 `ctx.effect` 里注册，判定与接线分文件（`resume.ts` / `resume-command.ts` 的先例）
- `scripts/build.mjs` 出 `lib/index.js`（宿主 ESM，不压缩），有客户端半边时再加 `lib/client.js`（CJS 压缩后套 ModuleLoader 工厂）；`cordis.patch.yml` 插 row

## 特殊目录

**`packages/dsh-client-ui-skin-ascii-rest/lib/`：**
- 用途：DSH profile 安装态直接加载的运行产物（实测 37 个文件：index.js、client.js、client.gui.js + 34 个场景分块）
- 生成：是（`scripts/build.mjs` 先删后建全量重建）
- 提交：是（`.gitignore` 反排除 `!packages/*/lib/`）；改 src 必须重新 build 再提交

**`packages/dsh-jump/lib/`：** 实测 2 个文件（`index.js` 78 B 的 ESM 宿主、`client.js` 19361 B 的 ModuleLoader 工厂）；生成是、提交是，同一条反排除规则。九个新模块（bindings / recorder / runtime / settings-controller / settings-page / react / store / target / copy）与设置页 CSS 都打进同一个 `client.js`，不额外分块。
**`packages/dsh-better-keybindings/lib/`：** 实测 2 个文件（`index.js` 92 B 的 ESM 宿主、`client.js` 23768 B 的 ModuleLoader 工厂）；生成是、提交是，同一条反排除规则。九个 client 模块（app / caret / entry / keys / navigation-runtime / navigation / reveal / shortcuts 加宿主 index）都打进同一个 `client.js`，不额外分块。
**`packages/dsh-slash-commands/lib/`：** 实测 2 个文件（`index.js` 24687 B，宿主 ESM、不压缩；`client.js` 7047 B，客户端 CJS 压缩后套 `window.__ModuleLoader__.load` 工厂）；生成是、提交是。
**`packages/dsh-pg-console/lib/`：** 实测 7 个文件：`index.js`（宿主 ESM，246,352 B）+ `client.js`（启动包 139,936 B）+ 五块懒分块 `client.repl.js` 89,386 B、`client.editor.js` 457,425 B、`client.perf.js` 16,632 B、`client.data.js` 40,571 B、`client.schema.js` 70,151 B；生成是、提交是，六个客户端产物都是 ModuleLoader 工厂，SCSS 编译后内联进启动包。每个产物的上限在 `scripts/build.mjs`，超限即构建失败。

**`packages/dsh-preview-viewers/`：** 和 `ascii-rest-scenes` 一样没有 `lib/`，`exports` 直指 `src/`，产物由消费者生成。两个渲染器消费者（`dsh-preview-more`、`dsh-fs-explorer`）在构建期把源码打进各自分块，`dsh-command-panel` 只取 `address.ts` 的 `sessionFileAddress`（与解析器互为逆运算）；改它的源码后要重建这三个包的 `lib/`，否则安装态跑的是旧代码。

**内部源码包（无 `lib/`、无 Loader row、不进索引）：** `dsh-resize`（六个消费包：PR 评审、测试看板、Git 面板、文件面板、终端 dock、Markdown 编辑器）、`dsh-fs-address`（两个：文件面板、右侧栏预览）、`dsh-text-highlight`（三个：文件面板、PR 评审、评审视图）、`dsh-text-languages`（五个：文件面板、Markdown 编辑器、PR 评审、评审视图、文本高亮）。改任何一个都要重建它全部消费包的 `lib/`。

**其余 `lib/`：** 18 个包各 2 个文件（`index.js` + `client.js`）；`dsh-repo-harness`、`dsh-wakeup`、`dsh-time-reminder`、`dsh-bash-guard` 是纯宿主包，各 1 个 `index.js`。多分块家族（皮肤 37、`dsh-fs-explorer` 24、`dsh-pr-review` 19、`dsh-review-map` 17、`dsh-fs-markdown` 7、`dsh-preview-more` 7、`dsh-pg-console` 7、`dsh-arch` / `dsh-term-dock` / `dsh-testboard` 各 3）合计构成 32 个包的 167 个产物文件（约 37.0 MiB）。

**`market/`：**
- 用途：可直接托管的投稿产物。`index.json`（format 1，1 个 plugin 条目 `dsh-jump`，icon 内联 base64，npm source 钉精确版本 0.3.0 与真实 `publishTimestamp`）与 `awesome/Lionad-Morotar__dsh-jump.yml`（1 条社区目录条目，要求 180px 光栅 icon）
- 生成：是（`scripts/build-market-index.mjs`、`scripts/build-awesome-entry.mjs`，两者都从包自身元数据派生）；提交：是
- 新鲜度：索引钉的是发布版本而不是 HEAD，所以它天然不跟随本仓提交；`pnpm check:market-index` 逐字节比对落盘与新构建，发版或投稿前要重跑 `build:market` / `build:awesome`

**`scripts/`（根）：**
- 用途：市场投稿三件套，构建期工具链，不进任何 `lib/` 也不被运行态引入
- `check-market-manifest.mjs`（655 行）：逐包断言宿主真正读取的字段（`engines.dsh` 兼容门、经 `exports` 解析 icon、`dsh.bundle.patch` 可挂载、`npm pack` 产物不含 src/test、禁 install 生命周期脚本、`locale/en.json` 存在、运行时版本区间自检）
- `build-market-index.mjs`（225 行）：派生 format-1 索引，`--source git|npm`、`--check`；写盘前用宿主自己的校验器再解析一遍
- `build-awesome-entry.mjs`（115 行）：派生社区目录 YAML，有外部 checkout（`AWESOME_DSH_PLUGIN_ROOT`）时交给它的校验器
- 生成/提交：产物在 `market/`，脚本本身手写

**`refs/`：**
- 用途：只读参考仓库，当前四个 submodule：`refs/deepseek-harness-for-vs-code`（VS Code 扩展 fork）、`refs/vscode-wakatime`（WakaTime 官方扩展）、`refs/deepseek-harness`（上游主仓，浅克隆 + sparse）、`refs/dsh-workspace-tints`（第三方侧栏配色插件）
- `ignore = all`：不参与构建与测试、不进依赖图；只用于查阅上游实现细节
- 生成否、提交是（只提交 gitlink 与 `.gitmodules`），克隆后需 `git submodule update --init` 才有内容

**`packages/ascii-rest-scenes/src/catalog.generated.ts`：**
- 用途：34 个场景 meta 快照（含上游 commit 溯源）；生成：是；提交：是；支持 `--check` 校验过期

**`packages/dsh-client-ui-skin-ascii-rest/vendor/`：** 第三方静态资产（`lil-gui.css`），随分块内联。

**`packages/dsh-slash-commands/dsh-plugin.json`：** Community Draft manifestVersion 0.15 的准入清单（id `lionad.dsh-slash-commands`、host facet `v1alpha1`、contributes `/copy`、`/rename`、`/archive`、`/placeholder` 四条命令、permissions 为这四条各申请一个 `commands.invoke` 且 scope 等于对应命令 id、requires `commands.dsh/v1alpha1`）；生成否、提交是，由 `test/manifest.test.ts` 钉住与实现的一致性。这份清单只覆盖宿主侧声明，`/resume` 与 `/unarchive` 是纯客户端贡献，不在这里，靠 `package.json` 的 `dsh.client` 与 `exports["./client"]` 被发现。