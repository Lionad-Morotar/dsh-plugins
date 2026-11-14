# dsh-repo-tasks

会话顶栏「仓库任务」action：npm scripts 浏览、一键启停、跨重启持久化的工作区级任务面板。它占 `conversation.session.header.actions` 的 order 30，排在宿主后台任务（jobs，order 20）右侧；脚本进程由宿主 detached 托管，数据面是宿主的五条 `/repo-tasks/api/*` 路由。

## 安装

```jsonc
// ~/.dsh/profiles/web/package.json
{
  "dependencies": {
    "dsh-repo-tasks": "link:<checkout>/packages/dsh-repo-tasks"
  },
  "dsh": { "profile": { "bundles": ["…", "dsh-repo-tasks"] } }
}
```

```yaml
# ~/.dsh/profiles/web/cordis.patch.yml
- insert:
    - id: repo-tasks
      name: 'dsh-repo-tasks'
```

`dsh plugin --profile web install` 后重启宿主；desktop 用插件管理器装同一个 `link:` 路径。`lib/` 是提交入库的产物，安装态不跑构建。

宿主半是任务的所有者：脚本进程由宿主 spawn，日志与状态写在宿主数据目录，改宿主半后要重启宿主，热重载只覆盖客户端。老宿主没有 `webServer` 服务时五条路由不挂载，客户端拿不到数据会退回空态提示，按钮不会变出一个假面板。

## 核心能力

- 位置与视觉：占 `conversation.session.header.actions` 的 order 30，紧跟 jobs（order 20）。28×28 幽灵按钮，460px 容器断点下只留图标，hover 150ms 打开、离开触发器与 portal 后 120ms 关闭、点击 pin 并自动聚焦搜索框（hover 打开不抢焦点，面板内点击不夺焦）、ArrowDown 打开并聚焦搜索框、Escape 与外部指针关闭、Tab 在触发器与 portal 列表之间搭桥。这套交互逐项对齐 jobs 控件，读者在两个控件之间来回不需要重新学。图标是 IconPlayOutlineRegular 的播放形，jobs 用 layers 系：一个是「跑脚本」，一个是「看后台」，形状先说话，tooltip 再补充。
- 枚举答「这里能跑什么」：根 package.json 加 pnpm-workspace.yaml 声明的成员，glob 支持 `*`、`?` 与整段 `**`（`app/**` 含 `app` 自身），`!` 开头的项是排除。每个成员的包管理器按 lockfile 探测序 pnpm → npm → yarn 判定，一份 lockfile 都没有时缺省 pnpm：迁移中的仓库可能同时躺几份 lockfile，展示与执行用的运行前缀必须与团队真实装依赖的那份一致。枚举刻意零运行时依赖：workspace yaml 只读顶层 `packages:` 列表，glob 手写展开，不追符号链接以免成环；没有 package.json 或没有 scripts 的成员静默跳过，结果去重、字典序、根包在前，两次读同一份磁盘产出字节级一致，客户端轮询之间 diff 得便宜。git submodule 从 `.gitmodules` 逐节解析 path 并标 submodule，但只跟随 workspace 认领的挂载点：workspace 成员资格是仓库对「参与我的构建/dev 循环」的表态，未认领的子模块（只读参考挂载）不进任务面。认领的子模块自带的 pnpm-workspace 成员与嵌套 submodule 按同一认领规则递归跟随（深度上限 3、visited 集合防环，绝对路径与 `..` 段丢弃）；子模块根被 workspace glob 命中时保留脚本但改标 submodule，仓库边界优先于碰巧命中它的 glob；无脚本的子模块根在有成员包时仍出空分支节点。
- 树形与计数：触发器读工作区可启动脚本总数，仅有运行中任务时追加「N 运行中」后缀，未启动不再显示误导性的「0 个」；roster 轮询挂载即跑（页面可见时 2s 一轮），切换会话后计数无需悬浮即刷新。可启动区是 repo/submodule/subpackage 树，按 pkgPath 祖先关系 nesting：根节点取工作区目录名，submodule 节点带边界徽标，有运行中任务的节点显示子树计数；折叠态按工作区记忆在 localStorage，记忆缺失或损坏降级为全展开，绝不藏脚本。列表上方固定实时搜索行：大小写不敏感子串匹配脚本名、命令与包路径（包路径命中保留整包脚本），命中片段高亮，搜索时强制展开所有分支但不改动记忆折叠态，右侧实时匹配计数，Esc 先清查询再关面板。脚本可置顶：pin 按工作区记忆，是坐标而非快照，命令改名仍跑包当前声明、脚本被删显示「已不存在」并禁用启动；置顶区独立成段带包路径徽标，搜索同样过滤置顶区。
- 一键启停：启动按 {workspace, pkgPath, script} 幂等，同三元组已有运行中或停止中的任务时返回 409 already-running，连点、双击、两个窗口同时按都起不出第二个 dev server。停止是 two-press：第一下把停止钮展成带文字的确认胶囊，3 秒内再按才真发请求，超时、失焦或任务先行落定都会解除，悬停误触带不走一个跑了两小时的服务。宿主收到停止先 SIGTERM，5 秒宽限后进程还在就升级 SIGKILL；信号 0 探活拿不到退出码，终态一律记 exitCode null，被请求的停止收敛为 finished，无人申请的死收敛为 failed。
- 跨重启持久化：任务以 detached 加 unref 方式 spawn，脱离宿主进程组，宿主崩溃或插件重载不会拖走运行中的任务；stdin 接 /dev/null，子进程不会拽住宿主的输入。状态与日志落 `<dshHome>/repo-tasks/<workspace-hash>/`（默认 `~/.dsh/`，hash 是规范化工作区路径 sha256 的前 16 位，非 git 目录照常工作），state.json 每次状态迁移走临时文件加 rename，宿主崩在任何一步都只留旧态或新态之一。宿主重启后第一次拉名册自动 re-adopt：pid 还活着的任务保持 running 继续被台账托管，pid 已死的老任务如实落 finished 或 failed，不假装还在跑；re-adopt 折进每次名册轮询里，重启自愈不需要专门路由或清扫按钮。
- 输出面板与名册分区：展开一条任务，行内嵌 TerminalBlock 显示累积输出，2 秒一轮带 `?after=` 字节游标增量拉取；游标只认响应里的 logBytes 权威总量，空片也推进游标，不重读、不跳字，单片上限制 64KiB，解码避开多字节字符边界，半个字由下一片补齐。复制按钮复制的是命令行本身，不是输出文本，读者贴给模型或同事时拿到的是可执行的那串。活任务按开始时间排在最前，已 settled 的任务折进带计数的折叠区，没有活任务时默认展开。
- 数据面：宿主五条路由 `/repo-tasks/api/{scripts,roster,start,stop,output}`，处理函数全是从请求描述到响应体的纯函数，方法门控、白名单校验、re-adopt 顺序、每个错误分支都注入假依赖单测，transport 适配层只读 body、调一个 handler、序列化结果。客户端只发坐标不发命令行：start 时宿主重新从磁盘读 scripts 白名单，拿着过期快照的客户端跑不了包已经不声明的脚本，pkgPath 拒绝 `..` 段；整条链路 argv-only，不拼 shell 字符串。依赖抛错被守卫折成带 code 的 500 信封，客户端轮询拿到的是可解释的错误态，而不是无响应把轮询钉死。

## 本地任务（.dsh/repo-tasks/repo-tasks.local.json）

有些命令不属于任何 package.json：一次性的数据迁移、`docker compose up`、某个还没建 manifest 的目录里的脚本。这类命令写进工作区根的 `.dsh/repo-tasks/repo-tasks.local.json`，面板会把它们挂成一组「本地任务」。这是每人自用的文件，建议把 `.dsh/repo-tasks/` 加进 `.gitignore` 不入库；工作区里没有这个文件时，面板行为与没有这节功能时完全一样。

最小的一份长这样：

```json
{
  "tasks": [
    {
      "name": "migrate",
      "command": "docker compose run --rm app migrate",
      "description": "跑一遍开发库迁移"
    }
  ]
}
```

顶层只认 `tasks` 数组，每条只认 `name`、`command`、`description` 三个键。`name` 是面板上的行名，也是启动时定位任务的坐标，trim 后不能为空、不超过 80 字、且整份文件内不能重名；`command` 是交给 shell 的整条命令行，trim 后不能为空、不超过 4000 字；`description` 可省，trim 后不超过 200 字，trim 成空串就当没写。校验是原子且 fail-closed 的：多写一个键（比如 `cwd`、`env`）、少写 `command`、重名、超长、JSON 语法错，任何一条不过整份文件都不生效，面板只显示一条原因行并指出是第几条的哪个字段。宁可整份不挂载也不半挂载，因为半份列表会让人分不清「我写错了」和「这条我本来就没写」。

执行走平台 shell：posix 上是 `/bin/sh -c <command>`，Windows 上是 `cmd /d /s /c <command>`，所以管道、`&&`、引号都按 shell 的规矩来。cwd 固定是工作区根，不是 `.dsh`，因为 `.dsh` 只是这份文件的坐标而不是一个目录。启动仍按 `{pkgPath, script}` 幂等，本地任务的 pkgPath 恒为 `.dsh`、script 就是 `name`，所以同一个本地任务连点两次也只起一个进程；日志落盘、字节游标增量拉取、two-press 停止与 SIGTERM 到 SIGKILL 的升级，全部与 npm scripts 走同一套台账，没有第二条执行路径。

位置是固定的：本地任务独立成段，排在用户置顶区之前，段内顺序就是文件里的声明顺序，不重排也不排序，改完文件看到的第一行就是文件里的第一行。搜索同样过滤这一段，按 `name` 与 `command` 匹配，不按 `.dsh` 路径匹配，因为这一段不显示包路径徽标，按路径命中会让人看不出自己匹配到了什么。

文件无效时整段不挂载，只留一条原因行，其它包的脚本照常列出照常能启动。改完文件不需要重启宿主：面板每次轮询都会重读它，保存即生效。只有改宿主半代码才需要重启。

一处边界值得写明白：整条链路 argv-only 的约束针对的是客户端请求，客户端永远发不出被 shell 解释的字符串；shell 分支只服务这份本地配置文件，而它是用户自己手写、自己机器上的文件，不是任意请求能注入的输入。

## 已知边界

- yarn 按 classic 语法起（`yarn --cwd dir run script`），因为 lockfile 探测认的就是 classic 的 yarn.lock；yarn berry 不在范围。普通目录里嵌套的 workspace 不递归，嵌套 workspace 只沿认领的 submodule 链跟随（深度上限 3）；workspace 外的 vendored 子模块不显示，需要时把挂载点写进 workspace globs 即纳入。非 git 工作区照常工作，workspaceHash 基于路径而非仓库。
- 宿主重启把 SIGKILL 宽限计时器一起带走：重启前停在 stopping 的任务没人替它升级信号，re-adopt 时刻原样保留 stopping，由 registry 的 pid 探活轮询（默认 1.5 秒）在进程死掉后收割为 finished，最坏多等一个轮询。
- 「清空」只清客户端 settled 区的显示，台账记录与日志文件留在磁盘，之后再 settle 的任务会正常重新出现；长期积累需手动清 `~/.dsh/repo-tasks/`（或 `DSH_HOME` 指向下的同名目录）。
- 460px 断点是 CSS 容器查询，假设 slot 的渲染环境自带 containment，与 jobs 控件是同一个假设。
- 任务只在宿主台账里可见，模型侧启停工具（agent 操作任务）v1 不做。

## 验证

单包：`pnpm --filter dsh-repo-tasks test`、`typecheck`、`build`。

测试把四件事当产品决策守：脚本枚举（根包、glob 成员、`!` 排除、pm 探测序、坏 JSON 静默跳过）、任务台账状态机（幂等启动 409、two-press 停止、SIGTERM 到 SIGKILL 升级、探活收割、原子落盘）、重启 re-adopt（活 pid 收养、死 pid 如实落终态、stopping 不收养交轮询）与五条路由（方法门控、白名单、字节游标、依赖异常折 500）。真实进程、真机 hover 与长任务输出仍是真机验收：打开面板应看到当前工作区的脚本分组，点启动后按钮位置变成状态点与走时，3 秒内连按两次停止能把任务停掉，宿主重启后活任务仍在名册里、死任务如实标 finished。宿主路由可直接 `curl 'http://127.0.0.1:<port>/repo-tasks/api/scripts?sessionId=<id>'` 验证，`roster`、`output` 换 query 即可。

## 结构

宿主半在 `src/host/`：`index.ts` 只做装配（解析 dshHome、有界轮询等 webServer、注册路由、卸载时 dispose 注册表与定时器），`registry.ts` 是任务台账与状态机（幂等启动、停止宽限升级、pid 探活收割、state.json 原子写），`spawn.ts` 把 pm 翻译成 argv 并 detached 起进程（pnpm 用 `-C`、npm 用 `--prefix`、yarn 用 `--cwd`，目录前缀旗标错了会静默跑错目录，所以三家分开写），`reaper.ts` 是重启 re-adopt 的纯函数半（活 pid 收养、死 pid 如实收敛），`scripts.ts` 是零依赖枚举（workspace yaml 行扫描、glob 展开、lockfile 探 pm），`log-reader.ts` 按字节游标切片日志（64KiB 上限、多字节边界回退），`routes.ts` 是五条路由的纯处理函数与前缀注册适配。两半共享的线形状在 `src/shared.ts`（任务与响应、状态机词表、路由前缀）。

客户端半在 `src/client/`：`index.ts` 注册字典与 header action，`RepoTasksAction.tsx` 管 popover 机械（hover/pin、名册与输出轮询的生命周期、kill 相位、Tab 搭桥、按会话重置全部数据槽、树渲染与折叠态），`task-row.tsx` 是任务行与脚本行（状态点、走时、two-press 停止、内嵌 TerminalBlock 面板），`tree.ts` 是树构建与按工作区折叠记忆的纯函数（最近祖先 nesting、空分支剪掉、localStorage 损坏降级），`trigger-label.ts` 是触发器计数文案纯函数，`api.ts` 是五条路由的 fetch 面（同源相对路径，每个信封先校验形状再相信），`locales.ts` 是中英文案，`styles.ts` 把构建期挤压过的样式表装进文档，`RepoTasksAction.module.css` 是全部规则，scoped 在 `data-repo-tasks` 下。
