window.__ModuleLoader__.load({
  id: "dsh-chat-search",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var te=Object.defineProperty;var Pe=Object.getOwnPropertyDescriptor;var _e=Object.getOwnPropertyNames;var $e=Object.prototype.hasOwnProperty;var Ne=(e,n)=>{for(var t in n)te(e,t,{get:n[t],enumerable:!0})},Ge=(e,n,t,s)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of _e(n))!$e.call(e,o)&&o!==t&&te(e,o,{get:()=>n[o],enumerable:!(s=Pe(n,o))||s.enumerable});return e};var Be=e=>Ge(te({},"__esModule",{value:!0}),e);var Tt={};Ne(Tt,{COMMAND_ID:()=>xe,NEXT_COMMAND_ID:()=>we,PREV_COMMAND_ID:()=>Ee,TRIGGER_ID:()=>Te,TRIGGER_ORDER:()=>Se,TRIGGER_SLOT:()=>oe,apply:()=>Le,clearPaintLayers:()=>Re,clientPlugin:()=>He,commandSpec:()=>Ae,default:()=>Et,name:()=>gt,registerCommand:()=>W});module.exports=Be(Tt);var _="chat-search-all",D="chat-search-active";var Fe="data-chat-search-overlay";var re={all:"--dsh-chat-search-all",active:"--dsh-chat-search-active"},Ve=["hidden","data-turn-process-hidden","data-text-interaction-exclude","data-chat-search-panel"],je=new Set(["SCRIPT","STYLE","NOSCRIPT"]),qe=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DD","DETAILS","DIALOG","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HGROUP","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","SUMMARY","TABLE","TBODY","TD","TFOOT","TH","THEAD","TR","UL"]),Ue=["data-chat-anchor-key","data-chat-node-key","data-chat-turn"];function ne(){let e=globalThis,n=e.CSS?.highlights,t=e.Highlight;return n===void 0||typeof t!="function"?null:{registry:n,ctor:t}}function ue(e,n){for(let t=e.parentElement;t!==null;t=t.parentElement){if(je.has(t.tagName))return!0;for(let s of Ve)if(t.hasAttribute(s))return!0;if(t===n)break}return!1}function Je(e,n){for(let t=e.parentElement;t!==null;t=t.parentElement){if(qe.has(t.tagName))return t;for(let s of Ue)if(t.hasAttribute(s))return t;if(t===n)break}return n}function ze(e,n){let t=n.createTreeWalker(e,5),s=[],o=[],u=[],f=0,p=null,m=!1,T=()=>{u.length!==0&&(s.push({text:o.join(""),segments:u}),o=[],u=[],f=0)};for(let E=t.nextNode();E!==null;E=t.nextNode()){if(E.nodeType===1){let L=E;L.tagName==="BR"&&!ue(L,e)&&(m=!0);continue}if(E.nodeType!==3)continue;let i=E;if(ue(i,e))continue;let y=i.nodeValue??"";if(y==="")continue;let x=Je(i,e);u.length>0&&(m||x!==p)&&T(),m=!1,u.push({node:i,start:f,end:f+y.length}),o.push(y),f+=y.length,p=x}return T(),s}function Ke(e){return e.flags.includes("g")?e:new RegExp(e.source,`${e.flags}g`)}function Ye(e,n){let t=e.codePointAt(n);return n+(t!==void 0&&t>65535?2:1)}function We(e,n){let t=[];n.lastIndex=0;let s=-1;for(;;){let o=n.exec(e);if(o===null||o.index===s||(s=o.index,t.push([o.index,o.index+o[0].length]),o[0].length===0&&(n.lastIndex=Ye(e,n.lastIndex)),n.lastIndex>e.length))break}return t}function Xe(e,n){for(let t of e)if(t.end>n)return t}function Qe(e,n){for(let t=e.length-1;t>=0;t-=1){let s=e[t];if(s!==void 0&&s.start<=n)return s}}function de(e,n){return e<0?0:e>n?n:e}function Ze(e,n,t,s){let o=Xe(n,t),u=Qe(n,s);if(o===void 0||u===void 0)return;let f=e.createRange();return f.setStart(o.node,de(t-o.start,o.end-o.start)),f.setEnd(u.node,de(s-u.start,u.end-u.start)),f}function et(e){let n=e.getClientRects;if(typeof n!="function")return;let t=n.call(e);return t.length>0?t[0]:void 0}function he(e){let n=e?.ownerDocument??globalThis.document;if(n===void 0)throw new Error("dsh-chat-search: no document to highlight in");let t=n,s=e??t.body,o=[],u=-1,f=null;function p(){if(f!==null)return f;let i=t.createElement("div");return i.setAttribute(Fe,""),i.style.position="fixed",i.style.pointerEvents="none",i.style.zIndex="0",t.body.append(i),f=i,i}function m(){let i=u>=0?o[u]:void 0;if(i===void 0){f?.remove(),f=null;return}let y=p(),x=et(i);x!==void 0&&(y.style.left=`${x.left}px`,y.style.top=`${x.top}px`,y.style.width=`${x.width}px`,y.style.height=`${x.height}px`)}function T(){let i=ne();if(i===null){m();return}let y=u>=0?o[u]:void 0;if(y===void 0){i.registry.delete(D);return}i.registry.set(D,new i.ctor(y))}function E(){let i=ne();i!==null&&i.registry.set(_,new i.ctor(...o))}return{apply(i,y){let x=Ke(i),L=[];for(let l of ze(s,t))for(let[g,S]of We(l.text,x)){let v=Ze(t,l.segments,g,S);v!==void 0&&L.push(v)}return o=L,u=y>=0&&y<o.length?y:-1,E(),T(),{total:o.length,ranges:o}},setActive(i){u=i>=0&&i<o.length?i:-1,T()},clear(){let i=ne();i!==null&&(i.registry.delete(_),i.registry.delete(D)),f?.remove(),f=null,o=[],u=-1}}}var fe="data-chat-search-landed";var tt="data-chat-turn",nt='[data-slot="conversation.chat.flow"]',rt="[data-conversation-scroll]";function at(e,n){return e.bottom>n.top&&e.top<n.bottom?e.top-n.top<n.height/2:!1}function ot(e){let n=e.scrollIntoView;return typeof n=="function"?n:null}function it(e){let n=e.ownerDocument.defaultView;if(n===null)return;let t=e.getBoundingClientRect(),s=t.top+t.height/2,o=e.parentElement,u=0;for(;o!==null&&u<8;){let f=n.getComputedStyle(o);if([f.overflowY,f.overflow].some(m=>m==="auto"||m==="scroll")){let m=o.getBoundingClientRect(),T=m.top+m.height/2;o.scrollTop+=s-T}o=o.parentElement,u+=1}}function st(e){ot(e)?.call(e,{block:"center",inline:"nearest"}),it(e)}function ae(e,n){return e.querySelector(`[${tt}="${n}"]`)}function pe(e={}){let n=e.maxRetries??2,t=e.nextFrame??(l=>{requestAnimationFrame(l)}),s=e.schedule??((l,g)=>setTimeout(l,g)),o=e.cancel??(l=>clearTimeout(l)),u=new Set;function f(l){l.setAttribute(fe,"");let g=s(()=>{u.delete(g),l.removeAttribute(fe)},1200);u.add(g)}function p(){for(let l of u)o(l);u.clear()}function m(){return globalThis.document}function T(){if(e.root!==void 0)return e.root();let l=m();return l===void 0?null:l.querySelector(nt)?.parentElement??null}function E(){return e.scrollport!==void 0?e.scrollport():m()?.querySelector(rt)??null}function i(){let l=E();if(l!==null)return l.getBoundingClientRect();let g=m()?.defaultView?.innerHeight??0;return{top:0,bottom:g,height:g}}function y(){return new Promise(l=>{t(()=>l())})}async function x(l){let g=0;for(;;){if(st(l),await y(),at(l.getBoundingClientRect(),i()))return{landed:!0,attempts:g};if(g>=n)return{landed:!1,attempts:g};g+=1}}async function L(l,g){for(let S=0;S<10;S+=1){let v=ae(l,g);if(v!==null)return v;await y()}return ae(l,g)}return{async jump(l){let g=T();if(g===null)return{status:"unreachable",attempts:0};if(l.turn===null)return{status:"unreachable",attempts:0};let S=ae(g,l.turn);if(S===null){if(e.loadThrough===void 0)return{status:"unreachable",attempts:0};try{await e.loadThrough(l.seq)}catch{return{status:"unreachable",attempts:0}}if(S=await L(g,l.turn),S===null)return{status:"unreachable",attempts:0}}let v=await x(S);return v.landed&&f(S),{status:v.landed?"landed":"failed",attempts:v.attempts}},dispose(){p()}}}var lt="/chat-search/api/search",ct=150;function ut(e){return e.querySelector("[data-conversation-session]")?.getAttribute("data-conversation-session")??null}function dt(e){return e.querySelector('[data-slot="conversation.chat.flow"]')?.parentElement??null}async function ht(e){let n;try{n=await e.text()}catch{return{kind:"unavailable"}}let t;try{t=n.trim()===""?void 0:JSON.parse(n)}catch{return{kind:"unavailable"}}let s=typeof t=="object"&&t!==null?t:null;if(!e.ok){let o=s?.error;if(typeof o=="string"){let u=s?.message;return{kind:"rejected",message:typeof u=="string"?u:o}}return{kind:"unavailable"}}return s===null||typeof s.total!="number"?{kind:"unavailable"}:{kind:"answer",answer:s}}function ft(e){return`Invalid pattern: ${e.includes(": ")?e.slice(e.lastIndexOf(": ")+2):e}`}function ge(e={}){let n=globalThis.document;if(n===void 0)throw new Error("dsh-chat-search: no document to mount the panel in");let t=n,s=e.schedule??((r,a)=>setTimeout(r,a)),o=e.cancel??(r=>clearTimeout(r)),u=e.fetch??((r,a)=>fetch(r,a)),f=null,p=null,m=null,T=null,E=null,i=null,y=null,x="literal",L=!1,l=!1,g=null,S=null,v=[],H=0,O=0,k=0,M=null,I=!0,F="",$=!1,V=null,N=null,w=null,P=null,j="",X=null,J=!1,q=!1;function Q(){return e.transcript!==void 0?e.transcript():dt(t)}function ke(){let a=globalThis.CSS?.highlights;a!==void 0&&(a.delete(_),a.delete(D))}function G(){return i===null&&(i=he(Q()??void 0)),i}function Ce(){return y===null&&(y=pe(e.jumper??{})),y}function ie(){let r=p?.value??"";if(r.trim()==="")return{error:""};let a=x==="literal"?r.replace(/[.*+?^${}()|[\]\\]/gu,"\\$&"):r,d=l&&x==="literal"?`\\b${a}\\b`:a,h=L?"gu":"giu";try{return{pattern:new RegExp(d,h)}}catch(c){return{error:c instanceof Error?c.message:"invalid pattern"}}}function A(){let a=(p?.value.trim()??"")!=="",d=M;if(m!==null){let R=!a||q||J;if(m.hidden=R,m.removeAttribute("data-pending"),!R&&T!==null&&E!==null){let C=O===0&&!$&&I;m.toggleAttribute("data-chat-search-empty-count",C),T.hidden=C,T.textContent=C?"":String(O===0?0:H+1),C?E.textContent="No results":E.textContent=$?`/${O}\u2026`:`/${O}`,$&&m.setAttribute("data-pending","")}}let h=v.length>0||k>0;for(let R of[V,N])R!==null&&(R.disabled=!a||!h,R.title=R.disabled?"No matches to step through":R===N?"Next match (Enter)":"Previous match (Shift+Enter)");if(w===null)return;let c=[];if(q&&c.push("Nothing to search here. Open a chat first."),!I&&a&&c.push("Loaded messages only"),d!==null){if((d.stopReason==="char-budget"||d.stopReason==="time-budget")&&d.totalChars>0){let C=Math.round(d.scannedChars/d.totalChars*100);c.push(`Partial results (${C}% of conversation searched)`)}d.stopReason==="event-hit-cap"&&c.push("One message has more matches than listed"),d.total>k&&c.push(`${d.total-k} matches in older messages`)}if(j!==""){w.hidden=!1,w.setAttribute("data-tone","error"),w.setAttribute("role","alert"),w.textContent=j,w.removeAttribute("title");return}w.setAttribute("data-tone","note"),w.setAttribute("role","status"),w.hidden=c.length===0,w.textContent=c[0]??"",c.length>1?w.title=c.join(`
`):w.removeAttribute("title")}function z(r){j=r,A()}async function Ie(){let r=ie();if("error"in r){J=!0,p?.setAttribute("aria-invalid","true"),z(ft(r.error)),G().clear(),v=[],O=0,k=0,M=null,A();return}if(j="",J=!1,p?.removeAttribute("aria-invalid"),q=Q()===null,q){i?.clear(),v=[],O=0,k=0,M=null,I=!0,A();return}let a=G().apply(r.pattern,0);H=0,k=a.total,O=a.total,M=null,I=!0,A();let d=e.sessionId?.()??ut(t);if(d===null){v=[],I=!1,A();return}S?.abort(),$=!0,A();let h=new AbortController;S=h;try{let c=await u(lt,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionId:d,pattern:p?.value??"",mode:x,caseSensitive:L,wholeWord:l}),signal:h.signal});if(h.signal.aborted)return;let R=await ht(c);if(h.signal.aborted)return;if(R.kind==="unavailable"){v=[],I=!1,M=null,A();return}if(R.kind==="rejected"){z(R.message),v=[],I=!1,M=null,A();return}let C=R.answer;if(C.degraded===!0){v=[],I=!1,M=null,A();return}v=C.hits??[],H=0,O=C.total,M=C,I=!0,A(),v.length>0&&G().setActive(0)}catch(c){if(h.signal.aborted)return;z("Search request failed"),w!==null&&c instanceof Error&&(w.title=c.message)}finally{S===h&&(S=null),h.signal.aborted||($=!1,A())}}function U(){g!==null&&o(g),g=s(()=>{g=null,Ie()},ct)}async function K(r){let a=ie();if("error"in a)return;if(v.length===0){if(k===0)return;H=(H+r+k)%k,G().setActive(H),A();return}H=(H+r+v.length)%v.length;let d=v[H];if(d===void 0)return;G().setActive(H),A();let h=await Ce().jump({seq:d.seq,turn:d.turn});k=G().apply(a.pattern,H).total,A(),h.status!=="landed"&&z(h.status==="unreachable"?"hit is outside loaded history":"could not scroll to hit")}function Oe(){let r=t.createElement("div");f=r,r.setAttribute("data-chat-search-panel",""),r.setAttribute("role","search"),r.setAttribute("aria-label","Find in conversation"),r.setAttribute("data-page-keys","own"),r.addEventListener("keydown",c=>{c.key==="Escape"&&(c.preventDefault(),c.stopPropagation(),Y())});let a=t.createElement("div");a.setAttribute("data-chat-search-row","");let d=t.createElement("div");d.setAttribute("data-chat-search-field",""),p=t.createElement("input"),p.type="search",p.setAttribute("data-chat-search-input",""),p.setAttribute("data-page-keys","own"),p.setAttribute("aria-label","Search this conversation"),p.setAttribute("placeholder","Search this conversation"),p.addEventListener("input",()=>{F=p?.value??"",U()}),p.addEventListener("keydown",c=>{c.key==="Enter"&&(c.preventDefault(),K(c.shiftKey?-1:1))}),d.append(p,Z(".*","Use regular expression",()=>x==="regex",()=>{x=x==="regex"?"literal":"regex",U()}),Z("Aa","Match case",()=>L,()=>{L=!L,U()}),Z("ab","Match whole word",()=>l,()=>{l=!l,U()})),P!==null&&x==="regex"&&(P.disabled=!0,P.title="Whole word applies to plain-text search only"),m=t.createElement("span"),m.setAttribute("data-chat-search-count",""),m.setAttribute("aria-live","polite"),m.setAttribute("aria-atomic","true"),T=t.createElement("span"),T.setAttribute("data-chat-search-current",""),E=t.createElement("span"),E.setAttribute("data-chat-search-total",""),m.append(T,E),m.hidden=!0,V=se("Previous match (Shift+Enter)","M 10 3 L 5 8 L 10 13",()=>{K(-1)}),N=se("Next match (Enter)","M 6 3 L 11 8 L 6 13",()=>{K(1)}),V.setAttribute("data-chat-search-nav","previous"),N.setAttribute("data-chat-search-nav","next");let h=t.createElement("button");return h.type="button",h.setAttribute("data-chat-search-close",""),h.setAttribute("aria-label","Close search"),h.title="Close (Esc)",h.append(le("M 4 4 L 12 12 M 12 4 L 4 12")),h.addEventListener("click",()=>Y()),a.append(d,m,V,N,h),w=t.createElement("div"),w.setAttribute("data-chat-search-status",""),w.setAttribute("data-tone","note"),w.hidden=!0,r.append(a,w),r}function Z(r,a,d,h){let c=t.createElement("button");return c.type="button",c.setAttribute("data-chat-search-toggle",""),c.textContent=r,c.setAttribute("aria-label",a),c.title=a,c.setAttribute("aria-pressed",String(d())),c.addEventListener("click",()=>{h(),c.setAttribute("aria-pressed",String(d())),P?.toggleAttribute("disabled",x==="regex"),P!==null&&(P.title=x==="regex"?"Whole word applies to plain-text search only":"Match whole word")}),r==="ab"&&(P=c),c}function se(r,a,d){let h=t.createElement("button");return h.type="button",h.setAttribute("aria-label",r),h.title=r,h.append(le(a)),h.addEventListener("click",d),h}function le(r){let a=t.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("aria-hidden","true"),a.setAttribute("viewBox","0 0 16 16"),a.setAttribute("width","16"),a.setAttribute("height","16"),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.6"),a.setAttribute("stroke-linecap","round");let d=t.createElementNS("http://www.w3.org/2000/svg","path");return d.setAttribute("d",r),a.append(d),a}function ee(){if(f===null)return;let r=t.querySelector("[data-conversation-header-corner]")??t.querySelector("[data-conversation-header]"),a=16;if(r===null){f.style.top=`${a}px`,f.style.right=`${a}px`;return}let d=r.getBoundingClientRect();f.style.top=`${Math.round(d.bottom+a/2)}px`,f.style.right=`${Math.max(a,Math.round(t.defaultView?.innerWidth??0)-d.right)}px`}function Me(){if(f!==null){p?.focus(),p?.select();return}let r=t.activeElement;X=r!==null&&typeof r.focus=="function"?r:null;let a=Oe();if((e.host?.()??t.body).append(a),ee(),t.defaultView?.addEventListener("resize",ee),p!==null){let h=F===""?De():"";h!==""&&(F=h),p.value=F,p.focus(),p.select(),F.trim()!==""&&U()}ce(!0)}function De(){let r=Q(),a=t.defaultView?.getSelection?.();if(r===null||a===null||a===void 0||a.rangeCount===0)return"";let d=a.getRangeAt(0);return r.contains(d.commonAncestorContainer)?(a.toString().split(`
`)[0]?.trim()??"").slice(0,120):""}function ce(r){t.querySelector("[data-chat-search-trigger]")?.setAttribute("aria-expanded",String(r))}function Y(){g!==null&&(o(g),g=null),S?.abort(),S=null,t.defaultView?.removeEventListener("resize",ee),i?.clear(),ke(),f?.remove(),f=null,p=null,m=null,T=null,E=null,w=null,V=null,N=null,P=null,j="",J=!1,$=!1,v=[],H=0,O=0,k=0,M=null,I=!0,q=!1,ce(!1);let r=X;if(X=null,r!==null&&r.isConnected){r.focus();return}t.querySelector("[data-chat-search-trigger]")?.focus()}return{open:Me,close:Y,isOpen:()=>f!==null,step(r){K(r)},dispose(){Y(),y?.dispose(),i=null,y=null}}}var me="dsh-chat-search",be="data-plugin-css",b="data-chat-search-panel",pt=`
[data-chat-search-trigger] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #6b6b76);
  cursor: pointer;
}

[data-chat-search-trigger]:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
  color: var(--dsw-alias-label-primary, #1b1b1f);
}

[data-chat-search-trigger]:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #4d6bfe);
  outline-offset: 1px;
}

[data-chat-search-trigger] > svg {
  display: block;
}

[${b}] {
  position: fixed;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 6px;
  /* Wide enough for a finder, never wider than the window: a fixed 360px card
     ran its left edge off screen on a narrow pane. */
  width: min(360px, calc(100vw - 32px));
  padding: 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  border-radius: 12px;
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
  background: var(--dsw-alias-bg-layer-2, #ffffff);
  background: rgb(from var(--dsw-alias-bg-layer-2, #ffffff) r g b / 1);
  font: var(--dsw-font-xs-13, 13px/20px system-ui, sans-serif);
  color: var(--dsw-alias-label-primary, #1b1b1f);
}

[${b}] [data-chat-search-row] {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* The input and its three toggles share one bordered box, so the row reads as a
   single field with controls inside it rather than four unrelated widgets. */
[${b}] [data-chat-search-field] {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 2px;
  min-width: 0;
  padding: 2px 4px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, transparent);
}

[${b}] [data-chat-search-field]:focus-within {
  border-color: var(--dsw-alias-state-business-primary, #3b82f6);
  outline: 2px solid color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 22%, transparent);
  outline-offset: -1px;
}

[${b}] [data-chat-search-input] {
  flex: 1 1 auto;
  min-width: 0;
  padding: 2px 2px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
}

[${b}] [data-chat-search-input]:focus {
  outline: none;
}

[${b}] [data-chat-search-input][aria-invalid="true"] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

[${b}] [data-chat-search-toggle] {
  flex: none;
  min-width: 20px;
  height: 20px;
  padding: 0 4px;
  border: 1px solid transparent;
  border-radius: 4px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  line-height: 1;
  cursor: pointer;
}

[${b}] [data-chat-search-toggle]:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.04));
}

[${b}] [data-chat-search-toggle][aria-pressed="true"] {
  border-color: color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 45%, transparent);
  background: color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, #3b82f6);
}

[${b}] [data-chat-search-toggle]:disabled {
  opacity: 0.4;
  cursor: default;
}

[${b}] [data-chat-search-count] {
  flex: none;
  min-width: 5ch;
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* Position first, total second: the reader is tracking a location, and the
   denominator is stable context. */
[${b}] [data-chat-search-current] {
  font-size: 13px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, inherit);
}

[${b}] [data-chat-search-total] {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${b}] [data-chat-search-count][data-pending] {
  opacity: 0.55;
}

[${b}] [data-chat-search-count][data-chat-search-empty-count] {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${b}] [data-chat-search-nav],
[${b}] [data-chat-search-close] {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  cursor: pointer;
}

[${b}] [data-chat-search-nav]:hover,
[${b}] [data-chat-search-close]:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, inherit);
}

[${b}] [data-chat-search-nav]:focus-visible,
[${b}] [data-chat-search-close]:focus-visible,
[${b}] [data-chat-search-toggle]:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #3b82f6);
  outline-offset: -1px;
}

[${b}] [data-chat-search-nav]:disabled {
  opacity: 0.35;
  cursor: default;
}

[${b}] [data-chat-search-nav] > svg,
[${b}] [data-chat-search-close] > svg {
  display: block;
}

[${b}] [data-chat-search-status] {
  padding: 0 2px;
  font-size: 12px;
  line-height: 16px;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
}

[${b}] [data-chat-search-status][data-tone="error"] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

/* Fallback overlay for hosts without the Custom Highlight API: the rectangle is
   the only thing marking the current hit there, so it needs a visible fill and
   edge rather than geometry alone. */
[data-chat-search-overlay] {
  position: fixed;
  pointer-events: none;
  z-index: 999;
  border-radius: 2px;
  outline: 2px solid var(--dsw-alias-state-warn-primary, #f59e0b);
  outline-offset: 1px;
  background: color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 25%, transparent);
}
/*
 * The landing flash. A data attribute rather than a class because the host owns
 * the row's class list and rewrites it on re-render. Reduced motion keeps a
 * static outline: the point is to show where the jump went, and that survives
 * without the animation.
 */
[data-chat-search-landed] {
  animation: dsh-chat-search-landed 600ms ease-out;
  outline: 2px solid var(--dsw-alias-state-warn-primary, #f59e0b);
  outline-offset: 2px;
  border-radius: 6px;
}

@keyframes dsh-chat-search-landed {
  from {
    background-color: color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 22%, transparent);
  }
  to {
    background-color: transparent;
  }
}

@media (prefers-reduced-motion: reduce) {
  [data-chat-search-landed] {
    animation: none;
  }
}

::highlight(${_}) {
  background-color: var(${re.all}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 32%, transparent));
}

/* The current match is the one the reader is looking for, so it gets an opaque
   fill and an explicit text colour. A translucent amber over light body text
   made the active hit the hardest thing in the panel to read in a dark theme,
   and a 32%-vs-72% difference is too small to rank hits at this type size. */
::highlight(${D}) {
  background-color: var(${re.active}, var(--dsw-alias-state-warn-primary, #f59e0b));
  color: var(--dsw-alias-label-inverse, #1b1b1f);
}
`;function ye(e){let n=`style[${be}="${me}"]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.setAttribute(be,me),t.textContent=pt,e.head.append(t),()=>t.remove()}var B=require("react/jsx-runtime");function ve({open:e}){let n=/Mac|iPhone|iPad/u.test(navigator.userAgent)?"\u2318F":"Ctrl+F";return(0,B.jsx)("button",{type:"button","data-chat-search-trigger":"","aria-label":"Search this conversation","aria-expanded":"false",title:`Search this conversation (${n})`,onClick:e,children:(0,B.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",children:[(0,B.jsx)("circle",{cx:"7",cy:"7",r:"4.25"}),(0,B.jsx)("path",{d:"M10.2 10.2 13.5 13.5"})]})})}var gt="dsh-chat-search",xe="chat-search.open",we="chat-search.next",Ee="chat-search.prev",oe="conversation.session.header.utilities",Te="chat-search",Se=80,mt=["desktop:macos","desktop:windows","desktop:linux","web:macos","web:windows","web:linux"],bt=Object.freeze({open:{code:"KeyF",modifiers:["primary"]},next:{code:"KeyG",modifiers:["primary"]},previous:{code:"KeyG",modifiers:["primary","shift"]}}),yt=Object.freeze({open:xe,next:we,previous:Ee});function vt(e){return Object.freeze(Object.fromEntries(mt.map(n=>[n,bt[e]])))}var xt=Object.freeze(["search conversation","find in chat","regex search"]);function Ae(e,n,t="open"){return{id:yt[t],label:n,aliases:xt,defaults:vt(t),regions:["page"],modals:[],resolve:s=>s.modal!==null?{status:"pass"}:{status:"handled",run:e}}}function W(e,n,t,s="open"){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Ae(n,t,s))}catch{return()=>{}}}var wt="data-chat-search-overlay";function Re(e){let t=globalThis.CSS?.highlights;t!==void 0&&(t.delete(_),t.delete(D));for(let s of e.querySelectorAll(`[${wt}]`))s.remove()}function Le(e){let n=globalThis.document;if(n===void 0)return;let t=ge(),s=()=>t.open(),o=()=>"Search this conversation";e.effect?.(()=>ye(n),"dsh-chat-search: stylesheet"),e.effect?.(()=>W(e.shortcuts,s,o),"dsh-chat-search: shortcut"),e.effect?.(()=>W(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(1)},()=>"Next match","next"),"dsh-chat-search: next shortcut"),e.effect?.(()=>W(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(-1)},()=>"Previous match","previous"),"dsh-chat-search: previous shortcut"),e.effect?.(()=>()=>t.dispose(),"dsh-chat-search: panel"),e.effect?.(()=>()=>Re(n),"dsh-chat-search: paint layers");let u=e.slots;u!==void 0&&u.inject(oe,()=>u.register({name:oe,id:Te,order:Se,inject:()=>({open:s})},ve))}var He={name:"dsh-chat-search",inject:["shortcuts","slots"],apply(e){return Le(e),()=>{}}},Et=He;

    return module.exports.default ?? module.exports;
  }
});
