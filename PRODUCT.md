# Product

<!-- impeccable:product-schema 1 -->

> 本文件由代理从仓库证据与上一版 PRODUCT.md 更新（261113），未经逐条人工访谈；与用户意图有出入处以用户口头澄清为准。

## Platform

web

DSH 客户端插件集合：主面是 web GUI，desktop 应用装的是同一套 web bundle；另有 TUI 半边与纯宿主半边，按包划分，不改变平台判断。

## Users

- 主要是作者本人：DSH 重度用户，web、desktop 与 tui 三种 profile 并用，边用边改，插件先解决自己每天碰到的摩擦。
- 次要：愿意读源码、自己装 profile 的 DSH 开发者与社区用户，想要皮肤、键盘修正、命令或工作台能力的人。
- 读者画像的共同点：能接受 `link:` 安装与手动重启宿主，不需要图形化安装器。

## Product Purpose

把日常使用 DSH 时反复出现的摩擦做成插件：视觉（ASCII 皮肤）、键盘（跳跃、翻页、光标语义）、命令（slash）、工作台（文件、Git、PR、架构、评审、测试、终端）、会话治理（计时、中断、活跃度、归档落点）与宿主扩展（模型选择、推理等级、MCP 超时、任务）。

成功的标志不是功能数量，而是：作者每天在用；装上即用、不需要构建；行为有测试或真机读数兜底；出问题时能降级而不是拖垮宿主。

## Positioning

不是通用 IDE，也不是聊天客户端的替代品，而是贴着 DSH 宿主契约生长的个人插件集合。

- 每个包只补一个宿主没做好的面，能软探针降级就不硬依赖；
- 不改宿主源码、不 fork 宿主、不引入常驻后台服务；
- 发行靠 Loader row 注入 + `lib/` 提交入库，profile 安装态零构建；
- 与「大而全的客户端替代品」相反，选择薄、可拆、可回退：任意包卸掉，其余部分照常工作。

## Operating Context

- 三端归属：web 与 desktop 共用客户端 bundle；TUI 只有宿主半边；部分命令按端注册（剪贴板只能落在终端，导航只能落在 web 与 desktop）。
- 安装面：profile 依赖、`cordis.patch.yml` 注入、本地 `link:` 开发；npm 通道只给已发布的包。
- 工作台是会话内的第二层：文件树、Git、PR、架构、评审、测试与终端 dock 共用 `workbench` 服务与视图切换 seam；终端按工作区与分支共享，而不是按会话。
- 发现与分发：市场投稿脚本从包自身元数据派生 `market/index.json` 与 `market/awesome/*.yml`，不手写产物；当前索引只钉已独立成仓并发 npm 的 `dsh-jump`，仓内其余包保持 `private`。
- 上游内容：皮肤场景来自 ascii.rest，钉在固定 commit；升级走换 sha 加重新生成场景目录，不复制上游资产到清单之外。
- 文档事实源：README 与各包 README 描述能力与边界；`.planning/codebase/*` 是代码库分析产物；本文件是产品事实，不承载实现细节。

## Capabilities and Constraints

能力面（按包族，32 份包清单）：

- 视觉：ASCII 皮肤与场景逻辑层，34 个场景、亮暗双主题、设置页调参。
- 键盘：jump 跳跃导航、输入框 Home/End 与半屏翻页修正、命令面板与斜杠命令。
- 工作台：文件树与预览、Git 变更与提交图、PR 对比、LikeC4 架构图、评审地图、测试看板、终端 dock。
- 数据库：PostgreSQL 控制台（概览注册表、结构树与 DDL、数据网格与查看器、REPL、查询编辑器、性能与计划），只读条目与可写条目的写路径共用一套钉住会话。
- 会话治理：计时口径（重试、等待）、中断标记、活跃度、归档落点、空白新会话。
- 宿主扩展：模型选择与推理等级、MCP 配置、任务运行、外部事件唤醒、仓库 merge 提醒。
- 基础层：预览渲染器、文本语言目录、场景目录等无 `lib` 的内部源码包。

约束与边界：

- 宿主契约优先：slots、`settings.section`、`conversation.view`、`contextMenus`、`webServer` 路由、`webTerminals`、`sessions` 与 `subprocess` 都按实际注入面使用，缺失时静默不挂载。
- 不写宿主源码与宿主存储；需要持久化时用自己的 localStorage 或宿主 storageDomain，缺失时降级。
- git 一律只读：子命令走白名单，diff 固定 `--no-ext-diff --no-textconv` 与空 `GIT_EXTERNAL_DIFF`，不做 push。
- 数据库口令只在宿主进程：所有读响应只报「有无密码」，env 引用只提供密码与缺省库；控制台的 readOnly 是事故护栏，真正的边界是数据库角色。
- `lib/` 与清单入库；`private` 包不参与市场索引；包内 `files` 白名单控制发布面。
- 客户端插件依赖宿主版本，老宿主会静默不挂载；宿主半改动需要重启宿主，客户端改动刷新页面即可。
- 无自动化安装器；安装、升级与回滚都要读者自己动手。

## Brand Commitments

- 安装即用：一条 profile 依赖或一段 cordis patch，不需要构建步骤。
- 键位属于用户：可录制、可改、可回退；录制期与运行期共用同一份校验，存得下的键一定按得动。
- 不假装成功：剪贴板三条路径、终端上限、连接失败、降级路径都显式说明，不把失败画成成功。
- 只作用于目标：键盘修正不写聊天滚动容器的 `scrollTop`；面板切换与自动建面板不抢输入框焦点。
- 视觉服从皮肤 token：半透明皮肤下把面板画实色，弹窗、浮层、菜单与 Toast 同样自己画底，不让壁纸或正文叠到字符后面；主题切换不重启。
- 中文优先，术语保留英文原词；错误状态写清下一步，而不只报错。

## Evidence on Hand

- 根 README 与各包 README：安装、能力、边界与已知限制。
- `.planning/codebase/`：STACK、ARCHITECTURE、STRUCTURE、CONVENTIONS、TESTING、INTEGRATIONS、CONCERNS、PAGES。
- 测试：各包 vitest 套件，按包跑（如 term-dock 115 个）；类型检查与 `lib/` 构建产物。
- 真机证据：`docs/debug/<YYMMDD>/` 下的前后截图（git-ignored，作为验收材料）。
- 分发产物：`market/index.json` 与 `market/awesome/`，由脚本从包元数据派生。
- 发行物：各包 `lib/`、`skin.json`、`dsh-plugin.json`、`cordis.patch.yml` 与 `locale/{zh,en}.json`。

## Product Principles

- 一个包补一个宿主面；能软降级就不硬依赖。
- 能测量就不猜：截图、读数、退出码作为验收，模型与子代理的自述不算。
- 安装零构建：`lib/` 入库、清单自描述、市场产物派生。
- 状态属于用户：键位、面板宽度、布局、终端作用域都要可解释、可恢复、可回退。
- 先保真再扩写：文档与实现不一致时，先让文档说真话，再谈新能力。

## Accessibility & Inclusion

- 键盘可达：主要操作不依赖指针；翻页以半屏为单位保留上下文；输入框 Home/End 跟随光标语义而不是滚动聊天区。
- 尊重 `prefers-reduced-motion`：开屏与边动效不强制播放。
- 文本可读性优先：终端与面板保持实色底，肤色（皮肤半透明）不牺牲正文字符的对比度。
