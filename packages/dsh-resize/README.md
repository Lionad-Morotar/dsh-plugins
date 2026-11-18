# dsh-resize

`dsh-resize` 是 DeepSeek Harness 的共享 resize 核心。数值映射、会话状态机和键盘动作解析保持 DOM-free，`attachResizeHandle` 提供可选的 DOM 接入层，消费包在构建期把源码打进自己的 chunk。

## API

- `elasticOffset(overdraft, limit)`：把越过合法边界的距离映射成有界的视觉偏移。`limit <= 0` 或任一输入不是有限数时返回 `0`。
- `elasticLimitFor(kind)`：返回预设上限，`pane` 为 `16`、`column` 为 `8`、`height` 为 `12`。
- `beginResize(start)`：创建一次 resize 会话。`move` 返回夹紧后的尺寸、越界距离和弹性偏移；`finish` 返回 `restore` 或带最终尺寸的 `commit`；`cancel` 返回 `cancel`。
- `dragReturnedToBase(value, base)`：按四舍五入判断释放位置是否回到 pointerdown 时的屏上尺寸。
- `resizeKeyAction(key, modifierHeld, axis)`：把无修饰键的方向键、Home、End、Backspace 和 Delete 映射成尺寸动作。
- `attachResizeHandle(handle, spec)`：把一次 resize 会话接到真实分隔手柄，处理指针、键盘、弹性反馈、无障碍属性和取消清理。
- `ResizeAxis`、`ResizeBounds`、`ResizeStart`、`ResizeFrame`、`ResizeOutcome`、`ResizeSession`、`ResizeHandleSpec`：对外类型。

弹性映射使用 `sign(d) * L * |d| / (L + |d|)`。例如 `L = 16` 时，越界 `16` 显示 `8`，越界 `48` 显示 `12`，越界继续增大也不会把内容推离边界太远。

## DOM 接入器

`attachResizeHandle(handle, spec)` 挂载后把手柄标为 `role="separator"`，按 `axis` 写入方向和尺寸范围，并用 `value()` 刷新 `aria-valuenow`。`bounds`、`measure` 和 `value` 在每次指针手势开始时读取一次；屏上尺寸为 `0` 时使用休止值，休止值为空则回落到最小值。

指针位移先乘 `direction` 再加到起始尺寸：左侧栏向右变宽用 `1`，右侧栏、底部面板和向上增高的浮窗用 `-1`。拖动过程只调用 `preview`，释放到不同尺寸才调用 `commit`；释放回起点、取消、丢失指针捕获或窗口捕获阶段的 `Escape` 都调用 `restore`，不会写入偏好。双击、`Home`、`End`、`Delete` 和 `Backspace` 分别用于复位或提交合法边界；方向键按 16px 步长提交。

越界会通过 `onElastic` 或 `--dsh-resize-elastic` 提供有界的视觉偏移，释放后在不超过 280ms 的阻尼动画中归零。系统命中 `prefers-reduced-motion: reduce` 时弹性始终为零并跳过动画。活动手势期间，`document.body` 带有 `dsh-resize-dragging` 以及对应轴的 `dsh-resize-x` 或 `dsh-resize-y`；多个手柄共用引用计数，最后一个手势结束后才移除。

## 边界

数值映射、会话状态机和键盘动作解析不读取或操作 DOM，也不保存尺寸偏好。需要接入界面的消费包调用 `attachResizeHandle`，把 `ResizeFrame` 应用到布局，并通过 `commit`、`restore` 和 `onReset` 决定偏好如何落定。
