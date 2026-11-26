# 代码库关注点（Codebase Concerns）

更新: 2026-11-26

## 技术债

**`pnpm -r build` 重生成 `dsh-command-panel/lib/client.js` 的 minified 标识符漂移：**
- 现状：本机工具链下 root build 会把 `packages/dsh-command-panel/lib/client.js` 重写成与已提交产物 minified 标识符不同（实测仅 `Sr`→`br` 一类重命名、文件长度不变），与是否改动该包源码无关；`git checkout` 还原即可，但任何「root build 后顺手提交」的动作都会把这条漂移带进无关提交（2026-11-16 md-table-col-width run 两次实证）
- 影响：低——纯标识符重命名不改变行为；风险在流程：root build 后 `git status` 必见该文件脏，需人工甄别还原
- 修复路径：用与提交产物同版本的 esbuild 重建该包 lib 并入库，或给该包 build 加确定性输出配置

**~~市场索引把安装钉在一个旧提交上，而那个提交还没推到远端~~（已修复，pin 形态已废弃）：**
- 原状：`market/index.json` 三个 plugin 的 `source` 全是 `{"type":"git","commit":"6b3e04d88a…","path":"packages/<name>"}`，而仓库 HEAD 是 `2aea6ad`（实测 `git rev-parse HEAD`）。`git diff 6b3e04d..HEAD` 只动了 `market/`、`.planning/`、根 `README.md` 与 `packages/dsh-jump/README.md`，所以按旧 pin 装到的代码与 HEAD 功能等价，但索引的承诺已经落后一位
- 更硬的一条：`6b3e04d` 根本不在远端。`git merge-base --is-ancestor 6b3e04d origin/main` 为假，`origin/main` 停在 `e4598a1`（2026-10-20），本地领先 55 个提交；索引一旦被托管，陌生人拿到的是一个拉不到的 commit。`market/awesome/*.yml` 同病：三条条目的 `icon` 指向 `raw.githubusercontent.com/.../main/packages/*/assets/icon-180.png`，而 `git cat-file -e origin/main:packages/dsh-jump/assets/icon-180.png` 失败——这些 URL 今天返回 404
- 文件：`market/index.json`（三处 `commit`）、`market/awesome/*.yml`（三处 `icon`）、`scripts/build-market-index.mjs:49-51`（pin 直接取 `HEAD`）、`scripts/build-awesome-entry.mjs`
- 影响：高——这是对外发布承诺，不是内部整洁；失败发生在订阅方的机器上，且没有任何脚本在提交后自动重算（`build:market` 必须手动跑）
- 现态：索引已改为 npm source 并钉精确版本（HEAD 落盘：`versions[0].version` 是 `0.3.0`、`source: {"type":"npm"}`、`publishTimestamp` 取 registry 发布时间），`source` 里不再有 `commit` 字段，指向一个远端拉不到的提交这类失效形态从根上消失；仓库已转 public 且 `dsh-jump@0.3.0` 已发布，`market/awesome/Lionad-Morotar__dsh-jump.yml` 的 `icon` 已改指 dsh-jump 仓的 `main/assets/icon-180.png`（本轮 `curl` 实测 200）
- 残留：产物与远端的一致性仍靠人工跑 `build:market`，无 CI 兜底

**`check:market-index` 曾不读已提交的索引（已修复）：**
- 原状：`--check` 把索引在内存里重算一遍、用宿主 `parseMarketIndex` 复解、打印安装 spec，全程不读磁盘、无字节比较。同一条命令可以同时报「通过」与「产物是旧的」
- 实测过的失效形态：把 `market/index.json` 的 `plugins` 改成空数组，旧版 `--check` 仍以 0 退出
- 现态：`--check` 先读落盘文件交给官方解析器校验，再把落盘内容与全新构建结果逐字节比对，任一不符即非零退出；校验器加载失败也从 warning 改为硬失败
- 残留：过期索引仍需有人跑 `pnpm check:market-index` 才会被发现，仓库没有 CI，属流程缺口而非脚本缺口

**皮肤包的 `dshCompatibility` 是不可解析的字符串：**
- 现状：`packages/dsh-client-ui-skin-ascii-rest/skin.json:19` 是 `"dshCompatibility": "0.2.1rc2"`；同一个包的 `peerDependencies["@deepseek-ai/dsh"]` 是显式区间 `>=0.2.0-rc.2 <0.3.0-0`（该包没有 `engines.dsh` 字段，`git show HEAD:packages/dsh-client-ui-skin-ascii-rest/package.json` 实测）。同一件事两种写法
- 核实结论：这个字段不是 semver——`semver.valid("0.2.1rc2")` 返回 `null`（`0.2.1-rc.2` 才合法），所以它无法参与任何区间比较。宿主准入也不看它：皮肤管理器的 `evaluateSkinCompatibility` 只从 `peerDependencies` 里筛 `@deepseek-ai/dsh*` 的区间做 `satisfies`（`zRefs/dsh-plugins-collect/deep-whale/skin-manager/src/compatibility.ts:69-113`；本机安装的 `@smalltailqwq/dsh-client-ui-skin-deep-whale-manager@0.1.7` 里是同一份逻辑，`lib/index.js:942-960`），`dshCompatibility` 只落成一句展示文案（该包 `lib/client.js:1818-1820` 与 `:2195-2206` 的 `copy.compatibility(...)`）
- 为什么没有测试拦：`check-market-manifest.mjs` 的 `PUBLISHABLE` 只有 `dsh-jump`，皮肤包不在其中；皮肤的 `bundle.test.ts` 也不读 `skin.json`
- 影响：低——不会让安装失败，只会让设置页显示一句无法被程序验证的适配声明，并与真实 peer 区间各自漂移
- 修复路径：要么改成 `0.2.1-rc.2` 这种可解析形态（仍需人维护），要么从 `peerDependencies` 的区间派生展示文案，去掉独立字段

**~~三个包已摘掉 private，但仓库没有发布链路~~（已修复，范围收敛为单包）：**
- 原状：`dsh-jump`、`dsh-better-keybindings`、`dsh-slash-commands` 的 `package.json` 都无 `private` 字段，根 `package.json` 是 `"private": true` 的 monorepo；全仓没有 `.changeset/`、没有 `release` script、没有 `publishConfig`，`npm view dsh-jump version` 实测 404
- 原后果链：`scripts/build-market-index.mjs` 默认 `sourceMode = "git"`，只有显式 `--source npm` 才写 `{type:"npm"}`；而 npm 上根本没有这些包，所以索引能且只能用 git source。也就是说「可投稿」已经有产物，「可发布」还是空的：没有一条命令能把 `packages/*/package.json` 推上 registry
- 文件：`package.json`（根 scripts）、`packages/*/package.json`、`scripts/build-market-index.mjs:42-47`
- 影响：中——市场条目现在只能钉 commit，版本号 `0.1.0` 在索引里也只是个字符串而不是可解析的发布事实；一旦上游市场只接受 npm source，三个包就装不动
- 现态：范围收敛为单包。`dsh-jump` 已有 `publishConfig`（钉官方 registry）、根与包内两级 `release` 脚本，并已发布（当前 `0.3.0`，索引钉的就是这一版）；索引默认 `--source npm`，`publishTimestamp` 取自 registry。另两个包补了 `private: true`，由 `check-market-manifest.mjs` 的反向断言守住
- 残留：无 `.changeset/`，版本号仍手动规定；发布顺序写进了根 `README.md` 而非可执行脚本

**~~README 测试数字靠手维护，无防漂移机制~~（已修复，计数已从根 README 移除）：**
- 原状：`README.md` 开发段的 `pnpm test` 行曾写「五包递归，40 文件 529 用例」这类跨包求和，每加一个测试文件就得靠人发现后手改（从 `b1ceab6` 的「28 文件 324 用例」到 `842bb1f` 的「40 文件 529 用例」，这一行被改过 5 次）；同类漂移更早也出现过，根 README 曾写「23 个测试」，皮肤包 README 曾写「38 个用例」
- 现态：`e8db22cd`（2026-11-06）把该行改成「`pnpm test` # 所有包递归」，根 README 从此不承载任何计数；`grep "用例" README.md` 只剩包表里描述 testboard 的散文，计数口径归 `.planning/codebase/TESTING.md`
- 残留：皮肤包 README 仍自带一个数字（`packages/dsh-client-ui-skin-ascii-rest/README.md:58` 写「81 个用例」），它只覆盖本包、加用例时仍需手改

**~~根 package.json 的 react/@types/react 依赖语义模糊~~（已不成立）：**
- 原状：当时全仓对 react 的唯一引用是皮肤 `src/client/page.ts` 的 `import type { ReactNode }`，把 react ^19 放根 devDependencies 读起来像一笔历史遗留
- 现态：仓库内 103 个受版本控制的 `src/` 文件从 `"react"` 导入（口径：`git grep -l 'from "react"' -- 'packages/*/src/**' | wc -l`），根 devDependencies 的 react / @types/react 是这些包 typecheck 与 jsdom 测试的唯一来源，不再是「仅类型用」的模糊项
- 残留：无

**`runHelper` 的结算顺序有竞态，helper 快速非零退出时可能报 1 而不是真实退出码：**
- 问题：`Promise` 无论走 `close`（真实退出码）还是 `child.stdin` 的 `error`（统一按 1 结算）都算 settled。helper 在读完 stdin 之前就退出时，写入端拿到 EPIPE 与子进程 `close` 是两条竞速的路径，先到的那条定值。裸探针实测（`sh -c 'exit 3'` 连发 200 次）：`close` 先到 197 次、stdin `error` 先到 3 次，约 1.5% 的调用会把 3 报成 1；再在六个并发进程压满 CPU 的条件下各发 200 次，stdin `error` 先到的比例升到 0–1%，其余是 2 秒定时器兜底先到（子进程 `close` 事件被排到宏任务队尾，慢达 35s），所以精确退出码的断言在高负载下比平时更不稳
- 文件：`packages/dsh-slash-commands/src/index.ts`（`runHelper` 的 `finish` 与两个监听）、`test/helper.test.ts` 的「passes the helper's own non-zero status through」
- 影响：低但会红——对 `/copy` 无实际影响（调用方只区分 0 / 非 0，两条路径都是失败），但那条用例断言的是精确值 3，因此是全仓唯一的非确定性用例。2026-10-28 夜连跑四次 `pnpm test` 红两次（每次都是这一条，其余 514 条全绿）；隔离后重跑全部转绿：该文件单跑 1 次 + 连跑 12 次、整包 6 连跑，共 19 次无失败。红的那两次都发生在全量并发（皮肤包的 34 分块 vm 同时压 CPU）期间，符合上面的负载观察
- 修复路径：让 `close` 拥有最终裁决权——stdin 的 `error` 只记录不结算，或把它降级为定时器兜底；也可以在用例里改用不需要输完 stdin 就退出的 helper。属于代码改动，不在本次文档刷新范围内

**dsh-better-keybindings 的富文本路径依赖 `Selection.modify`，jsdom 无法覆盖：**
- 问题：富文本光标只能靠 `Selection.modify(alter, direction, granularity)` 移动——这是三家引擎内部用于 Home/End 的原语，也是唯一能正确处理 Lexical 节点树、bidi 与软换行的方案；但 jsdom 没有这个 API，单测里只能注入桩验证「调用参数正确」，无法验证「位移真的对」。文本框路径是纯字符串算术，可完整覆盖
- 文件：`packages/dsh-better-keybindings/src/client/caret.ts`、`test/app.test.ts`
- 影响：中——若浏览器行为变更或 modify 在某个引擎上语义不同，单测不会红。本轮用 playwright 在真实 Chromium 上做过人工验证（行边界、软换行、嵌套 span/br、Shift 扩选、Ctrl 跳到文档边界、光标可见性、聊天区不动），但这些验证不在 CI 里，也不覆盖 WebKit/Firefox
- 修复路径：若将来加 E2E 基建，把这条真机断言搬进去；在那之前改 `caret.ts` 的富文本分支必须手动跑一次真机

**dsh-better-keybindings 与宿主的耦合是 DOM 选择器，不是版本化契约：**
- 问题：插件认五组宿主 DOM 选择器：`[data-conversation-scroll]`（`src/client/app.ts:132` 的 `DEFAULT_EXCLUDE_SELECTOR`、`:142` 的 `DEFAULT_SCROLLPORT_SELECTOR`）、会话行 `[data-row-key], [role=tree] > [role=treeitem]`（`:154`）、页键白名单 `[data-page-keys]`（`:165`）、子 agent 面板 `[data-subagent-panel]`（`:166`）与「真正在屏上的弹层」`[data-shortcut-modal], [role="dialog"][aria-modal="true"]`（`:167`）。输入框不靠宿主属性，靠 `isContentEditable` / `contenteditable` 识别（`src/client/keys.ts`）。这些属性由宿主 UI 包输出，没有公开契约承诺它们存在
- 文件：`packages/dsh-better-keybindings/src/client/app.ts`、`src/client/keys.ts`
- 影响：中低——DSH 改任一属性名时，插件表现是「静默失效」或更糟：「补齐时开始动聊天区」。后者是本插件存在意义的反面，且不会有异常抛出来
- 修复路径：补齐逻辑已经「宁可不动」——排除选择器命不中时最多回到浏览器默认的 scroll-into-view，不会再制造新 bug；但要在 DSH 升级后连同真机验证一起复查这五组选择器，`README.md` 已写明这条依赖。会话滚动区的两个常量可经 `AppDeps.excludeSelector` / `scrollportSelector` 注入，测试里就是这么做的；其余四个是模块常量，宿主挪点只能改源码
- 备注：上一版文档写的「只认一个宿主属性」已过期，实际是五组

**TUI 的半屏翻页靠 profile 的 patchedDependencies，不在本仓受测：**
- 问题：dsh-tui 的页大小硬编码在 `lib/types/screens/Chat.js`（转录区 `viewport - 1`、帮助盖屏 `helpCoverViewportHeight - 2`）与 `lib/types/components/PromptInput.js`（`helpViewportHeight - 2`），没有任何配置面；它的插件快捷键注册又明确拒绝裸 PageUp/PageDown（必须带 ctrl/alt，且内置保留键一律拒收）。唯一落点是 `~/.dsh/profiles/dsh-tui` 的 `patchedDependencies`
- 文件：`~/.dsh/profiles/dsh-tui/patches/@deepseek-harness-tui__dsh-tui@0.17.0.patch`（不在本仓），由 `~/.dsh/profiles/dsh-tui/pnpm-workspace.yaml:6-7` 的 `patchedDependencies` 挂上
- 现状（实测）：profile 依赖已是 `@deepseek-harness-tui/dsh-tui` 0.17.0，补丁已生效——安装树里 `lib/types/screens/Chat.js:4656` 是 `Math.max(1, Math.round(viewport / 2))`，同文件帮助盖屏与 `PromptInput.js:2561` 也已换成半屏算式，共 3 处分页口径
- 影响：中——补丁按版本号命名，dsh-tui 一升级就会失配；pnpm 会报 patch 应用失败或静默跳过，而失配的表现是「翻页又变回整屏」，不会报错。本仓测试完全覆盖不到这一层
- 修复路径：升级 dsh-tui 后必须重新生成补丁（从 npm 取同版本 tarball、改三处、重算 diff），并在 TUI 里实际翻一页确认位移约为视口一半。补丁文件本身还把 `AssistantToolUseMessage.js` 的 `TEXT_BODY_MAX_LINES` 从 3 改成 0（折叠文本体不再截断），这一处与翻页无关，重做补丁时别丢

**无 lint/格式化基建：**
- 问题：全仓无 ESLint/Prettier/Biome/EditorConfig 配置（实测根目录），风格纯靠约定
- 文件：仓库根
- 影响：低——tsc strict 兜底了大部分问题；多人协作时格式噪音会进 diff
- 修复路径：若加，优先零配置工具（如 Biome），并与「只改 src 再 build」流程兼容

**~~对比取数提交预算用例的负载边界~~（已修复，405 次 spawn 改一次 fast-import；用例随对比模式从已退役的 dsh-pr-explorer 迁入 dsh-git-explorer）：**
- 原状：`test/host-compare.test.ts` 的「truncates past the commit budget and says so」在默认 5000ms testTimeout 内 spawn 405 次 `git commit-tree`；全量套件持续负载下超时（261116 单进程全量连续两次红），隔离跑与前置包顺序探针绿
- 现态：`d8bb9fc3`（2026-11-17）把 405 提交的历史改成一次 `git fast-import` 建出来，用例自述理由写在 `packages/dsh-git-explorer/test/compare-host-compare.test.ts` 起的注释里（用例随对比模式迁入 git-explorer，断言的历史形状不变）；测试断言的历史形状不变，耗时不再贴着 vitest 的五秒默认
- 残留：无

## 已知缺陷

**（2026-10-25 已修复）dsh-jump 在超过 81 个候选时，两键 label 会吃掉三键 label 的前缀：**
- 原现象：`generateLabels` 按层往外发，81 个两键用完后直接接三键（实测第 82 个值是 `asa`），同一轮混长；`matchKey` 输入 `a`、`s` 时发现 `as` 已在 labels 中便立即判完成，第 82 个候选永远轮不到
- 修复：`generateLabels(keys)` 改为接受固定长度，`collectHints` 用 `keysPerLabel(count)` 按本轮候选数一次性选定（≤9 单键 / ≤81 两键 / ≤729 三键），整轮等长
- 回归钉：`packages/dsh-jump/test/hints.test.ts` 的「moves the whole round to three-key labels once the two-key space is exhausted」与「keeps every round's labels the same length, so no label can shadow another」（后者在 9/10/81/82 四个边界上断言长度集合大小为 1）
- 影响面：≤81 候选时分配结果与修复前逐字一致，无行为变化

**历史缺陷已修复且各有回归测试钉死：** token 死循环（`packages/dsh-client-ui-skin-ascii-rest/test/bundle.test.ts`「does not republish the token layer…」）、构建缩进污染场景画面（git 97406ea，`build.mjs` 的 `wrap` 注释记录机理）。a5414cc 那次「dsh-jump 客户端入口把 config 当第一参读」的 web 启动崩溃，本轮已补上回归钉：`packages/dsh-jump/test/entry.test.ts` 的「reads the config from the second argument, not the context」直接以 `apply(ctx, config)` 调用并断言返回 disposer（bd027ac）。

## 安全考量

**git 依赖 pin：**
- 风险：上游 bas3line/ascii 钉在 commit c556be4，升级即引入第三方代码进构建与客户端
- 文件：`packages/ascii-rest-scenes/package.json`、`packages/dsh-client-ui-skin-ascii-rest/package.json`、`packages/ascii-rest-scenes/src/catalog.generated.ts`
- 现有缓解：commit 级 pin + 目录产物烧录 repository/commit 溯源 + 加载时 normalizeCatalog 逐项校验
- 建议：升级时重跑 build + test（README 已写明），维持现状即可

**新增的本地进程执行面（dsh-slash-commands）：**
- 风险：`/copy` 会 spawn 系统工具（`pbcopy` / `clip` / `wl-copy` / `xclip` / `xsel` / `tmux`）。命令名与参数是常量，复制内容只走 stdin，不经 shell 拼接；helper 统一 2 秒上限，超时或非零即 kill
- 文件：`packages/dsh-slash-commands/src/index.ts`（`runHelper`）、`packages/dsh-slash-commands/src/clipboard.ts`（`nativeHelpers`）
- 现有缓解：`SSH_CONNECTION` 存在时不尝试 native（避免写远端剪贴板）；`ENOENT` 与「跑了但失败」分开计（`MISSING_TOOL`）
- 建议：维持常量参数表，不要未来把用户输入拼进 argv；`dsh-plugin.json` 已把权限收敛到 `commands.invoke` + 单一 scope

**新增的宿主侧进程面（工作台族）：**
- 风险：`dsh-repo-tasks` 按 `/repo-tasks/api/start` 以宿主身份 spawn 工作区 `package.json` 里的脚本（detached 托管、重启 re-adopt pid），`dsh-testboard` 按 `/testboard/api/run` spawn vitest（`packages/dsh-testboard/src/host/run-engine.ts:995`），两个 Git 面板（`dsh-git-explorer` / `dsh-review-map`）经宿主 `subprocess` 跑 git。执行的是用户仓库里声明的命令，不再是本仓常量表
- 文件：`packages/dsh-repo-tasks/src/host/routes.ts`（`:266-270` 先在工作区 scripts 表里查，查不到回 `unknown-script`）、`packages/dsh-repo-tasks/src/host/registry.ts`、`packages/dsh-testboard/src/host/routes.ts`、`packages/dsh-git-explorer/src/host/git.ts`（`READ_ONLY_ENV`，对比取数并入后整个 runner 都带上了这层环境）
- 现有缓解：repo-tasks 的命令按 argv 数组下发、不拼 shell，`start` 幂等 409 且 two-press 3 秒确认，停止走 `SIGTERM → 5s → SIGKILL`；testboard 只接受请求里的 `scope` 并把本轮范围拼成临时 vitest projects 配置；三个 Git 面板 argv-only + 子命令白名单，diff 一律带 `--no-ext-diff --no-textconv` 且 `GIT_EXTERNAL_DIFF` 固定为空
- 建议：把「argv 数组 + 脚本名查表」两条固化成路由层的测试不变量（`routes.test.ts` 已覆盖一部分），新增可执行入口时不要绕开它们

**本地 HTTP 写入口（dsh-wakeup）：**
- 风险：`POST /wakeup/api` 能把一条消息以用户身份 steer 进正在运行的会话（响应带 `via: steer | cold-resume | root-resume`），路由挂在宿主 web server 上、与 Web GUI 同端口；`config.token` 缺省时鉴权直接放行（`packages/dsh-wakeup/src/index.ts:517-518` 的 `token === null || …`），可选的 watch 目录接入面还会消费并把目录里的 `*.json` 搬进 `processed/`（`:585` 起）
- 文件：`packages/dsh-wakeup/src/index.ts`、`packages/dsh-wakeup/README.md`
- 现有缓解：配了 token 就要求 `Authorization: Bearer <token>`；`source` 走路由表，缺省只挑最近活跃的非 subagent 根会话；watch 目录消费后移入 `processed/`，不重复投递
- 建议：把「无 token」改成显式 opt-in，或至少只监听 127.0.0.1；只读的 `GET /wakeup/api/status` 可以保留无鉴权

**市场索引成为对外分发面：**
- 风险：`market/index.json` 托管后，陌生人的安装动作会按条目里的 `source` 从 npm registry 装指定版本并启用；本仓代码由此获得一条不经过人工审核的分发路径，索引写错版本号就等于对外承诺了一个错的制品
- 现有缓解：source 是精确版本 pin（`versions[].source = {"type":"npm"}`，`publishTimestamp` 取 registry 发布时间），不跟分支滚动；`check-market-manifest.mjs:35` 的 `PUBLISHABLE` 只有 `dsh-jump`，其余包由 private 反向断言守住；`FORBIDDEN_SCRIPTS` 要求 `preinstall/install/postinstall/prepublish/prepare` 全部缺席，`npm pack` 产物断言不含 `src/` 与 `test/`；icon 以 base64 内联，索引不引用任何第三方 URL
- 建议：registry 侧的 2FA / provenance 是新的信任边界，发版走 `release` 脚本而不是手改索引；`--source git` 只用来预览还没发布的版本

**其余：** 运行时不向外发请求、不持有密钥；持久化面已从「只有 localStorage」扩到「localStorage + 宿主 storageDomain + 若干 `~/.dsh` 与 `~/.data` 目录」：repo-tasks 的任务日志与状态（`~/.dsh/repo-tasks/<hash>/`）、testboard 的运行结果（工作区 `logs/testboard/YYMMDD/HHmmss/result.json`）、fs-explorer 的批注产物（`~/.data/dsh-fs-explorer/tmp/`）、fav-explorer 的收藏文件（`~/.data/dsh-fav-explorer/favorites.json`）。`/copy` 仍不落盘、`/resume` 仍不写持久状态；`/chat-search/api/search` 只读会话日志且正则扫描带双预算。攻击面比五包时代大，但都在本机回环与用户仓库范围内。

## 性能瓶颈

**五包基线测试耗时分布（2026-10-27 夜实测，当时全仓五包依次 `vitest run`，单包 `Duration`）：** `dsh-client-ui-skin-ascii-rest` 4.22s（其中 `test/bundle.test.ts` 4249ms，单用例「scene chunks emit frames…」3818ms）、`dsh-slash-commands` 2.81s（其中 `test/helper.test.ts` 2458ms，单用例「bounds a wedged helper…」2033ms）、`dsh-jump` 1.72s、`dsh-better-keybindings` 825ms、`ascii-rest-scenes` 543ms。当时整轮 `pnpm -r test` 墙钟 13.88s，用例合计 40 文件 529 个全绿。现仓受版本控制的包清单 35 份（另加 submodule `dsh-jump`），35 个包全部带 `test` 目录，规模已远大于这份基线；本轮没有重跑计时，当前计数口径归 `.planning/codebase/TESTING.md`，本条保留的是下面「两处固定大头都可解释」这一结论。皮肤是唯一波动明显的一包：同一份代码连跑两次在 4.2s–6.6s 之间（`bundle.test.ts` 的 34 个分块 vm 执行受首跑冷缓存影响），其余四包的波动在 ±0.2s 内。

**两处固定大头都可解释：**
- 皮肤 bundle 用例：34 个分块逐一 vm 执行 + jsdom canvas stub 反复告警。作为构建产物契约测试，当前耗时可接受；要压只能采样化
- dsh-slash-commands helper 用例：故意让 `sleep 30` 撞 2 秒上限，测的就是「不挂死」。不能缩短，除非把上限做成可注入参数

**产品侧无瓶颈记录：** vendored 渲染器自带 glyph atlas、脏检查、IntersectionObserver、tab 可见性与 reduced motion；窗口失焦走零开销 pause。dsh-jump 的候选枚举只发生在激活那一刻（快照），不挂滚动监听。

## 脆弱区域

**29 份手写 build 脚本，纪律都靠注释与人记住：**
- 文件：四份代表性的是 `packages/dsh-client-ui-skin-ascii-rest/scripts/build.mjs`（ESM/CJS 双格式 + 34 分块 + 不可缩进）、`packages/dsh-jump/scripts/build.mjs`（host ESM / client CJS 套 `window.__ModuleLoader__.load`，默认导出要 `module.exports.default ?? module.exports` 解包；`packages/dsh-better-keybindings/scripts/build.mjs` 与它同源，但两份已经分叉：jump 的 `bundle()` 带 `external` 参数并把 react / `react/jsx-runtime` 排除、`wrap()` 多一个 `boot` 交接，better-keybindings 两份都没有，别按「逐字副本、改一处同步另一处」对待）、`packages/dsh-slash-commands/scripts/build.mjs`（双产物：host ESM 不压缩 + client CJS 压缩后套 ModuleLoader 工厂，直接删掉整个 `lib/` 重写）。其余 25 份同构，`git ls-files 'packages/*/scripts/build.mjs' | wc -l` 实测 29 份
- 脆弱原因：违反任何一条都是启动失败而非警告。`dsh-slash-commands` 现在有 host 与 client 两个产物，两者的打包参数还不一样（前者 ESM/node/不压缩，后者 CJS/browser/压缩 + 包装），任何一边改了入口或参数而忘了 build，坏产物都会静默分发
- 安全修改：改前先读对应测试。皮肤有 `test/bundle.test.ts` 把 lib/ 形状当契约、真执行分块；dsh-jump 的 `test/bundle.test.ts` 5 用例，其中 3 个用假 `window`/`require` 真跑一遍工厂（版本从 2 个纯文本用例长到这里，见「测试覆盖缺口」）；`dsh-better-keybindings` 的 `test/bundle.test.ts` 4 用例仍是纯文本断言；dsh-slash-commands 现在有 `test/bundle.test.ts`（4 用例，读 `lib/client.js` 断言 loader 注册形状、不碰 node 内置模块、裸 window 里能跑出插件对象），但它只看客户端产物、且是字符串存在性断言，`lib/index.js`（24687 B）与 `lib/client.js`（7047 B）与 `src/` 的语义失同步仍只能靠人肉发现（该包的 `test` 脚本也不跑 `build.mjs --check`）

**dsh-slash-commands 的注册时机与归属只决定一次：**
- 文件：`packages/dsh-slash-commands/src/index.ts`（`inject = ["commands", "sessionTitle"]` + `setTimeout(…, 0)`）、`packages/dsh-slash-commands/src/command.ts`（`registerCopyCommand`）
- 脆弱原因：`apply` 时 `tuiPluginHost` 还没挂载（源码注释记录「apply 时缺失、约 250ms 后出现」，`src/index.ts:185` 仍是 `setTimeout(…, 0)`），所以先延后一个宏任务，再用 `ctx.get("tuiPluginHost", false)` 软探测（`:146`）；一旦那一刻宿主不在或拒绝，就回落 `commands.register`，此后不会重试升级。宿主侧行为（本轮实测安装包已是 `@deepseek-harness-tui/dsh-tui` 0.17.0）：`admission-loader` 对没有包根 `dsh-plugin.json` 的行直接 skip，对有清单但宿主准入 seam 缺失的行重试 100 次 × 200ms 后标 refused；`registerCommand` 要求 `componentIdentityOf` 有值、`requiresContract(commands.dsh/v1alpha1#Command)` 成立、且命令 id 绑定到已声明的 contribution
- 现状：本机实跑时 `componentIdentityOf` 返回 undefined，实际走回落路径，命令可用但不带按插件撤销的归属——这一条来自 `packages/dsh-slash-commands/README.md` 与 `docs/reports/261023/dsh-tui-copy-command.md`（第 90、98 行；旧行文里写的 `dsh-slash-commands-command.md` 并不存在）的真实记录，本轮只核对了宿主侧的判定代码，未重跑 TUI 会话
- 安全修改：注册路径的任何改动都要同时想清楚「宿主早到 / 晚到 / 永不到」三种情况；`test/command.test.ts` 的「probes the plugin host softly」「falls back when the mediated path refuses this activation」是这两条分支的安全网

**客户端半边的剪贴板包装是全局副作用：**
- 文件：`packages/dsh-slash-commands/src/client/clipboard-shim.ts`、`src/client/entry.ts`
- 脆弱原因：`installBoundedClipboard` 替换的是页面全局 `navigator.clipboard.writeText`，页面上每一个复制按钮、每一段宿主或第三方代码的复制都经过这一层——它不是本包私有的接缝，而是动到了共享对象。三处代价必须记住：其一，包装期间的行为改变是全局的，任何调用方看到的 120 ms 上限与兜底写入都来自本插件；其二，平台调用真的悬住时，真实写入与 `execCommand` 兜底写入会各发生一次，同一段文本被写两遍（用户分辨不出，但剪贴板历史会留两条）；其三，兜底的 `select()` 会短暂夺走焦点，必须捕获并还原 `activeElement`，否则用户正在 composer 里输入时触发兜底会被静默失焦，后续按键全部落空（`activeElement` 为 body/null 时不还原，避免凭空造出焦点）。另外 `writeText` 通常挂在原型上，还原必须删掉自己装的影子属性而不是把原型方法拷成自有属性，装错会让卸载后仍留着包装
- 安全修改：动这个文件先看 `test/clipboard-browser.test.ts` 的 25 个用例（含「永不结算」「装两次不叠预算」「卸载还原」「兜底前后还原焦点（含失败路径）」四组）；不要在包装层里加任何需要宿主服务的逻辑，它是纯环境补丁

**/resume 的范围重开依赖宿主弹层契约：**
- 文件：`packages/dsh-slash-commands/src/client/resume-command.ts`（`reopen`）、`src/client/resume.ts`（`scopeRow` / `scopeRows`）
- 脆弱原因：宿主弹层没有 tab 控件，切档只能靠 `ctx.commandUi.popupFor(actx).open(...)` 重开同一个弹层，并依赖三条宿主内部行为——(1) `open` 会取代当前 shell，(2) 被取代的那次结算在 binding 不匹配时直接退出、既不消费 token 也不关闭新弹层，(3) `popup.state.getSnapshot().search` 与 `popup.setSearch` 这对读写口用于把过滤条件带过重开。这三条是宿主 `PopupSelectController` 的实现约定，不是版本化契约；宿主改重开语义、改结算时机或改搜索状态口，切档就会表现为「弹层被关掉」「点了范围没反应」或「切档丢了搜索词」。另外 `popupFor` 在 Session generation 已释放时会抛错，调用点已 catch 并降级为不做切换（静默，无错误提示）
- 安全修改：升级 DSH 后手工验一遍「打开 /resume → 输入一段过滤词 → 切到全部会话 → 列表换了、弹层没关、搜索词还在」，这条没有自动化覆盖（`test/resume-command.test.ts` 用的是假 `popupFor` 与假搜索状态，只能保证我们按契约调用，保证不了宿主照契约实现）

**dsh-jump 设置行的两个注册前提只写在注释里：**
- 文件：`packages/dsh-jump/src/client/runtime.ts`（`SETTINGS_ORDER`、`ctx.inject` 分支）、`src/client/settings-page.ts`、`src/client/entry.ts`
- 脆弱原因：两处都是「错了不报错」的形态。其一，设置行排在 `order: 25`，宿主已占的位置只以源码注释记录（`runtime.ts` 的 `SETTINGS_ORDER` 上方：account -10、general 0、models 10、plugins 15、agent-presets 20，第三方从 30 起），撞上不是异常而是两行按注册时机随机换位；`test/runtime.test.ts` 只断言注册用了 `SETTINGS_ORDER` 这个常量，不再枚举宿主占用，宿主新增一行并挪号时测试不会红。其二，行必须经 `ctx.inject(["slots"], …)` 等就绪后注册，`ctx.get` 采样一次会静默返回 undefined、行永远不出现（「waits for the slots service instead of sampling it once」用例记录的正是这个缺陷）。另外 `entry.ts` 用 `loaderRequire("react")` 拿宿主的 React 切片（`createElement` / `useEffect` / `useRef` / `useSyncExternalStore` 四个），缺一个就返回 `null` 并静默跳过整行——导航还在，设置入口没了
- 安全修改：改 order 或注册时机前先跑 `test/runtime.test.ts` 与 `test/entry.test.ts`；升级 DSH 后重测宿主实际占用（当前快照以 `runtime.ts` 的注释为准：-10/0/10/15/20 是内置行，第三方从 30 起）

**dsh-jump 的快照语义与 web-only 限制：**
- 文件：`packages/dsh-jump/src/client/app.ts`、`packages/dsh-jump/README.md`
- 脆弱原因：hints 在激活瞬间定型，滚动或异步渲染后不更新，直到重新激活；label 消费依赖 capture 阶段 `preventDefault + stopPropagation`，注释明确下游 `dsh-vscode-keyboard` 在 window bubble 上转发 `defaultPrevented === false` 的按键，所以监听顺序或阶段一改就会漏键；插件只接 web profile（`package.json` 的 `dsh.client.platform = "web"`）
- 安全修改：动 keydown 监听或 `matchKey` 时先看 `test/app.test.ts` 的「Cmd+H keydown itself reports defaultPrevented」与 active-mode 吞键用例

**三种清单形态并存，另有一份派生索引，没有单一事实源：**
- 形态：`dsh-client-ui-skin-ascii-rest` 用 `skin.json`（皮肤管理器读，含展示字段、`bodyAttr`、`order`）；`dsh-slash-commands` 用 `dsh-plugin.json`（Community Draft 0.15，含 facets / requires / permissions / contributes，只覆盖宿主侧命令）+ `package.json#dsh`（`client.platform = "web"`、`bundle.patch`）；其余 27 个包只有 `cordis.patch.yml` + `package.json#dsh`（`client.platform = "web"`、`bundle.patch`），submodule 里的 `dsh-jump` 同形（口径：`git ls-files 'packages/*/cordis.patch.yml' | wc -l` 实测 29 份，减去上面两个包）。`ascii-rest-scenes`、`dsh-preview-viewers`、`dsh-fs-address`、`dsh-resize`、`dsh-text-highlight`、`dsh-text-languages` 作为被依赖的库没有任何 row 或清单
- 脆弱原因：同一件事（这个包是谁、能装到哪、能做什么）分散在三套互不认识的格式里，没有单一事实源；新增包时容易挑错清单，或者两份清单的 id/入口漂移。第四面是生成物而非清单：`market/index.json`（format 1）与 `market/awesome/*.yml` 从上面三套格式派生，它们只读不改，但读的是 `package.json` 的 `version`/`author`/`homepage`/`engines.dsh`/`icon` 与 `locale/*.json` 的两个 meta 键——所以改包元数据等于改对外索引，必须重跑生成器（见技术债前两条）
- 安全修改：`dsh-slash-commands/test/manifest.test.ts` 钉住「清单里的命令名 = `COPY_COMMAND_NAME` 与 `RENAME_COMMAND_NAME`、scope = 贡献 id、facets.host.entry = package.json 的 main」；皮肤侧目前只有代码约定，没有同等的清单契约测试。`/resume` 不在任何清单里，它的「声明」就是 `package.json` 的 `dsh.client` 与 `exports["./client"]`，加客户端贡献时记得核对这两处而不是去改 `dsh-plugin.json`

**dsh-plugin.json 依赖 Community Draft 0.15，schema 无本地校验：**
- 文件：`packages/dsh-slash-commands/dsh-plugin.json`
- 脆弱原因：`$schema` 指向 `https://raw.githubusercontent.com/T-Auto/dsh-std/main/schema/dsh-plugin-0.15.schema.json`——是跟随上游 main 的可变地址，不随本仓锁定；本仓也没有装 `@dsh-std/manifest` 之类的校验器（实测 `node_modules/@dsh-std` 不存在），`manifest.test.ts` 只逐字段断言，不跑 JSON Schema
- 宿主侧对应事实：本轮实测安装的 dsh-tui 已经是 0.17.0，而 `lib/types/adapter/standard/registry.js:15` 的 `EXPECTED_STD_MANIFEST_VERSION` 仍是 `'0.15'`——清单版本由标准而不是宿主版本决定，宿主跨小版本时它没有跟着动
- 安全修改：升级 TUI 宿主前先跑一次官方 `validateManifest`（人工或临时脚本），再更新 `manifestVersion`

**插件注入的会话消息形状只在回放时校验：**
- 事实：`agent.steer(message)` 与 `session.append("user/message", data)` 都把调用方对象原样落盘；宿主 append 只校验 JSON 可序列化与 seq 连续（`dsh-session-persistence` 的 `materializeAppendBatch` / `assertContiguous`），消息身份（非空 `id`、`role`、`source.kind`、`content` 数组）要到 `adoptSessionEvent` 回放时才校验。形状错了不会当场报错，而是让该会话日志之后每次加载都失败：`stored session ... failed validation: session event at seq N lacks an identified message`
- 实例：`dsh-repo-harness` 的 merge-steer 曾用裸 `{ content, source }` 调 `agent.steer()`，落盘 5 条坏事件、3 个会话无法加载（261030 修复，投递改为自带 UUID `id` 与 `role: "user"` 的 identified message）
- 安全修改：任何写 `user/message` 的代码都要构造完整 identified message，并在测试里断言形状；改了投递形状后用真实 `adoptSessionEvent`（`@deepseek-ai/dsh-session` 具名导出）验一条样本，别只信 fake agent
- 同源第二条约束：`sourceEventSeqs` 在 v4 日志里必须是扁平、严格递增的非负安全整数数组；迁移层的区间编码形态 `[[15,20],26,...]` 会被读取路径拒绝（`session event "user/message" sourceEventSeqs must densely contain non-negative safe integers`）。`encodeSeqRanges` / `decodeSeqRanges` 只被 v0→v1、v1→v2 迁移包调用，v4 读写路径都不用它，别把它当存储形态
- 同源实例：261030 事故里 29 个会话、39 条 rewind 事件的 `sourceEventSeqs` 是区间编码，写入方是当时长期驻留内存的旧宿主构建（磁盘上已无对应代码）；修复按 `decodeSeqRanges` 语义展开成扁平数组即可，扁平形态 rc.3 与 rc.5 读取器都接受

## 规模上限

**catalog.generated.ts 随上游增长：**
- 现状：1620 行 / 34 场景（实测，文件头也自报 Scenes: 34）
- 上限：上游 ascii.rest `dist/pieces/` 实测 241 个 `*.js` 分块、其中 240 个带 `category` 元数据，15 个类别（scenes 34 = 已收录、logos 29、distros 23、companies 22、nature 16、ui 15、physics 14、objects 14、generative 13、shapes 12、space 11、data 10、creatures 10、type 9、effects 8）。本仓只取 `category === "scenes"` 一类（`scripts/generate-catalog.mjs:75` 的过滤），若把更多类别标成 scenes 则线性变大，理论上限是现在的 7 倍
- 扩展路径：无需行动；meta 每件几百字节，一次校验成本微秒级（`builtin.ts` 注释已论证）

**dsh-jump 的标签空间：** 单键 9、两键 81、三键 729，按本轮候选数一次性选定长度（`keysPerLabel`），同轮恒等长；超过 729 进四键。当前没有上限保护，也没有截断到前 N 个候选的逻辑——真出现上千候选时四键 label 会很长，但不会不可达。

**交付物体量：** `lib/` 受版本控制文件 158 个、分布在 29 个包，逐文件求和 37,743,626 B（约 36.0 MiB；口径 `git ls-files 'packages/*/lib/*'` 逐个 `git cat-file -s`）：dsh-fs-explorer 16,227,035 B（24 文件）、dsh-pr-review 5,738,061 B（19）、dsh-review-map 5,718,809 B（17）、dsh-preview-more 4,435,949 B（7）四包合计 32,119,854 B，占约 85%；皮肤 501,063 B（37 文件），其余 24 包合计约 5.1 MB。最大单文件是 `dsh-fs-explorer/lib/client.mermaid.js` 5,378,735 B（整包 mermaid 12 的懒 chunk），其次两个 `client.pdf.js` 1,663,906 B 与 1,656,035 B。另有一笔不在 `lib/` 里的重量：`packages/dsh-testboard/src/client/data/sources.json` 4,282,548 B 以 `src/` 数据文件形态入库。增长压力已经出现：五包时代是 43 文件 531,754 B，现在 158 文件 37.7 MB（约 71 倍），重包都是语法块与渲染引擎 chunk。

## 风险依赖

**ascii.rest（github:bas3line/ascii）：** 单作者上游、git 依赖无版本语义；pin 住时零风险，升级才受影响；它就是产品内容本身，无迁移方案，commit pin + 构建期校验已是合理姿势
**lil-gui ^0.21：** 稳定低风险；隔离在独立分块，移除只影响调参面板
**Community Draft 0.15（dsh-std）：** 外部标准草案，schema 与宿主期望版本同步演进；本仓没有本地校验器，靠宿主准入的实际表现兜底
**DSH 宿主契约（`@deepseek-ai/dsh` 地板见各包 `engines.dsh`，上限统一 `<0.3.0-0`；`@deepseek-ai/cordis` ^4.0.1）：** 仓库内 28 份包清单声明 `engines.dsh`（口径 `git ls-files 'packages/*/package.json'`，不含 submodule；另 7 份不声明），地板已分层：4 个 `>=0.2.0-rc.2`、18 个 `>=0.2.1-rc.3`、3 个 `>=0.2.2-rc.1`、2 个 `>=0.2.2-rc.2`、1 个 `>=0.2.2-rc.3`，部分另把宿主包写成 optional peer；实际用到的 `ModuleLoader`、`theme`、`commands`、`tuiPluginHost`、`commandUi`、`sessions`、`workspaces`、`uiWorkspace`、`slots`、`locale`、`contextMenus` 都没有版本检测；坏掉的表现是启动失败或静默回落，不是编译错误。`dsh-slash-commands` 的客户端半边连 peer 都不声明，宿主面全部手写成结构类型，所以宿主改签名时它连 package.json 层面的提示都没有。`dsh-jump` 的设置行依赖 `slots.inject`、`slots.register({name,id,order}, component)` 与 `locale.getSnapshot().active` 三处宿主签名，前两处取不到时整行静默消失、导航仍可用。0.2.2 新增的 `contextMenus` 是客户端 root 服务：`dsh-workspace-open-local` 把它列进 `inject`，老宿主解析不到依赖时插件静默不挂载，该包 `engines.dsh` 已抬到 `>=0.2.2-rc.1`。Session Projection 的 `register()` 在 0.2.2 改为返回 thenable，旧同步写法仍是官方兼容路径，本仓现有的同步注册暂不迁移
**系统剪贴板工具：** `pbcopy`/`clip`/`wl-copy`/`xclip`/`xsel`/`tmux` 由运行环境提供；缺失被显式区分成 `MISSING_TOOL`（已有测试），但「到底有没有落到系统剪贴板」在本机无法自动化验证
**`@deepseek-ai/dsh-plugin-market-index` 0.2.1-rc.4（根 devDependency）：** 它是索引校验的唯一来源，脚本用动态 import 加载，失败即打 `error: cannot load @deepseek-ai/dsh-plugin-market-index, so the index cannot be validated` 并以非零退出、什么都不写（`scripts/build-market-index.mjs:165-173`，源码注释写明「a missing validator is a failure now」），旧版「打一行 `skipping validation` 继续」的路径已经不在了。`check:market` 仍只校验一个可投稿包（`dsh-jump`）的清单，不校验这个校验器是否在场
**`@deepseek-ai/dsh-plugin-market-index` / `@deepseek-ai/dsh-typert-protocol` 的 0.2.2 升级已评估暂缓：** 新版把 peer 抬到 `@deepseek-ai/cordis ~4.1.0` 与 0.2.2 链路，与仓里现存的 cordis 4.0.5 并存时 pnpm 会把整棵 DSH 运行时依赖图（lockfile 约 +860 个包条目）拖进 dev 依赖树，收益只是版本对齐；typert 三版运行时代码逐字节相同、宿主按鸭子类型读取远程元数据，暂缓不影响正确性。真要升级时先评估 lockfile 体积与 cordis 双实例
**`refs/deepseek-harness-for-vs-code`（git submodule，`ignore = all`）：** 只读参考仓，不参与构建与测试；指针是本地领先 origin/main 20 个提交的 main（`9d1c7f3`，`v1.0.0-20-g9d1c7f3`），上游未推送前新克隆取不到这一目录

## 缺失的关键能力

**无 CI：**
- 问题：无任何 CI 配置（实测无 `.github/`、无 `.husky/`，`.git/hooks` 里清一色 `.sample` 未启用），四类漂移只能靠人肉抓：`generate-catalog.mjs --check`、`lib/` 未重建、清单与实现不一致、`market/index.json` 与 HEAD 不同步
- 阻碍：上游升级或改 src 忘 build 时，坏产物可能被提交并分发；`dsh-slash-commands` 的 `test/bundle.test.ts` 只断言客户端产物的形状与字符串存在性，语义失同步仍抓不到，而它有两个产物要同步。市场脚本（`check:market` / `check:market-index`）同样只能手动跑：它们不在任何 `test` 脚本里，`pnpm -r test` 不触达，`pnpm check:market` 失败也不会拦住任何提交
- 备注：皮肤的 `bundle.test.ts`、dsh-jump 的 `bundle.test.ts`（5 用例，其中 3 个真执行工厂）与 dsh-better-keybindings 的 `bundle.test.ts`（4 用例，纯文本）已能在本地抓一部分失同步；另有 5 个包（`dsh-preview-more`、`dsh-fs-explorer`、`dsh-fs-markdown`、`dsh-review-map`、`dsh-archive-landing`）的 `test` 脚本是 `build.mjs --check && vitest run`，根 `check:lib` 只转调 `dsh-preview-more` 那一份。缺的仍是统一的强制执行点

**无真机集成测试：**
- 问题：dsh-jump 的断言全在 jsdom + 桩矩形上，真实浏览器里的布局、`checkVisibility`、滚动后的快照行为都没有覆盖；dsh-slash-commands 的注册路径全用假 `ctx`，真实宿主（`tuiPluginHost`、准入、按插件授权）没有一条自动化用例
- 阻碍：a5414cc 那类「装上去 web 起不来」的缺陷只能靠人工重启发现；归属是否生效也只能靠日志与人工
- 备注：两个包都在真实 profile 里装过（`~/.dsh/profiles/web`、`~/.dsh/profiles/dsh-tui`），属于人工验证而非测试。`/resume` 的宿主弹层重开语义（含搜索词跨重开）同样只有假宿主用例，真机行为靠人工验
- 市场侧没有任何真机验证：三个脚本本机跑通（`pnpm check:market` 输出 `market manifest check passed for dsh-jump against desktop runtime 0.2.2-rc.1 (asar)`，`pnpm check:market-index` exit 0），但「宿主真的能按索引条目装上」这一步从未在干净 profile 里走过一次，而且索引产物与远端的一致性仍靠人工跑 `build:market`（见技术债第一条）

## 测试覆盖缺口

**皮肤包：** `page.ts`（553 行，唯一 React 模块）无直接测试；间接被 bundle.test.ts 的「registers exactly one settings section」覆盖一部分；联络表渲染与 fit/anchor 交互未测。`gui.ts` 现有 8 用例（`it(` 静态计数），range 映射与 teardown 分支仍薄。`styles.ts`（501 行 CSS 字符串）仅断言含 body 属性选择器，无视觉回归。宿主半边 `src/index.ts` 刻意为空，无测试——合理。以上优先级均低（个人项目、非热路径）。

**dsh-jump 的 overlay 视觉层：** 视觉层已经长成 `src/client/overlay.ts`（763 行）与 `src/client/overlay-canvas.ts`（277 行）两个模块，并有了 `test/overlay.test.ts`（52 用例，`it(` 静态计数）：badge 生命周期、前缀着色与重画、画布几何（含「把越过视口边缘的 badge 夹回界内」）与 top layer popover 两条分支都直接覆盖，旧版「无直接测试文件」的判断已失效。仍未覆盖的是真实渲染像素与 `pointer-events` 的实际命中。

**dsh-jump 的可见性判定：** `defaultIsVisible`（`checkVisibility` / `offsetParent` / position:fixed 三分支，`src/client/app.ts:163-166`）仍无直接用例：所有 app 测试都注入了 `isVisible`（`src/client/app.ts:613` 的 `deps.isVisible ?? defaultIsVisible`）。「`apply(ctx, config)` 两参契约无测试」这条已消解：`test/entry.test.ts` 现有 10 用例（`it(` 静态计数），其中「reads the config from the second argument, not the context」正是 a5414cc 那条崩溃的回归钉。

**dsh-better-keybindings 的可见性补齐（`reveal.ts`）只有算术测试：** 35 个用例覆盖盒模型算式（`test/reveal.test.ts`，`it(` 静态计数；包内共 9 文件、静态计数 201 用例，旧数字 5 文件 96 用例已过期），但「真机上补完之后光标是否真的在视野里」没有自动化断言；真机验证过 `[data-input-scroll]` 场景，长 composer（30 行、内容超出容器）下光标确实可见。`reveal` 的 margin 取 4px，若宿主给 composer 加 padding 需要复查。该包 `test/bundle.test.ts` 的 4 个用例仍只读 `lib/client.js` 文本（`__ModuleLoader__.load`、包名、`preventDefault`/`modify` 两个原语、不含 `node:`），不执行工厂。

**dsh-jump 的 bundle 测试（部分改善）：** 5 个用例，其中 2 个仍只读 `lib/client.js` 文本；另 3 个（`describe("client bundle at runtime")`）用假 `window.__ModuleLoader__` 与假 `react` 真跑一遍 `factory(require)`，断言注册 id、不抛错、返回的插件对象带 `name/inject/apply`。这条改动是 bd027ac 补的，专治「boot 曾是插件对象的方法而非顶层导出」那次文本全绿、加载即崩的缺陷。没覆盖的是真实渲染：`JumpSettingsPage` 的 React 树用替身 hook 执行，样式与交互仍靠 `settings-page.test.ts` 的 14 用例（`it(` 静态计数，旧文档写 11）。

**dsh-slash-commands 的宿主接线（apply 一整个 209 行文件）：** `test/helper.test.ts`（4 用例）覆盖 `runHelper`，`test/surface.test.ts`（9 用例）覆盖 `inject` 声明与端别门（哪个端注册哪几条命令、没有 commands 服务时不注册）；`setTimeout` 延迟只是被 fake timers 顺带推过、软探测只测了有/无 `tuiPluginHost` 两种服务形状，logger 回落与注册失败时的 warn 仍无覆盖。`test/command.test.ts` 的 13 用例测的是 `createCopyCommand` / `registerCopyCommand` 对假 ctx 与假 effects 的反应，不是真实宿主。

**dsh-slash-commands 的交付物：** `test/bundle.test.ts`（4 用例）现在读 `lib/client.js`，断言 loader 注册形状、不依赖 node 内置模块、裸 window 里能跑出插件对象；但它只覆盖客户端产物、且是字符串存在性断言，`lib/index.js`（24687 B）没有任何字节或形状断言。`manifest.test.ts` 的 5 个用例只校验 `facets.host.entry` 与 `package.json#main` 指向同一路径（`package.json#exports["./client"]` 仍无人校验）。`test/client-entry.test.ts` 的 5 个用例测的是 `src/client/entry.ts` 里的 `inject` 列表、`effect` 注册与剪贴板绑定，不是产物。改了 `src/` 忘 build 时，客户端产物的形状能抓到，`lib/index.js` 的语义漂移仍抓不到。

**测试缺口优先级：** `dsh-slash-commands` 客户端产物的形状测试已经补上，缺的先是 `lib/index.js` 的形状断言，其次才是 `defaultIsVisible` 的三个分支。overlay 视觉已不再是无测试的缺口；`/resume` 的宿主弹层重开语义与真实宿主集成仍可以靠人工验证顶着。

## 经核实不成立（不要写成债务）

以下疑点已逐条核实，均不成立，后续规划请勿当债务处理：

- **「lib/ 提交入库是忘了 gitignore」**：不成立。29 个包一致：受版本控制的 `lib/` 文件共 158 个、逐文件求和 37,743,626 B（分账见「规模上限 → 交付物体量」）；`ascii-rest-scenes`、`dsh-preview-viewers`、`dsh-fs-address`、`dsh-resize`、`dsh-text-highlight`、`dsh-text-languages` 六个是被依赖的库，`exports` 直指 `src/`，没有 `lib/` 入库。`.gitignore` 反排除 `!packages/*/lib/`，注释说明这是刻意发行模型（profile 安装态不跑 build）；根 `README.md`、`packages/dsh-slash-commands/README.md` 明写「改了 src 就要 build 再提交」，`packages/dsh-jump/README.md` 注明 `lib/` 是 committed build products。唯一瑕疵是 `.gitignore` 注释措辞还停在「for skin packages」，规则本身覆盖全仓。
- **「dsh-slash-commands 的宿主半边 `src/index.ts` 空实现是未完成」**：不成立。`src/index.ts` 是 209 行的宿主 apply 本体（inject、延后注册、端别分派、helper 时限），空的是皮肤、`dsh-jump` 与 `dsh-better-keybindings` 的宿主入口，那三处注释都写明「host entry must resolve even though this plugin lives entirely in the client half」。
- **「dsh-jump 没有 dsh-plugin.json 是漏了清单」**：不成立。它是纯 web 半边，身份由 `package.json#dsh.client`（`platform: "web"`）+ `exports["./client"]` + `cordis.patch.yml` 表达；`dsh-plugin.json` 是 TUI 准入清单，web 半边不走那条通道，也不需要按插件授权的宿主中介能力。
- **「dsh-jump 的激活键写死是缺陷」**：曾经的 v1 边界，已随可配置组合键落地而失效。现状是三种模式：点击模式出厂绑 `Cmd+H` / `Ctrl+H`，聚焦与引用两个模式默认不绑（`src/client/bindings.ts` 的 `createDefaultBindings` 返回 `focus: null`、`reference: null`，注释写明理由是不替大多数从不打开这两个模式的读者占用宿主的和弦），用户在设置页录制改键，绑定存在 `localStorage` 的 `dsh-jump:bindings:v1`，不写包配置；`config.ts` 只剩设计固定面（候选选择器、首页行九键），`DEFAULT_CONFIG` 不再承载键位。仍成立的部分只有一条：键位不走宿主快捷键注册表（裸 home-row 键会被判无修饰键、默认 Cmd+H 又与保留组合键冲突），监听器因此是插件自有的。
- **「TODO/FIXME 堆积」**：不成立。实测全仓 `packages/*/src`、`test`、`scripts` 只有一处匹配：`packages/dsh-term-dock/src/client/rack.ts:16` 的 `TODO(scope-teardown)`，记的是一个未来才可能回收 scope 视图的边界，不构成堆积。
- **「各包测试环境/版本不一致」**：不成立。32 份包清单自声明 vitest ^3.2.0，另 3 个（`dsh-fs-address`、`dsh-resize`、`dsh-workspace-open-local`）从根 devDependencies 取同一版本，实测同跑 v3.2.7。皮肤包的 `vitest.config.ts` 注释说明 bundle 测试要手工扮演模块加载器，vitest 自带 jsdom 会装出第二个 window；dsh-jump 与 better-keybindings 用 node 环境 + 显式 `new JSDOM` 出于同一理由；dsh-slash-commands 用 node 环境，宿主半边本就不碰 DOM，客户端半边的 `document` 与 scheduler 从参数注入，所以也不需要 jsdom；`ascii-rest-scenes` 零配置。
- **「README 说明文档大面积过期」**：不成立。根 README 已不写测试数字（见技术债里那条销账，`pnpm test` 只写「所有包递归」）；34 场景数与 `catalog.generated.ts` 实测一致（1620 行 / 34 场景），安装 / 升级流程描述与当前脚本行为一致（`check:market` / `build:market` / `check:market-index` / `build:awesome` 四组命令都能在根 `package.json` 的 scripts 里找到）。数字本身易漂移的问题单列在技术债，不构成「文档大面积过期」。
- **「`docs/` 全被 gitignore 命中、`verify-docs-index` 的 docsCandidates=0 是债务」**：结论不成立（属用户个人约定），但事实面已经不是「全被命中」：`git ls-files docs` 实测 40 个受版本控制的文件、`find docs -type f` 实测 1065 个；`docs/qa`（17）、`docs/evidence`（9）、`docs/spikes`（4）、`docs/verify`（4）、`docs/review`（2）、`docs/epic-reports`、`docs/polaris-blueprints`、`docs/thoughts` 各有入库文件，`docs/debug`（219）、`docs/reviews`（320）、`docs/reports`（122）、`docs/tdd`（28）、`docs/advice`（20）、`docs/research`（18）、`docs/share`（3）、`docs/decisions`（3）、`docs/dissections`（2）、`docs/handoff`（2）、`docs/plans`（1）仍被全局 `~/.gitignore_global` 整目录命中（`**/docs/debug`、`**/docs/reports`、`**/docs/reviews`、`**/docs/tdd` 等，`git check-ignore -v` 逐条指向该文件）。这些目录装的是过程产物（调试记录、评审意见、TDD 笔记），按用户全局约定本就不入库。`verify-docs-index.mjs` 本轮实跑：`ok: true`、`docsCandidates: 19`、`indexedTargets: 66`、`unindexed: []`、`gitignoredRefs: []`，两条不变量都成立而不是空真。它唯一的副作用是仓内文档引用不可解析：上一版 CONCERNS 指向的 `docs/reports/261023/dsh-slash-commands-command.md` 从来不存在，实际文件是 `dsh-tui-copy-command.md`，本轮已改正。
- **「0.2.2-rc.1 会打断现有插件」**：不成立。巡检核对 20 个 slot id、18 个 `data-*` DOM 锚点与 25 个注入服务名全部仍在，4 个宿主半投影（`sessionInterruption` / `sessionActivity` / `sessionCompaction` / `skillUsage`）在真机投影缓存里实证存活；只有两处跟随（工作区菜单迁移到 `contextMenus`、`dsh-better` 附件栏补 `readFileDrag`），不是破坏。详见 `docs/reports/261106/upstream-0.2.2-rc.1.md`
- **「工作区菜单只能继续靠 DOM 锚定」**：随 0.2.2 失效。宿主改成共享覆盖层加三个入口（「…」/ 右键 / `Shift+F10`）后，旧锚定会漏掉首次右键、把 A 工作区的目录串进 B 的菜单，并在宿主另外 6 种语言下静默消失；已迁移到 `contextMenus.register`，`menu-anchor` / `menu-shield` / `workspaces-probe` 与对应样式删除
- **「`settings-page.ts` 的样式插入与移除不对称」**：按代码判定为「单实例对称、多实例有已知取舍」，不记为待修缺陷。`insertPageStyles` 按 `style[data-plugin-css="dsh-jump/page.css"]` 去重，命中时返回 `() => undefined`；`test/settings-page.test.ts` 的「inserts once and removes on teardown」显式断言「第二次的拆除不能清掉第一个的样式」。`runtime.ts` 的拆除顺序是先撤页面、再撤样式，所以单实例下不会出现「页面还在、样式没了」。代价只落在「同一页面激活两份本插件」这种宿主并不提供的情形：第二份的拆除是空操作，第一份拆除时会把仍在服役的第二份样式一起摘掉。