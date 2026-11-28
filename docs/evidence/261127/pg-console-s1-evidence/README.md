# PG 控制台首帧证据（S1）

切片：包骨架与构建链首帧。
验收口径：临时 profile 现「PG 控制台」tab（order 150），网关缺席画 gateway-unavailable
降级态且经 token 桥随亮暗；SCSS 内联 + de-mobx inspector 行原语实证；bundle/manifest 测试绿、
`--check` 门绿；VENDOR.md + LICENSE 副本钉 f5160a97。

## 环境

| 项 | 值 |
| --- | --- |
| 宿主 | `dsh` 0.2.1-rc.5（CLI），node v24.15.0 |
| profile | `pg-verify-s1`（临时；`--from-default-profile web` 后 link 本仓 worktree 的 `dsh-pg-console` 与 `dsh-workbench-core`） |
| 端口 | 3260（`npx -y @lionad/port-key dsh-pg-console-s1` 发号，`lsof` 实测空闲） |
| 浏览器 | Google Chrome 157 headless（playwright-core CDP 驱动） |
| 会话语料 | 宿主既有会话 `Follow Commits`（`86links-2027` 工作区） |

## 证据清单

| 文件 | 内容 | 判读 |
| --- | --- | --- |
| `host-tab-light.png` | 真宿主亮色：tab 条「对话 / 轨迹 / PG 控制台」，降级态写明 `/pg-console/api/health` 与 HTTP 404，下方行渲染器 | tab 存在且排在既有视图之后；网关缺席是显式状态而非空白 |
| `host-tab-dark.png` | 同一会话在暗色下的同一标签页 | 表面、文字、语义色全部跟随主题 |
| `preview-light.png` | 独立预览页（`node scripts/preview.mjs`）亮色 | 与真宿主同一元素：降级面板 + 行渲染器 |
| `preview-dark.png` | 独立预览页暗色（`?theme=dark`） | 同上，暗色 |

`host-sidebar.png` 是首次驱动时侧栏的定位截图（工作区与会话行），保留作为「点到了哪个会话」的旁证。

## 关键读数

真宿主页面内 `getComputedStyle` 实测（同一元素、同一时刻，只切宿主主题属性）：

```
light: {"rootBackground":"rgb(255, 255, 255)","rootText":"rgb(15, 17, 21)","panelBackground":"rgb(255, 255, 255)","stringColour":"rgb(29, 138, 99)"}
dark:  {"rootBackground":"rgb(21, 21, 23)","rootText":"rgb(249, 250, 251)","panelBackground":"rgb(44, 44, 46)","stringColour":"rgb(45, 216, 165)"}
theme bridge changed both the surface and the semantic colour
```

表面色来自宿主 `--dsw-alias-bg-base`（`#fff` → `#151517`），字符串语义色来自本包
`body[data-ds-dark-theme]` 下的覆盖（`#1d8a63` → `#2dd8a5`）。两者同时变化，说明 token 桥
两层都在生效，而不是某一层写死。

## 复现

```sh
# 1. 构建与门
env -u NODE_OPTIONS pnpm --filter dsh-pg-console run build
env -u NODE_OPTIONS pnpm --filter dsh-pg-console run check:lib

# 2. 独立预览页（无需宿主）
env -u NODE_OPTIONS node packages/dsh-pg-console/scripts/preview.mjs --out temp/pg-console-preview
# 打开 temp/pg-console-preview/index.html（暗色加 ?theme=dark）

# 3. 真宿主（临时 profile，不触碰 daily profile）
dsh --profile pg-verify-s1 --from-default-profile web --help
# 写 profile package.json：dependencies 加两条 link:<worktree>/packages/<pkg>，
# dsh.profile.bundles 加 dsh-workbench-core 与 dsh-pg-console
mkdir -p ~/.dsh/profiles/pg-verify-s1/node_modules
ln -sfn <worktree>/packages/dsh-pg-console ~/.dsh/profiles/pg-verify-s1/node_modules/dsh-pg-console
ln -sfn <worktree>/packages/dsh-workbench-core ~/.dsh/profiles/pg-verify-s1/node_modules/dsh-workbench-core
DSH_HOME=$HOME/.dsh dsh --profile pg-verify-s1 --port 3260 --no-open
# 取启动输出里的 ?token=…，用 CDP 驱动：打开会话 → 点「PG 控制台」→ 截图
```

驱动脚本是本次会话的临时文件（`temp/verify-s1.mjs`、`temp/verify-s1-dark.mjs`，被 gitignore），
不在提交面；步骤与断言都在上面的命令与读数里可重放。

## 证据等级

- **测过**：tab 存在与位置、降级态渲染、HTTP 404 诊断、行渲染器 32 行与折叠摘要、
  亮暗 computed style 变化、`build --check` 与 54 条测试。
- **模拟**：暗色截图由页面内写 `body[data-ds-dark-theme]` 与宿主暗色 alias 值触发，
  不是在宿主设置里点主题开关。宿主主题开关的点击路径未自动化（临时 profile 的
  设置弹层不在本片验收面），但写入的属性与取值与宿主真实暗色一致。
- **本片不覆盖**：真实网关端点（S2 起）、查询执行、连接注册表、键盘导航与虚拟滚动。

## 已知边界

- 降级态是本片的**正确首帧**：宿主半按计划不含路由，探测 `/pg-console/api/health` 得到 404。
  S2 补上网关后同一面板会切到 `ready`，不需要改客户端代码。
- 临时 profile `pg-verify-s1` 的目录保留在 `~/.dsh/profiles/pg-verify-s1`，按 devmap 收尾纪律
  披露而不自动删除；宿主进程已停止。
