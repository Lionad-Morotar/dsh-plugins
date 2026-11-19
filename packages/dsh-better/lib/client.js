window.__ModuleLoader__.load({
  id: "dsh-better",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var Bn=Object.defineProperty;var Ca=Object.getOwnPropertyDescriptor;var Ra=Object.getOwnPropertyNames;var Ta=Object.prototype.hasOwnProperty;var La=(e,n)=>{for(var t in n)Bn(e,t,{get:n[t],enumerable:!0})},Aa=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Ra(n))!Ta.call(e,o)&&o!==t&&Bn(e,o,{get:()=>n[o],enumerable:!(r=Ca(n,o))||r.enumerable});return e};var Ia=e=>Aa(Bn({},"__esModule",{value:!0}),e);var zu={};La(zu,{boot:()=>Uu,clientPlugin:()=>xa,default:()=>$u,findShadowed:()=>ka,findShadowedSingle:()=>$t,readSkillUsage:()=>Ea});module.exports=Ia(zu);var sn=require("react");var qt="dsh-better.skill-aliases";var Pe=Object.freeze({prefix:!0,rows:Object.freeze([])});function Pa(e,n){if(e!==void 0)try{e.setItem(qt,JSON.stringify({v:1,prefix:n.prefix,rows:n.rows}))}catch{}}function an(e,n){return typeof e=="string"?e:n}function Oa(e,n){if(typeof e!="object"||e===null||Array.isArray(e))return;let t=e;if(!(typeof t.keyword!="string"&&typeof t.target!="string"&&typeof t.params!="string"))return{id:an(t.id,`alias-${n}`)||`alias-${n}`,keyword:an(t.keyword,""),target:an(t.target,""),params:an(t.params,"")}}function Na(e){if(typeof e!="object"||e===null||Array.isArray(e))return Pe;let n=e,t=typeof n.prefix=="boolean"?n.prefix:Pe.prefix,r=Array.isArray(n.rows)?n.rows:[],o=[],i=new Set;for(let[a,s]of r.slice(0,200).entries()){let l=Oa(s,a);if(l===void 0)continue;let p=l.id,d=0;for(;i.has(p);)d+=1,p=`alias-${a}-${d}`;i.add(p),o.push({...l,id:p})}return{prefix:t,rows:o}}function _a(e){if(e===void 0)return Pe;let n;try{n=e.getItem(qt)}catch{return Pe}if(n===null||n==="")return Pe;try{return Na(JSON.parse(n))}catch{return Pe}}function Da(){let e=globalThis.crypto;return e?.randomUUID!==void 0?e.randomUUID():`alias-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function jt(e,n=Da){let t=_a(e),r=new Set,o=i=>{t=i;for(let a of[...r])try{a()}catch(s){console.error("[dsh-better] alias store listener failed:",s)}Pa(e,i)};return{getSnapshot:()=>t,subscribe(i){return r.add(i),()=>{r.delete(i)}},setPrefix(i){t.prefix!==i&&o({...t,prefix:i})},addRow(){let i=n();return o({...t,rows:[...t.rows,{id:i,keyword:"",target:"",params:""}]}),i},updateRow(i,a){let s=!1,l=t.rows.map(p=>{if(p.id!==i)return p;let d={...p,...a,id:p.id};return s=d.keyword!==p.keyword||d.target!==p.target||d.params!==p.params,d});s&&o({...t,rows:l})},removeRow(i){let a=t.rows.filter(s=>s.id!==i);a.length!==t.rows.length&&o({...t,rows:a})}}}function Vt(e){return e.keyword.trim()!==""&&e.target.trim()!==""}function Kt(e){return e.keyword.trim().replace(/^\/+/,"").toLowerCase()}function Yt(e,n){let t=n.trim().replace(/^\/+/,"").toLowerCase();return t===""?[]:e.rows.filter(r=>Vt(r)&&Kt(r)===t)}function Jt(e,n,t=!1){let r=n.trim().replace(/^\/+/,"").toLowerCase(),o=e.rows.filter(Vt);if(r==="")return t?o:[];let i=[],a=[],s=[];for(let l of o){let p=Kt(l);p===r?i.push(l):p.startsWith(r)?a.push(l):p.includes(r)&&s.push(l)}return[...i,...a,...s]}function Xt(e){let n=e.target.trim().replace(/^\/+/,"");if(n==="")return"";let t=e.params.trim();return t===""?`/${n} `:`/${n} ${t} `}function Zt(e,n){let t=/^\/([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=Yt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function Qt(e,n){let t=/^([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=Yt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function er(e){if(e.keyword.trim()==="")return"keyword";if(e.target.trim()==="")return"target";if(/\s/.test(e.keyword.trim()))return"keyword"}var O=require("react/jsx-runtime");function Ma(e){let{row:n,store:t,t:r}=e,o=er(n);return(0,O.jsxs)("tr",{"data-testid":"alias-row","data-row-id":n.id,"data-incomplete":o===void 0?void 0:"",children:[(0,O.jsx)("td",{children:(0,O.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-keyword",value:n.keyword,placeholder:"wf",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.keyword"),ref:i=>{i!==null&&e.focus&&(i.focus(),e.clearFocus())},onChange:i=>t.updateRow(n.id,{keyword:i.target.value})})}),(0,O.jsx)("td",{children:(0,O.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-target",value:n.target,placeholder:"flow-workflow",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.target"),onChange:i=>t.updateRow(n.id,{target:i.target.value})})}),(0,O.jsx)("td",{children:(0,O.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-params",value:n.params,placeholder:r("alias.table.paramsPlaceholder"),spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.params"),onChange:i=>t.updateRow(n.id,{params:i.target.value})})}),(0,O.jsx)("td",{className:"dsh-better-alias-actions",children:(0,O.jsx)("button",{type:"button",className:"dsh-better-alias-delete","data-testid":"alias-remove","aria-label":r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),title:r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),onClick:()=>t.removeRow(n.id),children:"\xD7"})})]})}function nr(e){function n(){let t=(0,sn.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),{translate:r}=e,o=(0,sn.useRef)(null),i=()=>{o.current=e.store.addRow()};return(0,O.jsxs)("section",{className:"dsh-better-alias-page","data-testid":"alias-page",children:[(0,O.jsx)("h2",{className:"dsh-better-alias-heading",children:r("alias.heading")}),(0,O.jsxs)("label",{className:"dsh-better-alias-prefix",children:[(0,O.jsxs)("span",{children:[(0,O.jsx)("span",{className:"dsh-better-alias-prefix-title",children:r("alias.prefix.title")}),(0,O.jsx)("span",{className:"dsh-better-alias-prefix-hint",children:r(t.prefix?"alias.prefix.on":"alias.prefix.off")})]}),(0,O.jsx)("input",{type:"checkbox","data-testid":"alias-prefix",checked:t.prefix,"aria-label":r("alias.prefix.title"),onChange:a=>e.store.setPrefix(a.target.checked)})]}),(0,O.jsxs)("div",{className:"dsh-better-alias-table-wrap",children:[(0,O.jsxs)("table",{className:"dsh-better-alias-table",children:[(0,O.jsx)("thead",{children:(0,O.jsxs)("tr",{children:[(0,O.jsx)("th",{scope:"col",children:r("alias.table.keyword")}),(0,O.jsx)("th",{scope:"col",children:r("alias.table.target")}),(0,O.jsx)("th",{scope:"col",children:r("alias.table.params")}),(0,O.jsx)("th",{scope:"col","aria-label":r("alias.table.actions")})]})}),(0,O.jsx)("tbody",{children:t.rows.map(a=>(0,O.jsx)(Ma,{row:a,store:e.store,t:r,focus:o.current===a.id,clearFocus:()=>{o.current=null}},a.id))})]}),t.rows.length===0?(0,O.jsx)("p",{className:"dsh-better-alias-empty","data-testid":"alias-empty",children:r("alias.empty")}):null]}),(0,O.jsx)("button",{type:"button",className:"dsh-better-alias-add","data-testid":"alias-add",onClick:i,children:r("alias.add")}),(0,O.jsx)("p",{className:"dsh-better-alias-footnote",children:r("alias.footnote")})]})}return n}var Gn="alias",Fa="/",Ha=-1;function Wa(e,n){let t=e.target.trim().replace(/^\/+/,""),r=e.keyword.trim(),o=e.params.trim();return{name:t,label:r,...o===""?{}:{description:n("alias.menu.params",{value:o})},section:n("alias.menu.section"),value:e.id}}function tr(e){return{trigger:Fa,name:Gn,order:Ha,async candidates(n,t){if(t.position!=="leading")return[];let r=e.config();return!r.prefix&&e.bareMenuOpen?.()!==!0?[]:Jt(r,t.query,!0).map(o=>Wa(o,e.translate))},onPick(n){let t=e.config().rows.find(i=>i.id===n.candidate.value);if(t===void 0)return;let r=t.target.trim().replace(/^\/+/,"");r!==""&&e.routeCommand?.(r,n);let o=Xt(t);return o===""?void 0:{text:o}}}}var rr="dsh-better/aliases.css",Ba=`
[data-testid="alias-page"] {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 720px;
  color: var(--dsw-alias-label-primary);
}
.dsh-better-alias-heading {
  margin: 0;
  padding-bottom: 8px;
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
}
.dsh-better-alias-prefix {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 12px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  cursor: pointer;
}
.dsh-better-alias-prefix-title {
  display: block;
  font-size: 14px;
  line-height: 22px;
}
.dsh-better-alias-prefix-hint {
  display: block;
  margin-top: 2px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-better-alias-prefix input {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary);
  cursor: pointer;
}
.dsh-better-alias-table-wrap {
  margin-top: 14px;
  width: 100%;
}
.dsh-better-alias-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}
.dsh-better-alias-table th {
  padding: 4px 8px 6px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  text-align: left;
}
.dsh-better-alias-table th:nth-child(1) { width: 22%; }
.dsh-better-alias-table th:nth-child(2) { width: 34%; }
.dsh-better-alias-table th:nth-child(3) { width: 32%; }
.dsh-better-alias-table th:nth-child(4) { width: 40px; }
.dsh-better-alias-table td {
  padding: 3px 4px;
  vertical-align: middle;
}
.dsh-better-alias-input {
  box-sizing: border-box;
  width: 100%;
  padding: 6px 8px;
  border: 0.5px solid transparent;
  border-radius: 6px;
  background: color-mix(in srgb, currentColor 4%, transparent);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  outline: none;
}
.dsh-better-alias-input::placeholder {
  color: var(--dsw-alias-label-caption);
}
.dsh-better-alias-input:hover {
  border-color: var(--dsw-alias-border-l2);
}
.dsh-better-alias-input:focus {
  border-color: var(--dsw-alias-state-business-primary);
  background: transparent;
}
.dsh-better-alias-actions {
  text-align: right;
}
.dsh-better-alias-delete {
  width: 26px;
  height: 26px;
  padding: 0;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
}
.dsh-better-alias-delete:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.dsh-better-alias-empty {
  margin: 10px 4px 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-better-alias-add {
  align-self: flex-start;
  margin-top: 12px;
  padding: 5px 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 6px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  line-height: 18px;
}
.dsh-better-alias-add:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-better-alias-footnote {
  margin: 12px 0 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 17px;
}
`;function or(e){let n=`style[data-plugin-css=${JSON.stringify(rr)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=rr,t.textContent=Ba,e.head.append(t),()=>t.remove()}var we=require("react");var ir={draft:"",draftRev:-1,phase:"plain"};function sr(e){return function(t){let r=(0,we.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),o=t.sessionId===void 0?void 0:e.inputStoreFor(t.sessionId),i=t.sessionId===void 0?void 0:e.controllerFor(t.sessionId),a=(0,we.useSyncExternalStore)(l=>o===void 0?()=>{}:o.subscribe(l),()=>o===void 0?ir:o.getSnapshot(),()=>o===void 0?ir:o.getSnapshot()),s=(0,we.useRef)(null);return(0,we.useEffect)(()=>{let l=t.sessionId;if(l===void 0||a.phase!=="plain"||i===void 0)return;let p=i.menu.getSnapshot().open;if(p&&s.current===null)return;let d=Un(r,a.draft);if(p){let m=s.current;if(m!==null&&(m.draftRev!==a.draftRev||m.spanEnd!==(d?.end??-1))){let y=setTimeout(()=>{let u=o?.getSnapshot()??a,f=e.controllerFor(l);if(f===void 0||u.phase!=="plain")return;s.current=null,f.dismiss();let c=Un(e.store.getSnapshot(),u.draft);c!==void 0&&(e.bareMenuOpen.open=!0,ar(f,c,u.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:u.draftRev,spanEnd:c.end})},80);return()=>clearTimeout(y)}return}if(s.current=null,d===void 0)return;let g=setTimeout(()=>{let m=o?.getSnapshot()??a,y=e.controllerFor(l);if(y===void 0||m.phase!=="plain"||y.menu.getSnapshot().open)return;let u=Un(e.store.getSnapshot(),m.draft);u!==void 0&&(e.bareMenuOpen.open=!0,ar(y,u,m.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:m.draftRev,spanEnd:u.end})},80);return()=>clearTimeout(g)},[r,a.draft,a.draftRev,a.phase,i,o,t.sessionId]),null}}function Un(e,n){return e.prefix?Zt(e,n):Qt(e,n)}function ar(e,n,t){e.toggleSource(Gn,{trigger:"/",query:n.query,quoted:!1,position:"leading",span:{start:n.start,end:n.end,draftRev:t}})}var lr="dsh-better.ime-switch",Oe=Object.freeze({enabled:!0});function $n(e){if(e===void 0)return Oe;let n;try{n=e.getItem(lr)}catch{return Oe}if(n===null||n==="")return Oe;let t;try{t=JSON.parse(n)}catch{return Oe}if(typeof t!="object"||t===null||Array.isArray(t))return Oe;let r=t.enabled;return typeof r=="boolean"?{enabled:r}:Oe}function dr(e,n){if(e!==void 0)try{e.setItem(lr,JSON.stringify({enabled:n.enabled}))}catch{}}var cr=require("react"),Ga="/better/api/ime",Ua=400,$a=200,za=2e4,qa=/[\p{L}\p{N}_]/u,zn=/\s/u;function ja(e,n,t){if(n===0)return!0;let r=e.charAt(n-1);return zn.test(r)?!0:!(qa.test(r)||t==="/"&&(r==="/"||r===":"&&n>=2&&!zn.test(e.charAt(n-2))))}function ur(e){for(let n=e.length-1;n>=0;n--){let t=e.charAt(n);if(zn.test(t))return!1;if(!(t!=="/"&&t!=="@")&&ja(e,n,t))return!0}return!1}function fr(e,n){let t=n??globalThis.fetch?.bind(globalThis);if(t===void 0)return;let r=JSON.stringify({op:e});try{Promise.resolve(t(Ga,{method:"POST",headers:{"content-type":"application/json"},body:r})).catch(()=>{})}catch{}}function pr(e){let n=e.now??Date.now,t=e.throttleMs??Ua,r,o=-1/0;return{consider(i,a){if(e.enabled?.()===!1)return!1;let s=JSON.stringify([i.draftRev,i.start,i.trigger]),l=e.isOpen?.()===!0;if(l&&s===r)return!1;let p=n();return l&&p-o<t?!1:(r=s,o=p,e.notify(a),!0)}}}function gr(e){let n=e.now??Date.now,t=!1,r=null,o=-1/0,i,a=()=>{i!==void 0&&(clearTimeout(i),i=void 0)},s=m=>{if(a(),t){r=m;return}t=!0,r=m,o=n(),e.notify("begin")},l=m=>{t&&(m!==void 0&&r!==m||(a(),t=!1,r=null,e.notify("end")))};return{attach:()=>{let{doc:m,win:y}=e;if(m===void 0||y===void 0)return()=>{};let u=w=>{w.key==="Escape"&&l()},f=w=>{let S=w.target;S instanceof Element&&S.closest("[data-composer-input]")!==null&&l()},c=()=>{m.visibilityState==="hidden"&&l()},h=()=>{l()};return m.addEventListener("keydown",u,!0),m.addEventListener("focusout",f,!0),m.addEventListener("visibilitychange",c),y.addEventListener("pagehide",h),()=>{m.removeEventListener("keydown",u,!0),m.removeEventListener("focusout",f,!0),m.removeEventListener("visibilitychange",c),y.removeEventListener("pagehide",h)}},isOpen:()=>t,ownerOf:()=>r,begin:s,close:l,settle:m=>{!t||r!==m||(a(),i=setTimeout(()=>{i=void 0,!(!t||r!==m)&&l(m)},$a))},touch:m=>{if(!t||r!==m)return;let y=n();y-o<za||(o=y,e.notify("begin"))}}}function Va(e,n){return e!=="plain"&&n==="plain"}function mr(e){return function(t){return(0,cr.useEffect)(()=>{let r=t.sessionId;if(r===void 0)return;let o=e.inputStoreFor(r),i=e.controllerFor(r);if(o===void 0||i===void 0)return;let a=!1,s,l=i.menu.getSnapshot().open,p=i.menu.subscribe(()=>{if(a)return;let m=i.menu.getSnapshot();if(!m.open){l&&(l=!1,ur(o.getSnapshot().draft)||e.settleRound?.(r)),s=void 0;return}l=!0;let y=m.hit;if(y==null)return;let{draftRev:u,phase:f}=o.getSnapshot();if(f!=="plain")return;let c=JSON.stringify([u,y.span.start,y.trigger]);c!==s&&(s=c,e.gate.consider({draftRev:u,start:y.span.start,trigger:y.trigger},r))}),d=o.getSnapshot().phase,g=o.subscribe(()=>{if(a)return;let m=o.getSnapshot();Va(d,m.phase)&&e.closeRound(r),d=m.phase,m.phase==="plain"&&(e.touchRound?.(r),!l&&!ur(m.draft)&&e.settleRound?.(r))});return()=>{a=!0,p(),g(),e.closeRound(r)}},[t.sessionId,e.gate,e.closeRound,e.settleRound,e.inputStoreFor,e.controllerFor]),null}}function ve(e){return e!==void 0&&e!=="plain"&&e!=="claimed"}function hr(e){return e==="sending"}var T=require("react");var Ka="[a-z0-9]+(?:-[a-z0-9]+)*",Ya=new RegExp(`^/(${Ka})(?=\\s|$)`,"u");function Ne(e,n){let t=Ya.exec(e);if(t===null)return;let r=t[1]??"";if(n(r))return{name:r,start:0,end:1+r.length}}function yr(e,n,t){return e===void 0||!Number.isInteger(t)||t<e.end||t>n.length||t!==n.length?!1:/^[ \t]*$/u.test(n.slice(e.end,t))}var qn=/\s/u;function Ja(e){let n=[],t=0;for(;t<e.length;){for(;t<e.length&&qn.test(e.charAt(t));)t+=1;let r=t;for(;t<e.length&&!qn.test(e.charAt(t));)t+=1;t>r&&n.push({text:e.slice(r,t),start:r})}return n}function br(e,n,t){if(e==="")return;let r=Ne(e,n);if(r===void 0||t.length===0)return;let i=Ja(e).slice(1);if(i.length===0)return;let a=qn.test(e.charAt(e.length-1)),s=a?i[i.length-1]:i[i.length-2],l=a?void 0:i[i.length-1];if(s===void 0)return;let p=t.find(g=>g.slot===s.text);if(p===void 0)return;if(l===void 0)return{name:r.name,slot:p.slot,query:"",start:e.length};let d=l.text;if(!d.startsWith("--"))return{name:r.name,slot:p.slot,query:d,start:l.start}}function Xa(e,n){let t=e.slug.toLowerCase();if(t.startsWith(n))return 0;if(t.includes(n))return 1;if(e.summary.toLowerCase().includes(n))return 2}function je(e,n){let t=n.trim().toLowerCase();if(t==="")return e;let r=[];for(let o of e){let i=Xa(o,t);i!==void 0&&r.push({entry:o,tier:i})}return r.sort((o,i)=>o.tier-i.tier),r.map(o=>o.entry)}function wr(e,n){let t=n.trim().toLowerCase();if(t==="")return[];let r=e.toLowerCase(),o=[],i=0;for(;i<=r.length-t.length;){let a=r.indexOf(t,i);if(a===-1)break;o.push({start:a,end:a+t.length}),i=a+t.length}return o}function vr(e,n,t,r){return e!=="Enter"&&e!=="Tab"&&e!=="ArrowUp"&&e!=="ArrowDown"||r||je(n,t).length===0?"pass":e==="Enter"||e==="Tab"?"insert":"move"}function jn(e){return`${e.trimEnd()} `}var Za=/\s/u,Qa=/[A-Za-z0-9_-]/u;function Sr(e,n){let t=Ne(e,n);if(t===void 0)return;let r=e.length-1;for(;r>=0&&Qa.test(e.charAt(r));)r-=1;let o=r+1,i=e.slice(o);if(!(i.length<2||!i.startsWith("--"))&&!(o>0&&!Za.test(e.charAt(o-1))))return{name:t.name,query:i,start:o}}function dn(e,n){let t=n.slice(2).toLowerCase();return e.filter(r=>r.flag.startsWith("--")?r.flag.slice(2).toLowerCase().startsWith(t):!1)}function ln(e,n){let t=0;for(let r of n){let o=r.offset+r.length;if(e>=r.offset&&e<o)return;o<=e&&(t+=r.length-1)}return e-t}function Ve(e,n,t,r){let o=ln(t.start,n);if(o===void 0)return;let i=ln(e.length,n);if(i!==void 0)return{start:o,end:i,draftRev:r}}function Vn(e){return`${e} `}function kr(e,n,t,r,o=!0){return r||e!=="ArrowUp"&&e!=="ArrowDown"&&e!=="ArrowLeft"&&e!=="ArrowRight"?"pass":e==="ArrowLeft"?"delete":!o||dn(n,t).length===0?"pass":e==="ArrowRight"?"insert":"move"}function xr(e,n,t){if(e==="")return;let r=ln(e.length-1,n);if(r===void 0)return;let o=ln(e.length,n);if(!(o===void 0||r>=o))return{start:r,end:o,draftRev:t}}function es(e){let n=e.occurrences;if(!Array.isArray(n))return[];let t=[];for(let r of n){if(typeof r!="object"||r===null)continue;let o=r;typeof o.offset!="number"||typeof o.length!="number"||t.push({offset:o.offset,length:o.length})}return t}var ns=/^\/([a-z0-9]+(?:-[a-z0-9]+)*)[ \t]*$/u,ts=400,Er=200,Cr=6,rs=240,Rr={draft:"",draftRev:-1,phase:"plain"};function os(e,n){return`${e!==""&&!/\s$/u.test(e)?" ":""}${n} `}function _r(e){return e===void 0?void 0:ns.exec(e)?.[1]}function is(e){return e===void 0?[]:e.split(`
`).map(n=>n.trim()).filter(n=>n!=="")}var Jn=240,Xn=640;function Dr(e){return!Number.isFinite(e)||e<=0?Xn:Math.max(Jn,Math.min(Xn,e-24))}function as(e,n){let t=Dr(n),r=Number.isFinite(e)&&e>0?e:0,o=r===0?Jn:r<=80?320:r<200?480:Xn;return Math.min(Math.max(o,Jn),t)}function Mr(e,n,t,r){if(!Number.isFinite(t)||t<=0)return e;let o=t-n-r;return Math.max(r,Math.min(e,Math.max(r,o)))}function ss(e,n,t){if(t<=0||typeof e.createRange!="function")return;let r=e.createRange(),o=t,i=!1,a=l=>{for(let p of Array.from(l.childNodes)){if(p.nodeType===3){let d=p.textContent??"",g=Math.min(o,d.length);if(g<=0)continue;if(i||(r.setStart(p,0),i=!0),r.setEnd(p,g),o-=g,o<=0)return!0;continue}if(a(p))return!0}return!1};if(!a(n)||o>0)return;let s=r.getBoundingClientRect();if(!(s.width===0&&s.height===0))return{left:s.left,right:s.right,top:s.top,bottom:s.bottom}}function Tr(e,n){let t=e.querySelectorAll("[data-composer-text-ref]");for(let r of t){if(_r(r.textContent??"")!==n)continue;let o=ss(e,r,n.length+1);if(o!==void 0)return o;let i=r.getBoundingClientRect();return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}}function Kn(e,n){let t=e.defaultView;t?.addEventListener("resize",n);let r=typeof t?.ResizeObserver=="function"?new t.ResizeObserver(n):void 0;for(let o of e.querySelectorAll("[data-composer-seat]"))o.closest('[hidden], [aria-hidden="true"]')===null&&r?.observe(o);return()=>{r?.disconnect(),t?.removeEventListener("resize",n)}}function cn(e){return e.defaultView?.innerWidth??0}function Fr(e,n,t,r){let o=e.top-r,i=Number.isFinite(t)&&t>0?t:0;return i===0||i<=o?{left:e.left,top:0,anchor:"above"}:{left:e.left,top:e.bottom+r,anchor:"below"}}function un(e){return e.defaultView?.innerHeight??0}var Hr="[data-composer-input]";function ls(e){if(e!=null)return e.nodeType===1?e:e.parentElement??void 0}function Lr(e){let n=ls(e);return n!==void 0&&n.closest(Hr)!==null}function Ke(e,n){if(!(e===void 0||!(e.height>0)))return{left:n,right:n,top:e.top,bottom:e.top+e.height}}function Ar(e,n,t,r,o){if(t<0||r>n.length||t>=r)return;let i=e.createRange();i.setStart(n,t),i.setEnd(n,r);let a=i.getBoundingClientRect();return Ke(a,o==="start"?a.left:a.right)}function ds(e,n){let t=n.getBoundingClientRect(),r=Ke(t,t.left);if(r!==void 0)return r;if(!n.collapsed)return;let o=n.startContainer;if(o.nodeType!==3)return;let i=o,a=n.startOffset;return Ar(e,i,a-1,a,"end")??Ar(e,i,a,a+1,"start")}function us(e){let n=e.querySelector(Hr);if(n==null)return;let t=n.lastElementChild??n,r=typeof t.getClientRects=="function"?t.getClientRects():void 0,i=(r!==void 0&&r.length>0?r[r.length-1]:void 0)??t.getBoundingClientRect(),a=Ke(i,i.left);if(a!==void 0)return a;let s=n.getBoundingClientRect();return Ke(s,s.left)}function cs(e){let n=e.querySelectorAll("[data-composer-text-ref]"),t=n[n.length-1];if(t===void 0)return;let r=t.getBoundingClientRect();return Ke(r,r.left)}function Ir(e){let n=typeof e.getSelection=="function"?e.getSelection():null;if(n!==null&&n.rangeCount>0){let t=n.getRangeAt(0);if(Lr(t.startContainer)&&Lr(t.endContainer)){let r=ds(e,t);if(r!==void 0)return r}}return us(e)??cs(e)}function Pr(e,n,t){if(n<=0)return;if(e===void 0)return 0;let r=Math.min(e,n-1);return t==="up"?Math.max(0,r-1):Math.min(n-1,r+1)}function _e(e,n){if(!(n<=0))return e===void 0||e<0?0:Math.min(e,n-1)}function Or(e,n,t,r){let o=wr(t,r);if(o.length===0){n.append(e.createTextNode(t));return}let i=0;for(let a of o){a.start>i&&n.append(e.createTextNode(t.slice(i,a.start)));let s=e.createElement("mark");s.className="dsh-better-skill-catalog-mark",s.textContent=t.slice(a.start,a.end),n.append(s),i=a.end}i<t.length&&n.append(e.createTextNode(t.slice(i)))}function fs(e,n){let t=e.createElement("div");t.className="dsh-better-skill-catalog";let r=e.createElement("div");return r.className="dsh-better-skill-catalog-title",r.textContent=`/${n.name} ${n.slot}`,t.append(r),n.getActions()?.insertText!==void 0&&n.entries.forEach((o,i)=>{t.append(ps(e,n,o,i===n.selected))}),t.style.width=`${Zn(e)}px`,t}function ps(e,n,t,r){let o=e.createElement("button");o.type="button",o.className=r?"dsh-better-skill-catalog-row dsh-better-skill-catalog-selected":"dsh-better-skill-catalog-row",o.addEventListener("pointerdown",s=>s.preventDefault());let i=e.createElement("span");i.className="dsh-better-skill-catalog-slug",Or(e,i,t.slug,n.match.query),o.append(i);let a=e.createElement("span");return a.className="dsh-better-skill-catalog-summary",Or(e,a,t.summary,n.match.query),o.append(a),o.addEventListener("click",()=>{let s=n.getActions(),l=s?.captureInsertion?.();if(s?.insertText===void 0||l===void 0)return;let p=Ve(n.getDraft(),n.getOccurrences(),n.match,l.draftRev);p!==void 0&&s.insertText(jn(t.slug),p)}),o}function gs(e,n){let t=e.createElement("div");t.className="dsh-better-skill-params";let r=e.createElement("div");return r.className="dsh-better-skill-params-title",r.textContent=`/${n.name}`,t.append(r),n.getActions()?.insertText!==void 0&&n.params.forEach((o,i)=>{t.append(ms(e,n,o.flag,o.detail,i===n.selected))}),t.style.width=`${Zn(e)}px`,t}function Zn(e){return Math.min(320,Dr(cn(e)))}function Nr(e,n,t){if(t===void 0)return;let r=4,o=cn(e),i=Zn(e);n.style.width=`${i}px`;let a=Fr(t,un(e),n.offsetHeight,r);n.style.left=`${Mr(a.left,i,o,12)}px`,a.anchor==="above"?(n.style.bottom=`${un(e)-t.top+r}px`,n.style.top=""):(n.style.top=`${a.top}px`,n.style.bottom="")}function ms(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className=o?"dsh-better-skill-panel-param dsh-better-skill-panel-param-selected":"dsh-better-skill-panel-param",i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=t,i.append(a),r!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=r,i.append(s)}return i.addEventListener("click",()=>{let s=n.getActions(),l=s?.captureInsertion?.();if(s?.insertText===void 0||l===void 0)return;let p=Ve(n.getDraft(),n.getOccurrences(),n.match,l.draftRev);p!==void 0&&s.insertText(Vn(t),p)}),i}function Wr(e){return function(t){let r=e.document??globalThis.document,o=t.sessionId,i=o===void 0?void 0:e.inputStoreFor(o),a=t.useInput,s=a===void 0?void 0:a(v=>v.draft),l=a===void 0?void 0:a(v=>v.phase),p=a===void 0?void 0:a(v=>v.occurrences),d=(0,T.useSyncExternalStore)(v=>i===void 0?()=>{}:i.subscribe(v),()=>i===void 0?Rr:i.getSnapshot(),()=>i===void 0?Rr:i.getSnapshot()),g=s??d.draft,m=l??d.phase,[y,u]=(0,T.useState)(()=>new Set),[f,c]=(0,T.useState)(void 0),[h,w]=(0,T.useState)(void 0),[S,R]=(0,T.useState)(void 0),[L,M]=(0,T.useState)(void 0),[x,E]=(0,T.useState)(void 0),[b,A]=(0,T.useState)(void 0),[_,F]=(0,T.useState)(void 0),[K,Y]=(0,T.useState)(void 0),[H,J]=(0,T.useState)(void 0),[ie,ce]=(0,T.useState)(void 0);(0,T.useEffect)(()=>{if(o===void 0)return;let v=!0;return e.skillNamesFor(o).then(C=>{v&&u(C)},()=>{v&&u(new Set)}),()=>{v=!1}},[o]);let k=Ne(g,v=>y.has(v)),I=yr(k,g,g.length)&&!ve(m)?k?.name:void 0,P=Sr(g,v=>y.has(v)),U=P!==void 0&&!ve(m)&&x!==g,rn=P!==void 0&&!ve(m),z=br(g,v=>y.has(v),f?.assists??[]),ae=f?.catalogs?.workflows??[],D=z!==void 0&&ae.length>0&&!ve(m)&&K!==g&&!U,Le=k?.name??h;(0,T.useEffect)(()=>{if(o===void 0||Le===void 0){c(void 0);return}let v=!0;return e.loadProfile(o,Le).then(C=>{v&&c(C)},()=>{v&&c(void 0)}),()=>{v=!1}},[o,Le]),(0,T.useEffect)(()=>{if(r===void 0||I===void 0){R(void 0);return}let v=()=>R(Tr(r,I));return v(),Kn(r,v)},[r,I,g,o]);let te=(0,T.useRef)(null),re=(0,T.useRef)(null),on=()=>{te.current!==null&&clearTimeout(te.current),te.current=null},ze=()=>{re.current!==null&&clearTimeout(re.current),re.current=null};(0,T.useEffect)(()=>{if(r===void 0||o===void 0)return;let v=q=>{let G=q.target;if(!(G instanceof r.defaultView.Element))return;let se=G.closest("[data-composer-text-ref]");if(se===null)return;let X=_r(se.textContent??"");X!==void 0&&(ze(),on(),te.current=setTimeout(()=>{te.current=null,w(X),R(Tr(r,X)),M(e.loadUsage(o,X))},ts))},C=q=>{let G=q.target;G instanceof r.defaultView.Element&&G.closest("[data-composer-text-ref]")!==null&&(on(),ze(),re.current=setTimeout(()=>{re.current=null,w(void 0)},Er))};return r.addEventListener("pointerover",v,!0),r.addEventListener("pointerout",C,!0),()=>{on(),ze(),r.removeEventListener("pointerover",v,!0),r.removeEventListener("pointerout",C,!0)}},[r,o]),(0,T.useEffect)(()=>{if(r===void 0||h===void 0)return;let v=C=>{C.key==="Escape"&&w(void 0)};return r.addEventListener("keydown",v),()=>r.removeEventListener("keydown",v)},[r,h]);let ee=(0,T.useRef)(g);ee.current=g;let Ae=(0,T.useRef)(void 0);Ae.current=t.inputActions??(o===void 0?void 0:e.actionsFor(o));let Ie=(0,T.useRef)([]);Ie.current=es({draft:g,draftRev:d.draftRev,phase:m,occurrences:p??d.occurrences});let Hn=(0,T.useRef)(void 0),Wn=(0,T.useRef)(void 0);return(0,T.useEffect)(()=>{if(r===void 0||I===void 0||S===void 0)return;let v=is(f?.argumentHint);if(v.length===0)return;let C=hs(r,S,v);return r.body.append(C),()=>C.remove()},[r,I,S,f]),(0,T.useEffect)(()=>{if(r===void 0||h===void 0||U)return;let v=ys(r,e,{name:h,profile:f,usage:L,box:S,sessionId:o,getActions:()=>Ae.current,getDraft:()=>ee.current,onEnter:ze,onLeave:()=>{on(),ze(),re.current=setTimeout(()=>{re.current=null,w(void 0)},Er)}});return r.body.append(v),()=>v.remove()},[r,h,f,L,S,o,U]),(0,T.useEffect)(()=>{if(r===void 0||!U){A(void 0);return}let v=()=>A(Ir(r));return v(),Kn(r,v)},[r,U,g,o]),(0,T.useEffect)(()=>{if(r===void 0||!U||P===void 0)return;let v=dn(f?.params??[],P.query);if(v.length===0||b===void 0)return;let C=gs(r,{name:P.name,match:P,params:v,selected:_e(_,v.length)??0,getActions:()=>Ae.current,getDraft:()=>ee.current,getOccurrences:()=>Ie.current});return Hn.current=C,r.body.append(C),Nr(r,C,b),()=>{Hn.current=void 0,C.remove()}},[r,U,P,f,b,_]),(0,T.useEffect)(()=>{F(void 0)},[P?.query]),(0,T.useEffect)(()=>{if(r===void 0||!U)return;let v=C=>{C.key==="Escape"&&E(ee.current)};return r.addEventListener("keydown",v),()=>r.removeEventListener("keydown",v)},[r,U]),(0,T.useEffect)(()=>{if(r===void 0||!rn||P===void 0)return;let v=C=>{let q=kr(C.key,f?.params??[],P.query,C.isComposing,U);if(q==="pass")return;C.preventDefault(),C.stopPropagation();let G=dn(f?.params??[],P.query);if(q==="move"){let fe=G.length,pe=C.key==="ArrowUp"?"up":"down";F(be=>Pr(_e(be,fe),fe,pe));return}let se=Ae.current,X=se?.captureInsertion?.();if(se?.insertText===void 0||X===void 0)return;if(q==="insert"){let fe=_e(_,G.length),pe=fe===void 0?void 0:G[fe];if(pe===void 0)return;let be=Ve(ee.current,Ie.current,P,X.draftRev);if(be===void 0)return;se.insertText(Vn(pe.flag),be);return}let qe=xr(ee.current,Ie.current,X.draftRev);qe!==void 0&&se.insertText("",qe)};return r.addEventListener("keydown",v,!0),()=>r.removeEventListener("keydown",v,!0)},[r,rn,U,P,f,_]),(0,T.useEffect)(()=>{if(r===void 0||!U)return;let v=C=>{let q=Hn.current,G=C.target;q!==void 0&&G instanceof Node&&q.contains(G)||E(ee.current)};return r.addEventListener("pointerdown",v,!0),()=>r.removeEventListener("pointerdown",v,!0)},[r,U]),(0,T.useEffect)(()=>{if(r===void 0||!D){J(void 0);return}let v=()=>J(Ir(r));return v(),Kn(r,v)},[r,D,g,o]),(0,T.useEffect)(()=>{ce(void 0)},[z?.query]),(0,T.useEffect)(()=>{if(r===void 0||!D||z===void 0)return;let v=je(ae,z.query);if(v.length===0)return;let C=fs(r,{name:z.name,slot:z.slot,match:z,entries:v,selected:_e(ie,v.length)??0,getActions:()=>Ae.current,getDraft:()=>ee.current,getOccurrences:()=>Ie.current});return Wn.current=C,r.body.append(C),Nr(r,C,H),()=>{Wn.current=void 0,C.remove()}},[r,D,z,ae,ie,H]),(0,T.useEffect)(()=>{if(r===void 0||!D)return;let v=C=>{if(C.key==="Escape"){Y(ee.current);return}if(C.key!=="ArrowUp"&&C.key!=="ArrowDown"&&C.key!=="Enter"&&C.key!=="Tab"||C.key==="Tab"&&C.shiftKey)return;let q=vr(C.key,ae,z?.query??"",C.isComposing);if(q==="pass")return;if(C.preventDefault(),C.stopPropagation(),q==="insert"){let X=je(ae,z?.query??""),qe=_e(ie,X.length),fe=qe===void 0?void 0:X[qe];if(fe===void 0||z===void 0)return;let pe=Ae.current,be=pe?.captureInsertion?.();if(pe?.insertText===void 0||be===void 0)return;let zt=Ve(ee.current,Ie.current,z,be.draftRev);if(zt===void 0)return;pe.insertText(jn(fe.slug),zt);return}let G=je(ae,z?.query??"").length,se=C.key==="ArrowUp"?"up":"down";ce(X=>Pr(_e(X,G),G,se))};return r.addEventListener("keydown",v,!0),()=>r.removeEventListener("keydown",v,!0)},[r,D,z,ae,ie]),(0,T.useEffect)(()=>{if(r===void 0||!D)return;let v=C=>{let q=Wn.current,G=C.target;q!==void 0&&G instanceof Node&&q.contains(G)||Y(ee.current)};return r.addEventListener("pointerdown",v,!0),()=>r.removeEventListener("pointerdown",v,!0)},[r,D]),null}}function hs(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-hint",r.textContent=t.join(`
`);let o=n.right+Cr>cn(e)-rs;return r.style.left=`${o?n.left:n.right+Cr}px`,r.style.top=`${o?n.bottom+2:n.top}px`,r}function ys(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-panel",r.addEventListener("pointerenter",t.onEnter),r.addEventListener("pointerleave",t.onLeave);let o=e.createElement("div");o.className="dsh-better-skill-panel-title",o.textContent=`/${t.name}`,r.append(o);let i=t.profile?.description;if(i!==void 0&&i!==""){let d=e.createElement("div");d.className="dsh-better-skill-panel-desc",d.textContent=i,d.title=i,r.append(d)}let a=t.profile?.metadata??{},s=Object.keys(a);if(s.length>0){let d=e.createElement("div");d.className="dsh-better-skill-panel-section",d.append(Yn(e,n.translate("skill.metadata")));for(let g of s){let m=e.createElement("div");m.textContent=`${g}: ${a[g]??""}`,d.append(m)}r.append(d)}let l=t.profile?.path;if(l!==void 0&&l!==""){r.append(Yn(e,n.translate("skill.path")));let d=e.createElement("div");d.className="dsh-better-skill-panel-path",d.textContent=l,r.append(d)}if(t.usage!==void 0){let d=e.createElement("div");d.className="dsh-better-skill-panel-counts",d.textContent=`${n.translate("skill.usage.session")} ${t.usage.session}`,t.usage.workspace!==void 0&&(d.textContent+=` \xB7 ${n.translate("skill.usage.workspace")} ${t.usage.workspace}`),r.append(d)}let p=t.profile?.params??[];if(p.length>0&&t.getActions()?.insertText!==void 0){r.append(Yn(e,n.translate("skill.params")));for(let d of p)r.append(bs(e,n,t,d.flag,d.detail))}{let g=cn(e),m=as(i?.length??0,g);if(r.style.width=`${m}px`,t.box!==void 0){let y=Fr(t.box,un(e),r.offsetHeight,4);r.style.left=`${Mr(y.left,m,g,12)}px`,y.anchor==="above"?(r.style.bottom=`${un(e)-t.box.top+4}px`,r.style.top=""):(r.style.top=`${y.top}px`,r.style.bottom="")}}return r}function Yn(e,n){let t=e.createElement("div");return t.className="dsh-better-skill-panel-label",t.textContent=n,t}function bs(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className="dsh-better-skill-panel-param",i.title=n.translate("skill.hint.insert"),i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=r,i.append(a),o!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=o,i.append(s)}return i.addEventListener("click",()=>{let s=t.getActions();if(s?.insertText===void 0||s.captureInsertion===void 0)return;let l=s.captureInsertion();s.insertText(os(t.getDraft(),r),l)}),i}var Br="dsh-better/skill-enhancer.css",ws=`
.dsh-better-skill-hint {
  position: absolute;
  z-index: 5;
  /* Bounded so a long hint wraps instead of running off the composer: some
     skills carry a one-line 349-character argument-hint, which would otherwise
     extend past the window edge and get clipped. The ch unit keeps the bound
     readable rather than tied to a pixel width that ignores font size. */
  max-width: min(52ch, calc(100vw - 40px));
  pointer-events: none;
  user-select: none;
  white-space: pre-wrap;
  color: var(--dsw-alias-label-caption);
  font-size: inherit;
  line-height: inherit;
}
.dsh-better-skill-hint[hidden] {
  display: none;
}
.dsh-better-skill-panel {
  position: fixed;
  z-index: 60;
  /* Width is chosen by the caller from the description's real length, so the
     stylesheet only bounds it: narrow enough to feel like a tooltip for skills
     with a one-line description, wide enough for the ~200-character ones that
     dominate the installed catalog. The 640px ceiling is where 200 Chinese
     characters land on ~4 lines; wider stops paying for itself because the
     panel would then cover the transcript it is anchored over. */
  min-width: 240px;
  max-width: min(640px, calc(100vw - 24px));
  max-height: min(420px, 60vh);
  overflow: auto;
  box-sizing: border-box;
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  border-radius: var(--dsw-radius-md, 12px);
  /* Opaque on purpose: the panel floats over arbitrary page content and must not
     pick it up through a translucent fill. Layer-2 is the host's raised-surface
     token, which is opaque on a stock theme \u2014 but a skin may publish it as a
     translucent ground colour so its picture shows through the shell's panels,
     so the solid twin below restores alpha 1 and keeps the skin's hue. A browser
     without relative-colour syntax drops it and keeps the previous declaration.
     menu-surface-fill stays out: it is translucent by design. */
  background: var(--dsw-alias-bg-layer-2, #ffffff);
  background: rgb(from var(--dsw-alias-bg-layer-2, #ffffff) r g b / 1);
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-better-skill-panel-title {
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 600;
}
.dsh-better-skill-panel-desc {
  margin-bottom: 8px;
  color: var(--dsw-alias-label-secondary);
  /* Long descriptions (the catalog runs to 895 characters) must not turn the
     panel into a wall of text: four lines is roughly the 200-character budget
     the width above is sized for, and anything past it is reachable by hovering
     the title, which carries the full string. */
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
  line-clamp: 4;
  overflow: hidden;
}
.dsh-better-skill-panel-section {
  margin-top: 8px;
}
.dsh-better-skill-panel-label {
  color: var(--dsw-alias-label-caption);
  font-size: 11px;
  text-transform: none;
}
.dsh-better-skill-panel-path {
  color: var(--dsw-alias-label-secondary);
  font-family: var(--dsw-font-mono, ui-monospace, monospace);
  font-size: 11px;
  word-break: break-all;
}
.dsh-better-skill-panel-param {
  display: flex;
  gap: 8px;
  align-items: baseline;
  width: 100%;
  padding: 3px 6px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.dsh-better-skill-panel-param:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-better-skill-panel-param:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 1px;
}
/* The keyboard moves the highlight, so it has to be visible without the pointer:
   the same fill as hover, because a row that is current and a row under the
   pointer mean the same thing here \u2014 the same deal the catalogue panel struck. */
.dsh-better-skill-panel-param-selected {
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-better-skill-panel-param-flag {
  flex: none;
  color: var(--dsw-alias-state-business-primary);
  font-family: var(--dsw-font-mono, ui-monospace, monospace);
}
.dsh-better-skill-panel-param-detail {
  overflow: hidden;
  color: var(--dsw-alias-label-caption);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-better-skill-panel-counts {
  display: flex;
  gap: 12px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
}
/* The parameter candidate list. It shares the hover panel's surface treatment
   and z-index because the two never appear together: the hover panel is
   suppressed while this one is open, so a different fill or shadow would read as
   a glitch at the handover. The width is fixed by the caller rather than sized
   from content, because a list that resizes as the user types moves the row
   under the pointer. */
.dsh-better-skill-params {
  position: fixed;
  z-index: 60;
  min-width: 240px;
  max-width: min(640px, calc(100vw - 24px));
  max-height: min(420px, 60vh);
  overflow: auto;
  box-sizing: border-box;
  padding: 6px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  border-radius: var(--dsw-radius-md, 12px);
  /* The hover panel's surface, opaque for the same reason. */
  background: var(--dsw-alias-bg-layer-2, #ffffff);
  background: rgb(from var(--dsw-alias-bg-layer-2, #ffffff) r g b / 1);
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-better-skill-params-title {
  padding: 2px 6px 4px;
  color: var(--dsw-alias-label-caption);
  font-size: 11px;
}
/* The workflow catalogue panel. Its fill is the slash menu's, not the solid
   layer the hover panel uses: this list opens beside the skill alias menu, and
   a different card behind it reads as a second surface. The fill is translucent,
   so it also takes that menu's blur; without the blur the page shows through as
   noise instead of the menu's tint. */
.dsh-better-skill-catalog {
  position: fixed;
  z-index: 60;
  min-width: 240px;
  max-width: min(640px, calc(100vw - 24px));
  max-height: min(420px, 60vh);
  overflow: auto;
  box-sizing: border-box;
  padding: 6px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--dsw-specific-menu, #303136a3);
  backdrop-filter: var(--dsw-menu-backdrop-filter, blur(40px) saturate(150%));
  -webkit-backdrop-filter: var(--dsw-menu-backdrop-filter, blur(40px) saturate(150%));
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-better-skill-catalog-title {
  padding: 2px 6px 4px;
  color: var(--dsw-alias-label-caption);
  font-size: 11px;
}
.dsh-better-skill-catalog-row {
  display: flex;
  gap: 8px;
  align-items: baseline;
  width: 100%;
  padding: 3px 6px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.dsh-better-skill-catalog-row:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
/* The keyboard moves the highlight, so it has to be visible without the pointer:
   the same fill as hover, because a row that is current and a row under the
   pointer mean the same thing here. */
.dsh-better-skill-catalog-selected {
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-better-skill-catalog-row:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 1px;
}
.dsh-better-skill-catalog-slug {
  flex: none;
  color: var(--dsw-alias-state-business-primary);
  font-family: var(--dsw-font-mono, ui-monospace, monospace);
}
.dsh-better-skill-catalog-summary {
  overflow: hidden;
  color: var(--dsw-alias-label-caption);
  text-overflow: ellipsis;
  white-space: nowrap;
}
/* The matched run inside a slug or a goal. A mark carries a browser default
   background, which is unreadable on the panel's own fill, so both are stated. */
.dsh-better-skill-catalog-mark {
  border-radius: 2px;
  background: var(--dsw-alias-interactive-bg-hover);
  color: inherit;
  font-weight: 600;
}
`;function Gr(e){if(e===void 0)return()=>{};let n=`style[data-plugin-css=${JSON.stringify(Br)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Br,t.textContent=ws,e.head.append(t),()=>t.remove()}function Ur(e,n,t){if(n===void 0||n===""||e.length===0)return;let r=0;for(let o of e){if(o.cwd!==n)continue;let i=o.usage?.[t];typeof i=="number"&&Number.isFinite(i)&&(r+=i)}return r}var N=require("react");var vs="@deepseek-ai/dsh-client-ui-commands/PopupSelectView.module.css";function $r(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${vs}"]`)?.textContent??"",r=i=>new RegExp(`\\.(\\w+_${i})\\{`,"u").exec(t)?.[1],o={badges:"dshBetter_badges",badgeChip:"dshBetter_badgeChip",badgeChipOn:"dshBetter_badgeChipOn",card:r("card"),viewport:r("viewport"),row:r("row"),rowActive:r("rowActive"),label:r("label"),labelText:r("labelText"),badge:r("badge"),detail:r("detail"),check:r("check"),status:r("status"),search:r("search"),error:r("error"),errorText:r("errorText"),retry:r("retry")};for(let[i,a]of Object.entries(o))if(!(i==="badges"||i==="badgeChip"||i==="badgeChipOn")&&a===void 0)return;return o}function Qn(e,n){for(let t of e)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return r.reasoning}}function zr(e,n){let t=Qn(e,n)?.efforts;return t===void 0?[]:[...t]}function qr(e,n){if(e.length===0)return;let t=r=>r!==void 0&&e.some(o=>o.id===r);return t(n.remembered)?n.remembered:n.isCurrent&&t(n.currentEffort)?n.currentEffort:t(n.defaultEffort)?n.defaultEffort:e[0]?.id}function Ss(e){return e.length>1}function jr(e){return Ss(e)?e:[]}var ne=require("react/jsx-runtime");function fn(e){let n=e.group?.name;if(n===void 0)return;let t=`${n}/`,r=e.id.startsWith(t)?e.id.slice(t.length):e.id;return{provider:n,model:r}}function ks(e,n){let t=fn(e);return jr(t===void 0?[]:zr(n??[],t))}function Vr({option:e,active:n,catalog:t,pointed:r,classes:o,primitives:i,onChoose:a,onPickEffort:s,onHover:l,t:p}){let d=ks(e,t),g=i.IconCheckOutlineRegular;return(0,ne.jsxs)("div",{role:"option","aria-selected":n,"aria-label":e.badge===void 0?void 0:`${e.label} ${e.badge}`,className:n?`${o.row} ${o.rowActive}`:o.row,onClick:a,onMouseEnter:l,children:[(0,ne.jsxs)("span",{className:o.label,children:[(0,ne.jsx)("span",{className:o.labelText,children:e.label}),e.badge!==void 0&&(0,ne.jsx)("sup",{className:o.badge,children:e.badge})]}),e.detail!==void 0&&(0,ne.jsx)("span",{className:o.detail,children:e.detail}),d.length>0&&(0,ne.jsx)("span",{className:o.badges,role:"group","aria-label":p?.("listbox.aria")??"",children:d.map(m=>(0,ne.jsx)("button",{type:"button",className:m.id===r?`${o.badgeChip} ${o.badgeChipOn}`:o.badgeChip,title:m.description??m.name,onClick:y=>{y.stopPropagation(),s(m.id)},children:m.name},m.id))}),e.active===!0&&d.length===0&&(0,ne.jsx)("span",{className:o.check,children:g===void 0?null:(0,ne.jsx)(g,{})})]})}function pn(e){let n=new Map;for(let t of e){let r=t.group?.name,o=n.get(r);o!==void 0?o.rows.push(t):n.set(r,{group:t.group,rows:[t]})}return[...n.values()]}function gn(e){let n=pn(e);return n.some(t=>t.group!==void 0)?n.flatMap(t=>t.rows):[...e]}function Kr(e,n,t){return t===void 0?e.filter(r=>r.label.toLowerCase().includes(n)):pn(e).flatMap(r=>t(r.rows.map(o=>({name:o.label,option:o})),n).map(o=>o.option))}var et=new WeakSet;async function Yr(e,n){let t=e.binding,r=e.state.getSnapshot();if(t===null||r.submitting||et.has(e))return;et.add(e);let o=!1;e.state.set?.({...r,submitting:!0,confirming:null,acknowledged:!1,error:null});try{let i=n();if(i===void 0)return;await i,t!==null&&e.binding===t&&e.deps?.consume?.(t.segment)}catch(i){console.error("[dsh-better] /model direct selection failed:",i),o=!0,e.binding===t&&e.state.set?.({...e.state.getSnapshot(),submitting:!1,error:xs(i)})}finally{et.delete(e),!o&&e.binding===t&&e.dismiss({focusComposer:!0})}}function xs(e){return e instanceof Error?e.message:String(e)}var Es="@deepseek-ai/dsh-client-ui-primitives";function mn(e){if(e===null)return{};let n;try{n=e(Es)}catch{return{}}if(n===null||typeof n!="object")return{};let t=n,r=c=>typeof c=="function"||typeof c=="object"&&c!==null,o=c=>{let h=t[c];return r(h)?h:void 0},i=c=>{let h=t[c];return typeof h=="function"?h:void 0},a={},s=o("MenuSurface");s!==void 0&&(a.MenuSurface=s);let l=o("MenuGroup");l!==void 0&&(a.MenuGroup=l);let p=o("IconCheckOutlineRegular");p!==void 0&&(a.IconCheckOutlineRegular=p);let d=o("IconDataOutlineRegular");d!==void 0&&(a.IconDataOutlineRegular=d);let g=o("IconChevronDownOutlineRegular");g!==void 0&&(a.IconChevronDownOutlineRegular=g);let m=o("Tag");m!==void 0&&(a.Tag=m);let y=i("useAnchoredMaxHeight");y!==void 0&&(a.useAnchoredMaxHeight=y);let u=i("observeStickyMenuGroups");u!==void 0&&(a.observeStickyMenuGroups=u);let f=i("rankByName");return f!==void 0&&(a.rankByName=f),a}function Cs(e){if(e===void 0)return[];let n=[e.name,e.label].map(t=>t.trim().toLowerCase()).filter(t=>t!=="");return[...new Set(n)]}function Rs(e,n){return Cs(e.group).some(t=>t.includes(n))}function Ts(e,n,t,r){return t==="fuzzy-label"?Kr(e,n,r):gn(e).filter(o=>o.label.toLowerCase().includes(n)||o.detail?.toLowerCase().includes(n)===!0)}function Jr(e,n,t,r){let o=n.trim().toLowerCase();if(o==="")return gn(e);let i=Ts(e,o,t,r),a=new Set(i),s=gn(e).filter(l=>!a.has(l)&&Rs(l,o));return[...i,...s]}var $=require("react/jsx-runtime"),eo="model",Xr=320;function Ls(e){return e.command!==eo||!e.open||e.status!=="ready"||e.confirming!==null||e.options.length===0?!1:e.submitting||e.error===null}function As(e){return e===void 0?!1:/Android|iPhone|iPad|iPod/i.test(e.userAgent)||e.platform==="MacIntel"&&e.maxTouchPoints>1}var Is={subscribe:()=>()=>{},getSnapshot:()=>({open:!1,command:null,status:"pending",options:[],search:"",searchLabels:null,searchMode:"substring",active:0,submitting:!1,confirming:null,acknowledged:!1,error:null})};function no(e){let n=mn(e.load);function t(r){let o=r.popup,i=o?.state??Is,a=(0,N.useCallback)(d=>i.subscribe(d),[i]),s=(0,N.useCallback)(()=>i.getSnapshot(),[i]),l=(0,N.useSyncExternalStore)(a,s),p=e.native();return o===void 0||p===void 0?null:!Ls(l)||o.settle===void 0?(0,$.jsx)(p,{...r}):(0,$.jsx)(Ps,{popup:o,state:l,t:r.t,primitives:n,doc:e.document,catalog:r.catalog,current:r.current,selectModel:r.selectModel})}return t}function Ps({popup:e,state:n,t,primitives:r,doc:o,catalog:i,current:a,selectModel:s}){let l=(0,N.useRef)(null),p=(0,N.useRef)(null),d=(0,N.useRef)(null),g=(0,N.useMemo)(()=>$r(o),[o]),m=n.searchMode,y=(0,N.useMemo)(()=>Jr(n.options,n.search,m,r.rankByName),[n.options,n.search,m,r.rankByName]),u=(0,N.useMemo)(()=>pn(y),[y]),[f,c]=(0,N.useState)({}),[h,w]=(0,N.useState)(()=>Zr(y));(0,N.useEffect)(()=>{w(Zr(y))},[n.search,n.options]);let S=Qr(y,h),R=Os(r,l,n);(0,N.useEffect)(()=>{let k=d.current;if(!(k===null||r.observeStickyMenuGroups===void 0))return r.observeStickyMenuGroups(k)},[r.observeStickyMenuGroups,n.open,n.status,u]),(0,N.useEffect)(()=>{l.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({block:"nearest"})},[S,y]),(0,N.useEffect)(()=>{if(!n.open)return;let k=I=>{let P=l.current;P!==null&&I.target instanceof Node&&P.contains(I.target)||e.dismiss()};return o?.addEventListener("pointerdown",k,!0),()=>{o?.removeEventListener("pointerdown",k,!0)}},[o,e,n.open]),(0,N.useEffect)(()=>{n.open&&(As(o?.defaultView?.navigator)||p.current?.focus())},[o,n.open]);let L=(0,N.useCallback)((k,I)=>{if(I===void 0||s===void 0){e.settle?.(e.binding,k);return}let P=fn(k);if(P===void 0){e.settle?.(e.binding,k);return}Yr(e,()=>s({...P,reasoningEffort:I}))},[e,s]),M=(0,N.useCallback)(k=>{let I=fn(k);if(I===void 0)return;let P=Qn(i??[],I);return qr(P?.efforts??[],{remembered:f[k.id],isCurrent:a?.provider===I.provider&&a?.model===I.model,currentEffort:a?.reasoningEffort,defaultEffort:P?.defaultEffort})},[i,a,f]),x=(0,N.useCallback)(k=>{L(k,M(k))},[M,L]),E=(0,N.useCallback)((k,I)=>{c(P=>({...P,[k.id]:I})),L(k,I)},[L]),b=(0,N.useCallback)(()=>{let k=y[S];k!==void 0&&x(k)},[S,x,y]),A=(0,N.useCallback)(k=>{y.length!==0&&w(I=>(Qr(y,I)+k+y.length)%y.length)},[y]),_=k=>{switch(k.key){case"ArrowDown":k.preventDefault(),A(1);return;case"ArrowUp":k.preventDefault(),A(-1);return;case"Enter":k.preventDefault(),b();return;case"Tab":if(!k.shiftKey&&y.length===0)return;k.preventDefault(),k.shiftKey?e.dismiss({focusComposer:!0}):b();return;case"Escape":k.preventDefault(),e.dismiss({focusComposer:!0});return;default:}};if(g===void 0)return null;let F=n.searchLabels?.placeholder??t?.("search.placeholder")??"",K=n.searchLabels===null?t?.("status.empty")??"":n.options.length===0?n.searchLabels.empty:n.searchLabels.noResults,Y=(k,I)=>(0,$.jsx)(Vr,{option:k,active:I===S,catalog:i,pointed:I===S?M(k):void 0,classes:g,primitives:r,onChoose:()=>{x(k)},onPickEffort:P=>{E(k,P)},onHover:()=>{w(I)},t},k.id),H=0,J=u.map(({group:k,rows:I})=>{let P=I.map(U=>Y(U,H++));return k===void 0?(0,$.jsx)(N.Fragment,{children:P},"ungrouped"):r.MenuGroup===void 0?(0,$.jsx)(N.Fragment,{children:P},`group:${k.name}`):(0,$.jsx)(r.MenuGroup,{label:k.label,children:P},`group:${k.name}`)}),ie=(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("input",{ref:p,className:g.search,type:"text",placeholder:F,"aria-label":t?.("search.aria")??"",value:n.search,readOnly:n.submitting,onChange:k=>{e.setSearch(k.currentTarget.value)}}),n.submitting&&(0,$.jsx)("div",{className:g.status,children:t?.("status.applying")??""}),!n.submitting&&y.length===0&&(0,$.jsx)("div",{className:g.status,children:K}),y.length>0&&(0,$.jsx)("div",{ref:d,role:"listbox","aria-label":t?.("listbox.aria")??"",className:g.viewport,children:J})]}),ce={className:g.card,style:{maxHeight:R},"aria-label":t?.("overlay.aria")??eo,onKeyDown:_};return r.MenuSurface===void 0?(0,$.jsx)("div",{ref:l,...ce,children:ie}):(0,$.jsx)(r.MenuSurface,{ref:l,...ce,children:ie})}function Zr(e){let n=e.findIndex(t=>t.active===!0);return n===-1?0:n}function Qr(e,n){return e.length===0?0:Math.min(Math.max(n,0),e.length-1)}function Os(e,n,t){let r=e.useAnchoredMaxHeight;return r===void 0?Xr:r(n,Xr,t)}var Q=require("react");var Ns=/\s/u;function Ye(e){return Ns.test(e)?`@"${e}"`:`@${e}`}var nt="application/x-dsh-composer+json";var _s=Object.freeze({png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",avif:"image/avif",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff"});function to(e){return JSON.stringify({v:1,text:e.text,attachments:e.attachments.map(n=>({path:n.path,name:n.name,type:n.type,kind:n.kind}))})}function ro(e){if(typeof e!="string"||e==="")return;let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(t.v!==1)return;let r=typeof t.text=="string"?t.text:"",o=Array.isArray(t.attachments)?t.attachments:[],i=[];for(let a of o){if(a===null||typeof a!="object")continue;let s=a,l=s.path;typeof l!="string"||l===""||i.push({path:l,name:typeof s.name=="string"&&s.name!==""?s.name:rt(l),type:typeof s.type=="string"?s.type:"",kind:s.kind==="image"?"image":"file"})}return{text:r,attachments:i}}function tt(e,n){if(n.length===0)return e;let t=n.join(`
`);return e===""?t:`${e.replace(/\n+$/u,"")}

${t}`}function oo(e){if(e==="")return;let n=e.split(`
`),t=[],r=n.length;for(let i=n.length-1;i>=0;i-=1){let a=n[i]??"";if(a.trim()===""){if(t.length>0){r=i;continue}continue}let s=Ds(a);if(s===void 0)break;t.unshift(s),r=i}return t.length===0?void 0:{text:n.slice(0,r).join(`
`).replace(/\n+$/u,""),paths:t}}function Ds(e){let n=e.trim();if(n.startsWith("@")&&(n=n.slice(1)),n.startsWith('"')&&n.endsWith('"')&&n.length>1&&(n=n.slice(1,-1)),n!==""&&Ms(n)&&!/[\u0000-\u001f\u007f]/u.test(n)&&!/["\u2018\u2019\u201c\u201d\u300c\u300d\u300e\u300f\u3002\uff01\uff1f\uff1b\uff1a\uff0c\u3001\u2026*?;<>|&$`!#=]/u.test(n)&&!/(?:^|\s)-{1,2}\S/u.test(n)&&!/ line:\d+(?:-\d+)?$/u.test(n))return n}function Ms(e){return e.startsWith("/")||/^[A-Za-z]:[/\\]/u.test(e)||e.startsWith("\\\\")}function io(e){let n=/\.([A-Za-z0-9]+)$/u.exec(e);if(n!==null)return _s[n[1]?.toLowerCase()??""]}function rt(e){return e.split(/[\\/]/u).filter(t=>t!=="").at(-1)??e}function ao(e,n){let t=new Set(n),r=[],o=[];for(let i of e){if(t.has(i.path)){o.push(i.path);continue}t.add(i.path),r.push(i)}return{accepted:r,duplicates:o}}var De=require("react/jsx-runtime"),Fs="data-dsh-better-attach-item",Hs="data-dsh-better-attach-selected",Ws=4500,Bs=new Set(["a","c","x","insert"]),Gs=new Set(["meta","control","shift","alt","altgraph","capslock","os"]);function lo(e){function n(t){let r=e.native();return r===void 0?null:(0,De.jsx)(Us,{native:r,props:t,deps:e})}return n}function Us({native:e,props:n,deps:t}){let r=(0,Q.useRef)(null),[o,i]=(0,Q.useState)(!1),[a,s]=(0,Q.useState)(null),l=(n.attachments??[]).length>0,p=(0,Q.useRef)(n);p.current=n;let d=(0,Q.useRef)(o);d.current=o;let g=(y,u)=>n.t?.(y,u)??t.translate()?.(y,u)??"",m=(0,Q.useRef)(g);return m.current=g,(0,Q.useEffect)(()=>{let y=r.current;if(y===null)return;let u=y.querySelector('[role="group"]');if(u!==null)for(let f of Array.from(u.children)){if(!(f instanceof HTMLElement))continue;f.toggleAttribute(Fs,!0);let c=js(f);c!==null&&c.toggleAttribute(Hs,o)}},[o,n.attachments]),(0,Q.useEffect)(()=>{if(a===null)return;let y=globalThis.setTimeout(()=>{s(null)},Ws);return()=>{globalThis.clearTimeout(y)}},[a]),(0,Q.useEffect)(()=>{let y=r.current;if(y===null)return;let u=y.closest("[data-composer-card]");if(!(u instanceof HTMLElement))return;let f=u.ownerDocument,c=b=>(b instanceof Element?b:b instanceof Node?b.parentElement:null)?.closest("[contenteditable]")??null,h=()=>{d.current&&i(!1)},w=()=>{let b=u.ownerDocument.getSelection();return b!==null&&!b.isCollapsed&&b.toString()!==""},S=b=>b instanceof Node&&u.contains(b),R=b=>{let A=b.key.toLowerCase();if(Gs.has(A))return;let _=b.metaKey||b.ctrlKey;if(_&&!b.altKey&&A==="a"){S(b.target)&&c(b.target)?.getAttribute("contenteditable")==="true"&&i(!0);return}if(_&&!b.altKey&&A==="c"&&d.current&&S(b.target)&&!w()){b.preventDefault(),zs(p.current,t,s,m.current);return}_&&!b.altKey&&Bs.has(A)||h()},L=()=>{h()},M=b=>{let _=p.current.attachments??[],F=b.clipboardData;if(!d.current||_.length===0||F===null)return;let K=[],Y=[];for(let H of _){let J=t.pathOf(H.file);if(J===""){Y.push(H.file.name);continue}K.push({path:J,name:H.file.name,type:H.file.type,kind:H.kind})}if(K.length>0){let H=F.getData("text/plain");F.setData(nt,to({text:H,attachments:K})),F.setData("text/plain",tt(H,K.map(J=>J.path)))}Y.length>0&&s(m.current("attach.copySkipped",{count:String(Y.length)}))},x=b=>{let A=b.clipboardData;if(A===null||c(b.target)===null||Array.from(A.types).includes("Files"))return;let _=()=>p.current,F=ro(A.getData(nt)),K=F===void 0?oo(A.getData("text/plain")):void 0;if(F===void 0&&K===void 0)return;let Y=$s(p.current.phase?.(),m.current);if(Y!==void 0){b.preventDefault(),b.stopPropagation(),s(Y);return}if(b.preventDefault(),b.stopPropagation(),h(),F!==void 0){so(F,_,t,s,m.current);return}K!==void 0&&so({text:K.text,attachments:K.paths.map(H=>{let J=io(H)??"";return{path:H,name:rt(H),type:J,kind:J===""?"file":"image"}})},_,t,s,m.current)};f.addEventListener("keydown",R,!0),u.addEventListener("paste",x,!0);let E=b=>{let A=b.relatedTarget;A instanceof Node&&u.contains(A)||h()};return u.addEventListener("focusout",E),f.addEventListener("copy",M),f.addEventListener("pointerdown",L,!0),()=>{f.removeEventListener("keydown",R,!0),f.removeEventListener("copy",M),u.removeEventListener("paste",x,!0),u.removeEventListener("focusout",E),f.removeEventListener("pointerdown",L,!0)}},[t]),(0,De.jsxs)("div",{ref:r,className:l?"dshBetter_railHost":"dshBetter_railHostEmpty",children:[(0,De.jsx)(e,{...n}),a!==null&&(0,De.jsx)("div",{className:"dshBetter_attachNotice",role:"status",children:a})]})}function $s(e,n){return ve(e)?n("attach.pasteBusy"):void 0}function zs(e,n,t,r){let o=e.attachments??[],i=[],a=0;for(let s of o){let l=n.pathOf(s.file);l===""?a+=1:i.push(l)}i.length>0&&globalThis.navigator?.clipboard?.writeText(tt("",i)).catch(()=>{t(r("attach.copyFailed"))}),a>0&&t(r("attach.copySkipped",{count:String(a)}))}function so(e,n,t,r,o){let i=n();if(ot(i,e.text),e.attachments.length===0)return;let a=t.reader(),s=i.sessionId;if(a===void 0||s===void 0){ot(i,e.attachments.map(d=>d.path).join(`
`));return}let l=(i.attachments??[]).map(d=>t.pathOf(d.file)).filter(d=>d!==""),{accepted:p}=ao(e.attachments,l);p.length!==0&&(async()=>{let d=[],g=[],m=0;for(let u of p){let f=await qs(a,s,u);f.kind==="file"?d.push(f.file):f.kind==="mention"?g.push(f.mention):m+=1}let y=n();g.length>0&&ot(y,g.join(" ")),d.length>0&&y.onAddFiles?.(d),m>0&&r(o("attach.pasteMissing",{count:String(m)})),g.length>0&&r(o("attach.pasteReferenced",{count:String(g.length)}))})()}function ot(e,n){if(n==="")return;let t=e.inputActions,r=t?.captureInsertion?.();t?.insertText===void 0||r===void 0||t.insertText(n,r)}async function qs(e,n,t){let r=await e.readBytes?.(n,t.path,{});if(r!==void 0&&r.ok)return{kind:"file",file:new File([r.value.data],t.name,{type:t.type})};let o=await e.stat?.(n,t.path);return o!==void 0&&o.ok?{kind:"mention",mention:Ye(t.path)}:{kind:"missing"}}function js(e){let n=e.querySelector("img")?.parentElement;if(n!=null)return n;let t=e.firstElementChild;return t instanceof HTMLElement?t:null}var Vs="better.focusComposer",Ks=Object.freeze(["focus input","focus composer","message input"]),Je="command.focusComposer",Ys=Object.freeze(["page","editable","terminal"]),Js=Object.freeze({"desktop:macos":{code:"Space",modifiers:["primary"]},"desktop:windows":{code:"Space",modifiers:["primary","shift"]},"web:macos":{code:"Space",modifiers:["primary","shift"]},"web:windows":{code:"Space",modifiers:["primary","shift"]}}),Xs="[data-composer-input], [role='textbox'][aria-multiline='true']";function co(e){return e===void 0||typeof e.querySelector!="function"?!1:e.querySelector(Xs)!=null}function it(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}var uo=e=>typeof e=="string"&&e!==""?e:void 0;function Xe(e){let t=it(e,"uiSession")?.adapter?.current?.getSnapshot?.();if(t!==void 0)return uo(t.key);let r=it(e,"sessions");return uo(r?.list?.getSnapshot?.()?.current)}function fo(e,n){try{let t=e.sessions?.scope?.(n);if(t===void 0)return!1;let o=it(t,"conversation")?.input?.for?.(t);return o===void 0||typeof o.focus!="function"?!1:(o.focus(),!0)}catch{return!1}}function Zs(e){return(n={})=>{if(n.modal!=null)return{status:"pass"};if(!e.composerMounted())return{status:"pass"};let t=e.currentSessionId();return t===void 0?{status:"pass"}:{status:"handled",run:()=>{e.focusComposer(t)}}}}function Qs(e,n){return{id:Vs,label:n,aliases:Ks,defaults:Js,regions:Ys,modals:[],resolve:Zs(e)}}function po(e,n,t,r){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Qs(n,t))}catch(o){return r?.(o instanceof Error?o.message:String(o)),()=>{}}}var go=Object.freeze({zh:{"overlay.aria":"\u9009\u62E9\u6A21\u578B","listbox.aria":"\u6A21\u578B\u5339\u914D\u9879","search.aria":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B","search.placeholder":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B\u2026","status.empty":"\u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\u3002","status.applying":"\u6B63\u5728\u5207\u6362\u2026",retry:"\u91CD\u8BD5","trigger.selectAria":"\u9009\u62E9\u6A21\u578B","trigger.aria":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.ariaEffort":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u63A8\u7406\u7B49\u7EA7 {effort}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.fallback":"\u9009\u62E9\u6A21\u578B","trigger.loading":"\u52A0\u8F7D\u6A21\u578B\u2026",[Je]:"\u805A\u7126\u8F93\u5165\u6846","attach.copySkipped":"{count} \u4E2A\u9644\u4EF6\u6765\u81EA\u526A\u8D34\u677F\u3001\u6CA1\u6709\u672C\u5730\u8DEF\u5F84\uFF0C\u672A\u590D\u5236","attach.pasteMissing":"{count} \u4E2A\u9644\u4EF6\u5BF9\u5E94\u7684\u6587\u4EF6\u5DF2\u4E0D\u5B58\u5728\uFF0C\u672A\u7C98\u8D34","attach.pasteReferenced":"{count} \u4E2A\u9644\u4EF6\u8D85\u51FA\u5355\u6B21\u8BFB\u53D6\u4E0A\u9650\uFF0C\u5DF2\u6539\u4E3A\u8DEF\u5F84\u5F15\u7528","attach.copyFailed":"\u6D4F\u89C8\u5668\u62D2\u7EDD\u4E86\u8FD9\u6B21\u526A\u8D34\u677F\u5199\u5165","attach.pasteBusy":"\u6D88\u606F\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u7C98\u8D34","compaction.reading":"\u538B\u7F29 {count} \u6B21","compaction.readingOne":"\u538B\u7F29 1 \u6B21","compaction.tooltip":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21","compaction.tooltipWithFailures":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21\uFF0C\u53E6\u6709 {failures} \u6B21\u538B\u7F29\u5931\u8D25","tabs.nav":"Tab \u7BA1\u7406","tabs.heading":"Tab \u7BA1\u7406","tabs.chat":"\u5BF9\u8BDD","tabs.chatNote":"\u56FA\u5B9A\u5728\u6807\u7B7E\u680F\u6700\u524D\uFF0C\u4E0D\u53EF\u9690\u85CF\u6216\u62D6\u52A8","tabs.empty":"\u8FD8\u6CA1\u6709\u63D2\u4EF6\u6CE8\u518C\u4F1A\u8BDD\u6807\u7B7E\u3002","tabs.show":"\u5728\u6807\u7B7E\u680F\u663E\u793A{label}","tabs.hide":"\u4ECE\u6807\u7B7E\u680F\u9690\u85CF{label}","alias.nav":"\u6280\u80FD\u522B\u540D","alias.heading":"\u6280\u80FD\u522B\u540D","alias.prefix.title":"\u9700\u8981\u659C\u6760\u524D\u7F00","alias.prefix.on":"\u6253\u5F00\u5219\u9700\u8981\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.prefix.off":"\u6253\u5F00\u5219\u65E0\u9700\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.table.keyword":"\u5173\u952E\u8BCD","alias.table.target":"\u6280\u80FD\u6216\u547D\u4EE4","alias.table.params":"\u53C2\u6570","alias.table.paramsPlaceholder":"\u53EF\u9009\uFF0C\u5982 run","alias.table.actions":"\u64CD\u4F5C","alias.add":"\u6DFB\u52A0\u522B\u540D","alias.remove":"\u5220\u9664\u522B\u540D {keyword}","alias.unnamed":"\uFF08\u672A\u547D\u540D\uFF09","alias.empty":"\u8FD8\u6CA1\u6709\u522B\u540D\u3002\u4F8B\u5982\uFF1Awf \u2192 /flow-workflow run","alias.footnote":"\u8F93\u5165\u5173\u952E\u8BCD\u540E\u4ECE\u9762\u677F\u9009\u62E9\u5373\u53EF\u63D2\u5165\u5B8C\u6574\u8C03\u7528\uFF1B\u6539\u5B8C\u7ACB\u5373\u751F\u6548\u3002","alias.menu.section":"\u6280\u80FD\u522B\u540D","alias.menu.params":"\u53C2\u6570\uFF1A{value}","skill.metadata":"\u5143\u6570\u636E","skill.path":"\u5730\u5740","skill.usage.session":"\u672C\u4F1A\u8BDD\u8C03\u7528","skill.usage.workspace":"\u672C\u5DE5\u4F5C\u533A\u8C03\u7528","skill.params":"\u53C2\u6570","skill.hint.insert":"\u70B9\u51FB\u63D2\u5165","continue.label":"\u7EE7\u7EED","continue.sending":"\u7EE7\u7EED\u4E2D\u2026","continue.menuAria":"\u8BBE\u5B9A\u5B9A\u65F6\u7EE7\u7EED","continue.schedule":"\u5B9A\u65F6\u7EE7\u7EED","continue.hours":"\u5C0F\u65F6","continue.minutes":"\u5206\u949F","continue.set":"\u8BBE\u5B9A","continue.scheduling":"\u8BBE\u5B9A\u4E2D\u2026","continue.retryAfter":"\u6309\u5EFA\u8BAE\u65F6\u95F4","continue.scheduled":"\u5DF2\u8BBE\u5B9A","continue.scheduleFailed":"\u5B9A\u65F6\u7EE7\u7EED\u8BBE\u5B9A\u5931\u8D25","continue.invalidDelay":"\u8BF7\u586B\u5199\u6709\u6548\u7684\u5C0F\u65F6\u6216\u5206\u949F","continue.taskTitle":"\u7EE7\u7EED\u672C\u4F1A\u8BDD","link.copy":"\u590D\u5236","link.copied":"\u5DF2\u590D\u5236","link.copyFailed":"\u590D\u5236\u5931\u8D25","link.copyAria":"\u590D\u5236\u94FE\u63A5\u5730\u5740","image.reference":"\u5F15\u7528\u8DEF\u5F84","image.label":"\u56FE\u7247","image.noPath":"\u8FD9\u5F20\u56FE\u7247\u6CA1\u6709\u53EF\u5F15\u7528\u7684\u672C\u5730\u8DEF\u5F84","image.noSession":"\u5F53\u524D\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","image.failed":"\u5F15\u7528\u56FE\u7247\u8DEF\u5F84\u5931\u8D25","layout.nav":"\u5E03\u5C40","layout.heading":"\u5E03\u5C40","layout.float":"\u53F3\u4FA7\u680F\u4EE5\u6D6E\u7A97\u6253\u5F00","layout.floatHint":"\u6D6E\u5728\u5BF9\u8BDD\u4E4B\u4E0A\uFF0C\u4E0D\u6324\u538B\u6B63\u6587\uFF0C\u4E5F\u4E0D\u6539\u53D8\u7A97\u53E3\u5927\u5C0F\u3002\u5173\u6389\u540E\u56DE\u5230\u539F\u751F\u5206\u680F\u3002","layout.dismiss":"\u70B9\u51FB\u6D6E\u7A97\u5916\u90E8\u6536\u8D77","layout.dismissHint":"\u53F3\u4FA7\u680F\u4E0E\u7EC8\u7AEF\u5171\u7528\u8FD9\u6761\u89C4\u5219\uFF1B\u70B9\u8FDB\u53E6\u4E00\u4E2A\u6D6E\u7A97\u4E0D\u7B97\u5916\u90E8\u3002","layout.expandWindow":"\u6253\u5F00\u53F3\u4FA7\u680F\u65F6\u7A97\u53E3\u5411\u53F3\u6269\u5C55","layout.expandWindowHint":"\u53EA\u5728\u6D6E\u7A97\u5173\u95ED\u65F6\u751F\u6548\uFF1B\u9700\u8981\u684C\u9762\u7AEF\u3001\u53F3\u4FA7\u680F\u4EE5\u666E\u901A\u65B9\u5F0F\u6253\u5F00\uFF0C\u4E14\u5C4F\u5E55\u53F3\u4FA7\u6709\u7A7A\u95F4\u3002","input.nav":"\u8F93\u5165","input.heading":"\u8F93\u5165","input.triggerSwitch":"\u8F93\u5165\u89E6\u53D1\u65F6\u5207\u82F1\u6587","input.triggerSwitchHint":"\u6253\u51FA / \u6216 @ \u8BA9\u83DC\u5355\u5F00\u51FA\u65F6\u628A\u8F93\u5165\u6CD5\u5207\u5230\u82F1\u6587\uFF0C\u9009\u4E2D\u83DC\u5355\u9879\u3001\u6309 Esc\u3001\u79BB\u5F00\u8F93\u5165\u6846\u3001\u5207\u6362\u7A97\u53E3\u6216\u53D1\u5B8C\u6D88\u606F\u65F6\u5207\u56DE\u3002\u9700\u8981 macOS\uFF0C\u4E14\u8F93\u5165\u6CD5\u7528 Shift \u5207\u6362\u4E2D\u82F1\u6587\uFF08\u8C46\u5305\u3001\u641C\u72D7\u3001\u7CFB\u7EDF\u62FC\u97F3\u9ED8\u8BA4\u90FD\u662F\uFF09\u3002"},en:{"overlay.aria":"Select a model","listbox.aria":"Matching models","search.aria":"Search providers or models","search.placeholder":"Search providers or models\u2026","status.empty":"No models available.","status.applying":"Switching\u2026",retry:"Retry","trigger.selectAria":"Select model","trigger.aria":"Current model {model}, click to change","trigger.ariaEffort":"Current model {model}, reasoning effort {effort}, click to change","trigger.fallback":"Select model","trigger.loading":"Loading models\u2026",[Je]:"Focus message input","attach.copySkipped":"{count} attachment(s) came from the clipboard with no local path and were not copied","attach.pasteMissing":"{count} attachment(s) no longer exist and were not pasted","attach.pasteReferenced":"{count} attachment(s) exceed the read limit and became path references","attach.copyFailed":"The browser refused this clipboard write","attach.pasteBusy":"A message is being sent; paste again in a moment","compaction.reading":"{count} compactions","compaction.readingOne":"1 compaction","compaction.tooltip":"This session's context was compressed {count} time(s)","compaction.tooltipWithFailures":"This session's context was compressed {count} time(s), with {failures} failed attempt(s)","tabs.nav":"Tabs","tabs.heading":"Tabs","tabs.chat":"Chat","tabs.chatNote":"Pinned to the front of the tab bar; it cannot be hidden or reordered","tabs.empty":"No plugin has registered a conversation tab yet.","tabs.show":"Show {label} in the tab bar","tabs.hide":"Hide {label} from the tab bar","alias.nav":"Skill aliases","alias.heading":"Skill aliases","alias.prefix.title":"Require a slash prefix","alias.prefix.on":"To open, type \u201C/\u201D to match","alias.prefix.off":"To open, type the keyword without \u201C/\u201D to match","alias.table.keyword":"Keyword","alias.table.target":"Skill or command","alias.table.params":"Arguments","alias.table.paramsPlaceholder":"Optional, e.g. run","alias.table.actions":"Actions","alias.add":"Add alias","alias.remove":"Delete alias {keyword}","alias.unnamed":"(unnamed)","alias.empty":"No aliases yet. For example: wf \u2192 /flow-workflow run","alias.footnote":"Type a keyword and pick from the panel to insert the full invocation; changes apply immediately.","alias.menu.section":"Skill aliases","alias.menu.params":"args: {value}","skill.metadata":"Metadata","skill.path":"Path","skill.usage.session":"This session","skill.usage.workspace":"This workspace","skill.params":"Arguments","skill.hint.insert":"Click to insert","continue.label":"Continue","continue.sending":"Continuing\u2026","continue.menuAria":"Schedule a later resume","continue.schedule":"Schedule a resume","continue.hours":"Hours","continue.minutes":"Minutes","continue.set":"Set","continue.scheduling":"Scheduling\u2026","continue.retryAfter":"Use suggested time","continue.scheduled":"Scheduled","continue.scheduleFailed":"Could not schedule the resume","continue.invalidDelay":"Enter a valid hour or minute","continue.taskTitle":"Resume this conversation","link.copy":"Copy","link.copied":"Copied","link.copyFailed":"Copy failed","link.copyAria":"Copy link address","image.reference":"Reference image path","image.label":"Image","image.noPath":"This image has no local path to reference","image.noSession":"No composer is available to receive the path","image.failed":"Could not reference the image path","layout.nav":"Layout","layout.heading":"Layout","layout.float":"Open the right panel as a floating card","layout.floatHint":"Floats over the conversation: the transcript keeps its width and the window keeps its size. Turn it off to return to the native column.","layout.dismiss":"Collapse a floating window on an outside click","layout.dismissHint":"Shared by the right panel and the terminal; clicking another floating window does not count as outside.","layout.expandWindow":"Expand the window when the right panel opens","layout.expandWindowHint":"Applies only while the floating card is off: desktop, normal panel presentation, and room on the right of the screen.","input.nav":"Input","input.heading":"Input","input.triggerSwitch":"Switch to English when a trigger opens","input.triggerSwitchHint":"When typing / or @ opens the trigger menu the input method moves to English, and returns when you pick a menu item, press Escape, leave the input box, switch windows, or finish sending a message. Needs macOS and an input method that toggles Chinese/English with Shift (Doubao, Sogou and Apple Pinyin all do by default)."}});var mo="dsh-better-effort",el=`
.dshBetter_badges {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  margin-left: 4px;
}
.dshBetter_badgeChip {
  font: inherit;
  font-size: 10px;
  line-height: 1;
  padding: 2px 5px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  white-space: nowrap;
}
.dshBetter_badgeChip:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.dshBetter_badgeChipOn {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  /* The active row's own background is the same fill this chip uses, so the
     pointed level needs a stroke to stay readable against it. A shadow draws
     outside the box: no layout shift, and the border token keeps both themes. */
  box-shadow: 0 0 0 1px var(--dsw-alias-border-l1);
}
.dshBetter_badgeChip:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

/* The rail host exists to give the notice a positioning context and the rail a
   wrapper. With attachments it must add no spacing of its own: the composer card
   is a flex column with a 12px gap, so the wrapper simply stands in for the rail
   div that was the flex item before. */
.dshBetter_railHost {
  position: relative;
  min-width: 0;
}

/* While the draft has no attachments the host generates no box at all, so the
   card's flex layout is exactly what it was before this plugin: an empty wrapper
   would otherwise claim a gap slot and push the editor down. */
.dshBetter_railHostEmpty {
  display: contents;
}

/* A selected attachment is drawn as a ring on the attachment's own surface \u2014
   the thumbnail button for an image, the card for a file \u2014 never as a restyle:
   the shell keeps its markup, radius and hover states, and an outline reflows
   nothing when the mark appears or disappears.

   Inset, not around: the rail's track is overflow-x auto / overflow-y hidden and
   exactly as tall as its items, so anything painted outside an item is clipped
   away on the top and bottom edges and the mark reads as broken. Drawing inside
   keeps all four edges, and the element's own border radius keeps the ring
   concentric with the shape it belongs to.

   The mark is on the inner element rather than the rail item wrapper because a
   file card paints an opaque background over the wrapper's box: an inset ring on
   the wrapper is drawn underneath the card and never appears.

   The accent is state-business-primary because that is the token this theme
   actually populates with the product accent \u2014 it is the send button's own fill.
   brand-primary reads like the accent by name but resolves to the ink colour
   here, which would draw a black ring. */
[data-dsh-better-attach-selected] {
  outline: 2px solid var(--dsw-alias-state-business-primary, #4176e6);
  outline-offset: -2px;
}

/* Floats above the rail rather than joining the card's column, so a notice can
   never shift the editor while it is on screen. */
.dshBetter_attachNotice {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 10px;
  z-index: 4;
  max-width: min(420px, 100%);
  padding: 6px 10px;
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-specific-input-major);
  box-shadow: var(--dsw-elevation-panel);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  pointer-events: none;
}
`;function ho(e){if(e===void 0)return()=>{};if(e.getElementById(mo)!==null)return()=>{};let n=e.createElement("style");return n.id=mo,n.textContent=el,e.head.append(n),()=>{n.remove()}}var wo="dsh-better.layout-widths",Me=Object.freeze({sidebar:null,rightbar:null});function vo(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}function hn(e){if(e===void 0)return Me;let n;try{n=e.getItem(wo)}catch{return Me}if(n===null||n==="")return Me;let t;try{t=JSON.parse(n)}catch{return Me}if(typeof t!="object"||t===null||Array.isArray(t))return Me;let r=t;return{sidebar:yo(r.sidebar),rightbar:yo(r.rightbar)}}function So(e,n){if(e===void 0)return;let t={};n.sidebar!==null&&(t.sidebar=Math.round(n.sidebar)),n.rightbar!==null&&(t.rightbar=Math.round(n.rightbar));try{e.setItem(wo,JSON.stringify(t))}catch{}}function yo(e){return vo(e)?Math.round(e):null}function ko(e){if(typeof e!="string")return Me;let n=e.trim().split(/\s+/).filter(t=>t!=="");return{sidebar:bo(n[0]),rightbar:bo(n[2])}}function bo(e){if(e===void 0)return null;let n=/^([0-9]+(?:\.[0-9]+)?)px$/.exec(e);if(n===null)return null;let t=Number(n[1]);return vo(t)?Math.round(t):null}function xo(e,n,t=null){return t==="sidebar"?n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:{}:t==="rightbar"?n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}:n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}}function Eo(e,n){return{sidebar:n.sidebar??e.sidebar,rightbar:n.rightbar??e.rightbar}}function Co(e){let n=[];return e.sidebar!==null&&n.push({column:"sidebar",width:e.sidebar}),e.rightbar!==null&&n.push({column:"rightbar",width:e.rightbar}),n}var nl="[data-shell-bottom]",tl="[data-side]",rl="data-better-floatbar",ol="[data-sidebar-right-panel]",il='[class*="_sidebarCol"]',al='[class*="_rightbarCol"]',sl=600;function ll(e){let t=e?.layout?.panels;if(typeof t!="object"||t===null)return;let r=t;if(!(typeof r.setSidebar!="function"&&typeof r.setRightbar!="function"))return r}function To(e,n){let t=ll(e);if(t===void 0)return!1;let r=!1;for(let{column:o,width:i}of Co(n)){let a=o==="sidebar"?t.setSidebar:t.setRightbar;if(a!==void 0)try{a.call(t,i),r=!0}catch{}}return r}function Ro(e){return e.querySelector(nl)?.parentElement??null}function dl(e,n){let t=e.hasAttribute("data-sidebar-collapsed"),r=e.hasAttribute("data-rightbar-collapsed"),o=ko(n?.getComputedStyle(e).gridTemplateColumns);return{sidebar:t?null:o.sidebar??at(e.querySelector(il)),rightbar:ul(e)??(r?null:o.rightbar??at(e.querySelector(al)))}}function ul(e){return e.hasAttribute(rl)?at(e.querySelector(ol)):null}function at(e){if(e===null)return null;let n=e.getBoundingClientRect().width;return Number.isFinite(n)&&n>0?Math.round(n):null}function Lo(e){let{document:n,storage:t}=e,r=null,o=null,i=0,a=!1,s=null,l=()=>n.defaultView,p=()=>(r!==null&&r.isConnected||(r=Ro(n)),r),d=()=>{let c=p();return c===null?null:dl(c,l())},g=c=>{let h=c?.getAttribute("data-side");return h==="sidebar"||h==="rightbar"?h:null},m=c=>{let h=d();if(h===null)return;let w=xo(c.before,h,c.side);w.sidebar===void 0&&w.rightbar===void 0||So(t,Eo(hn(t),w))},y=c=>{if(s!==null)return;let h=c.target,w=typeof h?.closest=="function"?h.closest(tl):null;if(w===null)return;let S=d();S!==null&&(s={side:g(w),before:S})},u=()=>{let c=s;if(s=null,c===null)return;let h=l()?.requestAnimationFrame;if(h===void 0){m(c);return}h.call(l(),()=>m(c))},f=()=>{if(o=null,a)return;let c=Ro(n);if(c!==null){r=c;return}if(i>=sl)return;i+=1;let h=l()?.requestAnimationFrame;h!==void 0&&(o=h.call(l(),f))};return{attach(){a=!1,i=0;let c=l();return c?.addEventListener("pointerdown",y,!0),c?.addEventListener("pointerup",u,!0),c?.addEventListener("pointercancel",u,!0),f(),()=>{a=!0,s=null,r=null,c?.removeEventListener("pointerdown",y,!0),c?.removeEventListener("pointerup",u,!0),c?.removeEventListener("pointercancel",u,!0),o!==null&&c?.cancelAnimationFrame(o),o=null}}}}var Ao="dsh-better.panel-grow",Fe=Object.freeze({expandWindow:!0}),cl=2;function yn(e){if(e===void 0)return Fe;let n;try{n=e.getItem(Ao)}catch{return Fe}if(n===null||n==="")return Fe;let t;try{t=JSON.parse(n)}catch{return Fe}if(typeof t!="object"||t===null||Array.isArray(t))return Fe;let r=t.expandWindow;return typeof r=="boolean"?{expandWindow:r}:Fe}function Io(e,n){if(e!==void 0)try{e.setItem(Ao,JSON.stringify({expandWindow:n.expandWindow}))}catch{}}function Po(e){let{growth:n,geometry:t,panelWidth:r}=e;if(!e.enabled)return{action:null,growth:n,reason:"disabled"};if(!e.desktop)return{action:null,growth:n,reason:"web"};if(!e.track||e.fullscreen)return{action:null,growth:n,reason:"presentation"};if(n!==null)return{action:null,growth:n,reason:"already-grown"};if(r<=0)return{action:null,growth:n,reason:"no-panel"};let o=fl(t);if(o>=r)return{action:{kind:"resize",width:Math.round(t.outerWidth+r),height:t.outerHeight},growth:{base:t.outerWidth,added:r,movedLeft:0,baseX:t.screenX},reason:"grown"};let i=t.screenX>0?t.screenX:0,a=Math.min(r,Math.max(0,o)+i);if(a<r/2)return{action:null,growth:null,reason:"no-room"};let s=Math.max(0,a-Math.max(0,o));return{action:{kind:"resize",width:Math.round(t.outerWidth+a),height:t.outerHeight,...s>0?{x:Math.round(t.screenX-s)}:{}},growth:{base:t.outerWidth,added:a,movedLeft:s,baseX:t.screenX},reason:"grown"}}function Oo(e){let{growth:n,geometry:t}=e;return n===null||e.fullscreen||!e.desktop?{action:null,growth:null}:Math.abs(t.outerWidth-(n.base+n.added))>cl?{action:null,growth:null}:{action:{kind:"resize",width:Math.round(n.base),height:t.outerHeight,...n.movedLeft>0?{x:n.baseX}:{}},growth:null}}function fl(e){return e.screenX<0?0:e.availWidth-e.screenX-e.outerWidth}var bn=require("react"),j=require("react/jsx-runtime");function pl(e){return{heading:e("layout.heading"),floatRow:e("layout.float"),floatHint:e("layout.floatHint"),dismissRow:e("layout.dismiss"),dismissHint:e("layout.dismissHint"),growRow:e("layout.expandWindow"),growHint:e("layout.expandWindowHint")}}function _o(e){let n=pl(e.translate),[t,r]=(0,bn.useState)(()=>e.float().float),[o,i]=(0,bn.useState)(()=>e.dismiss().dismissOnOutsideClick),[a,s]=(0,bn.useState)(()=>e.grow().expandWindow);return(0,j.jsxs)("section",{className:"dsh-better-layout-page","data-testid":"layout-section",children:[(0,j.jsx)("h2",{className:"dsh-better-layout-heading",children:n.heading}),(0,j.jsxs)("label",{className:"dsh-better-layout-row",children:[(0,j.jsx)("span",{className:"dsh-better-layout-title",children:n.floatRow}),(0,j.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"sidebar-float-switch",checked:t,onChange:l=>{let p=l.target.checked;r(p),e.saveFloat({float:p})}})]}),(0,j.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"sidebar-float-hint",children:n.floatHint}),(0,j.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,j.jsx)("span",{className:"dsh-better-layout-title",children:n.dismissRow}),(0,j.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"float-dismiss-switch",disabled:!t,checked:o,onChange:l=>{let p=l.target.checked;i(p),e.saveDismiss({dismissOnOutsideClick:p})}})]}),(0,j.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"float-dismiss-hint",children:n.dismissHint}),(0,j.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,j.jsx)("span",{className:"dsh-better-layout-title",children:n.growRow}),(0,j.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"panel-grow-switch",disabled:t,checked:a,onChange:l=>{let p=l.target.checked;s(p),e.saveGrow({expandWindow:p})}})]}),(0,j.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"panel-grow-hint",children:n.growHint})]})}var gl=`
[data-testid="layout-section"] {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 720px;
  color: var(--dsw-alias-label-primary);
}
.dsh-better-layout-heading {
  margin: 0;
  padding-bottom: 8px;
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
}
.dsh-better-layout-row {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 12px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  font-size: 14px;
  line-height: 22px;
  cursor: pointer;
}
.dsh-better-layout-row[data-disabled] {
  color: var(--dsw-alias-label-tertiary);
  cursor: default;
}
.dsh-better-layout-switch {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary);
  cursor: pointer;
}
.dsh-better-layout-switch:disabled {
  cursor: default;
}
.dsh-better-layout-hint {
  margin: 0;
  padding-top: 8px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-better-layout-row[data-disabled] + .dsh-better-layout-hint {
  opacity: 0.7;
}
`,No="dsh-better/layout.css";function Do(e){let n=`style[data-plugin-css=${JSON.stringify(No)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=No,t.textContent=gl,e.head.append(t),()=>{t.remove()}}var Fo=require("react"),ge=require("react/jsx-runtime");function ml(e){return{heading:e("input.heading"),triggerSwitch:e("input.triggerSwitch"),triggerSwitchHint:e("input.triggerSwitchHint")}}function Ho(e){let n=ml(e.translate),[t,r]=(0,Fo.useState)(()=>e.enabled);return(0,ge.jsxs)("section",{className:"dsh-better-input-page","data-testid":"input-section",children:[(0,ge.jsx)("h2",{className:"dsh-better-input-heading",children:n.heading}),(0,ge.jsxs)("label",{className:"dsh-better-input-row",children:[(0,ge.jsx)("span",{className:"dsh-better-input-title",children:n.triggerSwitch}),(0,ge.jsx)("input",{type:"checkbox",className:"dsh-better-input-switch","data-testid":"ime-switch",checked:t,onChange:o=>{let i=o.target.checked;r(i),e.saveEnabled(i)}})]}),(0,ge.jsx)("p",{className:"dsh-better-input-hint","data-testid":"ime-switch-hint",children:n.triggerSwitchHint})]})}var hl=`
[data-testid="input-section"] {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 720px;
  color: var(--dsw-alias-label-primary);
}
.dsh-better-input-heading {
  margin: 0;
  padding-bottom: 8px;
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
}
.dsh-better-input-row {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 12px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  font-size: 14px;
  line-height: 22px;
  cursor: pointer;
}
.dsh-better-input-switch {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary);
  cursor: pointer;
}
.dsh-better-input-hint {
  margin: 0;
  padding-top: 8px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
`,Mo="dsh-better/input.css";function Wo(e){let n=`style[data-plugin-css=${JSON.stringify(Mo)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Mo,t.textContent=hl,e.head.append(t),()=>{t.remove()}}var yl="[data-sidebar-right-session]:not([hidden]) [data-sidebar-right-panel]",bl="[data-sidebar-right-panel]",wl="[data-rightbar-col]",Se="data-better-panel-grow",Bo="dsh-better-panel-grow",vl=`
[${Se}] { transition: none !important; }
[${Se}] [data-side] { transition: none !important; }
[${Se}] [data-dockkit-host="dock"],
[${Se}] [data-dockkit-empty],
[${Se}] [data-dockkit-divider] { transition: none !important; }
`.trim(),st=Symbol.for("dsh-better.panel-grow");function zo(e){let{layout:n,window:t,document:r}=e;if(Go(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=null,l,p=!1,d=(y,u)=>{o.call(n,y,u),a=u;try{let f=r.documentElement.dataset.fullscreen==="true",c=Sl(r),h=Po({enabled:yn(e.storage).expandWindow,desktop:e.desktop,track:y,fullscreen:f||u,panelWidth:c,geometry:Uo(t),growth:s});$o(t,h.action),s=h.growth,h.reason==="grown"&&l===void 0?l=kl(r):h.reason==="disabled"&&(l?.(),l=void 0)}catch{}},g=()=>{i.call(n);try{let y=r.documentElement.dataset.fullscreen==="true",u=Oo({desktop:e.desktop,fullscreen:y||a,geometry:Uo(t),growth:s});$o(t,u.action),s=u.growth}catch{}};return n.openRightbar=d,n.closeRightbar=g,Object.defineProperty(n,st,{value:{open:d,close:g},enumerable:!1,configurable:!0}),()=>{p||(p=!0,s=null,l?.(),l=void 0,n.openRightbar===d&&(n.openRightbar=o),n.closeRightbar===g&&(n.closeRightbar=i),Go(n)?.open===d&&Reflect.deleteProperty(n,st))}}function Go(e){let n=e[st];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function Sl(e){let t=(e.querySelector(yl)??e.querySelector(bl))?.getBoundingClientRect().width??0;return Number.isFinite(t)?t:0}function Uo(e){return{outerWidth:e.outerWidth,outerHeight:e.outerHeight,screenX:e.screenX,screenY:e.screenY,availWidth:e.screen.availWidth}}function $o(e,n){if(n!==null)try{e.resizeTo(n.width,n.height),n.x!==void 0&&e.moveTo(n.x,e.screenY)}catch{}}function kl(e){let n=e.querySelector(wl)?.parentElement;if(!(!n||n.setAttribute===void 0))return xl(e),n.setAttribute(Se,""),()=>n.removeAttribute?.(Se)}function xl(e){if(e.getElementById?.(Bo)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=Bo,n.textContent=vl,e.head.appendChild(n))}var jo="dsh.float-dismiss",He=Object.freeze({dismissOnOutsideClick:!0});function vn(e){if(e===void 0)return He;let n;try{n=e.getItem(jo)}catch{return He}if(n===null||n==="")return He;let t;try{t=JSON.parse(n)}catch{return He}if(typeof t!="object"||t===null||Array.isArray(t))return He;let r=t.dismissOnOutsideClick;return typeof r=="boolean"?{dismissOnOutsideClick:r}:He}function Vo(e,n){if(e!==void 0)try{e.setItem(jo,JSON.stringify({dismissOnOutsideClick:n.dismissOnOutsideClick}))}catch{}}function Ko(e){let n=e;return n===null||typeof n!="object"||typeof n.closest!="function"?!1:!lt(e,El)}function lt(e,n){let t=e;return t===null||typeof t!="object"||typeof t.closest!="function"?!1:t.closest(n)!==null}var qo=['[role="menu"]','[role="listbox"]','[role="dialog"]','[aria-modal="true"]',"[data-shortcut-modal]",'[data-popup-open="true"]'].join(",");function wn(e){let n=e;return n===null||typeof n!="object"||n.hidden===!0||typeof n.getAttribute=="function"&&n.getAttribute("aria-hidden")==="true"||n.closest?.('[hidden], [aria-hidden="true"]')!=null?!1:typeof n.checkVisibility=="function"?n.checkVisibility({visibilityProperty:!0}):typeof n.getClientRects=="function"?n.getClientRects().length>0:!0}function Yo(e,n){if(typeof e.querySelectorAll=="function")return Array.from(e.querySelectorAll(qo)).some(r=>r!==n&&wn(r));let t=e.querySelector(qo);return t!==null&&t!==n&&wn(t)}var El=["[data-dsh-float-surface]","[data-better-floatbar] [data-sidebar-right-panel][data-sidebar-right-open]","[data-side]",'[role="menu"]','[role="listbox"]','[role="dialog"]','[role="tooltip"]','[aria-modal="true"]','[data-popup-open="true"]',"[data-shortcut-modal]"].join(",");var Jo="dsh-better.sidebar-float",We=Object.freeze({float:!0});function ke(e){if(e===void 0)return We;let n;try{n=e.getItem(Jo)}catch{return We}if(n===null||n==="")return We;let t;try{t=JSON.parse(n)}catch{return We}if(typeof t!="object"||t===null||Array.isArray(t))return We;let r=t.float;return typeof r=="boolean"?{float:r}:We}function Xo(e,n){if(e!==void 0)try{e.setItem(Jo,JSON.stringify({float:n.float}))}catch{}}var dt="[data-rightbar-col]",Zo="[data-sidebar-right-panel][data-sidebar-right-open]",le="data-better-floatbar",Qo="dsh-better-sidebar-float",ei="[data-sidebar-right-toggle]",ct="data-dsh-float-surface",ni="[data-sidebar-right-panel]["+ct+"]",Cl=`
[${le}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) { overflow: visible; }
[${le}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) > div:first-child {
  margin: 10px 10px 10px 0;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-base);
  box-shadow: var(--dsw-elevation-prominent);
  overflow: hidden;
}
/* The docking kit draws a 1px left border on the first pane: in the native
   column that edge is the panel's own edge, but inside the card it reads as a
   second frame 10px in. The card already draws that edge. */
[${le}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-pane][data-dockkit-column='0'] {
  border-left: none;
}
/* A card that shares its rows with the composer stops above it, the same way
   the terminal dock does. The inset is a variable because only the clearance
   pass knows the composer's height, and it belongs to the card, not to the
   panel's column geometry. */
[${le}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) {
  bottom: var(--dsh-better-float-clear, 0px);
}
`.trim(),ut=Symbol.for("dsh-better.sidebar-float");function oi(e){let{layout:n,document:t,storage:r}=e;if(ri(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=t.defaultView??t,l=u=>{if(!ke(r).float||!vn(r).dismissOnOutsideClick)return;let f=Sn(t);f!==null&&(lt(u.target,"[data-sidebar-right-expand]")||Ko(u.target)&&ti(t,f)?.click?.())};s.addEventListener?.("pointerdown",l,!0);let p=u=>{if(u.key!=="Escape"||u.defaultPrevented===!0||u.isComposing===!0||!ke(r).float)return;let f=Sn(t);if(f===null||Yo(t,f))return;let c=ti(t,f);typeof c?.click=="function"&&(u.preventDefault?.(),u.stopPropagation?.(),c.click())};s.addEventListener?.("keydown",p,!0);let d=(u,f)=>{let c=ke(r).float;o.call(n,c?!1:u,f),c?Rl(t,Sn(t)??void 0):kn(t)},g=()=>{i.call(n),kn(t)};n.openRightbar=d,n.closeRightbar=g,Object.defineProperty(n,ut,{value:{open:d,close:g},enumerable:!1,configurable:!0});let y=Sn(t);return y!==null&&ke(r).float&&d(!1,y.getAttribute?.("data-sidebar-right-panel")==="fullscreen"),()=>{a||(a=!0,kn(t),s.removeEventListener?.("pointerdown",l,!0),s.removeEventListener?.("keydown",p,!0),n.openRightbar===d&&(n.openRightbar=o),n.closeRightbar===g&&(n.closeRightbar=i),ri(n)?.open===d&&Reflect.deleteProperty(n,ut))}}function Sn(e){return(typeof e.querySelectorAll=="function"?Array.from(e.querySelectorAll(Zo)):[e.querySelector(Zo)].filter(t=>t!==null)).find(wn)??null}function ti(e,n){return typeof n.querySelector=="function"?n.querySelector(ei):e.querySelector(ei)}function ri(e){let n=e[ut];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function Rl(e,n){let r=(n?.closest?.(dt)??e.querySelector(dt))?.parentElement;r!=null&&(kn(e),Tl(e),r.setAttribute?.(le,""),n?.setAttribute?.(ct,""))}function kn(e){let n=typeof e.querySelectorAll=="function"?Array.from(e.querySelectorAll(`[${le}]`)):[e.querySelector(`[${le}]`)].filter(r=>r!==null);if(n.length>0)for(let r of n)r.removeAttribute?.(le);else e.querySelector(dt)?.parentElement?.removeAttribute?.(le);let t=typeof e.querySelectorAll=="function"?Array.from(e.querySelectorAll(ni)):[e.querySelector(ni)].filter(r=>r!==null);for(let r of t)r.removeAttribute?.(ct)}function Tl(e){if(e.getElementById?.(Qo)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=Qo,n.textContent=Cl,e.head.appendChild(n))}var ii="[data-better-floatbar]",Ll="[data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen'])",Al="[data-conversation-content] [data-composer-seat]",Il="[data-composer-card]",ai='[data-dock-visible="true"]';var xn="--dsh-better-float-clear";function ft(e,n){if(e.closest('[hidden], [aria-hidden="true"]')!==null||e.getClientRects().length===0)return!1;let t=n.getComputedStyle(e);return t.display!=="none"&&t.visibility!=="hidden"&&t.visibility!=="collapse"}function Pl(e,n){let t=e.getBoundingClientRect();if(t.height<=0)return;let r=(n.defaultView?.innerHeight??t.bottom)*.8,o=t.top,i=e.parentElement;for(let a=0;a<6&&i!==null&&i!==n.body;a+=1){let s=i.getBoundingClientRect();if(s.height===0){i=i.parentElement;continue}if(Math.abs(s.bottom-t.bottom)>8||s.height>r)break;o=s.top,i=i.parentElement}for(let a of n.querySelectorAll(ai)){if(!ft(a,n.defaultView))continue;let s=a.getBoundingClientRect();s.height>0&&(o=Math.min(o,s.top))}return o}function si(e){let n=e.defaultView;if(n===null||typeof n.ResizeObserver!="function")return()=>{};let t,r,o,i,a=!1,s=()=>{t!==void 0&&(t.panel.style.getPropertyValue(xn)===t.value&&t.panel.style.removeProperty(xn),t=void 0)},l=(f,c)=>{f===o&&c===i||(m.disconnect(),o=f,i=c,f!==void 0&&m.observe(f),c!==void 0&&m.observe(c))},p=()=>{if(r=void 0,a)return;let f,c;for(let M of e.querySelectorAll(ii)){let x=Array.from(M.querySelectorAll(Ll)).find(b=>ft(b,n)),E=Array.from(M.querySelectorAll(Al)).find(b=>b.closest("[data-conversation-content]")?.parentElement?.closest("[data-conversation-content]")==null&&ft(b,n));if(x!==void 0&&E!==void 0){f=E,c=x;break}}if(l(f,c),f===void 0||c===void 0){s();return}let h=Pl(f,e),w=c.getBoundingClientRect(),S=f.querySelector(Il)?.getBoundingClientRect()??f.getBoundingClientRect(),R=w.left<S.right&&w.right>S.left;if(h===void 0||!R){s();return}let L=`${Math.max(0,Math.round(n.innerHeight-h+8))}px`;t?.panel!==c?(s(),t={panel:c,value:L}):t.value=L,c.style.getPropertyValue(xn)!==L&&c.style.setProperty(xn,L)},d=()=>{!a&&r===void 0&&(r=n.requestAnimationFrame(p))},g=f=>{let c=f.target;c instanceof n.Node&&(o!==void 0&&c.contains(o)||i!==void 0&&c.contains(i))&&d()},m=new n.ResizeObserver(d),y=`${ii}, [data-sidebar-right-panel], [data-conversation-content], [data-composer-seat], ${ai}`,u=new n.MutationObserver(f=>{f.some(h=>h.type==="attributes"||[...h.addedNodes,...h.removedNodes].some(w=>{if(w.nodeType!==1)return!1;let S=w;return S.matches(y)||S.querySelector(y)!==null}))&&d()});return u.observe(e.documentElement,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-better-floatbar","data-sidebar-right-panel","data-sidebar-right-open","data-dock-visible","hidden","aria-hidden"]}),n.addEventListener("resize",d),e.addEventListener("scroll",g,!0),d(),()=>{a||(a=!0,r!==void 0&&n.cancelAnimationFrame(r),s(),u.disconnect(),m.disconnect(),n.removeEventListener("resize",d),e.removeEventListener("scroll",g,!0))}}var li="sessionCompaction";var di="dsh-better-compaction",pt="dshBetter_compactionStat",Ol=`
.${pt} {
  flex: none;
  display: inline-flex;
  align-items: center;
  order: 1;
  color: var(--dsw-alias-label-tertiary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: default;
}

`;function ui(e){if(e===void 0)return()=>{};if(e.getElementById(di)!==null)return()=>{};let n=e.createElement("style");return n.id=di,n.textContent=Ol,e.head.append(n),()=>{n.remove()}}var fi=require("react/jsx-runtime");function Nl(e,n){if(e===void 0||n===void 0)return null;let{compactions:t,failures:r}=e;if(!Number.isSafeInteger(t)||t<=0)return null;let o=t===1?n("compaction.readingOne"):n("compaction.reading",{count:t}),i=Number.isSafeInteger(r)&&r>0?n("compaction.tooltipWithFailures",{count:t,failures:r}):n("compaction.tooltip",{count:t});return{text:o,tooltip:i}}function _l(){}function ci({useProjection:e,t:n}){let r=Nl((e??_l)(li),n);return r===null?null:(0,fi.jsx)("span",{className:pt,"data-dsh-better":"compaction-stat",title:r.tooltip,children:r.text})}var gt="conversation.composer.dock",pi="better-compaction";var Z=require("react");var En="continue",ht="conversation.chat.turnTail",gi="better-continue";var Dl=new Set(["aborted","interrupted"]),mi=new Set(["RATE_LIMIT","QUOTA","ACCOUNT_QUOTA"]);function Ml(e){let n=e?.reason,t=n?.kind;if(t!==void 0&&Dl.has(t))return!0;let r=n?.error?.code;return t==="error"&&typeof r=="string"&&mi.has(r)}function hi(e){return Ml(e.end)&&e.latest}function Cn(e){let n=e?.reason?.error?.providerRetryAfterMs;return typeof n!="number"||!Number.isFinite(n)?null:mt(n)}var Fl=10080*60*1e3;function mt(e){return Math.max(1,Math.ceil(e/6e4))*60}var Hl=/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?/u,Wl=/before\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*UTC([+-]\d{1,2})(?::?(\d{2}))?/iu;function Bl(e,n){let[,t,r,o,i,a]=n;if(t===void 0||r===void 0||i===void 0)return null;let s=Number(t),l=Number(r),p=Number(o??"0"),g=(i.startsWith("-")?-1:1)*(Math.abs(Number(i))*60+Number(a??"0"));if(s>23||l>59||p>59||Math.abs(g)>840)return null;let m=new Date(e+g*6e4),y=m.getUTCFullYear(),u=m.getUTCMonth(),f=m.getUTCDate(),c=Date.UTC(y,u,f,s,l,p)-g*6e4;return c>e?c:c+1440*60*1e3}function Gl(e,n){if(typeof e!="string")return null;let t=Wl.exec(e);if(t!==null)return Bl(n,t);let r=Hl.exec(e);if(r===null)return null;let[,o,i,a,s,l,p]=r;if(o===void 0||i===void 0||a===void 0||s===void 0||l===void 0)return null;let d=[o,i,a,s,l,p??"0"].map(Number),[g,m,y,u,f,c]=d;if(g===void 0||m===void 0||y===void 0||u===void 0||f===void 0||c===void 0)return null;let h=new Date(g,m-1,y,u,f,c);return h.getFullYear()===g&&h.getMonth()===m-1&&h.getDate()===y&&h.getHours()===u&&h.getMinutes()===f&&h.getSeconds()===c?h.getTime():null}function Ul(e){if(e!==void 0)for(let n=e.length-1;n>=0;n-=1){let t=e[n]?.attempts;if(!(t===void 0||t.length===0))return t[t.length-1]}}function yt(e,n){let t=e?.code;if(typeof t!="string"||!mi.has(t))return null;let r=e?.providerRetryAfterMs;if(typeof r=="number"&&Number.isFinite(r))return mt(r);let o=Gl(e?.message,n);if(o===null)return null;let i=o-n;return i<=0||i>Fl?null:mt(i)}function yi(e,n){return yt(Ul(e)?.failure,n)}function wi(e,n){if(!Number.isFinite(e)||!Number.isFinite(n)||e<0||n<0)return null;let t=e*3600+n*60;return t>0?t:null}function $l(e,n,t){return{title:t,prompt:En,timing:{kind:"after",after_seconds:n},target:{kind:"session",sessionId:e}}}function zl(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}function bi(e){return e instanceof Error&&e.message.trim()?e.message:typeof e=="string"&&e.trim()?e:"\u5BBF\u4E3B\u672A\u7ED9\u51FA\u539F\u56E0"}async function vi(e,n,t,r){let o=$l(n,t,r),i;try{i=await e.create(o)}catch(a){throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${bi(a)}`)}if(zl(i))throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${bi(i.error)}`)}var Si="dsh-better-continue",Ee="dshBetter_continue",bt="dshBetter_continueStandalone",wt="dshBetter_continueRow",xe="dshBetter_continueMenu",vt="dshBetter_continueError",Rn="dshBetter_continueSchedule",St="dshBetter_continueScheduleFields",Tn="dshBetter_continueScheduleField",Ze="dshBetter_continueScheduleInput",kt="dshBetter_continueScheduleActions",Ce="dshBetter_continueScheduleAction",xt="dshBetter_continueScheduleError",Et="dshBetter_continueScheduleStatus",ql=`
.${wt} {
  position: relative;
  align-self: flex-end;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: 4px;
}

.${Ee} {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  font: inherit;
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
  color: var(--dsw-alias-label-secondary);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm, 6px) 0 0 var(--dsw-radius-sm, 6px);
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

/* The left-only radius above exists to meet the arrow. On hosts without a
   schedule action the button stands alone, so every corner rounds off. It sits
   after the paired-shape rule because the two selectors share specificity. */
.${bt} {
  border-radius: var(--dsw-radius-sm, 6px);
}

.${Ee}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${Ee}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

/* Disabled covers both halves of the pressed state: the request is in flight, so
   the button must not invite a second one, and the dimming is what says so. */
.${Ee}:disabled {
  cursor: default;
  opacity: 0.6;
}

.${xe} {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 8px;
  margin-left: -1px;
  font: inherit;
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
  color: var(--dsw-alias-label-secondary);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 0 var(--dsw-radius-sm, 6px) var(--dsw-radius-sm, 6px) 0;
  cursor: pointer;
}

.${xe}:hover:not(:disabled),
.${xe}[aria-expanded="true"] {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${xe}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${xe}:disabled {
  cursor: default;
  opacity: 0.6;
}

/* The failure line sits under the button in the same column. It is a sibling
   rather than a wrapper so the button keeps its own alignment. */
.${vt} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-state-business-primary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}

/* Opaque on purpose: the panel floats over arbitrary transcript content. The
   skin may publish layer-2 as a translucent ground colour, so the solid twin
   pins alpha 1 while keeping the hue the skin chose. */
.${Rn} {
  position: absolute;
  right: 0;
  top: calc(100% + 8px);
  z-index: 60;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 220px;
  max-width: min(320px, calc(100vw - 24px));
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
  box-shadow: var(--dsw-elevation-prominent);
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
  animation: dshBetterContinuePanelIn 120ms ease-out;
}

@keyframes dshBetterContinuePanelIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .${Rn} {
    animation: none;
  }
}

.${St} {
  display: flex;
  gap: 8px;
}

.${Tn} {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 4px;
  color: var(--dsw-alias-label-secondary);
}

.${Ze} {
  box-sizing: border-box;
  width: 100%;
  padding: 2px 6px;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm, 6px);
}

.${Ze}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${kt} {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.${Ce} {
  padding: 2px 8px;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
  white-space: nowrap;
}

.${Ce}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}

.${Ce}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${Ce}:disabled {
  cursor: default;
  opacity: 0.6;
}

.${xt} {
  color: var(--dsw-alias-state-business-primary);
}

.${Et} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-label-secondary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}
`;function ki(e){if(e===void 0)return()=>{};if(e.getElementById(Si)!==null)return()=>{};let n=e.createElement("style");return n.id=Si,n.textContent=ql,e.head.append(n),()=>{n.remove()}}var W=require("react/jsx-runtime"),jl="model-retry",xi=[];function Vl(e){return e instanceof Error?e.message:String(e)}function Kl(e,n){return e.length>0&&e[e.length-1]===n}function Ct(){}function Ei(e){return e.trim()===""?Number.NaN:Number(e)}function Yl({t:e,hours:n=1,minutes:t=0,retryAfterSeconds:r=null,busy:o=!1,error:i=null,onHoursChange:a=()=>{},onMinutesChange:s=()=>{},onSubmit:l=()=>{},onRetryAfter:p=()=>{}}){let d=typeof r=="number"&&Number.isFinite(r)&&r>0?r:null;return(0,W.jsxs)("div",{className:Rn,"data-testid":"better-continue-schedule",role:"group","aria-label":e("continue.schedule"),children:[(0,W.jsxs)("div",{className:St,children:[(0,W.jsxs)("label",{className:Tn,children:[(0,W.jsx)("span",{children:e("continue.hours")}),(0,W.jsx)("input",{className:Ze,"data-testid":"better-continue-hours",type:"number",min:"0",step:"1",value:n,"aria-label":e("continue.hours"),onChange:g=>a(Ei(g.currentTarget.value))})]}),(0,W.jsxs)("label",{className:Tn,children:[(0,W.jsx)("span",{children:e("continue.minutes")}),(0,W.jsx)("input",{className:Ze,"data-testid":"better-continue-minutes",type:"number",min:"0",step:"1",value:t,"aria-label":e("continue.minutes"),onChange:g=>s(Ei(g.currentTarget.value))})]})]}),(0,W.jsxs)("div",{className:kt,children:[(0,W.jsx)("button",{type:"button",className:Ce,"data-testid":"better-continue-schedule-submit",disabled:o,onClick:l,children:e(o?"continue.scheduling":"continue.set")}),d===null?null:(0,W.jsx)("button",{type:"button",className:Ce,"data-testid":"better-continue-retry-after",disabled:o,onClick:p,children:e("continue.retryAfter")})]}),i===null?null:(0,W.jsx)("span",{className:xt,role:"alert",children:i})]})}function Jl(e,n,t){let r=()=>t??Cn(e)??yt(e?.reason?.error,Date.now())??yi(n,Date.now()),o;try{o=r()}catch{return null}return typeof o=="number"&&Number.isFinite(o)&&o>0?o:null}function Ci({turn:e,sessionId:n,useChat:t,useSession:r,useInput:o,t:i,submitContinue:a,scheduleContinue:s,retryAfterSeconds:l}){let p=t??Ct,d=r??Ct,g=o??Ct,m=p(D=>D),y=d(D=>D),u=g(D=>D),[f,c]=(0,Z.useState)(!1),[h,w]=(0,Z.useState)(null),[S,R]=(0,Z.useState)(!1),[L,M]=(0,Z.useState)(1),[x,E]=(0,Z.useState)(0),[b,A]=(0,Z.useState)(!1),[_,F]=(0,Z.useState)(null),[K,Y]=(0,Z.useState)(!1),H=(0,Z.useRef)(null),J=e===void 0?xi:m?.nodes?.turnDataSource?.(e.turn,jl)?.getSnapshot()??xi;(0,Z.useEffect)(()=>{if(!S||typeof document>"u")return;let D=te=>{te.key==="Escape"&&R(!1)},Le=te=>{let re=H.current;re!==null&&te.target instanceof Node&&!re.contains(te.target)&&R(!1)};return document.addEventListener("keydown",D),document.addEventListener("pointerdown",Le),()=>{document.removeEventListener("keydown",D),document.removeEventListener("pointerdown",Le)}},[S]);let ie=e!==void 0&&Kl(m?.timeline.turnOrder??[],e.turn),ce=(y?.pendingSubmissions?.length??0)>0||hr(u?.phase);if(e===void 0||n===void 0||a===void 0||i===void 0||!hi({end:e.end?.data,latest:ie}))return null;let k=Jl(e.end?.data,J,l),I=s,P=I===void 0?`${Ee} ${bt}`:Ee,U=()=>{c(!0),w(null),a(n).catch(D=>{c(!1),w(Vl(D))})},rn=()=>{R(D=>!D),F(null),Y(!1)},z=()=>{k!==null&&(M(Math.floor(k/3600)),E(Math.floor(k%3600/60)))},ae=()=>{let D=wi(L,x);if(D===null){F(i("continue.invalidDelay"));return}I===void 0||b||(A(!0),F(null),I(n,D).then(()=>{A(!1),R(!1),Y(!0)}).catch(()=>{A(!1),F(i("continue.scheduleFailed"))}))};return(0,W.jsxs)("div",{className:wt,ref:H,children:[(0,W.jsx)("button",{type:"button",className:P,"data-testid":"better-continue",disabled:f||ce,onClick:U,children:i(f?"continue.sending":"continue.label")}),I===void 0?null:(0,W.jsx)("button",{type:"button",className:xe,"data-testid":"better-continue-menu","aria-expanded":S,disabled:ce,"aria-haspopup":"dialog","aria-label":i("continue.menuAria"),onClick:rn,children:"\u25BE"}),S&&I!==void 0?(0,W.jsx)(Yl,{t:i,hours:L,minutes:x,retryAfterSeconds:k,busy:b,error:_,onHoursChange:M,onMinutesChange:E,onSubmit:ae,onRetryAfter:z}):null,h===null?null:(0,W.jsx)("span",{className:vt,role:"alert",children:h}),K&&!S?(0,W.jsx)("span",{className:Et,role:"status",children:i("continue.scheduled")}):null]})}var Ri="dsh-better-settings-surface",Xl='[data-shortcut-modal="settings"]',Zl=`
${Xl} {
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
}
`;function Ti(e){if(e===void 0)return()=>{};if(e.getElementById(Ri)!==null)return()=>{};let n=e.createElement("style");return n.id=Ri,n.textContent=Zl,e.head.append(n),()=>{n.remove()}}var Ql="/better/api/image-path";async function Li(e){let n=globalThis.crypto?.subtle;if(n!==void 0)try{let t=await n.digest("SHA-256",e);return[...new Uint8Array(t)].map(r=>r.toString(16).padStart(2,"0")).join("")}catch{return}}var ed=/^(?:blob:|data:|https?:)/iu;async function Rt(e,n=Tt()){let t=e.path?.trim();if(t!==void 0&&t!=="")return t;if(!ed.test(e.url))return;let r=await n.readBytes(e.url);if(r===void 0||r.byteLength===0)return;let o=await n.digest(r);if(!(o===void 0||o===""))return n.lookup(o)}function Tt(){return{readBytes:async e=>{try{let n=await fetch(e);return n.ok?await n.arrayBuffer():void 0}catch{return}},digest:Li,lookup:async e=>{try{let n=await fetch(`${Ql}?sha256=${encodeURIComponent(e)}`,{credentials:"same-origin"});if(!n.ok)return;let t=await n.json();return typeof t.path=="string"&&t.path!==""?t.path:void 0}catch{return}}}}function Lt(e){let n=e.replace(/\\/gu,"/"),t=n.startsWith("//"),r=n.replace(/^\/+/u,"").split("/").map(o=>encodeURIComponent(o).replace(/%3A/giu,":")).join("/");return`dsh-resource://file/absolute/${t?"/":""}${r}`}var Ai="dsh-better-image-attachment",Qe="dshBetter_imageRef",nd=`
.${Qe} {
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
  max-width: 240px;
  color: var(--dsw-alias-state-business-primary);
  white-space: nowrap;
  vertical-align: baseline;
}
.${Qe} > .dshBetter_imageRefMarker {
  flex: none;
  font-weight: 500;
}
.${Qe} > .dshBetter_imageRefLabel {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
`;function Ii(e){if(e===void 0)return()=>{};if(e.getElementById(Ai)!==null)return()=>{};let n=e.createElement("style");return n.id=Ai,n.textContent=nd,e.head.append(n),()=>n.remove()}var en=require("react/jsx-runtime");function Pi(e){return(0,en.jsxs)("span",{className:Qe,title:e.raw,children:[(0,en.jsx)("span",{className:"dshBetter_imageRefMarker","aria-hidden":!0,children:"@"}),(0,en.jsx)("span",{className:"dshBetter_imageRefLabel",children:e.node.data.label})]})}var Be=require("react/jsx-runtime"),At="better.image.reference";function Oi(){return(0,Be.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[(0,Be.jsx)("rect",{x:"2",y:"2.5",width:"12",height:"11",rx:"2",stroke:"currentColor",strokeWidth:"1.1"}),(0,Be.jsx)("circle",{cx:"5.7",cy:"6",r:"1",fill:"currentColor"}),(0,Be.jsx)("path",{d:"M3 11.2 6.1 8.1l2.2 2.1L10.4 8l2.6 2.6",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round"})]})}var _i="lionad.image",td="@",It="better.image-attachment",rd="reference";function od(e,n){if(n===void 0||n==="")return e;let t=i=>i.replace(/\\/gu,"/").replace(/\/+$/u,""),r=t(e),o=t(n);return o===""||r.length<=o.length||r.slice(0,o.length).toLowerCase()!==o.toLowerCase()||r.charAt(o.length)!=="/"?e:r.slice(o.length+1)}function Di(e){let n=e.replace(/\\/gu,"/").replace(/\/+$/u,""),t=n.lastIndexOf("/");return t<0?n:n.slice(t+1)}var id=/\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64})$/iu;function Mi(e){return id.exec(e.replace(/\\/gu,"/"))?.[1]?.toLowerCase()}function ad(e,n){let t=Mi(e);return t===void 0?e:`${n("image.label")} \xB7 ${t.slice(0,8)}`}function sd(e,n,t=e,r=o=>o){let o=n?.trim()||Di(e)||"image",i={path:e,absolute:t,name:o};return{path:e,absolute:t,label:ad(e,r),...Mi(e)===void 0?{appearance:"file"}:{},text:Ye(e),ref:JSON.stringify(i)}}function Fi(e){let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(!(typeof t.path!="string"||t.path===""))return{path:t.path,absolute:typeof t.absolute=="string"&&t.absolute!==""?t.absolute:t.path,name:typeof t.name=="string"&&t.name!==""?t.name:Di(t.path)}}function Hi(e){let n=Fi(e);return n===void 0?`@${e}`:Ye(n.path)}function ld(e){return Promise.resolve(Hi(e))}function dd(e,n){let t={source:_i,ref:n.ref,label:n.label,clipboardText:n.text,...n.appearance===void 0?{}:{appearance:n.appearance}};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0&&e.insertReference(t,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(t,i))return"reference"}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.text,r)?"text":"failed"}async function ud(e,n){let t;try{t=await n.resolvePath(e)}catch{t=void 0}if(t===void 0)return n.notify(n.translate("image.noPath")),!1;let r=e.sessionId??n.currentSessionId();if(r===void 0)return n.notify(n.translate("image.noSession")),!1;let o=n.inputFor(r);if(o===void 0)return n.notify(n.translate("image.noSession")),!1;let i=sd(od(t,n.cwdOf(r)),e.name,t,n.translate);return dd({captureSpan:()=>o.actions?.captureInsertion?.(),insertReference:(s,l)=>o.insertReference?.(s,l)??!1,insertText:(s,l)=>o.actions?.insertText?.(s,l)??!1,canInsertReference:n.canInsertReference()},i)==="failed"?(o.notify===void 0?n.notify(n.translate("image.failed")):o.notify("error",n.translate("image.failed")),!1):(o.focus?.(),!0)}var cd=/\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/iu;function fd(e=()=>!1){return{trigger:td,name:_i,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Hi,serialize:ld},openReference(n,t){let r=Fi(t.ref);if(r===void 0||!cd.test(r.absolute))return!1;try{return e(r.absolute)}catch{return!1}}}}var Ni=/@(\S*\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64}))/gu;function pd(e){return{id:It,order:20,match(n,t){Ni.lastIndex=t;let r=Ni.exec(n);if(r===null||r.index===void 0)return;let o=r[1]??"",i=r[2]??"";if(!(o===""||i===""))return{id:It,start:r.index,end:r.index+r[0].length,data:{path:o,label:`${e("image.label")} \xB7 ${i.slice(0,8)}`}}}}}function gd(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function")try{return t.call(e,n)}catch{return}return e[n]}function md(e,n){let r=e.sessions?.list?.getSnapshot?.()?.byId?.[n];return typeof r?.cwd=="string"&&r.cwd!==""?r.cwd:void 0}function hd(e,n){try{let r=e.sessions?.scope?.(n);return r===void 0?void 0:gd(r,"conversation")?.input?.for?.(r)}catch{return}}function Wi(e,n){let t=n.pathDeps??Tt(),r=!1,o=e.inject?.(["inputTriggers"],d=>{d.inputTriggers!==void 0&&d.effect(()=>{let g=d.inputTriggers.registerSource(fd(n.openPath??(()=>!1)));return r=!0,()=>{r=!1,g()}},"dsh-better: image reference source")}),i=e.inject?.(["uiConversation"],d=>{let g=d.uiConversation?.userText;g!==void 0&&d.effect(()=>g.register(pd(n.translate)),"dsh-better: image attachment label")}),a=e.slots,s=a?.inject?.("conversation.user.text.node",()=>a.register({name:"conversation.user.text.node",key:It,priority:100},Pi)),l=a?.inject?.("contextMenu.icon",()=>a.register({name:"contextMenu.icon",key:At},Oi)),p=e.inject?.(["contextMenus"],d=>{d.contextMenus!==void 0&&d.effect(()=>d.contextMenus.register({id:"better.image.reference",target:"image",order:40,resolve:g=>g.path===void 0&&/^https?:/iu.test(g.url)?[]:[{id:rd,label:n.translate("image.reference"),icon:{key:At},run:async()=>{await ud(g,{translate:n.translate,resolvePath:m=>Rt(m,t),currentSessionId:n.currentSessionId,cwdOf:m=>md(e,m),inputFor:m=>hd(e,m),canInsertReference:()=>r,notify:m=>d.contextMenus.notify(m)})}}]}),"dsh-better: image reference menu")});return()=>{o?.(),i?.(),s?.(),l?.(),p?.()}}var Pt="dsh-better-link-hover",oe="dshBetter_linkHover",Ln="dshBetter_linkHoverAddress",Ge="dshBetter_linkHoverCopy",Bi=`
.${oe} {
  position: fixed;
  /* Above the shell's popovers (40s and 50s) and level with this package's
     skill panels (60), which never show at the same time as this one. */
  z-index: 60;
  display: flex;
  gap: 8px;
  align-items: flex-start;
  box-sizing: border-box;
  /* The width ceiling is the whole responsive story: 480px is where a long url
     lands on two or three lines, and the viewport term keeps a 24px gutter on a
     phone. Below that the panel simply shrinks. */
  width: max-content;
  max-width: min(480px, calc(100vw - 24px));
  padding: 8px 10px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  border-radius: var(--dsw-radius-md, 12px);
  /* Opaque on purpose: the panel floats over arbitrary transcript content and
     must not pick it up through a translucent fill. Layer-2 is opaque on a stock
     theme; a skin may publish it as a translucent ground colour so its picture
     shows through the shell's panels, so the solid twin restores alpha 1 while
     keeping the skin's hue. A browser without relative-colour syntax drops it
     and keeps the previous declaration. */
  background: var(--dsw-alias-bg-layer-2, #ffffff);
  background: rgb(from var(--dsw-alias-bg-layer-2, #ffffff) r g b / 1);
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
  animation: dshBetterLinkHoverIn 120ms ease-out;
}
/*
 * The panel is placed 8px off the link. That strip is not the panel, so a
 * pointer crossing it fires mouseout with the transcript as the destination
 * and the panel used to close before the copy button could be reached.
 * These two pads belong to the panel for hit testing only: one reaches up
 * toward a link above, one reaches down toward a link the panel flipped over.
 * They are invisible and wider than the gap, so the pointer never has to
 * cross a dead pixel to get to the button.
 */
.${oe}::before,
.${oe}::after {
  content: "";
  position: absolute;
  left: -12px;
  right: -12px;
  height: 20px;
}
.${oe}::before {
  top: -20px;
}
.${oe}::after {
  bottom: -20px;
}
.${oe}[hidden] {
  display: none;
}
.${Ln} {
  flex: 1 1 auto;
  min-width: 0;
  /* A url has no spaces to break at, so the only thing that keeps a 300
     character address inside the panel is breaking anywhere. */
  overflow-wrap: anywhere;
  word-break: break-word;
  font-family: var(--dsw-font-mono, ui-monospace, monospace);
  font-size: 11px;
  line-height: 16px;
  user-select: text;
}
.${Ge} {
  /* Never shrinks: the button is the panel's one action, and a long address
     must not squeeze it off the row. */
  flex: none;
  align-self: flex-start;
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.12));
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 11px;
  line-height: 16px;
  white-space: nowrap;
  cursor: pointer;
}
.${Ge}:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.${Ge}:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 1px;
}
@keyframes dshBetterLinkHoverIn {
  from {
    opacity: 0;
    transform: translateY(-2px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .${oe} {
    animation: none;
  }
}
`;function Gi(e){if(e===void 0)return()=>{};if(e.getElementById(Pt)!==null)return()=>{};let n=e.createElement("style");return n.id=Pt,n.textContent=Bi,e.head.append(n),()=>{n.remove()}}var yd=1200,bd=300,Ui=8,Re=8,wd='[data-slot="conversation.chat.flow"], [data-message-bubble]';function vd(e){let n=e.trim();if(n===""||n.startsWith("#"))return!1;let t=n.replace(/[\t\n\r]/gu,"").slice(0,11).toLowerCase();return!(t.startsWith("javascript:")||t.startsWith("data:"))}function Sd(e,n,t){let r=Math.max(Re,Math.min(e.left,t.width-Re-n.width)),o=e.bottom+Ui,i=e.top-Ui-n.height,a=t.height-Re*2,s;return n.height<=a&&o+n.height<=t.height-Re?s=o:n.height<=a&&i>=Re?s=i:s=Math.max(Re,Math.min(o,t.height-Re-n.height)),{left:r,top:s}}async function kd(e,n){let t=n.defaultView?.navigator.clipboard;if(t!==void 0)try{return await t.writeText(e),!0}catch{}return xd(e,n)}function xd(e,n){if(typeof n.execCommand!="function")return!1;let t=n.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-1000px",t.style.opacity="0",n.body.append(t);try{return t.select(),n.execCommand("copy")}catch{return!1}finally{t.remove()}}function $i(e,n){let t=e.defaultView;if(t===null)return()=>{};if(t.matchMedia?.("(hover: none)")?.matches===!0)return()=>{};let r=Gi(e),o=null,i=null,a=null,s=null,l=null,p=null,d=()=>{p!==null&&(clearTimeout(p),p=null)},g=()=>{if(o!==null)return o;let x=e.createElement("div");x.className=oe,x.setAttribute("role","tooltip"),x.hidden=!0;let E=e.createElement("span");E.className=Ln;let b=e.createElement("button");return b.className=Ge,b.type="button",b.setAttribute("aria-label",n.translate("link.copyAria")),b.textContent=n.translate("link.copy"),b.addEventListener("click",A=>{A.preventDefault(),A.stopPropagation();let _=s?.href;_!==void 0&&kd(_,e).then(F=>{b.textContent=n.translate(F?"link.copied":"link.copyFailed"),l!==null&&clearTimeout(l),l=setTimeout(()=>{l=null,b.textContent=n.translate("link.copy")},yd)})}),x.append(E,b),e.body.append(x),o=x,i=E,a=b,x},m=x=>{let E=g(),b=x.getBoundingClientRect(),A=E.getBoundingClientRect(),_=Sd({left:b.left,top:b.top,right:b.right,bottom:b.bottom},{width:A.width,height:A.height},{width:t.innerWidth,height:t.innerHeight});E.style.left=`${_.left}px`,E.style.top=`${_.top}px`},y=()=>{s=null,d(),l!==null&&(clearTimeout(l),l=null),a!==null&&(a.textContent=n.translate("link.copy")),o!==null&&(o.hidden=!0)},u=(x,E)=>{let b=g();s={anchor:x,href:E},i!==null&&(i.textContent=E),b.hidden=!1,m(x)},f=x=>{if(!(x instanceof t.Element))return;let E=x.closest("a");if(E===null||E.closest(wd)===null)return;let b=E.getAttribute("href");if(b!==null&&vd(b))return{anchor:E,href:b.trim()}},c=x=>o!==null&&x instanceof t.Node&&o.contains(x),h=x=>{if(c(x.target)){d();return}let E=f(x.target);E!==void 0&&(d(),u(E.anchor,E.href))},w=x=>{if(s===null)return;let E=x.relatedTarget;if(c(E)||E instanceof t.Node&&s.anchor.contains(E))return;let b=x.target;if(b instanceof t.Node){if(s.anchor.contains(b)){d(),p=setTimeout(()=>{p=null,y()},bd);return}c(b)&&y()}},S=x=>{let E=f(x.target);E!==void 0&&u(E.anchor,E.href)},R=x=>{if(s===null)return;let E=x.relatedTarget;c(E)||E instanceof t.Node&&s.anchor.contains(E)||y()},L=x=>{x.key==="Escape"&&s!==null&&y()},M=x=>{c(x.target)||y()};return e.addEventListener("mouseover",h,!0),e.addEventListener("mouseout",w,!0),e.addEventListener("focusin",S,!0),e.addEventListener("focusout",R,!0),e.addEventListener("keydown",L,!0),e.addEventListener("scroll",M,!0),()=>{e.removeEventListener("mouseover",h,!0),e.removeEventListener("mouseout",w,!0),e.removeEventListener("focusin",S,!0),e.removeEventListener("focusout",R,!0),e.removeEventListener("keydown",L,!0),e.removeEventListener("scroll",M,!0),d(),l!==null&&(clearTimeout(l),l=null),o?.remove(),o=null,i=null,a=null,s=null,r()}}function Ot(e){let n=e.length;for(;n>1&&(e[n-1]==="/"||e[n-1]==="\\")&&!(n===3&&e[1]===":");)n-=1;return e.slice(0,n)}function zi(e){if(e===void 0)return;let n=Ot(e.trim());if(n===""||n==="/"||/^[A-Za-z]:$/u.test(n))return;let t=Math.max(n.lastIndexOf("/"),n.lastIndexOf("\\")),r=n.slice(t+1);return r===""?void 0:r}function Ed(e,n){let t=Ot(e.trim()),r=Ot(n.trim());return t===r?!0:(/^[A-Za-z]:|\\/u.test(t)||/^[A-Za-z]:|\\/u.test(r))&&t.toLowerCase()===r.toLowerCase()}function qi(e){let n=e.cwd,t=zi(n)===void 0?e.workspacePath:n,r=zi(t);if(!(r===void 0||t===void 0))return e.home!==void 0&&e.home.trim()!==""&&Ed(t,e.home)?"~":r}var Nt="dsh-better-session-repo",me="data-better-repo",he="data-better-rename",ji=`
[${me}]::before {
  content: attr(${me}) " /";
  display: block;
  /* The box is exactly as wide as the word, up to the ceiling the shell gives its
     own crumbs (220px), and never shrinks: a long session title may ellipsise
     before the repository does. There is deliberately no floor here \u2014 a minimum
     width is a minimum *box*, so the one-character label (\`~\`) would print its
     word and then leave the rest of the box as a gap before the title. */
  flex: 0 0 auto;
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  /* The shell's own crumb separators are caption-coloured at the same size; the
     word itself sits with the ancestors, which are tertiary. */
  color: var(--dsw-alias-label-tertiary, rgba(0, 0, 0, 0.5));
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  user-select: none;
}
[${he}] {
  cursor: pointer;
  /* The header is the window's drag region on desktop. A crumb left inside it
     never receives a click at all: the window manager takes the press. Told
     apart by that attribute, the crumb becomes a normal web target again, and
     the empty space around it still drags the window. */
  -webkit-app-region: no-drag;
}
@media (hover: hover) {
  [${he}]:hover {
    /* The same fill the shell gives its own clickable crumbs, so the affordance
       reads as native rather than as a second design. */
    background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
  }
}
`;function _t(e){if(e===void 0)return()=>{};if(e.getElementById(Nt)!==null)return()=>{};let n=e.createElement("style");return n.id=Nt,n.textContent=ji,e.head.append(n),()=>{n.remove()}}var Cd="[data-conversation-header-corner]",Rd='[class*="crumbCurrent"]';function Vi(e,n){let t=e.defaultView,r=e.documentElement,o=_t(e),i,a,s,l,p=!1,d=()=>{a!==void 0&&(a.nav.removeAttribute(me),a.crumb?.removeAttribute(he),a=void 0)},g=()=>{if(i!==void 0&&i.isConnected)return i;let S=(e.querySelector(Cd)?.parentElement??null)?.querySelector("nav")??void 0;return i=S,S},m=()=>{if(p)return;let h=n.sessionId(),w=h===void 0?void 0:n.repoOf(h);if(w===void 0){d();return}let S=g();if(S===void 0){d();return}S.getAttribute(me)!==w&&S.setAttribute(me,w);let R=S.querySelector(Rd);(a?.nav!==S||a.crumb!==R)&&(a?.crumb?.removeAttribute(he),R?.setAttribute(he,""),a={nav:S,crumb:R})},y=()=>{if(!(p||s!==void 0||l!==void 0)){if(t!==null&&typeof t.requestAnimationFrame=="function"){s=t.requestAnimationFrame(()=>{s=void 0,m()});return}l=setTimeout(()=>{l=void 0,m()},16)}},u=h=>{if(p||h.defaultPrevented||h.button!==0||h.metaKey||h.ctrlKey||h.shiftKey||h.altKey)return;let w=h.target;if(w===null||typeof w.closest!="function")return;let S=w.closest(`[${me}]`);if(S===null)return;let R=S.querySelector(`[${he}]`);if(R===null||!(w===R||R.contains(w)))return;let L=n.sessionId();if(L===void 0)return;h.preventDefault();let M=n.titleOf(L)??R.textContent??"";Promise.resolve(n.requestRename(L,M)).catch(()=>!1)},f;r!=null&&typeof MutationObserver=="function"&&(f=new MutationObserver(y),f.observe(r,{childList:!0,characterData:!0,subtree:!0})),e.addEventListener("click",u);let c=n.observe?.(y);return m(),()=>{p||(p=!0,f?.disconnect(),e.removeEventListener("click",u),c?.(),s!==void 0&&t!==null&&typeof t.cancelAnimationFrame=="function"&&t.cancelAnimationFrame(s),l!==void 0&&clearTimeout(l),s=void 0,l=void 0,d(),i=void 0,o())}}var Td="session.rename",Ld="/rename";function Pn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}function In(e,n){if(!(e===null||typeof e!="object"))return e[n]}function Ji(e){if(e===null||typeof e!="object")return;let n=e;if(!(typeof n.getSnapshot!="function"&&typeof n.subscribe!="function"))return n}var An=e=>typeof e=="string"&&e!==""?e:void 0;function Xi(e){let n=Ji(e);if(!(n===void 0||typeof n.getSnapshot!="function"))try{return n.getSnapshot()}catch{return}}function Zi(e){return In(Pn(e,"sessions"),"list")}function Ki(e){return In(Pn(e,"workspaces"),"list")}function Ad(e){return An(In(In(Pn(e,"remote"),"$host"),"home"))}function Yi(e,n){let r=Xi(Zi(e))?.byId?.[n];return r??void 0}async function Id(e,n,t){let r=Pn(e,"contextMenus");if(r===void 0||typeof r.resolve!="function")return!1;let o;try{o=r.resolve({kind:"session",value:{sessionId:n,displayTitle:t}})}catch{return!1}if(o===void 0)return!1;try{o.ready!==void 0&&o.ready!==null&&await o.ready;let i=o.source?.getSnapshot?.()??[],a=p=>p.disabled!==!0&&p.children===void 0,s=i.find(p=>p.commandId===Td&&a(p))??i.find(p=>typeof p.id=="string"&&p.id.endsWith(Ld)&&a(p)),l=typeof s?.id=="string"?s.id:void 0;return l===void 0||typeof o.select!="function"?!1:(o.select(l),!0)}catch{return!1}finally{try{o.dispose?.()}catch{}}}function Pd(e){return{sessionId:()=>Xe(e),repoOf:n=>{let t=Yi(e,n),o=Xi(Ki(e))?.items?.find(i=>Array.isArray(i.sessionIds)&&i.sessionIds.includes(n));return qi({cwd:An(t?.cwd),workspacePath:An(o?.path),home:Ad(e)})},titleOf:n=>An(Yi(e,n)?.displayTitle),requestRename:(n,t)=>Id(e,n,t),observe:n=>{let t=[];for(let r of[Zi(e),Ki(e)]){let o=Ji(r);if(!(o===void 0||typeof o.subscribe!="function"))try{let i=o.subscribe(n);typeof i=="function"&&t.push(i)}catch{}}return()=>{for(let r of t.splice(0))r()}}}}function Qi(e,n){return Vi(n,Pd(e))}function Od(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}async function ea(e,n){let t=e.sessions?.binding?.(n)?.session,r=t?.prompt;if(typeof r!="function")throw new Error("\u8FD9\u4E2A\u5BBF\u4E3B\u7684\u4F1A\u8BDD\u4E0D\u652F\u6301\u53D1\u9001\u6D88\u606F");let o=await r.call(t,[{type:"text",text:En}],"queue");if(Od(o))throw new Error("\u7EE7\u7EED\u6D88\u606F\u6CA1\u6709\u88AB\u5BBF\u4E3B\u63A5\u53D7")}var nn=require("react");function Nd(e){let n=e.name.trim();return n===""?e.id:n}function Dt(e,n){if(e===void 0)return{model:n};let t=Nd(e.group),r=e.model.name.trim();return r===""?{model:t}:{provider:t,model:r}}function na(e,n){let t=Dt(e,n);return t.provider===void 0?t.model:`${t.provider} ${t.model}`}function _d(e){return typeof e=="string"?e:e.en??""}function On(e,n){if(e!==void 0)try{return e(n)}catch{}return _d(n)}var V=require("react/jsx-runtime"),Dd="@deepseek-ai/dsh-client-ui-model-selection/ModelSelect.module.css";function Md(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${Dd}"]`)?.textContent??"",r=a=>new RegExp(`\\.(\\w+_${a})\\{`,"u").exec(t)?.[1],o={root:r("root"),trigger:r("trigger"),triggerIcon:r("triggerIcon"),triggerLabel:r("triggerLabel"),triggerEffort:r("triggerEffort"),chevron:r("chevron")};for(let a of Object.values(o))if(a===void 0)return;let i=r("badge");return{...o,...i===void 0?{}:{badge:i}}}function ta(e){let n=mn(e.load),t=Md(e.document);function r(o){let i=e.native();return o.available===!1||i===void 0||t===void 0?i===void 0?null:(0,V.jsx)(i,{...o}):(0,V.jsx)(Fd,{props:o,primitives:n,openPicker:e.openPicker,translate:e.translate,classes:t})}return r}function Fd({props:e,primitives:n,openPicker:t,translate:r,classes:o}){let{directory:i,t:a,sessionId:s,locked:l,resolveText:p}=e,d=Hd(i),g=a??r(),m=d?.current??null,y=m===null&&d?.status==="loading",u=Wd(d,m),f=g?.("trigger.fallback")??"",c=na(u,f),h=Dt(u,f),w=Bd(u,p),S=y?g?.("trigger.loading")??"":c,R=Gd(d,m,u,g),L=R===void 0?S:`${S} \xB7 ${R}`,M=y?g?.("trigger.loading")??"":m===null?g?.("trigger.selectAria")??"":R===void 0?g?.("trigger.aria",{model:S})??"":g?.("trigger.ariaEffort",{model:S,effort:R})??"",x=()=>{t(s)},E=n.IconDataOutlineRegular,b=n.IconChevronDownOutlineRegular,A=n.Tag,_=o.badge;return(0,V.jsx)("div",{className:o.root,"data-dsh-better-seat":"",children:(0,V.jsxs)("button",{type:"button",className:o.trigger,"aria-label":M,"aria-haspopup":"dialog","aria-expanded":"false",title:L,disabled:l,onClick:x,children:[E===void 0?null:(0,V.jsx)(E,{className:o.triggerIcon,size:16}),(0,V.jsx)("span",{className:o.triggerLabel,"data-provider-id":m?.provider,"data-model-id":m?.model,children:y?S:(0,V.jsxs)(V.Fragment,{children:[h.provider===void 0?null:`${h.provider} `,w===void 0||_===void 0||A===void 0?null:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(A,{className:_,tone:w.tone,children:w.text})," "]}),h.model]})}),R!==void 0&&(0,V.jsx)("span",{className:o.triggerEffort,children:R}),b===void 0?null:(0,V.jsx)(b,{className:o.chevron})]})})}function Hd(e){let n=(0,nn.useCallback)(r=>e===void 0?()=>{}:e.subscribe(r),[e]),t=(0,nn.useCallback)(()=>e?.getSnapshot(),[e]);return(0,nn.useSyncExternalStore)(n,t)}function Wd(e,n){if(!(e===void 0||n===null||n===void 0)){for(let t of e.groups)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return{group:t,model:r}}}}function Bd(e,n){let t=e?.model.badge;if(t===void 0)return;let r=On(n,t.text);if(r!=="")return{text:r,tone:t.tone}}function Gd(e,n,t,r){if(e===void 0||n===null||n===void 0)return;let o=t?.model.reasoning,i=n.reasoningEffort??o?.defaultEffort;return t===void 0?e.retainedEffort:o===void 0||i===void 0?void 0:o.efforts?.find(s=>s.id===i)?.name??i}function ra(e){let r=e?.live?.contributions?.get("model")?.ui;return r==null?void 0:r.kind==="popupSelect"?r:void 0}function oa(e){return{sessionId:e}}function ia(){return{via:"enter",token:""}}var Mt="conversation.view",Ft="settings.section",la="tabs";var de="chat",da="dsh-better.tabs",tn="[data-conversation-tabs]";function ua(e,n){if(typeof e=="string"&&e!=="")return e;if(typeof e=="function")try{let t=e();if(typeof t=="string"&&t!=="")return t}catch{}return n}function Nn(e){let n=[],t=new Set;for(let r of e)typeof r!="string"||r===""||r===de||t.has(r)||(t.add(r),n.push(r));return n}function Ud(e){if(e===void 0)return{hidden:new Set,order:[]};let n;try{n=e.getItem(da)}catch{return{hidden:new Set,order:[]}}if(n===null||n==="")return{hidden:new Set,order:[]};try{let t=JSON.parse(n);if(Array.isArray(t))return{hidden:new Set(Nn(t)),order:[]};if(t===null||typeof t!="object")return{hidden:new Set,order:[]};let r=t;return{hidden:new Set(Nn(Array.isArray(r.hidden)?r.hidden:[])),order:Nn(Array.isArray(r.order)?r.order:[])}}catch{return{hidden:new Set,order:[]}}}function aa(e,n){if(e===void 0)return;let t={version:2,hidden:[...n.hidden].sort(),order:[...n.order]};try{e.setItem(da,JSON.stringify(t))}catch{}}function $d(e,n){let t=[],r=new Set;for(let a of e){let s=a.options.id;s===void 0||s===de||r.has(s)||(r.add(s),t.push(s))}let o=n.filter(a=>r.has(a)),i=t.filter(a=>!n.includes(a));return[...o,...i]}function ca(e,n){let t=[],r=new Map;for(let o of e){let i=o.options.id;i===void 0||i===de||r.has(i)||r.set(i,ua(o.options.label,i))}for(let o of $d(e,n.order)){let i=r.get(o);i!==void 0&&t.push({id:o,label:i,enabled:!n.hidden.has(o)})}return t}function Ht(e){let n=new Map,t=2;for(let r of e)r.enabled&&(n.set(r.id,t),t+=1);return n}function zd(e){let n=[],t=new Set;for(let r of e){let o=r.options.id;o===void 0||o===de||t.has(o)||(t.add(o),n.push({id:o,label:ua(r.options.label,o)}))}return n}function qd(e,n,t){let r=new Set;for(let o of zd(e)){if(!n.has(o.id)||o.label==="")continue;t.filter(a=>a.label===o.label).length===1&&r.add(o.label)}return t.map(o=>r.has(o.label))}function jd(e,n,t){let r=ca(e,n),o=Ht(r),i=t[0]?.label,a=new Map;for(let s of t)a.set(s.label,(a.get(s.label)??0)+1);for(let s of r){if((a.get(s.label)??0)>1)return t.map(()=>null);if(i!==void 0&&s.label===i)return t.map(()=>null)}return t.map(s=>{let l=r.find(p=>p.label===s.label);return l===void 0?null:o.get(l.id)??null})}function Vd(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]===void 0||n[r]===null?"":String(n[r]);i!==o.order&&(o.setOrder(i),t=!0)}return t}function Kd(e,n){for(let t of e)if(n!==null&&(t.target===n||n.contains?.(t.target)===!0)||sa(t.addedNodes,n)||sa(t.removedNodes,n))return!0;return!1}function sa(e,n){if(e===void 0)return!1;for(let t=0;t<e.length;t+=1){let r=e[t];if(r!==void 0&&(r.matches?.(tn)===!0||r.querySelector?.(tn)!=null||n!==null&&r.contains?.(n)===!0))return!0}return!1}function Yd(e){let n=e.querySelector(tn);if(n===null||typeof n!="object")return;let r=n.querySelectorAll?.(":scope > button[role='tab']");if(r===void 0)return;let o=[];for(let i=0;i<r.length;i+=1){let a=r[i];a!==void 0&&o.push({label:Jd(a),hidden:a.hasAttribute(_n),order:a.style?.order??"",mark:s=>{s?a.setAttribute(_n,""):a.removeAttribute(_n)},setOrder:s=>{a.style!==void 0&&(a.style.order=s)}})}return o}function Jd(e){return(e.querySelector?.("[class*='tabLabel']")?.textContent??e.textContent??"").trim()}function Xd(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]??!1;i!==o.hidden&&(o.mark(i),t=!0)}return t}function fa(e){let{ledger:n,storage:t}=e,r=e.readButtons??Yd,o=e.watch??eu,i=Ud(t),a={hidden:new Set(i.hidden),order:[...i.order]},s=new Set,l,p=()=>{for(let g of[...s])g()},d=30;return{rows:()=>ca(n.entriesOfSlot(Mt),a),setEnabled(g,m){if(g===de)return!1;let y=a.hidden.has(g);return m===!y?!1:(m?a.hidden.delete(g):a.hidden.add(g),aa(t,a),l?.(),p(),!0)},setOrder(g){let m=Nn(g);return m.length===a.order.length&&m.every((u,f)=>a.order[f]===u)?!1:(a.order=m,aa(t,a),l?.(),p(),!0)},subscribe(g){return s.add(g),()=>{s.delete(g)}},attach(g){let m=g.createElement("style");m.dataset.plugin="dsh-better",m.dataset.pluginCss=Zd,m.textContent=Qd,g.head.append(m);let y=g.defaultView?.requestAnimationFrame?.bind(g.defaultView),u=g.defaultView?.cancelAnimationFrame?.bind(g.defaultView),f=y===void 0?0:d,c,h=()=>{let R=n.entriesOfSlot(Mt),L=r(g);if(L===void 0||L.length===0){f>0&&y!==void 0&&(f-=1,c=y(()=>h()));return}f=d,c=void 0,Xd(L,qd(R,a.hidden,L)),Vd(L,jd(R,a,L))},w=n.subscribe(Mt,h),S=o(g,h);return l=h,h(),()=>{w(),S(),l=void 0,c!==void 0&&u?.(c),m.remove()}}}}var Zd="dsh-better/strip.css",_n="data-dsh-better-tab-hidden",Qd=`${tn} > button[${_n}] { display: none; }`;function eu(e,n){let t=e.defaultView?.MutationObserver,r=e.documentElement;if(t===void 0||r===void 0)return()=>{};let o=new t(i=>{let a=e.querySelector(tn);Kd(i,a!==null&&typeof a=="object"?a:null)&&n()});return o.observe(r,{childList:!0,subtree:!0}),()=>o.disconnect()}var Ue="data-dsh-better-tabs-row",nu="data-dsh-better-tabs-fixed",tu="data-dsh-better-tabs-dragging",ru=`
[data-dsh-better-tabs] {
  display: flex;
  flex-direction: column;
  width: 100%;
  color: var(--dsw-alias-label-primary);
}
[data-dsh-better-tabs] [data-dsh-better-tabs-heading] {
  margin: 0;
  padding-bottom: 8px;
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-row] {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  min-height: 52px;
  padding: 12px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  font-size: 14px;
  line-height: 22px;
  cursor: grab;
  user-select: none;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-row]:last-of-type {
  border-bottom: none;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-row="${de}"] {
  cursor: default;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-row][data-dsh-better-tabs-dragging] {
  opacity: 0.5;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-lead] {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-pos] {
  flex-shrink: 0;
  box-sizing: border-box;
  min-width: 22px;
  padding: 0 5px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 4px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
  text-align: center;
  font-variant-numeric: tabular-nums;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-name] {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-note] {
  flex-shrink: 0;
  margin-left: auto;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-check] {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary);
  cursor: pointer;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-empty] {
  margin: 0;
  padding-top: 4px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 13px;
  line-height: 20px;
}
`,pa="dsh-better/tabs.css";function ga(e){let n=`style[data-plugin-css=${JSON.stringify(pa)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=pa,t.textContent=ru,e.head.append(t),()=>t.remove()}function ma(e){let n;return e.React.createElement("section",{"data-dsh-better-tabs":"",ref:t=>{if(n?.(),n=void 0,t===null)return;let r=()=>{ha(t,e)};r(),n=e.controller.subscribe(r)}})}function ha(e,n){let t=e.ownerDocument,{controller:r,copy:o}=n;e.replaceChildren();let i=t.createElement("h2");i.setAttribute("data-dsh-better-tabs-heading",""),i.textContent=o.heading,e.append(i),e.append(ou(t,o));let a=r.rows(),s=Ht(a),l=null,p=!1;for(let d of a)e.append(iu(t,n,d,s.get(d.id),{dragStart:()=>{l=d.id,p=!1},dragOver:g=>{l!==null&&(g.preventDefault(),l!==d.id&&au(e,l,d.id,su(g,Wt(e,d.id)))&&(p=!0))},drop:g=>{g.preventDefault()},dragEnd:()=>{l=null,p&&r.setOrder(lu(e)),ha(e,n)}}));if(a.length===0){let d=t.createElement("p");d.setAttribute("data-dsh-better-tabs-empty",""),d.textContent=o.empty,e.append(d)}}function ou(e,n){let t=e.createElement("div");t.setAttribute(Ue,de),t.setAttribute(nu,""),t.append(ya(e,1,n.chatLabel));let r=e.createElement("span");return r.setAttribute("data-dsh-better-tabs-note",""),r.textContent=n.chatNote,t.append(r),t}function iu(e,n,t,r,o){let i=e.createElement("label");i.setAttribute(Ue,t.id),i.setAttribute("draggable","true"),i.append(ya(e,r,t.label));let a=e.createElement("input");return a.setAttribute("data-dsh-better-tabs-check",t.id),a.type="checkbox",a.checked=t.enabled,a.setAttribute("aria-label",n.copy.checkboxLabel(t.label,t.enabled)),a.addEventListener("change",()=>{n.controller.setEnabled(t.id,a.checked)}),i.append(a),i.addEventListener("dragstart",s=>{s.dataTransfer?.setData("text/plain",t.id),i.setAttribute(tu,""),o.dragStart()}),i.addEventListener("dragover",s=>o.dragOver(s)),i.addEventListener("drop",s=>o.drop(s)),i.addEventListener("dragend",()=>o.dragEnd()),i}function ya(e,n,t){let r=e.createElement("span");if(r.setAttribute("data-dsh-better-tabs-lead",""),n!==void 0){let i=e.createElement("span");i.setAttribute("data-dsh-better-tabs-pos",""),i.textContent=String(n),r.append(i)}let o=e.createElement("span");return o.setAttribute("data-dsh-better-tabs-name",""),o.textContent=t,r.append(o),r}function Wt(e,n){for(let t of e.querySelectorAll(`[${Ue}]`))if(t.getAttribute(Ue)===n)return t;return null}function au(e,n,t,r){let o=Wt(e,n),i=Wt(e,t);if(o===null||i===null)return!1;let a=o.parentElement;if(a===null)return!1;let s=r?i:i.nextSibling;return s===o?!1:(a.insertBefore(o,s),!0)}function su(e,n){if(n===null||typeof e.clientY!="number")return!0;let t=n.getBoundingClientRect();return t==null?!0:e.clientY<t.top+t.height/2}function lu(e){let n=[];for(let t of e.querySelectorAll(`[${Ue}]`)){if(t.getAttribute("draggable")!=="true")continue;let r=t.getAttribute(Ue);r!==null&&r!==de&&n.push(r)}return n}var ue="conversation.input.overlay",ba="settings.section",fu="aliases",pu=56,gu="layout",mu=57,hu="input",yu=58,bu="alias-watcher",wa=50,wu="skill-enhancer",va=wa+1,vu="dsh-better:ime-switch-watcher",Su=va+1,Bt="conversation.input.model",Gt="conversation.input.attachments",ku=-50,xu=-60,Sa="command-popup",Eu=-100,B="better",Cu="/better/api/skill-profile",Ru=5e3,Fn=null;function ka(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){if(o.options.id!==Sa)continue;let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}var xa={name:"dsh-better",inject:["slots","sessions","commandUi","conversation","locale","modelDirectories","remote","remote.session"],apply(e){let n=globalThis.document;e.effect(()=>e.locale.register(B,go),"dsh-better: locale"),e.effect(()=>ho(n),"dsh-better: effort badge stylesheet"),e.effect(()=>ui(n),"dsh-better: compaction count stylesheet"),e.effect(()=>ki(n),"dsh-better: continue button stylesheet"),e.effect(()=>n===void 0?()=>{}:$i(n,{translate:Ut(e)}),"dsh-better: link address panel"),e.effect(()=>Ii(n),"dsh-better: image attachment stylesheet"),e.effect(()=>Wi(e,{translate:Ut(e),currentSessionId:()=>Xe(e),openPath:u=>Hu(e,u)}),"dsh-better: image reference"),e.effect(()=>Ti(n),"dsh-better: settings panel surface"),e.effect(()=>n===void 0?()=>{}:Qi(e,n),"dsh-better: session title repository");let t=jt(ye()),r=Ut(e),o={open:!1};e.effect(()=>{let u=ye(),f=hn(u);e.inject?.(["layout"],w=>{To(w,f)});let h=(n===void 0?void 0:Lo({document:n,storage:u}))?.attach();return()=>{h?.()}},"dsh-better: panel width memory"),e.effect(()=>{if(n===void 0||globalThis.window===void 0)return()=>{};let u,f=!1,c=e.inject?.(["layout"],h=>{let w=h.layout;if(w==null||typeof w.openRightbar!="function"||typeof w.closeRightbar!="function")return;let S=zo({layout:w,window:globalThis.window,document:n,storage:ye(),desktop:globalThis.dshDesktop?.protocolVersion===1}),R=oi({layout:w,document:n,storage:ye()}),L=()=>{R(),S()};f?L():u=L});return()=>{f=!0,u?.(),u=void 0,typeof c=="function"&&c()}},"dsh-better: right panel presentation"),e.effect(()=>n===void 0?()=>{}:si(n),"dsh-better: floating composer clearance"),e.effect(()=>e.slots.inject(gt,()=>e.slots.register({name:gt,id:pi,order:-1,locale:B},ci)),"dsh-better: compaction count");let i;e.inject?.(["remote"],u=>{i=u,u.effect(()=>()=>{i=void 0},"dsh-better: schedule remote reader")});let a=()=>{let u=i?.remote?.schedule;return typeof u?.create=="function"?u:void 0},s=()=>{let u=e.locale.bind?.(B)?.("continue.taskTitle")?.trim();return u!==void 0&&u!==""?u:"\u7EE7\u7EED\u4EFB\u52A1 / Resume this conversation"};e.effect(()=>e.slots.inject(ht,()=>Mn(e.slots,{name:ht,id:gi,order:20,locale:B,inject:(u,...f)=>({submitContinue:c=>ea(e,c),get scheduleContinue(){if(a()!==void 0)return(c,h)=>{let w=a();return w===void 0?Promise.reject(new Error("schedule remote unavailable")):vi(w,c,h,s())}},retryAfterSeconds:_u(f[0])})},Ci)),"dsh-better: continue button"),e.effect(()=>e.slots.inject(ue,()=>{let u={},c=no({load:Fn,native:()=>ka(e.slots.entries(ue),u.component),document:n});return u.component=c,e.slots.register({name:ue,id:Sa,priority:Eu,locale:B,inject:h=>{let w=Ou(e,h);return{popup:Pu(e,h),catalog:w?.groups,current:w?.current??null,selectModel:S=>e.modelDirectories?.directoryFor?.(h)?.select?.(S)}}},c)}),"dsh-better: /model provider search"),e.effect(()=>e.slots.inject(Bt,()=>{let u={},c=ta({load:Fn,native:()=>$t(e.slots.entries(Bt),u.component),openPicker:h=>Au(e,h),translate:()=>Iu(e),document:n});return u.component=c,e.slots.register({name:Bt,priority:ku,locale:B,inject:h=>{let w=e.modelDirectories?.directoryFor?.(h),S=e.locale.resolveText;return{sessionId:h,available:!0,directory:w?.store,load:()=>{w?.load?.()},select:R=>w?.select?.(R),resolveText:R=>On(S?.bind(e.locale),R),renderSlot:(R,L,M)=>M?.fallback??null}}},c)}),"dsh-better: composer model trigger");let l;e.inject?.(["remote.workspaceFiles"],u=>{l=u["remote.workspaceFiles"],u.effect(()=>()=>{l=void 0},"dsh-better: workspace file reader")}),e.effect(()=>e.slots.inject(Gt,()=>{let u={},c=lo({native:()=>$t(e.slots.entries(Gt),u.component),pathOf:Nu,reader:()=>l,translate:()=>e.locale.bind?.(B)});return u.component=c,e.slots.register({name:Gt,priority:xu,locale:B,inject:h=>({sessionId:h,readFileDrag:Tu(e),phase:()=>Lu(e,h)?.getSnapshot().phase})},c)}),"dsh-better: composer attachment selection");let p;e.inject?.(["inputTriggers"],u=>{p=u.inputTriggers,u.effect(()=>()=>{p=void 0},"dsh-better: alias trigger service"),u.effect(()=>u.inputTriggers.registerSource(tr({config:()=>t.getSnapshot(),translate:r,bareMenuOpen:()=>o.open,routeCommand:(f,c)=>Wu(e,c)})),"dsh-better: alias slash source")}),e.effect(()=>e.slots.inject(ue,()=>{let u=sr({store:t,bareMenuOpen:o,inputStoreFor:f=>{let c=e.sessions.scope?.(f);if(!(c===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(c)?.state}catch{return}},controllerFor:f=>{let c=e.sessions.scope?.(f);if(c===void 0)return;let h=Te(e,"inputTriggers")??p;if(h!==void 0)try{return h.sessionOf(c)}catch{return}}});return Mn(e.slots,{name:ue,id:bu,order:wa,inject:f=>({sessionId:f})},u)}),"dsh-better: alias selector watcher");let d=gr({notify:fr,doc:n,win:globalThis.window});e.effect(()=>d.attach(),"dsh-better: ime round restore points");let g=pr({notify:u=>d.begin(u),enabled:()=>$n(ye()).enabled,isOpen:()=>d.isOpen()});e.effect(()=>e.slots.inject(ue,()=>{let u=mr({gate:g,closeRound:f=>d.close(f),settleRound:f=>d.settle(f),touchRound:f=>d.touch(f),inputStoreFor:f=>{let c=e.sessions.scope?.(f);if(!(c===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(c)?.state}catch{return}},controllerFor:f=>{let c=e.sessions.scope?.(f);if(c===void 0)return;let h=Te(e,"inputTriggers")??p;if(h!==void 0)try{return h.sessionOf(c)}catch{return}}});return Mn(e.slots,{name:ue,id:vu,order:Su,inject:f=>({sessionId:f})},u)}),"dsh-better: ime switch watcher"),e.effect(()=>Gr(n),"dsh-better: skill enhancer stylesheet");let m=Du(e);e.effect(()=>e.slots.inject(ue,()=>{let u=Wr({scopeFor:f=>e.sessions.scope?.(f),inputStoreFor:f=>{let c=e.sessions.scope?.(f);if(!(c===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(c)?.state}catch{return}},actionsFor:f=>{let c=e.sessions.scope?.(f);if(!(c===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(c)}catch{return}},skillNamesFor:m.names,loadProfile:async(f,c)=>Mu(e,f,c,await m.pathOf(f,c)),loadUsage:(f,c)=>Ea(e,f,c),translate:r,document:n});return Mn(e.slots,{name:ue,id:wu,order:va,inject:f=>({sessionId:f})},u)}),"dsh-better: skill enhancer"),e.effect(()=>e.slots.inject(ba,()=>{let u=n===void 0?void 0:or(n),f=nr({store:t,translate:r}),c=Dn(e.slots,{name:ba,id:fu,order:pu,label:()=>e.locale.bind?.(B)?.("alias.nav")??"Skill aliases",locale:B},f);return()=>{c(),u?.()}}),"dsh-better: alias settings page");let y=fa({ledger:Fu(e.slots),storage:ye()});e.effect(()=>e.slots.inject(Ft,()=>{let u=globalThis.document,f=u===void 0?void 0:ga(u),c=Dn(e.slots,{name:Ft,id:la,order:55,label:()=>e.locale.bind?.(B)?.("tabs.nav")??"Tabs"},()=>{let h=Bu(Fn);return h===null?null:ma({React:h,controller:y,copy:Gu(e)})});return()=>{c(),f?.()}}),"dsh-better: tab management"),e.effect(()=>y.attach(n),"dsh-better: tab visibility"),e.effect(()=>e.slots.inject("settings.section",()=>{let u=ye(),f=n===void 0?void 0:Do(n),c=Dn(e.slots,{name:"settings.section",id:gu,order:mu,label:()=>e.locale.bind?.(B)?.("layout.nav")??"Layout",locale:B},()=>_o({float:()=>ke(u),saveFloat:h=>Xo(u,h),dismiss:()=>vn(u),saveDismiss:h=>Vo(u,h),grow:()=>yn(u),saveGrow:h=>Io(u,h),translate:r}));return()=>{c(),f?.()}}),"dsh-better: layout settings page"),e.effect(()=>e.slots.inject("settings.section",()=>{let u=ye(),f=n===void 0?void 0:Wo(n),c=Dn(e.slots,{name:"settings.section",id:hu,order:yu,label:()=>e.locale.bind?.(B)?.("input.nav")??"Input",locale:B},()=>Ho({enabled:$n(u).enabled,saveEnabled:h=>dr(u,{enabled:h}),translate:r}));return()=>{c(),f?.()}}),"dsh-better: input settings page"),e.inject?.(["shortcuts"],u=>{u.effect(()=>po(u.shortcuts,{currentSessionId:()=>Xe(e),composerMounted:()=>co(n),focusComposer:f=>fo(e,f)},()=>e.locale.bind?.(B)?.(Je)??"Focus message input",f=>console.warn(`dsh-better: focus command not registered (${f})`)),"dsh-better: focus composer shortcut")})}};function Tu(e){return n=>Te(e,"fileDrag")?.read?.(n)}function Lu(e,n){if(n===void 0)return;let t=e.sessions.scope?.(n);if(!(t===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(t)?.state}catch{return}}function $t(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}function Au(e,n){if(n===void 0)return!1;let t=ra(e.commandUi);if(t===void 0)return!1;let r=e.sessions.scope?.(n);if(r===void 0)return!1;let o=e.commandUi.popupFor?.(r);return o===void 0||typeof o.open!="function"?!1:(o.open("model",t,oa(n),ia()),!0)}function Iu(e){return e.locale?.bind?.(B)}function Pu(e,n){let t=e.sessions.scope?.(n);if(t!==void 0)return e.commandUi.popupFor?.(t)}function Ou(e,n){return e.modelDirectories?.directoryFor?.(n)?.store.getSnapshot()}function Nu(e){let n=globalThis.__DSH_HOST_PATHS__;if(n?.pathFor===void 0)return"";try{let t=n.pathFor(e);return typeof t=="string"?t:""}catch{return""}}function Dn(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function $e(e){return typeof e=="object"&&e!==null?e:void 0}function _u(e){let n=$e(e);if(n===void 0)return null;let t=$e(n.turn)??n,r=$e(t.end),o=$e(r?.data),i=$e(o?.reason),s=$e(i?.error)?.providerRetryAfterMs;return typeof s!="number"||!Number.isFinite(s)||s<=0?null:Cn({reason:{error:{providerRetryAfterMs:s}}})}function Mn(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function Du(e){let n=new Map,t=new Map,r=async o=>{let i=n.get(o);if(i!==void 0)return i;let a=t.get(o);if(a!==void 0&&Date.now()-a<Ru)return;let s=Te(e,"remote.skills");if(s!==void 0)try{let l=await s.list({sessionId:o});if(!l.ok){t.set(o,Date.now());return}let p=new Map(l.value.skills.map(d=>[d.name,d]));return n.set(o,p),t.delete(o),p}catch{t.set(o,Date.now());return}};return{names:async o=>new Set((await r(o))?.keys()??[]),pathOf:async(o,i)=>(await r(o))?.get(i)?.path}}async function Mu(e,n,t,r){let o=`?sessionId=${encodeURIComponent(n)}&name=${encodeURIComponent(t)}`+(r===void 0?"":`&path=${encodeURIComponent(r)}`);try{let i=await fetch(`${Cu}${o}`,{headers:{accept:"application/json"}});return i.ok?await i.json():void 0}catch{return}}function Ea(e,n,t){let r=e.sessions.list??Te(e,"sessions.list");try{let o=r?.getSnapshot?.(),i=g=>{let y=o?.projectionsBySession?.[g]?.values?.skillUsage;if(typeof y!="object"||y===null)return;let u=y.counts;return typeof u=="object"&&u!==null?u:void 0},a=i(n)?.[t],s=typeof a=="number"&&Number.isFinite(a)?a:0,l=o?.byId?.[n]?.cwd;if(typeof l!="string"||l==="")return{session:s};let p=Object.keys(o?.byId??{}).map(g=>{let m=i(g),y=o?.byId?.[g]?.cwd;return{...typeof y=="string"?{cwd:y}:{},...m===void 0?{}:{usage:m}}}),d=Ur(p,l,t);return d===void 0?{session:s}:{session:s,workspace:d}}catch{return{session:0}}}function Fu(e){return{entriesOfSlot:n=>(e.entriesOfSlot??e.entries).call(e,n),subscribe:(n,t)=>e.subscribe?.(n,t)??(()=>{})}}function Hu(e,n){let t=Te(e,"sidebarRight");if(t===void 0||typeof t.openResource!="function")return!1;try{return t.openResource(Lt(n)),!0}catch{return!1}}function ye(){try{return globalThis.localStorage}catch{return}}function Te(e,n){try{return typeof e.get=="function"?e.get(n):e[n]}catch{return}}function Wu(e,n){let t=n.session?.sessionId;if(t===void 0)return;let r=e.sessions.scope?.(t);if(r===void 0)return;let o=Te(e,"inputTriggers");if(o!==void 0)try{let i=o.sessionOf(r),a=e.conversation?.input?.for?.(r)?.state,s=0,l=()=>{let p=a?.getSnapshot();if(!(p===void 0||p.draft.trim()===""||!p.draft.startsWith("/"))){try{let d=p.draft.trimStart().split(/\s/u)[0]??"";if(!d.startsWith("/")||(i.track?.(d,d.length,{tier:"plain"},p.draftRev),i.onSpace?.()===!0))return;i.dismiss?.()}catch{}s+=1,s<4&&setTimeout(l,25)}};setTimeout(l,0)}catch{}}function Ut(e){return(n,t)=>{try{return e.locale.bind?.(B)?.(n,t)??n}catch{return n}}}function Bu(e){if(e===null)return null;try{let n=e("react");if(typeof n!="object"||n===null)return null;let t=n;return typeof t.createElement=="function"?t:null}catch{return null}}function Gu(e){let n=e.locale.bind?.(B),t=(r,o)=>n?.(r)??o;return{heading:t("tabs.heading","Tabs"),chatLabel:t("tabs.chat","Chat"),chatNote:t("tabs.chatNote","Pinned to the front of the tab bar"),empty:t("tabs.empty","No plugin has registered a conversation tab yet."),checkboxLabel:(r,o)=>t(o?"tabs.hide":"tabs.show","{label}").replace("{label}",r)}}function Uu(e){Fn=e}var $u=xa;

    // Hand the loader's `require` to the module's `boot` export before the
    // plugin mounts. Read from `module.exports` rather than the default export:
    // esbuild emits named exports there and the plugin object separately, so the
    // default export alone never carries `boot`.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
