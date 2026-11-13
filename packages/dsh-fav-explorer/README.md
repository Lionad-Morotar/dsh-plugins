# dsh-fav-explorer

把 VSCode Fav 兼容的收藏文档接进 `dsh-command-panel`。本切片提供收藏导航与配置编辑，不新增会话标签页，也不另画一棵树。

## 使用

在命令面板输入完整的 `fav ` 进入收藏模式。嵌套组会按文档顺序产出平铺收藏项，检索排序由命令面板统一负责，组路径显示为 `工作/文档`；根级收藏归入「未分组」。名称、组路径与收藏路径原文都可搜索。

- `Enter`：把解析后的绝对路径插入会话输入框。
- `⌘↵` / `Ctrl↵`：交给文件工作台。
- `⇧↵`：在右侧栏预览。

执行命令「收藏：编辑收藏项目」会重新读取配置位置，并用 `fs-explorer` 的 `abs:` 焦点打开该 JSON。读取或打开失败会给出中文错误，不会静默关闭面板。

## 路径口径

收藏文档里的 `resourcePath` 不会被改写，也不要求目标存在。仅在生成行动路径时归一化 `.` 与 `..`：

- 绝对路径按原平台形式处理，Windows 盘符与 UNC 不会被当成 POSIX 相对路径。
- `~` 与 `~/…` 由宿主端 `favStorage.resolve` 展开，客户端不猜测用户目录。
- 相对路径以当前会话快照中的 `cwd` 为基准；没有可用工作目录时显示明确错误。
- 解析不调用 `stat`、`realpath`，也不检查文件是否存在。

默认配置位置是 `~/.data/dsh-fav-explorer/favorites.json`。本切片不执行迁移，也不提供添加表单、删除或排序。

## 接入

客户端清单声明 `dsh.client.inject: ["dsh-command-panel", "dsh-workbench-core"]`，Cordis 侧注入 `commandPanel`、`workbench`、`locale`、`remote` 与 `sessions`。数据读取优先走 `ctx.remote.favStorage`，没有生成 Remote mount 时退回 `/api` 的 `favStorage/list` 与 `favStorage/resolve` 原始 RPC。

`lib/index.js` 与 `lib/client.js` 都是提交入库的构建产物，安装态不跑构建。

## 开发

```sh
pnpm --filter dsh-fav-explorer test
pnpm --filter dsh-fav-explorer typecheck
pnpm --filter dsh-fav-explorer build
pnpm --filter dsh-fav-explorer test
```
