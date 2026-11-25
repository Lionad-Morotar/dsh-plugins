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
"use strict";var x=Object.defineProperty;var H=Object.getOwnPropertyDescriptor;var W=Object.getOwnPropertyNames;var q=Object.prototype.hasOwnProperty;var $=(t,e)=>{for(var i in e)x(t,i,{get:e[i],enumerable:!0})},j=(t,e,i,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of W(e))!q.call(t,n)&&n!==i&&x(t,n,{get:()=>e[n],enumerable:!(o=H(e,n))||o.enumerable});return t};var _=t=>j(x({},"__esModule",{value:!0}),t);var ae={};$(ae,{FamilyView:()=>ne,renderer:()=>oe});module.exports=_(ae);var c=require("react");var X=new Map([["png","image/png"],["jpg","image/jpeg"],["jpeg","image/jpeg"],["gif","image/gif"],["webp","image/webp"],["bmp","image/bmp"],["ico","image/x-icon"],["svg","image/svg+xml"]]);function Y(t){let e=t.slice(t.lastIndexOf("/")+1),i=e.lastIndexOf(".");return i<=0?null:e.slice(i+1).toLowerCase()}function A(t){let e=Y(t);return e===null?null:X.get(e)??null}var N=require("react/jsx-runtime");function F(t){return(0,N.jsx)("p",{className:"preview-more-status",role:"status","aria-live":"polite",children:t.children})}var p=require("react/jsx-runtime");function Z(t){let{bytes:e,path:i,t:o,onSettled:n}=t,[r,s]=(0,c.useState)({kind:"loading"}),[l,h]=(0,c.useState)(0),f=(0,c.useRef)(n);f.current=n;let a=(0,c.useMemo)(()=>A(i),[i]),u=(0,c.useMemo)(()=>a===null?null:URL.createObjectURL(new Blob([e],{type:a})),[a,e,l]);return(0,c.useEffect)(()=>()=>{u!==null&&URL.revokeObjectURL(u)},[u]),(0,c.useEffect)(()=>{a===null&&(s({kind:"failed",message:o("state.unsupported")}),f.current?.(!1,l))},[a,l,o]),r.kind==="failed"?(0,p.jsxs)("div",{className:"preview-more-status",role:"alert","data-testid":"preview-more-image-failed",children:[(0,p.jsx)("p",{children:o("state.failed")}),(0,p.jsx)("p",{className:"preview-more-detail",children:r.message}),(0,p.jsx)("button",{type:"button",className:"preview-more-action",onClick:()=>{s({kind:"loading"}),h(g=>g+1)},children:o("state.retry")})]}):u===null?(0,p.jsx)(F,{children:o("state.loading")}):(0,p.jsx)("div",{className:"preview-more-image-surface","data-testid":"preview-more-image",children:(0,p.jsx)("img",{className:"preview-more-image",src:u,alt:o("image.title"),onLoad:()=>{f.current?.(!0,l)},onError:()=>{s({kind:"failed",message:o("state.unsupported")}),f.current?.(!1,l)}},l)})}function E(t){let{t:e,customData:i,path:o}=t,n=i?.bytes,r=i?.path??o;return n===void 0?(0,p.jsx)(F,{children:e("state.loading")}):(0,p.jsx)(Z,{bytes:n,path:r,t:e})}var m=require("react");var P="dsh-preview-more",J=`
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
  white-space: nowrap;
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
`;function L(t){let e=`style[data-plugin-css="${P}"]`;if(t.querySelector(e)!==null)return D(t,!1);let i=t.createElement("style");i.dataset.pluginCss=P,i.textContent=J,t.head.append(i);let n=t.querySelectorAll(e)[0]??null,r=n!==i&&n!==null;return r&&i.remove(),D(t,!r)}var T=new WeakMap;function D(t,e){let i=T.get(t)??{count:0,tag:null};i.count+=1,e&&(i.tag=t.querySelector(`style[data-plugin-css="${P}"]`)),T.set(t,i);let o=!1;return()=>{o||(o=!0,i.count-=1,!(i.count>0)&&(T.delete(t),i.tag?.remove()))}}var Q="preview.surface.";function M(t){return e=>t(Q+e)}function ee(t){return t!==null&&typeof t=="object"}function z(t){let e=ee(t)?t:{},i=typeof e.code=="string"?e.code:"",o=typeof e.detail=="string"?e.detail:"",n=typeof e.message=="string"&&e.message!==""?e.message:"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25",r=`${i} ${o} ${n}`.toLowerCase(),s=typeof e.address=="string"&&e.address!==""?e.address:void 0,l=e.targetKind==="file"||e.targetKind==="directory"||e.targetKind==="missing"||e.targetKind==="other"?e.targetKind:void 0,h=typeof e.workspacePath=="string"?e.workspacePath:void 0,f=Array.isArray(e.actions)&&e.actions.length>0?e.actions:void 0,a=u=>({kind:u,code:i,message:n,...s===void 0?{}:{address:s},...l===void 0?{}:{targetKind:l},...h===void 0?{}:{workspacePath:h},...f===void 0?{}:{actions:f}});return r.includes("outside-workspace")||r.includes("outside the session workspace")?a("outside-workspace"):r.includes("symlink")?a("symlink"):r.includes("git/submodule")||r.includes("\u5B50\u6A21\u5757")?a("submodule"):r.includes("git/binary")||r.includes("\u63D0\u4EA4\u7248\u672C\u4E2D\u7684\u6587\u4EF6\u662F\u4E8C\u8FDB\u5236")?a("commit-binary"):r.includes("eacces")||r.includes("eperm")||r.includes("permission")||r.includes("denied")||r.includes("forbidden")||r.includes("\u6743\u9650")?a("denied"):r.includes("not-found")||r.includes("not_found")||r.includes("enoent")||r.includes("no such file")||r.includes("deleted")||r.includes("\u4E0D\u5B58\u5728")?a("deleted"):r.includes("not-regular-file")||r.includes("not a regular file")||r.includes("not-text")||r.includes("utf-8")||r.includes("binary")?a("binary"):r.includes("too-large")||r.includes("too large")||r.includes("maxbytes")?a("too-large"):r.includes("unavailable")?a("unavailable"):a("unknown")}var d=require("react/jsx-runtime");function te(t,e){if(t.kind==="symlink"){if(t.targetKind==="directory")return e("preview.link.directory.title");if(t.targetKind==="missing")return e("preview.link.missing.title")}switch(t.kind){case"deleted":return e("preview.deleted.title");case"denied":return e("preview.denied.title");case"symlink":return e("preview.symlink.title");case"binary":return e("preview.binary.title");case"commit-binary":return e("preview.commitBinary.title");case"submodule":return e("preview.submodule.title");case"too-large":return e("preview.tooLarge.title");case"unavailable":return e("preview.unavailable.title");case"outside-workspace":return e("preview.link.outside.title");default:return e("preview.unknown.title")}}function re(t,e){if(t.kind==="symlink"){if(t.targetKind==="directory")return e("preview.link.directory.description");if(t.targetKind==="missing")return e("preview.link.missing.description")}switch(t.kind){case"deleted":return e("preview.deleted.description");case"denied":return e("preview.denied.description");case"symlink":return e("preview.symlink.description");case"binary":return e("preview.binary.description");case"commit-binary":return e("preview.commitBinary.description");case"submodule":return e("preview.submodule.description");case"too-large":return e("preview.tooLarge.description");case"unavailable":return e("preview.unavailable.description");case"outside-workspace":return e("preview.link.outside.description");default:return e("preview.unknown.description")}}function B({failure:t,t:e,onRetry:i,actions:o=[],notice:n}){let r=t.address!==void 0;return(0,d.jsxs)("div",{className:"fx-empty","data-state":"failed","data-testid":"fs-preview-failed","data-kind":t.kind,...t.targetKind===void 0?{}:{"data-target-kind":t.targetKind},children:[(0,d.jsx)("strong",{children:te(t,e)}),(0,d.jsx)("span",{children:re(t,e)}),r?(0,d.jsxs)("div",{className:"fx-empty-keys",children:[(0,d.jsx)("span",{children:t.targetKind==="missing"?e("preview.link.linkPath"):e("preview.link.target")}),(0,d.jsx)("code",{className:"fx-preview-hint","data-testid":"fs-preview-target",children:t.address})]}):t.message===""?null:(0,d.jsx)("code",{className:"fx-preview-hint",children:t.message}),r?(0,d.jsx)("div",{className:"fx-empty-keys",children:o.map(s=>(0,d.jsx)("button",{type:"button",className:"fx-btn",onClick:s.run,"data-testid":`fs-preview-action-${s.id}`,children:s.label},s.id))}):(0,d.jsx)("button",{type:"button",className:"fx-btn",onClick:i,"data-testid":"fs-preview-retry",children:e("preview.retry")}),n===void 0?null:(0,d.jsx)("span",{role:"status","data-testid":"fs-preview-action-notice",children:n})]})}function I({t}){return(0,d.jsxs)("div",{className:"fx-loading",role:"status","aria-live":"polite","data-testid":"fs-preview-loading",children:[(0,d.jsx)("span",{className:"fx-spinner","aria-hidden":"true"}),t("preview.loading")]})}var w=require("react/jsx-runtime");function ie(t,e,i,o){if(t.address===void 0||i===void 0)return[];let n=(t.actions??[]).find(l=>l?.id==="copy-path"&&typeof l.path=="string"&&l.path!==""),r=n?.path??t.address;return[{id:"copy-path",label:e(n?.labelKey??"fsAddress.action.copyPath"),run:()=>{i(r).then(l=>o(e(l?"preview.link.copied":"preview.link.copyFailed")))}}]}function V(t,e){function i({path:o,sessionId:n,readFile:r,t:s,visible:l=!0,annotate:h,onCopyPath:f}){let[a,u]=(0,m.useState)(null),[g,R]=(0,m.useState)(null),[K,S]=(0,m.useState)(void 0),[U,O]=(0,m.useState)(0),G=(0,m.useMemo)(()=>M(s),[s]);if((0,m.useEffect)(()=>{let v=globalThis.document;if(v===void 0)return;let y=L(v);return()=>y()},[]),(0,m.useEffect)(()=>{let v=new AbortController,y=!1;return u(null),R(null),S(void 0),(async()=>{try{let b=await r(n,o,v.signal);if(y||v.signal.aborted)return;u(b)}catch(b){if(y||v.signal.aborted)return;R(z(b))}})(),()=>{y=!0,v.abort()}},[r,n,o,U]),g!==null)return(0,w.jsx)("div",{className:"fx-family","data-testid":"fs-preview-family","data-family":t,"data-state":"failed",children:(0,w.jsx)(B,{failure:g,t:s,onRetry:()=>O(v=>v+1),actions:ie(g,s,f,S),notice:K})});if(a===null)return(0,w.jsx)("div",{className:"fx-family","data-testid":"fs-preview-family","data-family":t,"data-state":"loading",children:(0,w.jsx)(I,{t:s})});let k=h?.active===!0?h:void 0,C=k?.surface;return(0,w.jsx)("div",{className:"fx-family","data-testid":"fs-preview-family","data-family":t,"data-state":"ready",children:k!==void 0&&C!==void 0?(0,w.jsx)(C,{bytes:a,path:o,t:s,onExit:k.onExit,onFinish:k.onFinish,onRefuse:k.onRefuse}):(0,w.jsx)(e,{path:o,title:o,scope:{sessionId:n},customData:{bytes:a},t:G,readFile:r,visible:l})})}return i}var oe="image",ne=V("image",E);

    return module.exports.default ?? module.exports;
  }
});
