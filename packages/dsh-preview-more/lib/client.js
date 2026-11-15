window.__ModuleLoader__.load({
  id: "dsh-preview-more",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
/*! dsh-preview-more | MIT
 * Bundles third-party code: three.js and utif (MIT),
 * dxf-viewer (MPL-2.0), Google Draco and pdf.js (Apache-2.0).
 * Full license texts: see THIRD-PARTY-NOTICES.md in this package.
 */
"use strict";var f=Object.defineProperty;var D=Object.getOwnPropertyDescriptor;var M=Object.getOwnPropertyNames;var A=Object.prototype.hasOwnProperty;var j=(e,t)=>{for(var r in t)f(e,r,{get:t[r],enumerable:!0})},V=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of M(t))!A.call(e,n)&&n!==r&&f(e,n,{get:()=>t[n],enumerable:!(i=D(t,n))||i.enumerable});return e};var L=e=>V(f({},"__esModule",{value:!0}),e);var $={};j($,{boot:()=>_,clientPlugin:()=>T,default:()=>W,loadChunk:()=>g});module.exports=L($);var p=[{family:"scene3d",extensions:["glb","gltf","obj","stl","3mf"],titleKey:"scene3d.title",claims:["workbench","sidebar"]},{family:"raster",extensions:["tif","tiff","avif"],titleKey:"raster.title",claims:["workbench","sidebar"]},{family:"cad",extensions:["dxf"],titleKey:"cad.title",claims:["workbench","sidebar"]},{family:"image",extensions:["png","jpg","jpeg","gif","webp","bmp","ico","svg"],titleKey:"image.title",claims:["workbench"]},{family:"pdf",extensions:["pdf"],titleKey:"pdf.title",claims:["workbench"]}];function h(){return p.flatMap(e=>[...e.extensions])}function b(e){return p.filter(t=>t.claims.includes(e)).map(t=>t.family)}function x(e){return p.find(t=>t.family===e)?.extensions??[]}function P(e){let t=e.slice(e.lastIndexOf("/")+1),r=t.lastIndexOf(".");if(r<=0)return null;let i=t.slice(r+1).toLowerCase();return p.find(n=>n.extensions.includes(i))?.family??null}var y="dsh-preview-more",z=`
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
`;function F(e){let t=`style[data-plugin-css="${y}"]`;if(e.querySelector(t)!==null)return k(e,!1);let r=e.createElement("style");r.dataset.pluginCss=y,r.textContent=z,e.head.append(r);let n=e.querySelectorAll(t)[0]??null,o=n!==r&&n!==null;return o&&r.remove(),k(e,!o)}var m=new WeakMap;function k(e,t){let r=m.get(e)??{count:0,tag:null};r.count+=1,t&&(r.tag=e.querySelector(`style[data-plugin-css="${y}"]`)),m.set(e,r);let i=!1;return()=>{i||(i=!0,r.count-=1,!(r.count>0)&&(m.delete(e),r.tag?.remove()))}}var I="dsh-preview-more";function C(e,t){if(typeof e.inject!="function")return;let{React:r,t:i,family:n}=t,o=I+":"+n,s=r.lazy(async()=>({default:(await t.loadChunk(n)).Viewer})),d=function(a){return r.createElement(r.Suspense,{fallback:null},r.createElement(s,{...a,t:i,readFile:t.readFile}))};e.inject(["betterSidebar"],c=>{let a=c.get("betterSidebar");if(!(a===void 0||typeof a.registerFileViewer!="function"))return a.registerFileViewer({id:o,title:()=>i(n+".title"),exts:x(n),priority:10,fetchStrategy:"custom",load:async(v,E,R)=>({bytes:await t.readFile(E.sessionId,v,R??new AbortController().signal),path:v}),component:d})})}var u="previewMore";function S(){return{zh:{"scene3d.title":"3D \u6A21\u578B","raster.title":"\u56FE\u7247","cad.title":"CAD \u56FE\u7EB8","image.title":"\u56FE\u7247","pdf.title":"PDF \u6587\u6863","pdf.page":"\u7B2C {current} / {total} \u9875","pdf.previous":"\u4E0A\u4E00\u9875","pdf.next":"\u4E0B\u4E00\u9875","pdf.error.password":"\u8FD9\u4E2A PDF \u9700\u8981\u5BC6\u7801\u624D\u80FD\u6253\u5F00","pdf.error.invalid":"\u8FD9\u4E2A PDF \u5DF2\u635F\u574F\u6216\u4E0D\u662F\u6709\u6548\u7684 PDF","pdf.error.missing":"\u627E\u4E0D\u5230\u8FD9\u4E2A PDF \u7684\u5185\u5BB9","pdf.error.unknown":"\u65E0\u6CD5\u6253\u5F00\u8FD9\u4E2A PDF","pdf.error.render":"\u8FD9\u4E00\u9875\u65E0\u6CD5\u7ED8\u5236","state.loading":"\u6B63\u5728\u8BFB\u53D6\u2026","state.decoding":"\u6B63\u5728\u89E3\u7801\u2026","state.failed":"\u65E0\u6CD5\u9884\u89C8\u8BE5\u6587\u4EF6","state.retry":"\u91CD\u8BD5","state.unsupported":"\u8BE5\u683C\u5F0F\u6682\u4E0D\u652F\u6301","raster.noPages":"\u8FD9\u4E2A\u6587\u4EF6\u91CC\u6CA1\u6709\u9875\u9762","raster.pageMissing":"\u8FD9\u4E00\u9875\u5728\u6587\u4EF6\u91CC\u627E\u4E0D\u5230","raster.emptyPage":"\u8FD9\u4E00\u9875\u6CA1\u6709\u50CF\u7D20","scene3d.reset":"\u91CD\u7F6E\u89C6\u89D2","scene3d.wireframe":"\u7EBF\u6846","scene3d.facts":"\u7F51\u683C\u6570 {meshes} \xB7 \u4E09\u89D2\u9762 {triangles}","scene3d.label":"3D \u6A21\u578B\uFF0C{facts}\u3002\u65B9\u5411\u952E\u65CB\u8F6C\uFF0C+ / - \u7F29\u653E","raster.page":"\u7B2C {current} / {total} \u9875","raster.previous":"\u4E0A\u4E00\u9875","raster.next":"\u4E0B\u4E00\u9875","cad.fit":"\u9002\u5E94\u7A97\u53E3","cad.layers":"\u56FE\u5C42 {count}"},en:{"scene3d.title":"3D model","raster.title":"Image","cad.title":"CAD drawing","image.title":"Image","pdf.title":"PDF document","pdf.page":"Page {current} of {total}","pdf.previous":"Previous page","pdf.next":"Next page","pdf.error.password":"This PDF is password protected","pdf.error.invalid":"This file is damaged or is not a valid PDF","pdf.error.missing":"The content of this PDF could not be found","pdf.error.unknown":"This PDF could not be opened","pdf.error.render":"This page could not be drawn","state.loading":"Reading\u2026","state.decoding":"Decoding\u2026","state.failed":"This file cannot be previewed","state.retry":"Retry","state.unsupported":"This format is not supported yet","raster.noPages":"This file has no pages","raster.pageMissing":"That page is not in this file","raster.emptyPage":"That page has no pixels","scene3d.reset":"Reset view","scene3d.wireframe":"Wireframe","scene3d.facts":"{meshes} meshes \xB7 {triangles} triangles","scene3d.label":"3D model, {facts}. Arrow keys rotate, + / - zoom","raster.page":"Page {current} of {total}","raster.previous":"Previous page","raster.next":"Next page","cad.fit":"Fit view","cad.layers":"{count} layers"}}}var l=null,w=new Map;function g(e){let t=w.get(e);if(t!==void 0)return t;if(l===null)return Promise.reject(new Error("dsh-preview-more: the loader require was not handed over"));let r=l.async("./client."+e+".js").then(i=>{let n=i;if(typeof n.Body!="function"||typeof n.Viewer!="function")throw new Error("dsh-preview-more: chunk "+e+" is missing Body or Viewer");return n});return r.catch(()=>w.delete(e)),w.set(e,r),r}function B(){if(l===null)throw new Error("dsh-preview-more: the loader require was not handed over");return l("react")}var O="dsh-preview-more/";function q(e){return async(t,r,i)=>{let n=await e.remote.workspaceFiles.readBytes(t,r,{},i);if(!n.ok)throw new Error("read failed: "+K(n.error),{cause:n.error});return n.value.data}}function K(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e!==null&&typeof e=="object"){let t=e.code;if(typeof t=="string")return t}return"unknown error"}function N(e,t,r){let i=e.lazy(async()=>({default:r(await t())}));return function(o){return e.createElement(e.Suspense,{fallback:null},e.createElement(i,o))}}var T={name:"dsh-preview-more",inject:["documentPreviews","slots","locale","remote","remote.workspaceFiles"],apply(e){let t=B(),r=e.locale.bind(u),i=q(e),n=o=>{e.effect(o,"dsh-preview-more: registration")};n(()=>e.locale.register(u,S())),n(()=>{let o=globalThis.document;return o===void 0?(()=>{}):F(o)});for(let o of b("sidebar")){let s=h().filter(a=>P("x."+a)===o);if(s.length===0)continue;let d=O+o;n(()=>e.documentPreviews.register({id:d,extensions:s,binaryExtensions:s,priority:"extension",title:()=>r(o+".title"),loading:"renderer",wrap:!1}));let c=N(t,()=>g(o),a=>a.Body);n(()=>e.slots.inject("sidebar.right.tab.document",()=>e.slots.register({name:"sidebar.right.tab.document",key:d,locale:u,inject:()=>({readFile:i})},c))),C(e,{React:t,t:r,readFile:i,family:o,loadChunk:g})}}};function _(e){l=e}var W=T;

module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
