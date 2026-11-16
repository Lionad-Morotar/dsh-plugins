window.__ModuleLoader__.load({
  id: "dsh-chat-search",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var N=Object.defineProperty;var be=Object.getOwnPropertyDescriptor;var xe=Object.getOwnPropertyNames;var Te=Object.prototype.hasOwnProperty;var Ee=(e,n)=>{for(var t in n)N(e,t,{get:n[t],enumerable:!0})},ve=(e,n,t,i)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of xe(n))!Te.call(e,o)&&o!==t&&N(e,o,{get:()=>n[o],enumerable:!(i=be(n,o))||i.enumerable});return e};var Se=e=>ve(N({},"__esModule",{value:!0}),e);var nt={};Ee(nt,{COMMAND_ID:()=>re,TRIGGER_ID:()=>oe,TRIGGER_ORDER:()=>ae,TRIGGER_SLOT:()=>j,apply:()=>ce,clearPaintLayers:()=>se,clientPlugin:()=>ue,commandSpec:()=>le,default:()=>tt,name:()=>Xe,registerCommand:()=>ie});module.exports=Se(nt);var L="chat-search-all",S="chat-search-active";var Re="data-chat-search-overlay";var V={all:"--dsh-chat-search-all",active:"--dsh-chat-search-active"},He=["hidden","data-turn-process-hidden","data-text-interaction-exclude","data-chat-search-panel"],we=new Set(["SCRIPT","STYLE","NOSCRIPT"]),Le=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DD","DETAILS","DIALOG","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HGROUP","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","SUMMARY","TABLE","TBODY","TD","TFOOT","TH","THEAD","TR","UL"]),Ae=["data-chat-anchor-key","data-chat-node-key","data-chat-turn"];function B(){let e=globalThis,n=e.CSS?.highlights,t=e.Highlight;return n===void 0||typeof t!="function"?null:{registry:n,ctor:t}}function Y(e,n){for(let t=e.parentElement;t!==null;t=t.parentElement){if(we.has(t.tagName))return!0;for(let i of He)if(t.hasAttribute(i))return!0;if(t===n)break}return!1}function Ie(e,n){for(let t=e.parentElement;t!==null;t=t.parentElement){if(Le.has(t.tagName))return t;for(let i of Ae)if(t.hasAttribute(i))return t;if(t===n)break}return n}function Ce(e,n){let t=n.createTreeWalker(e,5),i=[],o=[],u=0,c=null,m=!1;for(let p=t.nextNode();p!==null;p=t.nextNode()){if(p.nodeType===1){let d=p;d.tagName==="BR"&&!Y(d,e)&&(m=!0);continue}if(p.nodeType!==3)continue;let y=p;if(Y(y,e))continue;let l=y.nodeValue??"";if(l==="")continue;let r=Ie(y,e);o.length>0&&(m||r!==c)&&(i.push(`
`),u+=1),m=!1,o.push({node:y,start:u,end:u+l.length}),i.push(l),u+=l.length,c=r}return{text:i.join(""),segments:o}}function Oe(e){return e.flags.includes("g")?e:new RegExp(e.source,`${e.flags}g`)}function ke(e,n){let t=e.codePointAt(n);return n+(t!==void 0&&t>65535?2:1)}function Pe(e,n){let t=[];n.lastIndex=0;let i=-1;for(;;){let o=n.exec(e);if(o===null||o.index===i||(i=o.index,t.push([o.index,o.index+o[0].length]),o[0].length===0&&(n.lastIndex=ke(e,n.lastIndex)),n.lastIndex>e.length))break}return t}function De(e,n){for(let t of e)if(t.end>n)return t}function Me(e,n){for(let t=e.length-1;t>=0;t-=1){let i=e[t];if(i!==void 0&&i.start<=n)return i}}function W(e,n){return e<0?0:e>n?n:e}function _e(e,n,t,i){let o=De(n,t),u=Me(n,i);if(o===void 0||u===void 0)return;let c=e.createRange();return c.setStart(o.node,W(t-o.start,o.end-o.start)),c.setEnd(u.node,W(i-u.start,u.end-u.start)),c}function $e(e){let n=e.getClientRects;if(typeof n!="function")return;let t=n.call(e);return t.length>0?t[0]:void 0}function K(e){let n=e?.ownerDocument??globalThis.document;if(n===void 0)throw new Error("dsh-chat-search: no document to highlight in");let t=n,i=e??t.body,o=[],u=-1,c=null;function m(){if(c!==null)return c;let r=t.createElement("div");return r.setAttribute(Re,""),r.style.position="fixed",r.style.pointerEvents="none",r.style.zIndex="0",t.body.append(r),c=r,r}function p(){let r=u>=0?o[u]:void 0;if(r===void 0){c?.remove(),c=null;return}let d=m(),g=$e(r);g!==void 0&&(d.style.left=`${g.left}px`,d.style.top=`${g.top}px`,d.style.width=`${g.width}px`,d.style.height=`${g.height}px`)}function y(){let r=B();if(r===null){p();return}let d=u>=0?o[u]:void 0;if(d===void 0){r.registry.delete(S);return}r.registry.set(S,new r.ctor(d))}function l(){let r=B();r!==null&&r.registry.set(L,new r.ctor(...o))}return{apply(r,d){let g=Ce(i,t),A=Pe(g.text,Oe(r)),R=[];for(let[E,H]of A){let b=_e(t,g.segments,E,H);b!==void 0&&R.push(b)}return o=R,u=d>=0&&d<o.length?d:-1,l(),y(),{total:o.length,ranges:o}},setActive(r){u=r>=0&&r<o.length?r:-1,y()},clear(){let r=B();r!==null&&(r.registry.delete(L),r.registry.delete(S)),c?.remove(),c=null,o=[],u=-1}}}var Ge="data-chat-turn",Fe='[data-slot="conversation.chat.flow"]',Ne="[data-conversation-scroll]";function Be(e,n){return e.bottom>n.top&&e.top<n.bottom?e.top-n.top<n.height/2:!1}function Ve(e){let n=e.scrollIntoView;return typeof n=="function"?n:null}function Ue(e){let n=e.ownerDocument.defaultView;if(n===null)return;let t=e.getBoundingClientRect(),i=t.top+t.height/2,o=e.parentElement,u=0;for(;o!==null&&u<8;){let c=n.getComputedStyle(o);if([c.overflowY,c.overflow].some(p=>p==="auto"||p==="scroll")){let p=o.getBoundingClientRect(),y=p.top+p.height/2;o.scrollTop+=i-y}o=o.parentElement,u+=1}}function je(e){Ve(e)?.call(e,{block:"center",inline:"nearest"}),Ue(e)}function U(e,n){return e.querySelector(`[${Ge}="${n}"]`)}function X(e={}){let n=e.maxRetries??2,t=e.nextFrame??(l=>{requestAnimationFrame(l)});function i(){return globalThis.document}function o(){if(e.root!==void 0)return e.root();let l=i();return l===void 0?null:l.querySelector(Fe)?.parentElement??null}function u(){return e.scrollport!==void 0?e.scrollport():i()?.querySelector(Ne)??null}function c(){let l=u();if(l!==null)return l.getBoundingClientRect();let r=i()?.defaultView?.innerHeight??0;return{top:0,bottom:r,height:r}}function m(){return new Promise(l=>{t(()=>l())})}async function p(l){let r=0;for(;;){if(je(l),await m(),Be(l.getBoundingClientRect(),c()))return{landed:!0,attempts:r};if(r>=n)return{landed:!1,attempts:r};r+=1}}async function y(l,r){for(let d=0;d<10;d+=1){let g=U(l,r);if(g!==null)return g;await m()}return U(l,r)}return{async jump(l){let r=o();if(r===null)return{status:"unreachable",attempts:0};if(l.turn===null)return{status:"unreachable",attempts:0};let d=U(r,l.turn);if(d===null){if(e.loadThrough===void 0)return{status:"unreachable",attempts:0};try{await e.loadThrough(l.seq)}catch{return{status:"unreachable",attempts:0}}if(d=await y(r,l.turn),d===null)return{status:"unreachable",attempts:0}}let g=await p(d);return{status:g.landed?"landed":"failed",attempts:g.attempts}}}}var qe="/chat-search/api/search",Je=150;function Ye(e){return e.querySelector("[data-conversation-session]")?.getAttribute("data-conversation-session")??null}function We(e){return e.querySelector('[data-slot="conversation.chat.flow"]')?.parentElement??null}function z(e={}){let n=globalThis.document;if(n===void 0)throw new Error("dsh-chat-search: no document to mount the panel in");let t=n,i=e.schedule??((a,s)=>setTimeout(a,s)),o=e.cancel??(a=>clearTimeout(a)),u=e.fetch??((a,s)=>fetch(a,s)),c=null,m=null,p=null,y=null,l=null,r=null,d=null,g="literal",A=!1,R=!1,E=null,H=null,b=[],v=0,w=0,I=0,O=null;function de(){return e.transcript?.()??We(t)}function fe(){let s=globalThis.CSS?.highlights;s!==void 0&&(s.delete(L),s.delete(S))}function k(){return r===null&&(r=K(de()??void 0)),r}function he(){return d===null&&(d=X(e.jumper??{})),d}function q(){let a=m?.value??"";if(a.trim()==="")return{error:""};let s=g==="literal"?a.replace(/[.*+?^${}()|[\]\\]/gu,"\\$&"):a,f=R&&g==="literal"?`\\b${s}\\b`:s,h=A?"gu":"giu";try{return{pattern:new RegExp(f,h)}}catch(x){return{error:x instanceof Error?x.message:"invalid pattern"}}}function C(){let a=O;if(p!==null){let f=w===0?0:v+1;p.textContent=`${f}/${w}`}if(y===null)return;let s=[];if(a!==null){if(a.stopReason==="char-budget"||a.stopReason==="time-budget"){let h=(a.scannedChars/1048576).toFixed(1),x=(a.totalChars/(1024*1024)).toFixed(1);s.push(`scanned ${h}/${x} MiB`)}I<w&&s.push(`${w-I} outside the loaded window`)}y.textContent=s.join(" \xB7 ")}function _(a){l!==null&&(l.textContent=a)}async function pe(){let a=q();if("error"in a){_(a.error),k().clear(),b=[],w=0,I=0,O=null,C();return}l!==null&&(l.textContent="");let s=k().apply(a.pattern,0);v=0,I=s.total,w=s.total,O=null,C();let f=e.sessionId?.()??Ye(t);if(f===null){b=[],C();return}H?.abort();let h=new AbortController;H=h;try{let x=await u(qe,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionId:f,pattern:m?.value??"",mode:g,caseSensitive:A,wholeWord:R}),signal:h.signal});if(h.signal.aborted)return;let P=await x.json();if(h.signal.aborted)return;b=P.hits??[],v=0,w=P.total,O=P,C(),b.length>0&&k().setActive(0)}catch(x){if(h.signal.aborted)return;_(x instanceof Error?x.message:"search failed")}finally{H===h&&(H=null)}}function M(){E!==null&&o(E),E=i(()=>{E=null,pe()},Je)}async function $(a){if(b.length===0)return;let s=q();if("error"in s)return;v=(v+a+b.length)%b.length;let f=b[v];if(f===void 0)return;k().setActive(v),C();let h=await he().jump({seq:f.seq,turn:f.turn});I=k().apply(s.pattern,v).total,C(),h.status!=="landed"&&_(h.status==="unreachable"?"hit is outside loaded history":"could not scroll to hit")}function me(){let a=t.createElement("div");c=a,a.setAttribute("data-chat-search-panel",""),a.setAttribute("data-page-keys","own");let s=t.createElement("div");s.setAttribute("data-chat-search-row",""),m=t.createElement("input"),m.type="search",m.setAttribute("data-chat-search-input",""),m.setAttribute("data-page-keys","own"),m.setAttribute("placeholder","Search this conversation"),m.addEventListener("input",M),m.addEventListener("keydown",D=>{D.key==="Enter"&&(D.preventDefault(),$(D.shiftKey?-1:1)),D.key==="Escape"&&(D.preventDefault(),F())}),p=t.createElement("span"),p.setAttribute("data-chat-search-count",""),p.textContent="0/0",s.append(m,p);let f=t.createElement("div");f.setAttribute("data-chat-search-row",""),f.append(G("Regex",()=>g==="regex",()=>{g=g==="regex"?"literal":"regex",M()}),G("Aa",()=>A,()=>{A=!A,M()}),G("Whole word",()=>R,()=>{R=!R,M()}));let h=t.createElement("div");h.setAttribute("data-chat-search-row","");let x=J("Previous",()=>{$(-1)}),P=J("Next",()=>{$(1)});return h.append(x,P),l=t.createElement("div"),l.setAttribute("data-chat-search-error",""),y=t.createElement("div"),y.setAttribute("data-chat-search-note",""),a.append(s,f,h,l,y),a}function G(a,s,f){let h=t.createElement("button");return h.type="button",h.setAttribute("data-chat-search-toggle",""),h.textContent=a,h.setAttribute("aria-pressed",String(s())),h.addEventListener("click",()=>{f(),h.setAttribute("aria-pressed",String(s()))}),h}function J(a,s){let f=t.createElement("button");return f.type="button",f.setAttribute("data-chat-search-nav",""),f.textContent=a,f.addEventListener("click",s),f}function ge(){if(c===null)return;let a=t.querySelector("[data-conversation-header-corner]")??t.querySelector("[data-conversation-header]"),s=16;if(a===null){c.style.top=`${s}px`,c.style.right=`${s}px`;return}let f=a.getBoundingClientRect();c.style.top=`${Math.round(f.bottom+s/2)}px`,c.style.right=`${Math.max(s,Math.round(t.defaultView?.innerWidth??0)-f.right)}px`}function ye(){if(c!==null){m?.focus();return}let a=me();(e.host?.()??t.body).append(a),ge(),m?.focus()}function F(){E!==null&&(o(E),E=null),H?.abort(),H=null,r?.clear(),fe(),c?.remove(),c=null,m=null,p=null,y=null,l=null,b=[],v=0,w=0,I=0,O=null}return{open:ye,close:F,isOpen:()=>c!==null,dispose(){F(),r=null,d=null}}}var Q="dsh-chat-search",Z="data-plugin-css",T="data-chat-search-panel",Ke=`
[${T}] {
  position: fixed;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 360px;
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  border-radius: 12px;
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
  background: var(--dsw-alias-bg-layer-2, #ffffff);
  background: rgb(from var(--dsw-alias-bg-layer-2, #ffffff) r g b / 1);
  font: var(--dsw-font-xs-13, 13px/20px system-ui, sans-serif);
  color: var(--dsw-alias-label-primary, #1b1b1f);
}

[${T}] [data-chat-search-row] {
  display: flex;
  align-items: center;
  gap: 8px;
}

[${T}] [data-chat-search-input] {
  flex: 1 1 auto;
  min-width: 0;
  padding: 4px 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, transparent);
  color: inherit;
  font: inherit;
}

[${T}] [data-chat-search-input]:focus {
  outline: 2px solid var(--dsw-alias-state-business-primary, #3b82f6);
  outline-offset: -1px;
}

[${T}] [data-chat-search-toggle] {
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  cursor: pointer;
}

[${T}] [data-chat-search-toggle][aria-pressed="true"] {
  border-color: var(--dsw-alias-state-business-primary, #3b82f6);
  color: var(--dsw-alias-state-business-primary, #3b82f6);
}

[${T}] [data-chat-search-count] {
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${T}] [data-chat-search-note] {
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
}

[${T}] [data-chat-search-error] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

[${T}] [data-chat-search-nav] {
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

[${T}] [data-chat-search-nav]:disabled {
  opacity: 0.5;
  cursor: default;
}

::highlight(${L}) {
  background-color: var(${V.all}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 32%, transparent));
}

::highlight(${S}) {
  background-color: var(${V.active}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 72%, transparent));
}
`;function ee(e){let n=`style[${Z}="${Q}"]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.setAttribute(Z,Q),t.textContent=Ke,e.head.append(t),()=>t.remove()}var ne=require("react/jsx-runtime");function te({open:e}){return(0,ne.jsx)("button",{type:"button","data-chat-search-trigger":"","aria-label":"Search this conversation",title:"Search this conversation",onClick:e,style:{display:"inline-flex",alignItems:"center",justifyContent:"center",width:28,height:28,padding:0,border:"none",borderRadius:6,background:"transparent",color:"var(--dsw-alias-label-secondary, currentColor)",font:"inherit",lineHeight:1,cursor:"pointer"},children:"\u2315"})}var Xe="dsh-chat-search",re="chat-search.open",j="conversation.session.header.utilities",oe="chat-search",ae=80,ze=["desktop:macos","desktop:windows","desktop:linux","web:macos","web:windows","web:linux"],Qe=Object.freeze(Object.fromEntries(ze.map(e=>[e,{code:"KeyF",modifiers:["primary"]}]))),Ze=Object.freeze(["search conversation","find in chat","regex search"]);function le(e,n){return{id:re,label:n,aliases:Ze,defaults:Qe,regions:["page"],modals:[],resolve:t=>t.modal!==null?{status:"pass"}:{status:"handled",run:e}}}function ie(e,n,t){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(le(n,t))}catch{return()=>{}}}var et="data-chat-search-overlay";function se(e){let t=globalThis.CSS?.highlights;t!==void 0&&(t.delete(L),t.delete(S));for(let i of e.querySelectorAll(`[${et}]`))i.remove()}function ce(e){let n=globalThis.document;if(n===void 0)return;let t=z(),i=()=>t.open(),o=()=>"Search this conversation";e.effect?.(()=>ee(n),"dsh-chat-search: stylesheet"),e.effect?.(()=>ie(e.shortcuts,i,o),"dsh-chat-search: shortcut"),e.effect?.(()=>()=>t.dispose(),"dsh-chat-search: panel"),e.effect?.(()=>()=>se(n),"dsh-chat-search: paint layers");let u=e.slots;u!==void 0&&u.inject(j,()=>u.register({name:j,id:oe,order:ae,inject:()=>({open:i})},te))}var ue={name:"dsh-chat-search",inject:["shortcuts","slots"],apply(e){return ce(e),()=>{}}},tt=ue;

    return module.exports.default ?? module.exports;
  }
});
