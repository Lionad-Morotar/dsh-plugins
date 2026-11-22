# dsh-fav-explorer

把 VSCode Fav 兼容的收藏文档接进 `dsh-command-panel`。本切片提供收藏导航、添加收藏与配置编辑，不新增会话标签页，也不另画一棵树。

## 使用

在命令面板输入完整的 `fav ` 进入收藏模式。嵌套组会按文档顺序产出平铺收藏项，检索排序由命令面板统一负责，组路径显示为 `工作/文档`；根级收藏归入「未分组」。名称、组路径与收藏路径原文都可搜索。

- `Enter`：把解析后的绝对路径插入会话输入框。
- `⌘↵` / `Ctrl↵`：交给文件工作台。
- `⇧↵`：在右侧栏预览。

执行命令「收藏：编辑收藏项目」会重新读取配置位置，先经 `viewFocus` 投递目标，再用 `fs-explorer` 的 `abs:` 焦点打开该 JSON；已挂载但尚未聚焦的视图会自己取走队列。文件视图被宿主折叠进「更多会话视图」时也能打开（`dsh-workbench-core` 会按下溢出菜单再点那一条）。读取或打开失败会给出中文错误，不会静默关闭面板；视图确实打不开时错误里带上配置路径，读者仍可自己找到文件。

执行命令「收藏：添加收藏项目」会先关闭命令面板，再打开独立的二次模态表单。依次填写分组、展示名称与地址；分组用 `/` 表达嵌套，例如 `工作/文档`。三个字段都按 trim 校验非空，地址保留原文，不要求绝对路径、真实路径或目标存在。`Enter` 提交（输入法合成期间不提交），`Tab` 在表单内循环，`Esc` 取消并恢复之前焦点。

添加成功后表单关闭，提示「已添加收藏：<名称>」并刷新收藏模式；再次输入 `fav ` 即可检索新增项。重复收藏保留表单并提示「该收藏已存在」，失败也保留输入与中文错误；修改任一字段会清除旧错误，重试前不会自行清除。取消不写配置。

## 路径口径

收藏文档里的 `resourcePath` 不会被改写，也不要求目标存在。仅在生成行动路径时归一化 `.` 与 `..`：

- 绝对路径按原平台形式处理，Windows 盘符与 UNC 不会被当成 POSIX 相对路径。
- `~` 与 `~/…` 由宿主端 `favStorage.resolve` 展开，客户端不猜测用户目录。
- 相对路径以当前会话快照中的 `cwd` 为基准；没有可用工作目录或 `~` 宿主展开失败时，该行保留路径原文与「路径不可用」提示，Enter、文件面板与侧栏打开均禁用，不影响其他收藏行。
- 解析不调用 `stat`、`realpath`，也不检查文件是否存在；普通的不存在路径仍可插入或导航。

默认配置位置是 `~/.data/dsh-fav-explorer/favorites.json`。宿主 `FavStorageService` 构造时启动一次 VSCode Insiders 收藏的非覆盖导入；首次 `list` / `add` 与导入共用串行队列，读取不会先返回空，新增也不会被导入覆盖。导入不是 VSCode 同步；本切片不提供删除或排序。

## 自动非覆盖导入

默认源按平台 config 根定位到 `Code - Insiders/User/globalStorage/fredjeck.fav/favorites.json`：macOS 使用 `~/Library/Application Support`，Windows 使用 `%APPDATA%`，Linux 使用 `$XDG_CONFIG_HOME` 或 `~/.config`。`FavoritesStoreOptions.migrationSource` 可覆盖源路径，设为 `false` 可禁用导入；测试必须注入 `home` 或源覆盖，避免访问真实用户配置。

首次读取前调用 `migrateFavorites({ source, target })`。目标不存在且源文档有效时返回 `status: "migrated"`；目标已存在时返回 `status: "exists"`，不读取源、不覆盖目标，并发占位也不会替换后来出现的文件。源不存在是正常空启动，不报错、不创建空目标。坏 JSON 等其他导入错误经 `ctx.logger.warn` 暴露原始 cause，随后仍按当前目标情况读取。

默认目标不强制调用 `realpath`；源文档需可读且格式有效。

## 接入

客户端清单声明 `dsh.client.inject: ["dsh-command-panel", "dsh-workbench-core"]`，Cordis 侧注入 `commandPanel`、`workbench`、`locale`、`remote` 与 `sessions`。数据读写优先走 `ctx.remote.favStorage`，没有生成 Remote mount 时退回 `/api` 的 `favStorage/list`、`favStorage/add` 与 `favStorage/resolve` 原始 RPC。React 与 ReactDOM 只经 loader 的 `require("react")`、`require("react-dom")`、`require("react-dom/client")` 取得；表单由独立 body portal 承载，关闭或重复 apply 时完整卸载。

`lib/index.js` 与 `lib/client.js` 都是提交入库的构建产物，安装态不跑构建。

## 开发

```sh
pnpm --filter dsh-fav-explorer test
pnpm --filter dsh-fav-explorer typecheck
pnpm --filter dsh-fav-explorer build
```
