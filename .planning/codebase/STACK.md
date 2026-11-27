# 技术栈（Technology Stack）

更新: 2026-11-27

## 语言

**主要：**
- TypeScript ^5.9.0（根 `package.json` devDependencies）——全部 `src/`、`test/` 源码；ESM（`"type": "module"`），`verbatimModuleSyntax` + `allowImportingTsExtensions`，导入写显式 `.ts` 扩展名。38 份包清单里有四包再声明一份：`dsh-archive-landing` 与 `dsh-repo-tasks`（^5.9.0）、`dsh-review-map` 与 `dsh-pg-console`（^5.9.3），其余包靠根依赖解析
- 源码规模（口径：`git ls-tree -r HEAD packages/ | grep '/src/.*\.tsx\?$'` 逐文件 `git show | wc -l`，含 `src/` 内 colocated 测试；38 包合计 818 个 `.ts`/`.tsx` 文件、198131 行）：`dsh-fs-explorer` 75 文件 28473 行、`dsh-pg-console` 80 文件 23825 行、`dsh-better` 78 文件 20017 行、`dsh-git-explorer` 55 文件 18366 行、`dsh-testboard` 47 文件 13161 行、`dsh-command-panel` 35 文件 9496 行、`dsh-pr-review` 28 文件 9179 行、`dsh-review-map` 19 文件 7074 行、`dsh-repo-tasks` 34 文件 6887 行、`dsh-arch` 22 文件 6528 行，其余 28 包在 167 行（`dsh-blank-new-chat`）到 5127 行（`dsh-fs-markdown`）之间
- JavaScript（ESM）——构建与生成脚本：根 `scripts/` 三个市场脚本 `check-market-manifest.mjs`（655 行）、`build-market-index.mjs`（225 行）、`build-awesome-entry.mjs`（115 行）；32 个发行包各一份 `scripts/build.mjs`（14–712 行，最长的是 `packages/dsh-fs-explorer/scripts/build.mjs`，其次 `dsh-pg-console` 526 行）；源码包另有生成器 `packages/ascii-rest-scenes/scripts/generate-catalog.mjs` 与 `packages/dsh-text-languages/build/lang-chunks.mjs`、`packages/dsh-preview-viewers/build/{draco-plugin,pdf-worker-plugin}.mjs`

**次要：**
- CSS——`packages/dsh-client-ui-skin-ascii-rest/src/client/styles.ts`（内联字符串）与 `vendor/lil-gui.css`（以 text loader 打进 gui 分块）；文件面板、评审、测试看板等包的样式同样以内联字符串随客户端分包走
- JSON——`skin.json`（皮肤管理器清单）、14 个包的 `locale/{zh,en}.json`（实测 28 个文件，市场条目那几份只含 `meta.title` 与 `meta.description`）、`packages/dsh-slash-commands/dsh-plugin.json`（TUI 准入清单，manifestVersion `0.15`）
- YAML——32 份 `packages/*/cordis.patch.yml`（每条一个 `insert` Loader row，实测 32 条；row 的 `name` 是包名，`id` 是短形，多数为去掉 `dsh-` 前缀的包名，例外是 `ui-skin-ascii-rest`（皮肤）与 `core`（工作台核心））与 `market/awesome/*.yml`（社区目录条目，单引号标量、`description` 分 `en`/`zh` 两行）

## 运行时

**环境：**
- Node.js v24.15.0（本机 shell 实测）跑开发、构建与测试；DSH 桌面运行时实测 0.2.2-rc.5（`node scripts/check-market-manifest.mjs` 的输出 `runtime: desktop runtime 0.2.2-rc.5 (asar)`），全局 CLI `dsh --version` 仍是 0.2.1-rc.5。32 个发行包的宿主半 `lib/index.js` 由 Node 以 ESM 直接导入；6 个内部源码包（`ascii-rest-scenes`、`dsh-fs-address`、`dsh-preview-viewers`、`dsh-resize`、`dsh-text-highlight`、`dsh-text-languages`）`exports` 直指 `src/`，只在构建期被消费包打进各自的 chunk
- 客户端半边跑在 DSH Web/desktop 的浏览器环境，构建目标 ES2022：28 个包在 `package.json` 里声明 `dsh.client.platform: "web"`，产物是 esbuild 打的 browser bundle 再套 `__ModuleLoader__` 工厂。宿主-only 的四个发行包不声明该字段：`dsh-bash-guard`（bash 作用域规则表）、`dsh-repo-harness`（reflog 监视与 steer）、`dsh-time-reminder`（时间预算提醒）与 `dsh-wakeup`（HTTP 唤醒路由）
- `packages/dsh-slash-commands` 仍是双半边包：宿主半跑在 DSH 进程内（Node），三端共用 `/rename`；`/copy` 只在终端组合里注册，运行期用 `node:child_process` 拉起本地剪贴板工具并用 `process.stdout.write` 发 OSC 52；客户端半边跑浏览器（`/resume`、顿号折叠、有界剪贴板包装）
- 长活进程与子进程面按包分散：`dsh-repo-tasks` 以 detached 子进程托管 package.json 脚本，`dsh-testboard` 用 subprocess 跑 vitest，`dsh-term-dock` 持有 PTY shell，七个包以 argv 数组调 `git`（`dsh-fs-explorer`、`dsh-git-explorer`、`dsh-pr-explorer`、`dsh-pr-review`、`dsh-repo-harness`、`dsh-review-map`、`dsh-term-dock`），不拼 shell
- 构建期另需 Node 读取 `ascii.rest` 的 git 依赖（见「平台要求」）

**包管理器：**
- pnpm 10.15.0（`packageManager` 字段钉死；`pnpm-workspace.yaml`：`packages: ["packages/*"]`，`onlyBuiltDependencies: [esbuild]`）
- Lockfile：`pnpm-lock.yaml` 存在，`lockfileVersion: '9.0'`，实测 38 个 importer（根 + 36 个包 + submodule `dsh-jump`；`dsh-fs-address` 与 `dsh-resize` 无任何依赖字段，pnpm 不为它们建 importer），根 devDependency 钉 `@deepseek-ai/dsh-plugin-market-index@0.2.1-rc.4`（其传递依赖含 `@deepseek-ai/dsh-package-manifest@0.2.1-rc.4` 与 `semver ^7.8.5`，peer 为 `@deepseek-ai/cordis ~4.0.5`）

## 框架

**核心：**
- 无自研 UI 框架依赖。React ^19（根 devDependencies，`react-dom` 钉 19.3.1）只作 DSH 宿主平台种子：客户端包不打包 React，运行时经模块加载器 `require("react")` 取宿主副本（构建脚本统一把 `react` 与 `react/jsx-runtime` 列为 external）
- 宿主 SDK：`@deepseek-ai/cordis` ^4.0.1（21 个包声明 peer 或直接依赖）、`@deepseek-ai/dsh`（11 个包声明 peer，区间随包而异）、`@deepseek-ai/dsh-typert-protocol` 0.2.1-rc.3（5 个包按精确版本依赖）、`@deepseek-ai/schemastery` ^3.18.5（7 个包做插件行配置 schema）、`@deepseek-ai/dsh-client-ui-primitives` / `-ui-slots` 0.2.1-rc.5（`dsh-repo-tasks` 的 devDependency，仅取类型）
- 编辑器与语法：CodeMirror 6 家族（`@codemirror/{commands,language,legacy-modes,state,view}` + 16 个 `lang-*` 与 `@lezer/highlight`）装在 `dsh-fs-markdown` 与 `dsh-text-highlight` 两包，`dsh-testboard` 只要四个 `@codemirror/*` 与 `@lezer/highlight` 做只读高亮，`dsh-pg-console` 取 `@codemirror/{autocomplete,commands,lang-sql,state,view}` 做 SQL 输入
- 数据库：`dsh-pg-console` 的宿主半用 `pg` ^8.23.1 与 `pg-cursor` ^2.22.1 连 PostgreSQL（连接池、钉住会话、游标续读、CancelRequest），`zod` ^4.4.3 校验写意图与会话默认；客户端半的计划树布局是自研的按父级权重切矩形（`src/client/perf/plan.ts`），schema 关系图用 vendored 的 webcola（`src/client/schema/vendor/webcola`，MIT + VENDOR.md，随 `client.schema.js` 懒分块打包，不进首屏）
- 预览引擎：`dsh-preview-viewers` 一个包收 `three` ^0.186.1、`dxf-viewer` ^1.0.50、`pdfjs-dist` 5.7.284、`utif` ^3.1.0 四个引擎，只在构建期被消费包打包：`dsh-preview-more` 与 `dsh-fs-explorer` 各打一份完整家族分块（`chunks/*.tsx`），`dsh-command-panel` 只取 `address.ts` 的地址解析、不带引擎
- 文档渲染：`dsh-fs-explorer` 自带 `mermaid` ^12.3.0（独立懒 chunk）、`react-markdown` ^10.1.0 与 `remark-gfm` ^4.0.1
- 架构图：`dsh-arch` 用 `@likec4/language-services` ^1.60.0 在宿主进程内布局、`bundle-require` ^5.0.0 加载 `.c4`、`zod` ^4.4.3 校验
- 终端：`@xterm/xterm` ^6.0.0 与 `@xterm/addon-fit` ^0.11.0（`dsh-term-dock` 的 devDependency，运行时在懒 chunk 里）
- ascii.rest（`github:bas3line/ascii#c556be4284a97599f78197c09ba744ad11c0145e`，git 依赖钉 commit，包版本 0.4.0，34 个场景）——场景图形上游，`packages/ascii-rest-scenes` 与 `packages/dsh-client-ui-skin-ascii-rest` 直接依赖；`lil-gui` ^0.21.0 是皮肤包的调参面板，独立分块 `lib/client.gui.js`
- 其余第三方依赖面收得很窄：`dsh-testboard` 只要 `yaml` 2.9.1，`dsh-pg-console` 要 `pg` / `pg-cursor` / `zod` 与五个 `@codemirror/*`，`dsh-wakeup`、`dsh-repo-tasks`、`dsh-pr-explorer`、`dsh-review-map`、`dsh-bash-guard`、`dsh-time-reminder`、`dsh-workspace-open-local` 零三方运行时依赖

**测试：**
- vitest ^3.2.0（根 devDependencies 一份，另 35 个包各自声明）——每包 `vitest run`，根 `pnpm test` 即 `pnpm -r test`。实测 669 个 `*.test.ts(x)` 文件（`git ls-tree -r HEAD packages/ | grep -E '\.test\.(ts|tsx)$'` 计数）：`dsh-fs-explorer` 97、`dsh-pg-console` 76、`dsh-better` 62、`dsh-git-explorer` 60、`dsh-review-map` 27、`dsh-testboard` 26、`dsh-command-panel` 25、`dsh-arch` 25、`dsh-pr-review` 22、`dsh-fs-markdown` 22、`dsh-term-dock` 21、`dsh-slash-commands` 21，其余包 2–20 个
- `test/` 目录实测 694 个文件，比 `.test.ts(x)` 多出的 25 个是 fixture 与 helper（JSON 响应样本、TIFF 解码样本、`setup.ts` / `setup-dom.ts` / `fixtures.ts`、pg-console 的 sandbox 语料）
- 35 个包有 vitest 配置，实测 36 份文件：`dsh-pg-console` 两份（`vitest.config.ts` 与 `vitest.sandbox.config.ts`，后者跑 `test:sandbox` 的真库用例），其余各一份。没有配置的三包是 `ascii-rest-scenes`、`dsh-bash-guard` 与 `dsh-wakeup`（都走 vitest 默认 include）
- jsdom ^30.1.3（+`@types/jsdom`）装在 10 个包（`dsh-better-keybindings`、`dsh-client-ui-skin-ascii-rest`、`dsh-command-panel`、`dsh-slash-commands`、`dsh-fs-markdown`、`dsh-turn-clock`、`dsh-blank-new-chat`、`dsh-archive-landing`、`dsh-preview-viewers`、`dsh-fav-explorer`）：测试手工 `new JSDOM()` 造 window 并桩 `getBoundingClientRect`，不启用 vitest 的 jsdom 环境（`environment: "node"`）；其余包连 jsdom 都不装，DOM 依赖全从参数注入
- 6 个包的 `test` 脚本先跑产物门再跑用例：`node scripts/build.mjs --check && vitest run`（`dsh-archive-landing`、`dsh-fs-explorer`、`dsh-fs-markdown`、`dsh-pg-console`、`dsh-preview-more`、`dsh-review-map`）；其余 32 包就是裸 `vitest run`

**构建/开发：**
- esbuild ^0.28.2——唯一打包器，32 个 `scripts/build.mjs` 直调 `build()` API、无配置文件。根 devDependencies 声明一份，31 个包各自再声明（例外：`dsh-workspace-open-local` 的构建脚本 `import { build } from "esbuild"` 却不声明，靠根依赖解析；6 个源码包不打包所以不声明）
- sass ^1.108.2——`dsh-pg-console` 的构建脚本把 SCSS 编进客户端分块（全仓唯一用 Sass 的包）
- tsc——仅类型检查（`tsconfig.base.json` 设 `noEmit: true`），每包一份 `tsconfig.json` 继承根配置
- `@deepseek-ai/dsh-plugin-market-index` 0.2.1-rc.4——根 devDependency，只在 `scripts/build-market-index.mjs` 里动态 import：用它的 `parseMarketIndex` 把刚生成的索引按宿主的 format-1 规则重解析一遍，再用 `marketInstallTarget` 打印每个条目解析出的安装 spec。未安装时脚本只 warn 不失败，因此这是「能写出来」与「宿主认不认」之间的唯一自动门
- `pnpm check:lib`（根 `package.json`）只做一件事：转调 `pnpm --filter dsh-preview-more run check:lib`，即 `node scripts/build.mjs --check`
- `pnpm release` 转调 submodule 的发布流程：`pnpm --filter dsh-jump run release`

## 关键依赖

**关键：**
- `ascii.rest@github:bas3line/ascii#c556be4`——场景代码与 meta 的唯一来源；升级流程见根 `README.md`（换 sha → `pnpm --filter ascii-rest-scenes run build:catalog` → `pnpm build && pnpm test`）
- `ascii-rest-scenes`（`workspace:*`）——皮肤包纯逻辑层，皮肤包 tsconfig `paths` 直指其源码
- 内部 `workspace:*` 依赖实测 28 条边，构成六条共享源码包 + 一个服务包的分发网：`dsh-workbench-core` 7 个消费方（`dsh-arch`、`dsh-fs-explorer`、`dsh-git-explorer`、`dsh-pr-explorer`、`dsh-pr-review`、`dsh-review-map`、`dsh-term-dock`）、`dsh-resize` 6 个（`dsh-fs-explorer`、`dsh-fs-markdown`、`dsh-git-explorer`、`dsh-pr-review`、`dsh-term-dock`、`dsh-testboard`）、`dsh-text-languages` 5 个、`dsh-preview-viewers` 3 个、`dsh-text-highlight` 3 个、`dsh-fs-address` 2 个、`dsh-fs-explorer` 1 个（`dsh-command-panel`）、`ascii-rest-scenes` 1 个（皮肤包）
- `@deepseek-ai/cordis`（^4.0.1）与 `@deepseek-ai/dsh`——部分包把它们写成 optional peerDependencies；当前 31 个包声明 `engines.dsh`（另有 7 个不声明），地板分六档：19 个 `>=0.2.1-rc.3`、4 个 `>=0.2.0-rc.2`、4 个 `>=0.2.2-rc.1`、2 个 `>=0.2.2-rc.2`、1 个 `>=0.2.2-rc.3`（`dsh-chat-search`）、1 个 `>=0.2.1-rc.5`（`dsh-pg-console`），上限统一 `<0.3.0-0`。这些包都刻意不 import 宿主类型，契约手写在 `src/shared.ts` 与各 `src/host/*.ts` 的结构类型里
- `packages/dsh-slash-commands` 不声明任何 peerDependency：宿主面（`commands`、`sessionTitle`、`tuiPluginHost`、`tuiToast`、`logger`）全部以 `src/command.ts` / `src/rename-command.ts` 内的 `HostContextLike`、`RenameContextLike` 等结构类型描述；客户端半边的宿主面（`commandUi`、`sessions`、`workspaces`、`uiWorkspace`）同样手写成 `src/client/resume-command.ts` 的 `ResumeWiringContext` 等结构类型

**基础设施：**
- `@types/node` ^24、`@types/react` ^19（+`@types/react-dom` ^19.3）、`@types/three` ^0.186——类型支持
- 市场投稿链路的两个校验器：`@deepseek-ai/dsh-plugin-market-index`（索引格式与安装 spec，随根 devDependencies 安装）与 awesome 目录自带的 `scripts/lib/entries.mjs`（条目形状，靠外部 checkout 提供，默认路径 `/tmp/awesome-check`，可用 `AWESOME_DSH_PLUGIN_ROOT` 改指）。后者不是本仓依赖，缺失时只跳过校验
- `xmllint`——`scripts/check-market-manifest.mjs` 用它验 SVG 图标的 XML 合法性；缺失（ENOENT）时跳过这条检查，其他失败才算不通过
- `npm`——同一个脚本用 `npm pack --dry-run --json --ignore-scripts` 取打包产物清单，断言 `lib/`、`cordis.patch.yml`、`locale/`、图标真的入包且不含 `src/`、`test/`

## 配置

**环境变量：**
- 插件自身不要求任何变量。浏览器持久化落在各包的 `localStorage` 键上，实测 15 个具名键（逐个 `git grep` 核对过），按域分组：皮肤 `dsh-skin:ascii-rest:settings`、jump 的键位 `dsh-jump:bindings:v1`、`dsh-better` 系列（`dsh-better.layout-widths` / `dsh-better.tabs` / `dsh-better.skill-aliases` / `dsh-better.sidebar-float` / `dsh-better.panel-grow`）、共享文档 `dsh.float-dismiss`（`dsh-better` 写、`dsh-term-dock` 读）、`dsh-term-dock.height`、`dsh-pg-console.history`（历史面板开合）、`dsh-fs-explorer:annotate:v1`、`dsh-fs-markdown:table-col-widths:v1`、`dsh-pr-review.read-state` / `.split-width` / `.overall-height`；另有按包/工作区维度命名的文档（`dsh-repo-tasks` 的折叠态与置顶表，`dsh-fs-explorer` / `dsh-command-panel` / `dsh-fav-explorer` / `dsh-chat-search` / `dsh-git-explorer` 各自的工作区记忆），键名取自包内常量
- 构建期可选变量：`AWESOME_DSH_PLUGIN_ROOT`（`scripts/build-awesome-entry.mjs` 用来找 awesome 目录 checkout，默认 `/tmp/awesome-check`）、`DSH_RUNTIME_VERSION` 与 `DSH_DESKTOP_APP`（`scripts/check-market-manifest.mjs` 覆盖运行时版本与桌面 app 路径）
- 运行期只读消费：`packages/dsh-slash-commands/src/index.ts` 在激活时快照 `process.env` 并交给 `src/clipboard.ts` 判路，读 `TMUX`（是否走 tmux buffer）、`SSH_CONNECTION`（是否禁用 native 路径）、`LC_TERMINAL`（iTerm2 下去掉 `-w`）；`packages/dsh-repo-tasks` 的宿主半读 `DSH_HOME`（缺省 `~/.dsh`）定位任务状态目录。只读不写，缺失即走默认分支

**构建：**
- `tsconfig.base.json`：strict 全开、`noUncheckedIndexedAccess`、`noImplicitOverride`、`noFallthroughCasesInSwitch`、`verbatimModuleSyntax`、`isolatedModules`、`allowImportingTsExtensions`，`target`/`lib` 为 ES2022，`types: ["node"]` 写在基座里
- 38 包 `tsconfig.json` 均继承根配置；打包行为全内嵌在各包 `scripts/build.mjs`。差异在 `types` 覆盖与 `paths`（皮肤包指向 `ascii-rest-scenes` 源码）
- 32 个构建脚本的产物形状（`git ls-tree -rl HEAD packages/ | grep lib/` 实测 167 个入库文件、38840846 B ≈ 37.0 MiB）：

| 包 | 构建命令 | 产物 | 格式 |
| --- | --- | --- | --- |
| `packages/dsh-fs-explorer` | `node scripts/build.mjs` | 24 个文件（16.2 MB）：`index.js` + `client.js` + `client.preview.js` + `client.annotate.js` + 14 个语言块（10 单语言 + 4 批量，与 `dsh-text-languages` 的块表同源）+ cad / image / mermaid / pdf / raster / scene3d 六个二进制家族分块 | host ESM / client CJS 套 `__ModuleLoader__` 工厂 |
| `packages/dsh-pr-review` | `node scripts/build.mjs` | 19 个文件（5.7 MB）：`index.js` + `client.js` + `client.detail.js` / `client.highlight.js` / `client.styles.js` + 14 个语言块 | 同上 |
| `packages/dsh-review-map` | `node scripts/build.mjs` | 17 个文件（5.7 MB）：`index.js` + `client.js` + `client.highlight.js`（首个 diff 的入口）+ 14 个语言块 | 同上 |
| `packages/dsh-preview-more` | `node scripts/build.mjs` | 7 个文件（4.4 MB）：`index.js` + `client.js` + cad / image / pdf / raster / scene3d 五个家族分块 | 同上 |
| `packages/dsh-fs-markdown` | `node scripts/build.mjs` | 7 个文件（2.7 MB）：`index.js` + `client.editor.js` + 4 个 `client.editor-langs-*.js` | 同上 |
| `packages/dsh-client-ui-skin-ascii-rest` | `node scripts/build.mjs` | 37 个文件（501 KB）：`index.js` + `client.js` + `client.gui.js` + 34 个 `client.<scene>.js` | 同上，React 走 external |
| `packages/dsh-pg-console` | `node scripts/build.mjs` | 7 个文件（1.0 MB）：`index.js`（246 KB）+ `client.js`（引导，140 KB）+ `client.{schema,data,repl,editor,perf}.js` 五个视图分块，SCSS 内联进各自分块 | 同上 |
| `packages/dsh-testboard` | `node scripts/build.mjs` | 3 个文件（821 KB）：`index.js` + `client.js` + `client.editor.js`（测试源码的 CodeMirror 高亮） | 同上 |
| `packages/dsh-term-dock` / `packages/dsh-arch` | `node scripts/build.mjs` | 各 3 个文件（409 KB / 72 KB）：`index.js` + `client.js` + `client.terminal.js` / `client.diagram.js` | 同上 |
| 其余 22 个发行包 | `node scripts/build.mjs` | 各 1–2 个文件：`index.js`（宿主半）+ `client.js`（客户端半，宿主-only 的四包没有） | 同上 |
| 6 个源码包 | 无 `scripts/build.mjs`（`ascii-rest-scenes` 的 `build` 是 `node scripts/generate-catalog.mjs`） | 无 `lib/`，`exports` 直指 `src/` | 源码，由消费包打包 |

- `lib/` 是纯产物目录：构建脚本先 `rm -rf lib` 再写，手工改动会被下次 build 抹掉；`.gitignore` 反排除 `!packages/*/lib/` 让 32 包的产物入库

## 市场投稿工具链

三个根脚本 + 一个 devDependency 组成投稿面，全部从包自身元数据派生，产物入库（`market/` 不在 `.gitignore` 里，`.gitignore` 只排除 `node_modules/`、`.pnpm-store/`、`*.log`、`coverage/`、`temp/`、`zRefs/`、`.planning/c4/dist/`、`.nsl/`、`/client.js`、`/logs/`、`.dsh/repo-tasks/` 与若干 `docs/` 分区，并反排除 `!packages/*/lib/`）。

| 命令（根 `package.json` scripts） | 脚本 | 输出 | 校验方式 |
| --- | --- | --- | --- |
| `pnpm check:market` | 先 `check-market-manifest.mjs --selftest` 再 `check-market-manifest.mjs`（655 行） | 无，只报错 | 逐条断言宿主真正读取的字段；另跑 `npm pack --dry-run` 看真实产物面 |
| `pnpm build:market` | `scripts/build-market-index.mjs`（225 行） | `market/index.json` | 写完前先用 `@deepseek-ai/dsh-plugin-market-index` 的 `parseMarketIndex` 重解析 |
| `pnpm check:market-index` | 同上 + `--check` | 无，只校验不写 | 同上 |
| `pnpm build:awesome` | `scripts/build-awesome-entry.mjs`（115 行） | `market/awesome/<owner>__<repo>--packages-<name>.yml` | 有 awesome 目录 checkout 时调它的 `validateEntries` |

- 投稿名单写死在 `scripts/check-market-manifest.mjs`：`PUBLISHABLE = ["dsh-jump"]`，另有 `UNPUBLISHED` 11 项（`dsh-arch`、`dsh-better-keybindings`、`dsh-slash-commands`、`dsh-session-timing`、`dsh-session-interruption`、`dsh-workspace-open-local`、`dsh-better`、`dsh-more-config`、`dsh-repo-harness`、`dsh-text-languages`、`dsh-text-highlight`）被断言必须 `private: true`。名单外的私有包不受这条断言约束，但仍要过 `engines.dsh` 区间检查
- `check:market` 的断言清单（失败即不可投稿，不是「不够整洁」）：`private` 必须缺席；`version` 为精确 SemVer；`license` 为 MIT；`repository.url` 能归一成 `github.com/owner/repo` 且 `repository.directory` 等于包实际所在目录（自己成仓的包不写 directory）；`homepage` 是 https；`keywords` 非空且含 `dsh-plugin`；`engines.dsh` 是不含 `workspace:` 的显式 `>=floor <ceiling` 区间且覆盖当前桌面运行时（版本优先从 app.asar 的 `dsh/package.json` 读，Info.plist 次之，`dsh --version` 兜底；所有声明了 `engines.dsh` 的包都验这一条，不只可投稿包）；`dsh.bundle.patch` 是 `./` 相对路径、文件存在且在 `files` 里；`dsh.client.platform` 若声明必须是 `web`；`exports` 含 `.`、`./client`、`./package.json`，有 `locale/` 就必须导出 `./locale/*.json`，图标经 `exports["./icon"]` 或顶层 `icon` 声明；`files` 含 `lib`、`README.md`、`LICENSE` 且不含 `src*`、`test*`；`scripts` 里不得出现 `preinstall`/`install`/`postinstall`/`prepublish`/`prepare`；图标 ≤ 256 KiB、扩展名在 SVG/PNG/JPEG/WebP 内、PNG 校验签名、SVG 过 `xmllint`；`locale/en.json` 必须存在且每个语言文件的 `meta.title` 与 `meta.description` 都非空
- `build:market` 的事实来源：每个条目的 `title`/`description` 取 `locale/en.json` 与 `locale/zh.json` 的 `meta`，`icon` 读包内 `icon`（或 `exports["./icon"]`）并把字节内联成 data URI（上限 32 KiB，超出即抛），`author`/`homepage`/`version`/`engines.dsh` 直接抄 `package.json`；`versions[0].source` 默认是 `{type: "npm"}`（安装 spec 取 registry 上的精确版本），`--source git` 时才换成 `repoUrl + HEAD commit + path: <repository.directory>`。`publishTimestamp` 在 npm 模式下取 registry，git 模式取 `git log -1 --format=%ct HEAD`。分类与标签是脚本里写死的两张表（`ui`/`tools`、`keyboard`/`official`），不来自包
- 库址与目录一律取自包的 `repository` 字段，不再假设包住在本仓 `packages/` 下：`dsh-jump` 已独立成仓，索引条目的 source 是 npm 精确版本，awesome 条目的 `url` 指向 `github.com/Lionad-Morotar/dsh-jump`
- 产物现状：`market/index.json` 是 format 1、只有 1 个 plugin 条目（`dsh-jump` 0.3.0，source `{type:"npm"}`，`engines.dsh: ">=0.2.0-rc.2 <0.3.0-0"`）；`market/awesome/` 只有 1 条 `Lionad-Morotar__dsh-jump.yml`（归 `ui`）
- 发版或改包元数据后必须重跑 `pnpm build:market`，否则索引继续指向旧版本；`--source git` 只用于发布前预览尚未上 registry 的版本

## 平台要求

**开发：**
- Node（本机实测 v24.15.0）+ pnpm 10.15.0；`pnpm install` 需能拉取 github 依赖 `bas3line/ascii`（只有 `ascii-rest-scenes` 与皮肤包需要）
- 根 scripts 分三类：`build` / `test` / `typecheck` 是递归（`pnpm -r <script>`）；`check:lib` / `release` 是 `pnpm --filter <name>` 单包转调；`check:market` / `build:market` / `check:market-index` / `build:awesome` 是单条 `node scripts/*.mjs`，作用域是整个仓的一条投稿条目，没有对应的递归形态
- 市场校验要两样仓外东西：`npm`（`check-market-manifest.mjs` 的打包面检查）与可选的 awesome 目录 checkout（`AWESOME_DSH_PLUGIN_ROOT`，默认 `/tmp/awesome-check`）。桌面运行时、Info.plist 与 `dsh` 命令都取不到版本时只跳过运行时区间断言（输出会标明版本来源；`DSH_RUNTIME_VERSION` / `DSH_DESKTOP_APP` 可覆盖）
- 只读参考仓库以 submodule 挂在 `refs/` 下（`deepseek-harness-for-vs-code`、`vscode-wakatime`、`deepseek-harness`、`dsh-workspace-tints`），`.gitmodules` 全设 `ignore = all`，日常不参与构建与测试

**生产（安装态）：**
- DSH profile 直接读已安装包内 `lib/`，不执行 build——32 个发行包一致：`lib/` 刻意提交入库（167 个文件、37.0 MiB）。改 `src/` 后必须 `pnpm build` 再提交；6 个源码包不产出 `lib/`，`exports` 直指 `src/`，由消费包的构建期打包带走
- 可投稿与私有的分界：只有 `packages/dsh-jump`（submodule，独立仓）去掉 `private` 并投市场；其余 38 份 tracked 包清单都以 `private: true` 自用，不参与索引
- `packages/dsh-jump` 与 `packages/dsh-notify-me` 在本仓是 gitlink（`160000`），内容归各自仓库，指针分别是 `acef658` 与 `2830a7a`；`packages/` 下另有 38 份真实包清单
- 安装形态分两类：web 面插件（28 个声明 `dsh.client.platform: "web"` 的包）装进 web / desktop 类 profile，宿主-only 的四个发行包（`dsh-bash-guard`、`dsh-repo-harness`、`dsh-time-reminder`、`dsh-wakeup`）只装宿主半，`dsh-slash-commands` 三个 profile 都装（TUI 拿 `/copy` 与自带 `/rename`，web 与 desktop 另拿 `/resume` 与有界剪贴板）。本机实测（`~/.dsh/profiles/*/package.json`）：`desktop` 与 `web` 装本仓绝大多数 web 面插件，`dsh-tui` 只装 `dsh-slash-commands` 与 `dsh-repo-harness`（另有仓外插件），`headless` 不装本仓任何包
- 第三种形态（市场分发）：`market/index.json` 当前只有 `dsh-jump` 一个条目，source 是 `{type: "npm"}`，安装 spec 钉 registry 上的精确版本；条目里的 `engines.dsh`（`>=0.2.0-rc.2 <0.3.0-0`）是宿主在安装前读的兼容门。桌面运行时实测 0.2.2-rc.5，落在区间内
