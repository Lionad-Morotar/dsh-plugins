window.__ModuleLoader__.load({
  id: "dsh-better",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var Gn=Object.defineProperty;var La=Object.getOwnPropertyDescriptor;var Aa=Object.getOwnPropertyNames;var Ia=Object.prototype.hasOwnProperty;var Pa=(e,n)=>{for(var t in n)Gn(e,t,{get:n[t],enumerable:!0})},Oa=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Aa(n))!Ia.call(e,o)&&o!==t&&Gn(e,o,{get:()=>n[o],enumerable:!(r=La(n,o))||r.enumerable});return e};var Na=e=>Oa(Gn({},"__esModule",{value:!0}),e);var ec={};Pa(ec,{boot:()=>Qu,clientPlugin:()=>Ra,default:()=>Zu,findShadowed:()=>Ca,findShadowedSingle:()=>jt,readSkillUsage:()=>Ta});module.exports=Na(ec);var dn=require("react");var Kt="dsh-better.skill-aliases";var Pe=Object.freeze({prefix:!0,rows:Object.freeze([])});function _a(e,n){if(e!==void 0)try{e.setItem(Kt,JSON.stringify({v:1,prefix:n.prefix,rows:n.rows}))}catch{}}function ln(e,n){return typeof e=="string"?e:n}function Da(e,n){if(typeof e!="object"||e===null||Array.isArray(e))return;let t=e;if(!(typeof t.keyword!="string"&&typeof t.target!="string"&&typeof t.params!="string"))return{id:ln(t.id,`alias-${n}`)||`alias-${n}`,keyword:ln(t.keyword,""),target:ln(t.target,""),params:ln(t.params,"")}}function Ma(e){if(typeof e!="object"||e===null||Array.isArray(e))return Pe;let n=e,t=typeof n.prefix=="boolean"?n.prefix:Pe.prefix,r=Array.isArray(n.rows)?n.rows:[],o=[],i=new Set;for(let[a,s]of r.slice(0,200).entries()){let l=Da(s,a);if(l===void 0)continue;let p=l.id,d=0;for(;i.has(p);)d+=1,p=`alias-${a}-${d}`;i.add(p),o.push({...l,id:p})}return{prefix:t,rows:o}}function Fa(e){if(e===void 0)return Pe;let n;try{n=e.getItem(Kt)}catch{return Pe}if(n===null||n==="")return Pe;try{return Ma(JSON.parse(n))}catch{return Pe}}function Ha(){let e=globalThis.crypto;return e?.randomUUID!==void 0?e.randomUUID():`alias-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function Vt(e,n=Ha){let t=Fa(e),r=new Set,o=i=>{t=i;for(let a of[...r])try{a()}catch(s){console.error("[dsh-better] alias store listener failed:",s)}_a(e,i)};return{getSnapshot:()=>t,subscribe(i){return r.add(i),()=>{r.delete(i)}},setPrefix(i){t.prefix!==i&&o({...t,prefix:i})},addRow(){let i=n();return o({...t,rows:[...t.rows,{id:i,keyword:"",target:"",params:""}]}),i},updateRow(i,a){let s=!1,l=t.rows.map(p=>{if(p.id!==i)return p;let d={...p,...a,id:p.id};return s=d.keyword!==p.keyword||d.target!==p.target||d.params!==p.params,d});s&&o({...t,rows:l})},removeRow(i){let a=t.rows.filter(s=>s.id!==i);a.length!==t.rows.length&&o({...t,rows:a})}}}function Yt(e){return e.keyword.trim()!==""&&e.target.trim()!==""}function Jt(e){return e.keyword.trim().replace(/^\/+/,"").toLowerCase()}function Xt(e,n){let t=n.trim().replace(/^\/+/,"").toLowerCase();return t===""?[]:e.rows.filter(r=>Yt(r)&&Jt(r)===t)}function Qt(e,n,t=!1){let r=n.trim().replace(/^\/+/,"").toLowerCase(),o=e.rows.filter(Yt);if(r==="")return t?o:[];let i=[],a=[],s=[];for(let l of o){let p=Jt(l);p===r?i.push(l):p.startsWith(r)?a.push(l):p.includes(r)&&s.push(l)}return[...i,...a,...s]}function Zt(e){let n=e.target.trim().replace(/^\/+/,"");if(n==="")return"";let t=e.params.trim();return t===""?`/${n} `:`/${n} ${t} `}function er(e,n){let t=/^\/([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=Xt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function nr(e,n){let t=/^([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=Xt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function tr(e){if(e.keyword.trim()==="")return"keyword";if(e.target.trim()==="")return"target";if(/\s/.test(e.keyword.trim()))return"keyword"}var O=require("react/jsx-runtime");function Ba(e){let{row:n,store:t,t:r}=e,o=tr(n);return(0,O.jsxs)("tr",{"data-testid":"alias-row","data-row-id":n.id,"data-incomplete":o===void 0?void 0:"",children:[(0,O.jsx)("td",{children:(0,O.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-keyword",value:n.keyword,placeholder:"wf",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.keyword"),ref:i=>{i!==null&&e.focus&&(i.focus(),e.clearFocus())},onChange:i=>t.updateRow(n.id,{keyword:i.target.value})})}),(0,O.jsx)("td",{children:(0,O.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-target",value:n.target,placeholder:"flow-workflow",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.target"),onChange:i=>t.updateRow(n.id,{target:i.target.value})})}),(0,O.jsx)("td",{children:(0,O.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-params",value:n.params,placeholder:r("alias.table.paramsPlaceholder"),spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.params"),onChange:i=>t.updateRow(n.id,{params:i.target.value})})}),(0,O.jsx)("td",{className:"dsh-better-alias-actions",children:(0,O.jsx)("button",{type:"button",className:"dsh-better-alias-delete","data-testid":"alias-remove","aria-label":r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),title:r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),onClick:()=>t.removeRow(n.id),children:"\xD7"})})]})}function rr(e){function n(){let t=(0,dn.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),{translate:r}=e,o=(0,dn.useRef)(null),i=()=>{o.current=e.store.addRow()};return(0,O.jsxs)("section",{className:"dsh-better-alias-page","data-testid":"alias-page",children:[(0,O.jsx)("h2",{className:"dsh-better-alias-heading",children:r("alias.heading")}),(0,O.jsxs)("label",{className:"dsh-better-alias-prefix",children:[(0,O.jsxs)("span",{children:[(0,O.jsx)("span",{className:"dsh-better-alias-prefix-title",children:r("alias.prefix.title")}),(0,O.jsx)("span",{className:"dsh-better-alias-prefix-hint",children:r(t.prefix?"alias.prefix.on":"alias.prefix.off")})]}),(0,O.jsx)("input",{type:"checkbox","data-testid":"alias-prefix",checked:t.prefix,"aria-label":r("alias.prefix.title"),onChange:a=>e.store.setPrefix(a.target.checked)})]}),(0,O.jsxs)("div",{className:"dsh-better-alias-table-wrap",children:[(0,O.jsxs)("table",{className:"dsh-better-alias-table",children:[(0,O.jsx)("thead",{children:(0,O.jsxs)("tr",{children:[(0,O.jsx)("th",{scope:"col",children:r("alias.table.keyword")}),(0,O.jsx)("th",{scope:"col",children:r("alias.table.target")}),(0,O.jsx)("th",{scope:"col",children:r("alias.table.params")}),(0,O.jsx)("th",{scope:"col","aria-label":r("alias.table.actions")})]})}),(0,O.jsx)("tbody",{children:t.rows.map(a=>(0,O.jsx)(Ba,{row:a,store:e.store,t:r,focus:o.current===a.id,clearFocus:()=>{o.current=null}},a.id))})]}),t.rows.length===0?(0,O.jsx)("p",{className:"dsh-better-alias-empty","data-testid":"alias-empty",children:r("alias.empty")}):null]}),(0,O.jsx)("button",{type:"button",className:"dsh-better-alias-add","data-testid":"alias-add",onClick:i,children:r("alias.add")}),(0,O.jsx)("p",{className:"dsh-better-alias-footnote",children:r("alias.footnote")})]})}return n}var $n="alias",Wa="/",Ua=-1;function Ga(e,n){let t=e.target.trim().replace(/^\/+/,""),r=e.keyword.trim(),o=e.params.trim();return{name:t,label:r,...o===""?{}:{description:n("alias.menu.params",{value:o})},section:n("alias.menu.section"),value:e.id}}function or(e){return{trigger:Wa,name:$n,order:Ua,async candidates(n,t){if(t.position!=="leading")return[];let r=e.config();return!r.prefix&&e.bareMenuOpen?.()!==!0?[]:Qt(r,t.query,!0).map(o=>Ga(o,e.translate))},onPick(n){let t=e.config().rows.find(i=>i.id===n.candidate.value);if(t===void 0)return;let r=t.target.trim().replace(/^\/+/,"");r!==""&&e.routeCommand?.(r,n);let o=Zt(t);return o===""?void 0:{text:o}}}}var ir="dsh-better/aliases.css",$a=`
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
`;function ar(e){let n=`style[data-plugin-css=${JSON.stringify(ir)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=ir,t.textContent=$a,e.head.append(t),()=>t.remove()}var we=require("react");var sr={draft:"",draftRev:-1,phase:"plain"};function dr(e){return function(t){let r=(0,we.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),o=t.sessionId===void 0?void 0:e.inputStoreFor(t.sessionId),i=t.sessionId===void 0?void 0:e.controllerFor(t.sessionId),a=(0,we.useSyncExternalStore)(l=>o===void 0?()=>{}:o.subscribe(l),()=>o===void 0?sr:o.getSnapshot(),()=>o===void 0?sr:o.getSnapshot()),s=(0,we.useRef)(null);return(0,we.useEffect)(()=>{let l=t.sessionId;if(l===void 0||a.phase!=="plain"||i===void 0)return;let p=i.menu.getSnapshot().open;if(p&&s.current===null)return;let d=zn(r,a.draft);if(p){let m=s.current;if(m!==null&&(m.draftRev!==a.draftRev||m.spanEnd!==(d?.end??-1))){let y=setTimeout(()=>{let u=o?.getSnapshot()??a,f=e.controllerFor(l);if(f===void 0||u.phase!=="plain")return;s.current=null,f.dismiss();let c=zn(e.store.getSnapshot(),u.draft);c!==void 0&&(e.bareMenuOpen.open=!0,lr(f,c,u.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:u.draftRev,spanEnd:c.end})},80);return()=>clearTimeout(y)}return}if(s.current=null,d===void 0)return;let g=setTimeout(()=>{let m=o?.getSnapshot()??a,y=e.controllerFor(l);if(y===void 0||m.phase!=="plain"||y.menu.getSnapshot().open)return;let u=zn(e.store.getSnapshot(),m.draft);u!==void 0&&(e.bareMenuOpen.open=!0,lr(y,u,m.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:m.draftRev,spanEnd:u.end})},80);return()=>clearTimeout(g)},[r,a.draft,a.draftRev,a.phase,i,o,t.sessionId]),null}}function zn(e,n){return e.prefix?er(e,n):nr(e,n)}function lr(e,n,t){e.toggleSource($n,{trigger:"/",query:n.query,quoted:!1,position:"leading",span:{start:n.start,end:n.end,draftRev:t}})}var ur="dsh-better.ime-switch",Oe=Object.freeze({enabled:!0});function qn(e){if(e===void 0)return Oe;let n;try{n=e.getItem(ur)}catch{return Oe}if(n===null||n==="")return Oe;let t;try{t=JSON.parse(n)}catch{return Oe}if(typeof t!="object"||t===null||Array.isArray(t))return Oe;let r=t.enabled;return typeof r=="boolean"?{enabled:r}:Oe}function cr(e,n){if(e!==void 0)try{e.setItem(ur,JSON.stringify({enabled:n.enabled}))}catch{}}var pr=require("react"),za="/better/api/ime",qa=400,ja=200,Ka=2e4,Va=/[\p{L}\p{N}_]/u,jn=/\s/u;function Ya(e,n,t){if(n===0)return!0;let r=e.charAt(n-1);return jn.test(r)?!0:!(Va.test(r)||t==="/"&&(r==="/"||r===":"&&n>=2&&!jn.test(e.charAt(n-2))))}function fr(e){for(let n=e.length-1;n>=0;n--){let t=e.charAt(n);if(jn.test(t))return!1;if(!(t!=="/"&&t!=="@")&&Ya(e,n,t))return!0}return!1}function gr(e,n){let t=n??globalThis.fetch?.bind(globalThis);if(t===void 0)return;let r=JSON.stringify({op:e});try{Promise.resolve(t(za,{method:"POST",headers:{"content-type":"application/json"},body:r})).catch(()=>{})}catch{}}function mr(e){let n=e.now??Date.now,t=e.throttleMs??qa,r,o=-1/0;return{consider(i,a){if(e.enabled?.()===!1)return!1;let s=JSON.stringify([i.draftRev,i.start,i.trigger]),l=e.isOpen?.()===!0;if(l&&s===r)return!1;let p=n();return l&&p-o<t?!1:(r=s,o=p,e.notify(a),!0)}}}function hr(e){let n=e.now??Date.now,t=!1,r=null,o=-1/0,i,a=()=>{i!==void 0&&(clearTimeout(i),i=void 0)},s=m=>{if(a(),t){r=m;return}t=!0,r=m,o=n(),e.notify("begin")},l=m=>{t&&(m!==void 0&&r!==m||(a(),t=!1,r=null,e.notify("end")))};return{attach:()=>{let{doc:m,win:y}=e;if(m===void 0||y===void 0)return()=>{};let u=w=>{w.key==="Escape"&&l()},f=w=>{let S=w.target;S instanceof Element&&S.closest("[data-composer-input]")!==null&&l()},c=()=>{m.visibilityState==="hidden"&&l()},h=()=>{l()};return m.addEventListener("keydown",u,!0),m.addEventListener("focusout",f,!0),m.addEventListener("visibilitychange",c),y.addEventListener("pagehide",h),()=>{m.removeEventListener("keydown",u,!0),m.removeEventListener("focusout",f,!0),m.removeEventListener("visibilitychange",c),y.removeEventListener("pagehide",h)}},isOpen:()=>t,ownerOf:()=>r,begin:s,close:l,settle:m=>{!t||r!==m||(a(),i=setTimeout(()=>{i=void 0,!(!t||r!==m)&&l(m)},ja))},touch:m=>{if(!t||r!==m)return;let y=n();y-o<Ka||(o=y,e.notify("begin"))}}}function Ja(e,n){return e!=="plain"&&n==="plain"}function yr(e){return function(t){return(0,pr.useEffect)(()=>{let r=t.sessionId;if(r===void 0)return;let o=e.inputStoreFor(r),i=e.controllerFor(r);if(o===void 0||i===void 0)return;let a=!1,s,l=i.menu.getSnapshot().open,p=i.menu.subscribe(()=>{if(a)return;let m=i.menu.getSnapshot();if(!m.open){l&&(l=!1,fr(o.getSnapshot().draft)||e.settleRound?.(r)),s=void 0;return}l=!0;let y=m.hit;if(y==null)return;let{draftRev:u,phase:f}=o.getSnapshot();if(f!=="plain")return;let c=JSON.stringify([u,y.span.start,y.trigger]);c!==s&&(s=c,e.gate.consider({draftRev:u,start:y.span.start,trigger:y.trigger},r))}),d=o.getSnapshot().phase,g=o.subscribe(()=>{if(a)return;let m=o.getSnapshot();Ja(d,m.phase)&&e.closeRound(r),d=m.phase,m.phase==="plain"&&(e.touchRound?.(r),!l&&!fr(m.draft)&&e.settleRound?.(r))});return()=>{a=!0,p(),g(),e.closeRound(r)}},[t.sessionId,e.gate,e.closeRound,e.settleRound,e.inputStoreFor,e.controllerFor]),null}}function ve(e){return e!==void 0&&e!=="plain"&&e!=="claimed"}function br(e){return e==="sending"}var T=require("react");var Xa="[a-z0-9]+(?:-[a-z0-9]+)*",Qa=new RegExp(`^/(${Xa})(?=\\s|$)`,"u");function Ne(e,n){let t=Qa.exec(e);if(t===null)return;let r=t[1]??"";if(n(r))return{name:r,start:0,end:1+r.length}}function wr(e,n,t){return e===void 0||!Number.isInteger(t)||t<e.end||t>n.length||t!==n.length?!1:/^[ \t]*$/u.test(n.slice(e.end,t))}var Kn=/\s/u;function Za(e){let n=[],t=0;for(;t<e.length;){for(;t<e.length&&Kn.test(e.charAt(t));)t+=1;let r=t;for(;t<e.length&&!Kn.test(e.charAt(t));)t+=1;t>r&&n.push({text:e.slice(r,t),start:r})}return n}function vr(e,n,t){if(e==="")return;let r=Ne(e,n);if(r===void 0||t.length===0)return;let i=Za(e).slice(1);if(i.length===0)return;let a=Kn.test(e.charAt(e.length-1)),s=a?i[i.length-1]:i[i.length-2],l=a?void 0:i[i.length-1];if(s===void 0)return;let p=t.find(g=>g.slot===s.text);if(p===void 0)return;if(l===void 0)return{name:r.name,slot:p.slot,query:"",start:e.length};let d=l.text;if(!d.startsWith("--"))return{name:r.name,slot:p.slot,query:d,start:l.start}}function es(e,n){let t=e.slug.toLowerCase();if(t.startsWith(n))return 0;if(t.includes(n))return 1;if(e.summary.toLowerCase().includes(n))return 2}function Ke(e,n){let t=n.trim().toLowerCase();if(t==="")return e;let r=[];for(let o of e){let i=es(o,t);i!==void 0&&r.push({entry:o,tier:i})}return r.sort((o,i)=>o.tier-i.tier),r.map(o=>o.entry)}function Sr(e,n){let t=n.trim().toLowerCase();if(t==="")return[];let r=e.toLowerCase(),o=[],i=0;for(;i<=r.length-t.length;){let a=r.indexOf(t,i);if(a===-1)break;o.push({start:a,end:a+t.length}),i=a+t.length}return o}function xr(e,n,t,r){return e!=="Enter"&&e!=="Tab"&&e!=="ArrowUp"&&e!=="ArrowDown"||r||Ke(n,t).length===0?"pass":e==="Enter"||e==="Tab"?"insert":"move"}function Vn(e){return`${e.trimEnd()} `}var ns=/\s/u,ts=/[A-Za-z0-9_-]/u;function kr(e,n){let t=Ne(e,n);if(t===void 0)return;let r=e.length-1;for(;r>=0&&ts.test(e.charAt(r));)r-=1;let o=r+1,i=e.slice(o);if(!(i.length<2||!i.startsWith("--"))&&!(o>0&&!ns.test(e.charAt(o-1))))return{name:t.name,query:i,start:o}}function Ve(e,n){let t=n.slice(2).toLowerCase();return e.filter(r=>r.flag.startsWith("--")?r.flag.slice(2).toLowerCase().startsWith(t):!1)}function un(e,n){let t=0;for(let r of n){let o=r.offset+r.length;if(e>=r.offset&&e<o)return;o<=e&&(t+=r.length-1)}return e-t}function Ye(e,n,t,r){let o=un(t.start,n);if(o===void 0)return;let i=un(e.length,n);if(i!==void 0)return{start:o,end:i,draftRev:r}}function Yn(e){return`${e} `}function Er(e,n,t,r,o=!0,i=!1){return r||i||!(e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||e==="Enter"||e==="Tab")?"pass":e==="ArrowLeft"?"delete":!o||Ve(n,t).length===0?"pass":e==="ArrowRight"||e==="Enter"||e==="Tab"?"insert":"move"}function Cr(e,n,t){if(e==="")return;let r=un(e.length-1,n);if(r===void 0)return;let o=un(e.length,n);if(!(o===void 0||r>=o))return{start:r,end:o,draftRev:t}}function rs(e){let n=e.occurrences;if(!Array.isArray(n))return[];let t=[];for(let r of n){if(typeof r!="object"||r===null)continue;let o=r;typeof o.offset!="number"||typeof o.length!="number"||t.push({offset:o.offset,length:o.length})}return t}var os=/^\/([a-z0-9]+(?:-[a-z0-9]+)*)[ \t]*$/u,is=400,Rr=200,Tr=6,as=240,Lr={draft:"",draftRev:-1,phase:"plain"};function ss(e,n){return`${e!==""&&!/\s$/u.test(e)?" ":""}${n} `}function Mr(e){return e===void 0?void 0:os.exec(e)?.[1]}function ls(e){return e===void 0?[]:e.split(`
`).map(n=>n.trim()).filter(n=>n!=="")}var Qn=240,Zn=640;function Fr(e){return!Number.isFinite(e)||e<=0?Zn:Math.max(Qn,Math.min(Zn,e-24))}function ds(e,n){let t=Fr(n),r=Number.isFinite(e)&&e>0?e:0,o=r===0?Qn:r<=80?320:r<200?480:Zn;return Math.min(Math.max(o,Qn),t)}function Hr(e,n,t,r){if(!Number.isFinite(t)||t<=0)return e;let o=t-n-r;return Math.max(r,Math.min(e,Math.max(r,o)))}function us(e,n,t){if(t<=0||typeof e.createRange!="function")return;let r=e.createRange(),o=t,i=!1,a=l=>{for(let p of Array.from(l.childNodes)){if(p.nodeType===3){let d=p.textContent??"",g=Math.min(o,d.length);if(g<=0)continue;if(i||(r.setStart(p,0),i=!0),r.setEnd(p,g),o-=g,o<=0)return!0;continue}if(a(p))return!0}return!1};if(!a(n)||o>0)return;let s=r.getBoundingClientRect();if(!(s.width===0&&s.height===0))return{left:s.left,right:s.right,top:s.top,bottom:s.bottom}}function Ar(e,n){let t=e.querySelectorAll("[data-composer-text-ref]");for(let r of t){if(Mr(r.textContent??"")!==n)continue;let o=us(e,r,n.length+1);if(o!==void 0)return o;let i=r.getBoundingClientRect();return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}}function Jn(e,n){let t=e.defaultView;t?.addEventListener("resize",n);let r=typeof t?.ResizeObserver=="function"?new t.ResizeObserver(n):void 0;for(let o of e.querySelectorAll("[data-composer-seat]"))o.closest('[hidden], [aria-hidden="true"]')===null&&r?.observe(o);return()=>{r?.disconnect(),t?.removeEventListener("resize",n)}}function fn(e){return e.defaultView?.innerWidth??0}function Br(e,n,t,r){let o=e.top-r,i=Number.isFinite(t)&&t>0?t:0;return i===0||i<=o?{left:e.left,top:0,anchor:"above"}:{left:e.left,top:e.bottom+r,anchor:"below"}}function cn(e){return e.defaultView?.innerHeight??0}var Wr="[data-composer-input]";function cs(e){if(e!=null)return e.nodeType===1?e:e.parentElement??void 0}function Ir(e){let n=cs(e);return n!==void 0&&n.closest(Wr)!==null}function Je(e,n){if(!(e===void 0||!(e.height>0)))return{left:n,right:n,top:e.top,bottom:e.top+e.height}}function Pr(e,n,t,r,o){if(t<0||r>n.length||t>=r)return;let i=e.createRange();i.setStart(n,t),i.setEnd(n,r);let a=i.getBoundingClientRect();return Je(a,o==="start"?a.left:a.right)}function fs(e,n){let t=n.getBoundingClientRect(),r=Je(t,t.left);if(r!==void 0)return r;if(!n.collapsed)return;let o=n.startContainer;if(o.nodeType!==3)return;let i=o,a=n.startOffset;return Pr(e,i,a-1,a,"end")??Pr(e,i,a,a+1,"start")}function ps(e){let n=e.querySelector(Wr);if(n==null)return;let t=n.lastElementChild??n,r=typeof t.getClientRects=="function"?t.getClientRects():void 0,i=(r!==void 0&&r.length>0?r[r.length-1]:void 0)??t.getBoundingClientRect(),a=Je(i,i.left);if(a!==void 0)return a;let s=n.getBoundingClientRect();return Je(s,s.left)}function gs(e){let n=e.querySelectorAll("[data-composer-text-ref]"),t=n[n.length-1];if(t===void 0)return;let r=t.getBoundingClientRect();return Je(r,r.left)}function Or(e){let n=typeof e.getSelection=="function"?e.getSelection():null;if(n!==null&&n.rangeCount>0){let t=n.getRangeAt(0);if(Ir(t.startContainer)&&Ir(t.endContainer)){let r=fs(e,t);if(r!==void 0)return r}}return ps(e)??gs(e)}function Nr(e,n,t){if(n<=0)return;if(e===void 0)return 0;let r=Math.min(e,n-1);return t==="up"?Math.max(0,r-1):Math.min(n-1,r+1)}function _e(e,n){if(!(n<=0))return e===void 0||e<0?0:Math.min(e,n-1)}function _r(e,n,t,r){let o=Sr(t,r);if(o.length===0){n.append(e.createTextNode(t));return}let i=0;for(let a of o){a.start>i&&n.append(e.createTextNode(t.slice(i,a.start)));let s=e.createElement("mark");s.className="dsh-better-skill-catalog-mark",s.textContent=t.slice(a.start,a.end),n.append(s),i=a.end}i<t.length&&n.append(e.createTextNode(t.slice(i)))}function ms(e,n){let t=e.createElement("div");t.className="dsh-better-skill-catalog";let r=e.createElement("div");return r.className="dsh-better-skill-catalog-title",r.textContent=`/${n.name} ${n.slot}`,t.append(r),n.getActions()?.insertText!==void 0&&n.entries.forEach((o,i)=>{t.append(hs(e,n,o,i===n.selected))}),t.style.width=`${et(e)}px`,t}function hs(e,n,t,r){let o=e.createElement("button");o.type="button",o.className=r?"dsh-better-skill-catalog-row dsh-better-skill-catalog-selected":"dsh-better-skill-catalog-row",o.addEventListener("pointerdown",s=>s.preventDefault());let i=e.createElement("span");i.className="dsh-better-skill-catalog-slug",_r(e,i,t.slug,n.match.query),o.append(i);let a=e.createElement("span");return a.className="dsh-better-skill-catalog-summary",_r(e,a,t.summary,n.match.query),o.append(a),o.addEventListener("click",()=>{let s=n.getActions(),l=s?.captureInsertion?.();if(s?.insertText===void 0||l===void 0)return;let p=Ye(n.getDraft(),n.getOccurrences(),n.match,l.draftRev);p!==void 0&&s.insertText(Vn(t.slug),p)}),o}function ys(e,n){let t=e.createElement("div");t.className="dsh-better-skill-params";let r=e.createElement("div");return r.className="dsh-better-skill-params-title",r.textContent=`/${n.name}`,t.append(r),n.getActions()?.insertText!==void 0&&n.params.forEach((o,i)=>{t.append(bs(e,n,o.flag,o.detail,i===n.selected))}),t.style.width=`${et(e)}px`,t}function et(e){return Math.min(320,Fr(fn(e)))}function Dr(e,n,t){if(t===void 0)return;let r=4,o=fn(e),i=et(e);n.style.width=`${i}px`;let a=Br(t,cn(e),n.offsetHeight,r);n.style.left=`${Hr(a.left,i,o,12)}px`,a.anchor==="above"?(n.style.bottom=`${cn(e)-t.top+r}px`,n.style.top=""):(n.style.top=`${a.top}px`,n.style.bottom="")}function bs(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className=o?"dsh-better-skill-panel-param dsh-better-skill-panel-param-selected":"dsh-better-skill-panel-param",i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=t,i.append(a),r!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=r,i.append(s)}return i.addEventListener("click",()=>{let s=n.getActions(),l=s?.captureInsertion?.();if(s?.insertText===void 0||l===void 0)return;let p=Ye(n.getDraft(),n.getOccurrences(),n.match,l.draftRev);p!==void 0&&s.insertText(Yn(t),p)}),i}function Ur(e){return function(t){let r=e.document??globalThis.document,o=t.sessionId,i=o===void 0?void 0:e.inputStoreFor(o),a=t.useInput,s=a===void 0?void 0:a(v=>v.draft),l=a===void 0?void 0:a(v=>v.phase),p=a===void 0?void 0:a(v=>v.occurrences),d=(0,T.useSyncExternalStore)(v=>i===void 0?()=>{}:i.subscribe(v),()=>i===void 0?Lr:i.getSnapshot(),()=>i===void 0?Lr:i.getSnapshot()),g=s??d.draft,m=l??d.phase,[y,u]=(0,T.useState)(()=>new Set),[f,c]=(0,T.useState)(void 0),[h,w]=(0,T.useState)(void 0),[S,R]=(0,T.useState)(void 0),[L,M]=(0,T.useState)(void 0),[E,C]=(0,T.useState)(void 0),[b,A]=(0,T.useState)(void 0),[_,F]=(0,T.useState)(void 0),[V,Y]=(0,T.useState)(void 0),[$,Q]=(0,T.useState)(void 0),[ee,ce]=(0,T.useState)(void 0);(0,T.useEffect)(()=>{if(o===void 0)return;let v=!0;return e.skillNamesFor(o).then(k=>{v&&u(k)},()=>{v&&u(new Set)}),()=>{v=!1}},[o]);let x=Ne(g,v=>y.has(v)),I=wr(x,g,g.length)&&!ve(m)?x?.name:void 0,P=kr(g,v=>y.has(v)),U=P!==void 0&&!ve(m)&&E!==g,an=P!==void 0&&!ve(m),z=vr(g,v=>y.has(v),f?.assists??[]),ae=f?.catalogs?.workflows??[],D=z!==void 0&&ae.length>0&&!ve(m)&&V!==g&&!U,Le=x?.name??h;(0,T.useEffect)(()=>{if(o===void 0||Le===void 0){c(void 0);return}let v=!0;return e.loadProfile(o,Le).then(k=>{v&&c(k)},()=>{v&&c(void 0)}),()=>{v=!1}},[o,Le]),(0,T.useEffect)(()=>{if(r===void 0||I===void 0){R(void 0);return}let v=()=>R(Ar(r,I));return v(),Jn(r,v)},[r,I,g,o]);let re=(0,T.useRef)(null),oe=(0,T.useRef)(null),sn=()=>{re.current!==null&&clearTimeout(re.current),re.current=null},ze=()=>{oe.current!==null&&clearTimeout(oe.current),oe.current=null};(0,T.useEffect)(()=>{if(r===void 0||o===void 0)return;let v=K=>{let W=K.target;if(!(W instanceof r.defaultView.Element))return;let se=W.closest("[data-composer-text-ref]");if(se===null)return;let J=Mr(se.textContent??"");J!==void 0&&(ze(),sn(),re.current=setTimeout(()=>{re.current=null,w(J),R(Ar(r,J)),M(e.loadUsage(o,J))},is))},k=K=>{let W=K.target;W instanceof r.defaultView.Element&&W.closest("[data-composer-text-ref]")!==null&&(sn(),ze(),oe.current=setTimeout(()=>{oe.current=null,w(void 0)},Rr))};return r.addEventListener("pointerover",v,!0),r.addEventListener("pointerout",k,!0),()=>{sn(),ze(),r.removeEventListener("pointerover",v,!0),r.removeEventListener("pointerout",k,!0)}},[r,o]),(0,T.useEffect)(()=>{if(r===void 0||h===void 0)return;let v=k=>{k.key==="Escape"&&w(void 0)};return r.addEventListener("keydown",v),()=>r.removeEventListener("keydown",v)},[r,h]);let ne=(0,T.useRef)(g);ne.current=g;let Ae=(0,T.useRef)(void 0);Ae.current=t.inputActions??(o===void 0?void 0:e.actionsFor(o));let Ie=(0,T.useRef)([]);Ie.current=rs({draft:g,draftRev:d.draftRev,phase:m,occurrences:p??d.occurrences});let Wn=(0,T.useRef)(void 0),Un=(0,T.useRef)(void 0);return(0,T.useEffect)(()=>{if(r===void 0||I===void 0||S===void 0)return;let v=ls(f?.argumentHint);if(v.length===0)return;let k=ws(r,S,v);return r.body.append(k),()=>k.remove()},[r,I,S,f]),(0,T.useEffect)(()=>{if(r===void 0||h===void 0||U)return;let v=vs(r,e,{name:h,profile:f,usage:L,box:S,sessionId:o,getActions:()=>Ae.current,getDraft:()=>ne.current,onEnter:ze,onLeave:()=>{sn(),ze(),oe.current=setTimeout(()=>{oe.current=null,w(void 0)},Rr)}});return r.body.append(v),()=>v.remove()},[r,h,f,L,S,o,U]),(0,T.useEffect)(()=>{if(r===void 0||!U){A(void 0);return}let v=()=>A(Or(r));return v(),Jn(r,v)},[r,U,g,o]),(0,T.useEffect)(()=>{if(r===void 0||!U||P===void 0)return;let v=Ve(f?.params??[],P.query);if(v.length===0||b===void 0)return;let k=ys(r,{name:P.name,match:P,params:v,selected:_e(_,v.length)??0,getActions:()=>Ae.current,getDraft:()=>ne.current,getOccurrences:()=>Ie.current});return Wn.current=k,r.body.append(k),Dr(r,k,b),()=>{Wn.current=void 0,k.remove()}},[r,U,P,f,b,_]),(0,T.useEffect)(()=>{F(void 0)},[P?.query]),(0,T.useEffect)(()=>{if(r===void 0||!U)return;let v=k=>{k.key==="Escape"&&C(ne.current)};return r.addEventListener("keydown",v),()=>r.removeEventListener("keydown",v)},[r,U]),(0,T.useEffect)(()=>{if(r===void 0||!an||P===void 0)return;let v=k=>{let K=k.shiftKey||k.metaKey||k.ctrlKey||k.altKey,W=Er(k.key,f?.params??[],P.query,k.isComposing,U,K);if(W==="pass")return;if(W==="move"){k.preventDefault(),k.stopPropagation();let fe=Ve(f?.params??[],P.query).length,pe=k.key==="ArrowUp"?"up":"down";F(be=>Nr(_e(be,fe),fe,pe));return}let se=Ae.current,J=se?.captureInsertion?.();if(se?.insertText===void 0||J===void 0)return;if(k.preventDefault(),k.stopPropagation(),W==="insert"){let fe=Ve(f?.params??[],P.query),pe=_e(_,fe.length),be=pe===void 0?void 0:fe[pe];if(be===void 0)return;let je=Ye(ne.current,Ie.current,P,J.draftRev);if(je===void 0)return;se.insertText(Yn(be.flag),je);return}let qe=Cr(ne.current,Ie.current,J.draftRev);qe!==void 0&&se.insertText("",qe)};return r.addEventListener("keydown",v,!0),()=>r.removeEventListener("keydown",v,!0)},[r,an,U,P,f,_]),(0,T.useEffect)(()=>{if(r===void 0||!U)return;let v=k=>{let K=Wn.current,W=k.target;K!==void 0&&W instanceof Node&&K.contains(W)||C(ne.current)};return r.addEventListener("pointerdown",v,!0),()=>r.removeEventListener("pointerdown",v,!0)},[r,U]),(0,T.useEffect)(()=>{if(r===void 0||!D){Q(void 0);return}let v=()=>Q(Or(r));return v(),Jn(r,v)},[r,D,g,o]),(0,T.useEffect)(()=>{ce(void 0)},[z?.query]),(0,T.useEffect)(()=>{if(r===void 0||!D||z===void 0)return;let v=Ke(ae,z.query);if(v.length===0)return;let k=ms(r,{name:z.name,slot:z.slot,match:z,entries:v,selected:_e(ee,v.length)??0,getActions:()=>Ae.current,getDraft:()=>ne.current,getOccurrences:()=>Ie.current});return Un.current=k,r.body.append(k),Dr(r,k,$),()=>{Un.current=void 0,k.remove()}},[r,D,z,ae,ee,$]),(0,T.useEffect)(()=>{if(r===void 0||!D)return;let v=k=>{if(k.key==="Escape"){Y(ne.current);return}if(k.key!=="ArrowUp"&&k.key!=="ArrowDown"&&k.key!=="Enter"&&k.key!=="Tab"||k.key==="Tab"&&k.shiftKey)return;let K=xr(k.key,ae,z?.query??"",k.isComposing);if(K==="pass")return;if(k.preventDefault(),k.stopPropagation(),K==="insert"){let J=Ke(ae,z?.query??""),qe=_e(ee,J.length),fe=qe===void 0?void 0:J[qe];if(fe===void 0||z===void 0)return;let pe=Ae.current,be=pe?.captureInsertion?.();if(pe?.insertText===void 0||be===void 0)return;let je=Ye(ne.current,Ie.current,z,be.draftRev);if(je===void 0)return;pe.insertText(Vn(fe.slug),je);return}let W=Ke(ae,z?.query??"").length,se=k.key==="ArrowUp"?"up":"down";ce(J=>Nr(_e(J,W),W,se))};return r.addEventListener("keydown",v,!0),()=>r.removeEventListener("keydown",v,!0)},[r,D,z,ae,ee]),(0,T.useEffect)(()=>{if(r===void 0||!D)return;let v=k=>{let K=Un.current,W=k.target;K!==void 0&&W instanceof Node&&K.contains(W)||Y(ne.current)};return r.addEventListener("pointerdown",v,!0),()=>r.removeEventListener("pointerdown",v,!0)},[r,D]),null}}function ws(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-hint",r.textContent=t.join(`
`);let o=n.right+Tr>fn(e)-as;return r.style.left=`${o?n.left:n.right+Tr}px`,r.style.top=`${o?n.bottom+2:n.top}px`,r}function vs(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-panel",r.addEventListener("pointerenter",t.onEnter),r.addEventListener("pointerleave",t.onLeave);let o=e.createElement("div");o.className="dsh-better-skill-panel-title",o.textContent=`/${t.name}`,r.append(o);let i=t.profile?.description;if(i!==void 0&&i!==""){let d=e.createElement("div");d.className="dsh-better-skill-panel-desc",d.textContent=i,d.title=i,r.append(d)}let a=t.profile?.metadata??{},s=Object.keys(a);if(s.length>0){let d=e.createElement("div");d.className="dsh-better-skill-panel-section",d.append(Xn(e,n.translate("skill.metadata")));for(let g of s){let m=e.createElement("div");m.textContent=`${g}: ${a[g]??""}`,d.append(m)}r.append(d)}let l=t.profile?.path;if(l!==void 0&&l!==""){r.append(Xn(e,n.translate("skill.path")));let d=e.createElement("div");d.className="dsh-better-skill-panel-path",d.textContent=l,r.append(d)}if(t.usage!==void 0){let d=e.createElement("div");d.className="dsh-better-skill-panel-counts",d.textContent=`${n.translate("skill.usage.session")} ${t.usage.session}`,t.usage.workspace!==void 0&&(d.textContent+=` \xB7 ${n.translate("skill.usage.workspace")} ${t.usage.workspace}`),r.append(d)}let p=t.profile?.params??[];if(p.length>0&&t.getActions()?.insertText!==void 0){r.append(Xn(e,n.translate("skill.params")));for(let d of p)r.append(Ss(e,n,t,d.flag,d.detail))}{let g=fn(e),m=ds(i?.length??0,g);if(r.style.width=`${m}px`,t.box!==void 0){let y=Br(t.box,cn(e),r.offsetHeight,4);r.style.left=`${Hr(y.left,m,g,12)}px`,y.anchor==="above"?(r.style.bottom=`${cn(e)-t.box.top+4}px`,r.style.top=""):(r.style.top=`${y.top}px`,r.style.bottom="")}}return r}function Xn(e,n){let t=e.createElement("div");return t.className="dsh-better-skill-panel-label",t.textContent=n,t}function Ss(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className="dsh-better-skill-panel-param",i.title=n.translate("skill.hint.insert"),i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=r,i.append(a),o!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=o,i.append(s)}return i.addEventListener("click",()=>{let s=t.getActions();if(s?.insertText===void 0||s.captureInsertion===void 0)return;let l=s.captureInsertion();s.insertText(ss(t.getDraft(),r),l)}),i}var Gr="dsh-better/skill-enhancer.css",xs=`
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
`;function $r(e){if(e===void 0)return()=>{};let n=`style[data-plugin-css=${JSON.stringify(Gr)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Gr,t.textContent=xs,e.head.append(t),()=>t.remove()}function zr(e,n,t){if(n===void 0||n===""||e.length===0)return;let r=0;for(let o of e){if(o.cwd!==n)continue;let i=o.usage?.[t];typeof i=="number"&&Number.isFinite(i)&&(r+=i)}return r}var N=require("react");var ks="@deepseek-ai/dsh-client-ui-commands/PopupSelectView.module.css";function qr(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${ks}"]`)?.textContent??"",r=i=>new RegExp(`\\.(\\w+_${i})\\{`,"u").exec(t)?.[1],o={badges:"dshBetter_badges",badgeChip:"dshBetter_badgeChip",badgeChipOn:"dshBetter_badgeChipOn",card:r("card"),viewport:r("viewport"),row:r("row"),rowActive:r("rowActive"),label:r("label"),labelText:r("labelText"),badge:r("badge"),detail:r("detail"),check:r("check"),status:r("status"),search:r("search"),error:r("error"),errorText:r("errorText"),retry:r("retry")};for(let[i,a]of Object.entries(o))if(!(i==="badges"||i==="badgeChip"||i==="badgeChipOn")&&a===void 0)return;return o}function nt(e,n){for(let t of e)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return r.reasoning}}function jr(e,n){let t=nt(e,n)?.efforts;return t===void 0?[]:[...t]}function Kr(e,n){if(e.length===0)return;let t=r=>r!==void 0&&e.some(o=>o.id===r);return t(n.remembered)?n.remembered:n.isCurrent&&t(n.currentEffort)?n.currentEffort:t(n.defaultEffort)?n.defaultEffort:e[0]?.id}function Es(e){return e.length>1}function Vr(e){return Es(e)?e:[]}var te=require("react/jsx-runtime");function pn(e){let n=e.group?.name;if(n===void 0)return;let t=`${n}/`,r=e.id.startsWith(t)?e.id.slice(t.length):e.id;return{provider:n,model:r}}function Cs(e,n){let t=pn(e);return Vr(t===void 0?[]:jr(n??[],t))}function Yr({option:e,active:n,catalog:t,pointed:r,classes:o,primitives:i,onChoose:a,onPickEffort:s,onHover:l,t:p}){let d=Cs(e,t),g=i.IconCheckOutlineRegular;return(0,te.jsxs)("div",{role:"option","aria-selected":n,"aria-label":e.badge===void 0?void 0:`${e.label} ${e.badge}`,className:n?`${o.row} ${o.rowActive}`:o.row,onClick:a,onMouseEnter:l,children:[(0,te.jsxs)("span",{className:o.label,children:[(0,te.jsx)("span",{className:o.labelText,children:e.label}),e.badge!==void 0&&(0,te.jsx)("sup",{className:o.badge,children:e.badge})]}),e.detail!==void 0&&(0,te.jsx)("span",{className:o.detail,children:e.detail}),d.length>0&&(0,te.jsx)("span",{className:o.badges,role:"group","aria-label":p?.("listbox.aria")??"",children:d.map(m=>(0,te.jsx)("button",{type:"button",className:m.id===r?`${o.badgeChip} ${o.badgeChipOn}`:o.badgeChip,title:m.description??m.name,onClick:y=>{y.stopPropagation(),s(m.id)},children:m.name},m.id))}),e.active===!0&&d.length===0&&(0,te.jsx)("span",{className:o.check,children:g===void 0?null:(0,te.jsx)(g,{})})]})}function gn(e){let n=new Map;for(let t of e){let r=t.group?.name,o=n.get(r);o!==void 0?o.rows.push(t):n.set(r,{group:t.group,rows:[t]})}return[...n.values()]}function mn(e){let n=gn(e);return n.some(t=>t.group!==void 0)?n.flatMap(t=>t.rows):[...e]}function Jr(e,n,t){return t===void 0?e.filter(r=>r.label.toLowerCase().includes(n)):gn(e).flatMap(r=>t(r.rows.map(o=>({name:o.label,option:o})),n).map(o=>o.option))}var tt=new WeakSet;async function Xr(e,n){let t=e.binding,r=e.state.getSnapshot();if(t===null||r.submitting||tt.has(e))return;tt.add(e);let o=!1;e.state.set?.({...r,submitting:!0,confirming:null,acknowledged:!1,error:null});try{let i=n();if(i===void 0)return;await i,t!==null&&e.binding===t&&e.deps?.consume?.(t.segment)}catch(i){console.error("[dsh-better] /model direct selection failed:",i),o=!0,e.binding===t&&e.state.set?.({...e.state.getSnapshot(),submitting:!1,error:Rs(i)})}finally{tt.delete(e),!o&&e.binding===t&&e.dismiss({focusComposer:!0})}}function Rs(e){return e instanceof Error?e.message:String(e)}var Ts="@deepseek-ai/dsh-client-ui-primitives";function hn(e){if(e===null)return{};let n;try{n=e(Ts)}catch{return{}}if(n===null||typeof n!="object")return{};let t=n,r=c=>typeof c=="function"||typeof c=="object"&&c!==null,o=c=>{let h=t[c];return r(h)?h:void 0},i=c=>{let h=t[c];return typeof h=="function"?h:void 0},a={},s=o("MenuSurface");s!==void 0&&(a.MenuSurface=s);let l=o("MenuGroup");l!==void 0&&(a.MenuGroup=l);let p=o("IconCheckOutlineRegular");p!==void 0&&(a.IconCheckOutlineRegular=p);let d=o("IconDataOutlineRegular");d!==void 0&&(a.IconDataOutlineRegular=d);let g=o("IconChevronDownOutlineRegular");g!==void 0&&(a.IconChevronDownOutlineRegular=g);let m=o("Tag");m!==void 0&&(a.Tag=m);let y=i("useAnchoredMaxHeight");y!==void 0&&(a.useAnchoredMaxHeight=y);let u=i("observeStickyMenuGroups");u!==void 0&&(a.observeStickyMenuGroups=u);let f=i("rankByName");return f!==void 0&&(a.rankByName=f),a}function Ls(e){if(e===void 0)return[];let n=[e.name,e.label].map(t=>t.trim().toLowerCase()).filter(t=>t!=="");return[...new Set(n)]}function As(e,n){return Ls(e.group).some(t=>t.includes(n))}function Is(e,n,t,r){return t==="fuzzy-label"?Jr(e,n,r):mn(e).filter(o=>o.label.toLowerCase().includes(n)||o.detail?.toLowerCase().includes(n)===!0)}function Qr(e,n,t,r){let o=n.trim().toLowerCase();if(o==="")return mn(e);let i=Is(e,o,t,r),a=new Set(i),s=mn(e).filter(l=>!a.has(l)&&As(l,o));return[...i,...s]}var G=require("react/jsx-runtime"),to="model",Zr=320;function Ps(e){return e.command!==to||!e.open||e.status!=="ready"||e.confirming!==null||e.options.length===0?!1:e.submitting||e.error===null}function Os(e){return e===void 0?!1:/Android|iPhone|iPad|iPod/i.test(e.userAgent)||e.platform==="MacIntel"&&e.maxTouchPoints>1}var Ns={subscribe:()=>()=>{},getSnapshot:()=>({open:!1,command:null,status:"pending",options:[],search:"",searchLabels:null,searchMode:"substring",active:0,submitting:!1,confirming:null,acknowledged:!1,error:null})};function ro(e){let n=hn(e.load);function t(r){let o=r.popup,i=o?.state??Ns,a=(0,N.useCallback)(d=>i.subscribe(d),[i]),s=(0,N.useCallback)(()=>i.getSnapshot(),[i]),l=(0,N.useSyncExternalStore)(a,s),p=e.native();return o===void 0||p===void 0?null:!Ps(l)||o.settle===void 0?(0,G.jsx)(p,{...r}):(0,G.jsx)(_s,{popup:o,state:l,t:r.t,primitives:n,doc:e.document,catalog:r.catalog,current:r.current,selectModel:r.selectModel})}return t}function _s({popup:e,state:n,t,primitives:r,doc:o,catalog:i,current:a,selectModel:s}){let l=(0,N.useRef)(null),p=(0,N.useRef)(null),d=(0,N.useRef)(null),g=(0,N.useMemo)(()=>qr(o),[o]),m=n.searchMode,y=(0,N.useMemo)(()=>Qr(n.options,n.search,m,r.rankByName),[n.options,n.search,m,r.rankByName]),u=(0,N.useMemo)(()=>gn(y),[y]),[f,c]=(0,N.useState)({}),[h,w]=(0,N.useState)(()=>eo(y));(0,N.useEffect)(()=>{w(eo(y))},[n.search,n.options]);let S=no(y,h),R=Ds(r,l,n);(0,N.useEffect)(()=>{let x=d.current;if(!(x===null||r.observeStickyMenuGroups===void 0))return r.observeStickyMenuGroups(x)},[r.observeStickyMenuGroups,n.open,n.status,u]),(0,N.useEffect)(()=>{l.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({block:"nearest"})},[S,y]),(0,N.useEffect)(()=>{if(!n.open)return;let x=I=>{let P=l.current;P!==null&&I.target instanceof Node&&P.contains(I.target)||e.dismiss()};return o?.addEventListener("pointerdown",x,!0),()=>{o?.removeEventListener("pointerdown",x,!0)}},[o,e,n.open]),(0,N.useEffect)(()=>{n.open&&(Os(o?.defaultView?.navigator)||p.current?.focus())},[o,n.open]);let L=(0,N.useCallback)((x,I)=>{if(I===void 0||s===void 0){e.settle?.(e.binding,x);return}let P=pn(x);if(P===void 0){e.settle?.(e.binding,x);return}Xr(e,()=>s({...P,reasoningEffort:I}))},[e,s]),M=(0,N.useCallback)(x=>{let I=pn(x);if(I===void 0)return;let P=nt(i??[],I);return Kr(P?.efforts??[],{remembered:f[x.id],isCurrent:a?.provider===I.provider&&a?.model===I.model,currentEffort:a?.reasoningEffort,defaultEffort:P?.defaultEffort})},[i,a,f]),E=(0,N.useCallback)(x=>{L(x,M(x))},[M,L]),C=(0,N.useCallback)((x,I)=>{c(P=>({...P,[x.id]:I})),L(x,I)},[L]),b=(0,N.useCallback)(()=>{let x=y[S];x!==void 0&&E(x)},[S,E,y]),A=(0,N.useCallback)(x=>{y.length!==0&&w(I=>(no(y,I)+x+y.length)%y.length)},[y]),_=x=>{switch(x.key){case"ArrowDown":x.preventDefault(),A(1);return;case"ArrowUp":x.preventDefault(),A(-1);return;case"Enter":x.preventDefault(),b();return;case"Tab":if(!x.shiftKey&&y.length===0)return;x.preventDefault(),x.shiftKey?e.dismiss({focusComposer:!0}):b();return;case"Escape":x.preventDefault(),e.dismiss({focusComposer:!0});return;default:}};if(g===void 0)return null;let F=n.searchLabels?.placeholder??t?.("search.placeholder")??"",V=n.searchLabels===null?t?.("status.empty")??"":n.options.length===0?n.searchLabels.empty:n.searchLabels.noResults,Y=(x,I)=>(0,G.jsx)(Yr,{option:x,active:I===S,catalog:i,pointed:I===S?M(x):void 0,classes:g,primitives:r,onChoose:()=>{E(x)},onPickEffort:P=>{C(x,P)},onHover:()=>{w(I)},t},x.id),$=0,Q=u.map(({group:x,rows:I})=>{let P=I.map(U=>Y(U,$++));return x===void 0?(0,G.jsx)(N.Fragment,{children:P},"ungrouped"):r.MenuGroup===void 0?(0,G.jsx)(N.Fragment,{children:P},`group:${x.name}`):(0,G.jsx)(r.MenuGroup,{label:x.label,children:P},`group:${x.name}`)}),ee=(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("input",{ref:p,className:g.search,type:"text",placeholder:F,"aria-label":t?.("search.aria")??"",value:n.search,readOnly:n.submitting,onChange:x=>{e.setSearch(x.currentTarget.value)}}),n.submitting&&(0,G.jsx)("div",{className:g.status,children:t?.("status.applying")??""}),!n.submitting&&y.length===0&&(0,G.jsx)("div",{className:g.status,children:V}),y.length>0&&(0,G.jsx)("div",{ref:d,role:"listbox","aria-label":t?.("listbox.aria")??"",className:g.viewport,children:Q})]}),ce={className:g.card,style:{maxHeight:R},"aria-label":t?.("overlay.aria")??to,onKeyDown:_};return r.MenuSurface===void 0?(0,G.jsx)("div",{ref:l,...ce,children:ee}):(0,G.jsx)(r.MenuSurface,{ref:l,...ce,children:ee})}function eo(e){let n=e.findIndex(t=>t.active===!0);return n===-1?0:n}function no(e,n){return e.length===0?0:Math.min(Math.max(n,0),e.length-1)}function Ds(e,n,t){let r=e.useAnchoredMaxHeight;return r===void 0?Zr:r(n,Zr,t)}var Z=require("react");var Ms=/\s/u;function Xe(e){return Ms.test(e)?`@"${e}"`:`@${e}`}var rt="application/x-dsh-composer+json",oo="data-dsh-composer-clipboard";function ot(e){return JSON.stringify({v:1,text:e.text,attachments:e.attachments.map(n=>({path:n.path,name:n.name,type:n.type,kind:n.kind}))})}function io(e){if(typeof e!="string"||e==="")return;let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(t.v!==1)return;let r=typeof t.text=="string"?t.text:"",o=Array.isArray(t.attachments)?t.attachments:[],i=[];for(let a of o){if(a===null||typeof a!="object")continue;let s=a,l=s.path;typeof l!="string"||l===""||i.push({path:l,name:typeof s.name=="string"&&s.name!==""?s.name:Hs(l),type:typeof s.type=="string"?s.type:"",kind:s.kind==="image"?"image":"file"})}if(!(r===""&&i.length===0))return{text:r,attachments:i}}function it(e){return`<div ${oo}="${encodeURIComponent(ot(e))}" hidden></div>`}function ao(e){return`<pre>${e.replace(/&/gu,"&amp;").replace(/</gu,"&lt;").replace(/>/gu,"&gt;")}</pre>`}function Fs(e){if(typeof e!="string"||e==="")return;let t=new RegExp(`${oo}="([^"]*)"`,"u").exec(e);if(t===null)return;let r="";try{r=decodeURIComponent(t[1]??"")}catch{return}return io(r)}function so(e){return io(e(rt))??Fs(e("text/html"))}function at(e,n){if(n.length===0)return e;let t=n.join(`
`);return e===""?t:`${e.replace(/\n+$/u,"")}

${t}`}function Hs(e){return e.split(/[\\/]/u).filter(t=>t!=="").at(-1)??e}function lo(e,n){let t=new Set(n),r=[],o=[];for(let i of e){if(t.has(i.path)){o.push(i.path);continue}t.add(i.path),r.push(i)}return{accepted:r,duplicates:o}}var De=require("react/jsx-runtime"),Bs="data-dsh-better-attach-item",Ws="data-dsh-better-attach-selected",Us=4500,Gs=new Set(["a","c","x","insert"]),$s=new Set(["meta","control","shift","alt","altgraph","capslock","os"]);function uo(e){function n(t){let r=e.native();return r===void 0?null:(0,De.jsx)(zs,{native:r,props:t,deps:e})}return n}function zs({native:e,props:n,deps:t}){let r=(0,Z.useRef)(null),[o,i]=(0,Z.useState)(!1),[a,s]=(0,Z.useState)(null),l=(n.attachments??[]).length>0,p=(0,Z.useRef)(n);p.current=n;let d=(0,Z.useRef)(o);d.current=o;let g=(y,u)=>n.t?.(y,u)??t.translate()?.(y,u)??"",m=(0,Z.useRef)(g);return m.current=g,(0,Z.useEffect)(()=>{let y=r.current;if(y===null)return;let u=y.querySelector('[role="group"]');if(u!==null)for(let f of Array.from(u.children)){if(!(f instanceof HTMLElement))continue;f.toggleAttribute(Bs,!0);let c=Js(f);c!==null&&c.toggleAttribute(Ws,o)}},[o,n.attachments]),(0,Z.useEffect)(()=>{if(a===null)return;let y=globalThis.setTimeout(()=>{s(null)},Us);return()=>{globalThis.clearTimeout(y)}},[a]),(0,Z.useEffect)(()=>{let y=r.current;if(y===null)return;let u=y.closest("[data-composer-card]");if(!(u instanceof HTMLElement))return;let f=u.ownerDocument,c=b=>(b instanceof Element?b:b instanceof Node?b.parentElement:null)?.closest("[contenteditable]")??null,h=()=>{d.current&&i(!1)},w=()=>{let b=u.ownerDocument.getSelection();return b!==null&&!b.isCollapsed&&b.toString()!==""},S=b=>b instanceof Node&&u.contains(b),R=b=>{let A=b.key.toLowerCase();if($s.has(A))return;let _=b.metaKey||b.ctrlKey;if(_&&!b.altKey&&A==="a"){S(b.target)&&c(b.target)?.getAttribute("contenteditable")==="true"&&i(!0);return}if(_&&!b.altKey&&A==="c"&&d.current&&S(b.target)&&!w()){b.preventDefault(),js(p.current,t,s,m.current);return}_&&!b.altKey&&Gs.has(A)||h()},L=()=>{h()},M=b=>{let _=p.current.attachments??[],F=b.clipboardData;if(!d.current||_.length===0||F===null)return;let V=[],Y=[];for(let $ of _){let Q=t.pathOf($.file);if(Q===""){Y.push($.file.name);continue}V.push({path:Q,name:$.file.name,type:$.file.type,kind:$.kind})}if(V.length>0){let $=F.getData("text/plain"),Q={text:$,attachments:V};F.setData(rt,ot(Q)),F.setData("text/html",`${F.getData("text/html")}${it(Q)}`),F.setData("text/plain",at($,V.map(ee=>ee.path)))}Y.length>0&&s(m.current("attach.copySkipped",{count:String(Y.length)}))},E=b=>{let A=b.clipboardData;if(A===null||c(b.target)===null||Array.from(A.types).includes("Files"))return;let _=()=>p.current,F=so(Y=>A.getData(Y));if(F===void 0)return;let V=qs(p.current.phase?.(),m.current);if(V!==void 0){b.preventDefault(),b.stopPropagation(),s(V);return}b.preventDefault(),b.stopPropagation(),h(),Vs(F,_,t,s,m.current)};f.addEventListener("keydown",R,!0),u.addEventListener("paste",E,!0);let C=b=>{let A=b.relatedTarget;A instanceof Node&&u.contains(A)||h()};return u.addEventListener("focusout",C),f.addEventListener("copy",M),f.addEventListener("pointerdown",L,!0),()=>{f.removeEventListener("keydown",R,!0),f.removeEventListener("copy",M),u.removeEventListener("paste",E,!0),u.removeEventListener("focusout",C),f.removeEventListener("pointerdown",L,!0)}},[t]),(0,De.jsxs)("div",{ref:r,className:l?"dshBetter_railHost":"dshBetter_railHostEmpty",children:[(0,De.jsx)(e,{...n}),a!==null&&(0,De.jsx)("div",{className:"dshBetter_attachNotice",role:"status",children:a})]})}function qs(e,n){return ve(e)?n("attach.pasteBusy"):void 0}function js(e,n,t,r){let o=e.attachments??[],i=[],a=0;for(let s of o){let l=n.pathOf(s.file);if(l===""){a+=1;continue}i.push({path:l,name:s.file.name,type:s.file.type,kind:s.kind})}if(i.length>0){let s=at("",i.map(p=>p.path)),l=`${ao(s)}${it({text:"",attachments:i})}`;Ks(s,l).catch(()=>{t(r("attach.copyFailed"))})}a>0&&t(r("attach.copySkipped",{count:String(a)}))}async function Ks(e,n){let t=globalThis.navigator?.clipboard;if(t===void 0)throw new Error("clipboard unavailable");if(typeof globalThis.ClipboardItem=="function"&&typeof t.write=="function")try{await t.write([new globalThis.ClipboardItem({"text/plain":new Blob([e],{type:"text/plain"}),"text/html":new Blob([n],{type:"text/html"})})]);return}catch{}await t.writeText(e)}function Vs(e,n,t,r,o){let i=n();if(st(i,e.text),e.attachments.length===0)return;let a=t.reader(),s=i.sessionId;if(a===void 0||s===void 0){st(i,e.attachments.map(d=>d.path).join(`
`));return}let l=(i.attachments??[]).map(d=>t.pathOf(d.file)).filter(d=>d!==""),{accepted:p}=lo(e.attachments,l);p.length!==0&&(async()=>{let d=[],g=[],m=0;for(let u of p){let f=await Ys(a,s,u);f.kind==="file"?d.push(f.file):f.kind==="mention"?g.push(f.mention):m+=1}let y=n();g.length>0&&st(y,g.join(" ")),d.length>0&&y.onAddFiles?.(d),m>0&&r(o("attach.pasteMissing",{count:String(m)})),g.length>0&&r(o("attach.pasteReferenced",{count:String(g.length)}))})()}function st(e,n){if(n==="")return;let t=e.inputActions,r=t?.captureInsertion?.();t?.insertText===void 0||r===void 0||t.insertText(n,r)}async function Ys(e,n,t){let r=await e.readBytes?.(n,t.path,{});if(r!==void 0&&r.ok)return{kind:"file",file:new File([r.value.data],t.name,{type:t.type})};let o=await e.stat?.(n,t.path);return o!==void 0&&o.ok?{kind:"mention",mention:Xe(t.path)}:{kind:"missing"}}function Js(e){let n=e.querySelector("img")?.parentElement;if(n!=null)return n;let t=e.firstElementChild;return t instanceof HTMLElement?t:null}var Xs="better.focusComposer",Qs=Object.freeze(["focus input","focus composer","message input"]),Qe="command.focusComposer",Zs=Object.freeze(["page","editable","terminal"]),el=Object.freeze({"desktop:macos":{code:"Space",modifiers:["primary"]},"desktop:windows":{code:"Space",modifiers:["primary","shift"]},"web:macos":{code:"Space",modifiers:["primary","shift"]},"web:windows":{code:"Space",modifiers:["primary","shift"]}}),nl="[data-composer-input], [role='textbox'][aria-multiline='true']";function fo(e){return e===void 0||typeof e.querySelector!="function"?!1:e.querySelector(nl)!=null}function lt(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}var co=e=>typeof e=="string"&&e!==""?e:void 0;function Ze(e){let t=lt(e,"uiSession")?.adapter?.current?.getSnapshot?.();if(t!==void 0)return co(t.key);let r=lt(e,"sessions");return co(r?.list?.getSnapshot?.()?.current)}function po(e,n){try{let t=e.sessions?.scope?.(n);if(t===void 0)return!1;let o=lt(t,"conversation")?.input?.for?.(t);return o===void 0||typeof o.focus!="function"?!1:(o.focus(),!0)}catch{return!1}}function tl(e){return(n={})=>{if(n.modal!=null)return{status:"pass"};if(!e.composerMounted())return{status:"pass"};let t=e.currentSessionId();return t===void 0?{status:"pass"}:{status:"handled",run:()=>{e.focusComposer(t)}}}}function rl(e,n){return{id:Xs,label:n,aliases:Qs,defaults:el,regions:Zs,modals:[],resolve:tl(e)}}function go(e,n,t,r){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(rl(n,t))}catch(o){return r?.(o instanceof Error?o.message:String(o)),()=>{}}}var ol="better.reloadPage",yn="command.reloadPage",il="Reload page",al=Object.freeze(["reload","refresh","\u91CD\u8F7D","\u5237\u65B0"]),sl=Object.freeze({}),ll=Object.freeze(["page","editable"]);function mo(e){let n=e?.(yn);return n===void 0||n.trim()===""?il:n}function dl(e,n){return{id:ol,label:n,aliases:al,defaults:sl,regions:ll,modals:[],resolve:()=>({status:"handled",run:e})}}function ho(e,n,t,r){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(dl(n,t))}catch(o){return r?.(o instanceof Error?o.message:String(o)),()=>{}}}var yo=Object.freeze({zh:{"overlay.aria":"\u9009\u62E9\u6A21\u578B","listbox.aria":"\u6A21\u578B\u5339\u914D\u9879","search.aria":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B","search.placeholder":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B\u2026","status.empty":"\u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\u3002","status.applying":"\u6B63\u5728\u5207\u6362\u2026",retry:"\u91CD\u8BD5","trigger.selectAria":"\u9009\u62E9\u6A21\u578B","trigger.aria":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.ariaEffort":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u63A8\u7406\u7B49\u7EA7 {effort}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.fallback":"\u9009\u62E9\u6A21\u578B","trigger.loading":"\u52A0\u8F7D\u6A21\u578B\u2026",[Qe]:"\u805A\u7126\u8F93\u5165\u6846",[yn]:"\u91CD\u8F7D\u9875\u9762","attach.copySkipped":"{count} \u4E2A\u9644\u4EF6\u6765\u81EA\u526A\u8D34\u677F\u3001\u6CA1\u6709\u672C\u5730\u8DEF\u5F84\uFF0C\u672A\u590D\u5236","attach.pasteMissing":"{count} \u4E2A\u9644\u4EF6\u5BF9\u5E94\u7684\u6587\u4EF6\u5DF2\u4E0D\u5B58\u5728\uFF0C\u672A\u7C98\u8D34","attach.pasteReferenced":"{count} \u4E2A\u9644\u4EF6\u8D85\u51FA\u5355\u6B21\u8BFB\u53D6\u4E0A\u9650\uFF0C\u5DF2\u6539\u4E3A\u8DEF\u5F84\u5F15\u7528","attach.copyFailed":"\u6D4F\u89C8\u5668\u62D2\u7EDD\u4E86\u8FD9\u6B21\u526A\u8D34\u677F\u5199\u5165","attach.pasteBusy":"\u6D88\u606F\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u7C98\u8D34","compaction.reading":"\u538B\u7F29 {count} \u6B21","compaction.readingOne":"\u538B\u7F29 1 \u6B21","compaction.tooltip":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21","compaction.tooltipWithFailures":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21\uFF0C\u53E6\u6709 {failures} \u6B21\u538B\u7F29\u5931\u8D25","tabs.nav":"Tab \u7BA1\u7406","tabs.heading":"Tab \u7BA1\u7406","tabs.chat":"\u5BF9\u8BDD","tabs.chatNote":"\u56FA\u5B9A\u5728\u6807\u7B7E\u680F\u6700\u524D\uFF0C\u4E0D\u53EF\u9690\u85CF\u6216\u62D6\u52A8","tabs.empty":"\u8FD8\u6CA1\u6709\u63D2\u4EF6\u6CE8\u518C\u4F1A\u8BDD\u6807\u7B7E\u3002","tabs.show":"\u5728\u6807\u7B7E\u680F\u663E\u793A{label}","tabs.hide":"\u4ECE\u6807\u7B7E\u680F\u9690\u85CF{label}","alias.nav":"\u6280\u80FD\u522B\u540D","alias.heading":"\u6280\u80FD\u522B\u540D","alias.prefix.title":"\u9700\u8981\u659C\u6760\u524D\u7F00","alias.prefix.on":"\u6253\u5F00\u5219\u9700\u8981\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.prefix.off":"\u6253\u5F00\u5219\u65E0\u9700\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.table.keyword":"\u5173\u952E\u8BCD","alias.table.target":"\u6280\u80FD\u6216\u547D\u4EE4","alias.table.params":"\u53C2\u6570","alias.table.paramsPlaceholder":"\u53EF\u9009\uFF0C\u5982 run","alias.table.actions":"\u64CD\u4F5C","alias.add":"\u6DFB\u52A0\u522B\u540D","alias.remove":"\u5220\u9664\u522B\u540D {keyword}","alias.unnamed":"\uFF08\u672A\u547D\u540D\uFF09","alias.empty":"\u8FD8\u6CA1\u6709\u522B\u540D\u3002\u4F8B\u5982\uFF1Awf \u2192 /flow-workflow run","alias.footnote":"\u8F93\u5165\u5173\u952E\u8BCD\u540E\u4ECE\u9762\u677F\u9009\u62E9\u5373\u53EF\u63D2\u5165\u5B8C\u6574\u8C03\u7528\uFF1B\u6539\u5B8C\u7ACB\u5373\u751F\u6548\u3002","alias.menu.section":"\u6280\u80FD\u522B\u540D","alias.menu.params":"\u53C2\u6570\uFF1A{value}","skill.metadata":"\u5143\u6570\u636E","skill.path":"\u5730\u5740","skill.usage.session":"\u672C\u4F1A\u8BDD\u8C03\u7528","skill.usage.workspace":"\u672C\u5DE5\u4F5C\u533A\u8C03\u7528","skill.params":"\u53C2\u6570","skill.hint.insert":"\u70B9\u51FB\u63D2\u5165","continue.label":"\u7EE7\u7EED","continue.sending":"\u7EE7\u7EED\u4E2D\u2026","continue.menuAria":"\u8BBE\u5B9A\u5B9A\u65F6\u7EE7\u7EED","continue.schedule":"\u5B9A\u65F6\u7EE7\u7EED","continue.hours":"\u5C0F\u65F6","continue.minutes":"\u5206\u949F","continue.set":"\u8BBE\u5B9A","continue.scheduling":"\u8BBE\u5B9A\u4E2D\u2026","continue.retryAfter":"\u6309\u5EFA\u8BAE\u65F6\u95F4","continue.scheduled":"\u5DF2\u8BBE\u5B9A","continue.scheduleFailed":"\u5B9A\u65F6\u7EE7\u7EED\u8BBE\u5B9A\u5931\u8D25","continue.invalidDelay":"\u8BF7\u586B\u5199\u6709\u6548\u7684\u5C0F\u65F6\u6216\u5206\u949F","continue.taskTitle":"\u7EE7\u7EED\u672C\u4F1A\u8BDD","link.copy":"\u590D\u5236","link.copied":"\u5DF2\u590D\u5236","link.copyFailed":"\u590D\u5236\u5931\u8D25","link.copyAria":"\u590D\u5236\u94FE\u63A5\u5730\u5740","image.reference":"\u5F15\u7528\u8DEF\u5F84","image.label":"\u56FE\u7247","image.noPath":"\u8FD9\u5F20\u56FE\u7247\u6CA1\u6709\u53EF\u5F15\u7528\u7684\u672C\u5730\u8DEF\u5F84","image.noSession":"\u5F53\u524D\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","image.failed":"\u5F15\u7528\u56FE\u7247\u8DEF\u5F84\u5931\u8D25","layout.nav":"\u5E03\u5C40","layout.heading":"\u5E03\u5C40","layout.float":"\u53F3\u4FA7\u680F\u4EE5\u6D6E\u7A97\u6253\u5F00","layout.floatHint":"\u6D6E\u5728\u5BF9\u8BDD\u4E4B\u4E0A\uFF0C\u4E0D\u6324\u538B\u6B63\u6587\uFF0C\u4E5F\u4E0D\u6539\u53D8\u7A97\u53E3\u5927\u5C0F\u3002\u5173\u6389\u540E\u56DE\u5230\u539F\u751F\u5206\u680F\u3002","layout.dismiss":"\u70B9\u51FB\u6D6E\u7A97\u5916\u90E8\u6536\u8D77","layout.dismissHint":"\u53F3\u4FA7\u680F\u4E0E\u7EC8\u7AEF\u5171\u7528\u8FD9\u6761\u89C4\u5219\uFF1B\u70B9\u8FDB\u53E6\u4E00\u4E2A\u6D6E\u7A97\u4E0D\u7B97\u5916\u90E8\u3002","layout.expandWindow":"\u6253\u5F00\u53F3\u4FA7\u680F\u65F6\u7A97\u53E3\u5411\u53F3\u6269\u5C55","layout.expandWindowHint":"\u53EA\u5728\u6D6E\u7A97\u5173\u95ED\u65F6\u751F\u6548\uFF1B\u9700\u8981\u684C\u9762\u7AEF\u3001\u53F3\u4FA7\u680F\u4EE5\u666E\u901A\u65B9\u5F0F\u6253\u5F00\uFF0C\u4E14\u5C4F\u5E55\u53F3\u4FA7\u6709\u7A7A\u95F4\u3002","input.nav":"\u8F93\u5165","input.heading":"\u8F93\u5165","input.triggerSwitch":"\u8F93\u5165\u89E6\u53D1\u65F6\u5207\u82F1\u6587","input.triggerSwitchHint":"\u6253\u51FA / \u6216 @ \u8BA9\u83DC\u5355\u5F00\u51FA\u65F6\u628A\u8F93\u5165\u6CD5\u5207\u5230\u82F1\u6587\uFF0C\u9009\u4E2D\u83DC\u5355\u9879\u3001\u6309 Esc\u3001\u79BB\u5F00\u8F93\u5165\u6846\u3001\u5207\u6362\u7A97\u53E3\u6216\u53D1\u5B8C\u6D88\u606F\u65F6\u5207\u56DE\u3002\u9700\u8981 macOS\uFF0C\u4E14\u8F93\u5165\u6CD5\u7528 Shift \u5207\u6362\u4E2D\u82F1\u6587\uFF08\u8C46\u5305\u3001\u641C\u72D7\u3001\u7CFB\u7EDF\u62FC\u97F3\u9ED8\u8BA4\u90FD\u662F\uFF09\u3002"},en:{"overlay.aria":"Select a model","listbox.aria":"Matching models","search.aria":"Search providers or models","search.placeholder":"Search providers or models\u2026","status.empty":"No models available.","status.applying":"Switching\u2026",retry:"Retry","trigger.selectAria":"Select model","trigger.aria":"Current model {model}, click to change","trigger.ariaEffort":"Current model {model}, reasoning effort {effort}, click to change","trigger.fallback":"Select model","trigger.loading":"Loading models\u2026",[Qe]:"Focus message input",[yn]:"Reload page","attach.copySkipped":"{count} attachment(s) came from the clipboard with no local path and were not copied","attach.pasteMissing":"{count} attachment(s) no longer exist and were not pasted","attach.pasteReferenced":"{count} attachment(s) exceed the read limit and became path references","attach.copyFailed":"The browser refused this clipboard write","attach.pasteBusy":"A message is being sent; paste again in a moment","compaction.reading":"{count} compactions","compaction.readingOne":"1 compaction","compaction.tooltip":"This session's context was compressed {count} time(s)","compaction.tooltipWithFailures":"This session's context was compressed {count} time(s), with {failures} failed attempt(s)","tabs.nav":"Tabs","tabs.heading":"Tabs","tabs.chat":"Chat","tabs.chatNote":"Pinned to the front of the tab bar; it cannot be hidden or reordered","tabs.empty":"No plugin has registered a conversation tab yet.","tabs.show":"Show {label} in the tab bar","tabs.hide":"Hide {label} from the tab bar","alias.nav":"Skill aliases","alias.heading":"Skill aliases","alias.prefix.title":"Require a slash prefix","alias.prefix.on":"To open, type \u201C/\u201D to match","alias.prefix.off":"To open, type the keyword without \u201C/\u201D to match","alias.table.keyword":"Keyword","alias.table.target":"Skill or command","alias.table.params":"Arguments","alias.table.paramsPlaceholder":"Optional, e.g. run","alias.table.actions":"Actions","alias.add":"Add alias","alias.remove":"Delete alias {keyword}","alias.unnamed":"(unnamed)","alias.empty":"No aliases yet. For example: wf \u2192 /flow-workflow run","alias.footnote":"Type a keyword and pick from the panel to insert the full invocation; changes apply immediately.","alias.menu.section":"Skill aliases","alias.menu.params":"args: {value}","skill.metadata":"Metadata","skill.path":"Path","skill.usage.session":"This session","skill.usage.workspace":"This workspace","skill.params":"Arguments","skill.hint.insert":"Click to insert","continue.label":"Continue","continue.sending":"Continuing\u2026","continue.menuAria":"Schedule a later resume","continue.schedule":"Schedule a resume","continue.hours":"Hours","continue.minutes":"Minutes","continue.set":"Set","continue.scheduling":"Scheduling\u2026","continue.retryAfter":"Use suggested time","continue.scheduled":"Scheduled","continue.scheduleFailed":"Could not schedule the resume","continue.invalidDelay":"Enter a valid hour or minute","continue.taskTitle":"Resume this conversation","link.copy":"Copy","link.copied":"Copied","link.copyFailed":"Copy failed","link.copyAria":"Copy link address","image.reference":"Reference image path","image.label":"Image","image.noPath":"This image has no local path to reference","image.noSession":"No composer is available to receive the path","image.failed":"Could not reference the image path","layout.nav":"Layout","layout.heading":"Layout","layout.float":"Open the right panel as a floating card","layout.floatHint":"Floats over the conversation: the transcript keeps its width and the window keeps its size. Turn it off to return to the native column.","layout.dismiss":"Collapse a floating window on an outside click","layout.dismissHint":"Shared by the right panel and the terminal; clicking another floating window does not count as outside.","layout.expandWindow":"Expand the window when the right panel opens","layout.expandWindowHint":"Applies only while the floating card is off: desktop, normal panel presentation, and room on the right of the screen.","input.nav":"Input","input.heading":"Input","input.triggerSwitch":"Switch to English when a trigger opens","input.triggerSwitchHint":"When typing / or @ opens the trigger menu the input method moves to English, and returns when you pick a menu item, press Escape, leave the input box, switch windows, or finish sending a message. Needs macOS and an input method that toggles Chinese/English with Shift (Doubao, Sogou and Apple Pinyin all do by default)."}});var bo="dsh-better-effort",ul=`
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
`;function wo(e){if(e===void 0)return()=>{};if(e.getElementById(bo)!==null)return()=>{};let n=e.createElement("style");return n.id=bo,n.textContent=ul,e.head.append(n),()=>{n.remove()}}var xo="dsh-better.layout-widths",Me=Object.freeze({sidebar:null,rightbar:null});function ko(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}function bn(e){if(e===void 0)return Me;let n;try{n=e.getItem(xo)}catch{return Me}if(n===null||n==="")return Me;let t;try{t=JSON.parse(n)}catch{return Me}if(typeof t!="object"||t===null||Array.isArray(t))return Me;let r=t;return{sidebar:vo(r.sidebar),rightbar:vo(r.rightbar)}}function Eo(e,n){if(e===void 0)return;let t={};n.sidebar!==null&&(t.sidebar=Math.round(n.sidebar)),n.rightbar!==null&&(t.rightbar=Math.round(n.rightbar));try{e.setItem(xo,JSON.stringify(t))}catch{}}function vo(e){return ko(e)?Math.round(e):null}function Co(e){if(typeof e!="string")return Me;let n=e.trim().split(/\s+/).filter(t=>t!=="");return{sidebar:So(n[0]),rightbar:So(n[2])}}function So(e){if(e===void 0)return null;let n=/^([0-9]+(?:\.[0-9]+)?)px$/.exec(e);if(n===null)return null;let t=Number(n[1]);return ko(t)?Math.round(t):null}function Ro(e,n,t=null){return t==="sidebar"?n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:{}:t==="rightbar"?n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}:n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}}function To(e,n){return{sidebar:n.sidebar??e.sidebar,rightbar:n.rightbar??e.rightbar}}function Lo(e){let n=[];return e.sidebar!==null&&n.push({column:"sidebar",width:e.sidebar}),e.rightbar!==null&&n.push({column:"rightbar",width:e.rightbar}),n}var cl="[data-shell-bottom]",fl="[data-side]",pl="data-better-floatbar",gl="[data-sidebar-right-panel]",ml='[class*="_sidebarCol"]',hl='[class*="_rightbarCol"]',yl=600;function bl(e){let t=e?.layout?.panels;if(typeof t!="object"||t===null)return;let r=t;if(!(typeof r.setSidebar!="function"&&typeof r.setRightbar!="function"))return r}function Io(e,n){let t=bl(e);if(t===void 0)return!1;let r=!1;for(let{column:o,width:i}of Lo(n)){let a=o==="sidebar"?t.setSidebar:t.setRightbar;if(a!==void 0)try{a.call(t,i),r=!0}catch{}}return r}function Ao(e){return e.querySelector(cl)?.parentElement??null}function wl(e,n){let t=e.hasAttribute("data-sidebar-collapsed"),r=e.hasAttribute("data-rightbar-collapsed"),o=Co(n?.getComputedStyle(e).gridTemplateColumns);return{sidebar:t?null:o.sidebar??dt(e.querySelector(ml)),rightbar:vl(e)??(r?null:o.rightbar??dt(e.querySelector(hl)))}}function vl(e){return e.hasAttribute(pl)?dt(e.querySelector(gl)):null}function dt(e){if(e===null)return null;let n=e.getBoundingClientRect().width;return Number.isFinite(n)&&n>0?Math.round(n):null}function Po(e){let{document:n,storage:t}=e,r=null,o=null,i=0,a=!1,s=null,l=()=>n.defaultView,p=()=>(r!==null&&r.isConnected||(r=Ao(n)),r),d=()=>{let c=p();return c===null?null:wl(c,l())},g=c=>{let h=c?.getAttribute("data-side");return h==="sidebar"||h==="rightbar"?h:null},m=c=>{let h=d();if(h===null)return;let w=Ro(c.before,h,c.side);w.sidebar===void 0&&w.rightbar===void 0||Eo(t,To(bn(t),w))},y=c=>{if(s!==null)return;let h=c.target,w=typeof h?.closest=="function"?h.closest(fl):null;if(w===null)return;let S=d();S!==null&&(s={side:g(w),before:S})},u=()=>{let c=s;if(s=null,c===null)return;let h=l()?.requestAnimationFrame;if(h===void 0){m(c);return}h.call(l(),()=>m(c))},f=()=>{if(o=null,a)return;let c=Ao(n);if(c!==null){r=c;return}if(i>=yl)return;i+=1;let h=l()?.requestAnimationFrame;h!==void 0&&(o=h.call(l(),f))};return{attach(){a=!1,i=0;let c=l();return c?.addEventListener("pointerdown",y,!0),c?.addEventListener("pointerup",u,!0),c?.addEventListener("pointercancel",u,!0),f(),()=>{a=!0,s=null,r=null,c?.removeEventListener("pointerdown",y,!0),c?.removeEventListener("pointerup",u,!0),c?.removeEventListener("pointercancel",u,!0),o!==null&&c?.cancelAnimationFrame(o),o=null}}}}var Oo="dsh-better.panel-grow",Fe=Object.freeze({expandWindow:!0}),Sl=2;function wn(e){if(e===void 0)return Fe;let n;try{n=e.getItem(Oo)}catch{return Fe}if(n===null||n==="")return Fe;let t;try{t=JSON.parse(n)}catch{return Fe}if(typeof t!="object"||t===null||Array.isArray(t))return Fe;let r=t.expandWindow;return typeof r=="boolean"?{expandWindow:r}:Fe}function No(e,n){if(e!==void 0)try{e.setItem(Oo,JSON.stringify({expandWindow:n.expandWindow}))}catch{}}function _o(e){let{growth:n,geometry:t,panelWidth:r}=e;if(!e.enabled)return{action:null,growth:n,reason:"disabled"};if(!e.desktop)return{action:null,growth:n,reason:"web"};if(!e.track||e.fullscreen)return{action:null,growth:n,reason:"presentation"};if(n!==null)return{action:null,growth:n,reason:"already-grown"};if(r<=0)return{action:null,growth:n,reason:"no-panel"};let o=xl(t);if(o>=r)return{action:{kind:"resize",width:Math.round(t.outerWidth+r),height:t.outerHeight},growth:{base:t.outerWidth,added:r,movedLeft:0,baseX:t.screenX},reason:"grown"};let i=t.screenX>0?t.screenX:0,a=Math.min(r,Math.max(0,o)+i);if(a<r/2)return{action:null,growth:null,reason:"no-room"};let s=Math.max(0,a-Math.max(0,o));return{action:{kind:"resize",width:Math.round(t.outerWidth+a),height:t.outerHeight,...s>0?{x:Math.round(t.screenX-s)}:{}},growth:{base:t.outerWidth,added:a,movedLeft:s,baseX:t.screenX},reason:"grown"}}function Do(e){let{growth:n,geometry:t}=e;return n===null||e.fullscreen||!e.desktop?{action:null,growth:null}:Math.abs(t.outerWidth-(n.base+n.added))>Sl?{action:null,growth:null}:{action:{kind:"resize",width:Math.round(n.base),height:t.outerHeight,...n.movedLeft>0?{x:n.baseX}:{}},growth:null}}function xl(e){return e.screenX<0?0:e.availWidth-e.screenX-e.outerWidth}var vn=require("react"),q=require("react/jsx-runtime");function kl(e){return{heading:e("layout.heading"),floatRow:e("layout.float"),floatHint:e("layout.floatHint"),dismissRow:e("layout.dismiss"),dismissHint:e("layout.dismissHint"),growRow:e("layout.expandWindow"),growHint:e("layout.expandWindowHint")}}function Fo(e){let n=kl(e.translate),[t,r]=(0,vn.useState)(()=>e.float().float),[o,i]=(0,vn.useState)(()=>e.dismiss().dismissOnOutsideClick),[a,s]=(0,vn.useState)(()=>e.grow().expandWindow);return(0,q.jsxs)("section",{className:"dsh-better-layout-page","data-testid":"layout-section",children:[(0,q.jsx)("h2",{className:"dsh-better-layout-heading",children:n.heading}),(0,q.jsxs)("label",{className:"dsh-better-layout-row",children:[(0,q.jsx)("span",{className:"dsh-better-layout-title",children:n.floatRow}),(0,q.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"sidebar-float-switch",checked:t,onChange:l=>{let p=l.target.checked;r(p),e.saveFloat({float:p})}})]}),(0,q.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"sidebar-float-hint",children:n.floatHint}),(0,q.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,q.jsx)("span",{className:"dsh-better-layout-title",children:n.dismissRow}),(0,q.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"float-dismiss-switch",disabled:!t,checked:o,onChange:l=>{let p=l.target.checked;i(p),e.saveDismiss({dismissOnOutsideClick:p})}})]}),(0,q.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"float-dismiss-hint",children:n.dismissHint}),(0,q.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,q.jsx)("span",{className:"dsh-better-layout-title",children:n.growRow}),(0,q.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"panel-grow-switch",disabled:t,checked:a,onChange:l=>{let p=l.target.checked;s(p),e.saveGrow({expandWindow:p})}})]}),(0,q.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"panel-grow-hint",children:n.growHint})]})}var El=`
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
`,Mo="dsh-better/layout.css";function Ho(e){let n=`style[data-plugin-css=${JSON.stringify(Mo)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Mo,t.textContent=El,e.head.append(t),()=>{t.remove()}}var Wo=require("react"),ge=require("react/jsx-runtime");function Cl(e){return{heading:e("input.heading"),triggerSwitch:e("input.triggerSwitch"),triggerSwitchHint:e("input.triggerSwitchHint")}}function Uo(e){let n=Cl(e.translate),[t,r]=(0,Wo.useState)(()=>e.enabled);return(0,ge.jsxs)("section",{className:"dsh-better-input-page","data-testid":"input-section",children:[(0,ge.jsx)("h2",{className:"dsh-better-input-heading",children:n.heading}),(0,ge.jsxs)("label",{className:"dsh-better-input-row",children:[(0,ge.jsx)("span",{className:"dsh-better-input-title",children:n.triggerSwitch}),(0,ge.jsx)("input",{type:"checkbox",className:"dsh-better-input-switch","data-testid":"ime-switch",checked:t,onChange:o=>{let i=o.target.checked;r(i),e.saveEnabled(i)}})]}),(0,ge.jsx)("p",{className:"dsh-better-input-hint","data-testid":"ime-switch-hint",children:n.triggerSwitchHint})]})}var Rl=`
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
`,Bo="dsh-better/input.css";function Go(e){let n=`style[data-plugin-css=${JSON.stringify(Bo)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Bo,t.textContent=Rl,e.head.append(t),()=>{t.remove()}}var Tl="[data-sidebar-right-session]:not([hidden]) [data-sidebar-right-panel]",Ll="[data-sidebar-right-panel]",Al="[data-rightbar-col]",Se="data-better-panel-grow",$o="dsh-better-panel-grow",Il=`
[${Se}] { transition: none !important; }
[${Se}] [data-side] { transition: none !important; }
[${Se}] [data-dockkit-host="dock"],
[${Se}] [data-dockkit-empty],
[${Se}] [data-dockkit-divider] { transition: none !important; }
`.trim(),ut=Symbol.for("dsh-better.panel-grow");function Ko(e){let{layout:n,window:t,document:r}=e;if(zo(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=null,l,p=!1,d=(y,u)=>{o.call(n,y,u),a=u;try{let f=r.documentElement.dataset.fullscreen==="true",c=Pl(r),h=_o({enabled:wn(e.storage).expandWindow,desktop:e.desktop,track:y,fullscreen:f||u,panelWidth:c,geometry:qo(t),growth:s});jo(t,h.action),s=h.growth,h.reason==="grown"&&l===void 0?l=Ol(r):h.reason==="disabled"&&(l?.(),l=void 0)}catch{}},g=()=>{i.call(n);try{let y=r.documentElement.dataset.fullscreen==="true",u=Do({desktop:e.desktop,fullscreen:y||a,geometry:qo(t),growth:s});jo(t,u.action),s=u.growth}catch{}};return n.openRightbar=d,n.closeRightbar=g,Object.defineProperty(n,ut,{value:{open:d,close:g},enumerable:!1,configurable:!0}),()=>{p||(p=!0,s=null,l?.(),l=void 0,n.openRightbar===d&&(n.openRightbar=o),n.closeRightbar===g&&(n.closeRightbar=i),zo(n)?.open===d&&Reflect.deleteProperty(n,ut))}}function zo(e){let n=e[ut];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function Pl(e){let t=(e.querySelector(Tl)??e.querySelector(Ll))?.getBoundingClientRect().width??0;return Number.isFinite(t)?t:0}function qo(e){return{outerWidth:e.outerWidth,outerHeight:e.outerHeight,screenX:e.screenX,screenY:e.screenY,availWidth:e.screen.availWidth}}function jo(e,n){if(n!==null)try{e.resizeTo(n.width,n.height),n.x!==void 0&&e.moveTo(n.x,e.screenY)}catch{}}function Ol(e){let n=e.querySelector(Al)?.parentElement;if(!(!n||n.setAttribute===void 0))return Nl(e),n.setAttribute(Se,""),()=>n.removeAttribute?.(Se)}function Nl(e){if(e.getElementById?.($o)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=$o,n.textContent=Il,e.head.appendChild(n))}var Yo="dsh.float-dismiss",He=Object.freeze({dismissOnOutsideClick:!0});function xn(e){if(e===void 0)return He;let n;try{n=e.getItem(Yo)}catch{return He}if(n===null||n==="")return He;let t;try{t=JSON.parse(n)}catch{return He}if(typeof t!="object"||t===null||Array.isArray(t))return He;let r=t.dismissOnOutsideClick;return typeof r=="boolean"?{dismissOnOutsideClick:r}:He}function Jo(e,n){if(e!==void 0)try{e.setItem(Yo,JSON.stringify({dismissOnOutsideClick:n.dismissOnOutsideClick}))}catch{}}function Xo(e){let n=e;return n===null||typeof n!="object"||typeof n.closest!="function"?!1:!ct(e,_l)}function ct(e,n){let t=e;return t===null||typeof t!="object"||typeof t.closest!="function"?!1:t.closest(n)!==null}var Vo=['[role="menu"]','[role="listbox"]','[role="dialog"]','[aria-modal="true"]',"[data-shortcut-modal]",'[data-popup-open="true"]'].join(",");function Sn(e){let n=e;return n===null||typeof n!="object"||n.hidden===!0||typeof n.getAttribute=="function"&&n.getAttribute("aria-hidden")==="true"||n.closest?.('[hidden], [aria-hidden="true"]')!=null?!1:typeof n.checkVisibility=="function"?n.checkVisibility({visibilityProperty:!0}):typeof n.getClientRects=="function"?n.getClientRects().length>0:!0}function Qo(e,n){if(typeof e.querySelectorAll=="function")return Array.from(e.querySelectorAll(Vo)).some(r=>r!==n&&Sn(r));let t=e.querySelector(Vo);return t!==null&&t!==n&&Sn(t)}var _l=["[data-dsh-float-surface]","[data-better-floatbar] [data-sidebar-right-panel][data-sidebar-right-open]","[data-side]",'[role="menu"]','[role="listbox"]','[role="dialog"]','[role="tooltip"]','[aria-modal="true"]','[data-popup-open="true"]',"[data-shortcut-modal]"].join(",");var Zo="dsh-better.sidebar-float",Be=Object.freeze({float:!0});function xe(e){if(e===void 0)return Be;let n;try{n=e.getItem(Zo)}catch{return Be}if(n===null||n==="")return Be;let t;try{t=JSON.parse(n)}catch{return Be}if(typeof t!="object"||t===null||Array.isArray(t))return Be;let r=t.float;return typeof r=="boolean"?{float:r}:Be}function ei(e,n){if(e!==void 0)try{e.setItem(Zo,JSON.stringify({float:n.float}))}catch{}}var ft="[data-rightbar-col]",ni="[data-sidebar-right-panel][data-sidebar-right-open]",le="data-better-floatbar",ti="dsh-better-sidebar-float",ri="[data-sidebar-right-toggle]",gt="data-dsh-float-surface",oi="[data-sidebar-right-panel]["+gt+"]",Dl=`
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
`.trim(),pt=Symbol.for("dsh-better.sidebar-float");function si(e){let{layout:n,document:t,storage:r}=e;if(ai(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=t.defaultView??t,l=u=>{if(!xe(r).float||!xn(r).dismissOnOutsideClick)return;let f=kn(t);f!==null&&(ct(u.target,"[data-sidebar-right-expand]")||Xo(u.target)&&ii(t,f)?.click?.())};s.addEventListener?.("pointerdown",l,!0);let p=u=>{if(u.key!=="Escape"||u.defaultPrevented===!0||u.isComposing===!0||!xe(r).float)return;let f=kn(t);if(f===null||Qo(t,f))return;let c=ii(t,f);typeof c?.click=="function"&&(u.preventDefault?.(),u.stopPropagation?.(),c.click())};s.addEventListener?.("keydown",p,!0);let d=(u,f)=>{let c=xe(r).float;o.call(n,c?!1:u,f),c?Ml(t,kn(t)??void 0):En(t)},g=()=>{i.call(n),En(t)};n.openRightbar=d,n.closeRightbar=g,Object.defineProperty(n,pt,{value:{open:d,close:g},enumerable:!1,configurable:!0});let y=kn(t);return y!==null&&xe(r).float&&d(!1,y.getAttribute?.("data-sidebar-right-panel")==="fullscreen"),()=>{a||(a=!0,En(t),s.removeEventListener?.("pointerdown",l,!0),s.removeEventListener?.("keydown",p,!0),n.openRightbar===d&&(n.openRightbar=o),n.closeRightbar===g&&(n.closeRightbar=i),ai(n)?.open===d&&Reflect.deleteProperty(n,pt))}}function kn(e){return(typeof e.querySelectorAll=="function"?Array.from(e.querySelectorAll(ni)):[e.querySelector(ni)].filter(t=>t!==null)).find(Sn)??null}function ii(e,n){return typeof n.querySelector=="function"?n.querySelector(ri):e.querySelector(ri)}function ai(e){let n=e[pt];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function Ml(e,n){let r=(n?.closest?.(ft)??e.querySelector(ft))?.parentElement;r!=null&&(En(e),Fl(e),r.setAttribute?.(le,""),n?.setAttribute?.(gt,""))}function En(e){let n=typeof e.querySelectorAll=="function"?Array.from(e.querySelectorAll(`[${le}]`)):[e.querySelector(`[${le}]`)].filter(r=>r!==null);if(n.length>0)for(let r of n)r.removeAttribute?.(le);else e.querySelector(ft)?.parentElement?.removeAttribute?.(le);let t=typeof e.querySelectorAll=="function"?Array.from(e.querySelectorAll(oi)):[e.querySelector(oi)].filter(r=>r!==null);for(let r of t)r.removeAttribute?.(gt)}function Fl(e){if(e.getElementById?.(ti)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=ti,n.textContent=Dl,e.head.appendChild(n))}var li="[data-better-floatbar]",Hl="[data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen'])",Bl="[data-conversation-content] [data-composer-seat]",Wl="[data-composer-card]",di='[data-dock-visible="true"]';var Cn="--dsh-better-float-clear";function mt(e,n){if(e.closest('[hidden], [aria-hidden="true"]')!==null||e.getClientRects().length===0)return!1;let t=n.getComputedStyle(e);return t.display!=="none"&&t.visibility!=="hidden"&&t.visibility!=="collapse"}function Ul(e,n){let t=e.getBoundingClientRect();if(t.height<=0)return;let r=(n.defaultView?.innerHeight??t.bottom)*.8,o=t.top,i=e.parentElement;for(let a=0;a<6&&i!==null&&i!==n.body;a+=1){let s=i.getBoundingClientRect();if(s.height===0){i=i.parentElement;continue}if(Math.abs(s.bottom-t.bottom)>8||s.height>r)break;o=s.top,i=i.parentElement}for(let a of n.querySelectorAll(di)){if(!mt(a,n.defaultView))continue;let s=a.getBoundingClientRect();s.height>0&&(o=Math.min(o,s.top))}return o}function ui(e){let n=e.defaultView;if(n===null||typeof n.ResizeObserver!="function")return()=>{};let t,r,o,i,a=!1,s=()=>{t!==void 0&&(t.panel.style.getPropertyValue(Cn)===t.value&&t.panel.style.removeProperty(Cn),t=void 0)},l=(f,c)=>{f===o&&c===i||(m.disconnect(),o=f,i=c,f!==void 0&&m.observe(f),c!==void 0&&m.observe(c))},p=()=>{if(r=void 0,a)return;let f,c;for(let M of e.querySelectorAll(li)){let E=Array.from(M.querySelectorAll(Hl)).find(b=>mt(b,n)),C=Array.from(M.querySelectorAll(Bl)).find(b=>b.closest("[data-conversation-content]")?.parentElement?.closest("[data-conversation-content]")==null&&mt(b,n));if(E!==void 0&&C!==void 0){f=C,c=E;break}}if(l(f,c),f===void 0||c===void 0){s();return}let h=Ul(f,e),w=c.getBoundingClientRect(),S=f.querySelector(Wl)?.getBoundingClientRect()??f.getBoundingClientRect(),R=w.left<S.right&&w.right>S.left;if(h===void 0||!R){s();return}let L=`${Math.max(0,Math.round(n.innerHeight-h+8))}px`;t?.panel!==c?(s(),t={panel:c,value:L}):t.value=L,c.style.getPropertyValue(Cn)!==L&&c.style.setProperty(Cn,L)},d=()=>{!a&&r===void 0&&(r=n.requestAnimationFrame(p))},g=f=>{let c=f.target;c instanceof n.Node&&(o!==void 0&&c.contains(o)||i!==void 0&&c.contains(i))&&d()},m=new n.ResizeObserver(d),y=`${li}, [data-sidebar-right-panel], [data-conversation-content], [data-composer-seat], ${di}`,u=new n.MutationObserver(f=>{f.some(h=>h.type==="attributes"||[...h.addedNodes,...h.removedNodes].some(w=>{if(w.nodeType!==1)return!1;let S=w;return S.matches(y)||S.querySelector(y)!==null}))&&d()});return u.observe(e.documentElement,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-better-floatbar","data-sidebar-right-panel","data-sidebar-right-open","data-dock-visible","hidden","aria-hidden"]}),n.addEventListener("resize",d),e.addEventListener("scroll",g,!0),d(),()=>{a||(a=!0,r!==void 0&&n.cancelAnimationFrame(r),s(),u.disconnect(),m.disconnect(),n.removeEventListener("resize",d),e.removeEventListener("scroll",g,!0))}}var ci="sessionCompaction";var fi="dsh-better-compaction",ht="dshBetter_compactionStat",Gl=`
.${ht} {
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

`;function pi(e){if(e===void 0)return()=>{};if(e.getElementById(fi)!==null)return()=>{};let n=e.createElement("style");return n.id=fi,n.textContent=Gl,e.head.append(n),()=>{n.remove()}}var mi=require("react/jsx-runtime");function $l(e,n){if(e===void 0||n===void 0)return null;let{compactions:t,failures:r}=e;if(!Number.isSafeInteger(t)||t<=0)return null;let o=t===1?n("compaction.readingOne"):n("compaction.reading",{count:t}),i=Number.isSafeInteger(r)&&r>0?n("compaction.tooltipWithFailures",{count:t,failures:r}):n("compaction.tooltip",{count:t});return{text:o,tooltip:i}}function zl(){}function gi({useProjection:e,t:n}){let r=$l((e??zl)(ci),n);return r===null?null:(0,mi.jsx)("span",{className:ht,"data-dsh-better":"compaction-stat",title:r.tooltip,children:r.text})}var yt="conversation.composer.dock",hi="better-compaction";var X=require("react");var Rn="continue",wt="conversation.chat.turnTail",yi="better-continue";var ql=new Set(["aborted","interrupted"]),bi=new Set(["RATE_LIMIT","QUOTA","ACCOUNT_QUOTA"]);function jl(e){let n=e?.reason,t=n?.kind;if(t!==void 0&&ql.has(t))return!0;let r=n?.error?.code;return t==="error"&&typeof r=="string"&&bi.has(r)}function wi(e){return jl(e.end)&&e.latest}function Tn(e){let n=e?.reason?.error?.providerRetryAfterMs;return typeof n!="number"||!Number.isFinite(n)?null:bt(n)}var Kl=10080*60*1e3;function bt(e){return Math.max(1,Math.ceil(e/6e4))*60}var Vl=/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?/u,Yl=/before\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*UTC([+-]\d{1,2})(?::?(\d{2}))?/iu;function Jl(e,n){let[,t,r,o,i,a]=n;if(t===void 0||r===void 0||i===void 0)return null;let s=Number(t),l=Number(r),p=Number(o??"0"),g=(i.startsWith("-")?-1:1)*(Math.abs(Number(i))*60+Number(a??"0"));if(s>23||l>59||p>59||Math.abs(g)>840)return null;let m=new Date(e+g*6e4),y=m.getUTCFullYear(),u=m.getUTCMonth(),f=m.getUTCDate(),c=Date.UTC(y,u,f,s,l,p)-g*6e4;return c>e?c:c+1440*60*1e3}function Xl(e,n){if(typeof e!="string")return null;let t=Yl.exec(e);if(t!==null)return Jl(n,t);let r=Vl.exec(e);if(r===null)return null;let[,o,i,a,s,l,p]=r;if(o===void 0||i===void 0||a===void 0||s===void 0||l===void 0)return null;let d=[o,i,a,s,l,p??"0"].map(Number),[g,m,y,u,f,c]=d;if(g===void 0||m===void 0||y===void 0||u===void 0||f===void 0||c===void 0)return null;let h=new Date(g,m-1,y,u,f,c);return h.getFullYear()===g&&h.getMonth()===m-1&&h.getDate()===y&&h.getHours()===u&&h.getMinutes()===f&&h.getSeconds()===c?h.getTime():null}function Ql(e){if(e!==void 0)for(let n=e.length-1;n>=0;n-=1){let t=e[n]?.attempts;if(!(t===void 0||t.length===0))return t[t.length-1]}}function vt(e,n){let t=e?.code;if(typeof t!="string"||!bi.has(t))return null;let r=e?.providerRetryAfterMs;if(typeof r=="number"&&Number.isFinite(r))return bt(r);let o=Xl(e?.message,n);if(o===null)return null;let i=o-n;return i<=0||i>Kl?null:bt(i)}function vi(e,n){return vt(Ql(e)?.failure,n)}function xi(e,n){if(!Number.isFinite(e)||!Number.isFinite(n)||e<0||n<0)return null;let t=e*3600+n*60;return t>0?t:null}function Zl(e,n,t){return{title:t,prompt:Rn,timing:{kind:"after",after_seconds:n},target:{kind:"session",sessionId:e}}}function ed(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}function Si(e){return e instanceof Error&&e.message.trim()?e.message:typeof e=="string"&&e.trim()?e:"\u5BBF\u4E3B\u672A\u7ED9\u51FA\u539F\u56E0"}async function ki(e,n,t,r){let o=Zl(n,t,r),i;try{i=await e.create(o)}catch(a){throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${Si(a)}`)}if(ed(i))throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${Si(i.error)}`)}var Ei="dsh-better-continue",Ee="dshBetter_continue",St="dshBetter_continueStandalone",xt="dshBetter_continueRow",ke="dshBetter_continueMenu",kt="dshBetter_continueError",Ln="dshBetter_continueSchedule",Et="dshBetter_continueScheduleFields",An="dshBetter_continueScheduleField",en="dshBetter_continueScheduleInput",Ct="dshBetter_continueScheduleActions",Ce="dshBetter_continueScheduleAction",Rt="dshBetter_continueScheduleError",Tt="dshBetter_continueScheduleStatus",nd=`
.${xt} {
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
.${St} {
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

.${ke} {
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

.${ke}:hover:not(:disabled),
.${ke}[aria-expanded="true"] {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${ke}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${ke}:disabled {
  cursor: default;
  opacity: 0.6;
}

/* The failure line sits under the button in the same column. It is a sibling
   rather than a wrapper so the button keeps its own alignment. */
.${kt} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-state-business-primary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}

/* Opaque on purpose: the panel floats over arbitrary transcript content. The
   skin may publish layer-2 as a translucent ground colour, so the solid twin
   pins alpha 1 while keeping the hue the skin chose. */
.${Ln} {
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
  .${Ln} {
    animation: none;
  }
}

.${Et} {
  display: flex;
  gap: 8px;
}

.${An} {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 4px;
  color: var(--dsw-alias-label-secondary);
}

.${en} {
  box-sizing: border-box;
  width: 100%;
  padding: 2px 6px;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm, 6px);
}

.${en}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${Ct} {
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

.${Rt} {
  color: var(--dsw-alias-state-business-primary);
}

.${Tt} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-label-secondary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}
`;function Ci(e){if(e===void 0)return()=>{};if(e.getElementById(Ei)!==null)return()=>{};let n=e.createElement("style");return n.id=Ei,n.textContent=nd,e.head.append(n),()=>{n.remove()}}var H=require("react/jsx-runtime"),td="model-retry",Ri=[];function rd(e){return e instanceof Error?e.message:String(e)}function od(e,n){return e.length>0&&e[e.length-1]===n}function Lt(){}function Ti(e){return e.trim()===""?Number.NaN:Number(e)}function id({t:e,hours:n=1,minutes:t=0,retryAfterSeconds:r=null,busy:o=!1,error:i=null,onHoursChange:a=()=>{},onMinutesChange:s=()=>{},onSubmit:l=()=>{},onRetryAfter:p=()=>{}}){let d=typeof r=="number"&&Number.isFinite(r)&&r>0?r:null;return(0,H.jsxs)("div",{className:Ln,"data-testid":"better-continue-schedule",role:"group","aria-label":e("continue.schedule"),children:[(0,H.jsxs)("div",{className:Et,children:[(0,H.jsxs)("label",{className:An,children:[(0,H.jsx)("span",{children:e("continue.hours")}),(0,H.jsx)("input",{className:en,"data-testid":"better-continue-hours",type:"number",min:"0",step:"1",value:n,"aria-label":e("continue.hours"),onChange:g=>a(Ti(g.currentTarget.value))})]}),(0,H.jsxs)("label",{className:An,children:[(0,H.jsx)("span",{children:e("continue.minutes")}),(0,H.jsx)("input",{className:en,"data-testid":"better-continue-minutes",type:"number",min:"0",step:"1",value:t,"aria-label":e("continue.minutes"),onChange:g=>s(Ti(g.currentTarget.value))})]})]}),(0,H.jsxs)("div",{className:Ct,children:[(0,H.jsx)("button",{type:"button",className:Ce,"data-testid":"better-continue-schedule-submit",disabled:o,onClick:l,children:e(o?"continue.scheduling":"continue.set")}),d===null?null:(0,H.jsx)("button",{type:"button",className:Ce,"data-testid":"better-continue-retry-after",disabled:o,onClick:p,children:e("continue.retryAfter")})]}),i===null?null:(0,H.jsx)("span",{className:Rt,role:"alert",children:i})]})}function ad(e,n,t){let r=()=>t??Tn(e)??vt(e?.reason?.error,Date.now())??vi(n,Date.now()),o;try{o=r()}catch{return null}return typeof o=="number"&&Number.isFinite(o)&&o>0?o:null}function Li({turn:e,sessionId:n,useChat:t,useSession:r,useInput:o,t:i,submitContinue:a,scheduleContinue:s,retryAfterSeconds:l}){let p=t??Lt,d=r??Lt,g=o??Lt,m=p(D=>D),y=d(D=>D),u=g(D=>D),[f,c]=(0,X.useState)(!1),[h,w]=(0,X.useState)(null),[S,R]=(0,X.useState)(!1),[L,M]=(0,X.useState)(1),[E,C]=(0,X.useState)(0),[b,A]=(0,X.useState)(!1),[_,F]=(0,X.useState)(null),[V,Y]=(0,X.useState)(!1),$=(0,X.useRef)(null),Q=e===void 0?Ri:m?.nodes?.turnDataSource?.(e.turn,td)?.getSnapshot()??Ri;(0,X.useEffect)(()=>{if(!S||typeof document>"u")return;let D=re=>{re.key==="Escape"&&R(!1)},Le=re=>{let oe=$.current;oe!==null&&re.target instanceof Node&&!oe.contains(re.target)&&R(!1)};return document.addEventListener("keydown",D),document.addEventListener("pointerdown",Le),()=>{document.removeEventListener("keydown",D),document.removeEventListener("pointerdown",Le)}},[S]);let ee=e!==void 0&&od(m?.timeline.turnOrder??[],e.turn),ce=(y?.pendingSubmissions?.length??0)>0||br(u?.phase);if(e===void 0||n===void 0||a===void 0||i===void 0||!wi({end:e.end?.data,latest:ee}))return null;let x=ad(e.end?.data,Q,l),I=s,P=I===void 0?`${Ee} ${St}`:Ee,U=()=>{c(!0),w(null),a(n).catch(D=>{c(!1),w(rd(D))})},an=()=>{R(D=>!D),F(null),Y(!1)},z=()=>{x!==null&&(M(Math.floor(x/3600)),C(Math.floor(x%3600/60)))},ae=()=>{let D=xi(L,E);if(D===null){F(i("continue.invalidDelay"));return}I===void 0||b||(A(!0),F(null),I(n,D).then(()=>{A(!1),R(!1),Y(!0)}).catch(()=>{A(!1),F(i("continue.scheduleFailed"))}))};return(0,H.jsxs)("div",{className:xt,ref:$,children:[(0,H.jsx)("button",{type:"button",className:P,"data-testid":"better-continue",disabled:f||ce,onClick:U,children:i(f?"continue.sending":"continue.label")}),I===void 0?null:(0,H.jsx)("button",{type:"button",className:ke,"data-testid":"better-continue-menu","aria-expanded":S,disabled:ce,"aria-haspopup":"dialog","aria-label":i("continue.menuAria"),onClick:an,children:"\u25BE"}),S&&I!==void 0?(0,H.jsx)(id,{t:i,hours:L,minutes:E,retryAfterSeconds:x,busy:b,error:_,onHoursChange:M,onMinutesChange:C,onSubmit:ae,onRetryAfter:z}):null,h===null?null:(0,H.jsx)("span",{className:kt,role:"alert",children:h}),V&&!S?(0,H.jsx)("span",{className:Tt,role:"status",children:i("continue.scheduled")}):null]})}var Ai="dsh-better-settings-surface",sd='[data-shortcut-modal="settings"]',ld=`
${sd} {
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
}
`;function Ii(e){if(e===void 0)return()=>{};if(e.getElementById(Ai)!==null)return()=>{};let n=e.createElement("style");return n.id=Ai,n.textContent=ld,e.head.append(n),()=>{n.remove()}}var dd="/better/api/image-path";async function Pi(e){let n=globalThis.crypto?.subtle;if(n!==void 0)try{let t=await n.digest("SHA-256",e);return[...new Uint8Array(t)].map(r=>r.toString(16).padStart(2,"0")).join("")}catch{return}}var ud=/^(?:blob:|data:|https?:)/iu;async function At(e,n=It()){let t=e.path?.trim();if(t!==void 0&&t!=="")return t;if(!ud.test(e.url))return;let r=await n.readBytes(e.url);if(r===void 0||r.byteLength===0)return;let o=await n.digest(r);if(!(o===void 0||o===""))return n.lookup(o)}function It(){return{readBytes:async e=>{try{let n=await fetch(e);return n.ok?await n.arrayBuffer():void 0}catch{return}},digest:Pi,lookup:async e=>{try{let n=await fetch(`${dd}?sha256=${encodeURIComponent(e)}`,{credentials:"same-origin"});if(!n.ok)return;let t=await n.json();return typeof t.path=="string"&&t.path!==""?t.path:void 0}catch{return}}}}function Pt(e){let n=e.replace(/\\/gu,"/"),t=n.startsWith("//"),r=n.replace(/^\/+/u,"").split("/").map(o=>encodeURIComponent(o).replace(/%3A/giu,":")).join("/");return`dsh-resource://file/absolute/${t?"/":""}${r}`}var Oi="dsh-better-image-attachment",nn="dshBetter_imageRef",cd=`
.${nn} {
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
  max-width: 240px;
  color: var(--dsw-alias-state-business-primary);
  white-space: nowrap;
  vertical-align: baseline;
}
.${nn} > .dshBetter_imageRefMarker {
  flex: none;
  font-weight: 500;
}
.${nn} > .dshBetter_imageRefLabel {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
`;function Ni(e){if(e===void 0)return()=>{};if(e.getElementById(Oi)!==null)return()=>{};let n=e.createElement("style");return n.id=Oi,n.textContent=cd,e.head.append(n),()=>n.remove()}var tn=require("react/jsx-runtime");function _i(e){return(0,tn.jsxs)("span",{className:nn,title:e.raw,children:[(0,tn.jsx)("span",{className:"dshBetter_imageRefMarker","aria-hidden":!0,children:"@"}),(0,tn.jsx)("span",{className:"dshBetter_imageRefLabel",children:e.node.data.label})]})}var We=require("react/jsx-runtime"),Ot="better.image.reference";function Di(){return(0,We.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[(0,We.jsx)("rect",{x:"2",y:"2.5",width:"12",height:"11",rx:"2",stroke:"currentColor",strokeWidth:"1.1"}),(0,We.jsx)("circle",{cx:"5.7",cy:"6",r:"1",fill:"currentColor"}),(0,We.jsx)("path",{d:"M3 11.2 6.1 8.1l2.2 2.1L10.4 8l2.6 2.6",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Fi="lionad.image",fd="@",Nt="better.image-attachment",pd="reference";function gd(e,n){if(n===void 0||n==="")return e;let t=i=>i.replace(/\\/gu,"/").replace(/\/+$/u,""),r=t(e),o=t(n);return o===""||r.length<=o.length||r.slice(0,o.length).toLowerCase()!==o.toLowerCase()||r.charAt(o.length)!=="/"?e:r.slice(o.length+1)}function Hi(e){let n=e.replace(/\\/gu,"/").replace(/\/+$/u,""),t=n.lastIndexOf("/");return t<0?n:n.slice(t+1)}var md=/\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64})$/iu;function Bi(e){return md.exec(e.replace(/\\/gu,"/"))?.[1]?.toLowerCase()}function hd(e,n){let t=Bi(e);return t===void 0?e:`${n("image.label")} \xB7 ${t.slice(0,8)}`}function yd(e,n,t=e,r=o=>o){let o=n?.trim()||Hi(e)||"image",i={path:e,absolute:t,name:o};return{path:e,absolute:t,label:hd(e,r),...Bi(e)===void 0?{appearance:"file"}:{},text:Xe(e),ref:JSON.stringify(i)}}function Wi(e){let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(!(typeof t.path!="string"||t.path===""))return{path:t.path,absolute:typeof t.absolute=="string"&&t.absolute!==""?t.absolute:t.path,name:typeof t.name=="string"&&t.name!==""?t.name:Hi(t.path)}}function Ui(e){let n=Wi(e);return n===void 0?`@${e}`:Xe(n.path)}function bd(e){return Promise.resolve(Ui(e))}function wd(e,n){let t={source:Fi,ref:n.ref,label:n.label,clipboardText:n.text,...n.appearance===void 0?{}:{appearance:n.appearance}};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0&&e.insertReference(t,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(t,i))return"reference"}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.text,r)?"text":"failed"}async function vd(e,n){let t;try{t=await n.resolvePath(e)}catch{t=void 0}if(t===void 0)return n.notify(n.translate("image.noPath")),!1;let r=e.sessionId??n.currentSessionId();if(r===void 0)return n.notify(n.translate("image.noSession")),!1;let o=n.inputFor(r);if(o===void 0)return n.notify(n.translate("image.noSession")),!1;let i=yd(gd(t,n.cwdOf(r)),e.name,t,n.translate);return wd({captureSpan:()=>o.actions?.captureInsertion?.(),insertReference:(s,l)=>o.insertReference?.(s,l)??!1,insertText:(s,l)=>o.actions?.insertText?.(s,l)??!1,canInsertReference:n.canInsertReference()},i)==="failed"?(o.notify===void 0?n.notify(n.translate("image.failed")):o.notify("error",n.translate("image.failed")),!1):(o.focus?.(),!0)}var Sd=/\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/iu;function xd(e=()=>!1){return{trigger:fd,name:Fi,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Ui,serialize:bd},openReference(n,t){let r=Wi(t.ref);if(r===void 0||!Sd.test(r.absolute))return!1;try{return e(r.absolute)}catch{return!1}}}}var Mi=/@(\S*\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64}))/gu;function kd(e){return{id:Nt,order:20,match(n,t){Mi.lastIndex=t;let r=Mi.exec(n);if(r===null||r.index===void 0)return;let o=r[1]??"",i=r[2]??"";if(!(o===""||i===""))return{id:Nt,start:r.index,end:r.index+r[0].length,data:{path:o,label:`${e("image.label")} \xB7 ${i.slice(0,8)}`}}}}}function Ed(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function")try{return t.call(e,n)}catch{return}return e[n]}function Cd(e,n){let r=e.sessions?.list?.getSnapshot?.()?.byId?.[n];return typeof r?.cwd=="string"&&r.cwd!==""?r.cwd:void 0}function Rd(e,n){try{let r=e.sessions?.scope?.(n);return r===void 0?void 0:Ed(r,"conversation")?.input?.for?.(r)}catch{return}}function Gi(e,n){let t=n.pathDeps??It(),r=!1,o=e.inject?.(["inputTriggers"],d=>{d.inputTriggers!==void 0&&d.effect(()=>{let g=d.inputTriggers.registerSource(xd(n.openPath??(()=>!1)));return r=!0,()=>{r=!1,g()}},"dsh-better: image reference source")}),i=e.inject?.(["uiConversation"],d=>{let g=d.uiConversation?.userText;g!==void 0&&d.effect(()=>g.register(kd(n.translate)),"dsh-better: image attachment label")}),a=e.slots,s=a?.inject?.("conversation.user.text.node",()=>a.register({name:"conversation.user.text.node",key:Nt,priority:100},_i)),l=a?.inject?.("contextMenu.icon",()=>a.register({name:"contextMenu.icon",key:Ot},Di)),p=e.inject?.(["contextMenus"],d=>{d.contextMenus!==void 0&&d.effect(()=>d.contextMenus.register({id:"better.image.reference",target:"image",order:40,resolve:g=>g.path===void 0&&/^https?:/iu.test(g.url)?[]:[{id:pd,label:n.translate("image.reference"),icon:{key:Ot},run:async()=>{await vd(g,{translate:n.translate,resolvePath:m=>At(m,t),currentSessionId:n.currentSessionId,cwdOf:m=>Cd(e,m),inputFor:m=>Rd(e,m),canInsertReference:()=>r,notify:m=>d.contextMenus.notify(m)})}}]}),"dsh-better: image reference menu")});return()=>{o?.(),i?.(),s?.(),l?.(),p?.()}}var _t="dsh-better-link-hover",ie="dshBetter_linkHover",In="dshBetter_linkHoverAddress",Ue="dshBetter_linkHoverCopy",$i=`
.${ie} {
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
.${ie}::before,
.${ie}::after {
  content: "";
  position: absolute;
  left: -12px;
  right: -12px;
  height: 20px;
}
.${ie}::before {
  top: -20px;
}
.${ie}::after {
  bottom: -20px;
}
.${ie}[hidden] {
  display: none;
}
.${In} {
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
.${Ue} {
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
.${Ue}:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.${Ue}:focus-visible {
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
  .${ie} {
    animation: none;
  }
}
`;function zi(e){if(e===void 0)return()=>{};if(e.getElementById(_t)!==null)return()=>{};let n=e.createElement("style");return n.id=_t,n.textContent=$i,e.head.append(n),()=>{n.remove()}}var Td=1200,Ld=300,qi=8,Re=8,Ad='[data-slot="conversation.chat.flow"], [data-message-bubble]';function Id(e){let n=e.trim();if(n===""||n.startsWith("#"))return!1;let t=n.replace(/[\t\n\r]/gu,"").slice(0,11).toLowerCase();return!(t.startsWith("javascript:")||t.startsWith("data:"))}function Pd(e,n,t){let r=Math.max(Re,Math.min(e.left,t.width-Re-n.width)),o=e.bottom+qi,i=e.top-qi-n.height,a=t.height-Re*2,s;return n.height<=a&&o+n.height<=t.height-Re?s=o:n.height<=a&&i>=Re?s=i:s=Math.max(Re,Math.min(o,t.height-Re-n.height)),{left:r,top:s}}async function Od(e,n){let t=n.defaultView?.navigator.clipboard;if(t!==void 0)try{return await t.writeText(e),!0}catch{}return Nd(e,n)}function Nd(e,n){if(typeof n.execCommand!="function")return!1;let t=n.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-1000px",t.style.opacity="0",n.body.append(t);try{return t.select(),n.execCommand("copy")}catch{return!1}finally{t.remove()}}function ji(e,n){let t=e.defaultView;if(t===null)return()=>{};if(t.matchMedia?.("(hover: none)")?.matches===!0)return()=>{};let r=zi(e),o=null,i=null,a=null,s=null,l=null,p=null,d=()=>{p!==null&&(clearTimeout(p),p=null)},g=()=>{if(o!==null)return o;let E=e.createElement("div");E.className=ie,E.setAttribute("role","tooltip"),E.hidden=!0;let C=e.createElement("span");C.className=In;let b=e.createElement("button");return b.className=Ue,b.type="button",b.setAttribute("aria-label",n.translate("link.copyAria")),b.textContent=n.translate("link.copy"),b.addEventListener("click",A=>{A.preventDefault(),A.stopPropagation();let _=s?.href;_!==void 0&&Od(_,e).then(F=>{b.textContent=n.translate(F?"link.copied":"link.copyFailed"),l!==null&&clearTimeout(l),l=setTimeout(()=>{l=null,b.textContent=n.translate("link.copy")},Td)})}),E.append(C,b),e.body.append(E),o=E,i=C,a=b,E},m=E=>{let C=g(),b=E.getBoundingClientRect(),A=C.getBoundingClientRect(),_=Pd({left:b.left,top:b.top,right:b.right,bottom:b.bottom},{width:A.width,height:A.height},{width:t.innerWidth,height:t.innerHeight});C.style.left=`${_.left}px`,C.style.top=`${_.top}px`},y=()=>{s=null,d(),l!==null&&(clearTimeout(l),l=null),a!==null&&(a.textContent=n.translate("link.copy")),o!==null&&(o.hidden=!0)},u=(E,C)=>{let b=g();s={anchor:E,href:C},i!==null&&(i.textContent=C),b.hidden=!1,m(E)},f=E=>{if(!(E instanceof t.Element))return;let C=E.closest("a");if(C===null||C.closest(Ad)===null)return;let b=C.getAttribute("href");if(b!==null&&Id(b))return{anchor:C,href:b.trim()}},c=E=>o!==null&&E instanceof t.Node&&o.contains(E),h=E=>{if(c(E.target)){d();return}let C=f(E.target);C!==void 0&&(d(),u(C.anchor,C.href))},w=E=>{if(s===null)return;let C=E.relatedTarget;if(c(C)||C instanceof t.Node&&s.anchor.contains(C))return;let b=E.target;if(b instanceof t.Node){if(s.anchor.contains(b)){d(),p=setTimeout(()=>{p=null,y()},Ld);return}c(b)&&y()}},S=E=>{let C=f(E.target);C!==void 0&&u(C.anchor,C.href)},R=E=>{if(s===null)return;let C=E.relatedTarget;c(C)||C instanceof t.Node&&s.anchor.contains(C)||y()},L=E=>{E.key==="Escape"&&s!==null&&y()},M=E=>{c(E.target)||y()};return e.addEventListener("mouseover",h,!0),e.addEventListener("mouseout",w,!0),e.addEventListener("focusin",S,!0),e.addEventListener("focusout",R,!0),e.addEventListener("keydown",L,!0),e.addEventListener("scroll",M,!0),()=>{e.removeEventListener("mouseover",h,!0),e.removeEventListener("mouseout",w,!0),e.removeEventListener("focusin",S,!0),e.removeEventListener("focusout",R,!0),e.removeEventListener("keydown",L,!0),e.removeEventListener("scroll",M,!0),d(),l!==null&&(clearTimeout(l),l=null),o?.remove(),o=null,i=null,a=null,s=null,r()}}function Dt(e){let n=e.length;for(;n>1&&(e[n-1]==="/"||e[n-1]==="\\")&&!(n===3&&e[1]===":");)n-=1;return e.slice(0,n)}function Ki(e){if(e===void 0)return;let n=Dt(e.trim());if(n===""||n==="/"||/^[A-Za-z]:$/u.test(n))return;let t=Math.max(n.lastIndexOf("/"),n.lastIndexOf("\\")),r=n.slice(t+1);return r===""?void 0:r}function _d(e,n){let t=Dt(e.trim()),r=Dt(n.trim());return t===r?!0:(/^[A-Za-z]:|\\/u.test(t)||/^[A-Za-z]:|\\/u.test(r))&&t.toLowerCase()===r.toLowerCase()}function Vi(e){let n=e.cwd,t=Ki(n)===void 0?e.workspacePath:n,r=Ki(t);if(!(r===void 0||t===void 0))return e.home!==void 0&&e.home.trim()!==""&&_d(t,e.home)?"~":r}var Mt="dsh-better-session-repo",me="data-better-repo",he="data-better-rename",Yi=`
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
`;function Ft(e){if(e===void 0)return()=>{};if(e.getElementById(Mt)!==null)return()=>{};let n=e.createElement("style");return n.id=Mt,n.textContent=Yi,e.head.append(n),()=>{n.remove()}}var Dd="[data-conversation-header-corner]",Md='[class*="crumbCurrent"]';function Ji(e,n){let t=e.defaultView,r=e.documentElement,o=Ft(e),i,a,s,l,p=!1,d=()=>{a!==void 0&&(a.nav.removeAttribute(me),a.crumb?.removeAttribute(he),a=void 0)},g=()=>{if(i!==void 0&&i.isConnected)return i;let S=(e.querySelector(Dd)?.parentElement??null)?.querySelector("nav")??void 0;return i=S,S},m=()=>{if(p)return;let h=n.sessionId(),w=h===void 0?void 0:n.repoOf(h);if(w===void 0){d();return}let S=g();if(S===void 0){d();return}S.getAttribute(me)!==w&&S.setAttribute(me,w);let R=S.querySelector(Md);(a?.nav!==S||a.crumb!==R)&&(a?.crumb?.removeAttribute(he),R?.setAttribute(he,""),a={nav:S,crumb:R})},y=()=>{if(!(p||s!==void 0||l!==void 0)){if(t!==null&&typeof t.requestAnimationFrame=="function"){s=t.requestAnimationFrame(()=>{s=void 0,m()});return}l=setTimeout(()=>{l=void 0,m()},16)}},u=h=>{if(p||h.defaultPrevented||h.button!==0||h.metaKey||h.ctrlKey||h.shiftKey||h.altKey)return;let w=h.target;if(w===null||typeof w.closest!="function")return;let S=w.closest(`[${me}]`);if(S===null)return;let R=S.querySelector(`[${he}]`);if(R===null||!(w===R||R.contains(w)))return;let L=n.sessionId();if(L===void 0)return;h.preventDefault();let M=n.titleOf(L)??R.textContent??"";Promise.resolve(n.requestRename(L,M)).catch(()=>!1)},f;r!=null&&typeof MutationObserver=="function"&&(f=new MutationObserver(y),f.observe(r,{childList:!0,characterData:!0,subtree:!0})),e.addEventListener("click",u);let c=n.observe?.(y);return m(),()=>{p||(p=!0,f?.disconnect(),e.removeEventListener("click",u),c?.(),s!==void 0&&t!==null&&typeof t.cancelAnimationFrame=="function"&&t.cancelAnimationFrame(s),l!==void 0&&clearTimeout(l),s=void 0,l=void 0,d(),i=void 0,o())}}var Fd="session.rename",Hd="/rename";function Nn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}function On(e,n){if(!(e===null||typeof e!="object"))return e[n]}function Zi(e){if(e===null||typeof e!="object")return;let n=e;if(!(typeof n.getSnapshot!="function"&&typeof n.subscribe!="function"))return n}var Pn=e=>typeof e=="string"&&e!==""?e:void 0;function ea(e){let n=Zi(e);if(!(n===void 0||typeof n.getSnapshot!="function"))try{return n.getSnapshot()}catch{return}}function na(e){return On(Nn(e,"sessions"),"list")}function Xi(e){return On(Nn(e,"workspaces"),"list")}function Bd(e){return Pn(On(On(Nn(e,"remote"),"$host"),"home"))}function Qi(e,n){let r=ea(na(e))?.byId?.[n];return r??void 0}async function Wd(e,n,t){let r=Nn(e,"contextMenus");if(r===void 0||typeof r.resolve!="function")return!1;let o;try{o=r.resolve({kind:"session",value:{sessionId:n,displayTitle:t}})}catch{return!1}if(o===void 0)return!1;try{o.ready!==void 0&&o.ready!==null&&await o.ready;let i=o.source?.getSnapshot?.()??[],a=p=>p.disabled!==!0&&p.children===void 0,s=i.find(p=>p.commandId===Fd&&a(p))??i.find(p=>typeof p.id=="string"&&p.id.endsWith(Hd)&&a(p)),l=typeof s?.id=="string"?s.id:void 0;return l===void 0||typeof o.select!="function"?!1:(o.select(l),!0)}catch{return!1}finally{try{o.dispose?.()}catch{}}}function Ud(e){return{sessionId:()=>Ze(e),repoOf:n=>{let t=Qi(e,n),o=ea(Xi(e))?.items?.find(i=>Array.isArray(i.sessionIds)&&i.sessionIds.includes(n));return Vi({cwd:Pn(t?.cwd),workspacePath:Pn(o?.path),home:Bd(e)})},titleOf:n=>Pn(Qi(e,n)?.displayTitle),requestRename:(n,t)=>Wd(e,n,t),observe:n=>{let t=[];for(let r of[na(e),Xi(e)]){let o=Zi(r);if(!(o===void 0||typeof o.subscribe!="function"))try{let i=o.subscribe(n);typeof i=="function"&&t.push(i)}catch{}}return()=>{for(let r of t.splice(0))r()}}}}function ta(e,n){return Ji(n,Ud(e))}function Gd(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}async function ra(e,n){let t=e.sessions?.binding?.(n)?.session,r=t?.prompt;if(typeof r!="function")throw new Error("\u8FD9\u4E2A\u5BBF\u4E3B\u7684\u4F1A\u8BDD\u4E0D\u652F\u6301\u53D1\u9001\u6D88\u606F");let o=await r.call(t,[{type:"text",text:Rn}],"queue");if(Gd(o))throw new Error("\u7EE7\u7EED\u6D88\u606F\u6CA1\u6709\u88AB\u5BBF\u4E3B\u63A5\u53D7")}var rn=require("react");function $d(e){let n=e.name.trim();return n===""?e.id:n}function Ht(e,n){if(e===void 0)return{model:n};let t=$d(e.group),r=e.model.name.trim();return r===""?{model:t}:{provider:t,model:r}}function oa(e,n){let t=Ht(e,n);return t.provider===void 0?t.model:`${t.provider} ${t.model}`}function zd(e){return typeof e=="string"?e:e.en??""}function _n(e,n){if(e!==void 0)try{return e(n)}catch{}return zd(n)}var j=require("react/jsx-runtime"),qd="@deepseek-ai/dsh-client-ui-model-selection/ModelSelect.module.css";function jd(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${qd}"]`)?.textContent??"",r=a=>new RegExp(`\\.(\\w+_${a})\\{`,"u").exec(t)?.[1],o={root:r("root"),trigger:r("trigger"),triggerIcon:r("triggerIcon"),triggerLabel:r("triggerLabel"),triggerEffort:r("triggerEffort"),chevron:r("chevron")};for(let a of Object.values(o))if(a===void 0)return;let i=r("badge");return{...o,...i===void 0?{}:{badge:i}}}function ia(e){let n=hn(e.load),t=jd(e.document);function r(o){let i=e.native();return o.available===!1||i===void 0||t===void 0?i===void 0?null:(0,j.jsx)(i,{...o}):(0,j.jsx)(Kd,{props:o,primitives:n,openPicker:e.openPicker,translate:e.translate,classes:t})}return r}function Kd({props:e,primitives:n,openPicker:t,translate:r,classes:o}){let{directory:i,t:a,sessionId:s,locked:l,resolveText:p}=e,d=Vd(i),g=a??r(),m=d?.current??null,y=m===null&&d?.status==="loading",u=Yd(d,m),f=g?.("trigger.fallback")??"",c=oa(u,f),h=Ht(u,f),w=Jd(u,p),S=y?g?.("trigger.loading")??"":c,R=Xd(d,m,u,g),L=R===void 0?S:`${S} \xB7 ${R}`,M=y?g?.("trigger.loading")??"":m===null?g?.("trigger.selectAria")??"":R===void 0?g?.("trigger.aria",{model:S})??"":g?.("trigger.ariaEffort",{model:S,effort:R})??"",E=()=>{t(s)},C=n.IconDataOutlineRegular,b=n.IconChevronDownOutlineRegular,A=n.Tag,_=o.badge;return(0,j.jsx)("div",{className:o.root,"data-dsh-better-seat":"",children:(0,j.jsxs)("button",{type:"button",className:o.trigger,"aria-label":M,"aria-haspopup":"dialog","aria-expanded":"false",title:L,disabled:l,onClick:E,children:[C===void 0?null:(0,j.jsx)(C,{className:o.triggerIcon,size:16}),(0,j.jsx)("span",{className:o.triggerLabel,"data-provider-id":m?.provider,"data-model-id":m?.model,children:y?S:(0,j.jsxs)(j.Fragment,{children:[h.provider===void 0?null:`${h.provider} `,w===void 0||_===void 0||A===void 0?null:(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(A,{className:_,tone:w.tone,children:w.text})," "]}),h.model]})}),R!==void 0&&(0,j.jsx)("span",{className:o.triggerEffort,children:R}),b===void 0?null:(0,j.jsx)(b,{className:o.chevron})]})})}function Vd(e){let n=(0,rn.useCallback)(r=>e===void 0?()=>{}:e.subscribe(r),[e]),t=(0,rn.useCallback)(()=>e?.getSnapshot(),[e]);return(0,rn.useSyncExternalStore)(n,t)}function Yd(e,n){if(!(e===void 0||n===null||n===void 0)){for(let t of e.groups)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return{group:t,model:r}}}}function Jd(e,n){let t=e?.model.badge;if(t===void 0)return;let r=_n(n,t.text);if(r!=="")return{text:r,tone:t.tone}}function Xd(e,n,t,r){if(e===void 0||n===null||n===void 0)return;let o=t?.model.reasoning,i=n.reasoningEffort??o?.defaultEffort;return t===void 0?e.retainedEffort:o===void 0||i===void 0?void 0:o.efforts?.find(s=>s.id===i)?.name??i}function aa(e){let r=e?.live?.contributions?.get("model")?.ui;return r==null?void 0:r.kind==="popupSelect"?r:void 0}function sa(e){return{sessionId:e}}function la(){return{via:"enter",token:""}}var Bt="conversation.view",Wt="settings.section",ca="tabs";var de="chat",fa="dsh-better.tabs",on="[data-conversation-tabs]";function pa(e,n){if(typeof e=="string"&&e!=="")return e;if(typeof e=="function")try{let t=e();if(typeof t=="string"&&t!=="")return t}catch{}return n}function Dn(e){let n=[],t=new Set;for(let r of e)typeof r!="string"||r===""||r===de||t.has(r)||(t.add(r),n.push(r));return n}function Qd(e){if(e===void 0)return{hidden:new Set,order:[]};let n;try{n=e.getItem(fa)}catch{return{hidden:new Set,order:[]}}if(n===null||n==="")return{hidden:new Set,order:[]};try{let t=JSON.parse(n);if(Array.isArray(t))return{hidden:new Set(Dn(t)),order:[]};if(t===null||typeof t!="object")return{hidden:new Set,order:[]};let r=t;return{hidden:new Set(Dn(Array.isArray(r.hidden)?r.hidden:[])),order:Dn(Array.isArray(r.order)?r.order:[])}}catch{return{hidden:new Set,order:[]}}}function da(e,n){if(e===void 0)return;let t={version:2,hidden:[...n.hidden].sort(),order:[...n.order]};try{e.setItem(fa,JSON.stringify(t))}catch{}}function Zd(e,n){let t=[],r=new Set;for(let a of e){let s=a.options.id;s===void 0||s===de||r.has(s)||(r.add(s),t.push(s))}let o=n.filter(a=>r.has(a)),i=t.filter(a=>!n.includes(a));return[...o,...i]}function ga(e,n){let t=[],r=new Map;for(let o of e){let i=o.options.id;i===void 0||i===de||r.has(i)||r.set(i,pa(o.options.label,i))}for(let o of Zd(e,n.order)){let i=r.get(o);i!==void 0&&t.push({id:o,label:i,enabled:!n.hidden.has(o)})}return t}function Ut(e){let n=new Map,t=2;for(let r of e)r.enabled&&(n.set(r.id,t),t+=1);return n}function eu(e){let n=[],t=new Set;for(let r of e){let o=r.options.id;o===void 0||o===de||t.has(o)||(t.add(o),n.push({id:o,label:pa(r.options.label,o)}))}return n}function nu(e,n,t){let r=new Set;for(let o of eu(e)){if(!n.has(o.id)||o.label==="")continue;t.filter(a=>a.label===o.label).length===1&&r.add(o.label)}return t.map(o=>r.has(o.label))}function tu(e,n,t){let r=ga(e,n),o=Ut(r),i=t[0]?.label,a=new Map;for(let s of t)a.set(s.label,(a.get(s.label)??0)+1);for(let s of r){if((a.get(s.label)??0)>1)return t.map(()=>null);if(i!==void 0&&s.label===i)return t.map(()=>null)}return t.map(s=>{let l=r.find(p=>p.label===s.label);return l===void 0?null:o.get(l.id)??null})}function ru(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]===void 0||n[r]===null?"":String(n[r]);i!==o.order&&(o.setOrder(i),t=!0)}return t}function ou(e,n){for(let t of e)if(n!==null&&(t.target===n||n.contains?.(t.target)===!0)||ua(t.addedNodes,n)||ua(t.removedNodes,n))return!0;return!1}function ua(e,n){if(e===void 0)return!1;for(let t=0;t<e.length;t+=1){let r=e[t];if(r!==void 0&&(r.matches?.(on)===!0||r.querySelector?.(on)!=null||n!==null&&r.contains?.(n)===!0))return!0}return!1}function iu(e){let n=e.querySelector(on);if(n===null||typeof n!="object")return;let r=n.querySelectorAll?.(":scope > button[role='tab']");if(r===void 0)return;let o=[];for(let i=0;i<r.length;i+=1){let a=r[i];a!==void 0&&o.push({label:au(a),hidden:a.hasAttribute(Mn),order:a.style?.order??"",mark:s=>{s?a.setAttribute(Mn,""):a.removeAttribute(Mn)},setOrder:s=>{a.style!==void 0&&(a.style.order=s)}})}return o}function au(e){return(e.querySelector?.("[class*='tabLabel']")?.textContent??e.textContent??"").trim()}function su(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]??!1;i!==o.hidden&&(o.mark(i),t=!0)}return t}function ma(e){let{ledger:n,storage:t}=e,r=e.readButtons??iu,o=e.watch??uu,i=Qd(t),a={hidden:new Set(i.hidden),order:[...i.order]},s=new Set,l,p=()=>{for(let g of[...s])g()},d=30;return{rows:()=>ga(n.entriesOfSlot(Bt),a),setEnabled(g,m){if(g===de)return!1;let y=a.hidden.has(g);return m===!y?!1:(m?a.hidden.delete(g):a.hidden.add(g),da(t,a),l?.(),p(),!0)},setOrder(g){let m=Dn(g);return m.length===a.order.length&&m.every((u,f)=>a.order[f]===u)?!1:(a.order=m,da(t,a),l?.(),p(),!0)},subscribe(g){return s.add(g),()=>{s.delete(g)}},attach(g){let m=g.createElement("style");m.dataset.plugin="dsh-better",m.dataset.pluginCss=lu,m.textContent=du,g.head.append(m);let y=g.defaultView?.requestAnimationFrame?.bind(g.defaultView),u=g.defaultView?.cancelAnimationFrame?.bind(g.defaultView),f=y===void 0?0:d,c,h=()=>{let R=n.entriesOfSlot(Bt),L=r(g);if(L===void 0||L.length===0){f>0&&y!==void 0&&(f-=1,c=y(()=>h()));return}f=d,c=void 0,su(L,nu(R,a.hidden,L)),ru(L,tu(R,a,L))},w=n.subscribe(Bt,h),S=o(g,h);return l=h,h(),()=>{w(),S(),l=void 0,c!==void 0&&u?.(c),m.remove()}}}}var lu="dsh-better/strip.css",Mn="data-dsh-better-tab-hidden",du=`${on} > button[${Mn}] { display: none; }`;function uu(e,n){let t=e.defaultView?.MutationObserver,r=e.documentElement;if(t===void 0||r===void 0)return()=>{};let o=new t(i=>{let a=e.querySelector(on);ou(i,a!==null&&typeof a=="object"?a:null)&&n()});return o.observe(r,{childList:!0,subtree:!0}),()=>o.disconnect()}var Ge="data-dsh-better-tabs-row",cu="data-dsh-better-tabs-fixed",fu="data-dsh-better-tabs-dragging",pu=`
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
`,ha="dsh-better/tabs.css";function ya(e){let n=`style[data-plugin-css=${JSON.stringify(ha)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=ha,t.textContent=pu,e.head.append(t),()=>t.remove()}function ba(e){let n;return e.React.createElement("section",{"data-dsh-better-tabs":"",ref:t=>{if(n?.(),n=void 0,t===null)return;let r=()=>{wa(t,e)};r(),n=e.controller.subscribe(r)}})}function wa(e,n){let t=e.ownerDocument,{controller:r,copy:o}=n;e.replaceChildren();let i=t.createElement("h2");i.setAttribute("data-dsh-better-tabs-heading",""),i.textContent=o.heading,e.append(i),e.append(gu(t,o));let a=r.rows(),s=Ut(a),l=null,p=!1;for(let d of a)e.append(mu(t,n,d,s.get(d.id),{dragStart:()=>{l=d.id,p=!1},dragOver:g=>{l!==null&&(g.preventDefault(),l!==d.id&&hu(e,l,d.id,yu(g,Gt(e,d.id)))&&(p=!0))},drop:g=>{g.preventDefault()},dragEnd:()=>{l=null,p&&r.setOrder(bu(e)),wa(e,n)}}));if(a.length===0){let d=t.createElement("p");d.setAttribute("data-dsh-better-tabs-empty",""),d.textContent=o.empty,e.append(d)}}function gu(e,n){let t=e.createElement("div");t.setAttribute(Ge,de),t.setAttribute(cu,""),t.append(va(e,1,n.chatLabel));let r=e.createElement("span");return r.setAttribute("data-dsh-better-tabs-note",""),r.textContent=n.chatNote,t.append(r),t}function mu(e,n,t,r,o){let i=e.createElement("label");i.setAttribute(Ge,t.id),i.setAttribute("draggable","true"),i.append(va(e,r,t.label));let a=e.createElement("input");return a.setAttribute("data-dsh-better-tabs-check",t.id),a.type="checkbox",a.checked=t.enabled,a.setAttribute("aria-label",n.copy.checkboxLabel(t.label,t.enabled)),a.addEventListener("change",()=>{n.controller.setEnabled(t.id,a.checked)}),i.append(a),i.addEventListener("dragstart",s=>{s.dataTransfer?.setData("text/plain",t.id),i.setAttribute(fu,""),o.dragStart()}),i.addEventListener("dragover",s=>o.dragOver(s)),i.addEventListener("drop",s=>o.drop(s)),i.addEventListener("dragend",()=>o.dragEnd()),i}function va(e,n,t){let r=e.createElement("span");if(r.setAttribute("data-dsh-better-tabs-lead",""),n!==void 0){let i=e.createElement("span");i.setAttribute("data-dsh-better-tabs-pos",""),i.textContent=String(n),r.append(i)}let o=e.createElement("span");return o.setAttribute("data-dsh-better-tabs-name",""),o.textContent=t,r.append(o),r}function Gt(e,n){for(let t of e.querySelectorAll(`[${Ge}]`))if(t.getAttribute(Ge)===n)return t;return null}function hu(e,n,t,r){let o=Gt(e,n),i=Gt(e,t);if(o===null||i===null)return!1;let a=o.parentElement;if(a===null)return!1;let s=r?i:i.nextSibling;return s===o?!1:(a.insertBefore(o,s),!0)}function yu(e,n){if(n===null||typeof e.clientY!="number")return!0;let t=n.getBoundingClientRect();return t==null?!0:e.clientY<t.top+t.height/2}function bu(e){let n=[];for(let t of e.querySelectorAll(`[${Ge}]`)){if(t.getAttribute("draggable")!=="true")continue;let r=t.getAttribute(Ge);r!==null&&r!==de&&n.push(r)}return n}var ue="conversation.input.overlay",Sa="settings.section",xu="aliases",ku=56,Eu="layout",Cu=57,Ru="input",Tu=58,Lu="alias-watcher",xa=50,Au="skill-enhancer",ka=xa+1,Iu="dsh-better:ime-switch-watcher",Pu=ka+1,$t="conversation.input.model",zt="conversation.input.attachments",Ou=-50,Nu=-60,Ea="command-popup",_u=-100,B="better",Du="/better/api/skill-profile",Mu=5e3,Bn=null;function Ca(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){if(o.options.id!==Ea)continue;let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}var Ra={name:"dsh-better",inject:["slots","sessions","commandUi","conversation","locale","modelDirectories","remote","remote.session"],apply(e){let n=globalThis.document;e.effect(()=>e.locale.register(B,yo),"dsh-better: locale"),e.effect(()=>wo(n),"dsh-better: effort badge stylesheet"),e.effect(()=>pi(n),"dsh-better: compaction count stylesheet"),e.effect(()=>Ci(n),"dsh-better: continue button stylesheet"),e.effect(()=>n===void 0?()=>{}:ji(n,{translate:qt(e)}),"dsh-better: link address panel"),e.effect(()=>Ni(n),"dsh-better: image attachment stylesheet"),e.effect(()=>Gi(e,{translate:qt(e),currentSessionId:()=>Ze(e),openPath:u=>Vu(e,u)}),"dsh-better: image reference"),e.effect(()=>Ii(n),"dsh-better: settings panel surface"),e.effect(()=>n===void 0?()=>{}:ta(e,n),"dsh-better: session title repository");let t=Vt(ye()),r=qt(e),o={open:!1};e.effect(()=>{let u=ye(),f=bn(u);e.inject?.(["layout"],w=>{Io(w,f)});let h=(n===void 0?void 0:Po({document:n,storage:u}))?.attach();return()=>{h?.()}},"dsh-better: panel width memory"),e.effect(()=>{if(n===void 0||globalThis.window===void 0)return()=>{};let u,f=!1,c=e.inject?.(["layout"],h=>{let w=h.layout;if(w==null||typeof w.openRightbar!="function"||typeof w.closeRightbar!="function")return;let S=Ko({layout:w,window:globalThis.window,document:n,storage:ye(),desktop:globalThis.dshDesktop?.protocolVersion===1}),R=si({layout:w,document:n,storage:ye()}),L=()=>{R(),S()};f?L():u=L});return()=>{f=!0,u?.(),u=void 0,typeof c=="function"&&c()}},"dsh-better: right panel presentation"),e.effect(()=>n===void 0?()=>{}:ui(n),"dsh-better: floating composer clearance"),e.effect(()=>e.slots.inject(yt,()=>e.slots.register({name:yt,id:hi,order:-1,locale:B},gi)),"dsh-better: compaction count");let i;e.inject?.(["remote"],u=>{i=u,u.effect(()=>()=>{i=void 0},"dsh-better: schedule remote reader")});let a=()=>{let u=i?.remote?.schedule;return typeof u?.create=="function"?u:void 0},s=()=>{let u=e.locale.bind?.(B)?.("continue.taskTitle")?.trim();return u!==void 0&&u!==""?u:"\u7EE7\u7EED\u4EFB\u52A1 / Resume this conversation"};e.effect(()=>e.slots.inject(wt,()=>Hn(e.slots,{name:wt,id:yi,order:20,locale:B,inject:(u,...f)=>({submitContinue:c=>ra(e,c),get scheduleContinue(){if(a()!==void 0)return(c,h)=>{let w=a();return w===void 0?Promise.reject(new Error("schedule remote unavailable")):ki(w,c,h,s())}},retryAfterSeconds:zu(f[0])})},Li)),"dsh-better: continue button"),e.effect(()=>e.slots.inject(ue,()=>{let u={},c=ro({load:Bn,native:()=>Ca(e.slots.entries(ue),u.component),document:n});return u.component=c,e.slots.register({name:ue,id:Ea,priority:_u,locale:B,inject:h=>{let w=Gu(e,h);return{popup:Uu(e,h),catalog:w?.groups,current:w?.current??null,selectModel:S=>e.modelDirectories?.directoryFor?.(h)?.select?.(S)}}},c)}),"dsh-better: /model provider search"),e.effect(()=>e.slots.inject($t,()=>{let u={},c=ia({load:Bn,native:()=>jt(e.slots.entries($t),u.component),openPicker:h=>Bu(e,h),translate:()=>Wu(e),document:n});return u.component=c,e.slots.register({name:$t,priority:Ou,locale:B,inject:h=>{let w=e.modelDirectories?.directoryFor?.(h),S=e.locale.resolveText;return{sessionId:h,available:!0,directory:w?.store,load:()=>{w?.load?.()},select:R=>w?.select?.(R),resolveText:R=>_n(S?.bind(e.locale),R),renderSlot:(R,L,M)=>M?.fallback??null}}},c)}),"dsh-better: composer model trigger");let l;e.inject?.(["remote.workspaceFiles"],u=>{l=u["remote.workspaceFiles"],u.effect(()=>()=>{l=void 0},"dsh-better: workspace file reader")}),e.effect(()=>e.slots.inject(zt,()=>{let u={},c=uo({native:()=>jt(e.slots.entries(zt),u.component),pathOf:$u,reader:()=>l,translate:()=>e.locale.bind?.(B)});return u.component=c,e.slots.register({name:zt,priority:Nu,locale:B,inject:h=>({sessionId:h,readFileDrag:Fu(e),phase:()=>Hu(e,h)?.getSnapshot().phase})},c)}),"dsh-better: composer attachment selection");let p;e.inject?.(["inputTriggers"],u=>{p=u.inputTriggers,u.effect(()=>()=>{p=void 0},"dsh-better: alias trigger service"),u.effect(()=>u.inputTriggers.registerSource(or({config:()=>t.getSnapshot(),translate:r,bareMenuOpen:()=>o.open,routeCommand:(f,c)=>Yu(e,c)})),"dsh-better: alias slash source")}),e.effect(()=>e.slots.inject(ue,()=>{let u=dr({store:t,bareMenuOpen:o,inputStoreFor:f=>{let c=e.sessions.scope?.(f);if(!(c===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(c)?.state}catch{return}},controllerFor:f=>{let c=e.sessions.scope?.(f);if(c===void 0)return;let h=Te(e,"inputTriggers")??p;if(h!==void 0)try{return h.sessionOf(c)}catch{return}}});return Hn(e.slots,{name:ue,id:Lu,order:xa,inject:f=>({sessionId:f})},u)}),"dsh-better: alias selector watcher");let d=hr({notify:gr,doc:n,win:globalThis.window});e.effect(()=>d.attach(),"dsh-better: ime round restore points");let g=mr({notify:u=>d.begin(u),enabled:()=>qn(ye()).enabled,isOpen:()=>d.isOpen()});e.effect(()=>e.slots.inject(ue,()=>{let u=yr({gate:g,closeRound:f=>d.close(f),settleRound:f=>d.settle(f),touchRound:f=>d.touch(f),inputStoreFor:f=>{let c=e.sessions.scope?.(f);if(!(c===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(c)?.state}catch{return}},controllerFor:f=>{let c=e.sessions.scope?.(f);if(c===void 0)return;let h=Te(e,"inputTriggers")??p;if(h!==void 0)try{return h.sessionOf(c)}catch{return}}});return Hn(e.slots,{name:ue,id:Iu,order:Pu,inject:f=>({sessionId:f})},u)}),"dsh-better: ime switch watcher"),e.effect(()=>$r(n),"dsh-better: skill enhancer stylesheet");let m=qu(e);e.effect(()=>e.slots.inject(ue,()=>{let u=Ur({scopeFor:f=>e.sessions.scope?.(f),inputStoreFor:f=>{let c=e.sessions.scope?.(f);if(!(c===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(c)?.state}catch{return}},actionsFor:f=>{let c=e.sessions.scope?.(f);if(!(c===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(c)}catch{return}},skillNamesFor:m.names,loadProfile:async(f,c)=>ju(e,f,c,await m.pathOf(f,c)),loadUsage:(f,c)=>Ta(e,f,c),translate:r,document:n});return Hn(e.slots,{name:ue,id:Au,order:ka,inject:f=>({sessionId:f})},u)}),"dsh-better: skill enhancer"),e.effect(()=>e.slots.inject(Sa,()=>{let u=n===void 0?void 0:ar(n),f=rr({store:t,translate:r}),c=Fn(e.slots,{name:Sa,id:xu,order:ku,label:()=>e.locale.bind?.(B)?.("alias.nav")??"Skill aliases",locale:B},f);return()=>{c(),u?.()}}),"dsh-better: alias settings page");let y=ma({ledger:Ku(e.slots),storage:ye()});e.effect(()=>e.slots.inject(Wt,()=>{let u=globalThis.document,f=u===void 0?void 0:ya(u),c=Fn(e.slots,{name:Wt,id:ca,order:55,label:()=>e.locale.bind?.(B)?.("tabs.nav")??"Tabs"},()=>{let h=Ju(Bn);return h===null?null:ba({React:h,controller:y,copy:Xu(e)})});return()=>{c(),f?.()}}),"dsh-better: tab management"),e.effect(()=>y.attach(n),"dsh-better: tab visibility"),e.effect(()=>e.slots.inject("settings.section",()=>{let u=ye(),f=n===void 0?void 0:Ho(n),c=Fn(e.slots,{name:"settings.section",id:Eu,order:Cu,label:()=>e.locale.bind?.(B)?.("layout.nav")??"Layout",locale:B},()=>Fo({float:()=>xe(u),saveFloat:h=>ei(u,h),dismiss:()=>xn(u),saveDismiss:h=>Jo(u,h),grow:()=>wn(u),saveGrow:h=>No(u,h),translate:r}));return()=>{c(),f?.()}}),"dsh-better: layout settings page"),e.effect(()=>e.slots.inject("settings.section",()=>{let u=ye(),f=n===void 0?void 0:Go(n),c=Fn(e.slots,{name:"settings.section",id:Ru,order:Tu,label:()=>e.locale.bind?.(B)?.("input.nav")??"Input",locale:B},()=>Uo({enabled:qn(u).enabled,saveEnabled:h=>cr(u,{enabled:h}),translate:r}));return()=>{c(),f?.()}}),"dsh-better: input settings page"),e.inject?.(["shortcuts"],u=>{u.effect(()=>go(u.shortcuts,{currentSessionId:()=>Ze(e),composerMounted:()=>fo(n),focusComposer:f=>po(e,f)},()=>e.locale.bind?.(B)?.(Qe)??"Focus message input",f=>console.warn(`dsh-better: focus command not registered (${f})`)),"dsh-better: focus composer shortcut"),u.effect(()=>ho(u.shortcuts,()=>globalThis.location.reload(),()=>mo(e.locale.bind?.(B)),f=>console.warn(`dsh-better: reload command not registered (${f})`)),"dsh-better: reload page shortcut")})}};function Fu(e){return n=>Te(e,"fileDrag")?.read?.(n)}function Hu(e,n){if(n===void 0)return;let t=e.sessions.scope?.(n);if(!(t===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(t)?.state}catch{return}}function jt(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}function Bu(e,n){if(n===void 0)return!1;let t=aa(e.commandUi);if(t===void 0)return!1;let r=e.sessions.scope?.(n);if(r===void 0)return!1;let o=e.commandUi.popupFor?.(r);return o===void 0||typeof o.open!="function"?!1:(o.open("model",t,sa(n),la()),!0)}function Wu(e){return e.locale?.bind?.(B)}function Uu(e,n){let t=e.sessions.scope?.(n);if(t!==void 0)return e.commandUi.popupFor?.(t)}function Gu(e,n){return e.modelDirectories?.directoryFor?.(n)?.store.getSnapshot()}function $u(e){let n=globalThis.__DSH_HOST_PATHS__;if(n?.pathFor===void 0)return"";try{let t=n.pathFor(e);return typeof t=="string"?t:""}catch{return""}}function Fn(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function $e(e){return typeof e=="object"&&e!==null?e:void 0}function zu(e){let n=$e(e);if(n===void 0)return null;let t=$e(n.turn)??n,r=$e(t.end),o=$e(r?.data),i=$e(o?.reason),s=$e(i?.error)?.providerRetryAfterMs;return typeof s!="number"||!Number.isFinite(s)||s<=0?null:Tn({reason:{error:{providerRetryAfterMs:s}}})}function Hn(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function qu(e){let n=new Map,t=new Map,r=async o=>{let i=n.get(o);if(i!==void 0)return i;let a=t.get(o);if(a!==void 0&&Date.now()-a<Mu)return;let s=Te(e,"remote.skills");if(s!==void 0)try{let l=await s.list({sessionId:o});if(!l.ok){t.set(o,Date.now());return}let p=new Map(l.value.skills.map(d=>[d.name,d]));return n.set(o,p),t.delete(o),p}catch{t.set(o,Date.now());return}};return{names:async o=>new Set((await r(o))?.keys()??[]),pathOf:async(o,i)=>(await r(o))?.get(i)?.path}}async function ju(e,n,t,r){let o=`?sessionId=${encodeURIComponent(n)}&name=${encodeURIComponent(t)}`+(r===void 0?"":`&path=${encodeURIComponent(r)}`);try{let i=await fetch(`${Du}${o}`,{headers:{accept:"application/json"}});return i.ok?await i.json():void 0}catch{return}}function Ta(e,n,t){let r=e.sessions.list??Te(e,"sessions.list");try{let o=r?.getSnapshot?.(),i=g=>{let y=o?.projectionsBySession?.[g]?.values?.skillUsage;if(typeof y!="object"||y===null)return;let u=y.counts;return typeof u=="object"&&u!==null?u:void 0},a=i(n)?.[t],s=typeof a=="number"&&Number.isFinite(a)?a:0,l=o?.byId?.[n]?.cwd;if(typeof l!="string"||l==="")return{session:s};let p=Object.keys(o?.byId??{}).map(g=>{let m=i(g),y=o?.byId?.[g]?.cwd;return{...typeof y=="string"?{cwd:y}:{},...m===void 0?{}:{usage:m}}}),d=zr(p,l,t);return d===void 0?{session:s}:{session:s,workspace:d}}catch{return{session:0}}}function Ku(e){return{entriesOfSlot:n=>(e.entriesOfSlot??e.entries).call(e,n),subscribe:(n,t)=>e.subscribe?.(n,t)??(()=>{})}}function Vu(e,n){let t=Te(e,"sidebarRight");if(t===void 0||typeof t.openResource!="function")return!1;try{return t.openResource(Pt(n)),!0}catch{return!1}}function ye(){try{return globalThis.localStorage}catch{return}}function Te(e,n){try{return typeof e.get=="function"?e.get(n):e[n]}catch{return}}function Yu(e,n){let t=n.session?.sessionId;if(t===void 0)return;let r=e.sessions.scope?.(t);if(r===void 0)return;let o=Te(e,"inputTriggers");if(o!==void 0)try{let i=o.sessionOf(r),a=e.conversation?.input?.for?.(r)?.state,s=0,l=()=>{let p=a?.getSnapshot();if(!(p===void 0||p.draft.trim()===""||!p.draft.startsWith("/"))){try{let d=p.draft.trimStart().split(/\s/u)[0]??"";if(!d.startsWith("/")||(i.track?.(d,d.length,{tier:"plain"},p.draftRev),i.onSpace?.()===!0))return;i.dismiss?.()}catch{}s+=1,s<4&&setTimeout(l,25)}};setTimeout(l,0)}catch{}}function qt(e){return(n,t)=>{try{return e.locale.bind?.(B)?.(n,t)??n}catch{return n}}}function Ju(e){if(e===null)return null;try{let n=e("react");if(typeof n!="object"||n===null)return null;let t=n;return typeof t.createElement=="function"?t:null}catch{return null}}function Xu(e){let n=e.locale.bind?.(B),t=(r,o)=>n?.(r)??o;return{heading:t("tabs.heading","Tabs"),chatLabel:t("tabs.chat","Chat"),chatNote:t("tabs.chatNote","Pinned to the front of the tab bar"),empty:t("tabs.empty","No plugin has registered a conversation tab yet."),checkboxLabel:(r,o)=>t(o?"tabs.hide":"tabs.show","{label}").replace("{label}",r)}}function Qu(e){Bn=e}var Zu=Ra;

    // Hand the loader's `require` to the module's `boot` export before the
    // plugin mounts. Read from `module.exports` rather than the default export:
    // esbuild emits named exports there and the plugin object separately, so the
    // default export alone never carries `boot`.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
