window.__ModuleLoader__.load({
  id: "dsh-chat-search",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var re=Object.defineProperty;var Ge=Object.getOwnPropertyDescriptor;var Be=Object.getOwnPropertyNames;var je=Object.prototype.hasOwnProperty;var Ve=(e,n)=>{for(var t in n)re(e,t,{get:n[t],enumerable:!0})},qe=(e,n,t,s)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Be(n))!je.call(e,o)&&o!==t&&re(e,o,{get:()=>n[o],enumerable:!(s=Ge(n,o))||s.enumerable});return e};var Ue=e=>qe(re({},"__esModule",{value:!0}),e);var Lt={};Ve(Lt,{COMMAND_ID:()=>Se,NEXT_COMMAND_ID:()=>Ae,PREV_COMMAND_ID:()=>Re,TRIGGER_ID:()=>He,TRIGGER_ORDER:()=>Le,TRIGGER_SLOT:()=>le,apply:()=>Oe,clearPaintLayers:()=>Ce,clientPlugin:()=>Me,commandSpec:()=>ke,default:()=>Ht,jumperDeps:()=>Ie,name:()=>xt,registerCommand:()=>Q});module.exports=Ue(Lt);var _="chat-search-all",D="chat-search-active";var Je="data-chat-search-overlay";var oe={all:"--dsh-chat-search-all",active:"--dsh-chat-search-active"},ze=["hidden","data-turn-process-hidden","data-text-interaction-exclude","data-chat-search-panel"],Ke=new Set(["SCRIPT","STYLE","NOSCRIPT"]),Ye=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DD","DETAILS","DIALOG","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HGROUP","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","SUMMARY","TABLE","TBODY","TD","TFOOT","TH","THEAD","TR","UL"]),We=["data-chat-anchor-key","data-chat-node-key","data-chat-turn"];function ae(){let e=globalThis,n=e.CSS?.highlights,t=e.Highlight;return n===void 0||typeof t!="function"?null:{registry:n,ctor:t}}function pe(e,n){for(let t=e.parentElement;t!==null;t=t.parentElement){if(Ke.has(t.tagName))return!0;for(let s of ze)if(t.hasAttribute(s))return!0;if(t===n)break}return!1}function Xe(e,n){for(let t=e.parentElement;t!==null;t=t.parentElement){if(Ye.has(t.tagName))return t;for(let s of We)if(t.hasAttribute(s))return t;if(t===n)break}return n}function Qe(e,n){let t=n.createTreeWalker(e,5),s=[],o=[],f=[],p=0,g=null,h=!1,A=null,L=()=>{f.length!==0&&(s.push({text:o.join(""),segments:f,root:A??e}),o=[],f=[],p=0)};for(let E=t.nextNode();E!==null;E=t.nextNode()){if(E.nodeType===1){let l=E;l.tagName==="BR"&&!pe(l,e)&&(h=!0);continue}if(E.nodeType!==3)continue;let R=E;if(pe(R,e))continue;let i=R.nodeValue??"";if(i==="")continue;let v=Xe(R,e);f.length>0&&(h||v!==g)&&L(),h=!1,A=v,f.push({node:R,start:p,end:p+i.length}),o.push(i),p+=i.length,g=v}return L(),s}function Ze(e){let t=e.closest("[data-chat-turn]")?.getAttribute("data-chat-turn");if(t==null)return null;let s=Number.parseInt(t,10);return Number.isFinite(s)?s:null}function et(e){return e.flags.includes("g")?e:new RegExp(e.source,`${e.flags}g`)}function tt(e,n){let t=e.codePointAt(n);return n+(t!==void 0&&t>65535?2:1)}function nt(e,n){let t=[];n.lastIndex=0;let s=-1;for(;;){let o=n.exec(e);if(o===null||o.index===s||(s=o.index,t.push([o.index,o.index+o[0].length]),o[0].length===0&&(n.lastIndex=tt(e,n.lastIndex)),n.lastIndex>e.length))break}return t}function rt(e,n){for(let t of e)if(t.end>n)return t}function at(e,n){for(let t=e.length-1;t>=0;t-=1){let s=e[t];if(s!==void 0&&s.start<=n)return s}}function ge(e,n){return e<0?0:e>n?n:e}function ot(e,n,t,s){let o=rt(n,t),f=at(n,s);if(o===void 0||f===void 0)return;let p=e.createRange();return p.setStart(o.node,ge(t-o.start,o.end-o.start)),p.setEnd(f.node,ge(s-f.start,f.end-f.start)),p}function it(e){let n=e.getClientRects;if(typeof n!="function")return;let t=n.call(e);return t.length>0?t[0]:void 0}function me(e){let n=e?.ownerDocument??globalThis.document;if(n===void 0)throw new Error("dsh-chat-search: no document to highlight in");let t=n,s=e??t.body,o=[],f=[],p=-1,g=null,h=null;function A(){if(h!==null)return h;let i=t.createElement("div");return i.setAttribute(Je,""),i.style.position="fixed",i.style.pointerEvents="none",i.style.zIndex="0",t.body.append(i),h=i,i}function L(){let i=g??(p>=0?o[p]:void 0);if(i===void 0){h?.remove(),h=null;return}let v=A(),l=it(i);l!==void 0&&(v.style.left=`${l.left}px`,v.style.top=`${l.top}px`,v.style.width=`${l.width}px`,v.style.height=`${l.height}px`)}function E(){let i=ae();if(i===null){L();return}let v=p>=0?o[p]:void 0;if(v===void 0){i.registry.delete(D);return}i.registry.set(D,new i.ctor(v))}function R(){let i=ae();i!==null&&i.registry.set(_,new i.ctor(...o))}return{apply(i,v){let l=et(i),m=[];for(let x of Qe(s,t)){let y=Ze(x.root);for(let[H,I]of nt(x.text,l)){let k=ot(t,x.segments,H,I);k!==void 0&&m.push({range:k,turn:y,text:x.text.slice(H,I)})}}return f=m,o=m.map(x=>x.range),g=null,p=v>=0&&v<o.length?v:-1,R(),E(),{total:o.length,ranges:o,spans:f}},setActive(i){g=null,p=i>=0&&i<o.length?i:-1,E()},setActiveRange(i){g=i,p=-1,E()},spans(){return f},clear(){let i=ae();i!==null&&(i.registry.delete(_),i.registry.delete(D)),h?.remove(),h=null,o=[],f=[],p=-1}}}var be="data-chat-search-landed";var st="data-chat-turn",lt='[data-slot="conversation.chat.flow"]',ct="[data-conversation-scroll]";function ut(e,n){return e.bottom>n.top&&e.top<n.bottom?e.top-n.top<n.height/2:!1}function dt(e){let n=e.scrollIntoView;return typeof n=="function"?n:null}function ht(e){let n=e.ownerDocument.defaultView;if(n===null)return;let t=e.getBoundingClientRect(),s=t.top+t.height/2,o=e.parentElement,f=0;for(;o!==null&&f<8;){let p=n.getComputedStyle(o);if([p.overflowY,p.overflow].some(h=>h==="auto"||h==="scroll")){let h=o.getBoundingClientRect(),A=h.top+h.height/2;o.scrollTop+=s-A}o=o.parentElement,f+=1}}function ft(e){dt(e)?.call(e,{block:"center",inline:"nearest"}),ht(e)}function ie(e,n){return e.querySelector(`[${st}="${n}"]`)}function ye(e={}){let n=e.maxRetries??2,t=e.nextFrame??(l=>{requestAnimationFrame(l)}),s=e.schedule??((l,m)=>setTimeout(l,m)),o=e.cancel??(l=>clearTimeout(l)),f=new Set;function p(l){l.setAttribute(be,"");let m=s(()=>{f.delete(m),l.removeAttribute(be)},1200);f.add(m)}function g(){for(let l of f)o(l);f.clear()}function h(){return globalThis.document}function A(){if(e.root!==void 0)return e.root();let l=h();return l===void 0?null:l.querySelector(lt)?.parentElement??null}function L(){return e.scrollport!==void 0?e.scrollport():h()?.querySelector(ct)??null}function E(){let l=L();if(l!==null)return l.getBoundingClientRect();let m=h()?.defaultView?.innerHeight??0;return{top:0,bottom:m,height:m}}function R(){return new Promise(l=>{t(()=>l())})}async function i(l){let m=0;for(;;){if(ft(l),await R(),ut(l.getBoundingClientRect(),E()))return{landed:!0,attempts:m};if(m>=n)return{landed:!1,attempts:m};m+=1}}async function v(l,m){for(let x=0;x<40;x+=1){let y=ie(l,m);if(y!==null)return y;await R()}return ie(l,m)}return{async jump(l){let m=A();if(m===null)return{status:"unreachable",attempts:0};if(l.turn===null)return{status:"unreachable",attempts:0};let x=ie(m,l.turn);if(x===null){if(e.loadThrough===void 0)return{status:"unreachable",attempts:0};try{await e.loadThrough(l.seq)}catch{return{status:"unreachable",attempts:0}}if(x=await v(m,l.turn),x===null)return{status:"unreachable",attempts:0}}let y=await i(x);return y.landed&&p(x),{status:y.landed?"landed":"failed",attempts:y.attempts}},dispose(){g()}}}var pt="/chat-search/api/search",gt=150;function se(e){return e.querySelector("[data-conversation-session]")?.getAttribute("data-conversation-session")??null}function mt(e){return e.querySelector('[data-slot="conversation.chat.flow"]')?.parentElement??null}async function bt(e){let n;try{n=await e.text()}catch{return{kind:"unavailable"}}let t;try{t=n.trim()===""?void 0:JSON.parse(n)}catch{return{kind:"unavailable"}}let s=typeof t=="object"&&t!==null?t:null;if(!e.ok){let o=s?.error;if(typeof o=="string"){let f=s?.message;return{kind:"rejected",message:typeof f=="string"?f:o}}return{kind:"unavailable"}}return s===null||typeof s.total!="number"?{kind:"unavailable"}:{kind:"answer",answer:s}}function yt(e){return`Invalid pattern: ${e.includes(": ")?e.slice(e.lastIndexOf(": ")+2):e}`}function ve(e={}){let n=globalThis.document;if(n===void 0)throw new Error("dsh-chat-search: no document to mount the panel in");let t=n,s=e.schedule??((r,a)=>setTimeout(r,a)),o=e.cancel??(r=>clearTimeout(r)),f=e.fetch??((r,a)=>fetch(r,a)),p=null,g=null,h=null,A=null,L=null,E=null,R=null,i="literal",v=!1,l=!1,m=null,x=null,y=[],H=0,I=0,k=0,M=null,O=!0,j="",N=!1,V=null,F=null,T=null,P=null,G="",z="",Z=null,K=!1,q=!1;function ee(){return e.transcript!==void 0?e.transcript():mt(t)}function De(){let a=globalThis.CSS?.highlights;a!==void 0&&(a.delete(_),a.delete(D))}function $(){return E===null&&(E=me(ee()??void 0)),E}function Pe(){return R===null&&(R=ye(e.jumper??{})),R}function ce(){let r=g?.value??"";if(r.trim()==="")return{error:""};let a=i==="literal"?r.replace(/[.*+?^${}()|[\]\\]/gu,"\\$&"):r,c=l&&i==="literal"?`\\b${a}\\b`:a,d=v?"gu":"giu";try{return{pattern:new RegExp(c,d)}}catch(u){return{error:u instanceof Error?u.message:"invalid pattern"}}}function C(){let a=(g?.value.trim()??"")!=="",c=M;if(h!==null){let S=!a||q||K;if(h.hidden=S,h.removeAttribute("data-pending"),!S&&A!==null&&L!==null){let w=I===0&&!N&&O;h.toggleAttribute("data-chat-search-empty-count",w),A.hidden=w,A.textContent=w?"":String(I===0?0:H+1),w?L.textContent="No results":L.textContent=N?`/${I}\u2026`:`/${I}`,N&&h.setAttribute("data-pending","")}}let d=y.length>0||k>0;for(let S of[V,F])S!==null&&(S.disabled=!a||!d,S.title=S.disabled?"No matches to step through":S===F?"Next match (Enter)":"Previous match (Shift+Enter)");if(T===null)return;let u=[];if(z!==""&&u.push(z),q&&u.push("Nothing to search here. Open a chat first."),!O&&a&&u.push("Loaded messages only"),c!==null){if((c.stopReason==="char-budget"||c.stopReason==="time-budget")&&c.totalChars>0){let J=Math.round(c.scannedChars/c.totalChars*100);u.push(`Partial results (${J}% of conversation searched)`)}c.stopReason==="event-hit-cap"&&u.push("One message has more matches than listed"),c.total>k&&u.push(`${c.total-k} matches in older messages`);let w=c.hits?.length??0;c.total>w&&u.push(`${c.total-w} matches are past the listing limit`)}if(G!==""){T.hidden=!1,T.setAttribute("data-tone","error"),T.setAttribute("role","alert"),T.textContent=G,T.removeAttribute("title");return}T.setAttribute("data-tone","note"),T.setAttribute("role","status"),T.hidden=u.length===0,T.textContent=u[0]??"",u.length>1?T.title=u.join(`
`):T.removeAttribute("title")}function Y(r){G=r,C()}async function $e(){let r=ce();if("error"in r){K=!0,g?.setAttribute("aria-invalid","true"),Y(yt(r.error)),$().clear(),y=[],I=0,k=0,M=null,C();return}if(G="",z="",K=!1,g?.removeAttribute("aria-invalid"),q=ee()===null,q){E?.clear(),y=[],I=0,k=0,M=null,O=!0,C();return}let a=$().apply(r.pattern,0);H=0,k=a.total,I=a.total,M=null,O=!0,C();let c=e.sessionId?.()??se(t);if(c===null){y=[],O=!1,C();return}x?.abort(),N=!0,C();let d=new AbortController;x=d;try{let u=await f(pt,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionId:c,pattern:g?.value??"",mode:i,caseSensitive:v,wholeWord:l,maxHits:5e3}),signal:d.signal});if(d.signal.aborted)return;let S=await bt(u);if(d.signal.aborted)return;if(S.kind==="unavailable"){y=[],O=!1,M=null,C();return}if(S.kind==="rejected"){Y(S.message),y=[],O=!1,M=null,C();return}let w=S.answer;if(w.degraded===!0){y=[],O=!1,M=null,C();return}y=w.hits??[],H=0,I=w.total,M=w,O=!0,C(),y.length>0&&$().setActive(0)}catch(u){if(d.signal.aborted)return;Y("Search request failed"),T!==null&&u instanceof Error&&(T.title=u.message)}finally{x===d&&(x=null),d.signal.aborted||(N=!1,C())}}function U(){m!==null&&o(m),m=s(()=>{m=null,$e()},gt)}function ue(r,a){let c=$().spans();if(c.length===0)return null;let d=c.filter(w=>w.turn===r.turn&&w.text===r.text),u=d.length>0?d:c.filter(w=>w.text===r.text);if(u.length===0)return null;let S=0;for(let w=0;w<a&&w<y.length;w+=1){let J=y[w];J!==void 0&&J.turn===r.turn&&J.text===r.text&&(S+=1)}return u[S%u.length]??null}async function W(r){let a=ce();if("error"in a)return;if(y.length===0){if(k===0)return;H=(H+r+k)%k,$().setActive(H),C();return}H=(H+r+y.length)%y.length;let c=y[H];if(c===void 0)return;let d=ue(c,H);z=d===null?"This match is inside a collapsed step or an unloaded message":"",$().setActiveRange(d?.range??null),C();let u=await Pe().jump({seq:c.seq,turn:c.turn});k=$().apply(a.pattern,-1).total,$().setActiveRange(ue(c,H)?.range??null),u.status==="landed"?G="":Y(u.status==="unreachable"?"Can't reach this match, the message it belongs to is not loaded":"Couldn't scroll to this match"),C()}function _e(){let r=t.createElement("div");p=r,r.setAttribute("data-chat-search-panel",""),r.setAttribute("role","search"),r.setAttribute("aria-label","Find in conversation"),r.setAttribute("data-page-keys","bare"),r.addEventListener("keydown",u=>{u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),X())});let a=t.createElement("div");a.setAttribute("data-chat-search-row","");let c=t.createElement("div");c.setAttribute("data-chat-search-field",""),g=t.createElement("input"),g.type="search",g.setAttribute("data-chat-search-input",""),g.setAttribute("data-page-keys","bare"),g.setAttribute("aria-label","Search this conversation"),g.setAttribute("placeholder","Search this conversation"),g.addEventListener("input",()=>{j=g?.value??"",U()}),g.addEventListener("keydown",u=>{u.key==="Enter"&&(u.preventDefault(),W(u.shiftKey?-1:1))}),c.append(g,te(".*","Use regular expression",()=>i==="regex",()=>{i=i==="regex"?"literal":"regex",U()}),te("Aa","Match case",()=>v,()=>{v=!v,U()}),te("ab","Match whole word",()=>l,()=>{l=!l,U()})),P!==null&&i==="regex"&&(P.disabled=!0,P.title="Whole word applies to plain-text search only"),h=t.createElement("span"),h.setAttribute("data-chat-search-count",""),h.setAttribute("aria-live","polite"),h.setAttribute("aria-atomic","true"),A=t.createElement("span"),A.setAttribute("data-chat-search-current",""),L=t.createElement("span"),L.setAttribute("data-chat-search-total",""),h.append(A,L),h.hidden=!0,V=de("Previous match (Shift+Enter)","M 10 3 L 5 8 L 10 13",()=>{W(-1)}),F=de("Next match (Enter)","M 6 3 L 11 8 L 6 13",()=>{W(1)}),V.setAttribute("data-chat-search-nav","previous"),F.setAttribute("data-chat-search-nav","next");let d=t.createElement("button");return d.type="button",d.setAttribute("data-chat-search-close",""),d.setAttribute("aria-label","Close search"),d.title="Close (Esc)",d.append(he("M 4 4 L 12 12 M 12 4 L 4 12")),d.addEventListener("click",()=>X()),a.append(c,h,V,F,d),T=t.createElement("div"),T.setAttribute("data-chat-search-status",""),T.setAttribute("data-tone","note"),T.hidden=!0,r.append(a,T),r}function te(r,a,c,d){let u=t.createElement("button");return u.type="button",u.setAttribute("data-chat-search-toggle",""),u.textContent=r,u.setAttribute("aria-label",a),u.title=a,u.setAttribute("aria-pressed",String(c())),u.addEventListener("click",()=>{d(),u.setAttribute("aria-pressed",String(c())),P?.toggleAttribute("disabled",i==="regex"),P!==null&&(P.title=i==="regex"?"Whole word applies to plain-text search only":"Match whole word")}),r==="ab"&&(P=u),u}function de(r,a,c){let d=t.createElement("button");return d.type="button",d.setAttribute("aria-label",r),d.title=r,d.append(he(a)),d.addEventListener("click",c),d}function he(r){let a=t.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("aria-hidden","true"),a.setAttribute("viewBox","0 0 16 16"),a.setAttribute("width","16"),a.setAttribute("height","16"),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.6"),a.setAttribute("stroke-linecap","round");let c=t.createElementNS("http://www.w3.org/2000/svg","path");return c.setAttribute("d",r),a.append(c),a}function ne(){if(p===null)return;let r=t.querySelector("[data-conversation-header-corner]")??t.querySelector("[data-conversation-header]"),a=16;if(r===null){p.style.top=`${a}px`,p.style.right=`${a}px`;return}let c=r.getBoundingClientRect();p.style.top=`${Math.round(c.bottom+a/2)}px`,p.style.right=`${Math.max(a,Math.round(t.defaultView?.innerWidth??0)-c.right)}px`}function Ne(){if(p!==null){g?.focus(),g?.select();return}let r=t.activeElement;Z=r!==null&&typeof r.focus=="function"?r:null;let a=_e();if((e.host?.()??t.body).append(a),ne(),t.defaultView?.addEventListener("resize",ne),g!==null){let d=j===""?Fe():"";d!==""&&(j=d),g.value=j,g.focus(),g.select(),j.trim()!==""&&U()}fe(!0)}function Fe(){let r=ee(),a=t.defaultView?.getSelection?.();if(r===null||a===null||a===void 0||a.rangeCount===0)return"";let c=a.getRangeAt(0);return r.contains(c.commonAncestorContainer)?(a.toString().split(`
`)[0]?.trim()??"").slice(0,120):""}function fe(r){t.querySelector("[data-chat-search-trigger]")?.setAttribute("aria-expanded",String(r))}function X(){m!==null&&(o(m),m=null),x?.abort(),x=null,t.defaultView?.removeEventListener("resize",ne),E?.clear(),De(),p?.remove(),p=null,g=null,h=null,A=null,L=null,T=null,V=null,F=null,P=null,G="",K=!1,N=!1,y=[],H=0,I=0,k=0,M=null,O=!0,q=!1,fe(!1);let r=Z;if(Z=null,r!==null&&r.isConnected){r.focus();return}t.querySelector("[data-chat-search-trigger]")?.focus()}return{open:Ne,close:X,isOpen:()=>p!==null,step(r){W(r)},dispose(){X(),R?.dispose(),E=null,R=null}}}var xe="dsh-chat-search",we="data-plugin-css",b="data-chat-search-panel",vt=`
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
/* A wash, not an outline. A 2px ring around the whole row read as "the match is
   this entire message", which is the opposite of what the text highlight is
   saying; the row only needs to say "you are here". */
[data-chat-search-landed] {
  animation: dsh-chat-search-landed 600ms ease-out;
  border-radius: 6px;
}

@keyframes dsh-chat-search-landed {
  from {
    background-color: color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 12%, transparent);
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
  background-color: var(${oe.all}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 32%, transparent));
}

/* The current match is the one the reader is looking for, so it gets an opaque
   fill and an explicit text colour. A translucent amber over light body text
   made the active hit the hardest thing in the panel to read in a dark theme,
   and a 32%-vs-72% difference is too small to rank hits at this type size. */
::highlight(${D}) {
  background-color: var(${oe.active}, var(--dsw-alias-state-warn-primary, #f59e0b));
  color: var(--dsw-alias-label-inverse, #1b1b1f);
}
`;function Te(e){let n=`style[${we}="${xe}"]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.setAttribute(we,xe),t.textContent=vt,e.head.append(t),()=>t.remove()}var B=require("react/jsx-runtime");function Ee({open:e}){let n=/Mac|iPhone|iPad/u.test(navigator.userAgent)?"\u2318F":"Ctrl+F";return(0,B.jsx)("button",{type:"button","data-chat-search-trigger":"","aria-label":"Search this conversation","aria-expanded":"false",title:`Search this conversation (${n})`,onClick:e,children:(0,B.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",children:[(0,B.jsx)("circle",{cx:"7",cy:"7",r:"4.25"}),(0,B.jsx)("path",{d:"M10.2 10.2 13.5 13.5"})]})})}var xt="dsh-chat-search",Se="chat-search.open",Ae="chat-search.next",Re="chat-search.prev",le="conversation.session.header.utilities",He="chat-search",Le=80,wt=["desktop:macos","desktop:windows","desktop:linux","web:macos","web:windows","web:linux"],Tt=Object.freeze({open:{code:"KeyF",modifiers:["primary"]},next:{code:"KeyG",modifiers:["primary"]},previous:{code:"KeyG",modifiers:["primary","shift"]}}),Et=Object.freeze({open:Se,next:Ae,previous:Re});function St(e){return Object.freeze(Object.fromEntries(wt.map(n=>[n,Tt[e]])))}var At=Object.freeze(["search conversation","find in chat","regex search"]);function ke(e,n,t="open"){return{id:Et[t],label:n,aliases:At,defaults:St(t),regions:["page"],modals:[],resolve:s=>s.modal!==null?{status:"pass"}:{status:"handled",run:e}}}function Q(e,n,t,s="open"){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(ke(n,t,s))}catch{return()=>{}}}var Rt="data-chat-search-overlay";function Ce(e){let t=globalThis.CSS?.highlights;t!==void 0&&(t.delete(_),t.delete(D));for(let s of e.querySelectorAll(`[${Rt}]`))s.remove()}function Ie(e,n){let t;try{t=e.get?.("sessions")??e.sessions}catch{t=e.sessions}return t===void 0||typeof t.binding!="function"?{}:{loadThrough:async s=>{let o=se(n);if(o===null)throw new Error("dsh-chat-search: no session to page");await t?.binding?.(o)?.session?.loadThrough?.(s)}}}function Oe(e){let n=globalThis.document;if(n===void 0)return;let t=ve({jumper:Ie(e,n)}),s=()=>t.open(),o=()=>"Search this conversation";e.effect?.(()=>Te(n),"dsh-chat-search: stylesheet"),e.effect?.(()=>Q(e.shortcuts,s,o),"dsh-chat-search: shortcut"),e.effect?.(()=>Q(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(1)},()=>"Next match","next"),"dsh-chat-search: next shortcut"),e.effect?.(()=>Q(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(-1)},()=>"Previous match","previous"),"dsh-chat-search: previous shortcut"),e.effect?.(()=>()=>t.dispose(),"dsh-chat-search: panel"),e.effect?.(()=>()=>Ce(n),"dsh-chat-search: paint layers");let f=e.slots;f!==void 0&&f.inject(le,()=>f.register({name:le,id:He,order:Le,inject:()=>({open:s})},Ee))}var Me={name:"dsh-chat-search",inject:["shortcuts","slots"],apply(e){return Oe(e),()=>{}}},Ht=Me;

    return module.exports.default ?? module.exports;
  }
});
