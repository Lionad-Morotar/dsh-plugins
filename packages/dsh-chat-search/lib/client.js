window.__ModuleLoader__.load({
  id: "dsh-chat-search",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var he=Object.defineProperty;var Je=Object.getOwnPropertyDescriptor;var Ye=Object.getOwnPropertyNames;var Xe=Object.prototype.hasOwnProperty;var Qe=(e,r)=>{for(var t in r)he(e,t,{get:r[t],enumerable:!0})},Ze=(e,r,t,f)=>{if(r&&typeof r=="object"||typeof r=="function")for(let p of Ye(r))!Xe.call(e,p)&&p!==t&&he(e,p,{get:()=>r[p],enumerable:!(f=Je(r,p))||f.enumerable});return e};var et=e=>Ze(he({},"__esModule",{value:!0}),e);var Nt={};Qe(Nt,{COMMAND_ID:()=>Pe,NEXT_COMMAND_ID:()=>_e,PREV_COMMAND_ID:()=>$e,TRIGGER_ID:()=>Ne,TRIGGER_ORDER:()=>Fe,TRIGGER_SLOT:()=>be,apply:()=>je,clearPaintLayers:()=>Ve,clientPlugin:()=>qe,commandSpec:()=>Be,default:()=>$t,jumperDeps:()=>Ge,name:()=>kt,registerCommand:()=>ce});module.exports=et(Nt);var te="chat-search-all",Z="chat-search-active";var tt="data-chat-search-overlay";var pe={all:"--dsh-chat-search-all",active:"--dsh-chat-search-active"},nt=["data-text-interaction-exclude","data-chat-search-panel"],rt=new Set(["SCRIPT","STYLE","NOSCRIPT"]),at=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DD","DETAILS","DIALOG","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HGROUP","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","SUMMARY","TABLE","TBODY","TD","TFOOT","TH","THEAD","TR","UL"]),ot=["data-chat-anchor-key","data-chat-node-key","data-chat-turn"];function fe(){let e=globalThis,r=e.CSS?.highlights,t=e.Highlight;return r===void 0||typeof t!="function"?null:{registry:r,ctor:t}}function Re(e,r,t){for(let f=e.parentElement;f!==null;f=f.parentElement){let p=t.get(f);if(p===void 0){let w=f.getAttribute("hidden"),d=w==="until-found",y=f.ownerDocument.defaultView?.getComputedStyle(f);p=rt.has(f.tagName)||nt.some(x=>f.hasAttribute(x))||w!==null&&!d||f.hasAttribute("data-turn-process-hidden")&&!d||f.matches('.sr-only, .katex-mathml, [aria-hidden="true"]:not(.katex-html)')||y?.display==="none"||y?.visibility==="hidden"||y?.visibility==="collapse",t.set(f,p)}if(p)return!0;if(f===r)break}return!1}function it(e,r){for(let t=e.parentElement;t!==null;t=t.parentElement){if(at.has(t.tagName))return t;for(let f of ot)if(t.hasAttribute(f))return t;if(t===r)break}return r}function lt(e,r){let t=r.createTreeWalker(e,5),f=[],p=[],w=[],d=0,y=null,x=!1,O=null,j=new WeakMap,_=()=>{w.length!==0&&(f.push({text:p.join(""),segments:w,root:O??e}),p=[],w=[],d=0)};for(let F=t.nextNode();F!==null;F=t.nextNode()){if(F.nodeType===1){let D=F;D.tagName==="BR"&&!Re(D,e,j)&&(x=!0);continue}if(F.nodeType!==3)continue;let M=F;if(Re(M,e,j))continue;let b=M.nodeValue??"";if(b==="")continue;let T=it(M,e);w.length>0&&(x||T!==y)&&_(),x=!1,O=T,w.push({node:M,start:d,end:d+b.length}),p.push(b),d+=b.length,y=T}return _(),f}function st(e){let t=e.closest("[data-chat-turn]")?.getAttribute("data-chat-turn");if(t==null)return null;let f=Number.parseInt(t,10);return Number.isFinite(f)?f:null}function ct(e){return e.flags.includes("g")?e:new RegExp(e.source,`${e.flags}g`)}function ut(e,r){let t=e.codePointAt(r);return r+(t!==void 0&&t>65535?2:1)}function dt(e,r){let t=[];r.lastIndex=0;let f=-1;for(;;){let p=r.exec(e);if(p===null||p.index===f||(f=p.index,t.push([p.index,p.index+p[0].length]),p[0].length===0&&(r.lastIndex=ut(e,r.lastIndex)),r.lastIndex>e.length))break}return t}function ht(e,r){for(let t of e)if(t.end>r)return t}function ft(e,r){for(let t=e.length-1;t>=0;t-=1){let f=e[t];if(f!==void 0&&f.start<=r)return f}}function Se(e,r){return e<0?0:e>r?r:e}function pt(e,r,t,f){let p=ht(r,t),w=ft(r,f);if(p===void 0||w===void 0)return;let d=e.createRange();return d.setStart(p.node,Se(t-p.start,p.end-p.start)),d.setEnd(w.node,Se(f-w.start,w.end-w.start)),d}function gt(e){let r=e.getClientRects;if(typeof r!="function")return;let t=r.call(e);return t.length>0?t[0]:void 0}function Ae(e){let r=e?.ownerDocument??globalThis.document;if(r===void 0)throw new Error("dsh-chat-search: no document to highlight in");let t=r,f=e??t.body,p=[],w=[],d=-1,y=null,x=null;function O(){t.removeEventListener("scroll",_,!0),t.defaultView?.removeEventListener("resize",_),x?.remove(),x=null}function j(){if(x!==null)return x;let b=t.createElement("div");return b.setAttribute(tt,""),b.style.position="fixed",b.style.pointerEvents="none",b.style.zIndex="0",t.body.append(b),x=b,t.addEventListener("scroll",_,{capture:!0,passive:!0}),t.defaultView?.addEventListener("resize",_),b}function _(){let b=y??(d>=0?p[d]:void 0);if(b===void 0){O();return}let T=j(),D=gt(b);T.hidden=D===void 0,D!==void 0&&(T.style.left=`${D.left}px`,T.style.top=`${D.top}px`,T.style.width=`${D.width}px`,T.style.height=`${D.height}px`)}function F(){let b=fe();if(b===null){_();return}let T=y??(d>=0?p[d]:void 0);if(T===void 0){b.registry.delete(Z);return}b.registry.set(Z,new b.ctor(T))}function M(){let b=fe();b!==null&&b.registry.set(te,new b.ctor(...p))}return{apply(b,T){let D=ct(b),W=[];for(let I of lt(f,t)){let N=st(I.root),C=I.root.closest("[data-chat-node-key]")?.getAttribute("data-chat-node-key")??null;for(let[P,B]of dt(I.text,D)){let $=pt(t,I.segments,P,B);$!==void 0&&W.push({range:$,turn:N,nodeKey:C,text:I.text.slice(P,B)})}}return w=W,p=W.map(I=>I.range),y=null,d=T>=0&&T<p.length?T:-1,M(),F(),{total:p.length,ranges:p,spans:w}},setActive(b){y=null,d=b>=0&&b<p.length?b:-1,F()},setActiveRange(b){y=b,d=-1,F()},spans(){return w},clear(){let b=fe();b!==null&&(b.registry.delete(te),b.registry.delete(Z)),O(),p=[],w=[],y=null,d=-1}}}var ge="data-chat-search-landed";var mt="data-chat-turn";var bt="[data-conversation-scroll]";function He(e,r){return e.bottom>r.top&&e.top<r.bottom?e.top-r.top<r.height/2:!1}function yt(e){let r=e.scrollIntoView;return typeof r=="function"?r:null}function vt(e){let r=e.ownerDocument.defaultView;return r!==null&&typeof r.matchMedia=="function"&&r.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}function wt(e){let r=e.ownerDocument.defaultView;if(r===null)return;let t=e.getBoundingClientRect(),f=t.top+t.height/2,p=e.parentElement,w=0;for(;p!==null&&w<8;){let d=r.getComputedStyle(p);if([d.overflowY,d.overflow].some(x=>x==="auto"||x==="scroll")){let x=p.getBoundingClientRect(),O=x.top+x.height/2;p.scrollTop+=f-O}p=p.parentElement,w+=1}}async function xt(e){let r=yt(e);if(r===null){wt(e);return}let t=r.call(e,{behavior:vt(e),block:"center",inline:"nearest"});t!==void 0&&await t}var Et="p,li,pre,td,th,blockquote,h1,h2,h3,h4,h5,h6";function Tt(e){let r=e.startContainer.nodeType===1?e.startContainer:e.startContainer.parentElement;return r===null?null:r.closest(Et)??r.closest(`[${mt}]`)??(r.namespaceURI==="http://www.w3.org/1999/xhtml"?r:null)}function Le(e={}){let r=e.maxRetries??2,t=e.nextFrame??(n=>{requestAnimationFrame(n)}),f=e.schedule??((n,o)=>setTimeout(n,o)),p=e.cancel??(n=>clearTimeout(n)),w=new Map,d=0,y=new Map;function x(n){typeof n.scrollTo=="function"&&n.scrollTo({top:n.scrollTop,behavior:"instant"})}function O(){d+=1;for(let n of y.keys())x(n);y.clear()}function j(n){let o=w.get(n);o!==void 0&&p(o),n.setAttribute(ge,"");let l=f(()=>{w.delete(n),n.removeAttribute(ge)},1200);w.set(n,l)}function _(){for(let[n,o]of w)p(o),n.removeAttribute(ge);w.clear()}function F(){return globalThis.document}function M(){return e.scrollport!==void 0?e.scrollport():F()?.querySelector(bt)??null}function b(){let n=M();if(n!==null)return n.getBoundingClientRect();let o=F()?.defaultView?.innerHeight??0;return{top:0,bottom:o,height:o}}function T(){return new Promise(n=>{t(()=>n())})}async function D(n,o){for(let l=0;l<40&&o===d;l+=1)if(await T(),o===d&&He(n.getBoundingClientRect(),b()))return!0;return o===d&&He(n.getBoundingClientRect(),b())}async function W(n,o){let l=0;for(;o===d&&(await xt(n),o===d);){if(await D(n,o))return{landed:!0,attempts:l};if(l>=r)break;l+=1}return{landed:!1,attempts:l}}async function I(n,o){let l=[],g=n.startContainer.parentElement;for(;g!==null;){if(g.hasAttribute("hidden")){if(g.getAttribute("hidden")!=="until-found")return!1;l.push(g)}g=g.parentElement}l.reverse();for(let i of l){if(o!==d||!i.isConnected)return!1;let c=i.ownerDocument.defaultView?.Event??Event;i.dispatchEvent(new c("beforematch"));for(let m=0;m<40&&i.hasAttribute("hidden")&&o===d;m+=1)await T();if(i.hasAttribute("hidden")||o!==d)return!1;await T()}return n.startContainer.isConnected}function N(n){if(typeof n.getClientRects!="function")return null;for(let o of Array.from(n.getClientRects()))if(o.height>0&&Number.isFinite(o.top))return o;return null}function C(n){let o=[],l=M(),g=n.startContainer.ownerDocument?.defaultView;if(g==null)return o;let i=n.startContainer.parentElement;for(;i!==null;){let c=g.getComputedStyle(i),m=[c.overflowX,c.overflow].some(R=>R==="auto"||R==="scroll")&&i.scrollWidth>i.clientWidth+1,A=[c.overflowY,c.overflow].some(R=>R==="auto"||R==="scroll")&&i.scrollHeight>i.clientHeight+1;if((m||A||i===l&&(i.scrollWidth>i.clientWidth+1||i.scrollHeight>i.clientHeight+1))&&o.push({port:i,x:m,y:A}),i===l)break;i=i.parentElement}return o}function P(n){let o=N(n),l=n.startContainer.ownerDocument?.defaultView;if(o===null||l===null||l===void 0)return null;let g=M(),i=n.startContainer.parentElement;for(;i!==null;){let c=l.getComputedStyle(i);if(["hidden","clip"].includes(c.overflowX)&&i.scrollWidth>i.clientWidth+1){let m=i.getBoundingClientRect();if(o.right>m.right+1||o.left<m.left-1)return i}if(i===g)break;i=i.parentElement}return null}function B(n){let o=M(),l=n.startContainer.parentElement;for(;l!==null;){if(l.matches('[role="button"][aria-expanded="false"][data-disclosure-row], [role="button"][aria-expanded="false"][data-expandable]'))return l;if(l===o)break;l=l.parentElement}return null}function $(n,o,l){let g=n.ownerDocument.createTreeWalker(n,4),i=0;for(let c=g.nextNode();c!==null;c=g.nextNode()){if(c===o)return i+l;i+=(c.nodeValue??"").length}return-1}function J(n,o,l){let g=n.ownerDocument.createTreeWalker(n,4),i=0,c=null;for(let m=g.nextNode();m!==null;m=g.nextNode()){let A=m.nodeValue??"";for(let R=A.indexOf(o);R>=0;R=A.indexOf(o,R+1)){let E=l<0?0:Math.abs(i+R-l),G=n.ownerDocument.createRange();G.setStart(m,R),G.setEnd(m,R+o.length);let Q=P(G)!==null||m.parentElement?.closest("[hidden]")!==null,q={range:G,distance:E,clipped:Q};if((c===null||q.clipped===!1&&c.clipped||q.clipped===c.clipped&&q.distance<c.distance)&&(c=q),l<0&&!Q)return q.range}i+=A.length}return c?.clipped===!0?null:c?.range??null}function V(n){let o=n.getAttribute("data-chat-anchor-key");if(o!==null){for(let i of n.ownerDocument.querySelectorAll("[data-chat-anchor-key]"))if(i.getAttribute("data-chat-anchor-key")===o)return i}let l=n.getAttribute("data-chat-node-key"),g=n.getAttribute("data-chat-group-part");if(l===null)return null;for(let i of n.ownerDocument.querySelectorAll("[data-chat-node-key]"))if(i.getAttribute("data-chat-node-key")===l&&i.getAttribute("data-chat-group-part")===g)return i;return null}function ne(n){let o=n.startContainer.ownerDocument?.defaultView,l=M()??n.startContainer.parentElement;if(o==null||l===null)return!1;let g=l;return typeof g.getAnimations!="function"?!1:g.getAnimations({subtree:!0}).some(i=>i.playState==="running")}async function U(n,o){let l="",g=0;for(let i=0;i<40&&o===d;i+=1){if(!n.startContainer.isConnected)return!1;let c=N(n),m=C(n).map(({port:E})=>[E.scrollTop,E.scrollHeight,E.clientHeight,E.scrollWidth,E.clientWidth].join(":")),A=[c?.top,c?.left,c?.width,c?.height,...m].join("|");if(g=!ne(n)&&A===l?g+1:0,g>=3)return!0;l=A,await T()}return n.startContainer.isConnected}async function re(n,o){if(P(n)===null)return n;let l=B(n);if(l===null)return null;let g=l.closest("[data-chat-node-key]")??l.parentElement;if(g===null)return null;let i=n.toString();if(i==="")return null;let c=$(g,n.startContainer,n.startOffset);l.click();for(let m=0;m<40&&o===d;m+=1){await T();let A=V(g);if(A===null)continue;let R=A.querySelector('[role="button"][data-disclosure-row], [role="button"][data-expandable]');if(R?.getAttribute("aria-expanded")==="true"||R===null)break}if(o!==d)return null;for(let m=0;m<40&&o===d;m+=1){let A=V(g);if(A!==null){let R=J(A,i,c);if(R!==null&&R.startContainer.isConnected){if(!await U(R,o))continue;if(R.startContainer.isConnected)return R}}await T()}return null}function ee(n){return n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2}async function k(n,o,l,g){let i=n.ownerDocument.defaultView,c=n.scrollTop,m=n.scrollLeft,A=o-c,R=l-m;if(Math.abs(A)<=1&&Math.abs(R)<=1)return;if(typeof i?.matchMedia=="function"&&i.matchMedia("(prefers-reduced-motion: reduce)").matches||i===null){n.scrollTop=o,n.scrollLeft=l;return}let G=i.performance.now(),Q=220;for(;;){if(g!==d)return;let q=Math.min(1,(i.performance.now()-G)/Q),ie=ee(q);if(n.scrollTop=c+A*ie,n.scrollLeft=m+R*ie,q>=1)return;await T()}}function Y(n){let o=N(n);if(o===null)return!1;for(let{port:g,x:i,y:c}of C(n)){let m=g.getBoundingClientRect();if(c&&(o.bottom<=m.top||o.top>=m.bottom)||i&&(o.right<=m.left||o.left>=m.right))return!1}let l=P(n);if(l!==null){let g=l.getBoundingClientRect();if(o.right>g.right+1||o.left<g.left-1)return!1}return!0}async function X(n,o,l){for(let g=0;g<3&&l===d;g+=1){if(!await U(n,l))return!1;let i=C(n);for(let c of y.keys())i.some(m=>m.port===c)||(x(c),y.delete(c));for(let{port:c,x:m,y:A}of i){if(l!==d)return!1;let R=c.ownerDocument.defaultView?.KeyboardEvent??KeyboardEvent;c.dispatchEvent(new R("keydown",{key:"PageDown",bubbles:!1}));let E=N(n);if(E===null)return!1;let G=c.getBoundingClientRect(),Q=A?Math.min(Math.max(0,c.scrollTop+E.top+E.height/2-G.top-c.clientHeight/2),c.scrollHeight-c.clientHeight):c.scrollTop,q=m?Math.min(Math.max(0,c.scrollLeft+E.left+E.width/2-G.left-c.clientWidth/2),c.scrollWidth-c.clientWidth):c.scrollLeft;Math.abs(Q-c.scrollTop)>1||Math.abs(q-c.scrollLeft)>1?(y.set(c,l),await k(c,Q,q,l),y.get(c)===l&&y.delete(c)):y.has(c)&&(x(c),y.delete(c))}if(l!==d)return!1;if(Y(n))return!0}return!1}return{async jumpRange(n){let o=++d,l=await I(n,o);if(o!==d)return{status:"cancelled",attempts:0};if(!l)return{status:"unreachable",attempts:0};let g=await re(n,o);if(o!==d)return{status:"cancelled",attempts:0};if(g===null)return{status:"unreachable",attempts:0};let i=g;if(!i.startContainer.isConnected)return{status:"unreachable",attempts:0};let c=Tt(i);if(c===null||!c.isConnected)return{status:"unreachable",attempts:0};let A=N(i)!==null?{landed:await X(i,c,o),attempts:0}:await W(c,o);return o!==d?{status:"cancelled",attempts:A.attempts}:(A.landed&&j(c),{status:A.landed?"landed":"failed",attempts:A.attempts,...i===n?{}:{range:i}})},async page(n,o){O();let l=d;if(e.loadThrough===void 0)return"unreachable";try{await e.loadThrough(n)}catch{return l===d?"unreachable":"cancelled"}for(let g=0;g<40&&l===d;g+=1)if(await T(),o?.()??g>=1)return"ready";return l===d?"unreachable":"cancelled"},cancel(){O()},dispose(){O(),_()}}}function Ce(e){return`(?<![\\p{L}\\p{N}\\p{M}_])(?:${e})(?![\\p{L}\\p{N}\\p{M}_])`}var Rt="/chat-search/api/search",St=150;function me(e){return e.querySelector("[data-conversation-session]")?.getAttribute("data-conversation-session")??null}function At(e){return e.querySelector('[data-slot="conversation.chat.flow"]')?.parentElement??null}async function Ht(e){let r;try{r=await e.text()}catch{return{kind:"unavailable"}}let t;try{t=r.trim()===""?void 0:JSON.parse(r)}catch{return{kind:"unavailable"}}let f=typeof t=="object"&&t!==null?t:null;if(!e.ok){let p=f?.error;if(typeof p=="string"){let w=f?.message;return{kind:"rejected",message:typeof w=="string"?w:p}}return{kind:"unavailable"}}return f===null||typeof f.total!="number"?{kind:"unavailable"}:{kind:"answer",answer:f}}function Lt(e){return`Invalid pattern: ${e.includes(": ")?e.slice(e.lastIndexOf(": ")+2):e}`}function ke(e={}){let r=globalThis.document;if(r===void 0)throw new Error("dsh-chat-search: no document to mount the panel in");let t=r,f=e.schedule??((a,s)=>setTimeout(a,s)),p=e.cancel??(a=>clearTimeout(a)),w=e.fetch??((a,s)=>fetch(a,s)),d=null,y=null,x=null,O=null,j=null,_=null,F=null,M=null,b="literal",T=!1,D=!1,W=null,I=null,N=0,C=[],P=0,B=0,$=0,J=null,V=!0,ne="",U=!1,re=null,ee=null,k=null,Y=null,X="",n="",o=null,l=!1,g=!1;function i(){return e.transcript!==void 0?e.transcript():At(t)}function c(){let s=globalThis.CSS?.highlights;s!==void 0&&(s.delete(te),s.delete(Z))}function m(){let a=i();return(_===null||F!==a)&&(_?.clear(),_=Ae(a??void 0),F=a),_}function A(){return M===null&&(M=Le(e.jumper??{})),M}function R(){let a=y?.value??"";if(a.trim()==="")return{error:""};let s=b==="literal"?a.replace(/[.*+?^${}()|[\]\\]/gu,"\\$&"):a,u=D&&b==="literal"?Ce(s):s,v=T?"gu":"giu";try{return{pattern:new RegExp(u,v)}}catch(h){return{error:h instanceof Error?h.message:"invalid pattern"}}}function E(){let s=(y?.value.trim()??"")!=="",u=J;if(x!==null){let S=!s||g||l;if(x.hidden=S,x.removeAttribute("data-pending"),!S&&O!==null&&j!==null){let L=B===0&&!U&&V;x.toggleAttribute("data-chat-search-empty-count",L),O.hidden=L,O.textContent=L?"":String(B===0?0:P+1),L?j.textContent="No results":j.textContent=U?`/${B}\u2026`:`/${B}`,U&&x.setAttribute("data-pending","")}}let v=C.length>0||$>0;for(let S of[re,ee])S!==null&&(S.disabled=!s||!v,S.title=S.disabled?"No matches to step through":S===ee?"Next match (Enter)":"Previous match (Shift+Enter)");if(k===null)return;let h=[];if(n!==""&&h.push(n),g&&h.push("Nothing to search here. Open a chat first."),!V&&s&&h.push("Loaded messages only"),u!==null){if(u.unitTruncated===!0&&h.push("Some long messages were only partly searched"),(u.stopReason==="char-budget"||u.stopReason==="time-budget")&&u.totalChars>0){let K=Math.round(u.scannedChars/u.totalChars*100);h.push(`Partial results (${K}% of conversation searched)`)}u.stopReason==="event-hit-cap"&&h.push("One message has more matches than listed"),u.total>$&&h.push(`${u.total-$} matches in older messages`);let L=u.hits?.length??0;u.total>L&&h.push(`${u.total-L} matches are past the listing limit`)}if(X!==""){k.hidden=!1,k.setAttribute("data-tone","error"),k.setAttribute("role","alert"),k.textContent=X,k.removeAttribute("title");return}k.setAttribute("data-tone","note"),k.setAttribute("role","status"),k.hidden=h.length===0,k.textContent=h[0]??"",h.length>1?k.title=h.join(`
`):k.removeAttribute("title")}function G(a){X=a,E()}function Q(a){let s=a.getClientRects;if(typeof s!="function")return!0;let u=Array.from(s.call(a)).filter(S=>S.height>0);if(u.length===0)return!1;let v=t.querySelector("[data-conversation-scroll]");if(v===null)return!0;let h=v.getBoundingClientRect();return u.some(S=>S.bottom>h.top&&S.top<h.bottom)}async function q(a,s){let u=await A().jumpRange(a);if(s!==N||u.status==="cancelled")return null;if(u.status==="landed"){X="",m().setActiveRange(u.range??a),E();let v=u.range??a;if(await new Promise(h=>setTimeout(h,350)),!Q(v))return G("This match is inside a collapsed step the host closed again"),{...u,status:"failed"}}else G(u.status==="unreachable"?"Can't reveal this match":"Couldn't scroll to this match");return u}async function ie(){let a=N,s=R();if("error"in s){l=!0,y?.setAttribute("aria-invalid","true"),G(Lt(s.error)),m().clear(),C=[],B=0,$=0,J=null,E();return}if(X="",n="",l=!1,y?.removeAttribute("aria-invalid"),g=i()===null,g){_?.clear(),C=[],B=0,$=0,J=null,V=!0,E();return}let u=m().apply(s.pattern,0);C=[],P=0,$=u.total,B=u.total,J=null,V=!0,E();let v=e.sessionId?.()??me(t);if(v===null){C=[],V=!1,E();return}I?.abort(),U=!0,E();let h=new AbortController;I=h;try{let S=await w(Rt,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionId:v,pattern:y?.value??"",mode:b,caseSensitive:T,wholeWord:D,maxHits:5e3}),signal:h.signal});if(h.signal.aborted)return;let L=await Ht(S);if(h.signal.aborted)return;if(L.kind==="unavailable"){C=[],V=!1,J=null,E();return}if(L.kind==="rejected"){G(L.message),C=[],V=!1,J=null,E();return}let K=L.answer;if(K.degraded===!0){C=[],V=!1,J=null,E();return}C=K.hits??[],P=0,B=K.total,J=K,V=!0,E();let z=C[0];z===void 0||typeof z.text!="string"?m().setActiveRange(null):ve(z,0,s.pattern,a)}catch(S){if(h.signal.aborted)return;G("Search request failed"),k!==null&&S instanceof Error&&(k.title=S.message)}finally{I===h&&(I=null),h.signal.aborted||(U=!1,E())}}function oe(){N+=1,M?.cancel(),I?.abort(),I=null,U=!1,W!==null&&p(W),W=f(()=>{W=null,ie()},St)}function Ke(a,s){return a.find(u=>u.range.startContainer===s.startContainer&&u.range.startOffset===s.startOffset&&u.range.endContainer===s.endContainer&&u.range.endOffset===s.endOffset)??null}function ye(a,s){if(typeof a.text!="string")return null;let u=L=>L.text===a.text&&(a.nodeKey===void 0?a.turn!==null&&L.nodeKey===void 0&&L.turn===a.turn:L.nodeKey===a.nodeKey),v=m().spans().filter(L=>L.text===a.text&&(a.nodeKey===void 0?a.turn!==null&&L.turn===a.turn:L.nodeKey===a.nodeKey)),h=C.filter(u);if(v.length===0||v.length!==h.length||a.nodeKey===void 0&&v.length!==1)return null;let S=C.slice(0,s).filter(u).length;return v[S]??null}async function ve(a,s,u,v){let h=ye(a,s);if(m().setActiveRange(h?.range??null),n=h===null?"Looking for this match in loaded messages":"",E(),h===null){let K=await A().page(a.seq,()=>{let z=i();return z===null||typeof a.text!="string"?!1:a.nodeKey===void 0?z.textContent?.includes(a.text)===!0:[...z.querySelectorAll("[data-chat-node-key]")].some(Te=>Te.getAttribute("data-chat-node-key")===a.nodeKey&&Te.textContent?.includes(a.text)===!0)});if(v!==N||K==="cancelled")return;K==="ready"&&($=m().apply(u,-1).total,h=ye(a,s))}if(v!==N)return;if(h===null){n="Can't locate this match in the rendered conversation",X="",E();return}n="",m().setActiveRange(h.range),E();let S=await q(h.range,v);if(S?.range===void 0||v!==N)return;$=m().apply(u,-1).total,S.range.startContainer.isConnected&&m().setActiveRange(S.range)}async function le(a){let s=R();if("error"in s)return;let u=++N;if(U&&(I?.abort(),I=null,U=!1,V=!1),C.length===0){if($===0)return;P=(P+a+$)%$;let S=m().spans()[P]??null;if(n=S===null?"This match is inside a collapsed step":"",m().setActiveRange(S?.range??null),E(),S!==null){let L=await q(S.range,u);if(L?.range!==void 0&&u===N){let K=m().apply(s.pattern,-1);$=K.total,V||(B=K.total);let z=Ke(K.spans,L.range);P=z===null?P:K.spans.indexOf(z),m().setActiveRange(z?.range??L.range),E()}}return}P=(P+a+C.length)%C.length;let v=P,h=C[v];h!==void 0&&await ve(h,v,s.pattern,u)}function We(){let a=t.createElement("div");d=a,a.setAttribute("data-chat-search-panel",""),a.setAttribute("role","search"),a.setAttribute("aria-label","Find in conversation"),a.setAttribute("data-page-keys","bare"),a.addEventListener("keydown",h=>{h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),se())});let s=t.createElement("div");s.setAttribute("data-chat-search-row","");let u=t.createElement("div");u.setAttribute("data-chat-search-field",""),y=t.createElement("input"),y.type="search",y.setAttribute("data-chat-search-input",""),y.setAttribute("data-page-keys","bare"),y.setAttribute("aria-label","Search this conversation"),y.setAttribute("placeholder","Search this conversation"),y.addEventListener("input",()=>{ne=y?.value??"",oe()}),y.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),le(h.shiftKey?-1:1))}),u.append(y,ue(".*","Use regular expression",()=>b==="regex",()=>{b=b==="regex"?"literal":"regex",oe()}),ue("Aa","Match case",()=>T,()=>{T=!T,oe()}),ue("ab","Match whole word",()=>D,()=>{D=!D,oe()})),Y!==null&&b==="regex"&&(Y.disabled=!0,Y.title="Whole word applies to plain-text search only"),x=t.createElement("span"),x.setAttribute("data-chat-search-count",""),x.setAttribute("aria-live","polite"),x.setAttribute("aria-atomic","true"),O=t.createElement("span"),O.setAttribute("data-chat-search-current",""),j=t.createElement("span"),j.setAttribute("data-chat-search-total",""),x.append(O,j),x.hidden=!0,re=we("Previous match (Shift+Enter)","M 10 3 L 5 8 L 10 13",()=>{le(-1)}),ee=we("Next match (Enter)","M 6 3 L 11 8 L 6 13",()=>{le(1)}),re.setAttribute("data-chat-search-nav","previous"),ee.setAttribute("data-chat-search-nav","next");let v=t.createElement("button");return v.type="button",v.setAttribute("data-chat-search-close",""),v.setAttribute("aria-label","Close search"),v.title="Close (Esc)",v.append(xe("M 4 4 L 12 12 M 12 4 L 4 12")),v.addEventListener("click",()=>se()),s.append(u,x,re,ee,v),k=t.createElement("div"),k.setAttribute("data-chat-search-status",""),k.setAttribute("data-tone","note"),k.hidden=!0,a.append(s,k),a}function ue(a,s,u,v){let h=t.createElement("button");return h.type="button",h.setAttribute("data-chat-search-toggle",""),h.textContent=a,h.setAttribute("aria-label",s),h.title=s,h.setAttribute("aria-pressed",String(u())),h.addEventListener("click",()=>{v(),h.setAttribute("aria-pressed",String(u())),Y?.toggleAttribute("disabled",b==="regex"),Y!==null&&(Y.title=b==="regex"?"Whole word applies to plain-text search only":"Match whole word")}),a==="ab"&&(Y=h),h}function we(a,s,u){let v=t.createElement("button");return v.type="button",v.setAttribute("aria-label",a),v.title=a,v.append(xe(s)),v.addEventListener("click",u),v}function xe(a){let s=t.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("aria-hidden","true"),s.setAttribute("viewBox","0 0 16 16"),s.setAttribute("width","16"),s.setAttribute("height","16"),s.setAttribute("fill","none"),s.setAttribute("stroke","currentColor"),s.setAttribute("stroke-width","1.6"),s.setAttribute("stroke-linecap","round");let u=t.createElementNS("http://www.w3.org/2000/svg","path");return u.setAttribute("d",a),s.append(u),s}function de(){if(d===null)return;let a=t.querySelector("[data-conversation-header-corner]")??t.querySelector("[data-conversation-header]"),s=16;if(a===null){d.style.top=`${s}px`,d.style.right=`${s}px`;return}let u=a.getBoundingClientRect();d.style.top=`${Math.round(u.bottom+s/2)}px`,d.style.right=`${Math.max(s,Math.round(t.defaultView?.innerWidth??0)-u.right)}px`}function Ue(){if(d!==null){y?.focus(),y?.select();return}let a=t.activeElement;o=a!==null&&typeof a.focus=="function"?a:null;let s=We();if((e.host?.()??t.body).append(s),de(),t.defaultView?.addEventListener("resize",de),y!==null){let v=ne===""?ze():"";v!==""&&(ne=v),y.value=ne,y.focus(),y.select(),ne.trim()!==""&&oe()}Ee(!0)}function ze(){let a=i(),s=t.defaultView?.getSelection?.();if(a===null||s===null||s===void 0||s.rangeCount===0)return"";let u=s.getRangeAt(0);return a.contains(u.commonAncestorContainer)?(s.toString().split(`
`)[0]?.trim()??"").slice(0,120):""}function Ee(a){t.querySelector("[data-chat-search-trigger]")?.setAttribute("aria-expanded",String(a))}function se(){N+=1,M?.dispose(),M=null,W!==null&&(p(W),W=null),I?.abort(),I=null,t.defaultView?.removeEventListener("resize",de),_?.clear(),c(),d?.remove(),d=null,y=null,x=null,O=null,j=null,k=null,re=null,ee=null,Y=null,X="",l=!1,U=!1,C=[],P=0,B=0,$=0,J=null,V=!0,g=!1,Ee(!1);let a=o;if(o=null,a!==null&&a.isConnected){a.focus();return}t.querySelector("[data-chat-search-trigger]")?.focus()}return{open:Ue,close:se,isOpen:()=>d!==null,step(a){le(a)},dispose(){se(),M?.dispose(),_=null,M=null}}}var Me="dsh-chat-search",Ie="data-plugin-css",H="data-chat-search-panel",Ct=`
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

[${H}] {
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

[${H}] [data-chat-search-row] {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* The input and its three toggles share one bordered box, so the row reads as a
   single field with controls inside it rather than four unrelated widgets. */
[${H}] [data-chat-search-field] {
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

[${H}] [data-chat-search-field]:focus-within {
  border-color: var(--dsw-alias-state-business-primary, #3b82f6);
  outline: 2px solid color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 22%, transparent);
  outline-offset: -1px;
}

[${H}] [data-chat-search-input] {
  flex: 1 1 auto;
  min-width: 0;
  padding: 2px 2px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
}

[${H}] [data-chat-search-input]:focus {
  outline: none;
}

[${H}] [data-chat-search-input][aria-invalid="true"] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

[${H}] [data-chat-search-toggle] {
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

[${H}] [data-chat-search-toggle]:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.04));
}

[${H}] [data-chat-search-toggle][aria-pressed="true"] {
  border-color: color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 45%, transparent);
  background: color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, #3b82f6);
}

[${H}] [data-chat-search-toggle]:disabled {
  opacity: 0.4;
  cursor: default;
}

[${H}] [data-chat-search-count] {
  flex: none;
  min-width: 5ch;
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* Position first, total second: the reader is tracking a location, and the
   denominator is stable context. */
[${H}] [data-chat-search-current] {
  font-size: 13px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, inherit);
}

[${H}] [data-chat-search-total] {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${H}] [data-chat-search-count][data-pending] {
  opacity: 0.55;
}

[${H}] [data-chat-search-count][data-chat-search-empty-count] {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${H}] [data-chat-search-nav],
[${H}] [data-chat-search-close] {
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

[${H}] [data-chat-search-nav]:hover,
[${H}] [data-chat-search-close]:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, inherit);
}

[${H}] [data-chat-search-nav]:focus-visible,
[${H}] [data-chat-search-close]:focus-visible,
[${H}] [data-chat-search-toggle]:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #3b82f6);
  outline-offset: -1px;
}

[${H}] [data-chat-search-nav]:disabled {
  opacity: 0.35;
  cursor: default;
}

[${H}] [data-chat-search-nav] > svg,
[${H}] [data-chat-search-close] > svg {
  display: block;
}

[${H}] [data-chat-search-status] {
  padding: 0 2px;
  font-size: 12px;
  line-height: 16px;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
}

[${H}] [data-chat-search-status][data-tone="error"] {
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

::highlight(${te}) {
  background-color: var(${pe.all}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 32%, transparent));
}

/* The current match is the one the reader is looking for, so it gets an opaque
   fill and an explicit text colour. A translucent amber over light body text
   made the active hit the hardest thing in the panel to read in a dark theme,
   and a 32%-vs-72% difference is too small to rank hits at this type size. */
::highlight(${Z}) {
  background-color: var(${pe.active}, var(--dsw-alias-state-warn-primary, #f59e0b));
  color: var(--dsw-alias-label-inverse, #1b1b1f);
}
`;function Oe(e){let r=`style[${Ie}="${Me}"]`;if(e.querySelector(r)!==null)return()=>{};let t=e.createElement("style");return t.setAttribute(Ie,Me),t.textContent=Ct,e.head.append(t),()=>t.remove()}var ae=require("react/jsx-runtime");function De({open:e}){let r=/Mac|iPhone|iPad/u.test(navigator.userAgent)?"\u2318F":"Ctrl+F";return(0,ae.jsx)("button",{type:"button","data-chat-search-trigger":"","aria-label":"Search this conversation","aria-expanded":"false",title:`Search this conversation (${r})`,onClick:e,children:(0,ae.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",children:[(0,ae.jsx)("circle",{cx:"7",cy:"7",r:"4.25"}),(0,ae.jsx)("path",{d:"M10.2 10.2 13.5 13.5"})]})})}var kt="dsh-chat-search",Pe="chat-search.open",_e="chat-search.next",$e="chat-search.prev",be="conversation.session.header.utilities",Ne="chat-search",Fe=80,Mt=["desktop:macos","desktop:windows","desktop:linux","web:macos","web:windows","web:linux"],It=Object.freeze({open:{code:"KeyF",modifiers:["primary"]},next:{code:"KeyG",modifiers:["primary"]},previous:{code:"KeyG",modifiers:["primary","shift"]}}),Ot=Object.freeze({open:Pe,next:_e,previous:$e});function Dt(e){return Object.freeze(Object.fromEntries(Mt.map(r=>[r,It[e]])))}var Pt=Object.freeze(["search conversation","find in chat","regex search"]);function Be(e,r,t="open"){return{id:Ot[t],label:r,aliases:Pt,defaults:Dt(t),regions:["page"],modals:[],resolve:f=>f.modal!==null?{status:"pass"}:{status:"handled",run:e}}}function ce(e,r,t,f="open"){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Be(r,t,f))}catch{return()=>{}}}var _t="data-chat-search-overlay";function Ve(e){let t=globalThis.CSS?.highlights;t!==void 0&&(t.delete(te),t.delete(Z));for(let f of e.querySelectorAll(`[${_t}]`))f.remove()}function Ge(e,r){let t;try{t=e.get?.("sessions")??e.sessions}catch{t=e.sessions}return t===void 0||typeof t.binding!="function"?{}:{loadThrough:async f=>{let p=me(r);if(p===null)throw new Error("dsh-chat-search: no session to page");let w=t.binding?.(p)?.session;if(w?.loadThrough===void 0)throw new Error("dsh-chat-search: history paging unavailable");await w.loadThrough(f)}}}function je(e){let r=globalThis.document;if(r===void 0)return;let t=ke({jumper:Ge(e,r)}),f=()=>t.open(),p=()=>"Search this conversation";e.effect?.(()=>Oe(r),"dsh-chat-search: stylesheet"),e.effect?.(()=>ce(e.shortcuts,f,p),"dsh-chat-search: shortcut"),e.effect?.(()=>ce(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(1)},()=>"Next match","next"),"dsh-chat-search: next shortcut"),e.effect?.(()=>ce(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(-1)},()=>"Previous match","previous"),"dsh-chat-search: previous shortcut"),e.effect?.(()=>()=>t.dispose(),"dsh-chat-search: panel"),e.effect?.(()=>()=>Ve(r),"dsh-chat-search: paint layers");let w=e.slots;w!==void 0&&w.inject(be,()=>w.register({name:be,id:Ne,order:Fe,inject:()=>({open:f})},De))}var qe={name:"dsh-chat-search",inject:["shortcuts","slots"],apply(e){return je(e),()=>{}}},$t=qe;

    return module.exports.default ?? module.exports;
  }
});
