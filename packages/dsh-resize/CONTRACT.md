# dsh-resize 接入契约（草案 v0）

给第三方插件的接入契约。当前状态：草案，随实现演进，不承诺向后兼容除「稳定契约」一节列出的全部内容。

## 现在能用的两种方式

1. 构建期打包：把 `dsh-resize` 作为 workspace 依赖加进自己的包，构建工具（esbuild 等）把用到的模块打进自己的 chunk。本仓六个消费包（`dsh-pr-review`、`dsh-testboard`、`dsh-git-explorer`、`dsh-fs-explorer`、`dsh-term-dock`、`dsh-fs-markdown`）都走这条路：没有运行期依赖、没有服务协商，版本跟着自己的包走。包的 exports 按模块给出（`elastic.ts`、`session.ts`、`keys.ts`、`attach.ts`、`index.ts`），只引需要的模块可以进一步省体积。
2. 照着 DOM 契约自己实现：任何包都可以不依赖本包，只要它对自家手柄守住的 DOM 形状与本接入器产出的完全一致，行为就会被本包与各消费包的样式、光标与取消语义平等对待。契约形状：

   - 手柄元素：`role="separator"`，带 `aria-orientation` / `aria-label` / `aria-valuemin` / `aria-valuemax` / `aria-valuenow`；
   - 属性：`data-dsh-resize-handle`（标记，空值）、`data-dsh-resize-axis="x" | "y"`；
   - 弹性位移：拖动越界期间写内联 CSS 变量 `--dsh-resize-elastic`（屏幕像素，向右 / 向下为正，负值向左 / 向上），共享样式按轴把它翻译成 `translate3d`；
   - 活动手势期间给 `document.body` 加 `dsh-resize-dragging` 与轴向类 `dsh-resize-x` / `dsh-resize-y`，结束后移除（多手势引用计数）。

   手势、键盘与结局语义（commit / restore / cancel，见 [README](./README.md)）建议照搬 `session.ts` 与 `keys.ts`，这两部分是纯函数，可以直接复制源码或按 MIT 许可引用。

## 未来：宿主公开 resize 服务

若宿主将来暴露公开的 resize 服务（设想中的 `ctx.resize`），它的形状应当与 `attachResizeHandle` 同构：

```ts
interface ResizeService {
  version: number;
  capabilities: ReadonlySet<"pointer" | "keyboard" | "elastic" | "aria">;
  attach(handle: HTMLElement, spec: ResizeHandleSpec): () => void;
}
```

即 `attach(handle, spec) → dispose` 加一个 `capabilities` 集合与一个 `version` 整数，spec 字段与本包 `ResizeHandleSpec` 一一对应。这样本包可以退成该服务之上的一层薄适配，消费包代码不改。本轮没有实现它，也不承诺时间；在那之前，上面两条路是唯一支持面。

## 稳定契约

以下形状跨版本视为稳定，改它们等同破坏消费方：

- CSS 变量 `--dsh-resize-elastic` 的语义（屏幕像素、向右 / 向下为正）；
- `data-dsh-resize-handle` 与 `data-dsh-resize-axis` 属性；
- `body.dsh-resize-dragging` / `dsh-resize-x` / `dsh-resize-y` 类名；
- `role="separator"` 加 `aria-orientation` / `aria-valuemin` / `aria-valuemax` / `aria-valuenow` 的读屏模型。

## 明确不承诺

- 不做 DOM 自动认领：核心不扫描页面、不发现手柄，接线永远是调用方显式发起（调 `attachResizeHandle` 或遵循 DOM 契约自己声明）。
- 不接管宿主私有分隔条：DSH 宿主自身的左右侧栏与右侧栏 DockKit 分割条不在本包范围内，本包不会去挂它们。
- 不改变调用方的存储格式：写什么键、什么文档形状、什么夹取与降级纪律，由消费包自己拥有；本包只在 `commit` 时给出一个像素值。
- 不保证跨版本不变的实现细节：除「稳定契约」一节列出的形状外，样式类名、内部属性（如 `data-dsh-resize-style`）、模块拆分与函数签名都可能随版本调整；升级前读 CHANGELOG 或本文件。
