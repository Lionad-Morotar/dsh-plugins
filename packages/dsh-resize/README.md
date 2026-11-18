# dsh-resize

`dsh-resize` 是 DeepSeek Harness 面板的共享 resize 核心：所有可拖拽分隔条（栏宽、详情高、历史列宽、终端高、表格列宽）共用同一份手势、键盘、读屏与越界反馈语义。数值映射、会话状态机和键盘动作解析保持 DOM-free，`attachResizeHandle` 提供可选的 DOM 接入层。内部源码包：无 `lib`、不挂 Loader、不发行，消费包以 workspace 依赖在构建期把源码打进自己的 chunk（与 `dsh-text-highlight`、`dsh-preview-viewers` 同类）。

## 模块

包按职责拆成五个模块，入口 `index.ts` 全量 re-export：

- `elastic.ts`：`ResizeAxis`（`"x" | "y"`）、`elasticOffset(overdraft, limit)`、`elasticLimitFor(kind)`。`elasticOffset` 把越过合法边界的距离映射成有界的视觉偏移，映射为 `sign(d) * L * |d| / (L + |d|)`，输出严格小于 `limit`；`limit <= 0` 或任一输入不是有限数时返回 `0`。`elasticLimitFor` 返回预设上限：`pane` 为 `16`、`column` 为 `8`、`height` 为 `12`。例如 `L = 16` 时，越界 `16` 显示 `8`，越界 `48` 显示 `12`，越界继续增大也不会把内容推离边界太远。
- `session.ts`：`ResizeBounds`、`ResizeStart`、`ResizeFrame`、`ResizeOutcome`、`ResizeSession`、`beginResize`、`dragReturnedToBase`。`beginResize` 创建一次 resize 会话：`move(desired)` 返回夹紧后的尺寸、越界距离和弹性偏移；`finish(desired)` 返回三种结局之一；`cancel()` 返回 `cancel`。已结算的会话忽略迟到的采样，`pointerup` 前排队的指针事件改不了已经落地的结局。
- `keys.ts`：`ResizeKeyAction` 与 `resizeKeyAction(key, modifierHeld, axis)`。把无修饰键的方向键、Home、End、Backspace 和 Delete 映射成尺寸动作，带任一修饰键或轴不匹配的按键返回 `null`（不认领，留给宿主快捷键）。
- `attach.ts`：`ResizeHandleSpec` 与 `attachResizeHandle(handle, spec)`。把一次 resize 会话接到真实分隔手柄，处理指针、键盘、弹性反馈、无障碍属性和取消清理，返回 dispose 函数。
- `style.ts`：`installResizeStyle(document)`、`RESIZE_STYLE_ATTRIBUTE`、`RESIZE_STYLE_TEXT`。为文档安装共享手柄样式，返回引用计数的释放函数；消费包各自打包，引用计数经 `Symbol.for` 跨模块副本共享，最后一个手柄卸载时才移除样式标签。

## `attachResizeHandle(handle, spec)`

挂载后把手柄标为 `role="separator"`，按 `axis` 写入 `aria-orientation`（`x` 轴是竖直分隔条、读作 `vertical`），用 `label` 写 `aria-label`，并持续维护 `aria-valuemin` / `aria-valuemax` / `aria-valuenow`。手势结束、键盘提交或复位后在下一帧重新读取，接住父组件的异步状态更新；没有 `requestAnimationFrame` 时使用零延时计时器，之后父组件再更新，由下一次聚焦或指针移入同步。`bounds`、`measure` 和 `value` 在每次指针手势开始时读取一次；屏上尺寸为 `0` 时使用休止值，休止值为空则回落到最小值。

spec 字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `axis` | `"x" \| "y"` | 手势轴：`x` 改宽度（竖直手柄），`y` 改高度（水平手柄） |
| `direction` | `1 \| -1`，可选 | 指针位移换算成尺寸位移的符号，默认 `1`。左侧栏向右变宽用 `1`；右侧栏、底部面板、向上增高的浮窗用 `-1` |
| `bounds` | `() => ResizeBounds` | 手势开始时的合法区间，`pointerdown` 时读一次 |
| `measure` | `() => number` | 手势开始时屏上的合法尺寸；流体布局没有存值时也能量到 |
| `value` | `() => number \| null` | 手势开始时的休止状态：固定 px，或 `null` 表示流体默认 |
| `preview` | `(value: number) => void` | 拖动过程中的合法尺寸（写布局，不写存储） |
| `commit` | `(value: number) => void` | 有真实位移的落定（写存储） |
| `restore` | `() => void` | 恢复手势开始前的休止状态（`null` 或原值），不写存储 |
| `onReset` | `() => void`，可选 | 双击 / Delete / Backspace 复位；缺省时复位键不动作 |
| `limit` | `number`，可选 | 弹性上限，默认 `elasticLimitFor("pane")`（16） |
| `onElastic` | `(offset: number) => void`，可选 | 自绘弹性时接管位移；见下「弹性」 |
| `disabled` | `() => boolean`，可选 | 返回 `true` 时忽略手势（窄窗、折叠等） |
| `label` | `string` | 无障碍名称，写入 `aria-label` |
| `valuemin` / `valuemax` | `number`，可选 | 静态上下限；缺省读 `bounds()` |

### 三种结局语义

| 结局 | 触发 | 后果 |
| --- | --- | --- |
| `commit` | 释放点四舍五入后偏离起点（`dragReturnedToBase` 为假） | 调 `commit(value)` 写入偏好，`value` 已夹在 `bounds` 内 |
| `restore` | 释放点回到起点（四舍五入相等） | 调 `restore()` 回到拖前休止状态（含流体 `null`），不写存储 |
| `cancel` | 拖动手势中的 `Esc`、`pointercancel`、`lostpointercapture` 或手柄卸载 | 调 `restore()`，不写存储 |

指针位移先乘 `direction` 再加到起始尺寸。拖动过程只调 `preview`；只有 `commit` 一种结局落盘。`restore` 与 `cancel` 对调用方是同一条 `restore()` 回调，区别只在是否来自一次真实释放。

### 键盘与读屏

手柄可聚焦（消费方自己给 `tabIndex`），按键在手柄的 `keydown` 上处理；拖动手势中的 `Esc` 挂在 window 捕获阶段。任何带修饰键（Alt / Ctrl / Meta / Shift）的组合一律不认领，留给宿主的快捷键目录。输入法组合中（`isComposing` / `keyCode 229`）不动作。

| 按键 | `axis: "x"` | `axis: "y"` |
| --- | --- | --- |
| `←` / `→` | 微调 ∓16px / ±16px（乘 `direction`） | 不认领 |
| `↑` / `↓` | 不认领 | 微调 ∓16px / ±16px（乘 `direction`） |
| `Home` | `direction` 为 `1` 到最小宽，`-1` 到最大宽 | `direction` 为 `1` 到最低，`-1` 到最高 |
| `End` | `direction` 为 `1` 到最大宽，`-1` 到最小宽 | `direction` 为 `1` 到最高，`-1` 到最低 |
| `Delete` / `Backspace` | 复位（调 `onReset`） | 复位 |
| 双击 | 复位（调 `onReset`） | 复位 |

`Home` / `End` 按物理两端落位，而不是按尺寸增减方向：`direction` 为 `-1` 的面板（右侧栏、底部面板），`Home` 落在 `bounds.max`。方向键微调以当前量测值为起点，键盘提交直接调 `commit`（与指针落定同一条写路径）。复位是消费方的语义（出厂默认、流体网格、清存储键），核心只管转发手势。

ARIA 读数随真实尺寸走：`aria-valuenow` 报告夹紧后的当前值，`valuemin` / `valuemax` 读 `valuemin` / `valuemax` 覆盖值或当时的 `bounds()`；窗口 resize 与下一次聚焦 / 指针移入时刷新。

### 弹性与共享样式

越界拖动通过 `onElastic` 或 CSS 变量 `--dsh-resize-elastic` 提供有界的屏幕位移（像素）：向右、向下为正，向左、向上为负。`ResizeFrame.elastic` 是尺寸域偏移，接入器已乘好 `direction`，视觉层直接消费。默认实现把手柄沿轴 `translate3d` 位移；共享规则只移动手柄，不改变内容的合法尺寸，且会覆盖手柄原有的 `transform`——已有变换应放到内层元素。自绘 `onElastic`（如整张卡片位移）时由调用方应用位移，口径同样是屏幕坐标、向右 / 向下为正。

`prefers-reduced-motion: reduce` 与打印环境下不位移（接入器直接输出零，共享样式带媒体查询兜底）；自绘到其他元素时需自行处理打印。释放后弹性在 220ms 的阻尼动画中归零（`progress` 立方缓出）。

接入器在手柄所属文档安装共享样式（`data-dsh-resize-style` 标签），标记手柄 `data-dsh-resize-handle` 与 `data-dsh-resize-axis`；多个手柄引用计数，最后一个卸载时移除样式与属性。活动手势期间 `document.body` 带 `dsh-resize-dragging` 与轴向类 `dsh-resize-x` / `dsh-resize-y`，消费包据此统一禁文本选区、钉住 `col-resize` / `row-resize` 光标。

## 边界

- 不做存储：`commit` 把数值交给消费方，写什么键、什么格式、什么夹取纪律由消费包决定（本仓六个消费包全部保持原存储键与默认值不变）。
- 不做百分比：核心只认像素。需要百分比语义的消费方（如详情高度按右栏比例存）在自己的 `commit` / `restore` 里换算。
- 不自动认领 DOM：核心不扫描页面找手柄，也不会接管宿主私有分隔条；接线是消费方显式调 `attachResizeHandle(handle, spec)`。
- 数值映射、会话状态机和键盘动作解析不读取或操作 DOM，可脱离浏览器断言；DOM 与副作用只出现在 `attach.ts` 与 `style.ts` 两个可选模块。

## 消费方

本仓六个消费包在构建期打包本包：[`dsh-pr-review`](../dsh-pr-review/README.md)（栏宽 + 总评高）、[`dsh-testboard`](../dsh-testboard/README.md)（分栏）、[`dsh-git-explorer`](../dsh-git-explorer/README.md)（左栏宽 + 详情高 + 历史三列）、[`dsh-fs-explorer`](../dsh-fs-explorer/README.md)（树栏）、[`dsh-term-dock`](../dsh-term-dock/README.md)（高度，`onElastic` 位移整张卡片）、[`dsh-fs-markdown`](../dsh-fs-markdown/README.md)（表格每列，弹性上限取 `column` 档）。第三方接入契约见 [CONTRACT.md](./CONTRACT.md)。
