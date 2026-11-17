# dsh-pr-explorer

会话顶栏的「分支对比」标签：工作台家族的 x...y 区间对比视图。把一次 pull request 读成一次评审，两个端点之间的提交、文件与单文件 diff，并与文件面板、Git 面板互相跳转。

## x...y 是三点语义

`x...y` 不是两个 tip 的差异，而是「x 与 y 的共同祖先到 y」：

- 提交列表是 y 独有、x 没有的提交，newest first。
- 文件列表是 merge-base 到 y 的变更。
- `ahead` / `behind` 取自同一个三点范围，读者不必再发一次请求就能说「领先 3、落后 12」。

两点 diff 会把基线自己后来推进的提交算成本分支的改动，那正是 PR 语义要排除的。

## 界面

- 头部：仓库名、`x...y` 范围、base 选择器、交换、head 选择器、重新读取。
- 读数：ahead、behind、文件数、源码行增删；提交列表被截断时单独提示。
- 左栏两个页签：提交（短哈希、标题、作者与日期）与文件（状态字母、两段式路径、行数或标注）。列表是一个 tab 停靠点，上下键移动、PageUp/PageDown 半屏、Enter 打开。左栏可整栏收起：页签行右端的「«」收起，原位留下一条窄轨放「»」展开；收起与否按工作区记在 `localStorage`（`dsh-pr-explorer.sidebar-collapsed.<仓库根绝对路径>`，`refs` 路由的 `root` 字段；旧宿主无 `root` 时落到无仓库桶），另一个仓库的清单不受影响。
- 右栏：文件页签选中文件加载 diff（双行号、增删底色、hunk 头）；提交页签选中提交显示元信息（完整 hash、作者、日期、标题、refs），下面列出该提交相对第一父提交改动的文件，并加载选中文件的 diff。初始提交没有父提交，显式说明无法计算差异，不显示空 diff 冒充「没有改动」。
- 按会话记住评审位置：宿主切换会话标签时会卸载视图，所以 pin 住的两端 ref、左栏页签、选中行与打开的详情记在视图工厂闭包的 per-session 记录里（`view-memory.ts`），切到别的标签再回来仍停在原来的范围与行上；两个会话各记各的。恢复详情时按记下的范围重读文件 diff；记下的 ref 已不存在（分支被删、提交被改写）时按 `invalid-ref` 回退一次仓库默认 pair，不把面板停在无法解释的错误上。记录只在内存里，页面重载从仓库当前默认 pair 开始。
- 降级态：非 git 目录、无效 ref、无共同祖先、无会话、超限、读取失败各有自己的句子；两个 ref 之间没有差异时明说。

## 联动

三条方向，全部经 workbench 服务，不跨包 import：

| 方向 | focus | 触发 |
| --- | --- | --- |
| 外部 → PR | `compare:<base>:<head>` | 任意调用方 `viewFocus.request("pr-explorer", …)` 后切到本视图 |
| PR → 文件面板 | `path:<path>` | 文件行与文件详情头部的「在文件面板打开」 |
| PR → Git 面板 | `commit:<hash>` | 提交详情头部的「在 Git 面板打开」 |
| Git 面板 → PR | `compare:<hash>:HEAD` | Git 提交详情头部的「与 HEAD 对比」 |

focus 语法：`compare:` 前缀之后按第一个冒号切成两段。ref 名不含冒号，所以 `origin/release/2.0` 是一个完整段；多于两段或任一段为空视为非法并被忽略，不做部分应用。

跳转顺序是 request、switch、take-if-delivered：目标视图可能还没挂载，队列是唯一能跨过这个间隙的东西；switch 报告 `focused: true` 时说明 focus 已直接交付，队列里那份要取走，否则下次挂载会重放一个读者已经看过的目标。tab 回退只能切视图、带不了 focus，所以队列条目要留着。

focus 有两条互不重叠的交付路径，本视图两条都消费：调用方自己持有宿主 `openView(id, focus)` 能力时，请求以 owner props 的 `viewRequest` 直接交给视图（消费后回执 `completeViewRequest`）；调用方没有该能力时，请求留在 `viewFocus` 队列里，视图挂载或存活期间取走。只实现一条会静默丢掉另一半来源的跳转。

客户端半把 `workbench` 声明进 `inject`：服务由另一个客户端插件提供，插件加载顺序不保证，晚于服务就绪的挂载只能声明等待，不能靠一次 `ctx.get` 的瞬时结果。视图本身仍允许没有核心（两个跳转按钮不渲染），但注入层面缺核心时标签不会挂载，与 fs/git-explorer 的约定一致。

## 安装

profile 的 `package.json` 里用 `link:` 指向本包：

```json
{
  "dependencies": {
    "dsh-pr-explorer": "link:../dsh-plugins/packages/dsh-pr-explorer"
  }
}
```

本包自带 `cordis.patch.yml`，`dsh.bundle.patch` 指向它，profile 依赖装上即可被 Loader 挂载：

```yaml
- insert:
    - id: pr-explorer
      name: 'dsh-pr-explorer'
```

宿主按包名同时挂载两半：宿主半 `lib/index.js` 注册 `/pr-explorer/api` 三条只读路由，客户端半 `lib/client.js` 注册 `conversation.view` 的「分支对比」标签（order 115，在文件 100、Git 110 之后，架构 120 之前）。`dsh.client.inject` 声明 `dsh-workbench-core`，因为跳转要经它。装完要重启宿主，Loader 只在启动时读 patch。

## 开发

在包目录下直跑 `.bin`：

```bash
node scripts/build.mjs                    # 产出 lib/index.js 与 lib/client.js
../../node_modules/.bin/vitest run        # 全包测试
node_modules/.bin/tsc -p tsconfig.json    # 类型检查（在仓库根跑）
```

不要用 `pnpm run`：本仓的 node_modules 是软链，`pnpm` 会反向改写主仓的 workspace 链接。

`lib/` 是提交入库的构建产物。宿主直接从安装好的包里加载客户端半，profile 安装态不跑构建，所以改完 `src/` 必须重跑 `build`。`lib/client.js` 有 48KB 启动预算。

## 只读与安全边界

- 只跑白名单内的只读 git 子命令（`rev-parse`、`symbolic-ref`、`merge-base`、`rev-list`、`log`、`diff`、`for-each-ref`、`cat-file`、`show`）。不 fetch、不 checkout、不 commit、不 stash、不 update-index、不 clean。`git config` 故意不在白名单里。
- 所有 git 调用是 argv 数组，从 `git` 起，永不拼 shell。
- 所有 diff 命令带 `--no-ext-diff --no-textconv`，spawn 环境固定 `GIT_EXTERNAL_DIFF` 为空。仓库可以配置 `diff.external` 指向任意程序，执行它等于把被评审仓库的配置当成代码跑。
- 单文件 diff 超过 1 MiB 或 5000 行时按行粒度截断并标 `truncated`。
- 二进制不读内容，只报大小（取不到报「未知大小」）。
- 路径必须是仓库相对路径：拒绝绝对路径、NUL 字节、规范化后逃出仓库的 `..` 上爬。

## 未覆盖

- composer 引用 chip：提交与文件还不能以 chip 形式插进会话输入框。
- PR 平台 API：不读 GitHub/GitLab 的 PR 元数据（标题、评论、review 状态），只读本地 git。
- 按 commit 聚合：文件列表不按提交分组，也不显示某个文件是哪个提交改的。
- 语法高亮：diff 只有增删底色，没有按语言的着色。
- 性能基准：没有针对超大仓库的实测数字，单文件超限阈值是产品判断而非压测结论。

## 结构

| 文件 | 作用 |
| --- | --- |
| `src/shared.ts` | 两半共用的字面量与 wire 类型 |
| `src/index.ts` | 宿主半装配：session 到 workspace、`webServer` 轮询、git runner 接线 |
| `src/host/git.ts` | argv-only git runner，超时与输出预算，只读环境 |
| `src/host/contract.ts` | refs 与比较契约：ref 解析、merge-base、ahead/behind、默认基线、ref 清单 |
| `src/host/compare.ts` | 提交列表与变更文件采集 |
| `src/host/diff.ts` | 单文件 diff（hunk 解析、删除全文、二进制、截断） |
| `src/host/routes.ts` | `/pr-explorer/api` 三条路由：纯 handler 与 prefix 注册分离 |
| `src/client/entry.ts` | 客户端半入口，注册 slot 与中英字典，双 apply 幂等 |
| `src/client/runtime.ts` | 同源相对取数 |
| `src/client/model.ts` | 纯读模型：选择器选项、默认对、排序、churn 与 diff 行投影 |
| `src/client/interop.ts` | focus 语法与跳转封装 |
| `src/client/view.tsx` | 视图：头部、读数、两页签清单、详情、键盘 |
| `src/client/copy.ts` | 中英两本字典（键集一致由测试守护） |
| `src/client/styles.ts` | 样式，颜色全部从宿主语义变量 `--dsw-alias-*` 派生 |
