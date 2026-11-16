window.__ModuleLoader__.load({
  id: "dsh-fs-explorer",
  chunk: "client.image.js",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
/*! dsh-fs-explorer | MIT
 * Bundles third-party code through dsh-preview-viewers: three.js and utif (MIT),
 * dxf-viewer (MPL-2.0), Google Draco and pdf.js (Apache-2.0).
 * Full license texts: see THIRD-PARTY-NOTICES.md in this package.
 */
"use strict";var x=Object.defineProperty;var G=Object.getOwnPropertyDescriptor;var O=Object.getOwnPropertyNames;var H=Object.prototype.hasOwnProperty;var W=(r,e)=>{for(var t in e)x(r,t,{get:e[t],enumerable:!0})},q=(r,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of O(e))!H.call(r,a)&&a!==t&&x(r,a,{get:()=>e[a],enumerable:!(i=G(e,a))||i.enumerable});return r};var j=r=>q(x({},"__esModule",{value:!0}),r);var te={};W(te,{FamilyView:()=>re,renderer:()=>ee});module.exports=j(te);var s=require("react");var $=new Map([["png","image/png"],["jpg","image/jpeg"],["jpeg","image/jpeg"],["gif","image/gif"],["webp","image/webp"],["bmp","image/bmp"],["ico","image/x-icon"],["svg","image/svg+xml"]]);function _(r){let e=r.slice(r.lastIndexOf("/")+1),t=e.lastIndexOf(".");return t<=0?null:e.slice(t+1).toLowerCase()}function S(r){let e=_(r);return e===null?null:$.get(e)??null}var C=require("react/jsx-runtime");function F(r){return(0,C.jsx)("p",{className:"preview-more-status",role:"status","aria-live":"polite",children:r.children})}var n=require("react/jsx-runtime");function K(r){let{bytes:e,path:t,t:i,onSettled:a}=r,[o,l]=(0,s.useState)({kind:"loading"}),[u,y]=(0,s.useState)(0),m=(0,s.useRef)(a);m.current=a;let f=(0,s.useMemo)(()=>S(t),[t]),v=(0,s.useMemo)(()=>f===null?null:URL.createObjectURL(new Blob([e],{type:f})),[f,e,u]);return(0,s.useEffect)(()=>()=>{v!==null&&URL.revokeObjectURL(v)},[v]),(0,s.useEffect)(()=>{f===null&&(l({kind:"failed",message:i("state.unsupported")}),m.current?.(!1,u))},[f,u,i]),o.kind==="failed"?(0,n.jsxs)("div",{className:"preview-more-status",role:"alert","data-testid":"preview-more-image-failed",children:[(0,n.jsx)("p",{children:i("state.failed")}),(0,n.jsx)("p",{className:"preview-more-detail",children:o.message}),(0,n.jsx)("button",{type:"button",className:"preview-more-action",onClick:()=>{l({kind:"loading"}),y(k=>k+1)},children:i("state.retry")})]}):v===null?(0,n.jsx)(F,{children:i("state.loading")}):(0,n.jsx)("div",{className:"preview-more-image-surface","data-testid":"preview-more-image",children:(0,n.jsx)("img",{className:"preview-more-image",src:v,alt:i("image.title"),onLoad:()=>{m.current?.(!0,u)},onError:()=>{l({kind:"failed",message:i("state.unsupported")}),m.current?.(!1,u)}},u)})}function N(r){let{t:e,customData:t,path:i}=r,a=t?.bytes,o=t?.path??i;return a===void 0?(0,n.jsx)(F,{children:e("state.loading")}):(0,n.jsx)(K,{bytes:a,path:o,t:e})}var c=require("react");var R="dsh-preview-more",X=`
.preview-more-scene,
.preview-more-raster {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 240px;
  overflow: hidden;
}

.preview-more-canvas {
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  display: flex;
  width: 100%;
  height: 100%;
  /* The drawing renders its own background, but the letterbox area around a
     raster page does not, and a white page on a white pane is invisible. */
  background: var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.08));
}

.preview-more-canvas > canvas {
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
}

/* The 3D canvas is a keyboard stop; inset so the ring survives overflow: hidden. */
.preview-more-canvas > canvas:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, currentColor);
  outline-offset: -2px;
}

/* A raster page keeps its aspect ratio inside the panel.
   object-fit does apply to a canvas, but only when both width and height are
   set: with max-width alone the computed value falls back to fill and the
   bitmap stretches. So the element is given the whole box and object-fit
   letterboxes the page inside it, which keeps a tall scan readable and does not
   distort a wide one. */
.preview-more-canvas-image,
.preview-more-image {
  display: block;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.preview-more-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  flex: 0 0 auto;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, currentColor);
  border-top: 1px solid var(--dsw-alias-border-l2, transparent);
}

.preview-more-facts {
  flex: 1 1 auto;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.preview-more-action {
  flex: 0 0 auto;
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l3, currentColor);
  border-radius: 4px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.preview-more-action:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.12));
}

.preview-more-action:disabled {
  opacity: 0.45;
  cursor: default;
}

.preview-more-status {
  padding: 10px 12px;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, currentColor);
  flex: 0 0 auto;
}

.preview-more-detail {
  margin: 4px 0 8px;
  font-family: var(--dsw-font-mono, ui-monospace, monospace);
  font-size: 11px;
  opacity: 0.8;
  word-break: break-word;
}
`;function D(r){let e=`style[data-plugin-css="${R}"]`;if(r.querySelector(e)!==null)return E(r,!1);let t=r.createElement("style");t.dataset.pluginCss=R,t.textContent=X,r.head.append(t);let a=r.querySelectorAll(e)[0]??null,o=a!==t&&a!==null;return o&&t.remove(),E(r,!o)}var T=new WeakMap;function E(r,e){let t=T.get(r)??{count:0,tag:null};t.count+=1,e&&(t.tag=r.querySelector(`style[data-plugin-css="${R}"]`)),T.set(r,t);let i=!1;return()=>{i||(i=!0,t.count-=1,!(t.count>0)&&(T.delete(r),t.tag?.remove()))}}var Y="preview.surface.";function A(r){return e=>r(Y+e)}function Z(r){return r!==null&&typeof r=="object"}function L(r){let e=Z(r)?r:{},t=typeof e.code=="string"?e.code:"",i=typeof e.detail=="string"?e.detail:"",a=typeof e.message=="string"&&e.message!==""?e.message:"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25",o=`${t} ${i} ${a}`.toLowerCase();return o.includes("symlink")?{kind:"symlink",code:t,message:a}:o.includes("git/submodule")||o.includes("\u5B50\u6A21\u5757")?{kind:"submodule",code:t,message:a}:o.includes("git/binary")||o.includes("\u63D0\u4EA4\u7248\u672C\u4E2D\u7684\u6587\u4EF6\u662F\u4E8C\u8FDB\u5236")?{kind:"commit-binary",code:t,message:a}:o.includes("eacces")||o.includes("eperm")||o.includes("permission")||o.includes("denied")||o.includes("forbidden")||o.includes("\u6743\u9650")?{kind:"denied",code:t,message:a}:o.includes("not-found")||o.includes("not_found")||o.includes("enoent")||o.includes("no such file")||o.includes("deleted")||o.includes("\u4E0D\u5B58\u5728")?{kind:"deleted",code:t,message:a}:o.includes("not-regular-file")||o.includes("not a regular file")?{kind:"binary",code:t,message:a}:o.includes("not-text")||o.includes("utf-8")||o.includes("binary")?{kind:"binary",code:t,message:a}:o.includes("too-large")||o.includes("too large")||o.includes("maxbytes")?{kind:"too-large",code:t,message:a}:o.includes("unavailable")?{kind:"unavailable",code:t,message:a}:{kind:"unknown",code:t,message:a}}var p=require("react/jsx-runtime");function J(r,e){switch(r.kind){case"deleted":return e("preview.deleted.title");case"denied":return e("preview.denied.title");case"symlink":return e("preview.symlink.title");case"binary":return e("preview.binary.title");case"commit-binary":return e("preview.commitBinary.title");case"submodule":return e("preview.submodule.title");case"too-large":return e("preview.tooLarge.title");case"unavailable":return e("preview.unavailable.title");default:return e("preview.unknown.title")}}function Q(r,e){switch(r.kind){case"deleted":return e("preview.deleted.description");case"denied":return e("preview.denied.description");case"symlink":return e("preview.symlink.description");case"binary":return e("preview.binary.description");case"commit-binary":return e("preview.commitBinary.description");case"submodule":return e("preview.submodule.description");case"too-large":return e("preview.tooLarge.description");case"unavailable":return e("preview.unavailable.description");default:return e("preview.unknown.description")}}function M({failure:r,t:e,onRetry:t}){return(0,p.jsxs)("div",{className:"fx-empty","data-state":"failed","data-testid":"fs-preview-failed","data-kind":r.kind,children:[(0,p.jsx)("strong",{children:J(r,e)}),(0,p.jsx)("span",{children:Q(r,e)}),r.message===""?null:(0,p.jsx)("code",{className:"fx-preview-hint",children:r.message}),(0,p.jsx)("button",{type:"button",className:"fx-btn",onClick:t,"data-testid":"fs-preview-retry",children:e("preview.retry")})]})}function B({t:r}){return(0,p.jsxs)("div",{className:"fx-loading",role:"status","aria-live":"polite","data-testid":"fs-preview-loading",children:[(0,p.jsx)("span",{className:"fx-spinner","aria-hidden":"true"}),r("preview.loading")]})}var w=require("react/jsx-runtime");function I(r,e){function t({path:i,sessionId:a,readFile:o,t:l,visible:u=!0,annotate:y}){let[m,f]=(0,c.useState)(null),[v,k]=(0,c.useState)(null),[V,U]=(0,c.useState)(0),z=(0,c.useMemo)(()=>A(l),[l]);if((0,c.useEffect)(()=>{let d=globalThis.document;if(d===void 0)return;let g=D(d);return()=>g()},[]),(0,c.useEffect)(()=>{let d=new AbortController,g=!1;return f(null),k(null),(async()=>{try{let b=await o(a,i,d.signal);if(g||d.signal.aborted)return;f(b)}catch(b){if(g||d.signal.aborted)return;k(L(b))}})(),()=>{g=!0,d.abort()}},[o,a,i,V]),v!==null)return(0,w.jsx)("div",{className:"fx-family","data-testid":"fs-preview-family","data-family":r,"data-state":"failed",children:(0,w.jsx)(M,{failure:v,t:l,onRetry:()=>U(d=>d+1)})});if(m===null)return(0,w.jsx)("div",{className:"fx-family","data-testid":"fs-preview-family","data-family":r,"data-state":"loading",children:(0,w.jsx)(B,{t:l})});let h=y?.active===!0?y:void 0,P=h?.surface;return(0,w.jsx)("div",{className:"fx-family","data-testid":"fs-preview-family","data-family":r,"data-state":"ready",children:h!==void 0&&P!==void 0?(0,w.jsx)(P,{bytes:m,path:i,t:l,onExit:h.onExit,onFinish:h.onFinish,onRefuse:h.onRefuse}):(0,w.jsx)(e,{path:i,title:i,scope:{sessionId:a},customData:{bytes:m},t:z,readFile:o,visible:u})})}return t}var ee="image",re=I("image",N);

    return module.exports.default ?? module.exports;
  }
});
