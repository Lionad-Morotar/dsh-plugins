window.__ModuleLoader__.load({
  id: "dsh-chat-search",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var N=Object.defineProperty;var ge=Object.getOwnPropertyDescriptor;var be=Object.getOwnPropertyNames;var ye=Object.prototype.hasOwnProperty;var xe=(e,n)=>{for(var t in n)N(e,t,{get:n[t],enumerable:!0})},Ee=(e,n,t,s)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of be(n))!ye.call(e,o)&&o!==t&&N(e,o,{get:()=>n[o],enumerable:!(s=ge(n,o))||s.enumerable});return e};var ve=e=>Ee(N({},"__esModule",{value:!0}),e);var Ze={};xe(Ze,{COMMAND_ID:()=>te,TRIGGER_ID:()=>ne,TRIGGER_ORDER:()=>re,TRIGGER_SLOT:()=>j,apply:()=>ie,clientPlugin:()=>se,commandSpec:()=>oe,default:()=>Qe,name:()=>We,registerCommand:()=>ae,triggerButton:()=>le});module.exports=ve(Ze);var O="chat-search-all",L="chat-search-active";var Te="data-chat-search-overlay";var V={all:"--dsh-chat-search-all",active:"--dsh-chat-search-active"},Se=["hidden","data-turn-process-hidden","data-text-interaction-exclude","data-chat-search-panel"],Re=new Set(["SCRIPT","STYLE","NOSCRIPT"]),He=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DD","DETAILS","DIALOG","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HGROUP","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","SUMMARY","TABLE","TBODY","TD","TFOOT","TH","THEAD","TR","UL"]),we=["data-chat-anchor-key","data-chat-node-key","data-chat-turn"];function B(){let e=globalThis,n=e.CSS?.highlights,t=e.Highlight;return n===void 0||typeof t!="function"?null:{registry:n,ctor:t}}function Y(e,n){for(let t=e.parentElement;t!==null;t=t.parentElement){if(Re.has(t.tagName))return!0;for(let s of Se)if(t.hasAttribute(s))return!0;if(t===n)break}return!1}function Le(e,n){for(let t=e.parentElement;t!==null;t=t.parentElement){if(He.has(t.tagName))return t;for(let s of we)if(t.hasAttribute(s))return t;if(t===n)break}return n}function Ae(e,n){let t=n.createTreeWalker(e,5),s=[],o=[],u=0,c=null,p=!1;for(let m=t.nextNode();m!==null;m=t.nextNode()){if(m.nodeType===1){let d=m;d.tagName==="BR"&&!Y(d,e)&&(p=!0);continue}if(m.nodeType!==3)continue;let b=m;if(Y(b,e))continue;let l=b.nodeValue??"";if(l==="")continue;let r=Le(b,e);o.length>0&&(p||r!==c)&&(s.push(`
`),u+=1),p=!1,o.push({node:b,start:u,end:u+l.length}),s.push(l),u+=l.length,c=r}return{text:s.join(""),segments:o}}function Ie(e){return e.flags.includes("g")?e:new RegExp(e.source,`${e.flags}g`)}function Oe(e,n){let t=e.codePointAt(n);return n+(t!==void 0&&t>65535?2:1)}function Ce(e,n){let t=[];n.lastIndex=0;let s=-1;for(;;){let o=n.exec(e);if(o===null||o.index===s||(s=o.index,t.push([o.index,o.index+o[0].length]),o[0].length===0&&(n.lastIndex=Oe(e,n.lastIndex)),n.lastIndex>e.length))break}return t}function ke(e,n){for(let t of e)if(t.end>n)return t}function De(e,n){for(let t=e.length-1;t>=0;t-=1){let s=e[t];if(s!==void 0&&s.start<=n)return s}}function W(e,n){return e<0?0:e>n?n:e}function Pe(e,n,t,s){let o=ke(n,t),u=De(n,s);if(o===void 0||u===void 0)return;let c=e.createRange();return c.setStart(o.node,W(t-o.start,o.end-o.start)),c.setEnd(u.node,W(s-u.start,u.end-u.start)),c}function Me(e){let n=e.getClientRects;if(typeof n!="function")return;let t=n.call(e);return t.length>0?t[0]:void 0}function K(e){let n=e?.ownerDocument??globalThis.document;if(n===void 0)throw new Error("dsh-chat-search: no document to highlight in");let t=n,s=e??t.body,o=[],u=-1,c=null;function p(){if(c!==null)return c;let r=t.createElement("div");return r.setAttribute(Te,""),r.style.position="fixed",r.style.pointerEvents="none",r.style.zIndex="0",t.body.append(r),c=r,r}function m(){let r=u>=0?o[u]:void 0;if(r===void 0){c?.remove(),c=null;return}let d=p(),g=Me(r);g!==void 0&&(d.style.left=`${g.left}px`,d.style.top=`${g.top}px`,d.style.width=`${g.width}px`,d.style.height=`${g.height}px`)}function b(){let r=B();if(r===null){m();return}let d=u>=0?o[u]:void 0;if(d===void 0){r.registry.delete(L);return}r.registry.set(L,new r.ctor(d))}function l(){let r=B();r!==null&&r.registry.set(O,new r.ctor(...o))}return{apply(r,d){let g=Ae(s,t),w=Ce(g.text,Ie(r)),S=[];for(let[v,R]of w){let y=Pe(t,g.segments,v,R);y!==void 0&&S.push(y)}return o=S,u=d>=0&&d<o.length?d:-1,l(),b(),{total:o.length,ranges:o}},setActive(r){u=r>=0&&r<o.length?r:-1,b()},clear(){let r=B();r!==null&&(r.registry.delete(O),r.registry.delete(L)),c?.remove(),c=null,o=[],u=-1}}}var _e="data-chat-turn",$e='[data-slot="conversation.chat.flow"]',Ge="[data-conversation-scroll]";function Fe(e,n){return e.bottom>n.top&&e.top<n.bottom?e.top-n.top<n.height/2:!1}function Ne(e){let n=e.scrollIntoView;return typeof n=="function"?n:null}function Be(e){let n=e.ownerDocument.defaultView;if(n===null)return;let t=e.getBoundingClientRect(),s=t.top+t.height/2,o=e.parentElement,u=0;for(;o!==null&&u<8;){let c=n.getComputedStyle(o);if([c.overflowY,c.overflow].some(m=>m==="auto"||m==="scroll")){let m=o.getBoundingClientRect(),b=m.top+m.height/2;o.scrollTop+=s-b}o=o.parentElement,u+=1}}function Ve(e){Ne(e)?.call(e,{block:"center",inline:"nearest"}),Be(e)}function U(e,n){return e.querySelector(`[${_e}="${n}"]`)}function X(e={}){let n=e.maxRetries??2,t=e.nextFrame??(l=>{requestAnimationFrame(l)});function s(){return globalThis.document}function o(){if(e.root!==void 0)return e.root();let l=s();return l===void 0?null:l.querySelector($e)?.parentElement??null}function u(){return e.scrollport!==void 0?e.scrollport():s()?.querySelector(Ge)??null}function c(){let l=u();if(l!==null)return l.getBoundingClientRect();let r=s()?.defaultView?.innerHeight??0;return{top:0,bottom:r,height:r}}function p(){return new Promise(l=>{t(()=>l())})}async function m(l){let r=0;for(;;){if(Ve(l),await p(),Fe(l.getBoundingClientRect(),c()))return{landed:!0,attempts:r};if(r>=n)return{landed:!1,attempts:r};r+=1}}async function b(l,r){for(let d=0;d<10;d+=1){let g=U(l,r);if(g!==null)return g;await p()}return U(l,r)}return{async jump(l){let r=o();if(r===null)return{status:"unreachable",attempts:0};if(l.turn===null)return{status:"unreachable",attempts:0};let d=U(r,l.turn);if(d===null){if(e.loadThrough===void 0)return{status:"unreachable",attempts:0};try{await e.loadThrough(l.seq)}catch{return{status:"unreachable",attempts:0}}if(d=await b(r,l.turn),d===null)return{status:"unreachable",attempts:0}}let g=await m(d);return{status:g.landed?"landed":"failed",attempts:g.attempts}}}}var Ue="/chat-search/api/search",je=150;function qe(e){return e.querySelector("[data-conversation-session]")?.getAttribute("data-conversation-session")??null}function Je(e){return e.querySelector('[data-slot="conversation.chat.flow"]')?.parentElement??null}function z(e={}){let n=globalThis.document;if(n===void 0)throw new Error("dsh-chat-search: no document to mount the panel in");let t=n,s=e.schedule??((a,i)=>setTimeout(a,i)),o=e.cancel??(a=>clearTimeout(a)),u=e.fetch??((a,i)=>fetch(a,i)),c=null,p=null,m=null,b=null,l=null,r=null,d=null,g="literal",w=!1,S=!1,v=null,R=null,y=[],T=0,H=0,A=0,C=null;function ce(){return e.transcript?.()??Je(t)}function ue(){let i=globalThis.CSS?.highlights;i!==void 0&&(i.delete(O),i.delete(L))}function k(){return r===null&&(r=K(ce()??void 0)),r}function de(){return d===null&&(d=X(e.jumper??{})),d}function q(){let a=p?.value??"";if(a.trim()==="")return{error:""};let i=g==="literal"?a.replace(/[.*+?^${}()|[\]\\]/gu,"\\$&"):a,f=S&&g==="literal"?`\\b${i}\\b`:i,h=w?"gu":"giu";try{return{pattern:new RegExp(f,h)}}catch(x){return{error:x instanceof Error?x.message:"invalid pattern"}}}function I(){let a=C;if(m!==null){let f=H===0?0:T+1;m.textContent=`${f}/${H}`}if(b===null)return;let i=[];if(a!==null){if(a.stopReason==="char-budget"||a.stopReason==="time-budget"){let h=(a.scannedChars/1048576).toFixed(1),x=(a.totalChars/(1024*1024)).toFixed(1);i.push(`scanned ${h}/${x} MiB`)}A<H&&i.push(`${H-A} outside the loaded window`)}b.textContent=i.join(" \xB7 ")}function _(a){l!==null&&(l.textContent=a)}async function fe(){let a=q();if("error"in a){_(a.error),k().clear(),y=[],H=0,A=0,C=null,I();return}l!==null&&(l.textContent="");let i=k().apply(a.pattern,0);T=0,A=i.total,H=i.total,C=null,I();let f=e.sessionId?.()??qe(t);if(f===null){y=[],I();return}R?.abort();let h=new AbortController;R=h;try{let x=await u(Ue,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionId:f,pattern:p?.value??"",mode:g,caseSensitive:w,wholeWord:S}),signal:h.signal});if(h.signal.aborted)return;let D=await x.json();if(h.signal.aborted)return;y=D.hits??[],T=0,H=D.total,C=D,I(),y.length>0&&k().setActive(0)}catch(x){if(h.signal.aborted)return;_(x instanceof Error?x.message:"search failed")}finally{R===h&&(R=null)}}function M(){v!==null&&o(v),v=s(()=>{v=null,fe()},je)}async function $(a){if(y.length===0)return;let i=q();if("error"in i)return;T=(T+a+y.length)%y.length;let f=y[T];if(f===void 0)return;k().setActive(T),I();let h=await de().jump({seq:f.seq,turn:f.turn});A=k().apply(i.pattern,T).total,I(),h.status!=="landed"&&_(h.status==="unreachable"?"hit is outside loaded history":"could not scroll to hit")}function he(){let a=t.createElement("div");c=a,a.setAttribute("data-chat-search-panel",""),a.setAttribute("data-page-keys","own");let i=t.createElement("div");i.setAttribute("data-chat-search-row",""),p=t.createElement("input"),p.type="search",p.setAttribute("data-chat-search-input",""),p.setAttribute("data-page-keys","own"),p.setAttribute("placeholder","Search this conversation"),p.addEventListener("input",M),p.addEventListener("keydown",P=>{P.key==="Enter"&&(P.preventDefault(),$(P.shiftKey?-1:1)),P.key==="Escape"&&(P.preventDefault(),F())}),m=t.createElement("span"),m.setAttribute("data-chat-search-count",""),m.textContent="0/0",i.append(p,m);let f=t.createElement("div");f.setAttribute("data-chat-search-row",""),f.append(G("Regex",()=>g==="regex",()=>{g=g==="regex"?"literal":"regex",M()}),G("Aa",()=>w,()=>{w=!w,M()}),G("Whole word",()=>S,()=>{S=!S,M()}));let h=t.createElement("div");h.setAttribute("data-chat-search-row","");let x=J("Previous",()=>{$(-1)}),D=J("Next",()=>{$(1)});return h.append(x,D),l=t.createElement("div"),l.setAttribute("data-chat-search-error",""),b=t.createElement("div"),b.setAttribute("data-chat-search-note",""),a.append(i,f,h,l,b),a}function G(a,i,f){let h=t.createElement("button");return h.type="button",h.setAttribute("data-chat-search-toggle",""),h.textContent=a,h.setAttribute("aria-pressed",String(i())),h.addEventListener("click",()=>{f(),h.setAttribute("aria-pressed",String(i()))}),h}function J(a,i){let f=t.createElement("button");return f.type="button",f.setAttribute("data-chat-search-nav",""),f.textContent=a,f.addEventListener("click",i),f}function me(){if(c===null)return;let a=t.querySelector("[data-conversation-header-corner]")??t.querySelector("[data-conversation-header]"),i=16;if(a===null){c.style.top=`${i}px`,c.style.right=`${i}px`;return}let f=a.getBoundingClientRect();c.style.top=`${Math.round(f.bottom+i/2)}px`,c.style.right=`${Math.max(i,Math.round(t.defaultView?.innerWidth??0)-f.right)}px`}function pe(){if(c!==null){p?.focus();return}let a=he();(e.host?.()??t.body).append(a),me(),p?.focus()}function F(){v!==null&&(o(v),v=null),R?.abort(),R=null,r?.clear(),ue(),c?.remove(),c=null,p=null,m=null,b=null,l=null,y=[],T=0,H=0,A=0,C=null}return{open:pe,close:F,isOpen:()=>c!==null,dispose(){F(),r=null,d=null}}}var Q="dsh-chat-search",Z="data-plugin-css",E="data-chat-search-panel",Ye=`
[${E}] {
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

[${E}] [data-chat-search-row] {
  display: flex;
  align-items: center;
  gap: 8px;
}

[${E}] [data-chat-search-input] {
  flex: 1 1 auto;
  min-width: 0;
  padding: 4px 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, transparent);
  color: inherit;
  font: inherit;
}

[${E}] [data-chat-search-input]:focus {
  outline: 2px solid var(--dsw-alias-state-business-primary, #3b82f6);
  outline-offset: -1px;
}

[${E}] [data-chat-search-toggle] {
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  cursor: pointer;
}

[${E}] [data-chat-search-toggle][aria-pressed="true"] {
  border-color: var(--dsw-alias-state-business-primary, #3b82f6);
  color: var(--dsw-alias-state-business-primary, #3b82f6);
}

[${E}] [data-chat-search-count] {
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${E}] [data-chat-search-note] {
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
}

[${E}] [data-chat-search-error] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

[${E}] [data-chat-search-nav] {
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

[${E}] [data-chat-search-nav]:disabled {
  opacity: 0.5;
  cursor: default;
}

::highlight(${O}) {
  background-color: var(${V.all}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 32%, transparent));
}

::highlight(${L}) {
  background-color: var(${V.active}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 72%, transparent));
}
`;function ee(e){let n=`style[${Z}="${Q}"]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.setAttribute(Z,Q),t.textContent=Ye,e.head.append(t),()=>t.remove()}var We="dsh-chat-search",te="chat-search.open",j="conversation.session.header.utilities",ne="chat-search",re=80,Ke=["desktop:macos","desktop:windows","desktop:linux","web:macos","web:windows","web:linux"],Xe=Object.freeze(Object.fromEntries(Ke.map(e=>[e,{code:"KeyF",modifiers:["primary"]}]))),ze=Object.freeze(["search conversation","find in chat","regex search"]);function oe(e,n){return{id:te,label:n,aliases:ze,defaults:Xe,regions:["page"],modals:[],resolve:t=>t.modal!==null?{status:"pass"}:{status:"handled",run:e}}}function ae(e,n,t){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(oe(n,t))}catch{return()=>{}}}function le(e,n){let t=e.createElement("button");return t.type="button",t.setAttribute("data-chat-search-trigger",""),t.setAttribute("aria-label","Search this conversation"),t.title="Search this conversation",t.textContent="\u2315",t.addEventListener("click",n),t}function ie(e){let n=globalThis.document;if(n===void 0)return;let t=z(),s=()=>t.open(),o=()=>"Search this conversation";e.effect?.(()=>ee(n),"dsh-chat-search: stylesheet"),e.effect?.(()=>ae(e.shortcuts,s,o),"dsh-chat-search: shortcut"),e.effect?.(()=>()=>t.dispose(),"dsh-chat-search: panel");let u=e.slots;u!==void 0&&u.inject(j,()=>u.register({name:j,id:ne,order:re},()=>le(n,s)))}var se={name:"dsh-chat-search",inject:["shortcuts","slots"],apply(e){return ie(e),()=>{}}},Qe=se;

    return module.exports.default ?? module.exports;
  }
});
