# UltraThoughts：dsh-testboard 兼容 Go 项目

来源：用户在 vitest monorepo 布局修复（dsh-plugins 06244d5）之后直接提出「兼容下 go 项目」。场景：86links-2027 是前端 vitest + 后端 Go 的多语言 monorepo，测试 tab 目前只认 vitest；动机是让看板覆盖仓库完整测试集（backend 81 个 `_test.go`、约 29 个包[^go-scope]）。范式：ultra 六角度；契约：只分析不落地，判据与方案交还。

## 目标定义性属性

- D1 多语言全量：86links-2027「运行全部」同时产出 vitest 与 go test 两侧读数。证伪：跑一轮后 snapshot 同时含 `frontend/*` 与 `backend/*` 行，用例数对得上两侧终端统计。
- D2 Go 读数保真：pass/fail/skip/子测试/编译错误五态归因正确，失败带源文件行号。证伪：五态临时模块 fixture[^synth] 上面板，与终端 `go test` 输出逐条比对。
- D3 vitest 零回归：dsh-plugins 自身与纯 vitest 工作区行为不变。证伪：现有 566 用例全绿、preview snapshot 字节不变。
- D4 Go 文件级重跑是补丁：点 `_test.go` 只跑该文件的测试函数，只换该行。证伪：重跑后其余行读数不变，该行用例等于文件内 `func Test` 集合。
- D5 活增量：Go 用例运行中逐条落地。证伪：运行中轮询 `/run`，`cases` 随时间增长（test2json 天然增量，缓存命中也回放事件流[^cache]）。
- D6 闸门不误判：纯 Go 工作区不再报 no-vitest；两者皆无报 no-runner。证伪：四类工作区（纯 vitest/纯 Go/混合/皆无）探针。

## 需求范围

做：`go test -json` runner；混合工作区双 runner；Go 文件级重跑；外部 Go 报告导入；闸门与措辞泛化。

不做：用例级重跑（行是文件，另feature）；bench/fuzz 执行（只映射 skip）；覆盖率；golangci-lint（是 lint 不是 test）；客户端分组布局感知（`frontend/*`、`backend/*` 都落根组 `.`，与上一轮交还的设计项合并决策，本轮不扩）。

边界：go.work 多模块本轮只探测 `use` 列表里的模块根，单模块是 86links 现状；多模块并行跑作为扩展点留接口不实现（决策 E）。

## 架构

现状链路：routes → index 装配（hasVitest 闸门）→ run-engine（单子进程，verbose 活流 + json 文件权威）→ run-plan（vitest argv）→ vitest.ts 解析 → results-store/report-import → client（live.ts/model.ts，runner 无感）。

改动落点：

- 新增 runner 缝层：把「一轮」抽象成 RunnerPlan：argv/cwd/cleanup、live(chunk)→活事件、final(raw)→TestSnapshot、路径映射表。vitest 现有逻辑原样包成 vitest runner（parseVerboseOutput/parseVitestJson 零重写）；go runner 新写。
- run-engine 是最大的结构改动：absorb/settle 现硬编码 vitest 解析与 outputFile 读取[^engine]，改调缝层；混合 all-scope 从单子进程变双子进程，活流合并、settle 合并、cancel 广播。合并函数纯函数化（cases 按 atMs 序拼接、completedFiles 并集、series 重算、failures 拼接），可单测。
- run-plan 变 dispatch：探测工作区 runner 集合；all 返回多 plan；file 按路径归属选单 runner（`backend/*`→go 包，`frontend/*`→vitest 成员，复用上一轮布局逻辑）。
- index 闸门：hasVitest → resolveRunners；空集报 no-runner（新错误码，客户端加一条措辞；error 不持久化，无兼容负担）。
- 新 host/go.ts：test2json 解析 + 两层映射（见数据节）。
- report-import 加 `.go.json` 后缀，复用 go 解析。
- client 几乎零改：live.ts 的 statusSource 硬编码改透传（消费点仅类型与这一处[^status-source]），model.ts union 扩 "go"/"mixed"。view/分组/编辑器不动。

## 数据

test2json 事件实测形状[^real][^synth]：Time、Action（start/run/output/pass/fail/skip）、Package（模块全路径）、Test（可选，子测试带 `/`）、Elapsed（秒浮点）、Output（fail/skip/log 带 `file:line:` 前缀）、OutputType（frame/error/无）、FailedBuild（编译错误包级 fail 携带）。

映射两层：

- Package→目录：读 go.mod 首行模块路径（实测 `gitee.com/ChinaLinks/86links-2027/backend`[^gomod]），TrimPrefix 后拼模块根；go.work `use` 列表给多根。
- Test→文件：每包扫一次 `_test.go` 的 `^func (Test|Fuzz|Benchmark)` 声明建名→文件表（同包同名函数编译不过，天然唯一）；子测试归父文件；fail 的行号直接取 output 事件的 `file:line`，比 vitest 的标题反查更准；pass 无 output 时靠声明表。

计数纪律：父测试聚合事件（`TestSub` 在子测试之后的 fail/pass）不进 cases，判据是「名字是另一个 Test 的 `/` 真前缀」；子测试全名 `TestSub/bad` 作 case name，与 vitest describe 链拍平现状一致。

缓存：go test 缓存按内容寻址且命中回放完整事件流（实测 20 行与真跑一致[^cache]），故 `-count=1` 非必需，默认开缓存换重跑速度；代码改动自动使缓存失效，读数诚实。

快照形状不变（version 2），statusSource 扩 "go"/"mixed"；results-store/history/外部导入契约不变。

## 模块

新增：host/go.ts、host/runners.ts（缝类型 + vitest 包装 + go 包装 + 探测 dispatch）。
改动：run-engine（缝化 + 多子进程合并）、index（闸门）、shared（no-runner、statusSource union）、report-import（后缀）、live.ts（透传）、copy.ts（措辞）。
不动：routes、results-store、state-reader、model 分组、view、editor、build 脚本（客户端零增长，预算安全）。

## 测试

红先行，fixture 用本轮丢弃区两份事件流原文入库（test/fixtures/go-*.jsonl，真实 + 五态合成）：

- go 解析单元：五态映射、子测试不双计、FailedBuild 归因、模块前缀剥离、file:line 提取、缓存回放形状。
- 映射单元：临时目录声明表扫描、子测试父文件。
- engine 合并单元：fake subprocess 双子进程，合并序、cancel 广播、单子进程崩溃不拖掉另一侧读数。
- dispatch 单元：四类工作区闸门；file-scope 路径归属；go 单文件 plan 的 `-run` 锚定正则等于文件 func 集合、cwd=包目录。
- 端到端探针：temp/probe-testboard.mjs 扩 go 分支，真实 backend 单包 + 单文件重跑；混合全量真跑一次作验收（D1）。
- 回归：566 + 新增全绿（D3）。

## 工程

无新依赖。go 二进制走 PATH（本机 go1.27.2 与 tooling/versions.json 钉一致[^versions]）；GOTOOLCHAIN 继承环境（auto），与终端行为一致，不替用户改工具链语义。cwd 跟门禁走 backend 模块根（Taskfile backend:check 即 `go test ./...`[^taskfile]）；集成测试有 `//go:build integration` 隔离，默认不跑，与门禁「无数据库测试」口径一致[^integration]。cancel 走现有 AbortSignal/graceMs 广播。宿主半 lib 增几百行、客户端零增长；生效需桌面端重启（同上一轮）。README 与 flow-mem 锚点同步更新。

## 决策项（交还）

- A 多子进程并行 vs 串行：推荐并行 + 纯合并函数。代价 engine 结构改动约 200 行加合并测试；收益 wall time 不叠加、活叙事统一。串行省结构但叙事两段、时间翻倍。
- B 编译错误包归因：推荐 run.message 列 FailedBuild 包、snapshot 保留其余包读数（go -json ./... 单包构建失败不中断其余包，实测[^synth]）。整轮 error 的 vitest 现语义会丢读数，不推荐照搬。
- C statusSource：union 加 "go"/"mixed"，最小改；消费点已核实仅两处。
- D 分组布局感知：独立显示设计决策，与 frontend 遗留项合并，本轮不做。
- E go.work 多模块：默认本轮单模块探测、多 use 留接口；若要做一起，测试面扩多根合并，代价约 +100 行。
- F no-vitest → no-runner 措辞：直接替换，error 不持久化无兼容负担。

## 证据边界

实测：真实/合成/缓存三份事件流、模块路径、go 版本、Taskfile 门禁形态、81 测试文件、integration build tag、engine 与客户端缝源码、statusSource 消费点。
待实施期首步验证（低风险，不阻塞设计）：subprocess 服务对 PATH 内 `go` 的解析行为；混合全量 wall time（验收时实测）。

代价估计：宿主新增/改动约 700 行 + 测试约 400 行 + fixtures；客户端约 10 行；不碰团队仓；桌面端重启生效。

[^go-scope]: [backend 测试文件清单](/Users/lionad/Github/86Links/86links-2027/backend): find 实测 81 个 _test.go；项目档记 go test ./... 29 包全绿（261120）。
[^synth]: [合成五态事件流](/Users/lionad/Github/Lionad-Morotar/dsh-plugins/temp/go-json-synth.jsonl): 临时模块 /tmp/dsh-testboard-go-probe，pass/fail/skip/子测试/FailedBuild 原文。
[^real]: [真实事件流](/Users/lionad/Github/Lionad-Morotar/dsh-plugins/temp/go-json-real.jsonl): backend/internal/infra/datascope，go test -json -count=1。
[^cache]: 缓存回放实测：datascope 二次不带 -count=1 仍 20 行逐用例事件；失败包不缓存（合成模块二次为真跑）。
[^engine]: [run-engine.ts](/Users/lionad/Github/Lionad-Morotar/dsh-plugins/packages/dsh-testboard/src/host/run-engine.ts): absorb 硬编码 parseVerboseOutput（616 行）、settle 硬编码 readFile(outputFile)+parseVitestJson（732-747 行）。
[^status-source]: [live.ts:127](/Users/lionad/Github/Lionad-Morotar/dsh-plugins/packages/dsh-testboard/src/client/live.ts#L127) 硬编码 "vitest"；[model.ts:57](/Users/lionad/Github/Lionad-Morotar/dsh-plugins/packages/dsh-testboard/src/client/model.ts#L57) union；view 无消费。
[^gomod]: [backend/go.mod](/Users/lionad/Github/86Links/86links-2027/backend/go.mod): module gitee.com/ChinaLinks/86links-2027/backend；[go.work](/Users/lionad/Github/86Links/86links-2027/go.work) use ./backend。
[^versions]: [tooling/versions.json](/Users/lionad/Github/86Links/86links-2027/tooling/versions.json): go 1.27.2；本机 go version 实测一致。
[^taskfile]: [Taskfile.yml:56-64](/Users/lionad/Github/86Links/86links-2027/Taskfile.yml#L56-L64): backend:check 在 backend cwd 跑 go test ./... 与 GOWORK=off 对照。
[^integration]: [transaction_integration_test.go](/Users/lionad/Github/86Links/86links-2027/backend/internal/infra/database/transaction_integration_test.go): 首行 //go:build integration。