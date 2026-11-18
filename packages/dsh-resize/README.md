# dsh-resize

`dsh-resize` 是 DeepSeek Harness 的 DOM-free 共享 resize 核心。它只提供尺寸拖拽需要的数值映射、会话状态机和键盘动作解析，消费包在构建期把源码打进自己的 chunk。

## API

- `elasticOffset(overdraft, limit)`：把越过合法边界的距离映射成有界的视觉偏移。`limit <= 0` 或任一输入不是有限数时返回 `0`。
- `elasticLimitFor(kind)`：返回预设上限，`pane` 为 `16`、`column` 为 `8`、`height` 为 `12`。
- `beginResize(start)`：创建一次 resize 会话。`move` 返回夹紧后的尺寸、越界距离和弹性偏移；`finish` 返回 `restore` 或带最终尺寸的 `commit`；`cancel` 返回 `cancel`。
- `dragReturnedToBase(value, base)`：按四舍五入判断释放位置是否回到 pointerdown 时的屏上尺寸。
- `resizeKeyAction(key, modifierHeld, axis)`：把无修饰键的方向键、Home、End、Backspace 和 Delete 映射成尺寸动作。
- `ResizeAxis`、`ResizeBounds`、`ResizeStart`、`ResizeFrame`、`ResizeOutcome`、`ResizeSession`：对外类型。

弹性映射使用 `sign(d) * L * |d| / (L + |d|)`。例如 `L = 16` 时，越界 `16` 显示 `8`，越界 `48` 显示 `12`，越界继续增大也不会把内容推离边界太远。

## 边界

这个包不读取或操作 DOM，不监听 pointer 或 keyboard 事件，也不保存尺寸偏好。消费包负责把事件转换成数值、把 `ResizeFrame` 应用到界面，并决定 `ResizeOutcome` 如何提交或恢复。
