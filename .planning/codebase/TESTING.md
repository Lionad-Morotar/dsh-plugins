# 测试模式（Testing Patterns）

更新: 2026-11-27

## 测试框架

**运行器：**
- vitest ^3.2.0（根 `package.json` devDependencies 声明，全仓唯一的测试运行器）
- 配置：36 份 `vitest.config.ts`（`dsh-pg-console` 两份），`ascii-rest-scenes`、`dsh-bash-guard`、`dsh-wakeup` 零配置走 vitest 默认（node 环境、默认 include 仍能命中 `test/*.test.ts`），`dsh-jump` 与 `dsh-notify-me` 是 submodule 不计入。变体（2026-11-27 逐份读取）：35 份 `environment: "node"`、1 份 `jsdom`（`dsh-workspace-open-local`，它读 `localStorage`）；include 面 24 份只收 `test/**/*.test.ts`、8 份加收 `test/**/*.test.tsx`、1 份写 `test/**/*.test.{ts,tsx}`（`dsh-fs-markdown`）、1 份只收 `src/**/*.test.ts`（`dsh-repo-tasks` 的同置测试）。三份配了 `setupFiles`：`dsh-arch` 的 `test/setup.ts`（把 Node 26 那个未初始化的 `localStorage` 全局换成 jsdom 的实例）、`dsh-fs-explorer` 的 `test/setup-dom.ts`、`dsh-preview-viewers` 的 `test/support/pdf-globals.ts`（pdf.js 在模块体求值期就碰浏览器全局，早于任何测试文件装桩）。`dsh-testboard` 与 `dsh-pg-console` 各设 `testTimeout: 15_000`（同一份视图套件在整仓并行跑时事件循环被别的包共享，15s 防调度噪声变红板）；`dsh-pg-console` 另有 `vitest.sandbox.config.ts` 只收 `test/sandbox/**`（真容器档，`pnpm test` 不含它）；`dsh-preview-viewers` 还有两条 `resolve.alias` 把 `virtual:pdf-worker` / `virtual:draco-assets` 指到 `test/support/` 的桩

**断言库：** vitest 内置 expect

**运行命令：**
```bash
pnpm test                                 # 根：pnpm -r test，递归全部包
pnpm --filter dsh-fs-explorer test        # 仅单包
pnpm build                                # pnpm -r build：lib/ 入库，改 src 后先跑
pnpm typecheck                            # pnpm -r typecheck，每包 tsc 严格检查（质量门之二）
```
其中 31 个包的 `test` 是裸 `vitest run`，6 个包是 `node scripts/build.mjs --check && vitest run`（`dsh-archive-landing`、`dsh-fs-explorer`、`dsh-fs-markdown`、`dsh-preview-more`、`dsh-review-map`、`dsh-pg-console`）——这几个包的测试先从构建脚本的 `--check` 过一遍产物一致性，再跑用例。`packages/dsh-jump` 与 `packages/dsh-notify-me` 是 submodule，未初始化时目录为空，`pnpm -r` 自动跳过。`dsh-pg-console` 另有 `test:sandbox`（`node scripts/sandbox.mjs`）跑需要 Docker 的 `test/sandbox/**`，不进默认 `pnpm test`。

**本机的全局提交钩子会拖住真 git 套件：** 全局 `core.hooksPath` 指向 `~/.config/git/hooks`（`commit-msg` 会去读会话转录），`commit.gpgsign` 又是真。测试里临时 `git init` 的仓库继承这两项，`git commit` 会在钩子里停住（实测残留进程挂起一个半小时，后续同仓测试跟着等锁）。跑全量时用 env 覆盖关掉，不改任何配置文件：

```bash
GIT_CONFIG_COUNT=2 GIT_CONFIG_KEY_0=hooks.readcheck GIT_CONFIG_VALUE_0=false \
GIT_CONFIG_KEY_1=commit.gpgsign GIT_CONFIG_VALUE_1=false pnpm -r --no-bail run test
```

**实测规模（2026-11-27 静态清点加全量实跑）：**
- 口径说明：文件数取 `git ls-tree -r --name-only HEAD packages` 过滤 `*.test.ts` / `*.test.tsx`；用例数是对 `it(` / `test(` 调用点的正则清点，不是 vitest 的 `numTotalTests`。「用例数」两处口径并存：调用点清点是静态规模，包级读数是 `pnpm -r --no-bail run test` 的实跑结果（本轮全量 9293 例通过，`dsh-fs-markdown` 因既有构建预算红未跑）
- 673 个测试文件（617 个 `.test.ts` + 56 个 `.test.tsx`），其中 660 份在 `test/` 目录里（36 个包各有 `test/`），13 份与源码同置在 `dsh-repo-tasks/src` 下
- 9444 个用例调用点、1999 个 `describe`
- 过百用例的 17 个包（文件数 / 用例数，用例数为 2026-11-27 全量实跑）：`dsh-fs-explorer` 97/1459、`dsh-better` 62/1190、`dsh-git-explorer` 76/1105、`dsh-pg-console` 76/732、`dsh-testboard` 26/622、`dsh-command-panel` 25/543、`dsh-review-map` 27/431、`dsh-pr-review` 22/431、`dsh-arch` 25/323、`dsh-slash-commands` 21/249、`dsh-chat-search` 7/210、`dsh-better-keybindings` 9/206、`dsh-repo-tasks` 13/191、`dsh-workbench-core` 18/173、`dsh-preview-viewers` 20/148、`dsh-term-dock` 21/146、`dsh-session-activity` 6/119
- 90 上下三包：`dsh-client-ui-skin-ascii-rest` 9/91、`ascii-rest-scenes` 5/90、`dsh-text-languages` 3/91
- 其余 16 包（10–77 用例）：`dsh-time-reminder` 6/77、`dsh-more-config` 8/62、`dsh-repo-harness` 7/58、`dsh-preview-more` 7/54、`dsh-fav-explorer` 10/50、`dsh-turn-clock` 5/45、`dsh-session-timing` 4/44、`dsh-resize` 5/39、`dsh-archive-landing` 3/36、`dsh-bash-guard` 2/35、`dsh-session-interruption` 4/32、`dsh-workspace-open-local` 4/31、`dsh-fs-address` 6/27、`dsh-wakeup` 3/25、`dsh-text-highlight` 4/22、`dsh-blank-new-chat` 2/10
- 口径提醒：`dsh-jump` 的 12 文件 167 用例（旧基线曾计入本仓）现在属于独立仓库，只有 submodule 初始化后才随 `pnpm -r test` 一起跑；本仓 HEAD 的 673 文件不包含它

## 测试文件组织

**位置：** 集中式 `test/` 目录，与 `src/` 分离（非共置）；唯一例外是 `dsh-repo-tasks`——13 份测试与源码同置在 `src/{client,host}/` 与 `src/shared.test.ts`，它的 `vitest.config.ts` 的 include 也相应是 `src/**/*.test.ts`
**命名：** `<被测模块名>.test.ts`，与源文件一一对应（`src/palette.ts` ↔ `test/palette.test.ts`；`dsh-slash-commands` 的 `src/clipboard.ts` ↔ `test/clipboard.test.ts`）；挂载 React 的视图用例用 `.test.tsx`（实测 55 份，`dsh-git-explorer`、`dsh-fs-explorer`、`dsh-testboard`、`dsh-pg-console` 最多）
**三类例外：** 构建产物与清单契约不对应单个源文件——`test/bundle.test.ts` 测 `lib/` 的交付形状，15 个包各一份、`dsh-fav-explorer` 拆成 `test/client-bundle.test.ts` 与 `test/host-bundle.test.ts` 两份；`test/manifest.test.ts` 测清单与导出的一致性，只有 `dsh-chat-search`（88 行）与 `dsh-slash-commands`（51 行）有；`test/helper.test.ts` 则按被测函数命名，对应 `dsh-slash-commands/src/index.ts` 里的 `runHelper`。客户端入口另有自己的契约文件（`*entry*.test.ts`，如 `dsh-slash-commands/test/client-entry.test.ts`）
**多文件对一模块：** 视图层普遍按面板拆文件——`dsh-fs-explorer` 95 份测试对 74 个源文件（`view` / `preview-pane` / `tree` / `annotate` 各自成组）、`dsh-git-explorer` 76 份（`changes-*`、`actions-*`、`commit-*`、`compare-*` 前缀成族）、`dsh-better` 62 份（每个功能面一个文件）；`dsh-repo-tasks` 的 13 份是另一路——一份对 13 个逻辑模块（`api`、`pinned`、`search`、`tree`、`trigger-label`、`local-tasks`、`log-reader`、`reaper`、`registry`、`routes`、`scripts`、`spawn`、`shared`），视图与 barrel 不在此列

## 测试结构

**套件组织（实测范本，`packages/dsh-session-activity/test/bundle.test.ts`）：**
```typescript
describe("client bundle", () => {
  it("registers under the package name and hands back the plugin object", () => { /* … */ });
  it("mounts a stylesheet that colours a workspace, its icons and the session rows on their own clocks", () => { /* … */ });
  it("mounts nothing when the config disables it", () => { /* … */ });
  it("does not bundle a second React or any node builtin", () => { /* … */ });
});
```
`describe` 用小写英文短句描述行为主体（`the tuning panel`、`client bundle`、`createApp wiring`、`viewport filter`、`the /copy command`），`it` 用完整行为断言句；文件头注释交代这条套件在守什么失败模式。

**包间差异：** 旧结论「所有 `describe` 与 `it` 标题都是英文」已不成立——实测 10353 条标题里 47 条含中文（0.45%），集中在 `dsh-repo-tasks` 25 条、`dsh-fs-markdown` 11 条、`dsh-slash-commands` 10 条，其余 10306 条仍是英文。句式偏好也分化：`dsh-jump` 爱把前置条件塞进标题、用冒号切开两段（`Cmd+H activates on capture: badges appear, stroke is eaten before bubble listeners`、`focus mode (Cmd+U)`），`dsh-slash-commands` 偏短名词短语（`activation`、`exit`、`the /copy command`），`dsh-repo-tasks` 用中文写行为句；注释语言的分裂见 CONVENTIONS.md 的注释一节。

**模式：**
- 纯逻辑测试无 setup：直接导入纯函数跑断言（`ascii-rest-scenes` 全部；`dsh-slash-commands` 的 arguments / history / clipboard / command / resume；`dsh-resize`、`dsh-fs-address`、`dsh-text-highlight` 三个源码包全部）
- DOM 测试两档并存：**按文件声明**是主流——`// @vitest-environment jsdom` 文件指令出现在 19 个包的 141 份用例里（`dsh-fs-explorer` 42、`dsh-git-explorer` 34、`dsh-arch` 12、`dsh-review-map` 10），全局仍是 node，套件只在自己那层装 window；**手工建 jsdom** 是另一档，21 份用例自己 `new JSDOM()`（皮肤包 7、`dsh-command-panel` 5、`dsh-chat-search` 4、`dsh-better-keybindings` 3、`dsh-preview-viewers` 与 `dsh-slash-commands` 各 1）——`dsh-jump`（submodule）同样是这一档，皮肤包与它的配置里都写了理由：vitest 自带 jsdom 会装出第二个 window，bundle IIFE 会认错对象
- 浏览器侧代码也可以完全不碰 jsdom：`dsh-slash-commands` 的客户端半边（`resume.ts`、`resume-command.ts`、`clipboard-shim.ts`、`entry.ts`）把协作者全设计成可注入的假对象——假 `commandUi` / `sessions` / `workspaces` / `uiWorkspace`、手摇 scheduler、假 document——所以 `/resume` 的行集与切换语义、剪贴板的预算与兜底都能在 node 环境直接断言
- 顶层实例的代价值得记一笔：`dsh-jump/test/runtime.test.ts` 把 jsdom 挂在模块作用域后，`entry.test.ts` 更狠——用 `Object.defineProperty` 覆写 `globalThis.document`、`navigator`、`addEventListener`/`removeEventListener`，再用顶层 `await import()` 加载 `entry.ts`，因为 entry 在模块作用域读 `globalThis.document`。这条路径是「不给入口加测试专用注入点」的代价，注释里写明了理由
- jsdom 无布局引擎：`dsh-jump` 给每个元素装 `getBoundingClientRect` 桩（`place()` 小工厂），可见性判定由 `isVisible` 注入；皮肤包侧 `surface.test.ts` 装 ResizeObserver / IntersectionObserver / matchMedia 桩；新包的视图用例改成「断言调用与状态，不断言几何」（`dsh-better` 的配置注释写明：真实 document 只会多一个要推理的布局引擎）

## Mock

**框架：** vitest 的 vi
**用例分布：** 皮肤包 `gui.test.ts`（假 React 与 DOM 桩）；`dsh-jump/test/app.test.ts`（`vi.fn()` 记录冒泡泄漏、`vi.spyOn` 检查监听器增删）、`settings-controller.test.ts`（`vi.fn()` 当订阅者，断言状态机每次 emit 的内容）、`store.test.ts`（5 处 `vi.fn()` 当订阅者，配一个三方法全抛的存储替身验隐私模式容错）、`entry.test.ts`（`vi.fn()` 当 teardown 计数器）、`settings-page.test.ts`（用假 React 渲染后断言每模式一行的键帽、各自的恢复按钮与拒绝播报）；`dsh-slash-commands/test/clipboard.test.ts` 与 `command.test.ts`（`vi.fn()` 当 recorder，记录 shell-out、原始写入与宿主注册调用）；`client-entry.test.ts`（`vi.fn()` 记录 `commandUi.register` 的贡献与 `effect` 的标签）、`clipboard-browser.test.ts`（`vi.fn()` 当兜底与宿主方法）；新包则多用手写替身与真实临时资源而非 spy——`dsh-fav-explorer` 的 `host-store.test.ts` 用 `mkdtemp` 造临时目录并起真 `Context`、`dsh-testboard` 用手摇轮询驱动看板、`dsh-repo-tasks` 的 `spawn.test.ts` 把平台与 argv 拼装抽成可注入参数，明确「真实 spawn 不进单测，detached 子进程会比 vitest 活得久」
**时钟：** 24 个用例文件用 `vi.useFakeTimers()` 推时间（`dsh-better` 7、`dsh-git-explorer` 4、`dsh-archive-landing`、`dsh-better-keybindings`、`dsh-command-panel` 各 2，其余 7 包各 1），不真等毫秒
**范本：** loader stub——`installLoader`（皮肤包 `src/client/loader.ts`）注入假的 require，测分块契约不碰网络
**必须 mock：** 模块加载器（`LoaderRequire`）、Storage（注入 map 后端）、终端副作用（`exec`/`write` 注入 recorder）
**不 mock：** 纯逻辑层（真跑）；localStorage 用注入假 Storage 而非 mock 全局；`dsh-slash-commands` 的 helper 超时用例故意跑真进程（见下）

## 夹具与工厂

**模式：** 就地字面量 + 小工厂函数；共享夹具只在确实被多文件复用时进 `test/support/` 与 `test/helpers/`：
- 皮肤包：`gui.test.ts` 自建 SceneEntry/SceneModule 形状对象
- `dsh-jump`：`place()` 装矩形桩、`buttons(n)` 批量造可见候选、`key()` 造 `KeyEventLike` 字面量；新增四套——内存存储工厂（`store.test.ts` 的 `memoryStorage(seed)`、`settings-controller.test.ts` / `settings-page.test.ts` / `runtime.test.ts` 的 `memory()`、`entry.test.ts` 的 `memoryStorage()`，四处各写一份、不共享，因为各自只关心自己那一两个方法）、`event(over)`（造 `RecordedEvent` 字面量，`bindings` 与 `recorder` 两份各自带一份 `Mods` 别名，配 `MAC = createDefaultBindings("macos")`）、`node()` + `fakeReact()` + `chords()` + `textOf()`（假 React 的 `createElement` 把结果摊平成 `{type, props, children}` 树，再靠 `chords()` 递归捞出按钮、`textOf()` 拼文本，用于设置页渲染）、`el(tag, attrs)`（现造元素并挂到 body，用于目标分类）
- `dsh-slash-commands`：`harness()` 造 exec/write recorder、`host()` 造最小上下文与 toast 记录、`sessionWith(turns)` + `assistant()` / `user()` 造会话日志；客户端半边另有两套：`client-entry.test.ts` 的 `context()` 造带 `effect` 记录的最小上下文，`clipboard-browser.test.ts` 的 `manualScheduler()`（手摇定时器，`fire()` 才触发回调）、`deferred()`（永不结算的 promise 替身）与 `Page` 假剪贴板
- 共享桩目录：`dsh-preview-viewers/test/support/` 5 份（pdf worker 与 draco 资产桩、pdf 全局、three-mf、由配置 `resolve.alias` 挂上）、`dsh-preview-more/test/support/react-stub.ts`、`dsh-term-dock/test/support/fake-terminal-view.ts`、`dsh-repo-harness/test/helpers/real-git.ts`（用 `mkdtempSync` 造一次性 Git 仓库，并把 Harness 的 subprocess 形状实现成 `execFileSync` 适配器）；`dsh-arch` 与 `dsh-fs-explorer` 的全局桩放在 `test/setup.ts` / `test/setup-dom.ts` 由配置预载

会话日志夹具按真实事件形状手写（`turn/start` 先行、`user/message` 不带 turn），注释直接标出 `source.kind` 这类判据。

## 覆盖率

**要求：** 无强制阈值。全仓没有任何包声明 coverage 相关脚本或依赖（`@vitest/coverage-v8` 不在根与包 devDependencies，实测 `package.json` 里没有 coverage 条目）。查看：`pnpm --filter <pkg> exec vitest run --coverage`，需临时装 `@vitest/coverage-v8` 才能出报告。

## 测试类型

**单元测试：** 主体。纯函数直接断言（palette 数学、cover 几何、归一化容错、`parseCopyInput` 语法、`collectTurns` 选择、`matchKey` 状态机、`resumeRows` 行集与 `switchTo` 派发、`dsh-fs-address` 的目标种类折叠、`dsh-resize` 的越界阻尼与键盘动作）
**集成测试：** 皮肤包 `test/bundle.test.ts`（576 行，仍是本仓库最重的产物集成用例）：读构建出的 lib/ 真文件，`node:vm` + jsdom 手工扮演模块加载器，验证 id 注册、apply/inject/boot 导出、token 层、body 属性；另有逐场景分块跑帧的用例
**交付形状测试（现已是主力形态）：** 16 个包有 `bundle` 形状用例，两档并存。真跑档居多——`dsh-session-activity/test/bundle.test.ts`（159 行）读 `lib/client.js`，套一个假 `window.__ModuleLoader__` 与假页面就地把工厂跑起来并挂载，断言 id、`inject`、样式表；`dsh-better`（420 行）、`dsh-pr-review`（310 行）、`dsh-archive-landing`（209 行）、`dsh-session-timing`（193 行）同构；`dsh-wakeup/test/bundle.test.ts` 反过来直接 `await import(lib/index.js)`，断言宿主半边的 `name`/`inject`/`apply`/`deliver`。纯文本档只剩少数小包——`dsh-better-keybindings/test/bundle.test.ts`（36 行）仍只扫 `lib/client.js` 的文本标记（ModuleLoader 包装、包名、`apply`、以及 `preventDefault` 与 `modify` 两个原语仍在，另断言产物不含 `node:`）。`dsh-chat-search/test/manifest.test.ts` 则不读产物文本而读清单与真实文件：断言 `main` 与 `exports["."]` 一致、patch 路径可解析、client bundle 不是裸 CJS，并把这些断言同时当作「`lib/` 是否过期」的守卫
**客户端契约测试（不起浏览器）：** `dsh-slash-commands/test/resume.test.ts`（27 用例）把行集构建、范围过滤、切换派发四段跑成纯函数断言；`test/resume-command.test.ts`（17 用例）对假 `ctx` 断言「打开时读快照而不是注册时读」「范围行重开弹层、会话行调 `openSession`」；`test/client-entry.test.ts`（5 用例）钉住插件对象形状与生命周期；`test/clipboard-browser.test.ts`（25 用例）用注入的 scheduler 与兜底测「必然结算」，含平台调用永不 settle 的病态分支
**真进程与真仓库：** `dsh-slash-commands/test/helper.test.ts` 用 `cat` / `sh -c "exit 3"` / 缺失程序名 / `sleep 30` 四个真进程验证退出码透传、ENOENT 折成 `MISSING_TOOL`、以及 `HELPER_TIMEOUT_MS` 上限；`dsh-git-explorer` 的 13 份用例经 `node:child_process` 调真 `git`（`test/real-repo.test.ts` 拿本仓库当只读样本，`hasGit` 缺席时跳过），`dsh-review-map` 3 份、`dsh-command-panel` / `dsh-fs-explorer` / `dsh-term-dock` 各 1 份同样调 `node:child_process`；`dsh-repo-harness/test/helpers/real-git.ts` 用临时目录造仓库。与之相对，`dsh-repo-tasks` 明确不在单测里起子进程
**E2E：** 未使用（根与包 devDependencies 里没有 playwright / puppeteer 之类的浏览器驱动，也没有终端会话录制）

## 常见模式

**异步：** 分块用 `require.async` 的 stub 返回 promise；帧渲染直接同步调 `Frame(t)`；`dsh-jump` 的 `apply()` 同步返回 teardown（测试断言 listeners 增删对称），`dsh-slash-commands` 宿主半的 `apply()` 返回 void 且注册延后一个宏任务，异步测试落在 `/copy` 的剪贴板分支与 `runHelper`；客户端半的 `apply()` 返回 void，但它注册的两个 `effect` 回调会同步执行并各自返回 disposer，剪贴板预算则用注入的 scheduler 手工推进时间，不等真实毫秒；轮询类（`dsh-testboard`、`dsh-fs-explorer`、`dsh-repo-harness`）统一用假定时器推进
**容错测试：** 喂畸形输入断言 null/默认值而非 throw（`options.test.ts`、`catalog.test.ts`、`store.test.ts` 的脏文档回落是常态）；存储层再加一档——`store.test.ts` 让 `getItem`/`setItem`/`removeItem` 全部抛异常，断言插件仍以默认值启动且写入不抛，因为隐私模式下的 localStorage 就是这样
**回归钉子：** 事故直接写成用例并注释机理（token 死循环、缩进污染分块、boot 交接曾不在模块顶层、`lib/` id 漂移与样式表未挂载），改 bug 必留测试
**构建产物即契约：** `lib/` 提交入库、profile 安装态不跑构建，于是「产物是否与 src 同步」本身成了被测对象，现在由两条互补机制守：五个大客户端包（`dsh-archive-landing`、`dsh-fs-explorer`、`dsh-fs-markdown`、`dsh-preview-more`、`dsh-review-map`）在 `test` 脚本前面串 `node scripts/build.mjs --check`，产物与源码不一致直接红，比断言文本更早更硬；其余包靠 `bundle.test.ts` 真跑工厂（能抓包装形状、id 漂移与入口交接错误，但不跑业务逻辑，逻辑层面的 src/lib 失同步照旧抓不到）或纯文本扫描（`dsh-better-keybindings` 36 行那一档）。`dsh-slash-commands` 的 `lib/index.js` 与 `lib/client.js` 现在有 `bundle` 与 `manifest` 两份用例兜底，但同样不覆盖业务逻辑，改完源码记得 build 这一条仍靠纪律（见 CONCERNS.md）。
