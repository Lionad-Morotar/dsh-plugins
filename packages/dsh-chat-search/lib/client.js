window.__ModuleLoader__.load({
  id: "dsh-chat-search",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var he=Object.defineProperty;var Je=Object.getOwnPropertyDescriptor;var Ye=Object.getOwnPropertyNames;var Xe=Object.prototype.hasOwnProperty;var Qe=(e,r)=>{for(var t in r)he(e,t,{get:r[t],enumerable:!0})},Ze=(e,r,t,h)=>{if(r&&typeof r=="object"||typeof r=="function")for(let p of Ye(r))!Xe.call(e,p)&&p!==t&&he(e,p,{get:()=>r[p],enumerable:!(h=Je(r,p))||h.enumerable});return e};var et=e=>Ze(he({},"__esModule",{value:!0}),e);var Nt={};Qe(Nt,{COMMAND_ID:()=>_e,NEXT_COMMAND_ID:()=>$e,PREV_COMMAND_ID:()=>Ne,TRIGGER_ID:()=>Fe,TRIGGER_ORDER:()=>Be,TRIGGER_SLOT:()=>ye,apply:()=>je,clearPaintLayers:()=>Ge,clientPlugin:()=>Ke,commandSpec:()=>Ve,default:()=>$t,jumperDeps:()=>qe,name:()=>kt,registerCommand:()=>ue});module.exports=et(Nt);var re="chat-search-all",te="chat-search-active";var tt="data-chat-search-overlay";var ge={all:"--dsh-chat-search-all",active:"--dsh-chat-search-active"},nt=["data-text-interaction-exclude","data-chat-search-panel"],rt=new Set(["SCRIPT","STYLE","NOSCRIPT"]),at=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DD","DETAILS","DIALOG","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HGROUP","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","SUMMARY","TABLE","TBODY","TD","TFOOT","TH","THEAD","TR","UL"]),ot=["data-chat-anchor-key","data-chat-node-key","data-chat-turn"];function pe(){let e=globalThis,r=e.CSS?.highlights,t=e.Highlight;return r===void 0||typeof t!="function"?null:{registry:r,ctor:t}}function Se(e,r,t){for(let h=e.parentElement;h!==null;h=h.parentElement){let p=t.get(h);if(p===void 0){let x=h.getAttribute("hidden"),u=x==="until-found",y=h.ownerDocument.defaultView?.getComputedStyle(h);p=rt.has(h.tagName)||nt.some(E=>h.hasAttribute(E))||x!==null&&!u||h.hasAttribute("data-turn-process-hidden")&&!u||h.matches('.sr-only, .katex-mathml, [aria-hidden="true"]:not(.katex-html)')||y?.display==="none"||y?.visibility==="hidden"||y?.visibility==="collapse",t.set(h,p)}if(p)return!0;if(h===r)break}return!1}function it(e,r){for(let t=e.parentElement;t!==null;t=t.parentElement){if(at.has(t.tagName))return t;for(let h of ot)if(t.hasAttribute(h))return t;if(t===r)break}return r}function lt(e,r){let t=r.createTreeWalker(e,5),h=[],p=[],x=[],u=0,y=null,E=!1,O=null,K=new WeakMap,N=()=>{x.length!==0&&(h.push({text:p.join(""),segments:x,root:O??e}),p=[],x=[],u=0)};for(let V=t.nextNode();V!==null;V=t.nextNode()){if(V.nodeType===1){let D=V;D.tagName==="BR"&&!Se(D,e,K)&&(E=!0);continue}if(V.nodeType!==3)continue;let M=V;if(Se(M,e,K))continue;let b=M.nodeValue??"";if(b==="")continue;let T=it(M,e);x.length>0&&(E||T!==y)&&N(),E=!1,O=T,x.push({node:M,start:u,end:u+b.length}),p.push(b),u+=b.length,y=T}return N(),h}function st(e){let t=e.closest("[data-chat-turn]")?.getAttribute("data-chat-turn");if(t==null)return null;let h=Number.parseInt(t,10);return Number.isFinite(h)?h:null}function ct(e){return e.flags.includes("g")?e:new RegExp(e.source,`${e.flags}g`)}function ut(e,r){let t=e.codePointAt(r);return r+(t!==void 0&&t>65535?2:1)}function dt(e,r){let t=[];r.lastIndex=0;let h=-1;for(;;){let p=r.exec(e);if(p===null||p.index===h||(h=p.index,t.push([p.index,p.index+p[0].length]),p[0].length===0&&(r.lastIndex=ut(e,r.lastIndex)),r.lastIndex>e.length))break}return t}function ft(e,r){for(let t of e)if(t.end>r)return t}function ht(e,r){for(let t=e.length-1;t>=0;t-=1){let h=e[t];if(h!==void 0&&h.start<=r)return h}}function Ae(e,r){return e<0?0:e>r?r:e}function pt(e,r,t,h){let p=ft(r,t),x=ht(r,h);if(p===void 0||x===void 0)return;let u=e.createRange();return u.setStart(p.node,Ae(t-p.start,p.end-p.start)),u.setEnd(x.node,Ae(h-x.start,x.end-x.start)),u}function gt(e){let r=e.getClientRects;if(typeof r!="function")return;let t=r.call(e);return t.length>0?t[0]:void 0}function He(e){let r=e?.ownerDocument??globalThis.document;if(r===void 0)throw new Error("dsh-chat-search: no document to highlight in");let t=r,h=e??t.body,p=[],x=[],u=-1,y=null,E=null;function O(){t.removeEventListener("scroll",N,!0),t.defaultView?.removeEventListener("resize",N),E?.remove(),E=null}function K(){if(E!==null)return E;let b=t.createElement("div");return b.setAttribute(tt,""),b.style.position="fixed",b.style.pointerEvents="none",b.style.zIndex="0",t.body.append(b),E=b,t.addEventListener("scroll",N,{capture:!0,passive:!0}),t.defaultView?.addEventListener("resize",N),b}function N(){let b=y??(u>=0?p[u]:void 0);if(b===void 0){O();return}let T=K(),D=gt(b);T.hidden=D===void 0,D!==void 0&&(T.style.left=`${D.left}px`,T.style.top=`${D.top}px`,T.style.width=`${D.width}px`,T.style.height=`${D.height}px`)}function V(){let b=pe();if(b===null){N();return}let T=y??(u>=0?p[u]:void 0);if(T===void 0){b.registry.delete(te);return}b.registry.set(te,new b.ctor(T))}function M(){let b=pe();b!==null&&b.registry.set(re,new b.ctor(...p))}return{apply(b,T){let D=ct(b),U=[];for(let I of lt(h,t)){let F=st(I.root),C=I.root.closest("[data-chat-node-key]")?.getAttribute("data-chat-node-key")??null;for(let[P,j]of dt(I.text,D)){let _=pt(t,I.segments,P,j);_!==void 0&&U.push({range:_,turn:F,nodeKey:C,text:I.text.slice(P,j)})}}return x=U,p=U.map(I=>I.range),y=null,u=T>=0&&T<p.length?T:-1,M(),V(),{total:p.length,ranges:p,spans:x}},setActive(b){y=null,u=b>=0&&b<p.length?b:-1,V()},setActiveRange(b){y=b,u=-1,V()},spans(){return x},clear(){let b=pe();b!==null&&(b.registry.delete(re),b.registry.delete(te)),O(),p=[],x=[],y=null,u=-1}}}var me="data-chat-search-landed";var mt="data-chat-turn";var bt="[data-conversation-scroll]";function Le(e,r){return e.bottom>r.top&&e.top<r.bottom?e.top-r.top<r.height/2:!1}function yt(e){let r=e.scrollIntoView;return typeof r=="function"?r:null}function vt(e){let r=e.ownerDocument.defaultView;return r!==null&&typeof r.matchMedia=="function"&&r.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}function wt(e){let r=e.ownerDocument.defaultView;if(r===null)return;let t=e.getBoundingClientRect(),h=t.top+t.height/2,p=e.parentElement,x=0;for(;p!==null&&x<8;){let u=r.getComputedStyle(p);if([u.overflowY,u.overflow].some(E=>E==="auto"||E==="scroll")){let E=p.getBoundingClientRect(),O=E.top+E.height/2;p.scrollTop+=h-O}p=p.parentElement,x+=1}}async function xt(e){let r=yt(e);if(r===null){wt(e);return}let t=r.call(e,{behavior:vt(e),block:"center",inline:"nearest"});t!==void 0&&await t}var Et="p,li,pre,td,th,blockquote,h1,h2,h3,h4,h5,h6";function Tt(e){let r=e.startContainer.nodeType===1?e.startContainer:e.startContainer.parentElement;return r===null?null:r.closest(Et)??r.closest(`[${mt}]`)??(r.namespaceURI==="http://www.w3.org/1999/xhtml"?r:null)}function Ce(e={}){let r=e.maxRetries??2,t=e.nextFrame??(n=>{requestAnimationFrame(n)}),h=e.schedule??((n,o)=>setTimeout(n,o)),p=e.cancel??(n=>clearTimeout(n)),x=new Map,u=0,y=new Map;function E(n){typeof n.scrollTo=="function"&&n.scrollTo({top:n.scrollTop,behavior:"instant"})}function O(){u+=1;for(let n of y.keys())E(n);y.clear()}function K(n){let o=x.get(n);o!==void 0&&p(o),n.setAttribute(me,"");let l=h(()=>{x.delete(n),n.removeAttribute(me)},1200);x.set(n,l)}function N(){for(let[n,o]of x)p(o),n.removeAttribute(me);x.clear()}function V(){return globalThis.document}function M(){return e.scrollport!==void 0?e.scrollport():V()?.querySelector(bt)??null}function b(){let n=M();if(n!==null)return n.getBoundingClientRect();let o=V()?.defaultView?.innerHeight??0;return{top:0,bottom:o,height:o}}function T(){return new Promise(n=>{t(()=>n())})}async function D(n,o){for(let l=0;l<40&&o===u;l+=1)if(await T(),o===u&&Le(n.getBoundingClientRect(),b()))return!0;return o===u&&Le(n.getBoundingClientRect(),b())}async function U(n,o){let l=0;for(;o===u&&(await xt(n),o===u);){if(await D(n,o))return{landed:!0,attempts:l};if(l>=r)break;l+=1}return{landed:!1,attempts:l}}async function I(n,o){let l=[],g=n.startContainer.parentElement;for(;g!==null;){if(g.hasAttribute("hidden")){if(g.getAttribute("hidden")!=="until-found")return!1;l.push(g)}g=g.parentElement}l.reverse();for(let s of l){if(o!==u||!s.isConnected)return!1;let i=s.ownerDocument.defaultView?.Event??Event;s.dispatchEvent(new i("beforematch"));for(let v=0;v<40&&s.hasAttribute("hidden")&&o===u;v+=1)await T();if(s.hasAttribute("hidden")||o!==u)return!1;await T()}return n.startContainer.isConnected}function F(n){if(typeof n.getClientRects!="function")return null;for(let o of Array.from(n.getClientRects()))if(o.height>0&&Number.isFinite(o.top))return o;return null}function C(n){let o=[],l=M(),g=n.startContainer.ownerDocument?.defaultView;if(g==null)return o;let s=n.startContainer.parentElement;for(;s!==null;){let i=g.getComputedStyle(s),v=[i.overflowX,i.overflow].some(m=>m==="auto"||m==="scroll")&&s.scrollWidth>s.clientWidth+1,H=[i.overflowY,i.overflow].some(m=>m==="auto"||m==="scroll")&&s.scrollHeight>s.clientHeight+1;if((v||H||s===l&&(s.scrollWidth>s.clientWidth+1||s.scrollHeight>s.clientHeight+1))&&o.push({port:s,x:v,y:H}),s===l)break;s=s.parentElement}return o}function P(n){let o=F(n),l=n.startContainer.ownerDocument?.defaultView;if(o===null||l===null||l===void 0)return null;let g=M(),s=n.startContainer.parentElement;for(;s!==null;){let i=l.getComputedStyle(s);if(["hidden","clip"].includes(i.overflowX)&&s.scrollWidth>s.clientWidth+1){let v=s.getBoundingClientRect();if(o.right>v.right+1||o.left<v.left-1)return s}if(s===g)break;s=s.parentElement}return null}function j(n){let o=M(),l=n.startContainer.parentElement;for(;l!==null;){if(l.matches('[role="button"][aria-expanded="false"][data-disclosure-row], [role="button"][aria-expanded="false"][data-expandable]'))return l;if(l===o)break;l=l.parentElement}return null}function _(n,o,l){let g=n.ownerDocument.createTreeWalker(n,4),s=0;for(let i=g.nextNode();i!==null;i=g.nextNode()){if(i===o)return s+l;s+=(i.nodeValue??"").length}return-1}function J(n,o,l){let g=n.ownerDocument.createTreeWalker(n,4),s=0,i=null;for(let v=g.nextNode();v!==null;v=g.nextNode()){let H=v.nodeValue??"";for(let m=H.indexOf(o);m>=0;m=H.indexOf(o,m+1)){let S=l<0?0:Math.abs(s+m-l),$=n.ownerDocument.createRange();$.setStart(v,m),$.setEnd(v,m+o.length);let B=P($)!==null||v.parentElement?.closest("[hidden]")!==null,q={range:$,distance:S,clipped:B};if((i===null||q.clipped===!1&&i.clipped||q.clipped===i.clipped&&q.distance<i.distance)&&(i=q),l<0&&!B)return q.range}s+=H.length}return i?.clipped===!0?null:i?.range??null}function G(n){let o=n.getAttribute("data-chat-anchor-key");if(o!==null){for(let s of n.ownerDocument.querySelectorAll("[data-chat-anchor-key]"))if(s.getAttribute("data-chat-anchor-key")===o)return s}let l=n.getAttribute("data-chat-node-key"),g=n.getAttribute("data-chat-group-part");if(l===null)return null;for(let s of n.ownerDocument.querySelectorAll("[data-chat-node-key]"))if(s.getAttribute("data-chat-node-key")===l&&s.getAttribute("data-chat-group-part")===g)return s;return null}function ae(n){let o=n.startContainer.ownerDocument?.defaultView,l=M()??n.startContainer.parentElement;if(o==null||l===null)return!1;let g=l;return typeof g.getAnimations!="function"?!1:g.getAnimations({subtree:!0}).some(s=>s.playState==="running")}async function Y(n,o){let l="",g=0;for(let s=0;s<40&&o===u;s+=1){if(!n.startContainer.isConnected)return!1;let i=F(n),v=C(n).map(({port:S})=>[S.scrollTop,S.scrollHeight,S.clientHeight,S.scrollWidth,S.clientWidth].join(":")),H=[i?.top,i?.left,i?.width,i?.height,...v].join("|");if(g=!ae(n)&&H===l?g+1:0,g>=3)return!0;l=H,await T()}return n.startContainer.isConnected}async function oe(n,o){if(P(n)===null)return{range:n,container:null};let l=j(n);if(l===null)return null;let g=l.closest("[data-chat-node-key]")??l.parentElement;if(g===null)return null;let s=n.toString();if(s==="")return null;let i=_(g,n.startContainer,n.startOffset);l.click();for(let v=0;v<40&&o===u;v+=1){await T();let H=G(g);if(H===null)continue;let m=H.querySelector('[role="button"][data-disclosure-row], [role="button"][data-expandable]');if(m?.getAttribute("aria-expanded")==="true"||m===null)break}if(o!==u)return null;for(let v=0;v<40&&o===u;v+=1){let H=G(g);if(H!==null){let m=J(H,s,i);if(m!==null&&m.startContainer.isConnected){if(!await Y(m,o))continue;if(m.startContainer.isConnected)return{range:m,container:g}}}await T()}return null}function ne(n){return n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2}async function k(n,o,l,g){let s=n.ownerDocument.defaultView,i=n.scrollTop,v=n.scrollLeft,H=o-i,m=l-v;if(Math.abs(H)<=1&&Math.abs(m)<=1)return;if(typeof s?.matchMedia=="function"&&s.matchMedia("(prefers-reduced-motion: reduce)").matches||s===null){n.scrollTop=o,n.scrollLeft=l;return}let $=s.performance.now(),B=220;for(;;){if(g!==u)return;let q=Math.min(1,(s.performance.now()-$)/B),ee=ne(q);if(n.scrollTop=i+H*ee,n.scrollLeft=v+m*ee,q>=1)return;await T()}}async function Z(n,o,l){let g=0;for(let s=0;s<10&&l===u;s+=1){if(await T(),await T(),l!==u||!n.startContainer.isConnected)return!1;if(!z(n)&&(g>=2||(g+=1,!await Q(n,o,l))))return!1}return l===u&&n.startContainer.isConnected&&z(n)}function z(n){let o=F(n);if(o===null)return!1;for(let{port:g,x:s,y:i}of C(n)){let v=g.getBoundingClientRect();if(i&&(o.bottom<=v.top||o.top>=v.bottom)||s&&(o.right<=v.left||o.left>=v.right))return!1}let l=P(n);if(l!==null){let g=l.getBoundingClientRect();if(o.right>g.right+1||o.left<g.left-1)return!1}return!0}async function Q(n,o,l){for(let g=0;g<3&&l===u;g+=1){if(!await Y(n,l))return!1;let s=C(n);for(let i of y.keys())s.some(v=>v.port===i)||(E(i),y.delete(i));for(let{port:i,x:v,y:H}of s){if(l!==u)return!1;let m=i.ownerDocument.defaultView?.KeyboardEvent??KeyboardEvent;i.dispatchEvent(new m("keydown",{key:"PageDown",bubbles:!1}));let S=F(n);if(S===null)return!1;let $=i.getBoundingClientRect(),B=H?Math.min(Math.max(0,i.scrollTop+S.top+S.height/2-$.top-i.clientHeight/2),i.scrollHeight-i.clientHeight):i.scrollTop,q=v?Math.min(Math.max(0,i.scrollLeft+S.left+S.width/2-$.left-i.clientWidth/2),i.scrollWidth-i.clientWidth):i.scrollLeft;Math.abs(B-i.scrollTop)>1||Math.abs(q-i.scrollLeft)>1?(y.set(i,l),await k(i,B,q,l),y.get(i)===l&&y.delete(i)):y.has(i)&&(E(i),y.delete(i))}if(l!==u)return!1;if(z(n))return!0}return!1}return{async jumpRange(n){let o=++u,l=await I(n,o);if(o!==u)return{status:"cancelled",attempts:0};if(!l)return{status:"unreachable",attempts:0};let g=await oe(n,o);if(o!==u)return{status:"cancelled",attempts:0};if(g===null)return{status:"unreachable",attempts:0};let s=g.range,i=g.container;if(!s.startContainer.isConnected)return{status:"unreachable",attempts:0};let v=Tt(s);if(v===null||!v.isConnected)return{status:"unreachable",attempts:0};let H=F(s)!==null,m=H?{landed:await Q(s,v,o),attempts:0}:await U(v,o);if(o!==u)return{status:"cancelled",attempts:m.attempts};let S=m.landed&&H?await Z(s,v,o):m.landed;if(o!==u)return{status:"cancelled",attempts:m.attempts};let $=s;if(i!==null){let B=G(i),q=n.toString();if(B!==null&&q!==""){let le=J(B,q,_(B,s.startContainer,s.startOffset));le!==null&&le.startContainer.isConnected&&($=le)}B?.querySelector('[role="button"][data-disclosure-row], [role="button"][data-expandable]')?.getAttribute("aria-expanded")!=="true"&&(S=!1),S&&!z($)&&(S=await Q($,v,o))}return S&&H&&(await T(),await new Promise(B=>setTimeout(B,250)),S=$.startContainer.isConnected&&z($)),S&&K(v),{status:S?"landed":i===null?"failed":"unreachable",attempts:m.attempts,...$===n?{}:{range:$}}},async page(n,o){O();let l=u;if(e.loadThrough===void 0)return"unreachable";try{await e.loadThrough(n)}catch{return l===u?"unreachable":"cancelled"}for(let g=0;g<40&&l===u;g+=1)if(await T(),o?.()??g>=1)return"ready";return l===u?"unreachable":"cancelled"},cancel(){O()},dispose(){O(),N()}}}function ke(e){return`(?<![\\p{L}\\p{N}\\p{M}_])(?:${e})(?![\\p{L}\\p{N}\\p{M}_])`}var Rt="/chat-search/api/search",St=150;function be(e){return e.querySelector("[data-conversation-session]")?.getAttribute("data-conversation-session")??null}function At(e){return e.querySelector('[data-slot="conversation.chat.flow"]')?.parentElement??null}async function Ht(e){let r;try{r=await e.text()}catch{return{kind:"unavailable"}}let t;try{t=r.trim()===""?void 0:JSON.parse(r)}catch{return{kind:"unavailable"}}let h=typeof t=="object"&&t!==null?t:null;if(!e.ok){let p=h?.error;if(typeof p=="string"){let x=h?.message;return{kind:"rejected",message:typeof x=="string"?x:p}}return{kind:"unavailable"}}return h===null||typeof h.total!="number"?{kind:"unavailable"}:{kind:"answer",answer:h}}function Lt(e){return`Invalid pattern: ${e.includes(": ")?e.slice(e.lastIndexOf(": ")+2):e}`}function Me(e={}){let r=globalThis.document;if(r===void 0)throw new Error("dsh-chat-search: no document to mount the panel in");let t=r,h=e.schedule??((a,c)=>setTimeout(a,c)),p=e.cancel??(a=>clearTimeout(a)),x=e.fetch??((a,c)=>fetch(a,c)),u=null,y=null,E=null,O=null,K=null,N=null,V=null,M=null,b="literal",T=!1,D=!1,U=null,I=null,F=0,C=[],P=0,j=0,_=0,J=null,G=!0,ae="",Y=!1,oe=null,ne=null,k=null,Z=null,z="",Q="",n=null,o=!1,l=!1;function g(){return e.transcript!==void 0?e.transcript():At(t)}function s(){let c=globalThis.CSS?.highlights;c!==void 0&&(c.delete(re),c.delete(te))}function i(){let a=g();return(N===null||V!==a)&&(N?.clear(),N=He(a??void 0),V=a),N}function v(){return M===null&&(M=Ce(e.jumper??{})),M}function H(){let a=y?.value??"";if(a.trim()==="")return{error:""};let c=b==="literal"?a.replace(/[.*+?^${}()|[\]\\]/gu,"\\$&"):a,d=D&&b==="literal"?ke(c):c,w=T?"gu":"giu";try{return{pattern:new RegExp(d,w)}}catch(f){return{error:f instanceof Error?f.message:"invalid pattern"}}}function m(){let c=(y?.value.trim()??"")!=="",d=J;if(E!==null){let R=!c||l||o;if(E.hidden=R,E.removeAttribute("data-pending"),!R&&O!==null&&K!==null){let L=j===0&&!Y&&G;E.toggleAttribute("data-chat-search-empty-count",L),O.hidden=L,O.textContent=L?"":String(j===0?0:P+1),L?K.textContent="No results":K.textContent=Y?`/${j}\u2026`:`/${j}`,Y&&E.setAttribute("data-pending","")}}let w=C.length>0||_>0;for(let R of[oe,ne])R!==null&&(R.disabled=!c||!w,R.title=R.disabled?"No matches to step through":R===ne?"Next match (Enter)":"Previous match (Shift+Enter)");if(k===null)return;let f=[];if(Q!==""&&f.push(Q),l&&f.push("Nothing to search here. Open a chat first."),!G&&c&&f.push("Loaded messages only"),d!==null){if(d.unitTruncated===!0&&f.push("Some long messages were only partly searched"),(d.stopReason==="char-budget"||d.stopReason==="time-budget")&&d.totalChars>0){let W=Math.round(d.scannedChars/d.totalChars*100);f.push(`Partial results (${W}% of conversation searched)`)}d.stopReason==="event-hit-cap"&&f.push("One message has more matches than listed"),d.total>_&&f.push(`${d.total-_} matches in older messages`);let L=d.hits?.length??0;d.total>L&&f.push(`${d.total-L} matches are past the listing limit`)}if(z!==""){k.hidden=!1,k.setAttribute("data-tone","error"),k.setAttribute("role","alert"),k.textContent=z,k.removeAttribute("title");return}k.setAttribute("data-tone","note"),k.setAttribute("role","status"),k.hidden=f.length===0,k.textContent=f[0]??"",f.length>1?k.title=f.join(`
`):k.removeAttribute("title")}function S(a){z=a,m()}function $(a){let c=a.getClientRects;if(typeof c!="function")return!0;let d=Array.from(c.call(a)).filter(R=>R.height>0);if(d.length===0)return!1;let w=t.querySelector("[data-conversation-scroll]");if(w===null)return!0;let f=w.getBoundingClientRect();return d.some(R=>R.bottom>f.top&&R.top<f.bottom)}async function B(a,c){let d=await v().jumpRange(a);if(c!==F||d.status==="cancelled")return null;if(d.status==="landed"){z="",i().setActiveRange(d.range??a),m();let w=d.range??a;if(await new Promise(f=>setTimeout(f,600)),!$(w))return S("This match is inside a collapsed step the host closed again"),{...d,status:"failed"}}else S(d.status==="unreachable"?"Can't reveal this match":"Couldn't scroll to this match");return d}async function q(){let a=F,c=H();if("error"in c){o=!0,y?.setAttribute("aria-invalid","true"),S(Lt(c.error)),i().clear(),C=[],j=0,_=0,J=null,m();return}if(z="",Q="",o=!1,y?.removeAttribute("aria-invalid"),l=g()===null,l){N?.clear(),C=[],j=0,_=0,J=null,G=!0,m();return}let d=i().apply(c.pattern,0);C=[],P=0,_=d.total,j=d.total,J=null,G=!0,m();let w=e.sessionId?.()??be(t);if(w===null){C=[],G=!1,m();return}I?.abort(),Y=!0,m();let f=new AbortController;I=f;try{let R=await x(Rt,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionId:w,pattern:y?.value??"",mode:b,caseSensitive:T,wholeWord:D,maxHits:5e3}),signal:f.signal});if(f.signal.aborted)return;let L=await Ht(R);if(f.signal.aborted)return;if(L.kind==="unavailable"){C=[],G=!1,J=null,m();return}if(L.kind==="rejected"){S(L.message),C=[],G=!1,J=null,m();return}let W=L.answer;if(W.degraded===!0){C=[],G=!1,J=null,m();return}C=W.hits??[],P=0,j=W.total,J=W,G=!0,m();let X=C[0];X===void 0||typeof X.text!="string"?i().setActiveRange(null):we(X,0,c.pattern,a)}catch(R){if(f.signal.aborted)return;S("Search request failed"),k!==null&&R instanceof Error&&(k.title=R.message)}finally{I===f&&(I=null),f.signal.aborted||(Y=!1,m())}}function ee(){F+=1,M?.cancel(),I?.abort(),I=null,Y=!1,U!==null&&p(U),U=h(()=>{U=null,q()},St)}function le(a,c){return a.find(d=>d.range.startContainer===c.startContainer&&d.range.startOffset===c.startOffset&&d.range.endContainer===c.endContainer&&d.range.endOffset===c.endOffset)??null}function ve(a,c){if(typeof a.text!="string")return null;let d=L=>L.text===a.text&&(a.nodeKey===void 0?a.turn!==null&&L.nodeKey===void 0&&L.turn===a.turn:L.nodeKey===a.nodeKey),w=i().spans().filter(L=>L.text===a.text&&(a.nodeKey===void 0?a.turn!==null&&L.turn===a.turn:L.nodeKey===a.nodeKey)),f=C.filter(d);if(w.length===0||w.length!==f.length||a.nodeKey===void 0&&w.length!==1)return null;let R=C.slice(0,c).filter(d).length;return w[R]??null}async function we(a,c,d,w){let f=ve(a,c);if(i().setActiveRange(f?.range??null),Q=f===null?"Looking for this match in loaded messages":"",m(),f===null){let W=await v().page(a.seq,()=>{let X=g();return X===null||typeof a.text!="string"?!1:a.nodeKey===void 0?X.textContent?.includes(a.text)===!0:[...X.querySelectorAll("[data-chat-node-key]")].some(Re=>Re.getAttribute("data-chat-node-key")===a.nodeKey&&Re.textContent?.includes(a.text)===!0)});if(w!==F||W==="cancelled")return;W==="ready"&&(_=i().apply(d,-1).total,f=ve(a,c))}if(w!==F)return;if(f===null){Q="Can't locate this match in the rendered conversation",z="",m();return}Q="",i().setActiveRange(f.range),m();let R=await B(f.range,w);if(R?.range===void 0||w!==F)return;_=i().apply(d,-1).total,R.range.startContainer.isConnected&&i().setActiveRange(R.range)}async function se(a){let c=H();if("error"in c)return;let d=++F;if(Y&&(I?.abort(),I=null,Y=!1,G=!1),C.length===0){if(_===0)return;P=(P+a+_)%_;let R=i().spans()[P]??null;if(Q=R===null?"This match is inside a collapsed step":"",i().setActiveRange(R?.range??null),m(),R!==null){let L=await B(R.range,d);if(L?.range!==void 0&&d===F){let W=i().apply(c.pattern,-1);_=W.total,G||(j=W.total);let X=le(W.spans,L.range);P=X===null?P:W.spans.indexOf(X),i().setActiveRange(X?.range??L.range),m()}}return}P=(P+a+C.length)%C.length;let w=P,f=C[w];f!==void 0&&await we(f,w,c.pattern,d)}function We(){let a=t.createElement("div");u=a,a.setAttribute("data-chat-search-panel",""),a.setAttribute("role","search"),a.setAttribute("aria-label","Find in conversation"),a.setAttribute("data-page-keys","bare"),a.addEventListener("keydown",f=>{f.key==="Escape"&&(f.preventDefault(),f.stopPropagation(),ce())});let c=t.createElement("div");c.setAttribute("data-chat-search-row","");let d=t.createElement("div");d.setAttribute("data-chat-search-field",""),y=t.createElement("input"),y.type="search",y.setAttribute("data-chat-search-input",""),y.setAttribute("data-page-keys","bare"),y.setAttribute("aria-label","Search this conversation"),y.setAttribute("placeholder","Search this conversation"),y.addEventListener("input",()=>{ae=y?.value??"",ee()}),y.addEventListener("keydown",f=>{f.key==="Enter"&&(f.preventDefault(),se(f.shiftKey?-1:1))}),d.append(y,de(".*","Use regular expression",()=>b==="regex",()=>{b=b==="regex"?"literal":"regex",ee()}),de("Aa","Match case",()=>T,()=>{T=!T,ee()}),de("ab","Match whole word",()=>D,()=>{D=!D,ee()})),Z!==null&&b==="regex"&&(Z.disabled=!0,Z.title="Whole word applies to plain-text search only"),E=t.createElement("span"),E.setAttribute("data-chat-search-count",""),E.setAttribute("aria-live","polite"),E.setAttribute("aria-atomic","true"),O=t.createElement("span"),O.setAttribute("data-chat-search-current",""),K=t.createElement("span"),K.setAttribute("data-chat-search-total",""),E.append(O,K),E.hidden=!0,oe=xe("Previous match (Shift+Enter)","M 10 3 L 5 8 L 10 13",()=>{se(-1)}),ne=xe("Next match (Enter)","M 6 3 L 11 8 L 6 13",()=>{se(1)}),oe.setAttribute("data-chat-search-nav","previous"),ne.setAttribute("data-chat-search-nav","next");let w=t.createElement("button");return w.type="button",w.setAttribute("data-chat-search-close",""),w.setAttribute("aria-label","Close search"),w.title="Close (Esc)",w.append(Ee("M 4 4 L 12 12 M 12 4 L 4 12")),w.addEventListener("click",()=>ce()),c.append(d,E,oe,ne,w),k=t.createElement("div"),k.setAttribute("data-chat-search-status",""),k.setAttribute("data-tone","note"),k.hidden=!0,a.append(c,k),a}function de(a,c,d,w){let f=t.createElement("button");return f.type="button",f.setAttribute("data-chat-search-toggle",""),f.textContent=a,f.setAttribute("aria-label",c),f.title=c,f.setAttribute("aria-pressed",String(d())),f.addEventListener("click",()=>{w(),f.setAttribute("aria-pressed",String(d())),Z?.toggleAttribute("disabled",b==="regex"),Z!==null&&(Z.title=b==="regex"?"Whole word applies to plain-text search only":"Match whole word")}),a==="ab"&&(Z=f),f}function xe(a,c,d){let w=t.createElement("button");return w.type="button",w.setAttribute("aria-label",a),w.title=a,w.append(Ee(c)),w.addEventListener("click",d),w}function Ee(a){let c=t.createElementNS("http://www.w3.org/2000/svg","svg");c.setAttribute("aria-hidden","true"),c.setAttribute("viewBox","0 0 16 16"),c.setAttribute("width","16"),c.setAttribute("height","16"),c.setAttribute("fill","none"),c.setAttribute("stroke","currentColor"),c.setAttribute("stroke-width","1.6"),c.setAttribute("stroke-linecap","round");let d=t.createElementNS("http://www.w3.org/2000/svg","path");return d.setAttribute("d",a),c.append(d),c}function fe(){if(u===null)return;let a=t.querySelector("[data-conversation-header-corner]")??t.querySelector("[data-conversation-header]"),c=16;if(a===null){u.style.top=`${c}px`,u.style.right=`${c}px`;return}let d=a.getBoundingClientRect();u.style.top=`${Math.round(d.bottom+c/2)}px`,u.style.right=`${Math.max(c,Math.round(t.defaultView?.innerWidth??0)-d.right)}px`}function Ue(){if(u!==null){y?.focus(),y?.select();return}let a=t.activeElement;n=a!==null&&typeof a.focus=="function"?a:null;let c=We();if((e.host?.()??t.body).append(c),fe(),t.defaultView?.addEventListener("resize",fe),y!==null){let w=ae===""?ze():"";w!==""&&(ae=w),y.value=ae,y.focus(),y.select(),ae.trim()!==""&&ee()}Te(!0)}function ze(){let a=g(),c=t.defaultView?.getSelection?.();if(a===null||c===null||c===void 0||c.rangeCount===0)return"";let d=c.getRangeAt(0);return a.contains(d.commonAncestorContainer)?(c.toString().split(`
`)[0]?.trim()??"").slice(0,120):""}function Te(a){t.querySelector("[data-chat-search-trigger]")?.setAttribute("aria-expanded",String(a))}function ce(){F+=1,M?.dispose(),M=null,U!==null&&(p(U),U=null),I?.abort(),I=null,t.defaultView?.removeEventListener("resize",fe),N?.clear(),s(),u?.remove(),u=null,y=null,E=null,O=null,K=null,k=null,oe=null,ne=null,Z=null,z="",o=!1,Y=!1,C=[],P=0,j=0,_=0,J=null,G=!0,l=!1,Te(!1);let a=n;if(n=null,a!==null&&a.isConnected){a.focus();return}t.querySelector("[data-chat-search-trigger]")?.focus()}return{open:Ue,close:ce,isOpen:()=>u!==null,step(a){se(a)},dispose(){ce(),M?.dispose(),N=null,M=null}}}var Ie="dsh-chat-search",Oe="data-plugin-css",A="data-chat-search-panel",Ct=`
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

[${A}] {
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

[${A}] [data-chat-search-row] {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* The input and its three toggles share one bordered box, so the row reads as a
   single field with controls inside it rather than four unrelated widgets. */
[${A}] [data-chat-search-field] {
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

[${A}] [data-chat-search-field]:focus-within {
  border-color: var(--dsw-alias-state-business-primary, #3b82f6);
  outline: 2px solid color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 22%, transparent);
  outline-offset: -1px;
}

[${A}] [data-chat-search-input] {
  flex: 1 1 auto;
  min-width: 0;
  padding: 2px 2px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
}

[${A}] [data-chat-search-input]:focus {
  outline: none;
}

[${A}] [data-chat-search-input][aria-invalid="true"] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

[${A}] [data-chat-search-toggle] {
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

[${A}] [data-chat-search-toggle]:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.04));
}

[${A}] [data-chat-search-toggle][aria-pressed="true"] {
  border-color: color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 45%, transparent);
  background: color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, #3b82f6);
}

[${A}] [data-chat-search-toggle]:disabled {
  opacity: 0.4;
  cursor: default;
}

[${A}] [data-chat-search-count] {
  flex: none;
  min-width: 5ch;
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* Position first, total second: the reader is tracking a location, and the
   denominator is stable context. */
[${A}] [data-chat-search-current] {
  font-size: 13px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, inherit);
}

[${A}] [data-chat-search-total] {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${A}] [data-chat-search-count][data-pending] {
  opacity: 0.55;
}

[${A}] [data-chat-search-count][data-chat-search-empty-count] {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${A}] [data-chat-search-nav],
[${A}] [data-chat-search-close] {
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

[${A}] [data-chat-search-nav]:hover,
[${A}] [data-chat-search-close]:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, inherit);
}

[${A}] [data-chat-search-nav]:focus-visible,
[${A}] [data-chat-search-close]:focus-visible,
[${A}] [data-chat-search-toggle]:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #3b82f6);
  outline-offset: -1px;
}

[${A}] [data-chat-search-nav]:disabled {
  opacity: 0.35;
  cursor: default;
}

[${A}] [data-chat-search-nav] > svg,
[${A}] [data-chat-search-close] > svg {
  display: block;
}

[${A}] [data-chat-search-status] {
  padding: 0 2px;
  font-size: 12px;
  line-height: 16px;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
}

[${A}] [data-chat-search-status][data-tone="error"] {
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

::highlight(${re}) {
  background-color: var(${ge.all}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 32%, transparent));
}

/* The current match is the one the reader is looking for, so it gets an opaque
   fill and an explicit text colour. A translucent amber over light body text
   made the active hit the hardest thing in the panel to read in a dark theme,
   and a 32%-vs-72% difference is too small to rank hits at this type size. */
::highlight(${te}) {
  background-color: var(${ge.active}, var(--dsw-alias-state-warn-primary, #f59e0b));
  color: var(--dsw-alias-label-inverse, #1b1b1f);
}
`;function De(e){let r=`style[${Oe}="${Ie}"]`;if(e.querySelector(r)!==null)return()=>{};let t=e.createElement("style");return t.setAttribute(Oe,Ie),t.textContent=Ct,e.head.append(t),()=>t.remove()}var ie=require("react/jsx-runtime");function Pe({open:e}){let r=/Mac|iPhone|iPad/u.test(navigator.userAgent)?"\u2318F":"Ctrl+F";return(0,ie.jsx)("button",{type:"button","data-chat-search-trigger":"","aria-label":"Search this conversation","aria-expanded":"false",title:`Search this conversation (${r})`,onClick:e,children:(0,ie.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",children:[(0,ie.jsx)("circle",{cx:"7",cy:"7",r:"4.25"}),(0,ie.jsx)("path",{d:"M10.2 10.2 13.5 13.5"})]})})}var kt="dsh-chat-search",_e="chat-search.open",$e="chat-search.next",Ne="chat-search.prev",ye="conversation.session.header.utilities",Fe="chat-search",Be=80,Mt=["desktop:macos","desktop:windows","desktop:linux","web:macos","web:windows","web:linux"],It=Object.freeze({open:{code:"KeyF",modifiers:["primary"]},next:{code:"KeyG",modifiers:["primary"]},previous:{code:"KeyG",modifiers:["primary","shift"]}}),Ot=Object.freeze({open:_e,next:$e,previous:Ne});function Dt(e){return Object.freeze(Object.fromEntries(Mt.map(r=>[r,It[e]])))}var Pt=Object.freeze(["search conversation","find in chat","regex search"]);function Ve(e,r,t="open"){return{id:Ot[t],label:r,aliases:Pt,defaults:Dt(t),regions:["page"],modals:[],resolve:h=>h.modal!==null?{status:"pass"}:{status:"handled",run:e}}}function ue(e,r,t,h="open"){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Ve(r,t,h))}catch{return()=>{}}}var _t="data-chat-search-overlay";function Ge(e){let t=globalThis.CSS?.highlights;t!==void 0&&(t.delete(re),t.delete(te));for(let h of e.querySelectorAll(`[${_t}]`))h.remove()}function qe(e,r){let t;try{t=e.get?.("sessions")??e.sessions}catch{t=e.sessions}return t===void 0||typeof t.binding!="function"?{}:{loadThrough:async h=>{let p=be(r);if(p===null)throw new Error("dsh-chat-search: no session to page");let x=t.binding?.(p)?.session;if(x?.loadThrough===void 0)throw new Error("dsh-chat-search: history paging unavailable");await x.loadThrough(h)}}}function je(e){let r=globalThis.document;if(r===void 0)return;let t=Me({jumper:qe(e,r)}),h=()=>t.open(),p=()=>"Search this conversation";e.effect?.(()=>De(r),"dsh-chat-search: stylesheet"),e.effect?.(()=>ue(e.shortcuts,h,p),"dsh-chat-search: shortcut"),e.effect?.(()=>ue(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(1)},()=>"Next match","next"),"dsh-chat-search: next shortcut"),e.effect?.(()=>ue(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(-1)},()=>"Previous match","previous"),"dsh-chat-search: previous shortcut"),e.effect?.(()=>()=>t.dispose(),"dsh-chat-search: panel"),e.effect?.(()=>()=>Ge(r),"dsh-chat-search: paint layers");let x=e.slots;x!==void 0&&x.inject(ye,()=>x.register({name:ye,id:Fe,order:Be,inject:()=>({open:h})},Pe))}var Ke={name:"dsh-chat-search",inject:["shortcuts","slots"],apply(e){return je(e),()=>{}}},$t=Ke;

    return module.exports.default ?? module.exports;
  }
});
