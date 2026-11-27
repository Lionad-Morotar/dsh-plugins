# dsh-pg-console

DeepSeek Harness 的 PostgreSQL 控制台：在会话里开一个「PG 控制台」标签页，浏览结构、
跑查询、看结果，并在可写条目上做暂存编辑。

当前是收尾片（S13）：六页（概览 / 结构 / 数据 / REPL / 编辑器 / 性能）与写路径全部落地后的
基线收口。本片把 REPL 自带的结果/错误渲染合流到共享的 `results.tsx`，按全量 tab 实测重钉
七个产物的体积上限，补上窄窗（<900px）的 tab 条横滚与数据页堆叠，跑完整浏览器验收 sweep
与全量门，并把包计数、能力族与发行事实同步进仓级文档。写路径的语义仍如前：编辑先暂存
（单元格修改、新增行、删除行），审阅面板逐条列出将执行的语句与问题，提交时整批进入一个显式
事务；readOnly 是事故护栏不是安全边界，真正的边界是数据库角色。

## 现在能看到什么

- 会话顶栏多一个「PG 控制台」标签（`conversation.view`，order 150，排在工作台既有视图之后）。
- 标签页内分「概览 / 结构 / 数据 / REPL / 编辑器 / 性能」六页。REPL、编辑器、数据与性能面板
  本身是懒分块（`client.repl.js` / `client.editor.js` / `client.data.js` / `client.perf.js`），
  结构面板里的关系图也单独成块（`client.schema.js`，webcola 随块走），第一次用到才取，
  启动包不为它们付费。窄窗（<900px）下 tab 条自己横向滚动、数据页两栏改上下堆叠，页面不横向溢出。
- REPL 的编辑器上方是 SQL 会话条：状态与后端进程、八项白名单默认值（只列白名单，没有
  改只读模式的行）、当前运行态、保存/清除/打开/刷新/关闭。执行过一次查询后会话条自动接上
  那条钉住的连接并显示事务态；降级会话会指名是哪个默认没应用上。
- 网关在线后是连接注册表：实例（host/port/用户/凭据来源）按条目（database）分组平铺，
  每条目带只读标记。
- 新增/编辑实例支持两种凭据来源：直接存密码（编辑时留空即保持原密码），或只读引用
  env 文件里的 PostgreSQL URL（连接时解析，永不写回）。
- 「从 env 导入」读一个 env 文件列出候选（host/port/database/用户，密码只显示有无），
  选一条即可一次建好实例与它的首个条目；这个条目默认只读（指向的库已经存在，不能因为一次
  导入就变成可写），需要写权限时再编辑条目取消勾选。
- 删除实例/条目有内联确认，删除结果如实报告级联：条目数、历史条数、会话默认条数，
  以及释放的执行与 SQL 会话数。
- 「测试连接」报告服务器版本；「数据库」列出非模板库数量与维护库。凭据错误（28P01）
  与 env 文件缺失/解析失败都各自成态。
- 绑定分两层：工作区默认（持久化，键是工作区 realpath）与会话覆盖（宿主内存，重启回落），
  覆盖可显式清除。
- REPL 页：输入一条 SQL（⌘/Ctrl+Enter 或点「执行」），结果按「一行一个可展开对象」渲染，
  列名来自服务器返回的列描述符；`bigint`/`numeric` 带 `n` 后缀以区别于文本，`timestamptz`
  以 ISO UTC 显示。错误按 20 态 SQLSTATE 映射给出状态、服务器原文与（语法错时）行/列标记，
  光标同时落到 textarea 的对应位置。
- 编辑器页（`client.editor.js`，CodeMirror 6）：
  - 补全数据来自 `GET schema?domain=completion&scope=all`，嵌套形状原样交给
    `sql({dialect: PostgreSQL, schema: data})`；数据里有 `public` 时它是默认 schema，
    所以在 `FROM agent_to` 处直接出 `agent_tools`，敲 `agent_tools.` 出它的列。
  - 「刷新补全」带 `knownVersion` 请求：目录没变走 `unchanged` 短路，版本变了才用
    CodeMirror `Compartment` 换掉语言扩展，已打开的补全状态不因每次渲染重建。
  - `$1…$n` 参数由客户端扫描（跳过字符串、引号标识符、注释与 `$tag$` 块）生成输入框，
    执行时按位置放进 `POST execute` 的 `params`；类型由服务器按上下文推断。
    空值按空串发送；不提供显式 NULL 标记与命名参数（PostgreSQL 没有命名参数）。
  - ⌘/Ctrl+Enter 执行；结果与错误卡与 REPL 共用同一套渲染（`results.tsx`），
    语法错的行内 `^` 标记与光标落位一致。
- REPL 的生命周期控件：
  - 单语句结果超过一页时出现「加载更多」，按 `executionId` 续取下一页并追加到当前结果；
    游标尽后按钮换成「已加载全部 N 行」。
  - 执行期间「执行」旁出现「取消」，向网关发 `POST cancel`；结果落在 `canceled` 态。
  - 多语句中途报错时，错误卡上方先列出失败前已完成语句的结果，并说明隐式事务已回滚。
  - `transaction-aborted`（25P02）多一个「回滚事务」按钮，执行 `ROLLBACK` 后回到 idle。
  - 超过 `cellByteLimit` 的 cell 显示「已截断，共 N 字符/字节」徽章与前缀预览，不把前缀
    假装成完整值。
- 「数据」页（`client.data.js`）：
  - 左栏是从 `GET schema?domain=tree` 来的表清单（可筛选，标 schema 与列数）；选中一张表就发
    `SELECT * FROM "schema"."table"`，`source=data-read`，每页 200 行。
  - 网格按结果列描述符取列，不按对象键名：JOIN 出来的两个同名 `id` 各占一列、各自取值。
    表头显示列名与 `format_type`（`vector(1024)`、`text[]`、`chat_role` 都保留修饰）；
    首列与表头 sticky，宽表在自己的滚动容器里横向滚动。
  - 空表仍然显示列：`eval_scores` 0 行时表头照常画出来，下面写明「这张表没有行」。
  - 每格是类型查看器的摘要：bytea 显示十六进制前缀 + 真实字节数徽章，vector 显示维数与前几个数，
    text[] 显示数组摘要，jsonb 对象显示键名与键数，enum 显示标签，timestamptz 显示本地时间。
  - 点格子打开右侧抽屉：jsonb 对象/数组是可折叠树（默认只展开根，数组每 50 项「显示更多」），
    jsonb 字符串标量走文本面（typeof 分流）；text[] 同时列出元素与 PostgreSQL 字面量，
    便于和 psql 输出对照；vector 列出全部维度；bytea 是十六进制 dump（前缀 + 真实字节数）；
    enum 列出允许值；timestamptz 给出 UTC 原文与浏览器本地时间。
  - 超过 `cellByteLimit` 的格子只显示前缀与「已截断，共 N 字符/字节」；抽屉里点「加载完整值」
    经 `POST cell` 取回全值后再按类型渲染，取不到时如实报 `cell-not-retained` 的原因。
    全值只为首页的行保留（见「截断与 retention」），续取页的截断格不显示该按钮，抽屉写明原因。
  - 结果超过一页时「加载更多」按 `executionId` 续取，回包按当前 grid 的 `executionId` 守卫：
    读者在续取途中换表时，旧页的行不会拼进新表。离开表或换表时 `POST release` 收口游标。
  - 表清单与「结构」面板一样带 `public / 全部 schema` 切换（默认全部用户 schema），
    条目把 `search_path` 指向非 public schema 时仍能浏览到表。
- REPL 与编辑器各有一条「历史」面板（可开合，开合状态记在浏览器）：
  - 按连接条目读取，50 条一页、最新在前，「更早的记录」用上一页最旧一条的 id 做游标。
  - 每行显示来源（REPL/编辑器/数据读/数据写/性能）、状态（成功/失败/已取消）、语句数、
    行数、耗时与开始时间；SQL 超 32 KiB 的条目带「已截断（原 N 字节）」，带参数条目带
    「带参数」标记，失败条目显示服务器原文。
  - 「加载」只把文本填回输入框并提示「按运行才会执行」，绝不自动执行；带参数的条目与写入
    审计条目没有加载按钮。写入审计条目另有一行「审计只读，重做请走数据编辑」。
  - 单条「删除」即时生效；「清空」需要两段式确认（3 秒内再点一次）。
  - 宿主给出的 historyId 可以按 id 定位：面板逐页走到该条目、加框高亮并滚到可视区
    （性能页的 explain 结果回跳用这条通道）。
- 宿主半完全缺席时仍是 `gateway-unavailable` 降级态：写明探测的端点、失败原因并提供重试。
- 「结构」面板（视图内第二个标签）：
  - 连接条目选择器 + `scope` 切换（`public` / 全部 schema）+「刷新结构」。
  - 文本树按九类分组：表（含列/约束/索引子节点）、视图、物化视图、序列、函数、触发器、
    枚举、类型、扩展。每类标出对象数；点任一可点节点在右侧看 DDL。
  - 扩展清单只读：显示名字、版本与所在 schema，不提供安装/删除入口。
  - 指纹在刷新时短路：目录没变就显示「目录未变化」而不是重画一遍；`CREATE TABLE` 之后
    再刷新，版本变化、树跟着更新。
  - DDL 预览标注来源（目录函数 / 目录重建）。聚合与窗口函数、以及基础类型没有可生成的
    SQL 定义时，面板明说原因，不假装成功；同名约束/触发器/重载会列出候选供选择。
  - 「文本 / 关系图」模式切换。关系图（`client.schema.js` 懒分块，webcola 随块加载）把表画成
    节点、外键画成带箭头的有向边：public 口径 86 个节点、全用户 schema 87 个（含 drizzle），
    两口径的 FK 都是 51 条；端点不在当前口径内的外键不画，但数量在工具栏标出。同对表的多条
    外键按序号扇出，避免叠成一条线。右下角 minimap 画全图缩略与当前视口，点它即居中；拖拽
    平移、滚轮缩放，「放大 / 缩小 / 适应」三颗按钮改变视口。点表（或聚焦后按 Enter/Space）
    以 `table:<schema>.<name>` 焦点跳到「数据」页并选中该表；宿主的 `viewRequest` 与
    workbench focus 队列走同一条投递路径。
- 「性能」面板（`client.perf.js`，第五个标签）：
  - 上半是 `pg_stat_statements` 宽表：查询文本、总耗时、调用次数、平均耗时、行数。四个
    数值列都可点排序（`total_exec_time` / `mean_exec_time` / `calls` / `rows`），排序参数
    送到网关、由 SQL 的 `ORDER BY` 执行，客户端不重排服务端给的顺序。`calls` / `rows` 是
    bigint，保持十进制字符串并以分组形式右对齐。
  - 降级态分开说：扩展未安装（附 `CREATE EXTENSION` 提示）、扩展已装但服务端未预加载
    （附 `shared_preload_libraries` 提示）、当前角色读不到其他用户的查询文本（数字仍可用，
    文本显示为服务器的 `<insufficient privilege>`）。
  - 下半是执行计划：输入 SQL，可选 `ANALYZE` 与八个布尔选项。冲突项按当前状态禁用
    （`GENERIC_PLAN` × `ANALYZE`，`WAL`/`TIMING` × 非 `ANALYZE`）。响应里的历史条目 id
    直接显示在结果头上，原始计划 JSON 可展开对照。
  - treemap 每个计划节点一个矩形，面积是它在父节点权重中的占比；「时间 / 成本」切换改变
    权重（时间 = `Actual Total Time × Actual Loops`，成本 = `Total Cost`）。节点标签画在
    父节点自己的剩余区域上，避免与子节点标签重叠；悬停任一节点，右侧给出实际总时间、循环
    次数、两者乘积与自身耗时。

## 执行链

- 每条目一个 `pg.Pool`（max 4、idle 30s、连接超时 5s），readOnly 条目在取到连接的当场
  `SET default_transaction_read_only = on`（事故护栏，不是安全边界：GUC 是 `context=user`，
  会话内可关；真正的边界是只读角色）。池指纹含 host/port/user/database/ssl 与密码：
  env 文件里的密码轮换后旧池会被重建，而不是继续用创建时的旧密码拨号。
- `source=repl|editor` 的会话钉一条连接（键 `entryId × DSH sessionId`），事务状态取自服务器
  自己的 ReadyForQuery 指示；`source=data-read` 走无状态「取连接→执行→归还」。
- 会话默认（`entry.searchPath` + `session_config` 的 GUC 与 `role`）由同一个应用函数施加到
  两条路径：普通 GUC 走参数化 `SELECT set_config($1,$2,false)`（`search_path` 的逗号列表原样
  传入），`role` 走 `SET ROLE`；`session_config.search_path` 优先于条目的 `searchPath`。
  无状态读在归还连接前恢复借出时的值（游标未读完时延迟到游标收口），钉住会话在关闭时恢复；
  恢复失败的连接直接销毁而不是放回池里。任一默认应用失败即 fail-closed 答
  `defaults-apply-failed`（带 `context.guc` 与 SQLSTATE），不让读者在错误的 role/search_path
  下继续执行，钉住会话的那条连接同时被销毁。
- 每次执行的预算按「请求选项 > `session_config` 的 `statement_timeout`/`lock_timeout` >
  网关默认（30s/5s）」取一个值再 `SET LOCAL`；配置过的超时不会被网关默认值静默覆盖。
- 协议选择：无参数 SQL 先走 extended（pg-cursor，`rowLimit` 由 Execute 行数限制，默认 500），
  Parse 报 42601 且会话在 I 态时网关内部消费该错误、`ROLLBACK` 自己开的事务（不是用户的）
  并改走 simple；T/E 态不回落也不自动 rollback，返回 25P02 信封由读者决定；带参数永远 extended。
  网关不解析 SQL 数语句。回退发生在事务之外，`SET LOCAL` 的预算随 ROLLBACK 失效，因此回退前把
  执行/锁超时改设到会话级（先 `SHOW` 记原值，执行后复位）；simple 路径没有服务端行上限，
  多语句的大结果会整段进宿主内存后再按 `rowLimit` 截断（游标分页只覆盖 extended 单语句）。
- 游标生命周期：首页没读完时执行记录留下 portal、连接与事务；`POST fetch {executionId}` 续读
  下一页，游标尽则关 portal 并收口事务。`cursorIdleTtl`（60s）由惰性判据与一个 unref 定时器
  共同收口，超时后 fetch 答 `cursor-released`。同一 SQL 会话上的新执行先收口旧游标，避免
  网关自持事务被误判成读者事务；网关自持游标事务期间，响应里的 `session.transaction.status`
  按读者视角报 `I`（`cursor.hasMore` 才是待续取的信号）。
- `POST release {executionId}` 按执行模式分流：stateless（`data-read`）关游标、收口事务、把
  连接还池；钉连接只关游标、收口网关自持事务、**不还连接**（会话关闭才还）；读者事务内的
  portal 只关 portal，绝不 COMMIT/ROLLBACK 读者的事务。未知或已释放的 id 答
  `{ok:true, alreadyReleased:true}`。
- 事务控制语句（`BEGIN` / `START TRANSACTION` / `COMMIT` / `ROLLBACK` / `END` / `ABORT` /
  `SAVEPOINT` / `RELEASE` 打头）在 idle 会话上不套网关自持事务：否则 `BEGIN` 会被网关的
  `COMMIT` 一起收掉。这是保守的首关键字扫描，不是 SQL 解析；多语句的判定仍归服务器 Parse。
- 取消：`POST cancel {executionId}` 用一条新 `pg.Connection` 发 CancelRequest（协议要求
  取消请求不能走被取消的连接），成功才置执行记录的取消台账；随后到达的 57014 信封加性带
  `canceled:true`，客户端按台账优先、消息文本兜底区分「用户取消」与「语句超时」。
  `accepted:false` 表示没有在途执行，或驱动拿不到 backend key、请求根本没发出去。
- per-execution 预算：`statementTimeoutMs`/`lockTimeoutMs` 在网关自持事务里用
  `set_config(..., is_local=true)`（SET LOCAL 的函数形式），随 COMMIT 自动复位；在读者 T/E
  事务里先 `SHOW` 原值、SET LOCAL 新值，游标关闭时再 SET LOCAL 回原值（事务若已中止则跳过，
  那些值随事务一起消失）。事务块外不发 SET LOCAL（官方语义是告警且无效）。请求没点名预算时
  网关一条 SET 都不发（R14）：会话已有的值（连接基线 30s/5s 或读者保存的默认）就是这次执行
  的预算，不再被内置默认覆盖。
- 序列化：`bigint`/`numeric` 保持字符串，`timestamptz` 转 ISO 8601 UTC（保留微秒），
  `timestamp` 保留服务器原文，`bytea` 保留 `\x` hex，`vector` 文本解析为数字数组，
  `jsonb`/`json` 原样为对象。三个需要原文的 OID 用 per-client `types` 覆盖，
  不改宿主进程的全局 `pg.types`（同宿主其它插件不受影响）。
- 截断与 retention：超过 `cellByteLimit`（默认 64 KiB）的 cell 在 wire 上变成
  `{$trunc:{kind:"text"|"bytes", full, head}}`：text 按字符计 `full`、jsonb/bytea 按字节计，
  head 是原显示文本的前 2000 字符。全值只为被截断的 cell 保留在宿主侧：单次执行累计 8 MiB，
  全部保留执行再共享 64 MiB 总量预算——超总量时最旧执行的完整值先被丢弃（行仍在，只是
  `POST cell` 答 `cell-not-retained{reason:"beyond-retention-budget"}`），因此 32 条保留记录的
  最坏驻留从 256 MiB 收到 64 MiB。已释放的执行答
  `cell-not-retained{reason:"execution-released"}`。
- `POST cell {executionId,row,column,result?}` 里 `row`/`column` 是 `rows` 数组下标，因此 JOIN
  出来的两个同名列各取各的；`result` 加性指向多语句的第 N 个结果集（默认 0）。执行记录保留
  最近 32 条（更早的按最旧先逐，带游标的会先收口），`POST cell` 对超出范围的位置答
  `execution-not-found`。
- 边界：fetch 页的 cell 不留在网关，只能从当前页重新读取；
  数据网格据此只在首页的截断格上提供「加载完整值」。
- 连接卫生：每次从池里取到连接先 `RESET ROLE`、`RESET ALL`，再写入两个默认预算
  （`statement_timeout` 30s、`lock_timeout` 5s），只读条目再加
  `default_transaction_read_only = on`。`RESET ALL` 管所有运行时 GUC，但当前角色没有
  `pg_settings` 行，必须单独 `RESET ROLE`；没有这一步，关闭的会话会把 `SET ROLE` 带进下一次取用。
  无状态读（数据网格）借用连接后不在归还前单独复位：下一次取用时的这条重置同时清掉它应用
  的角色与 GUC，池是唯一的复位点。

## SQL 会话与默认

- 会话默认是八个白名单 GUC（`search_path` / `role` / `statement_timeout` / `lock_timeout` /
  `idle_in_transaction_session_timeout` / `default_transaction_isolation` / `TimeZone` /
  `work_mem`），只由面板显式保存，落 `session_config` 表（键 entryId，稀疏 map，空 map 即删除）。
  控制台里的 `SET` 只影响钉住连接运行态，永不自动保存。保存替换整张 map：被清掉的项会从活动
  会话上复位（超时回连接基线 30s/5s、其余 `RESET`），只复位网关自己应用过的值，读者自己
  `SET` 的运行态不动。
- 应用机制：普通七项走 `SELECT set_config($1, $2, false)`，值以参数直传，`search_path` 的逗号
  列表原样交给服务器（`"$user", public` 是两个条目，不是一个 schema 名）；`role` 没有
  `pg_settings` 行，单独 `SET ROLE <quote_ident>` / `RESET ROLE`。优先级
  `session_config.search_path` > 条目的 `searchPath` > 服务器默认。
- 无状态读吃同一份默认：`source=data-read`（数据网格）取到连接后经同一应用函数应用同一张
  map，失败即答 `defaults-apply-failed` 并丢弃该连接。网格与 REPL 因此看到同一个
  `current_user` 与 schema 视角；应用过的值不在归还前单独复位，由下一次取用的池重置清理。
- fail-closed：任一默认应用失败，会话标 degraded，`POST execute` 答 `sql-session-degraded` 并带
  `failedGuc`，直到面板改正或清除该默认。保存时只对空闲会话即时应用；忙碌或处于事务中的会话
  不动（不劫持读者事务），界面会说明重开会话后生效。
- 会话生命周期：`POST sql-session/open` 复用或钉住连接并应用默认；`GET sql-session` 把服务器
  事务态、忙碌态与降级态合成 `idle|active|in-transaction|failed-transaction|degraded`，空闲时
  活读八个 GUC，忙碌时返回应用台账并标 `gucsStale`；`POST sql-session/close` 先经引擎收口该会话
  的游标，再 ROLLBACK 开放事务并还连接，幂等。会话空闲 10 分钟后由 unref 定时器关闭。
- readOnly 窄守卫：在取连接之前扫描每条执行 SQL（含 `source:data-read`，网关无法分辨生成读与
  客户端声明的读），先屏蔽字符串、注释与 `$tag$` 块；引号标识符另跑一遍保留视图，使
  `SET "default_transaction_read_only" = off` 这类等价写法也被拒。拒绝六形与 `RESET ALL`
  （SET/RESET `default_transaction_read_only`、SET `transaction_read_only`、
  `SET SESSION CHARACTERISTICS AS TRANSACTION READ WRITE`、`SET TRANSACTION READ WRITE`、
  `BEGIN/START TRANSACTION ... READ WRITE`、`RESET ALL`），答
  `kind:gateway code:read-only-guard`。这是事故护栏不是安全边界，动态 `EXECUTE` 等残余绕过面
  仍登记在案。
- 面板：REPL 编辑器上方的会话条只列白名单八项（没有可改 `default_transaction_read_only` 的行），
  左列运行态、右列保存默认；清空输入即移除该项，整表清空回落到条目 `searchPath`。保存时若有
  多个会话应用失败，逐条列出会话 id、GUC 与原因。它随 REPL 懒分块加载，启动包只多出字典键。

## 查询历史

- 记录者是宿主网关：`POST execute` 的成功、多语句中途失败、抛错（含取消）三条终态路径结算后
  写一条历史，响应带 `historyId`。在取连接或执行之前就被拒绝的请求（只读守卫、降级会话、条目
  缺失、池耗尽）不记：历史记的是结算事实，那些拒绝没有耗时、SQLSTATE 与行数可记。
- 只存文本与元数据，不存结果行与参数值：回看的是可能已过期的快照，参数值是行级敏感数据。
  字段见 `GET history`；错误与取消也记（有召回价值）。取消用执行台账判别
  （`POST cancel` 打过标记的 57014 记 `canceled`，`statement_timeout` 记 `error`）。
- 边界：单条 SQL 超 32 KiB 按 UTF-8 码点截断并记 `sqlTruncated.originalBytes`（绝不拿半份
  文本冒充完整）；错误消息截到 2 KiB；每条目 500 条与 1 MiB 双预算，任一超限逐最旧；无 TTL。
- 分页：`GET history?entryId=&limit=&before=`，`before` 是上一页最旧一条的 id（keyset），
  默认 50、上限 500。游标指向的条目已被逐出或删除时返回空页与真实 `total`，不从头重复。
- 加载判据唯一：`source !== "data-write" && parameterized !== true`。写入批是 `$n` 占位、
  值未存，重跑只会报参数缺失，因此永不提供加载；带参数提交同理。其余（repl/editor/data-read/
  perf）在文本完整时可加载，且加载只填输入框，执行仍要按「执行」。
- 并发：同一连接条目可能同时收到两个会话的结算，写入按条目串行化 read-modify-write；
  写失败只丢召回（响应无 historyId），绝不让执行失败。
- 级联：删除条目带走它的历史；域打开时清扫无主记录。记录形状是严格 schema
  （`{version:1, items:[...]}`），坏记录由宿主 quarantine，降级层宽容读按缺席处理。
- perf 的 `POST explain` 与写路径的 `POST write` 各自把结算交给同一个写入器：explain 记录
  `source=perf`、`sql` 存包络后的实际文本；写入批记录 `source=data-write`、`parameterized=true`、
  `statementCount` 是逐意图成功执行数。两类条目都按同一形状渲染与判定（写入批不提供加载/重跑）。

## 查询编辑器

- 分块：`client.editor.js`（CodeMirror 6 + `@codemirror/lang-sql`，约 447 KiB 原始 / 143 KiB gzip）
  只在第一次点开「编辑器」时取。每个产物各有一条体积断言（2026-11-27 收尾切片按实测重钉）：
  宿主半 `index.js` 256 KiB（246,352 B）、启动包 144 KiB（139,936 B）、REPL 92 KiB（89,386 B）、
  编辑器 480 KiB（457,425 B）、性能 24 KiB（16,632 B）、数据 48 KiB（40,571 B）、
  结构关系图 80 KiB（70,151 B）。`client.js` 出现 editor marker（`data-pgc-editor-cm`）、
  会话条行属性（`data-pgc-guc`）或历史面板的开关动作（`toggle-history`）即构建失败；
  两个 chunk 则必须各自带着历史面板。
- 补全：`GET schema?domain=completion&scope=all` 的 `data` 就是 lang-sql 的 `SQLNamespace`，
  原样进 `sql({dialect: PostgreSQL, schema: data})`；客户端只决定默认 schema
  （有 `public` 取 `public`，单 schema 取它，多 schema 无 public 时不设默认、要求全限定），
  不做形状映射。补全候选的真实性由浏览器验收断言（真实目录里的表名与列名），
  不是「配置被调用」。
- 版本变化：编辑器保存当前目录指纹；「刷新补全」带 `knownVersion` 请求，`unchanged` 直接
  保留现有数据，指纹变了才 `Compartment.reconfigure` 替换语言扩展。
- 参数：`extractParameters` 扫 `$n`（跳过单引号串与 `E''` 转义、双引号标识符、行/块注释、
  `$tag$` 美元引用），参数输入框按序号排列，执行时生成从 `$1` 到最高序号的位置数组
  （缺号填 `null`，由服务器 42P18 之类报错）；值按字符串发送，类型由服务器推断。
  不提供显式 NULL 与命名参数。
- 执行与渲染：`source: "editor"` 走与 REPL 相同的会话钉住与协议选择；结果、错误与
  语法错位置标记复用 `results.tsx`，两个面板不各画一套。

## 凭据与存储

- 密码只在宿主进程侧：所有读响应（`GET registry`、保存响应、探针响应）只出
  `{kind, file?, key?, hasPassword}`，浏览器拿不到密码。
- 主存宿主 `storageDomain`（域 `dsh_pg_console`，物理落 `~/.dsh/storages/`，不脏
  `git status`），缺失时降级 `~/.data/dsh-pg-console/registry.json`（0600 + tmp/rename
  原子写），两者皆不可用则落运行内并在面板上标「仅本次运行」。
- 域里声明五张表：`instances` / `entries` / `bindings` / `history` / `session_config`，
  五张都已读写。`session_config`（稀疏 GUC map）与 `history`（`{version:1, items:[...]}`）
  都带严格值 schema：宿主打开域时逐条重解析，坏记录按 `backup-and-skip` 隔离，不拖垮启动；
  `~/.data` 降级层用同一 schema 宽容读，坏记录视作缺席。
- `pg` 驱动惰性加载：宿主装缺了驱动时端点答 `driver-unavailable`，其余面板不受影响。

## 安装（临时 profile 验收）

```sh
dsh --profile pg-verify --from-default-profile web --help
mkdir -p ~/.dsh/profiles/pg-verify/node_modules
ln -sfn "$PWD/packages/dsh-pg-console" ~/.dsh/profiles/pg-verify/node_modules/dsh-pg-console
ln -sfn "$PWD/packages/dsh-workbench-core" ~/.dsh/profiles/pg-verify/node_modules/dsh-workbench-core
# ~/.dsh/profiles/pg-verify/package.json：
#   dependencies 加 "dsh-pg-console": "link:<包绝对路径>" 与 "dsh-workbench-core": "link:<...>"
#   dsh.profile.bundles 加 "dsh-workbench-core" 与 "dsh-pg-console"
DSH_HOME=$HOME/.dsh dsh --profile pg-verify --port <唯一端口> --no-open
```

token 只在启动输出里出现一次，页面 URL 必须带 `?token=…`。改完 `lib/` 要重启宿主：
客户端产物在启动时组装并带 immutable 缓存头，刷新页面拿不到新码。

## 收编与回滚

交付分支 `devmap/gel-ui-pg-port` 的收编由用户事后执行，以下三步顺序是硬约束：

1. **沙箱孤儿清扫（必须先做）**：`docker ps -aq --filter label=dsh-pg-console.sandbox | xargs -r docker rm -f`。
   残容器若挂着已删除的 bind mount 会进永久 restarting 循环，拖垮主仓测试。
2. **临时 profile 实例停止**：杀掉 `dsh --profile pg-verify-*` 进程；profile 目录按需保留
   （复拍用）或删除（`~/.dsh/profiles/pg-verify-*`），删除时在交付说明里披露。
3. **交付分支处置**：主仓 `git merge --no-ff devmap/gel-ui-pg-port` 收编；daily profile 加
   `link:` 依赖与 `dsh.profile.bundles` 条目并重启宿主。放弃则删分支
   `git branch -D devmap/gel-ui-pg-port`。merge 失败时禁止先删 worktree 或分支，祖先校验依赖现场存在。

回滚（收编后要撤销）：`git merge --abort`（merge 进行中）或 `git reset --hard <merge 前>`；
删交付分支与临时 profile 目录；清扫沙箱孤儿；删 `~/.dsh` 里 `dsh_pg_console` 存储域的测试条目
（实例、条目、绑定、历史与会话默认会随实例删除级联）。

## 开发

```sh
pnpm --filter dsh-pg-console build      # 写 lib/
pnpm --filter dsh-pg-console test       # build --check + vitest
pnpm --filter dsh-pg-console typecheck
pnpm --filter dsh-pg-console preview    # 独立预览页（内存假网关），默认落 ../../temp/pg-console-preview
```

`lib/` 是提交入库的构建产物（profile 安装态不跑构建）：`lib/index.js` 是宿主半，
`lib/client.js` 是浏览器半，`lib/client.repl.js`、`lib/client.editor.js`、`lib/client.data.js`、
`lib/client.perf.js` 与 `lib/client.schema.js` 是懒分块。宿主半是纯 ESM；六份客户端产物
（启动包 + 五块懒分块）都是 ModuleLoader 工厂包装，SCSS 预编译后内联进启动包。
`pg` 与 `zod` 都是宿主半的运行时依赖（external，不进 bundle）；
CodeMirror 只进编辑器分块，webcola 只进结构关系图分块（vendor 在
`src/client/schema/vendor/webcola/`，来源见 `VENDOR.md`）。
`test` 先跑 `build --check`，防止 `src/` 与已提交的 `lib/` 脱节；`check:lib` 只比较不写盘。

样式只有一份源：`src/client/styles/` 下的 SCSS，构建期由 dart-sass 编译为压缩 CSS，
作为字符串进 `client.js`。颜色全部走 `_tokens.scss` 的 `--pgc-*` 变量：宿主
`--dsw-alias-*` 提供随主题变化的表面与文字色，本包五个语义色在
`body[data-ds-dark-theme]` 下另有一套取值。

## 数据编辑写路径

- 网格的编辑入口只在「条目可写 + 表可写」时出现：条目 readOnly、或表没有可用行标识（主键优先，
  回退非偏、无表达式、非延迟、全列 NOT NULL 的唯一键）时不提供入口并写明原因；identity-ALWAYS
  与 STORED 生成列没有编辑器。
- 暂存是运行态 UI 状态：单元格修改、新增行草稿与删除行都不落库；删除抑制同行编辑，同一行多个
  cell 修改聚合成一条 UPDATE。审阅面板把暂存翻译成意图并逐条预览语句（只含 `$n` 占位）：缺必填
  字段、值格式不正确、同批新增行互相引用 FK 都在这里标出，提交按钮随之禁用，任何 SQL 都不会发出。
- `POST write` 接收封闭联合意图（insert/update/delete + schema/table + 行标识 + 类型化值），宿主
  按目录重验并生成参数化 SQL，在钉住的 SQL 会话上跑一个显式事务（BEGIN → 逐语句 → COMMIT/
  ROLLBACK）。UPDATE 的 WHERE 除行标识外对每个被编辑列加 `IS NOT DISTINCT FROM 原值`，
  `rowCount=0` 整批回滚并答 `write-conflict`；DELETE 只用行标识；INSERT 省略带默认的列并用
  `RETURNING` 取回行标识。失败响应带 `failedIndex`（请求 intents 下标）与 `repository`（回滚确认
  `unchanged`，连接中断 `unknown`），已执行语句的结果照常返回。
- 写历史由网关结算：`source=data-write`、`parameterized=true`、`sql` 是生成的 `$n` 批文本（不含
  值），`statementCount` 是逐意图成功执行数（失败句及后续不计）。`$n` 占位没有参数值，加载/重跑
  必然失败，因此这类条目审计只读（共享判据 `isHistoryLoadable`）。
- readOnly 不等于不可绕过：它只是事故护栏。三层是条目 flag（关掉编辑入口）、连接上的
  `default_transaction_read_only = on`（写入撞 25006）与 SQL 会话面的窄守卫（拒绝六形与
  `RESET ALL`）；GUC 是 `context=user`，读者在 REPL 里 `SET` 就能关掉，真正的边界是数据库角色。
  验收用受限角色验证 42501，并用六形 + `RESET ALL` 各接一条写入验证网关拒绝且目标库零触碰。
- `GET write-catalog` 给审阅面板读同一份目录事实：列（类型、cast、NOT NULL、默认、identity/
  generated）、行标识与 FK；它只是只读元数据，写校验仍由 `POST write` 重做一遍。

## 契约

端点前缀 `/pg-console/api`，分派是 `handleRequest(deps, request)` 纯函数（可脱离 HTTP 测），
注册适配器只读写 JSON。端点按组分派：

| 端点 | 说明 |
| --- | --- |
| `GET registry` | 实例（脱敏）/条目/绑定/存储层徽章 |
| `POST instance/save` | 新建或编辑实例；编辑可省略 credential 表示保留原凭据 |
| `POST instance/delete` | 删实例，级联条目与它们的历史/会话默认 |
| `POST entry/save` / `POST entry/delete` | 条目增改；删除级联 history/session_config 并释放执行 |
| `GET binding/resolve` | 解析当前会话的绑定（覆盖 → 工作区默认 → 无） |
| `POST binding/set` / `POST binding/override` | 设工作区默认 / 设或清除会话覆盖 |
| `POST env/candidates` | env 文件候选（密码只报有无） |
| `POST probe` | 一次性探针；带 `instanceId` 用已存凭据，带 `instance` 用表单里刚输入的凭据 |
| `GET databases` | 非模板库列表（维护库 postgres → template1 回落） |
| `GET schema` | `?entryId=&domain=tree\|fk\|completion\|extensions&scope=public\|all&knownVersion=`；四域形状见下 |
| `GET ddl` | `?entryId=&kind=<11 kind>&schema=&name=&oid?=&args?=&table?=`；对象身份见下 |
| `POST execute` | `{entryId,sessionId,executionId,sql,params?,source,sqlSessionId?,options?}`；成功 `{ok,executionId,results,cursor?,session?,notices?,durationMs}` |
| `POST fetch` | `{executionId}` → `{ok,rows,columns?,hasMore,truncated?}`；没有打开的游标答 `cursor-released` |
| `POST cell` | `{executionId,row,column,result?}` → 全值；截断超预算或已释放答 `cell-not-retained` |
| `POST cancel` | `{executionId}` → `{ok,accepted}`；`accepted:false` 表示没有在途执行或请求没发出去 |
| `POST release` | `{executionId}` → `{ok,alreadyReleased?}`；幂等 |
| `POST sql-session/open` | `{entryId,sessionId}` → `{ok,sqlSessionId,gucs,transaction,backendPid?,degraded?}`；新会话应用会话默认 |
| `GET sql-session` | `?sqlSessionId=` → `{ok,state,gucs,gucsStale?,transaction,backendPid?,idleSince?,degraded?}` |
| `POST sql-session/close` | `{sqlSessionId}` → `{ok,rolledBack?}`；先收口游标，幂等 |
| `GET session-config` | `?entryId=` → `{ok,gucs,storage}`；稀疏 map，缺项即服务器默认 |
| `POST session-config/save` | `{entryId,gucs}` → `{ok,storage,applied:[{sqlSessionId,ok,failedGuc?}]}`；整表替换，`{}` 清除 |
| `GET history` | `?entryId=&limit=&before=` → `{ok,items,total,hasMore,storage}`；默认 50/页、最新在前，`before` 是上一页最旧一条的 id |
| `POST history/delete` | `{entryId,id}` → `{ok}`；id 不在该条目里答 `history-not-found` |
| `POST history/clear` | `{entryId}` → `{ok,deleted}`；确认对话框是客户端职责 |
| `GET write-catalog` | `?entryId=&schema=&table=` → 列、行标识、FK、relkind；不可写时带 `reason` |
| `POST write` | `{entryId,sessionId,executionId,sqlSessionId?,intents,options?}`；成功带逐语句结果与 `historyId`，失败带 `failedIndex` 与 `repository` |

另有客户端探活用的 `GET health`。

执行与写历史的响应都带 `historyId`（写失败时不带：那条结算没有可回看的条目）。执行失败的
信封仍是 `ok:false`，但加性带 `executionId` / `results`（多语句失败前已完成的结果）/
`session` / `notices` / `durationMs`；客户端据此同时渲染错误与读者已经看到的结果。57014 的
`canceled` 是 `PgErrorWire` 的加性字段（台账优先于消息文本），历史用它区分「已取消」与
「超时失败」。

- 状态语义：200 带 `{ok:true,...}` 或域错误 `{ok:false,error:{kind:"pg"|"gateway",...}}`；
  400/404/405/413 带 `{error:{kind:"protocol",message}}`。客户端按状态区分协议错，按信封区分域错。
- `probe` 的 `instanceId` 形式是本片对票 11 请求形状的加性扩展：浏览器没有已存密码，
  没有它就无法测试已保存的 inline 实例；`instance` 形式保留给新增表单的即时测试。
- 网关业务码本片用到：`entry-not-found` / `instance-not-found` / `env-parse-failed` /
  `env-file-not-found` / `maintenance-db-unavailable` / `driver-unavailable` /
  `connect-failed`（加性码：socket 被拒既不是 PG 错误也不该伪装成 PG 错误）/
  `ambiguous-object` / `undefined-object` / `ddl-unavailable`。后三个的 `candidates`
  是 `GatewayErrorWire` 上的加性字段，用来让「同名对象」的拒绝可操作。
- 客户端注入 `slots`、`locale`；manifest 声明 `dsh-workbench-core`，因为
  `conversation.view` 槽由工作台提供。宿主半 `inject` 声明 `sessions` /
  `sessionPersistence`（绑定要解析工作区），`storageDomain` 与 `webServer` 走软探针。
- 标签文案随宿主语言切换（`zh` / `en`），字典键集两语言一致由测试守护。

### `GET schema` 四域

`version` 是网关算的目录指纹（对全部用户 schema 的 pg_catalog 行取哈希；与 `scope`
无关，任一用户 schema 的 DDL 都会让它变）。带 `knownVersion` 且与指纹相等、且该
entry × domain × scope 上次返回过同一版本时，答 `{ok,version,scope,unchanged:true}`，
否则跑域查询返回 `{ok,version,scope,domain,data}`。

- `tree`：九个数组 `tables / columns / constraints / indexes / functions / enums /
  sequences / triggers / types`。`tables` 含 `r|v|m|p`（表/视图/物化视图/分区表，
  用 `kind` 区分）；`columns.type` 用 `format_type`（`vector(1024)` 保留修饰）；
  `functions` 里 `def` 仅 `f|p` 有值；`sequences` 来自 `pg_sequences`（无 oid）；
  `types` 排除枚举（独立数组）、伪类型、自动数组类型与表/视图行类型，保留显式
  composite 与扩展基础类型。
- `fk`：`edges[{schema,table,name,cols,refSchema,refTable,refCols}]`，`cols/refCols`
  是 attnum。
- `completion`：嵌套 `{schema:{table:[列名]}}`，与 `@codemirror/lang-sql` 的
  `SQLNamespace` 同形，客户端零映射直喂 `schemaCompletionSource`。
- `extensions`：库级清单，忽略 `scope`。

`scope=public`（默认）只取 `public` schema；`scope=all` 取全部用户 schema（排除
`pg_catalog` / `information_schema` / `pg_temp*` / `pg_toast*`）。

### `GET ddl` 对象身份与来源

- `function` / `procedure`：身份是 `oid`（首选）或 `args`（`pg_get_function_identity_
  arguments` 的签名，如 `double precision[], integer, boolean`）。只有 `schema+name`
  且存在多个重载时答 `ambiguous-object` + `candidates[{oid,args}]`；找不到答
  `undefined-object`。聚合/窗口函数答 `ddl-unavailable`（附 `prokind`），因为
  `pg_get_functiondef` 不适用于它们。
- `constraint` / `trigger`：名字按表唯一、不是按 schema 唯一。带 `table` 唯一解析；
  省略 `table` 且跨表多匹配时答 `ambiguous-object` + `candidates[{relid,schema,name,
  table}]`；无匹配答 `undefined-object`。
- `table` / `view` / `matview` / `index` / `sequence` / `enum` / `type` 按
  `schema+name` 解析。
- `source`：`catalog-function` 表示文本来自 `pg_get_*def`（view/matview/function/
  procedure/index/constraint/trigger）；`reconstructed` 表示由网关从目录重建
  （table/sequence/enum/type）。基础/range 类型没有可重建的 SQL 定义，预览给出说明性
  注释而不是编造 `CREATE TYPE`。

### 性能面的三个端点与 explain 安全包络

- `GET perf-stats?entryId=&limit=&sort=&order=`：`sort` 只认
  `total_exec_time|mean_exec_time|calls|rows`（服务端拼进 `ORDER BY` 之前先过白名单），
  `order` 只认 `asc|desc`，`limit` 默认 100、上限 1000。行字段是票 11 的封闭集：
  `queryid/query/calls/rows/shared_blks_*` 等 bigint 走十进制字符串，`total_exec_time`
  等 double 走 JSON number，`toplevel` 是布尔。`page` 与 `total` 一次返回（`count(*) over ()`）。
  扩展缺失（42P01）、模块未预加载（55000）、视图无权限（42501）与“登录读不到他人文本”
  都答 200 + `degraded.reason`，不把降级伪装成失败。
- `GET status?entryId=`：服务器版本、扩展清单、`capabilities.statStatements.{installed,
  readableText}` 与 `vector`、数据库大小与九项 `pg_stat_database` 计数器（全 bigint→string）、
  池读数（max/total/idle/waiting 与钉住会话数）。连不上时仍答 200，`reachable:false` 并带
  错误信封。
- `POST explain`：请求形如
  `{entryId, sessionId?, executionId, sql, params?, analyze?, options?:{verbose,costs,settings,
  buffers,wal,timing,summary,generic_plan}, source:"perf"}`。`analyze=true` 永远走专用池连接，
  先把生效 GUC 拷上去（有活会话取会话的 `SHOW` 真值，否则取条目保存的默认），再
  `BEGIN` → `EXPLAIN (ANALYZE, …, FORMAT JSON)` → 无论成败都 `ROLLBACK`。`ANALYZE` 会真正
  执行语句，所以绝不在读者的事务里跑；`analyze=false` 且带 `sessionId` 时在会话连接上执行，
  继承事务快照。选项冲突（`GENERIC_PLAN`×`ANALYZE`、`WAL`/`TIMING`×非 `ANALYZE`）在连库前
  以 `invalid-explain-options` 拒绝。响应 `plan` 是 PostgreSQL 原生 JSON 数组，`historyId`
  在成功与失败响应里都有；历史记录 `source=perf`、`sql` 存包络后的实际文本，带参数时
  `parameterized=true`（历史面板因此不提供重跑）。explain 的 executionId 与执行共用一个
  取消台账，`POST cancel` 先问执行服务再问 explain。

### 沙箱测试

需要 DDL 的验收（物化视图、procedure、trigger、跨表同名约束/触发器、函数重载、
`CREATE TABLE` 后的指纹刷新）、执行链的真链路验收（游标 5000 行续取、release 后 backendPid
不变、多语句隐式回滚、T/E 态 25P02 与显式 ROLLBACK、statement_timeout 复位、CancelRequest、
200 KB cell 截断与全值取回）跑一次性容器。性能面也在这里验收：`pg_stat_statements` 字段
类型与服务端排序、受限角色（`sandbox_limited`，无 `pg_read_all_stats`）的文本降级、
`ANALYZE` 写入回滚、以及 GUC 拷贝改变扫描目标（`perf_schema` 同名表 10 行 vs public 500 行）。
历史的结算事实（真实 rowCount / statementCount / 42P01 / 取消态 / 40 KiB 语句截断 /
参数值不落库 / 1 MiB 预算）同样只在这里跑：

```sh
pnpm --filter dsh-pg-console run test:sandbox
# 或指定标签，便于并行批次分辨容器：
pnpm --filter dsh-pg-console exec node scripts/sandbox.mjs s8
```

`scripts/sandbox.mjs` 起 `pgvector/pgvector:pg16`（随机宿主端口、标签
`dsh-pg-console.sandbox`）、喂种子、跑 `vitest.sandbox.config.ts`、结束时 `docker rm -f`。
默认 `pnpm test` 不包含该目录，也不需要 Docker。孤儿清扫：
`docker ps -aq --filter label=dsh-pg-console.sandbox`。

## 许可

Apache-2.0。结果行渲染原语衍生自一个 Apache-2.0 开源项目，来源修订与逐文件改写记录见
[VENDOR.md](./VENDOR.md)。
