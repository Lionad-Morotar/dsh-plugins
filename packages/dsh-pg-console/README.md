# dsh-pg-console

DeepSeek Harness 的 PostgreSQL 控制台：在会话里开一个「PG 控制台」标签页，浏览结构、
跑只读查询、看结果。

当前是第三片（内省与 schema 文本面）：在第二片的连接注册表与 overview 之上，
加了「结构」面板——九类对象的文本树、按 `scope` 收窄的目录快照、指纹缓存，以及
覆盖 `GET ddl` 全 11 kind 的 DDL 预览。查询执行与其余功能页由后续切片补上。

## 现在能看到什么

- 会话顶栏多一个「PG 控制台」标签（`conversation.view`，order 150，排在工作台既有视图之后）。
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
`lib/client.js` 是浏览器半，ModuleLoader 工厂包装、SCSS 预编译后内联。`pg` 与 `zod`
都是宿主半的运行时依赖（external，不进 bundle）。`test` 先跑 `build --check`，防止
`src/` 与已提交的 `lib/` 脱节；`check:lib` 只比较不写盘。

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
