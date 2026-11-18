export const RESIZE_STYLE_ATTRIBUTE = "data-dsh-resize-handle";

export const RESIZE_STYLE_TEXT = `
[data-dsh-resize-handle]{--dsh-resize-elastic:0px;}
[data-dsh-resize-handle][data-dsh-resize-axis="x"]{transform:translate3d(var(--dsh-resize-elastic),0,0);}
[data-dsh-resize-handle][data-dsh-resize-axis="y"]{transform:translate3d(0,var(--dsh-resize-elastic),0);}
@media (prefers-reduced-motion: reduce){[data-dsh-resize-handle]{transform:none !important;}}
@media print{[data-dsh-resize-handle]{transform:none !important;}}
`;

// 消费包各自打包，因此引用计数须跨模块副本共享。
const STYLE_REFERENCES = Symbol.for("dsh-resize.style-references");
type ManagedStyle = HTMLStyleElement & { [STYLE_REFERENCES]?: number };

export function installResizeStyle(document: Document): () => void {
  let style = document.head.querySelector<ManagedStyle>("style[data-dsh-resize-style]");
  if (style === null) {
    style = document.createElement("style") as ManagedStyle;
    style.setAttribute("data-dsh-resize-style", "");
    style.textContent = RESIZE_STYLE_TEXT;
    document.head.append(style);
  }

  const managedStyle = style;
  managedStyle[STYLE_REFERENCES] = (managedStyle[STYLE_REFERENCES] ?? 0) + 1;
  let disposed = false;
  return () => {
    if (disposed) return;
    disposed = true;
    const remaining = (managedStyle[STYLE_REFERENCES] ?? 1) - 1;
    managedStyle[STYLE_REFERENCES] = remaining;
    if (remaining === 0) managedStyle.remove();
  };
}
