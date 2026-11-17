# dsh-pr-review

会话顶栏的「PR 评审」标签：把一个 Gitee 仓库的开放 pull request 读成一个评审队列。本包是 Gitee PR 评审的第一个垂直切片（S1），交付脚手架、宿主只读数据层与最小客户端两栏列表视图。

与 `dsh-pr-explorer` 的分工：那个读本地 git 的 x...y 区间，这个读远端 Gitee 平台的 PR。两者都是 `conversation.view` 标签，order 116 排在 PR 对比 115 之后。

## 只读是代码性质

宿主半只注册 GET 路由，Gitee 客户端把方法钉死在 GET，路径来自契约的两个构造器，token 只随查询串发往唯一 origin。没有任何写入口：不创建评论、不改 PR 状态、不触发合并。凭据值只在宿主内存里流动，响应体、日志与客户端 bundle 都不携带它。

## 界面

- 头部：标题、凭据徽章（已配置 / 未配置）、仓库输入框（`owner/repo`）、加载与重新读取。
- 读数：开放 PR 数量；满页时提示列表已截断（Gitee 不下发总数，满页是唯一诚实的截断信号）。
- 左栏评审队列：按最近更新倒序（同刻按编号大的在前），每行显示编号、标题、作者、源 → 目标分支、状态与草稿标记。列表是一个 tab 停靠点，上下键移动、PageUp/PageDown 移十行、Home/End 到两端。
- 右栏：评审区占位。选中一行时回显该 PR 的编号与标题；diff 与讨论在后续切片铺开。
- 按会话记住仓库与选中行：宿主切标签会卸载视图，记忆放在视图工厂闭包的 per-session 记录里，切回来仍停在原处；记录只在内存，页面重载从头开始。
- 降级态各有自己的句子：未配置凭据、凭据无效、仓库或 PR 不存在、限流、响应过大、超时、读取失败、格式错误。域失败是 200 带错误码，客户端渲染成态而不是坏面板。

## 凭据

宿主注入 `credentials` 服务，键为 `dsh-pr-review/gitee`（两段都符合 seam 键文法 `^[a-z][a-z0-9-]*$`，平台 host 由插件用途隐含，id 不带域名）。记录格式是 api-key：

```json
{ "kind": "api-key", "key": "<Gitee 私人令牌>" }
```

读取走 `readRecord`（取 token，仅宿主内存），状态走 `describeRecord`（只回 `{configured, writable}`，永不回值）。token 按请求读取而非启动时缓存，轮换存储的密钥下一次读取即生效。S1 只读不写，配置入口由宿主凭据面提供。

## 路由

前缀 `/pr-review/api`，全部 GET，`no-store`，同源相对路径：

| 路由 | 答案 |
| --- | --- |
| `GET /credential` | `{configured, writable}`，永不带值 |
| `GET /pulls?owner=&repo=&state=` | 列表投影 `{ok, pulls, truncated}`；state 默认 open |
| `GET /pull?owner=&repo=&number=` | 详情投影 `{ok, pull}`（含 body，供后续切片） |

域失败 200 带 `{ok:false, error:<码>}`；参数畸形 4xx；依赖抛错 500（body 是码不是消息，上游消息可能引用带 token 的 URL）。纯 handler 与注册分离，状态码无需活服务器即可测。

## 安装

profile 的 `package.json` 里用 `link:` 指向本包：

```json
{
  "dependencies": {
    "dsh-pr-review": "link:../dsh-plugins/packages/dsh-pr-review"
  }
}
```

本包自带 `cordis.patch.yml`，`dsh.bundle.patch` 指向它：

```yaml
- insert:
    - id: pr-review
      name: 'dsh-pr-review'
```

宿主按包名同时挂载两半：宿主半 `lib/index.js` 注册三条只读路由，客户端半 `lib/client.js` 注册 `conversation.view` 的「PR 评审」标签（order 116）。`dsh.client.inject` 声明 `dsh-workbench-core`，后续切片的跳转经它。装完要重启宿主。

## 开发

在包目录下直跑 `.bin`（本 worktree 不跑 pnpm）：

```bash
node scripts/build.mjs                    # 产出 lib/index.js 与 lib/client.js（启动半 ≤48KB）
../../node_modules/.bin/vitest run        # 全部测试
../../node_modules/.bin/tsc -p tsconfig.json
```

`lib/` 是提交入库的构建产物，profile 安装态不跑构建。宿主半保持未压缩以便阅读，客户端半压缩并受启动预算约束。

## 预览

不装宿主也能看：fixture 预览页用同一份视图、样式与文案，对committed fixture 渲染，mock 复用宿主自己的 raw→wire 投影，因此预览所示即宿主所产。

```bash
node scripts/preview.mjs                  # 产出 ../../temp/pr-review-preview（index.html + assets.js）
node scripts/serve-preview.mjs            # 构建并起 http://127.0.0.1:5853/
```

`?state=` 直达各态：`list`（默认，自动选中首行）、`empty`、`no-credential`、`error`、`loading`、`idle`；`?theme=dark` 切暗色。页面也可从 `file://` 打开。端口 5853 是本 worktree 的唯一端口（`npx -y @lionad/port-key gitee-pr-review`）。

## 当前范围

S1 交付列表与详情投影、凭据状态、两栏雏形与预览。diff 与语法高亮（S2）、评论与引用 chip 与 focus 跳转（S3）在后续切片；右栏占位是 S1 的规格而非权宜。fixture 为合成数据（`acme/widget`），不含真实仓库数据或真实 token。