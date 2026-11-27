# 编码约定（Coding Conventions）

更新: 2026-11-27

## 命名模式

**文件：** kebab-case（`gui-chunk.ts`、`generate-catalog.mjs`）；生成的加 `.generated` 后缀
**函数：** 动词开头 camelCase（`normalizeSettings`、`fitCover`、`paperifyPalette`、`parseCopyInput`、`collectTurns`、`renderTurns`、`copyToClipboard`、`matchKey`、`collectHints`、`nativeHelpers`）；构造器 `create` 前缀（`createSettingsStore`、`createGui`、`createApp`、`createKeyState`、`createOverlay`、`createCopyCommand`、`createBindingsStore`、`createBindingsController`、`createRuntime`、`createResumeContribution`）；注册 `register` 前缀（`registerCopyCommand`、`registerRenameCommand`）；判定/投影动词原形（`matchesBinding`、`bindingIssue`、`normalizeBinding`、`recordChord`、`activationOf`、`resumeRows`、`resumeOptions`、`scopeRow`、`nextScope`、`copyFor`）；类型守卫 `is` 前缀（`isAnchor`、`isFitMode`、`isPiece`）
**变量：** camelCase；模块级常量 SCREAMING_SNAKE（`STORAGE_KEY`、`DARK_ATTRIBUTE`、`ANCHORS`、`FIT_MODES`、`REGION_KEYS`、`FPS_RANGE`、`HOME_ROW_KEYS`、`DEFAULT_CONFIG`、`MAX_COUNT`、`MISSING_TOOL`、`HELPER_TIMEOUT_MS`、`BINDINGS_STORAGE_KEY`、`SETTINGS_SLOT`/`SETTINGS_ID`/`SETTINGS_ORDER`、`CANDIDATE_SELECTOR`、`ACTIVATABLE_ROLES`、`TEXT_ENTRY_ROLES`、`DEFAULT_CLIPBOARD_BUDGET_MS`、`RESUME_COMMAND_NAME`、`RESUME_SCOPES`、`DEFAULT_SCOPE`、`SCOPE_ROW_PREFIX`）；宿主契约字段名与字符串常量的联合体用 `as const` 收窄（`RESUME_SCOPES`、`HOME_ROW_KEYS`，全仓 `as const` 286 处）；缩写只给公认词（`ESC`/`BEL`/`ST`、`BADGE_W`/`BADGE_H`）
**类型：** PascalCase；后缀表达角色——`Options`/`Deps`（用户可调与注入点）、`Entry`/`Snapshot`（构建期快照）、`Handle`/`Outcome`（带清理的返回值、一次操作的结果）、`Service`（宿主契约）、`Like`（宿主或 DOM 对象的结构化切片，只需列出本包真正读到的字段：`KeyEventLike`、`SessionEventLike`、`HostContextLike`、`CommandResultLike`、`TextFieldLike`）、`Effects`（被注入的副作用集：`ClipboardEffects`）；`State`/`Row`（一次交互的完整状态、一行投影结果：`BindingRowState`、`ResumeRow`）；另有两类不带 `Like` 后缀但同样是结构化切片的类型——`RowReact`（React 只声明用到的四个 API）与 `PlatformClipboard`（页面剪贴板对象），后缀省略是因为它们描述的是能力而非宿主对象；`readonly` 标注不可变数组（`types.ts` 的 `palette: readonly string[]`，全仓 `readonly` 修饰 10030 处）；小写非导出别名放在同包内（`dsh-better-keybindings` 的 `caretTarget` 与 `CaretAction`、`CaretGranularity` 并列，前者是字符串联合别名而非类型对象）

## 代码风格

**格式化：** 无 ESLint/Prettier/Biome 配置（`git ls-files` 实测 0 份；有配置文件的只有 33 份 `vitest.config.ts`，`ascii-rest-scenes` 零配置走默认，`dsh-jump` 与 `dsh-notify-me` 是 submodule 不计入）。风格靠一致性维持：双引号、分号、2 空格缩进、尾逗号；实测 708 个 `src` 文件里双引号无例外，唯一不写分号的是 `dsh-wakeup`（`src` 下 105 条语句级行无一以 `;` 结尾，全仓其余包的同类行以分号收尾）

**Lint：** 无。质量门是 tsc strict + vitest；另有五个包把产物一致性检查串进测试——`dsh-archive-landing`、`dsh-fs-explorer`、`dsh-fs-markdown`、`dsh-preview-more`、`dsh-review-map` 的 `test` 脚本是 `node scripts/build.mjs --check && vitest run`，`lib/` 与 `src/` 不同步直接红

**包间差异（更新 2026-11-26，口径：`packages/*/src` 下 708 个 `.ts`/`.tsx` 逐行正则扫描，不含 `.d.ts` 与 `.test.*`；单参数箭头按有无括号分类，正则统计非 AST）：** 括号写法已反转，无括号成为多数（全仓 2146 处省略对 326 处加括号，86.8%），且集中在客户端视图层：`dsh-fs-explorer` 467:1、`dsh-git-explorer` 264:0、`dsh-testboard` 247:0、`dsh-better` 227:55、`dsh-arch` 121:0、`dsh-command-panel` 117:0；唯一以加括号为主的是 `dsh-repo-tasks`（110 处加括号对 24 处省略），皮肤包接近对半（53:59）。行宽（`src/` 下 `.ts`/`.tsx`，>120 的行数 / 最长行）：`dsh-git-explorer` 136 / 267、`dsh-fs-explorer` 86 / 456、`dsh-pr-review` 40 / 192、`dsh-better` 38 / 328、`dsh-testboard` 37 / 181、`dsh-review-map` 31 / 154；`dsh-text-languages` 18 处但最长行 639（语言块表的一行映射），`dsh-term-dock` 24 / 183。全仓仍无格式化器兜底

**TypeScript 纪律（`tsconfig.base.json` 强制）：**
- 禁 any：不受信输入先 `as unknown` 再逐字段窄化（`catalog.ts` 的 `normalizeSceneEntry` 是范本）
- `noUncheckedIndexedAccess`：索引访问都按可能 undefined 处理
- `verbatimModuleSyntax`：类型导入必写 `import type`
- 导入必带 `.ts` 扩展名（`allowImportingTsExtensions`）
- 包级 `types` 有别：base 现在默认 `["node"]`，15 个纯浏览器/纯逻辑包覆盖成 `[]`（`ascii-rest-scenes`、`dsh-better-keybindings`、`dsh-chat-search`、`dsh-client-ui-skin-ascii-rest`、`dsh-command-panel`、`dsh-fav-explorer`、`dsh-fs-markdown`、`dsh-preview-more`、`dsh-preview-viewers`、`dsh-session-activity`、`dsh-session-interruption`、`dsh-session-timing`、`dsh-text-languages`、`dsh-turn-clock`、`dsh-workspace-open-local`）；宿主半碰 `process` / `node:child_process` 的沿用 base（`dsh-arch`、`dsh-fs-explorer`、`dsh-git-explorer`、`dsh-repo-harness`、`dsh-repo-tasks`、`dsh-slash-commands`、`dsh-testboard`、`dsh-wakeup` 等）

## 导入组织

**顺序（实测一致的三段式）：**
1. `node:` 内置与三方/跨包（`node:fs`、`node:path`、`node:url`、`"ascii-rest-scenes"`、`"lil-gui"`、`"react"`、vitest）
2. 本包兄弟模块（`./dsh.ts`、`../mount.ts`）
3. 纯类型导入用 `import type` 单列

**行内 type 修饰（更新 2026-11-26，口径：`src/` 下按语句首行计数）：** 全仓 588 条 `import type` 单列、323 条同一语句里的行内 `type` 说明符，两种写法并存且都满足 `verbatimModuleSyntax`；行内派集中在宿主契约与视图组件（`dsh-fs-explorer`、`dsh-better`、`dsh-pr-review` 的 `*.tsx`），纯类型导入偏单列。

**路径别名：** 仅皮肤包 tsconfig 有 `ascii-rest-scenes → ../ascii-rest-scenes/src/index.ts` 一条；`dsh-preview-viewers` 的 `vitest.config.ts` 另加两条测试期 `resolve.alias`（`virtual:pdf-worker` 与 `virtual:draco-assets` 指向 `test/support/` 下的桩），只影响测试解析。其余跨包一律「包名 + `exports` 子路径 + `.ts` 扩展名」：`dsh-text-highlight/contract.ts` 13 处、`dsh-resize/index.ts` 7 处、`dsh-fs-address/kind.ts` 7 处、`dsh-preview-viewers/formats.ts` 6 处、`dsh-text-languages/index.ts` 5 处。`dsh-slash-commands/src/index.ts` 的 `node:child_process` 仍在 `runHelper` 内 `await import()`，不放在模块顶层（`const { spawn } = await import("node:child_process")`）。

## 错误处理

**模式：**
- 校验函数返回 `T | null`，绝不抛（`normalizeSceneEntry`：一个畸形场景不能拖累其余 33 个）
- 配置/存储读取 try-catch 静默回退默认值，注释说明为何不值一条 console error（`packages/dsh-client-ui-skin-ascii-rest/src/client/store.ts` 的 `readRaw`）
- 不可恢复的契约违背才抛 Error，消息带 `ascii-rest:` 前缀（`packages/dsh-client-ui-skin-ascii-rest/src/client/loader.ts` 的 `getLoader`、同目录 `scenes.ts` 的 shape check）
- 副作用函数永不 reject：`runHelper`（`packages/dsh-slash-commands/src/index.ts`）把 ENOENT 折成哨兵值 `MISSING_TOOL = -2`、超时与异常折成 1，调用方只判是否 0；`src/clipboard.ts` 的 `runSafely` 再兜一层
- 只有「装了却完全不可用」才抛：`/copy` 在 `tuiPluginHost` 与 `commands` 两条注册路径都缺席时抛 Error（`command.ts`），静默失效比启动期报错更难诊断
- 错误前缀跟着包名走：`ascii-rest:` 之外有 `dsh-better:`（5 处）、`dsh-chat-search:`（4 处）、`dsh-preview-more:`（3 处）、`dsh-fs-explorer:`、`dsh-git-explorer:`、`dsh-preview-viewers:` 的同类前缀；局部通道用自己的前缀——`bookmarks:` 标文件工作台的书签支路、`annotate:` 标注批注支路，`/copy cannot register: …` 与 `/rename cannot register: …` 只在两条注册路径都缺席时抛
- 地址类判定不抛：`packages/dsh-fs-address/src/kind.ts` 的 `targetKindOf` 把「路径不存在」与「断链指向的目标不存在」折成同一个 `missing`，两者需要同一套恢复动作，拆开会逼每个界面自己发明第二个空状态
- 包装别人的契约时照原样抛：`packages/dsh-slash-commands/src/client/clipboard-shim.ts` 的 `writeBounded` 自身永不 reject（返回 boolean），但重新装回 `navigator.clipboard.writeText` 的那层包装在两条路径都失败时仍 `throw new Error("clipboard write failed")`——调用方 await 的是平台契约，只能收到 reject，插件不能在接缝上换语义

## 共享 DOM 接缝

跨包共享的宿主 DOM 面（`[data-conversation-tabs]`、`[data-shortcut-modal="settings"]` 这类稳定数据属性）不是任何单包的私有领地。给这类接缝**新增契约**（盖戳：`data-dsh-better-tab-hidden` 隐藏标记、行内 `style.order` 位次戳）之前，先仓库级 grep 接缝标记列全消费者清单，逐个判寻址方式：位次寻址（数 DOM 顺序或 flex 位次）受新戳影响，label 寻址（按文本匹配）免疫。判据实例：dsh-better 的 Tab 管理给按钮盖 `style.order` 只改视觉位次，`dsh-workbench-core` 的 `listViewTabs` 曾按 DOM 顺序给数字键定位次，重排后 `⌘2` 与所见 2 号位错位——而当时 `view-switcher.ts` 里已存在对 `data-dsh-better-tab-hidden` 的具名引用，seam 已有跨包消费者是明牌信号。配套纪律：戳的语义在消费者侧同步定义（排序必须稳定、无戳回落原序，两个包互不 import，契约具名引用并注明「DOM contract, not a code one」）；位次寻址的消费者必须补「带新戳」的用例，两包测试各自闭环拦不住集成缝断裂。

同一类接缝还有按键归属声明 `data-page-keys`：`own` 把整族页键（含修饰变体）交给容器自己（终端），`bare` 只让出无修饰的那一下（文件树、Git 两栏、命令面板、PR 清单、测试看板与对话内搜索的行光标）。实测 9 个包的 13 个 `src` 文件声明它，消费者 `dsh-better-keybindings` 在 window 捕获阶段按声明分流——新增这类属性同样要先列全消费者。

## 日志

无日志框架。原则：损坏数据不值得每次页面加载刷错误；告警是调用方的责任。宿主侧插件走注入的 `ctx.logger`（实测 11 个 `src` 文件读它；服务声明为全可选 `logger?: { info?; warn? }`，调用处统一 `ctx.logger?.info?.(…)`）；`dsh-slash-commands` 的客户端半边（`src/client/`）一句不写——它在页面里，失败要变成可见的状态（剪贴板兜底、设置行的拒绝理由），而不是控制台里的一行。`console` 仍是客户端半边最常见的出口：全仓 `src/` 下 `console.warn` 21 处、`console.info` 6 处、`console.error` 2 处、`console.log` 1 处，分布在 18 个文件，多半是 `entry.ts` 的挂载守卫与懒分块失败路径；皮肤包有 5 处 `warn(...)` 出口（场景加载失败、场景停止绘制、无场景时开面板、调参面板加载失败、开屏失败），加 `src/client/app.ts` 里那条底层 `console.warn` 包装，后者带一条 `// eslint-disable-next-line no-console` 注释说明为何无 logger 时仍需出声——仓内并无 ESLint 配置，全仓 14 条 `eslint-disable-next-line` 都没有 linter 在读：`react-hooks/exhaustive-deps` 8 条（文件工作台 `preview-pane.tsx` 4、`annotate.tsx` 1、其测试 1、`dsh-fs-markdown` 的编辑器分块 2）、`no-console` 1 条、`n/no-sync` 1 条（`packages/ascii-rest-scenes/scripts/generate-catalog.mjs`）、`require-await` 1 条（`packages/dsh-arch/test/render-watch.test.ts`），余 3 条在 `lib/` 产物与测试数据里。

## 注释

本仓库最显著的风格特征：**文件头注释解释架构决策与隐含假设，而非做了什么**。范本：
- `packages/dsh-client-ui-skin-ascii-rest/src/mount.ts` 头部：为何 vendored 而非 import（避免 240 件懒加载表进 bundle）
- `packages/dsh-client-ui-skin-ascii-rest/scripts/build.mjs` 的 `wrap`：为何禁止缩进（模板字面量污染事故）
- `packages/dsh-client-ui-skin-ascii-rest/test/bundle.test.ts`：注释直接记录回归事故机理（token 死循环 100% CPU），另用一段注释写清「不重排缩进」的四个垃圾列事故
- `packages/dsh-session-activity/test/bundle.test.ts` 头部：把「产物入库、构建期全都静默失败」这一前提写清楚，再逐个交代 id 漂移、工厂返回错对象、样式表没挂三档失败
- `packages/dsh-chat-search/test/manifest.test.ts` 头部：列出宿主挂载期真正读的字段，并说明为什么这些断言同时是「`lib/` 是否过期」的唯一守卫
- `packages/dsh-slash-commands/src/index.ts`：为何注册延后一个宏任务（`tuiPluginHost` 在 apply 时缺席、约 250ms 后才挂上）
- `packages/dsh-slash-commands/src/clipboard.ts`：三路并发的理由（tmux buffer 不动系统剪贴板，OSC 52 可能被终端吞掉）
- `packages/dsh-slash-commands/src/history.ts`：`user/message` 不自带 turn，归属由最近一次 `turn/start` / `step/start` 决定
- `packages/dsh-fs-address/src/kind.ts`：为何把「不存在」与「断链」合并成 `missing`（少一个空状态）
- TSDoc 用于导出 API 的契约细节（`packages/ascii-rest-scenes/src/options.ts` 每个 setting 的语义与取值域）

**文件头覆盖率（2026-11-26 实测，口径：`packages/*/src` 下 708 个 `.ts`/`.tsx`，不含 `.d.ts` 与 `.test.*`，取文件起始注释块的语言）：** 664 份英文头、19 份中文头、25 份无头，覆盖率 96.5%。无头的 25 份集中在后加的纯逻辑包（`dsh-resize` 6、`dsh-repo-tasks` 5、`dsh-fs-address` 4，其余散在 `dsh-command-panel` 3、`dsh-fs-explorer` 2、`dsh-slash-commands` 2 与皮肤包、`dsh-fav-explorer` 各 1），形态多是 34–145 行的纯函数模块与 `export *` 的 barrel（`dsh-fs-address/src/index.ts`、`dsh-resize/src/index.ts`），它们用行内注释代替文件头。

**注释语言（2026-11-26 实测）：** `src/` 的文件头仍以英文为主（664/708），中文头的 19 份是新增部分——`dsh-better` 7 份（技能别名、继续按钮、焦点、链接悬浮、重载、输入法、工作流目录）、`dsh-workbench-core` 3 份（会话标签、分区、数字键）、`dsh-slash-commands` 3 份（顿号折叠、其监听器、归档贡献）、`dsh-testboard` / `dsh-review-map` / `dsh-turn-clock` / `dsh-session-timing` / `dsh-wakeup` 各 1–2 份（这份统计早于 dsh-pr-explorer 退役，它的文件已随对比模式迁入 dsh-git-explorer）。测试侧三档：
- 中文文件头 10 份：`dsh-better-keybindings` 5、`dsh-better` 4、`dsh-slash-commands` 1
- 英文文件头 408 份（皮肤包、`dsh-fs-explorer`、`dsh-git-explorer`、`dsh-testboard` 等）
- 完全不写文件头 165 份（`ascii-rest-scenes` 4/4、`dsh-repo-tasks` 的 13 份同置测试、多数纯算术小用例）
- 测试标题以英文为主：10353 条 `it`/`describe` 标题里 47 条含中文（0.45%），集中在 `dsh-repo-tasks` 25 条、`dsh-fs-markdown` 11 条、`dsh-slash-commands` 10 条；中文仍主要出现在断言里的业务文案（`/rename` 的成功消息、`/resume` 的「范围」「全部会话」标签）与中文内联注释。

## 函数设计

**尺寸：** 单一职责为准（团队约定的阈是 500 行，超过就考虑拆分，见 Agents.md）；但客户端视图层已经普遍越过这条线：实测 78 个 `src` 文件超过 500 行、20 个超过 1000 行，最长的是 `dsh-fs-explorer/src/client/view.tsx` 3050 行、`dsh-command-panel/src/client/runtime.ts` 2357 行、`dsh-fs-explorer/src/client/preview-pane.tsx` 2028 行、`dsh-better/src/client/entry.ts` 1873 行、`dsh-git-explorer/src/client/view.tsx` 1845 行，各管一件事但体量大；纯逻辑层仍守得住，`dsh-fs-address` 最大的文件 79 行、`dsh-text-highlight` 169 行、`dsh-resize` 445 行，都还在 500 以内
**参数：** 多于三个收拢为 options 对象（`MountOptions`、`PaperifyOptions`、`CoverOptions`、`AppDeps`、`OverlayDeps`、`ClipboardDeps`）
**返回值：** 需要清理的返回卸载函数（`dsh-jump` 的 `apply()` 返回 teardown、`registerCopyCommand` 返回 disposer）；需额外控制的返回「函数 + 附加方法」的 Handle 形状（`MountHandle`、`JumpApp`）

## 模块设计

**导出：** 每个有 `package.json` 的包都有自己的 `src/index.ts`（38 个，实测 38 份包清单）；每模块精确命名导出。运行期 default export 出现在 55 个源文件：客户端半边入口 `src/client/entry.ts` 26 个（形状是 `{ name, inject, apply }` 的 `clientPlugin`）、宿主半边 `src/index.ts` 11 个（Cordis 插件对象）、其余 18 个在懒分块与宿主辅助模块。构建脚本的工厂以 `module.exports.default ?? module.exports` 取插件对象（`vendor.d.ts` 里的 `export default` 只是外部模块的环境声明，不是本仓导出的模块）。
**Barrel：** 六个无 `lib/` 的源码包把 `src/index.ts` 当 barrel（`ascii-rest-scenes` 的纯逻辑出口、`dsh-fs-address` 与 `dsh-resize` 的 `export *` 逐模块再导出），同时用 `exports` 暴露逐文件子路径供消费方精确取用；出 `lib/` 的包 `src/index.ts` 是宿主半边入口而不是 barrel，客户端半边另走 `src/client/entry.ts`；`dsh-slash-commands` 单文件 `src/index.ts` 直接导出 `apply` 与供测试用的 `runHelper`。
**纯逻辑与副作用切分：** 两处新代码把副作用外提成注入参数，同一份逻辑在无浏览器、无终端的环境里可直接跑：
- `dsh-jump`：`keys.ts` 收纯数据形状的 `KeyEventLike`（不碰 DOM Event），`hints.ts` 把候选查询、可见性判定、矩形全部经参数传入，只有 `app.ts` 与 `overlay.ts` 触 DOM；`createApp` 留 `window` 与 `isVisible` 两个注入点
- `dsh-slash-commands`：`clipboard.ts` 把 `exec`/`write` 收进 `ClipboardDeps`，`command.ts` 再收进 `ClipboardEffects` 且与「激活上下文」分成两个参数（宿主校验 Cordis 激活标记，合成对象会被拒），真实实现（`spawn` + `process.stdout.write`）只留在 `src/index.ts`；客户端半边的 `clipboard-shim.ts` 把 `scheduler`（`setTimeout`/`clearTimeout`）与 `fallback` 收进 `WriteBoundedDeps`，`resume-command.ts` 把 `commandUi`/`sessions`/`workspaces`/`uiWorkspace` 收成 `ResumeWiringContext` 的字段

**纯状态机与视图分离（`dsh-jump` 的设置行是范本）：** 一次交互的全部规则先落成一个不依赖渲染器的状态机，视图只做投影——
- `client/settings-controller.ts`（129 行）持有「进入录制 / 提交 / 拒绝后重试 / Esc 取消 / 恢复默认（整体或单个动作）」全部规则，输出 `BindingRowState`；`client/settings-page.ts`（284 行）只把该状态转成 `createElement` 树，不含判断
- 状态机的事实来源是 `client/bindings.ts` 的纯函数（`bindingIssue`、`matchesBinding`、`normalizeBinding`），录键器 `client/recorder.ts` 与运行时匹配共用同一套校验——两边若各写一份，设置页会存下一个运行时永远认不出的键
- 跨模块的组合单独成层：`client/runtime.ts` 把 store、监听器与设置行拼在一起，专门为了让「两半必须共享同一个 store」这件事可被直接测试；`entry.ts` 只把真实 Cordis 上下文与 loader 的 `require` 适配上去
- 测试替身同样按注入点供给：`RuntimeDeps` 留 `store`/`window`/`document` 三个可选注入位（jsdom 里 `globalThis` 既不是 window 也没有 document），`RowReact` 只声明组件真正用到的四个 React API

**宿主平台的依赖走注入而非 import：** React 是宿主种下的平台模块，任何包都不把它写进 `dependencies`（实测 38 份包清单里的 react 只在 devDependencies）。`dsh-jump` 的设置行从 loader 工厂拿到的 `require` 解析出 React，并且只接受四个 API（`createElement`、`useEffect`、`useRef`、`useSyncExternalStore`）——缺一个就当作宿主没提供 React，跳过设置行但保留导航。类型侧同理：皮肤包的 `page.ts` 只 `import type { ReactNode } from "react"`，运行期一次都不 import。

**跨包边界：** 皮肤只 import `ascii-rest-scenes` 包名与 `ascii.rest/pieces/<id>` 子路径（`vendor.d.ts` 提供声明）。内部源码包之间一律经 `workspace:*` 依赖 + `exports` 子路径消费，且都在**构建期**打进消费方自己的 chunk，不发独立运行包：`dsh-resize` 被 6 个消费包引用（`dsh-fs-explorer`、`dsh-fs-markdown`、`dsh-git-explorer`、`dsh-pr-review`、`dsh-term-dock`、`dsh-testboard`）、`dsh-text-highlight` 被 3 个（`dsh-fs-explorer`、`dsh-pr-review`、`dsh-review-map`）、`dsh-text-languages` 被 5 个（`dsh-fs-explorer`、`dsh-fs-markdown`、`dsh-pr-review`、`dsh-review-map`、`dsh-text-highlight`）、`dsh-fs-address` 被 2 个（`dsh-fs-explorer`、`dsh-preview-more`）、`dsh-preview-viewers` 被 3 个（`dsh-command-panel`、`dsh-fs-explorer`、`dsh-preview-more`）。三个最早的 web 类包（`dsh-jump`、`dsh-better-keybindings`、`dsh-slash-commands`）仍互不 import，且都没有运行期依赖（`dsh-jump` 与 `dsh-better-keybindings` 无 `dependencies` 字段，`dsh-slash-commands` 的宿主面只用 Node 内置模块）。
