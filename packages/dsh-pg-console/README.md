# dsh-pg-console

DeepSeek Harness 的 PostgreSQL 控制台：在会话里开一个「PG 控制台」标签页，浏览结构、
跑只读查询、看结果。

当前是第五片（查询编辑器）：在第三片的结构面板与第四片的执行链之上，加了「编辑器」页——
CodeMirror 6 + `@codemirror/lang-sql`，补全直接吃 `GET schema?domain=completion` 的嵌套
`SQLNamespace`（网关已按 schema → table → columns 分组，客户端零映射），`$n` 位置参数由
客户端扫描成输入框、经同一执行引擎发送。编辑器与 REPL 各自是懒分块，启动包不为它们付费。
游标续取、取消、大 cell、SQL 会话面板与其余功能页由后续切片补上。

## 现在能看到什么

- 会话顶栏多一个「PG 控制台」标签（`conversation.view`，order 150，排在工作台既有视图之后）。
- 标签页内分「总览 / 结构 / REPL / 编辑器」四页。REPL 与编辑器面板本身是懒分块
  （`client.repl.js` / `client.editor.js`），第一次点开才取，启动包不为它们付费。
- 网关在线后是连接注册表：实例（host/port/用户/凭据来源）按条目（database）分组平铺，
  每条目带只读标记。
- 新增/编辑实例支持两种凭据来源：直接存密码（编辑时留空即保持原密码），或只读引用
  env 文件里的 PostgreSQL URL（连接时解析，永不写回）。
- 「从 env 导入」读一个 env 文件列出候选（host/port/database/用户，密码只显示有无），
  选一条即可一次建好实例与它的首个条目；这个条目默认只读（指向的库已经存在，不能因为一次
  导入就变成可写），需要写权限时再编辑条目取消勾选。
- 删除实例/条目有内联确认，删除结果如实报告级联：条目数、历史条数、会话默认条数，
  以及释放的执行与 SQL 会话数（后两者归执行切片，当前为 0）。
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

## 执行链（第四片）

- 每条目一个 `pg.Pool`（max 4、idle 30s、连接超时 5s），readOnly 条目在取到连接的当场
  `SET default_transaction_read_only = on`（事故护栏，不是安全边界：GUC 是 `context=user`，
  会话内可关；真正的边界是只读角色）。池指纹含 host/port/user/database/ssl 与密码：
  env 文件里的密码轮换后旧池会被重建，而不是继续用创建时的旧密码拨号。
- `source=repl|editor` 的会话钉一条连接（键 `entryId × DSH sessionId`），事务状态取自服务器
  自己的 ReadyForQuery 指示；`source=data-read` 走无状态「取连接→执行→归还」。
- 协议选择：无参数 SQL 先走 extended（pg-cursor，`rowLimit` 由 Execute 行数限制，默认 500），
  Parse 报 42601 且会话在 I 态时网关内部消费该错误、`ROLLBACK` 自己开的事务（不是用户的）
  并改走 simple；T/E 态不回落也不自动 rollback，返回 25P02 信封由读者决定；带参数永远 extended。
  网关不解析 SQL 数语句。回退发生在事务之外，`SET LOCAL` 的预算随 ROLLBACK 失效，因此回退前把
  执行/锁超时改设到会话级（先 `SHOW` 记原值，执行后复位）；simple 路径没有服务端行上限，
  多语句的大结果会整段进宿主内存后再按 `rowLimit` 截断（游标分页只覆盖 extended 单语句）。
- 序列化：`bigint`/`numeric` 保持字符串，`timestamptz` 转 ISO 8601 UTC（保留微秒），
  `timestamp` 保留服务器原文，`bytea` 保留 `\x` hex，`vector` 文本解析为数字数组，
  `jsonb`/`json` 原样为对象。三个需要原文的 OID 用 per-client `types` 覆盖，
  不改宿主进程的全局 `pg.types`（同宿主其它插件不受影响）。
- `POST cell {executionId,row,column}` 里 `row`/`column` 是 `rows` 数组下标，因此 JOIN 出来的
  两个同名列各取各的。执行记录保留最近 32 条（更早的按最旧先逐），`POST cell` 对超出范围的
  位置答 `execution-not-found`。
- 本片未实现（后续切片）：`POST fetch` 续取与游标保留、`POST cancel`（其取消台账也是 57014
  取消/超时二分的契约要求，当前按消息文本判别）、`POST release`、per-execution 超时的用户事务分支
  （自持事务内已按 `SET LOCAL` 生效）、cell 级 `$trunc` 与 retention 预算。

## 查询编辑器（第五片）

- 分块：`client.editor.js`（CodeMirror 6 + `@codemirror/lang-sql`，约 410 KiB 原始 / 134 KiB gzip）
  只在第一次点开「编辑器」时取。启动包（`client.js`）与两个 chunk 各有一条体积断言：
  启动包 84 KiB 上限（当前约 82 KiB，S13 按全量页面重钉），REPL 48 KiB，编辑器 480 KiB。
  `client.js` 出现 editor marker（`data-pgc-editor-cm`）即构建失败。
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
- 域里声明五张表：`instances` / `entries` / `bindings` / `history` / `session_config`。
  前三个本片读写；后两个是后续切片的记录面，本片只在删除条目/实例时级联清理并在域打开
  时扫掉无主记录。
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

## 开发

```sh
pnpm --filter dsh-pg-console build      # 写 lib/
pnpm --filter dsh-pg-console test       # build --check + vitest
pnpm --filter dsh-pg-console typecheck
pnpm --filter dsh-pg-console preview    # 独立预览页（内存假网关），默认落 ../../temp/pg-console-preview
```

`lib/` 是提交入库的构建产物（profile 安装态不跑构建）：`lib/index.js` 是宿主半，
`lib/client.js` 是浏览器半，`lib/client.repl.js` 与 `lib/client.editor.js` 是两块懒分块；
四份都是 ModuleLoader 工厂包装、SCSS 预编译后内联进启动包。`pg` 与 `zod`
都是宿主半的运行时依赖（external，不进 bundle）；CodeMirror 只进编辑器分块。
`test` 先跑 `build --check`，防止 `src/` 与已提交的 `lib/` 脱节；`check:lib` 只比较不写盘。

样式只有一份源：`src/client/styles/` 下的 SCSS，构建期由 dart-sass 编译为压缩 CSS，
作为字符串进 `client.js`。颜色全部走 `_tokens.scss` 的 `--pgc-*` 变量：宿主
`--dsw-alias-*` 提供随主题变化的表面与文字色，本包五个语义色在
`body[data-ds-dark-theme]` 下另有一套取值。

## 契约

端点前缀 `/pg-console/api`，分派是 `handleRequest(deps, request)` 纯函数（可脱离 HTTP 测），
注册适配器只读写 JSON。A/B 两组 11 个端点：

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

另有客户端探活用的 `GET health`。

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

### 沙箱测试

需要 DDL 的验收（物化视图、procedure、trigger、跨表同名约束/触发器、函数重载、
`CREATE TABLE` 后的指纹刷新）跑一次性容器：

```sh
pnpm --filter dsh-pg-console run test:sandbox
```

`scripts/sandbox.mjs` 起 `pgvector/pgvector:pg16`（随机宿主端口、标签
`dsh-pg-console.sandbox`）、喂种子、跑 `vitest.sandbox.config.ts`、结束时 `docker rm -f`。
默认 `pnpm test` 不包含该目录，也不需要 Docker。孤儿清扫：
`docker ps -aq --filter label=dsh-pg-console.sandbox`。

## 许可

Apache-2.0。结果行渲染原语衍生自一个 Apache-2.0 开源项目，来源修订与逐文件改写记录见
[VENDOR.md](./VENDOR.md)。
