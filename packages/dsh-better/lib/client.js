window.__ModuleLoader__.load({
  id: "dsh-better",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var Dn=Object.defineProperty;var aa=Object.getOwnPropertyDescriptor;var sa=Object.getOwnPropertyNames;var la=Object.prototype.hasOwnProperty;var da=(e,n)=>{for(var t in n)Dn(e,t,{get:n[t],enumerable:!0})},ua=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of sa(n))!la.call(e,o)&&o!==t&&Dn(e,o,{get:()=>n[o],enumerable:!(r=aa(n,o))||r.enumerable});return e};var ca=e=>ua(Dn({},"__esModule",{value:!0}),e);var du={};da(du,{boot:()=>su,clientPlugin:()=>oa,default:()=>lu,findShadowed:()=>ra,findShadowedSingle:()=>_t,readSkillUsage:()=>ia});module.exports=ca(du);var on=require("react");var Mt="dsh-better.skill-aliases";var Pe=Object.freeze({prefix:!0,rows:Object.freeze([])});function fa(e,n){if(e!==void 0)try{e.setItem(Mt,JSON.stringify({v:1,prefix:n.prefix,rows:n.rows}))}catch{}}function rn(e,n){return typeof e=="string"?e:n}function pa(e,n){if(typeof e!="object"||e===null||Array.isArray(e))return;let t=e;if(!(typeof t.keyword!="string"&&typeof t.target!="string"&&typeof t.params!="string"))return{id:rn(t.id,`alias-${n}`)||`alias-${n}`,keyword:rn(t.keyword,""),target:rn(t.target,""),params:rn(t.params,"")}}function ga(e){if(typeof e!="object"||e===null||Array.isArray(e))return Pe;let n=e,t=typeof n.prefix=="boolean"?n.prefix:Pe.prefix,r=Array.isArray(n.rows)?n.rows:[],o=[],i=new Set;for(let[a,s]of r.slice(0,200).entries()){let l=pa(s,a);if(l===void 0)continue;let c=l.id,u=0;for(;i.has(c);)u+=1,c=`alias-${a}-${u}`;i.add(c),o.push({...l,id:c})}return{prefix:t,rows:o}}function ma(e){if(e===void 0)return Pe;let n;try{n=e.getItem(Mt)}catch{return Pe}if(n===null||n==="")return Pe;try{return ga(JSON.parse(n))}catch{return Pe}}function ha(){let e=globalThis.crypto;return e?.randomUUID!==void 0?e.randomUUID():`alias-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function Ft(e,n=ha){let t=ma(e),r=new Set,o=i=>{t=i;for(let a of[...r])try{a()}catch(s){console.error("[dsh-better] alias store listener failed:",s)}fa(e,i)};return{getSnapshot:()=>t,subscribe(i){return r.add(i),()=>{r.delete(i)}},setPrefix(i){t.prefix!==i&&o({...t,prefix:i})},addRow(){let i=n();return o({...t,rows:[...t.rows,{id:i,keyword:"",target:"",params:""}]}),i},updateRow(i,a){let s=!1,l=t.rows.map(c=>{if(c.id!==i)return c;let u={...c,...a,id:c.id};return s=u.keyword!==c.keyword||u.target!==c.target||u.params!==c.params,u});s&&o({...t,rows:l})},removeRow(i){let a=t.rows.filter(s=>s.id!==i);a.length!==t.rows.length&&o({...t,rows:a})}}}function Wt(e){return e.keyword.trim()!==""&&e.target.trim()!==""}function Ht(e){return e.keyword.trim().replace(/^\/+/,"").toLowerCase()}function Bt(e,n){let t=n.trim().replace(/^\/+/,"").toLowerCase();return t===""?[]:e.rows.filter(r=>Wt(r)&&Ht(r)===t)}function Gt(e,n,t=!1){let r=n.trim().replace(/^\/+/,"").toLowerCase(),o=e.rows.filter(Wt);if(r==="")return t?o:[];let i=[],a=[],s=[];for(let l of o){let c=Ht(l);c===r?i.push(l):c.startsWith(r)?a.push(l):c.includes(r)&&s.push(l)}return[...i,...a,...s]}function Ut(e){let n=e.target.trim().replace(/^\/+/,"");if(n==="")return"";let t=e.params.trim();return t===""?`/${n} `:`/${n} ${t} `}function $t(e,n){let t=/^\/([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=Bt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function zt(e,n){let t=/^([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=Bt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function qt(e){if(e.keyword.trim()==="")return"keyword";if(e.target.trim()==="")return"target";if(/\s/.test(e.keyword.trim()))return"keyword"}var O=require("react/jsx-runtime");function ya(e){let{row:n,store:t,t:r}=e,o=qt(n);return(0,O.jsxs)("tr",{"data-testid":"alias-row","data-row-id":n.id,"data-incomplete":o===void 0?void 0:"",children:[(0,O.jsx)("td",{children:(0,O.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-keyword",value:n.keyword,placeholder:"wf",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.keyword"),ref:i=>{i!==null&&e.focus&&(i.focus(),e.clearFocus())},onChange:i=>t.updateRow(n.id,{keyword:i.target.value})})}),(0,O.jsx)("td",{children:(0,O.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-target",value:n.target,placeholder:"flow-workflow",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.target"),onChange:i=>t.updateRow(n.id,{target:i.target.value})})}),(0,O.jsx)("td",{children:(0,O.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-params",value:n.params,placeholder:r("alias.table.paramsPlaceholder"),spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.params"),onChange:i=>t.updateRow(n.id,{params:i.target.value})})}),(0,O.jsx)("td",{className:"dsh-better-alias-actions",children:(0,O.jsx)("button",{type:"button",className:"dsh-better-alias-delete","data-testid":"alias-remove","aria-label":r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),title:r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),onClick:()=>t.removeRow(n.id),children:"\xD7"})})]})}function jt(e){function n(){let t=(0,on.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),{translate:r}=e,o=(0,on.useRef)(null),i=()=>{o.current=e.store.addRow()};return(0,O.jsxs)("section",{className:"dsh-better-alias-page","data-testid":"alias-page",children:[(0,O.jsx)("h2",{className:"dsh-better-alias-heading",children:r("alias.heading")}),(0,O.jsxs)("label",{className:"dsh-better-alias-prefix",children:[(0,O.jsxs)("span",{children:[(0,O.jsx)("span",{className:"dsh-better-alias-prefix-title",children:r("alias.prefix.title")}),(0,O.jsx)("span",{className:"dsh-better-alias-prefix-hint",children:r(t.prefix?"alias.prefix.on":"alias.prefix.off")})]}),(0,O.jsx)("input",{type:"checkbox","data-testid":"alias-prefix",checked:t.prefix,"aria-label":r("alias.prefix.title"),onChange:a=>e.store.setPrefix(a.target.checked)})]}),(0,O.jsxs)("div",{className:"dsh-better-alias-table-wrap",children:[(0,O.jsxs)("table",{className:"dsh-better-alias-table",children:[(0,O.jsx)("thead",{children:(0,O.jsxs)("tr",{children:[(0,O.jsx)("th",{scope:"col",children:r("alias.table.keyword")}),(0,O.jsx)("th",{scope:"col",children:r("alias.table.target")}),(0,O.jsx)("th",{scope:"col",children:r("alias.table.params")}),(0,O.jsx)("th",{scope:"col","aria-label":r("alias.table.actions")})]})}),(0,O.jsx)("tbody",{children:t.rows.map(a=>(0,O.jsx)(ya,{row:a,store:e.store,t:r,focus:o.current===a.id,clearFocus:()=>{o.current=null}},a.id))})]}),t.rows.length===0?(0,O.jsx)("p",{className:"dsh-better-alias-empty","data-testid":"alias-empty",children:r("alias.empty")}):null]}),(0,O.jsx)("button",{type:"button",className:"dsh-better-alias-add","data-testid":"alias-add",onClick:i,children:r("alias.add")}),(0,O.jsx)("p",{className:"dsh-better-alias-footnote",children:r("alias.footnote")})]})}return n}var Mn="alias",ba="/",wa=-1;function Sa(e,n){let t=e.target.trim().replace(/^\/+/,""),r=e.keyword.trim(),o=e.params.trim();return{name:t,label:r,...o===""?{}:{description:n("alias.menu.params",{value:o})},section:n("alias.menu.section"),value:e.id}}function Kt(e){return{trigger:ba,name:Mn,order:wa,async candidates(n,t){if(t.position!=="leading")return[];let r=e.config();return!r.prefix&&e.bareMenuOpen?.()!==!0?[]:Gt(r,t.query,!0).map(o=>Sa(o,e.translate))},onPick(n){let t=e.config().rows.find(i=>i.id===n.candidate.value);if(t===void 0)return;let r=t.target.trim().replace(/^\/+/,"");r!==""&&e.routeCommand?.(r,n);let o=Ut(t);return o===""?void 0:{text:o}}}}var Vt="dsh-better/aliases.css",ka=`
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
`;function Yt(e){let n=`style[data-plugin-css=${JSON.stringify(Vt)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Vt,t.textContent=ka,e.head.append(t),()=>t.remove()}var ke=require("react");var Jt={draft:"",draftRev:-1,phase:"plain"};function Qt(e){return function(t){let r=(0,ke.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),o=t.sessionId===void 0?void 0:e.inputStoreFor(t.sessionId),i=t.sessionId===void 0?void 0:e.controllerFor(t.sessionId),a=(0,ke.useSyncExternalStore)(l=>o===void 0?()=>{}:o.subscribe(l),()=>o===void 0?Jt:o.getSnapshot(),()=>o===void 0?Jt:o.getSnapshot()),s=(0,ke.useRef)(null);return(0,ke.useEffect)(()=>{let l=t.sessionId;if(l===void 0||a.phase!=="plain"||i===void 0)return;let c=i.menu.getSnapshot().open;if(c&&s.current===null)return;let u=Fn(r,a.draft);if(c){let h=s.current;if(h!==null&&(h.draftRev!==a.draftRev||h.spanEnd!==(u?.end??-1))){let d=setTimeout(()=>{let f=o?.getSnapshot()??a,g=e.controllerFor(l);if(g===void 0||f.phase!=="plain")return;s.current=null,g.dismiss();let m=Fn(e.store.getSnapshot(),f.draft);m!==void 0&&(e.bareMenuOpen.open=!0,Xt(g,m,f.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:f.draftRev,spanEnd:m.end})},80);return()=>clearTimeout(d)}return}if(s.current=null,u===void 0)return;let p=setTimeout(()=>{let h=o?.getSnapshot()??a,d=e.controllerFor(l);if(d===void 0||h.phase!=="plain"||d.menu.getSnapshot().open)return;let f=Fn(e.store.getSnapshot(),h.draft);f!==void 0&&(e.bareMenuOpen.open=!0,Xt(d,f,h.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:h.draftRev,spanEnd:f.end})},80);return()=>clearTimeout(p)},[r,a.draft,a.draftRev,a.phase,i,o,t.sessionId]),null}}function Fn(e,n){return e.prefix?$t(e,n):zt(e,n)}function Xt(e,n,t){e.toggleSource(Mn,{trigger:"/",query:n.query,quoted:!1,position:"leading",span:{start:n.start,end:n.end,draftRev:t}})}var Zt="dsh-better.ime-switch",Oe=Object.freeze({enabled:!0});function Wn(e){if(e===void 0)return Oe;let n;try{n=e.getItem(Zt)}catch{return Oe}if(n===null||n==="")return Oe;let t;try{t=JSON.parse(n)}catch{return Oe}if(typeof t!="object"||t===null||Array.isArray(t))return Oe;let r=t.enabled;return typeof r=="boolean"?{enabled:r}:Oe}function er(e,n){if(e!==void 0)try{e.setItem(Zt,JSON.stringify({enabled:n.enabled}))}catch{}}var nr=require("react"),xa="/better/api/ime",va=400;function tr(e){let n=e??globalThis.fetch?.bind(globalThis);if(n===void 0)return;let t=JSON.stringify({op:"switch"});try{Promise.resolve(n(xa,{method:"POST",headers:{"content-type":"application/json"},body:t})).catch(()=>{})}catch{}}function rr(e){let n=e.now??Date.now,t=e.throttleMs??va,r,o=-1/0;return{consider(i){if(e.enabled?.()===!1)return!1;let a=JSON.stringify([i.draftRev,i.start,i.trigger]);if(a===r)return!1;let s=n();return s-o<t?!1:(r=a,o=s,e.notify(),!0)}}}function Ea(e,n){return!e&&n.open&&n.phase==="plain"}function or(e){return function(t){return(0,nr.useEffect)(()=>{let r=t.sessionId;if(r===void 0)return;let o=e.inputStoreFor(r),i=e.controllerFor(r);if(o===void 0||i===void 0)return;let a=i.menu.getSnapshot().open,s=!1,l=o.subscribe(()=>{o.getSnapshot().phase==="plain"&&queueMicrotask(()=>{if(s)return;let c=e.controllerFor(r);if(c===void 0)return;let u=c.menu.getSnapshot(),p=o.getSnapshot(),h=Ea(a,{open:u.open,phase:p.phase});if(a=u.open,!h)return;let d=u.hit;d!=null&&e.gate.consider({draftRev:p.draftRev,start:d.span.start,trigger:d.trigger})})});return()=>{s=!0,l()}},[t.sessionId,e.gate,e.inputStoreFor,e.controllerFor]),null}}function ge(e){return e!==void 0&&e!=="plain"}var R=require("react");var Ca="[a-z0-9]+(?:-[a-z0-9]+)*",Ra=new RegExp(`^/(${Ca})(?=\\s|$)`,"u");function Ne(e,n){let t=Ra.exec(e);if(t===null)return;let r=t[1]??"";if(n(r))return{name:r,start:0,end:1+r.length}}function ir(e,n,t){return e===void 0||!Number.isInteger(t)||t<e.end||t>n.length||t!==n.length?!1:/^[ \t]*$/u.test(n.slice(e.end,t))}var Hn=/\s/u;function La(e){let n=[],t=0;for(;t<e.length;){for(;t<e.length&&Hn.test(e.charAt(t));)t+=1;let r=t;for(;t<e.length&&!Hn.test(e.charAt(t));)t+=1;t>r&&n.push({text:e.slice(r,t),start:r})}return n}function ar(e,n,t){if(e==="")return;let r=Ne(e,n);if(r===void 0||t.length===0)return;let i=La(e).slice(1);if(i.length===0)return;let a=Hn.test(e.charAt(e.length-1)),s=a?i[i.length-1]:i[i.length-2],l=a?void 0:i[i.length-1];if(s===void 0)return;let c=t.find(p=>p.slot===s.text);if(c===void 0)return;if(l===void 0)return{name:r.name,slot:c.slot,query:"",start:e.length};let u=l.text;if(!u.startsWith("--"))return{name:r.name,slot:c.slot,query:u,start:l.start}}function Ta(e,n){let t=e.slug.toLowerCase();if(t.startsWith(n))return 0;if(t.includes(n))return 1;if(e.summary.toLowerCase().includes(n))return 2}function je(e,n){let t=n.trim().toLowerCase();if(t==="")return e;let r=[];for(let o of e){let i=Ta(o,t);i!==void 0&&r.push({entry:o,tier:i})}return r.sort((o,i)=>o.tier-i.tier),r.map(o=>o.entry)}function sr(e,n){let t=n.trim().toLowerCase();if(t==="")return[];let r=e.toLowerCase(),o=[],i=0;for(;i<=r.length-t.length;){let a=r.indexOf(t,i);if(a===-1)break;o.push({start:a,end:a+t.length}),i=a+t.length}return o}function lr(e,n,t,r){return e!=="Enter"&&e!=="Tab"&&e!=="ArrowUp"&&e!=="ArrowDown"||r||je(n,t).length===0?"pass":e==="Enter"||e==="Tab"?"insert":"move"}function Bn(e){return`${e.trimEnd()} `}var Aa=/\s/u;function dr(e,n){let t=Ne(e,n);if(t===void 0)return;let r=e.length-1;for(;r>=0&&!Aa.test(e.charAt(r));)r-=1;let o=r+1,i=e.slice(o);if(!(i.length<2||!i.startsWith("--")))return{name:t.name,query:i,start:o}}function sn(e,n){let t=n.slice(2).toLowerCase();return e.filter(r=>r.flag.startsWith("--")?r.flag.slice(2).toLowerCase().startsWith(t):!1)}function an(e,n){let t=0;for(let r of n){let o=r.offset+r.length;if(e>=r.offset&&e<o)return;o<=e&&(t+=r.length-1)}return e-t}function Ke(e,n,t,r){let o=an(t.start,n);if(o===void 0)return;let i=an(e.length,n);if(i!==void 0)return{start:o,end:i,draftRev:r}}function Gn(e){return`${e} `}function ur(e,n,t,r){return r||e!=="ArrowUp"&&e!=="ArrowDown"&&e!=="ArrowLeft"&&e!=="ArrowRight"||sn(n,t).length===0?"pass":e==="ArrowRight"?"insert":e==="ArrowLeft"?"delete":"move"}function cr(e,n,t){if(e==="")return;let r=an(e.length-1,n);if(r===void 0)return;let o=an(e.length,n);if(!(o===void 0||r>=o))return{start:r,end:o,draftRev:t}}function Ia(e){let n=e.occurrences;if(!Array.isArray(n))return[];let t=[];for(let r of n){if(typeof r!="object"||r===null)continue;let o=r;typeof o.offset!="number"||typeof o.length!="number"||t.push({offset:o.offset,length:o.length})}return t}var Pa=/^\/([a-z0-9]+(?:-[a-z0-9]+)*)[ \t]*$/u,Oa=400,fr=200,pr=6,Na=240,gr={draft:"",draftRev:-1,phase:"plain"};function _a(e,n){return`${e!==""&&!/\s$/u.test(e)?" ":""}${n} `}function Sr(e){return e===void 0?void 0:Pa.exec(e)?.[1]}function Da(e){return e===void 0?[]:e.split(`
`).map(n=>n.trim()).filter(n=>n!=="")}var $n=240,zn=640;function kr(e){return!Number.isFinite(e)||e<=0?zn:Math.max($n,Math.min(zn,e-24))}function Ma(e,n){let t=kr(n),r=Number.isFinite(e)&&e>0?e:0,o=r===0?$n:r<=80?320:r<200?480:zn;return Math.min(Math.max(o,$n),t)}function xr(e,n,t,r){if(!Number.isFinite(t)||t<=0)return e;let o=t-n-r;return Math.max(r,Math.min(e,Math.max(r,o)))}function Fa(e,n,t){if(t<=0||typeof e.createRange!="function")return;let r=e.createRange(),o=t,i=!1,a=l=>{for(let c of Array.from(l.childNodes)){if(c.nodeType===3){let u=c.textContent??"",p=Math.min(o,u.length);if(p<=0)continue;if(i||(r.setStart(c,0),i=!0),r.setEnd(c,p),o-=p,o<=0)return!0;continue}if(a(c))return!0}return!1};if(!a(n)||o>0)return;let s=r.getBoundingClientRect();if(!(s.width===0&&s.height===0))return{left:s.left,right:s.right,top:s.top,bottom:s.bottom}}function mr(e,n){let t=e.querySelectorAll("[data-composer-text-ref]");for(let r of t){if(Sr(r.textContent??"")!==n)continue;let o=Fa(e,r,n.length+1);if(o!==void 0)return o;let i=r.getBoundingClientRect();return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}}function dn(e){return e.defaultView?.innerWidth??0}function vr(e,n,t,r){let o=e.top-r,i=Number.isFinite(t)&&t>0?t:0;return i===0||i<=o?{left:e.left,top:0,anchor:"above"}:{left:e.left,top:e.bottom+r,anchor:"below"}}function ln(e){return e.defaultView?.innerHeight??0}function hr(e){let n=typeof e.getSelection=="function"?e.getSelection():null,t=n?.anchorNode;if(t!=null){let s=(t.nodeType===1?t:t.parentElement)?.closest("[data-composer-text-ref]");if(s!=null){let l=n?.getRangeAt===void 0||n.rangeCount===0?void 0:n.getRangeAt(0).getBoundingClientRect();if(l!==void 0&&l.height>0)return{left:l.left,right:l.left,top:l.top,bottom:l.bottom}}}let r=e.querySelectorAll("[data-composer-text-ref]"),o=r[r.length-1];if(o===void 0)return;let i=o.getBoundingClientRect();if(!(i.width===0&&i.height===0))return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}function yr(e,n,t){if(n<=0)return;if(e===void 0)return 0;let r=Math.min(e,n-1);return t==="up"?Math.max(0,r-1):Math.min(n-1,r+1)}function _e(e,n){if(!(n<=0))return e===void 0||e<0?0:Math.min(e,n-1)}function br(e,n,t,r){let o=sr(t,r);if(o.length===0){n.append(e.createTextNode(t));return}let i=0;for(let a of o){a.start>i&&n.append(e.createTextNode(t.slice(i,a.start)));let s=e.createElement("mark");s.className="dsh-better-skill-catalog-mark",s.textContent=t.slice(a.start,a.end),n.append(s),i=a.end}i<t.length&&n.append(e.createTextNode(t.slice(i)))}function Wa(e,n){let t=e.createElement("div");t.className="dsh-better-skill-catalog";let r=e.createElement("div");return r.className="dsh-better-skill-catalog-title",r.textContent=`/${n.name} ${n.slot}`,t.append(r),n.getActions()?.insertText!==void 0&&n.entries.forEach((o,i)=>{t.append(Ha(e,n,o,i===n.selected))}),t.style.width=`${qn(e)}px`,t}function Ha(e,n,t,r){let o=e.createElement("button");o.type="button",o.className=r?"dsh-better-skill-catalog-row dsh-better-skill-catalog-selected":"dsh-better-skill-catalog-row",o.addEventListener("pointerdown",s=>s.preventDefault());let i=e.createElement("span");i.className="dsh-better-skill-catalog-slug",br(e,i,t.slug,n.match.query),o.append(i);let a=e.createElement("span");return a.className="dsh-better-skill-catalog-summary",br(e,a,t.summary,n.match.query),o.append(a),o.addEventListener("click",()=>{let s=n.getActions(),l=s?.captureInsertion?.();if(s?.insertText===void 0||l===void 0)return;let c=Ke(n.getDraft(),n.getOccurrences(),n.match,l.draftRev);c!==void 0&&s.insertText(Bn(t.slug),c)}),o}function Ba(e,n){let t=e.createElement("div");t.className="dsh-better-skill-params";let r=e.createElement("div");return r.className="dsh-better-skill-params-title",r.textContent=`/${n.name}`,t.append(r),n.getActions()?.insertText!==void 0&&n.params.forEach((o,i)=>{t.append(Ga(e,n,o.flag,o.detail,i===n.selected))}),t.style.width=`${qn(e)}px`,t}function qn(e){return Math.min(320,kr(dn(e)))}function wr(e,n,t){if(t===void 0)return;let r=4,o=dn(e),i=qn(e);n.style.width=`${i}px`;let a=vr(t,ln(e),n.offsetHeight,r);n.style.left=`${xr(a.left,i,o,12)}px`,a.anchor==="above"?(n.style.bottom=`${ln(e)-t.top+r}px`,n.style.top=""):(n.style.top=`${a.top}px`,n.style.bottom="")}function Ga(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className=o?"dsh-better-skill-panel-param dsh-better-skill-panel-param-selected":"dsh-better-skill-panel-param",i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=t,i.append(a),r!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=r,i.append(s)}return i.addEventListener("click",()=>{let s=n.getActions(),l=s?.captureInsertion?.();if(s?.insertText===void 0||l===void 0)return;let c=Ke(n.getDraft(),n.getOccurrences(),n.match,l.draftRev);c!==void 0&&s.insertText(Gn(t),c)}),i}function Er(e){return function(t){let r=e.document??globalThis.document,o=t.sessionId,i=o===void 0?void 0:e.inputStoreFor(o),a=t.useInput,s=a===void 0?void 0:a(w=>w.draft),l=a===void 0?void 0:a(w=>w.phase),c=a===void 0?void 0:a(w=>w.occurrences),u=(0,R.useSyncExternalStore)(w=>i===void 0?()=>{}:i.subscribe(w),()=>i===void 0?gr:i.getSnapshot(),()=>i===void 0?gr:i.getSnapshot()),p=s??u.draft,h=l??u.phase,[d,f]=(0,R.useState)(()=>new Set),[g,m]=(0,R.useState)(void 0),[y,v]=(0,R.useState)(void 0),[k,L]=(0,R.useState)(void 0),[P,B]=(0,R.useState)(void 0),[E,C]=(0,R.useState)(void 0),[b,A]=(0,R.useState)(void 0),[_,D]=(0,R.useState)(void 0),[V,Y]=(0,R.useState)(void 0),[F,J]=(0,R.useState)(void 0),[ie,we]=(0,R.useState)(void 0);(0,R.useEffect)(()=>{if(o===void 0)return;let w=!0;return e.skillNamesFor(o).then(S=>{w&&f(S)},()=>{w&&f(new Set)}),()=>{w=!1}},[o]);let x=Ne(p,w=>d.has(w)),I=ir(x,p,p.length)&&!ge(h)?x?.name:void 0,T=dr(p,w=>d.has(w)),U=T!==void 0&&!ge(h)&&E!==p,z=ar(p,w=>d.has(w),g?.assists??[]),ae=g?.catalogs?.workflows??[],te=z!==void 0&&ae.length>0&&!ge(h)&&V!==p&&!U,ze=x?.name??y;(0,R.useEffect)(()=>{if(o===void 0||ze===void 0){m(void 0);return}let w=!0;return e.loadProfile(o,ze).then(S=>{w&&m(S)},()=>{w&&m(void 0)}),()=>{w=!1}},[o,ze]),(0,R.useEffect)(()=>{if(r===void 0||I===void 0){L(void 0);return}let w=()=>L(mr(r,I));w();let S=r.defaultView;return S?.addEventListener("resize",w),()=>S?.removeEventListener("resize",w)},[r,I,p]);let M=(0,R.useRef)(null),re=(0,R.useRef)(null),se=()=>{M.current!==null&&clearTimeout(M.current),M.current=null},ce=()=>{re.current!==null&&clearTimeout(re.current),re.current=null};(0,R.useEffect)(()=>{if(r===void 0||o===void 0)return;let w=q=>{let G=q.target;if(!(G instanceof r.defaultView.Element))return;let le=G.closest("[data-composer-text-ref]");if(le===null)return;let X=Sr(le.textContent??"");X!==void 0&&(ce(),se(),M.current=setTimeout(()=>{M.current=null,v(X),L(mr(r,X)),B(e.loadUsage(o,X))},Oa))},S=q=>{let G=q.target;G instanceof r.defaultView.Element&&G.closest("[data-composer-text-ref]")!==null&&(se(),ce(),re.current=setTimeout(()=>{re.current=null,v(void 0)},fr))};return r.addEventListener("pointerover",w,!0),r.addEventListener("pointerout",S,!0),()=>{se(),ce(),r.removeEventListener("pointerover",w,!0),r.removeEventListener("pointerout",S,!0)}},[r,o]),(0,R.useEffect)(()=>{if(r===void 0||y===void 0)return;let w=S=>{S.key==="Escape"&&v(void 0)};return r.addEventListener("keydown",w),()=>r.removeEventListener("keydown",w)},[r,y]);let ee=(0,R.useRef)(p);ee.current=p;let Ae=(0,R.useRef)(void 0);Ae.current=t.inputActions??(o===void 0?void 0:e.actionsFor(o));let Ie=(0,R.useRef)([]);Ie.current=Ia({draft:p,draftRev:u.draftRev,phase:h,occurrences:c??u.occurrences});let Nn=(0,R.useRef)(void 0),_n=(0,R.useRef)(void 0);return(0,R.useEffect)(()=>{if(r===void 0||I===void 0||k===void 0)return;let w=Da(g?.argumentHint);if(w.length===0)return;let S=Ua(r,k,w);return r.body.append(S),()=>S.remove()},[r,I,k,g]),(0,R.useEffect)(()=>{if(r===void 0||y===void 0||U)return;let w=$a(r,e,{name:y,profile:g,usage:P,box:k,sessionId:o,getActions:()=>Ae.current,getDraft:()=>ee.current,onEnter:ce,onLeave:()=>{se(),ce(),re.current=setTimeout(()=>{re.current=null,v(void 0)},fr)}});return r.body.append(w),()=>w.remove()},[r,y,g,P,k,o,U]),(0,R.useEffect)(()=>{if(r===void 0||!U){A(void 0);return}let w=()=>A(hr(r));w();let S=r.defaultView;return S?.addEventListener("resize",w),()=>S?.removeEventListener("resize",w)},[r,U,p]),(0,R.useEffect)(()=>{if(r===void 0||!U||T===void 0)return;let w=sn(g?.params??[],T.query);if(w.length===0)return;let S=Ba(r,{name:T.name,match:T,params:w,selected:_e(_,w.length)??0,getActions:()=>Ae.current,getDraft:()=>ee.current,getOccurrences:()=>Ie.current});return Nn.current=S,r.body.append(S),wr(r,S,b),()=>{Nn.current=void 0,S.remove()}},[r,U,T,g,b,_]),(0,R.useEffect)(()=>{D(void 0)},[T?.query]),(0,R.useEffect)(()=>{if(r===void 0||!U)return;let w=S=>{S.key==="Escape"&&C(ee.current)};return r.addEventListener("keydown",w),()=>r.removeEventListener("keydown",w)},[r,U]),(0,R.useEffect)(()=>{if(r===void 0||!U||T===void 0)return;let w=S=>{let q=ur(S.key,g?.params??[],T.query,S.isComposing);if(q==="pass")return;S.preventDefault(),S.stopPropagation();let G=sn(g?.params??[],T.query);if(q==="move"){let fe=G.length,pe=S.key==="ArrowUp"?"up":"down";D(Se=>yr(_e(Se,fe),fe,pe));return}let le=Ae.current,X=le?.captureInsertion?.();if(le?.insertText===void 0||X===void 0)return;if(q==="insert"){let fe=_e(_,G.length),pe=fe===void 0?void 0:G[fe];if(pe===void 0)return;let Se=Ke(ee.current,Ie.current,T,X.draftRev);if(Se===void 0)return;le.insertText(Gn(pe.flag),Se);return}let qe=cr(ee.current,Ie.current,X.draftRev);qe!==void 0&&le.insertText("",qe)};return r.addEventListener("keydown",w,!0),()=>r.removeEventListener("keydown",w,!0)},[r,U,T,g,_]),(0,R.useEffect)(()=>{if(r===void 0||!U)return;let w=S=>{let q=Nn.current,G=S.target;q!==void 0&&G instanceof Node&&q.contains(G)||C(ee.current)};return r.addEventListener("pointerdown",w,!0),()=>r.removeEventListener("pointerdown",w,!0)},[r,U]),(0,R.useEffect)(()=>{if(r===void 0||!te){J(void 0);return}let w=()=>J(hr(r));w();let S=r.defaultView;return S?.addEventListener("resize",w),()=>S?.removeEventListener("resize",w)},[r,te,p]),(0,R.useEffect)(()=>{we(void 0)},[z?.query]),(0,R.useEffect)(()=>{if(r===void 0||!te||z===void 0)return;let w=je(ae,z.query);if(w.length===0)return;let S=Wa(r,{name:z.name,slot:z.slot,match:z,entries:w,selected:_e(ie,w.length)??0,getActions:()=>Ae.current,getDraft:()=>ee.current,getOccurrences:()=>Ie.current});return _n.current=S,r.body.append(S),wr(r,S,F),()=>{_n.current=void 0,S.remove()}},[r,te,z,ae,ie,F]),(0,R.useEffect)(()=>{if(r===void 0||!te)return;let w=S=>{if(S.key==="Escape"){Y(ee.current);return}if(S.key!=="ArrowUp"&&S.key!=="ArrowDown"&&S.key!=="Enter"&&S.key!=="Tab"||S.key==="Tab"&&S.shiftKey)return;let q=lr(S.key,ae,z?.query??"",S.isComposing);if(q==="pass")return;if(S.preventDefault(),S.stopPropagation(),q==="insert"){let X=je(ae,z?.query??""),qe=_e(ie,X.length),fe=qe===void 0?void 0:X[qe];if(fe===void 0||z===void 0)return;let pe=Ae.current,Se=pe?.captureInsertion?.();if(pe?.insertText===void 0||Se===void 0)return;let Dt=Ke(ee.current,Ie.current,z,Se.draftRev);if(Dt===void 0)return;pe.insertText(Bn(fe.slug),Dt);return}let G=je(ae,z?.query??"").length,le=S.key==="ArrowUp"?"up":"down";we(X=>yr(_e(X,G),G,le))};return r.addEventListener("keydown",w,!0),()=>r.removeEventListener("keydown",w,!0)},[r,te,z,ae,ie]),(0,R.useEffect)(()=>{if(r===void 0||!te)return;let w=S=>{let q=_n.current,G=S.target;q!==void 0&&G instanceof Node&&q.contains(G)||Y(ee.current)};return r.addEventListener("pointerdown",w,!0),()=>r.removeEventListener("pointerdown",w,!0)},[r,te]),null}}function Ua(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-hint",r.textContent=t.join(`
`);let o=n.right+pr>dn(e)-Na;return r.style.left=`${o?n.left:n.right+pr}px`,r.style.top=`${o?n.bottom+2:n.top}px`,r}function $a(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-panel",r.addEventListener("pointerenter",t.onEnter),r.addEventListener("pointerleave",t.onLeave);let o=e.createElement("div");o.className="dsh-better-skill-panel-title",o.textContent=`/${t.name}`,r.append(o);let i=t.profile?.description;if(i!==void 0&&i!==""){let u=e.createElement("div");u.className="dsh-better-skill-panel-desc",u.textContent=i,u.title=i,r.append(u)}let a=t.profile?.metadata??{},s=Object.keys(a);if(s.length>0){let u=e.createElement("div");u.className="dsh-better-skill-panel-section",u.append(Un(e,n.translate("skill.metadata")));for(let p of s){let h=e.createElement("div");h.textContent=`${p}: ${a[p]??""}`,u.append(h)}r.append(u)}let l=t.profile?.path;if(l!==void 0&&l!==""){r.append(Un(e,n.translate("skill.path")));let u=e.createElement("div");u.className="dsh-better-skill-panel-path",u.textContent=l,r.append(u)}if(t.usage!==void 0){let u=e.createElement("div");u.className="dsh-better-skill-panel-counts",u.textContent=`${n.translate("skill.usage.session")} ${t.usage.session}`,t.usage.workspace!==void 0&&(u.textContent+=` \xB7 ${n.translate("skill.usage.workspace")} ${t.usage.workspace}`),r.append(u)}let c=t.profile?.params??[];if(c.length>0&&t.getActions()?.insertText!==void 0){r.append(Un(e,n.translate("skill.params")));for(let u of c)r.append(za(e,n,t,u.flag,u.detail))}{let p=dn(e),h=Ma(i?.length??0,p);if(r.style.width=`${h}px`,t.box!==void 0){let d=vr(t.box,ln(e),r.offsetHeight,4);r.style.left=`${xr(d.left,h,p,12)}px`,d.anchor==="above"?(r.style.bottom=`${ln(e)-t.box.top+4}px`,r.style.top=""):(r.style.top=`${d.top}px`,r.style.bottom="")}}return r}function Un(e,n){let t=e.createElement("div");return t.className="dsh-better-skill-panel-label",t.textContent=n,t}function za(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className="dsh-better-skill-panel-param",i.title=n.translate("skill.hint.insert"),i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=r,i.append(a),o!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=o,i.append(s)}return i.addEventListener("click",()=>{let s=t.getActions();if(s?.insertText===void 0||s.captureInsertion===void 0)return;let l=s.captureInsertion();s.insertText(_a(t.getDraft(),r),l)}),i}var Cr="dsh-better/skill-enhancer.css",qa=`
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
`;function Rr(e){if(e===void 0)return()=>{};let n=`style[data-plugin-css=${JSON.stringify(Cr)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Cr,t.textContent=qa,e.head.append(t),()=>t.remove()}function Lr(e,n,t){if(n===void 0||n===""||e.length===0)return;let r=0;for(let o of e){if(o.cwd!==n)continue;let i=o.usage?.[t];typeof i=="number"&&Number.isFinite(i)&&(r+=i)}return r}var N=require("react");var ja="@deepseek-ai/dsh-client-ui-commands/PopupSelectView.module.css";function Tr(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${ja}"]`)?.textContent??"",r=i=>new RegExp(`\\.(\\w+_${i})\\{`,"u").exec(t)?.[1],o={badges:"dshBetter_badges",badgeChip:"dshBetter_badgeChip",badgeChipOn:"dshBetter_badgeChipOn",card:r("card"),viewport:r("viewport"),row:r("row"),rowActive:r("rowActive"),label:r("label"),labelText:r("labelText"),badge:r("badge"),detail:r("detail"),check:r("check"),status:r("status"),search:r("search"),error:r("error"),errorText:r("errorText"),retry:r("retry")};for(let[i,a]of Object.entries(o))if(!(i==="badges"||i==="badgeChip"||i==="badgeChipOn")&&a===void 0)return;return o}function jn(e,n){for(let t of e)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return r.reasoning}}function Ar(e,n){let t=jn(e,n)?.efforts;return t===void 0?[]:[...t]}function Ir(e,n){if(e.length===0)return;let t=r=>r!==void 0&&e.some(o=>o.id===r);return t(n.remembered)?n.remembered:n.isCurrent&&t(n.currentEffort)?n.currentEffort:t(n.defaultEffort)?n.defaultEffort:e[0]?.id}function Ka(e){return e.length>1}function Pr(e){return Ka(e)?e:[]}var ne=require("react/jsx-runtime");function un(e){let n=e.group?.name;if(n===void 0)return;let t=`${n}/`,r=e.id.startsWith(t)?e.id.slice(t.length):e.id;return{provider:n,model:r}}function Va(e,n){let t=un(e);return Pr(t===void 0?[]:Ar(n??[],t))}function Or({option:e,active:n,catalog:t,pointed:r,classes:o,primitives:i,onChoose:a,onPickEffort:s,onHover:l,t:c}){let u=Va(e,t),p=i.IconCheckOutlineRegular;return(0,ne.jsxs)("div",{role:"option","aria-selected":n,"aria-label":e.badge===void 0?void 0:`${e.label} ${e.badge}`,className:n?`${o.row} ${o.rowActive}`:o.row,onClick:a,onMouseEnter:l,children:[(0,ne.jsxs)("span",{className:o.label,children:[(0,ne.jsx)("span",{className:o.labelText,children:e.label}),e.badge!==void 0&&(0,ne.jsx)("sup",{className:o.badge,children:e.badge})]}),e.detail!==void 0&&(0,ne.jsx)("span",{className:o.detail,children:e.detail}),u.length>0&&(0,ne.jsx)("span",{className:o.badges,role:"group","aria-label":c?.("listbox.aria")??"",children:u.map(h=>(0,ne.jsx)("button",{type:"button",className:h.id===r?`${o.badgeChip} ${o.badgeChipOn}`:o.badgeChip,title:h.description??h.name,onClick:d=>{d.stopPropagation(),s(h.id)},children:h.name},h.id))}),e.active===!0&&u.length===0&&(0,ne.jsx)("span",{className:o.check,children:p===void 0?null:(0,ne.jsx)(p,{})})]})}function cn(e){let n=new Map;for(let t of e){let r=t.group?.name,o=n.get(r);o!==void 0?o.rows.push(t):n.set(r,{group:t.group,rows:[t]})}return[...n.values()]}function fn(e){let n=cn(e);return n.some(t=>t.group!==void 0)?n.flatMap(t=>t.rows):[...e]}function Nr(e,n,t){return t===void 0?e.filter(r=>r.label.toLowerCase().includes(n)):cn(e).flatMap(r=>t(r.rows.map(o=>({name:o.label,option:o})),n).map(o=>o.option))}var Kn=new WeakSet;async function _r(e,n){let t=e.binding,r=e.state.getSnapshot();if(t===null||r.submitting||Kn.has(e))return;Kn.add(e);let o=!1;e.state.set?.({...r,submitting:!0,confirming:null,acknowledged:!1,error:null});try{let i=n();if(i===void 0)return;await i,t!==null&&e.binding===t&&e.deps?.consume?.(t.segment)}catch(i){console.error("[dsh-better] /model direct selection failed:",i),o=!0,e.binding===t&&e.state.set?.({...e.state.getSnapshot(),submitting:!1,error:Ya(i)})}finally{Kn.delete(e),!o&&e.binding===t&&e.dismiss({focusComposer:!0})}}function Ya(e){return e instanceof Error?e.message:String(e)}var Ja="@deepseek-ai/dsh-client-ui-primitives";function pn(e){if(e===null)return{};let n;try{n=e(Ja)}catch{return{}}if(n===null||typeof n!="object")return{};let t=n,r=m=>typeof m=="function"||typeof m=="object"&&m!==null,o=m=>{let y=t[m];return r(y)?y:void 0},i=m=>{let y=t[m];return typeof y=="function"?y:void 0},a={},s=o("MenuSurface");s!==void 0&&(a.MenuSurface=s);let l=o("MenuGroup");l!==void 0&&(a.MenuGroup=l);let c=o("IconCheckOutlineRegular");c!==void 0&&(a.IconCheckOutlineRegular=c);let u=o("IconDataOutlineRegular");u!==void 0&&(a.IconDataOutlineRegular=u);let p=o("IconChevronDownOutlineRegular");p!==void 0&&(a.IconChevronDownOutlineRegular=p);let h=o("Tag");h!==void 0&&(a.Tag=h);let d=i("useAnchoredMaxHeight");d!==void 0&&(a.useAnchoredMaxHeight=d);let f=i("observeStickyMenuGroups");f!==void 0&&(a.observeStickyMenuGroups=f);let g=i("rankByName");return g!==void 0&&(a.rankByName=g),a}function Xa(e){if(e===void 0)return[];let n=[e.name,e.label].map(t=>t.trim().toLowerCase()).filter(t=>t!=="");return[...new Set(n)]}function Qa(e,n){return Xa(e.group).some(t=>t.includes(n))}function Za(e,n,t,r){return t==="fuzzy-label"?Nr(e,n,r):fn(e).filter(o=>o.label.toLowerCase().includes(n)||o.detail?.toLowerCase().includes(n)===!0)}function Dr(e,n,t,r){let o=n.trim().toLowerCase();if(o==="")return fn(e);let i=Za(e,o,t,r),a=new Set(i),s=fn(e).filter(l=>!a.has(l)&&Qa(l,o));return[...i,...s]}var $=require("react/jsx-runtime"),Hr="model",Mr=320;function es(e){return e.command!==Hr||!e.open||e.status!=="ready"||e.confirming!==null||e.options.length===0?!1:e.submitting||e.error===null}function ns(e){return e===void 0?!1:/Android|iPhone|iPad|iPod/i.test(e.userAgent)||e.platform==="MacIntel"&&e.maxTouchPoints>1}var ts={subscribe:()=>()=>{},getSnapshot:()=>({open:!1,command:null,status:"pending",options:[],search:"",searchLabels:null,searchMode:"substring",active:0,submitting:!1,confirming:null,acknowledged:!1,error:null})};function Br(e){let n=pn(e.load);function t(r){let o=r.popup,i=o?.state??ts,a=(0,N.useCallback)(u=>i.subscribe(u),[i]),s=(0,N.useCallback)(()=>i.getSnapshot(),[i]),l=(0,N.useSyncExternalStore)(a,s),c=e.native();return o===void 0||c===void 0?null:!es(l)||o.settle===void 0?(0,$.jsx)(c,{...r}):(0,$.jsx)(rs,{popup:o,state:l,t:r.t,primitives:n,doc:e.document,catalog:r.catalog,current:r.current,selectModel:r.selectModel})}return t}function rs({popup:e,state:n,t,primitives:r,doc:o,catalog:i,current:a,selectModel:s}){let l=(0,N.useRef)(null),c=(0,N.useRef)(null),u=(0,N.useRef)(null),p=(0,N.useMemo)(()=>Tr(o),[o]),h=n.searchMode,d=(0,N.useMemo)(()=>Dr(n.options,n.search,h,r.rankByName),[n.options,n.search,h,r.rankByName]),f=(0,N.useMemo)(()=>cn(d),[d]),[g,m]=(0,N.useState)({}),[y,v]=(0,N.useState)(()=>Fr(d));(0,N.useEffect)(()=>{v(Fr(d))},[n.search,n.options]);let k=Wr(d,y),L=os(r,l,n);(0,N.useEffect)(()=>{let x=u.current;if(!(x===null||r.observeStickyMenuGroups===void 0))return r.observeStickyMenuGroups(x)},[r.observeStickyMenuGroups,n.open,n.status,f]),(0,N.useEffect)(()=>{l.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({block:"nearest"})},[k,d]),(0,N.useEffect)(()=>{if(!n.open)return;let x=I=>{let T=l.current;T!==null&&I.target instanceof Node&&T.contains(I.target)||e.dismiss()};return o?.addEventListener("pointerdown",x,!0),()=>{o?.removeEventListener("pointerdown",x,!0)}},[o,e,n.open]),(0,N.useEffect)(()=>{n.open&&(ns(o?.defaultView?.navigator)||c.current?.focus())},[o,n.open]);let P=(0,N.useCallback)((x,I)=>{if(I===void 0||s===void 0){e.settle?.(e.binding,x);return}let T=un(x);if(T===void 0){e.settle?.(e.binding,x);return}_r(e,()=>s({...T,reasoningEffort:I}))},[e,s]),B=(0,N.useCallback)(x=>{let I=un(x);if(I===void 0)return;let T=jn(i??[],I);return Ir(T?.efforts??[],{remembered:g[x.id],isCurrent:a?.provider===I.provider&&a?.model===I.model,currentEffort:a?.reasoningEffort,defaultEffort:T?.defaultEffort})},[i,a,g]),E=(0,N.useCallback)(x=>{P(x,B(x))},[B,P]),C=(0,N.useCallback)((x,I)=>{m(T=>({...T,[x.id]:I})),P(x,I)},[P]),b=(0,N.useCallback)(()=>{let x=d[k];x!==void 0&&E(x)},[k,E,d]),A=(0,N.useCallback)(x=>{d.length!==0&&v(I=>(Wr(d,I)+x+d.length)%d.length)},[d]),_=x=>{switch(x.key){case"ArrowDown":x.preventDefault(),A(1);return;case"ArrowUp":x.preventDefault(),A(-1);return;case"Enter":x.preventDefault(),b();return;case"Tab":if(!x.shiftKey&&d.length===0)return;x.preventDefault(),x.shiftKey?e.dismiss({focusComposer:!0}):b();return;case"Escape":x.preventDefault(),e.dismiss({focusComposer:!0});return;default:}};if(p===void 0)return null;let D=n.searchLabels?.placeholder??t?.("search.placeholder")??"",V=n.searchLabels===null?t?.("status.empty")??"":n.options.length===0?n.searchLabels.empty:n.searchLabels.noResults,Y=(x,I)=>(0,$.jsx)(Or,{option:x,active:I===k,catalog:i,pointed:I===k?B(x):void 0,classes:p,primitives:r,onChoose:()=>{E(x)},onPickEffort:T=>{C(x,T)},onHover:()=>{v(I)},t},x.id),F=0,J=f.map(({group:x,rows:I})=>{let T=I.map(U=>Y(U,F++));return x===void 0?(0,$.jsx)(N.Fragment,{children:T},"ungrouped"):r.MenuGroup===void 0?(0,$.jsx)(N.Fragment,{children:T},`group:${x.name}`):(0,$.jsx)(r.MenuGroup,{label:x.label,children:T},`group:${x.name}`)}),ie=(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("input",{ref:c,className:p.search,type:"text",placeholder:D,"aria-label":t?.("search.aria")??"",value:n.search,readOnly:n.submitting,onChange:x=>{e.setSearch(x.currentTarget.value)}}),n.submitting&&(0,$.jsx)("div",{className:p.status,children:t?.("status.applying")??""}),!n.submitting&&d.length===0&&(0,$.jsx)("div",{className:p.status,children:V}),d.length>0&&(0,$.jsx)("div",{ref:u,role:"listbox","aria-label":t?.("listbox.aria")??"",className:p.viewport,children:J})]}),we={className:p.card,style:{maxHeight:L},"aria-label":t?.("overlay.aria")??Hr,onKeyDown:_};return r.MenuSurface===void 0?(0,$.jsx)("div",{ref:l,...we,children:ie}):(0,$.jsx)(r.MenuSurface,{ref:l,...we,children:ie})}function Fr(e){let n=e.findIndex(t=>t.active===!0);return n===-1?0:n}function Wr(e,n){return e.length===0?0:Math.min(Math.max(n,0),e.length-1)}function os(e,n,t){let r=e.useAnchoredMaxHeight;return r===void 0?Mr:r(n,Mr,t)}var Z=require("react");var is=/\s/u;function Ve(e){return is.test(e)?`@"${e}"`:`@${e}`}var Vn="application/x-dsh-composer+json";var as=Object.freeze({png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",avif:"image/avif",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff"});function Gr(e){return JSON.stringify({v:1,text:e.text,attachments:e.attachments.map(n=>({path:n.path,name:n.name,type:n.type,kind:n.kind}))})}function Ur(e){if(typeof e!="string"||e==="")return;let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(t.v!==1)return;let r=typeof t.text=="string"?t.text:"",o=Array.isArray(t.attachments)?t.attachments:[],i=[];for(let a of o){if(a===null||typeof a!="object")continue;let s=a,l=s.path;typeof l!="string"||l===""||i.push({path:l,name:typeof s.name=="string"&&s.name!==""?s.name:Jn(l),type:typeof s.type=="string"?s.type:"",kind:s.kind==="image"?"image":"file"})}return{text:r,attachments:i}}function Yn(e,n){if(n.length===0)return e;let t=n.join(`
`);return e===""?t:`${e.replace(/\n+$/u,"")}

${t}`}function $r(e){if(e==="")return;let n=e.split(`
`),t=[],r=n.length;for(let i=n.length-1;i>=0;i-=1){let a=n[i]??"";if(a.trim()===""){if(t.length>0){r=i;continue}continue}let s=ss(a);if(s===void 0)break;t.unshift(s),r=i}return t.length===0?void 0:{text:n.slice(0,r).join(`
`).replace(/\n+$/u,""),paths:t}}function ss(e){let n=e.trim();if(n.startsWith("@")&&(n=n.slice(1)),n.startsWith('"')&&n.endsWith('"')&&n.length>1&&(n=n.slice(1,-1)),n!==""&&ls(n)&&!/[\u0000-\u001f\u007f]/u.test(n)&&!/["\u2018\u2019\u201c\u201d\u300c\u300d\u300e\u300f\u3002\uff01\uff1f\uff1b\uff1a\uff0c\u3001\u2026*?;<>|&$`!#=]/u.test(n)&&!/(?:^|\s)-{1,2}\S/u.test(n)&&!/ line:\d+(?:-\d+)?$/u.test(n))return n}function ls(e){return e.startsWith("/")||/^[A-Za-z]:[/\\]/u.test(e)||e.startsWith("\\\\")}function zr(e){let n=/\.([A-Za-z0-9]+)$/u.exec(e);if(n!==null)return as[n[1]?.toLowerCase()??""]}function Jn(e){return e.split(/[\\/]/u).filter(t=>t!=="").at(-1)??e}function qr(e,n){let t=new Set(n),r=[],o=[];for(let i of e){if(t.has(i.path)){o.push(i.path);continue}t.add(i.path),r.push(i)}return{accepted:r,duplicates:o}}var De=require("react/jsx-runtime"),ds="data-dsh-better-attach-item",us="data-dsh-better-attach-selected",cs=4500,fs=new Set(["a","c","x","insert"]),ps=new Set(["meta","control","shift","alt","altgraph","capslock","os"]);function Kr(e){function n(t){let r=e.native();return r===void 0?null:(0,De.jsx)(gs,{native:r,props:t,deps:e})}return n}function gs({native:e,props:n,deps:t}){let r=(0,Z.useRef)(null),[o,i]=(0,Z.useState)(!1),[a,s]=(0,Z.useState)(null),l=(n.attachments??[]).length>0,c=(0,Z.useRef)(n);c.current=n;let u=(0,Z.useRef)(o);u.current=o;let p=(d,f)=>n.t?.(d,f)??t.translate()?.(d,f)??"",h=(0,Z.useRef)(p);return h.current=p,(0,Z.useEffect)(()=>{let d=r.current;if(d===null)return;let f=d.querySelector('[role="group"]');if(f!==null)for(let g of Array.from(f.children)){if(!(g instanceof HTMLElement))continue;g.toggleAttribute(ds,!0);let m=bs(g);m!==null&&m.toggleAttribute(us,o)}},[o,n.attachments]),(0,Z.useEffect)(()=>{if(a===null)return;let d=globalThis.setTimeout(()=>{s(null)},cs);return()=>{globalThis.clearTimeout(d)}},[a]),(0,Z.useEffect)(()=>{let d=r.current;if(d===null)return;let f=d.closest("[data-composer-card]");if(!(f instanceof HTMLElement))return;let g=f.ownerDocument,m=b=>(b instanceof Element?b:b instanceof Node?b.parentElement:null)?.closest("[contenteditable]")??null,y=()=>{u.current&&i(!1)},v=()=>{let b=f.ownerDocument.getSelection();return b!==null&&!b.isCollapsed&&b.toString()!==""},k=b=>b instanceof Node&&f.contains(b),L=b=>{let A=b.key.toLowerCase();if(ps.has(A))return;let _=b.metaKey||b.ctrlKey;if(_&&!b.altKey&&A==="a"){k(b.target)&&m(b.target)?.getAttribute("contenteditable")==="true"&&i(!0);return}if(_&&!b.altKey&&A==="c"&&u.current&&k(b.target)&&!v()){b.preventDefault(),hs(c.current,t,s,h.current);return}_&&!b.altKey&&fs.has(A)||y()},P=()=>{y()},B=b=>{let _=c.current.attachments??[],D=b.clipboardData;if(!u.current||_.length===0||D===null)return;let V=[],Y=[];for(let F of _){let J=t.pathOf(F.file);if(J===""){Y.push(F.file.name);continue}V.push({path:J,name:F.file.name,type:F.file.type,kind:F.kind})}if(V.length>0){let F=D.getData("text/plain");D.setData(Vn,Gr({text:F,attachments:V})),D.setData("text/plain",Yn(F,V.map(J=>J.path)))}Y.length>0&&s(h.current("attach.copySkipped",{count:String(Y.length)}))},E=b=>{let A=b.clipboardData;if(A===null||m(b.target)===null||Array.from(A.types).includes("Files"))return;let _=()=>c.current,D=Ur(A.getData(Vn)),V=D===void 0?$r(A.getData("text/plain")):void 0;if(D===void 0&&V===void 0)return;let Y=ms(c.current.phase?.(),h.current);if(Y!==void 0){b.preventDefault(),b.stopPropagation(),s(Y);return}if(b.preventDefault(),b.stopPropagation(),y(),D!==void 0){jr(D,_,t,s,h.current);return}V!==void 0&&jr({text:V.text,attachments:V.paths.map(F=>{let J=zr(F)??"";return{path:F,name:Jn(F),type:J,kind:J===""?"file":"image"}})},_,t,s,h.current)};g.addEventListener("keydown",L,!0),f.addEventListener("paste",E,!0);let C=b=>{let A=b.relatedTarget;A instanceof Node&&f.contains(A)||y()};return f.addEventListener("focusout",C),g.addEventListener("copy",B),g.addEventListener("pointerdown",P,!0),()=>{g.removeEventListener("keydown",L,!0),g.removeEventListener("copy",B),f.removeEventListener("paste",E,!0),f.removeEventListener("focusout",C),g.removeEventListener("pointerdown",P,!0)}},[t]),(0,De.jsxs)("div",{ref:r,className:l?"dshBetter_railHost":"dshBetter_railHostEmpty",children:[(0,De.jsx)(e,{...n}),a!==null&&(0,De.jsx)("div",{className:"dshBetter_attachNotice",role:"status",children:a})]})}function ms(e,n){return ge(e)?n("attach.pasteBusy"):void 0}function hs(e,n,t,r){let o=e.attachments??[],i=[],a=0;for(let s of o){let l=n.pathOf(s.file);l===""?a+=1:i.push(l)}i.length>0&&globalThis.navigator?.clipboard?.writeText(Yn("",i)).catch(()=>{t(r("attach.copyFailed"))}),a>0&&t(r("attach.copySkipped",{count:String(a)}))}function jr(e,n,t,r,o){let i=n();if(Xn(i,e.text),e.attachments.length===0)return;let a=t.reader(),s=i.sessionId;if(a===void 0||s===void 0){Xn(i,e.attachments.map(u=>u.path).join(`
`));return}let l=(i.attachments??[]).map(u=>t.pathOf(u.file)).filter(u=>u!==""),{accepted:c}=qr(e.attachments,l);c.length!==0&&(async()=>{let u=[],p=[],h=0;for(let f of c){let g=await ys(a,s,f);g.kind==="file"?u.push(g.file):g.kind==="mention"?p.push(g.mention):h+=1}let d=n();p.length>0&&Xn(d,p.join(" ")),u.length>0&&d.onAddFiles?.(u),h>0&&r(o("attach.pasteMissing",{count:String(h)})),p.length>0&&r(o("attach.pasteReferenced",{count:String(p.length)}))})()}function Xn(e,n){if(n==="")return;let t=e.inputActions,r=t?.captureInsertion?.();t?.insertText===void 0||r===void 0||t.insertText(n,r)}async function ys(e,n,t){let r=await e.readBytes?.(n,t.path,{});if(r!==void 0&&r.ok)return{kind:"file",file:new File([r.value.data],t.name,{type:t.type})};let o=await e.stat?.(n,t.path);return o!==void 0&&o.ok?{kind:"mention",mention:Ve(t.path)}:{kind:"missing"}}function bs(e){let n=e.querySelector("img")?.parentElement;if(n!=null)return n;let t=e.firstElementChild;return t instanceof HTMLElement?t:null}var ws="better.focusComposer",Ss=Object.freeze(["focus input","focus composer","message input"]),Ye="command.focusComposer",ks=Object.freeze(["page","editable","terminal"]),xs=Object.freeze({"desktop:macos":{code:"Space",modifiers:["primary"]},"desktop:windows":{code:"Space",modifiers:["primary","shift"]},"web:macos":{code:"Space",modifiers:["primary","shift"]},"web:windows":{code:"Space",modifiers:["primary","shift"]}}),vs="[data-composer-input], [role='textbox'][aria-multiline='true']";function Yr(e){return e===void 0||typeof e.querySelector!="function"?!1:e.querySelector(vs)!=null}function Qn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}var Vr=e=>typeof e=="string"&&e!==""?e:void 0;function Je(e){let t=Qn(e,"uiSession")?.adapter?.current?.getSnapshot?.();if(t!==void 0)return Vr(t.key);let r=Qn(e,"sessions");return Vr(r?.list?.getSnapshot?.()?.current)}function Jr(e,n){try{let t=e.sessions?.scope?.(n);if(t===void 0)return!1;let o=Qn(t,"conversation")?.input?.for?.(t);return o===void 0||typeof o.focus!="function"?!1:(o.focus(),!0)}catch{return!1}}function Es(e){return(n={})=>{if(n.modal!=null)return{status:"pass"};if(!e.composerMounted())return{status:"pass"};let t=e.currentSessionId();return t===void 0?{status:"pass"}:{status:"handled",run:()=>{e.focusComposer(t)}}}}function Cs(e,n){return{id:ws,label:n,aliases:Ss,defaults:xs,regions:ks,modals:[],resolve:Es(e)}}function Xr(e,n,t,r){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Cs(n,t))}catch(o){return r?.(o instanceof Error?o.message:String(o)),()=>{}}}var Qr=Object.freeze({zh:{"overlay.aria":"\u9009\u62E9\u6A21\u578B","listbox.aria":"\u6A21\u578B\u5339\u914D\u9879","search.aria":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B","search.placeholder":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B\u2026","status.empty":"\u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\u3002","status.applying":"\u6B63\u5728\u5207\u6362\u2026",retry:"\u91CD\u8BD5","trigger.selectAria":"\u9009\u62E9\u6A21\u578B","trigger.aria":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.ariaEffort":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u63A8\u7406\u7B49\u7EA7 {effort}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.fallback":"\u9009\u62E9\u6A21\u578B","trigger.loading":"\u52A0\u8F7D\u6A21\u578B\u2026",[Ye]:"\u805A\u7126\u8F93\u5165\u6846","attach.copySkipped":"{count} \u4E2A\u9644\u4EF6\u6765\u81EA\u526A\u8D34\u677F\u3001\u6CA1\u6709\u672C\u5730\u8DEF\u5F84\uFF0C\u672A\u590D\u5236","attach.pasteMissing":"{count} \u4E2A\u9644\u4EF6\u5BF9\u5E94\u7684\u6587\u4EF6\u5DF2\u4E0D\u5B58\u5728\uFF0C\u672A\u7C98\u8D34","attach.pasteReferenced":"{count} \u4E2A\u9644\u4EF6\u8D85\u51FA\u5355\u6B21\u8BFB\u53D6\u4E0A\u9650\uFF0C\u5DF2\u6539\u4E3A\u8DEF\u5F84\u5F15\u7528","attach.copyFailed":"\u6D4F\u89C8\u5668\u62D2\u7EDD\u4E86\u8FD9\u6B21\u526A\u8D34\u677F\u5199\u5165","attach.pasteBusy":"\u6D88\u606F\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u7C98\u8D34","compaction.reading":"\u538B\u7F29 {count} \u6B21","compaction.readingOne":"\u538B\u7F29 1 \u6B21","compaction.tooltip":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21","compaction.tooltipWithFailures":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21\uFF0C\u53E6\u6709 {failures} \u6B21\u538B\u7F29\u5931\u8D25","tabs.nav":"Tab \u7BA1\u7406","tabs.heading":"Tab \u7BA1\u7406","tabs.chat":"\u5BF9\u8BDD","tabs.chatNote":"\u56FA\u5B9A\u5728\u6807\u7B7E\u680F\u6700\u524D\uFF0C\u4E0D\u53EF\u9690\u85CF\u6216\u62D6\u52A8","tabs.empty":"\u8FD8\u6CA1\u6709\u63D2\u4EF6\u6CE8\u518C\u4F1A\u8BDD\u6807\u7B7E\u3002","tabs.show":"\u5728\u6807\u7B7E\u680F\u663E\u793A{label}","tabs.hide":"\u4ECE\u6807\u7B7E\u680F\u9690\u85CF{label}","alias.nav":"\u6280\u80FD\u522B\u540D","alias.heading":"\u6280\u80FD\u522B\u540D","alias.prefix.title":"\u9700\u8981\u659C\u6760\u524D\u7F00","alias.prefix.on":"\u6253\u5F00\u5219\u9700\u8981\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.prefix.off":"\u6253\u5F00\u5219\u65E0\u9700\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.table.keyword":"\u5173\u952E\u8BCD","alias.table.target":"\u6280\u80FD\u6216\u547D\u4EE4","alias.table.params":"\u53C2\u6570","alias.table.paramsPlaceholder":"\u53EF\u9009\uFF0C\u5982 run","alias.table.actions":"\u64CD\u4F5C","alias.add":"\u6DFB\u52A0\u522B\u540D","alias.remove":"\u5220\u9664\u522B\u540D {keyword}","alias.unnamed":"\uFF08\u672A\u547D\u540D\uFF09","alias.empty":"\u8FD8\u6CA1\u6709\u522B\u540D\u3002\u4F8B\u5982\uFF1Awf \u2192 /flow-workflow run","alias.footnote":"\u8F93\u5165\u5173\u952E\u8BCD\u540E\u4ECE\u9762\u677F\u9009\u62E9\u5373\u53EF\u63D2\u5165\u5B8C\u6574\u8C03\u7528\uFF1B\u6539\u5B8C\u7ACB\u5373\u751F\u6548\u3002","alias.menu.section":"\u6280\u80FD\u522B\u540D","alias.menu.params":"\u53C2\u6570\uFF1A{value}","skill.metadata":"\u5143\u6570\u636E","skill.path":"\u5730\u5740","skill.usage.session":"\u672C\u4F1A\u8BDD\u8C03\u7528","skill.usage.workspace":"\u672C\u5DE5\u4F5C\u533A\u8C03\u7528","skill.params":"\u53C2\u6570","skill.hint.insert":"\u70B9\u51FB\u63D2\u5165","continue.label":"\u7EE7\u7EED","continue.sending":"\u7EE7\u7EED\u4E2D\u2026","continue.menuAria":"\u8BBE\u5B9A\u5B9A\u65F6\u7EE7\u7EED","continue.schedule":"\u5B9A\u65F6\u7EE7\u7EED","continue.hours":"\u5C0F\u65F6","continue.minutes":"\u5206\u949F","continue.set":"\u8BBE\u5B9A","continue.scheduling":"\u8BBE\u5B9A\u4E2D\u2026","continue.retryAfter":"\u6309\u5EFA\u8BAE\u65F6\u95F4","continue.scheduled":"\u5DF2\u8BBE\u5B9A","continue.scheduleFailed":"\u5B9A\u65F6\u7EE7\u7EED\u8BBE\u5B9A\u5931\u8D25","continue.invalidDelay":"\u8BF7\u586B\u5199\u6709\u6548\u7684\u5C0F\u65F6\u6216\u5206\u949F","continue.taskTitle":"\u7EE7\u7EED\u672C\u4F1A\u8BDD","link.copy":"\u590D\u5236","link.copied":"\u5DF2\u590D\u5236","link.copyFailed":"\u590D\u5236\u5931\u8D25","link.copyAria":"\u590D\u5236\u94FE\u63A5\u5730\u5740","image.reference":"\u5F15\u7528\u8DEF\u5F84","image.label":"\u56FE\u7247","image.noPath":"\u8FD9\u5F20\u56FE\u7247\u6CA1\u6709\u53EF\u5F15\u7528\u7684\u672C\u5730\u8DEF\u5F84","image.noSession":"\u5F53\u524D\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","image.failed":"\u5F15\u7528\u56FE\u7247\u8DEF\u5F84\u5931\u8D25","layout.nav":"\u5E03\u5C40","layout.heading":"\u5E03\u5C40","layout.float":"\u53F3\u4FA7\u680F\u4EE5\u6D6E\u7A97\u6253\u5F00","layout.floatHint":"\u6D6E\u5728\u5BF9\u8BDD\u4E4B\u4E0A\uFF0C\u4E0D\u6324\u538B\u6B63\u6587\uFF0C\u4E5F\u4E0D\u6539\u53D8\u7A97\u53E3\u5927\u5C0F\u3002\u5173\u6389\u540E\u56DE\u5230\u539F\u751F\u5206\u680F\u3002","layout.dismiss":"\u70B9\u51FB\u6D6E\u7A97\u5916\u90E8\u6536\u8D77","layout.dismissHint":"\u53F3\u4FA7\u680F\u4E0E\u7EC8\u7AEF\u5171\u7528\u8FD9\u6761\u89C4\u5219\uFF1B\u70B9\u8FDB\u53E6\u4E00\u4E2A\u6D6E\u7A97\u4E0D\u7B97\u5916\u90E8\u3002","layout.expandWindow":"\u6253\u5F00\u53F3\u4FA7\u680F\u65F6\u7A97\u53E3\u5411\u53F3\u6269\u5C55","layout.expandWindowHint":"\u53EA\u5728\u6D6E\u7A97\u5173\u95ED\u65F6\u751F\u6548\uFF1B\u9700\u8981\u684C\u9762\u7AEF\u3001\u53F3\u4FA7\u680F\u4EE5\u666E\u901A\u65B9\u5F0F\u6253\u5F00\uFF0C\u4E14\u5C4F\u5E55\u53F3\u4FA7\u6709\u7A7A\u95F4\u3002","input.nav":"\u8F93\u5165","input.heading":"\u8F93\u5165","input.triggerSwitch":"\u8F93\u5165\u89E6\u53D1\u65F6\u5207\u82F1\u6587","input.triggerSwitchHint":"\u6253\u51FA / \u6216 @ \u8BA9\u83DC\u5355\u5F00\u51FA\u65F6\uFF0C\u628A\u7CFB\u7EDF\u8F93\u5165\u6CD5\u5207\u5230\u82F1\u6587\uFF0C\u4E4B\u540E\u4E0D\u81EA\u52A8\u5207\u56DE\u3002\u9700\u8981 macOS \u4E0E im-select\u3002"},en:{"overlay.aria":"Select a model","listbox.aria":"Matching models","search.aria":"Search providers or models","search.placeholder":"Search providers or models\u2026","status.empty":"No models available.","status.applying":"Switching\u2026",retry:"Retry","trigger.selectAria":"Select model","trigger.aria":"Current model {model}, click to change","trigger.ariaEffort":"Current model {model}, reasoning effort {effort}, click to change","trigger.fallback":"Select model","trigger.loading":"Loading models\u2026",[Ye]:"Focus message input","attach.copySkipped":"{count} attachment(s) came from the clipboard with no local path and were not copied","attach.pasteMissing":"{count} attachment(s) no longer exist and were not pasted","attach.pasteReferenced":"{count} attachment(s) exceed the read limit and became path references","attach.copyFailed":"The browser refused this clipboard write","attach.pasteBusy":"A message is being sent; paste again in a moment","compaction.reading":"{count} compactions","compaction.readingOne":"1 compaction","compaction.tooltip":"This session's context was compressed {count} time(s)","compaction.tooltipWithFailures":"This session's context was compressed {count} time(s), with {failures} failed attempt(s)","tabs.nav":"Tabs","tabs.heading":"Tabs","tabs.chat":"Chat","tabs.chatNote":"Pinned to the front of the tab bar; it cannot be hidden or reordered","tabs.empty":"No plugin has registered a conversation tab yet.","tabs.show":"Show {label} in the tab bar","tabs.hide":"Hide {label} from the tab bar","alias.nav":"Skill aliases","alias.heading":"Skill aliases","alias.prefix.title":"Require a slash prefix","alias.prefix.on":"To open, type \u201C/\u201D to match","alias.prefix.off":"To open, type the keyword without \u201C/\u201D to match","alias.table.keyword":"Keyword","alias.table.target":"Skill or command","alias.table.params":"Arguments","alias.table.paramsPlaceholder":"Optional, e.g. run","alias.table.actions":"Actions","alias.add":"Add alias","alias.remove":"Delete alias {keyword}","alias.unnamed":"(unnamed)","alias.empty":"No aliases yet. For example: wf \u2192 /flow-workflow run","alias.footnote":"Type a keyword and pick from the panel to insert the full invocation; changes apply immediately.","alias.menu.section":"Skill aliases","alias.menu.params":"args: {value}","skill.metadata":"Metadata","skill.path":"Path","skill.usage.session":"This session","skill.usage.workspace":"This workspace","skill.params":"Arguments","skill.hint.insert":"Click to insert","continue.label":"Continue","continue.sending":"Continuing\u2026","continue.menuAria":"Schedule a later resume","continue.schedule":"Schedule a resume","continue.hours":"Hours","continue.minutes":"Minutes","continue.set":"Set","continue.scheduling":"Scheduling\u2026","continue.retryAfter":"Use suggested time","continue.scheduled":"Scheduled","continue.scheduleFailed":"Could not schedule the resume","continue.invalidDelay":"Enter a valid hour or minute","continue.taskTitle":"Resume this conversation","link.copy":"Copy","link.copied":"Copied","link.copyFailed":"Copy failed","link.copyAria":"Copy link address","image.reference":"Reference image path","image.label":"Image","image.noPath":"This image has no local path to reference","image.noSession":"No composer is available to receive the path","image.failed":"Could not reference the image path","layout.nav":"Layout","layout.heading":"Layout","layout.float":"Open the right panel as a floating card","layout.floatHint":"Floats over the conversation: the transcript keeps its width and the window keeps its size. Turn it off to return to the native column.","layout.dismiss":"Collapse a floating window on an outside click","layout.dismissHint":"Shared by the right panel and the terminal; clicking another floating window does not count as outside.","layout.expandWindow":"Expand the window when the right panel opens","layout.expandWindowHint":"Applies only while the floating card is off: desktop, normal panel presentation, and room on the right of the screen.","input.nav":"Input","input.heading":"Input","input.triggerSwitch":"Switch to English when a trigger opens","input.triggerSwitchHint":"When typing / or @ opens the trigger menu, the system input method moves to English and is not switched back afterwards. Needs macOS and im-select."}});var Zr="dsh-better-effort",Rs=`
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
`;function eo(e){if(e===void 0)return()=>{};if(e.getElementById(Zr)!==null)return()=>{};let n=e.createElement("style");return n.id=Zr,n.textContent=Rs,e.head.append(n),()=>{n.remove()}}var ro="dsh-better.layout-widths",Me=Object.freeze({sidebar:null,rightbar:null});function oo(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}function gn(e){if(e===void 0)return Me;let n;try{n=e.getItem(ro)}catch{return Me}if(n===null||n==="")return Me;let t;try{t=JSON.parse(n)}catch{return Me}if(typeof t!="object"||t===null||Array.isArray(t))return Me;let r=t;return{sidebar:no(r.sidebar),rightbar:no(r.rightbar)}}function io(e,n){if(e===void 0)return;let t={};n.sidebar!==null&&(t.sidebar=Math.round(n.sidebar)),n.rightbar!==null&&(t.rightbar=Math.round(n.rightbar));try{e.setItem(ro,JSON.stringify(t))}catch{}}function no(e){return oo(e)?Math.round(e):null}function ao(e){if(typeof e!="string")return Me;let n=e.trim().split(/\s+/).filter(t=>t!=="");return{sidebar:to(n[0]),rightbar:to(n[2])}}function to(e){if(e===void 0)return null;let n=/^([0-9]+(?:\.[0-9]+)?)px$/.exec(e);if(n===null)return null;let t=Number(n[1]);return oo(t)?Math.round(t):null}function so(e,n,t=null){return t==="sidebar"?n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:{}:t==="rightbar"?n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}:n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}}function lo(e,n){return{sidebar:n.sidebar??e.sidebar,rightbar:n.rightbar??e.rightbar}}function uo(e){let n=[];return e.sidebar!==null&&n.push({column:"sidebar",width:e.sidebar}),e.rightbar!==null&&n.push({column:"rightbar",width:e.rightbar}),n}var Ls="[data-shell-bottom]",Ts="[data-side]",As="data-better-floatbar",Is="[data-sidebar-right-panel]",Ps='[class*="_sidebarCol"]',Os='[class*="_rightbarCol"]',Ns=600;function _s(e){let t=e?.layout?.panels;if(typeof t!="object"||t===null)return;let r=t;if(!(typeof r.setSidebar!="function"&&typeof r.setRightbar!="function"))return r}function fo(e,n){let t=_s(e);if(t===void 0)return!1;let r=!1;for(let{column:o,width:i}of uo(n)){let a=o==="sidebar"?t.setSidebar:t.setRightbar;if(a!==void 0)try{a.call(t,i),r=!0}catch{}}return r}function co(e){return e.querySelector(Ls)?.parentElement??null}function Ds(e,n){let t=e.hasAttribute("data-sidebar-collapsed"),r=e.hasAttribute("data-rightbar-collapsed"),o=ao(n?.getComputedStyle(e).gridTemplateColumns);return{sidebar:t?null:o.sidebar??Zn(e.querySelector(Ps)),rightbar:Ms(e)??(r?null:o.rightbar??Zn(e.querySelector(Os)))}}function Ms(e){return e.hasAttribute(As)?Zn(e.querySelector(Is)):null}function Zn(e){if(e===null)return null;let n=e.getBoundingClientRect().width;return Number.isFinite(n)&&n>0?Math.round(n):null}function po(e){let{document:n,storage:t}=e,r=null,o=null,i=0,a=!1,s=null,l=()=>n.defaultView,c=()=>(r!==null&&r.isConnected||(r=co(n)),r),u=()=>{let m=c();return m===null?null:Ds(m,l())},p=m=>{let y=m?.getAttribute("data-side");return y==="sidebar"||y==="rightbar"?y:null},h=m=>{let y=u();if(y===null)return;let v=so(m.before,y,m.side);v.sidebar===void 0&&v.rightbar===void 0||io(t,lo(gn(t),v))},d=m=>{if(s!==null)return;let y=m.target,v=typeof y?.closest=="function"?y.closest(Ts):null;if(v===null)return;let k=u();k!==null&&(s={side:p(v),before:k})},f=()=>{let m=s;if(s=null,m===null)return;let y=l()?.requestAnimationFrame;if(y===void 0){h(m);return}y.call(l(),()=>h(m))},g=()=>{if(o=null,a)return;let m=co(n);if(m!==null){r=m;return}if(i>=Ns)return;i+=1;let y=l()?.requestAnimationFrame;y!==void 0&&(o=y.call(l(),g))};return{attach(){a=!1,i=0;let m=l();return m?.addEventListener("pointerdown",d,!0),m?.addEventListener("pointerup",f,!0),m?.addEventListener("pointercancel",f,!0),g(),()=>{a=!0,s=null,r=null,m?.removeEventListener("pointerdown",d,!0),m?.removeEventListener("pointerup",f,!0),m?.removeEventListener("pointercancel",f,!0),o!==null&&m?.cancelAnimationFrame(o),o=null}}}}var go="dsh-better.panel-grow",Fe=Object.freeze({expandWindow:!0}),Fs=2;function mn(e){if(e===void 0)return Fe;let n;try{n=e.getItem(go)}catch{return Fe}if(n===null||n==="")return Fe;let t;try{t=JSON.parse(n)}catch{return Fe}if(typeof t!="object"||t===null||Array.isArray(t))return Fe;let r=t.expandWindow;return typeof r=="boolean"?{expandWindow:r}:Fe}function mo(e,n){if(e!==void 0)try{e.setItem(go,JSON.stringify({expandWindow:n.expandWindow}))}catch{}}function ho(e){let{growth:n,geometry:t,panelWidth:r}=e;if(!e.enabled)return{action:null,growth:n,reason:"disabled"};if(!e.desktop)return{action:null,growth:n,reason:"web"};if(!e.track||e.fullscreen)return{action:null,growth:n,reason:"presentation"};if(n!==null)return{action:null,growth:n,reason:"already-grown"};if(r<=0)return{action:null,growth:n,reason:"no-panel"};let o=Ws(t);if(o>=r)return{action:{kind:"resize",width:Math.round(t.outerWidth+r),height:t.outerHeight},growth:{base:t.outerWidth,added:r,movedLeft:0,baseX:t.screenX},reason:"grown"};let i=t.screenX>0?t.screenX:0,a=Math.min(r,Math.max(0,o)+i);if(a<r/2)return{action:null,growth:null,reason:"no-room"};let s=Math.max(0,a-Math.max(0,o));return{action:{kind:"resize",width:Math.round(t.outerWidth+a),height:t.outerHeight,...s>0?{x:Math.round(t.screenX-s)}:{}},growth:{base:t.outerWidth,added:a,movedLeft:s,baseX:t.screenX},reason:"grown"}}function yo(e){let{growth:n,geometry:t}=e;return n===null||e.fullscreen||!e.desktop?{action:null,growth:null}:Math.abs(t.outerWidth-(n.base+n.added))>Fs?{action:null,growth:null}:{action:{kind:"resize",width:Math.round(n.base),height:t.outerHeight,...n.movedLeft>0?{x:n.baseX}:{}},growth:null}}function Ws(e){return e.screenX<0?0:e.availWidth-e.screenX-e.outerWidth}var hn=require("react"),j=require("react/jsx-runtime");function Hs(e){return{heading:e("layout.heading"),floatRow:e("layout.float"),floatHint:e("layout.floatHint"),dismissRow:e("layout.dismiss"),dismissHint:e("layout.dismissHint"),growRow:e("layout.expandWindow"),growHint:e("layout.expandWindowHint")}}function wo(e){let n=Hs(e.translate),[t,r]=(0,hn.useState)(()=>e.float().float),[o,i]=(0,hn.useState)(()=>e.dismiss().dismissOnOutsideClick),[a,s]=(0,hn.useState)(()=>e.grow().expandWindow);return(0,j.jsxs)("section",{className:"dsh-better-layout-page","data-testid":"layout-section",children:[(0,j.jsx)("h2",{className:"dsh-better-layout-heading",children:n.heading}),(0,j.jsxs)("label",{className:"dsh-better-layout-row",children:[(0,j.jsx)("span",{className:"dsh-better-layout-title",children:n.floatRow}),(0,j.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"sidebar-float-switch",checked:t,onChange:l=>{let c=l.target.checked;r(c),e.saveFloat({float:c})}})]}),(0,j.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"sidebar-float-hint",children:n.floatHint}),(0,j.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,j.jsx)("span",{className:"dsh-better-layout-title",children:n.dismissRow}),(0,j.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"float-dismiss-switch",disabled:!t,checked:o,onChange:l=>{let c=l.target.checked;i(c),e.saveDismiss({dismissOnOutsideClick:c})}})]}),(0,j.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"float-dismiss-hint",children:n.dismissHint}),(0,j.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,j.jsx)("span",{className:"dsh-better-layout-title",children:n.growRow}),(0,j.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"panel-grow-switch",disabled:t,checked:a,onChange:l=>{let c=l.target.checked;s(c),e.saveGrow({expandWindow:c})}})]}),(0,j.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"panel-grow-hint",children:n.growHint})]})}var Bs=`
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
`,bo="dsh-better/layout.css";function So(e){let n=`style[data-plugin-css=${JSON.stringify(bo)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=bo,t.textContent=Bs,e.head.append(t),()=>{t.remove()}}var xo=require("react"),me=require("react/jsx-runtime");function Gs(e){return{heading:e("input.heading"),triggerSwitch:e("input.triggerSwitch"),triggerSwitchHint:e("input.triggerSwitchHint")}}function vo(e){let n=Gs(e.translate),[t,r]=(0,xo.useState)(()=>e.enabled);return(0,me.jsxs)("section",{className:"dsh-better-input-page","data-testid":"input-section",children:[(0,me.jsx)("h2",{className:"dsh-better-input-heading",children:n.heading}),(0,me.jsxs)("label",{className:"dsh-better-input-row",children:[(0,me.jsx)("span",{className:"dsh-better-input-title",children:n.triggerSwitch}),(0,me.jsx)("input",{type:"checkbox",className:"dsh-better-input-switch","data-testid":"ime-switch",checked:t,onChange:o=>{let i=o.target.checked;r(i),e.saveEnabled(i)}})]}),(0,me.jsx)("p",{className:"dsh-better-input-hint","data-testid":"ime-switch-hint",children:n.triggerSwitchHint})]})}var Us=`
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
`,ko="dsh-better/input.css";function Eo(e){let n=`style[data-plugin-css=${JSON.stringify(ko)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=ko,t.textContent=Us,e.head.append(t),()=>{t.remove()}}var $s="[data-sidebar-right-session]:not([hidden]) [data-sidebar-right-panel]",zs="[data-sidebar-right-panel]",qs="[data-rightbar-col]",xe="data-better-panel-grow",Co="dsh-better-panel-grow",js=`
[${xe}] { transition: none !important; }
[${xe}] [data-side] { transition: none !important; }
[${xe}] [data-dockkit-host="dock"],
[${xe}] [data-dockkit-empty],
[${xe}] [data-dockkit-divider] { transition: none !important; }
`.trim(),et=Symbol.for("dsh-better.panel-grow");function Ao(e){let{layout:n,window:t,document:r}=e;if(Ro(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=null,l,c=!1,u=(d,f)=>{o.call(n,d,f),a=f;try{let g=r.documentElement.dataset.fullscreen==="true",m=Ks(r),y=ho({enabled:mn(e.storage).expandWindow,desktop:e.desktop,track:d,fullscreen:g||f,panelWidth:m,geometry:Lo(t),growth:s});To(t,y.action),s=y.growth,y.reason==="grown"&&l===void 0?l=Vs(r):y.reason==="disabled"&&(l?.(),l=void 0)}catch{}},p=()=>{i.call(n);try{let d=r.documentElement.dataset.fullscreen==="true",f=yo({desktop:e.desktop,fullscreen:d||a,geometry:Lo(t),growth:s});To(t,f.action),s=f.growth}catch{}};return n.openRightbar=u,n.closeRightbar=p,Object.defineProperty(n,et,{value:{open:u,close:p},enumerable:!1,configurable:!0}),()=>{c||(c=!0,s=null,l?.(),l=void 0,n.openRightbar===u&&(n.openRightbar=o),n.closeRightbar===p&&(n.closeRightbar=i),Ro(n)?.open===u&&Reflect.deleteProperty(n,et))}}function Ro(e){let n=e[et];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function Ks(e){let t=(e.querySelector($s)??e.querySelector(zs))?.getBoundingClientRect().width??0;return Number.isFinite(t)?t:0}function Lo(e){return{outerWidth:e.outerWidth,outerHeight:e.outerHeight,screenX:e.screenX,screenY:e.screenY,availWidth:e.screen.availWidth}}function To(e,n){if(n!==null)try{e.resizeTo(n.width,n.height),n.x!==void 0&&e.moveTo(n.x,e.screenY)}catch{}}function Vs(e){let n=e.querySelector(qs)?.parentElement;if(!(!n||n.setAttribute===void 0))return Ys(e),n.setAttribute(xe,""),()=>n.removeAttribute?.(xe)}function Ys(e){if(e.getElementById?.(Co)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=Co,n.textContent=js,e.head.appendChild(n))}var Oo="dsh.float-dismiss",We=Object.freeze({dismissOnOutsideClick:!0});function yn(e){if(e===void 0)return We;let n;try{n=e.getItem(Oo)}catch{return We}if(n===null||n==="")return We;let t;try{t=JSON.parse(n)}catch{return We}if(typeof t!="object"||t===null||Array.isArray(t))return We;let r=t.dismissOnOutsideClick;return typeof r=="boolean"?{dismissOnOutsideClick:r}:We}function No(e,n){if(e!==void 0)try{e.setItem(Oo,JSON.stringify({dismissOnOutsideClick:n.dismissOnOutsideClick}))}catch{}}function _o(e){let n=e;return n===null||typeof n!="object"||typeof n.closest!="function"?!1:!nt(e,Js)}function nt(e,n){let t=e;return t===null||typeof t!="object"||typeof t.closest!="function"?!1:t.closest(n)!==null}var Io=['[role="menu"]','[role="listbox"]','[role="dialog"]','[aria-modal="true"]',"[data-shortcut-modal]",'[data-popup-open="true"]'].join(",");function Po(e){let n=e;return n===null||typeof n!="object"||n.hidden===!0||typeof n.getAttribute=="function"&&n.getAttribute("aria-hidden")==="true"?!1:typeof n.checkVisibility=="function"?n.checkVisibility():typeof n.getClientRects=="function"?n.getClientRects().length>0:!0}function Do(e){if(typeof e.querySelectorAll=="function")return Array.from(e.querySelectorAll(Io)).some(Po);let n=e.querySelector(Io);return n!==null&&Po(n)}var Js=["[data-dsh-float-surface]","[data-side]",'[role="menu"]','[role="listbox"]','[role="dialog"]','[role="tooltip"]','[aria-modal="true"]','[data-popup-open="true"]',"[data-shortcut-modal]"].join(",");var Mo="dsh-better.sidebar-float",He=Object.freeze({float:!0});function ve(e){if(e===void 0)return He;let n;try{n=e.getItem(Mo)}catch{return He}if(n===null||n==="")return He;let t;try{t=JSON.parse(n)}catch{return He}if(typeof t!="object"||t===null||Array.isArray(t))return He;let r=t.float;return typeof r=="boolean"?{float:r}:He}function Fo(e,n){if(e!==void 0)try{e.setItem(Mo,JSON.stringify({float:n.float}))}catch{}}var Go="[data-rightbar-col]",bn="[data-sidebar-right-panel][data-sidebar-right-open]",Xe="data-better-floatbar",Wo="dsh-better-sidebar-float",Ho="[data-sidebar-right-toggle]",ot="data-dsh-float-surface",Xs="[data-sidebar-right-panel]["+ot+"]",Qs=`
[${Xe}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) { overflow: visible; }
[${Xe}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) > div:first-child {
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
[${Xe}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-pane][data-dockkit-column='0'] {
  border-left: none;
}
`.trim(),rt=Symbol.for("dsh-better.sidebar-float");function Uo(e){let{layout:n,document:t,storage:r}=e;if(Bo(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=f=>{ve(r).float&&yn(r).dismissOnOutsideClick&&t.querySelector(bn)!==null&&(nt(f.target,"[data-sidebar-right-expand]")||_o(f.target)&&t.querySelector(Ho)?.click?.())},l=t.defaultView??t;l.addEventListener?.("pointerdown",s,!0);let c=f=>{f.key==="Escape"&&(f.defaultPrevented===!0||f.isComposing===!0||ve(r).float&&t.querySelector(bn)!==null&&(Do(t)||(f.preventDefault?.(),f.stopPropagation?.(),t.querySelector(Ho)?.click?.())))};l.addEventListener?.("keydown",c,!0);let u=(f,g)=>{let m=ve(r).float;o.call(n,m?!1:f,g),m?Zs(t):tt(t)},p=()=>{i.call(n),tt(t)};n.openRightbar=u,n.closeRightbar=p,Object.defineProperty(n,rt,{value:{open:u,close:p},enumerable:!1,configurable:!0});let d=t.querySelector(bn);return d!==null&&ve(r).float&&u(!1,d.getAttribute?.("data-sidebar-right-panel")==="fullscreen"),()=>{a||(a=!0,tt(t),l.removeEventListener?.("pointerdown",s,!0),l.removeEventListener?.("keydown",c,!0),n.openRightbar===u&&(n.openRightbar=o),n.closeRightbar===p&&(n.closeRightbar=i),Bo(n)?.open===u&&Reflect.deleteProperty(n,rt))}}function Bo(e){let n=e[rt];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function Zs(e){let n=e.querySelector(Go)?.parentElement;n!=null&&(el(e),n.setAttribute?.(Xe,""),e.querySelector(bn)?.setAttribute?.(ot,""))}function tt(e){e.querySelector(Go)?.parentElement?.removeAttribute?.(Xe),e.querySelector(Xs)?.removeAttribute?.(ot)}function el(e){if(e.getElementById?.(Wo)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=Wo,n.textContent=Qs,e.head.appendChild(n))}var $o="sessionCompaction";var zo="dsh-better-compaction",it="dshBetter_compactionStat",nl=`
.${it} {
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

`;function qo(e){if(e===void 0)return()=>{};if(e.getElementById(zo)!==null)return()=>{};let n=e.createElement("style");return n.id=zo,n.textContent=nl,e.head.append(n),()=>{n.remove()}}var Ko=require("react/jsx-runtime");function tl(e,n){if(e===void 0||n===void 0)return null;let{compactions:t,failures:r}=e;if(!Number.isSafeInteger(t)||t<=0)return null;let o=t===1?n("compaction.readingOne"):n("compaction.reading",{count:t}),i=Number.isSafeInteger(r)&&r>0?n("compaction.tooltipWithFailures",{count:t,failures:r}):n("compaction.tooltip",{count:t});return{text:o,tooltip:i}}function rl(){}function jo({useProjection:e,t:n}){let r=tl((e??rl)($o),n);return r===null?null:(0,Ko.jsx)("span",{className:it,"data-dsh-better":"compaction-stat",title:r.tooltip,children:r.text})}var at="conversation.composer.dock",Vo="better-compaction";var Q=require("react");var wn="continue",lt="conversation.chat.turnTail",Yo="better-continue";var ol=new Set(["aborted","interrupted"]),Jo=new Set(["RATE_LIMIT","QUOTA","ACCOUNT_QUOTA"]);function Xo(e){let n=e.end?.reason,t=n?.kind,r=t!==void 0&&ol.has(t),o=n?.error?.code,i=t==="error"&&typeof o=="string"&&Jo.has(o);return!r&&!i?!1:e.latest&&!e.pending}function Sn(e){let n=e?.reason?.error?.providerRetryAfterMs;return typeof n!="number"||!Number.isFinite(n)?null:st(n)}var il=10080*60*1e3;function st(e){return Math.max(1,Math.ceil(e/6e4))*60}var al=/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?/u;function sl(e){if(typeof e!="string")return null;let n=al.exec(e);if(n===null)return null;let[,t,r,o,i,a,s]=n;if(t===void 0||r===void 0||o===void 0||i===void 0||a===void 0)return null;let l=[t,r,o,i,a,s??"0"].map(Number),[c,u,p,h,d,f]=l;if(c===void 0||u===void 0||p===void 0||h===void 0||d===void 0||f===void 0)return null;let g=new Date(c,u-1,p,h,d,f);return g.getFullYear()===c&&g.getMonth()===u-1&&g.getDate()===p&&g.getHours()===h&&g.getMinutes()===d&&g.getSeconds()===f?g.getTime():null}function ll(e){if(e!==void 0)for(let n=e.length-1;n>=0;n-=1){let t=e[n]?.attempts;if(!(t===void 0||t.length===0))return t[t.length-1]}}function Qo(e,n){let t=ll(e)?.failure,r=t?.code;if(typeof r!="string"||!Jo.has(r))return null;let o=t?.providerRetryAfterMs;if(typeof o=="number"&&Number.isFinite(o))return st(o);let i=sl(t?.message);if(i===null)return null;let a=i-n;return a<=0||a>il?null:st(a)}function ei(e,n){if(!Number.isFinite(e)||!Number.isFinite(n)||e<0||n<0)return null;let t=e*3600+n*60;return t>0?t:null}function dl(e,n,t){return{title:t,prompt:wn,timing:{kind:"after",after_seconds:n},target:{kind:"session",sessionId:e}}}function ul(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}function Zo(e){return e instanceof Error&&e.message.trim()?e.message:typeof e=="string"&&e.trim()?e:"\u5BBF\u4E3B\u672A\u7ED9\u51FA\u539F\u56E0"}async function ni(e,n,t,r){let o=dl(n,t,r),i;try{i=await e.create(o)}catch(a){throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${Zo(a)}`)}if(ul(i))throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${Zo(i.error)}`)}var ti="dsh-better-continue",Ce="dshBetter_continue",dt="dshBetter_continueStandalone",ut="dshBetter_continueRow",Ee="dshBetter_continueMenu",ct="dshBetter_continueError",kn="dshBetter_continueSchedule",ft="dshBetter_continueScheduleFields",xn="dshBetter_continueScheduleField",Qe="dshBetter_continueScheduleInput",pt="dshBetter_continueScheduleActions",Re="dshBetter_continueScheduleAction",gt="dshBetter_continueScheduleError",mt="dshBetter_continueScheduleStatus",cl=`
.${ut} {
  position: relative;
  align-self: flex-end;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: 4px;
}

.${Ce} {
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
.${dt} {
  border-radius: var(--dsw-radius-sm, 6px);
}

.${Ce}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${Ce}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

/* Disabled covers both halves of the pressed state: the request is in flight, so
   the button must not invite a second one, and the dimming is what says so. */
.${Ce}:disabled {
  cursor: default;
  opacity: 0.6;
}

.${Ee} {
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

.${Ee}:hover:not(:disabled),
.${Ee}[aria-expanded="true"] {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${Ee}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${Ee}:disabled {
  cursor: default;
  opacity: 0.6;
}

/* The failure line sits under the button in the same column. It is a sibling
   rather than a wrapper so the button keeps its own alignment. */
.${ct} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-state-business-primary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}

/* Opaque on purpose: the panel floats over arbitrary transcript content. The
   skin may publish layer-2 as a translucent ground colour, so the solid twin
   pins alpha 1 while keeping the hue the skin chose. */
.${kn} {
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
  .${kn} {
    animation: none;
  }
}

.${ft} {
  display: flex;
  gap: 8px;
}

.${xn} {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 4px;
  color: var(--dsw-alias-label-secondary);
}

.${Qe} {
  box-sizing: border-box;
  width: 100%;
  padding: 2px 6px;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm, 6px);
}

.${Qe}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${pt} {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.${Re} {
  padding: 2px 8px;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
  white-space: nowrap;
}

.${Re}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}

.${Re}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${Re}:disabled {
  cursor: default;
  opacity: 0.6;
}

.${gt} {
  color: var(--dsw-alias-state-business-primary);
}

.${mt} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-label-secondary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}
`;function ri(e){if(e===void 0)return()=>{};if(e.getElementById(ti)!==null)return()=>{};let n=e.createElement("style");return n.id=ti,n.textContent=cl,e.head.append(n),()=>{n.remove()}}var W=require("react/jsx-runtime"),fl="model-retry",oi=[];function pl(e){return e instanceof Error?e.message:String(e)}function gl(e,n){return e.length>0&&e[e.length-1]===n}function ht(){}function ii(e){return e.trim()===""?Number.NaN:Number(e)}function ml({t:e,hours:n=1,minutes:t=0,retryAfterSeconds:r=null,busy:o=!1,error:i=null,onHoursChange:a=()=>{},onMinutesChange:s=()=>{},onSubmit:l=()=>{},onRetryAfter:c=()=>{}}){let u=typeof r=="number"&&Number.isFinite(r)&&r>0?r:null;return(0,W.jsxs)("div",{className:kn,"data-testid":"better-continue-schedule",role:"group","aria-label":e("continue.schedule"),children:[(0,W.jsxs)("div",{className:ft,children:[(0,W.jsxs)("label",{className:xn,children:[(0,W.jsx)("span",{children:e("continue.hours")}),(0,W.jsx)("input",{className:Qe,"data-testid":"better-continue-hours",type:"number",min:"0",step:"1",value:n,"aria-label":e("continue.hours"),onChange:p=>a(ii(p.currentTarget.value))})]}),(0,W.jsxs)("label",{className:xn,children:[(0,W.jsx)("span",{children:e("continue.minutes")}),(0,W.jsx)("input",{className:Qe,"data-testid":"better-continue-minutes",type:"number",min:"0",step:"1",value:t,"aria-label":e("continue.minutes"),onChange:p=>s(ii(p.currentTarget.value))})]})]}),(0,W.jsxs)("div",{className:pt,children:[(0,W.jsx)("button",{type:"button",className:Re,"data-testid":"better-continue-schedule-submit",disabled:o,onClick:l,children:e(o?"continue.scheduling":"continue.set")}),u===null?null:(0,W.jsx)("button",{type:"button",className:Re,"data-testid":"better-continue-retry-after",disabled:o,onClick:c,children:e("continue.retryAfter")})]}),i===null?null:(0,W.jsx)("span",{className:gt,role:"alert",children:i})]})}function ai({turn:e,sessionId:n,useChat:t,useSession:r,useInput:o,t:i,submitContinue:a,scheduleContinue:s,retryAfterSeconds:l}){let c=t??ht,u=r??ht,p=o??ht,h=c(M=>M),d=u(M=>M),f=p(M=>M),[g,m]=(0,Q.useState)(!1),[y,v]=(0,Q.useState)(null),[k,L]=(0,Q.useState)(!1),[P,B]=(0,Q.useState)(1),[E,C]=(0,Q.useState)(0),[b,A]=(0,Q.useState)(!1),[_,D]=(0,Q.useState)(null),[V,Y]=(0,Q.useState)(!1),F=(0,Q.useRef)(null),J=e===void 0?oi:h?.nodes?.turnDataSource?.(e.turn,fl)?.getSnapshot()??oi;(0,Q.useEffect)(()=>{if(!k||typeof document>"u")return;let M=se=>{se.key==="Escape"&&L(!1)},re=se=>{let ce=F.current;ce!==null&&se.target instanceof Node&&!ce.contains(se.target)&&L(!1)};return document.addEventListener("keydown",M),document.addEventListener("pointerdown",re),()=>{document.removeEventListener("keydown",M),document.removeEventListener("pointerdown",re)}},[k]);let ie=e!==void 0&&gl(h?.timeline.turnOrder??[],e.turn),we=(d?.pendingSubmissions?.length??0)>0||ge(f?.phase);if(e===void 0||n===void 0||a===void 0||i===void 0||!Xo({end:e.end?.data,latest:ie,pending:we}))return null;let x=l??Sn(e.end?.data)??Qo(J,Date.now()),I=typeof x=="number"&&Number.isFinite(x)&&x>0?x:null,T=s,U=T===void 0?`${Ce} ${dt}`:Ce,z=()=>{m(!0),v(null),a(n).catch(M=>{m(!1),v(pl(M))})},ae=()=>{L(M=>!M),D(null),Y(!1)},te=()=>{I!==null&&(B(Math.floor(I/3600)),C(Math.floor(I%3600/60)))},ze=()=>{let M=ei(P,E);if(M===null){D(i("continue.invalidDelay"));return}T===void 0||b||(A(!0),D(null),T(n,M).then(()=>{A(!1),L(!1),Y(!0)}).catch(()=>{A(!1),D(i("continue.scheduleFailed"))}))};return(0,W.jsxs)("div",{className:ut,ref:F,children:[(0,W.jsx)("button",{type:"button",className:U,"data-testid":"better-continue",disabled:g,onClick:z,children:i(g?"continue.sending":"continue.label")}),T===void 0?null:(0,W.jsx)("button",{type:"button",className:Ee,"data-testid":"better-continue-menu","aria-expanded":k,"aria-haspopup":"dialog","aria-label":i("continue.menuAria"),onClick:ae,children:"\u25BE"}),k&&T!==void 0?(0,W.jsx)(ml,{t:i,hours:P,minutes:E,retryAfterSeconds:I,busy:b,error:_,onHoursChange:B,onMinutesChange:C,onSubmit:ze,onRetryAfter:te}):null,y===null?null:(0,W.jsx)("span",{className:ct,role:"alert",children:y}),V&&!k?(0,W.jsx)("span",{className:mt,role:"status",children:i("continue.scheduled")}):null]})}var si="dsh-better-settings-surface",hl='[data-shortcut-modal="settings"]',yl=`
${hl} {
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
}
`;function li(e){if(e===void 0)return()=>{};if(e.getElementById(si)!==null)return()=>{};let n=e.createElement("style");return n.id=si,n.textContent=yl,e.head.append(n),()=>{n.remove()}}var bl="/better/api/image-path";async function di(e){let n=globalThis.crypto?.subtle;if(n!==void 0)try{let t=await n.digest("SHA-256",e);return[...new Uint8Array(t)].map(r=>r.toString(16).padStart(2,"0")).join("")}catch{return}}var wl=/^(?:blob:|data:|https?:)/iu;async function yt(e,n=bt()){let t=e.path?.trim();if(t!==void 0&&t!=="")return t;if(!wl.test(e.url))return;let r=await n.readBytes(e.url);if(r===void 0||r.byteLength===0)return;let o=await n.digest(r);if(!(o===void 0||o===""))return n.lookup(o)}function bt(){return{readBytes:async e=>{try{let n=await fetch(e);return n.ok?await n.arrayBuffer():void 0}catch{return}},digest:di,lookup:async e=>{try{let n=await fetch(`${bl}?sha256=${encodeURIComponent(e)}`,{credentials:"same-origin"});if(!n.ok)return;let t=await n.json();return typeof t.path=="string"&&t.path!==""?t.path:void 0}catch{return}}}}function wt(e){let n=e.replace(/\\/gu,"/"),t=n.startsWith("//"),r=n.replace(/^\/+/u,"").split("/").map(o=>encodeURIComponent(o).replace(/%3A/giu,":")).join("/");return`dsh-resource://file/absolute/${t?"/":""}${r}`}var ui="dsh-better-image-attachment",Ze="dshBetter_imageRef",Sl=`
.${Ze} {
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
  max-width: 240px;
  color: var(--dsw-alias-state-business-primary);
  white-space: nowrap;
  vertical-align: baseline;
}
.${Ze} > .dshBetter_imageRefMarker {
  flex: none;
  font-weight: 500;
}
.${Ze} > .dshBetter_imageRefLabel {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
`;function ci(e){if(e===void 0)return()=>{};if(e.getElementById(ui)!==null)return()=>{};let n=e.createElement("style");return n.id=ui,n.textContent=Sl,e.head.append(n),()=>n.remove()}var en=require("react/jsx-runtime");function fi(e){return(0,en.jsxs)("span",{className:Ze,title:e.raw,children:[(0,en.jsx)("span",{className:"dshBetter_imageRefMarker","aria-hidden":!0,children:"@"}),(0,en.jsx)("span",{className:"dshBetter_imageRefLabel",children:e.node.data.label})]})}var Be=require("react/jsx-runtime"),St="better.image.reference";function pi(){return(0,Be.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[(0,Be.jsx)("rect",{x:"2",y:"2.5",width:"12",height:"11",rx:"2",stroke:"currentColor",strokeWidth:"1.1"}),(0,Be.jsx)("circle",{cx:"5.7",cy:"6",r:"1",fill:"currentColor"}),(0,Be.jsx)("path",{d:"M3 11.2 6.1 8.1l2.2 2.1L10.4 8l2.6 2.6",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round"})]})}var mi="lionad.image",kl="@",kt="better.image-attachment",xl="reference";function vl(e,n){if(n===void 0||n==="")return e;let t=i=>i.replace(/\\/gu,"/").replace(/\/+$/u,""),r=t(e),o=t(n);return o===""||r.length<=o.length||r.slice(0,o.length).toLowerCase()!==o.toLowerCase()||r.charAt(o.length)!=="/"?e:r.slice(o.length+1)}function hi(e){let n=e.replace(/\\/gu,"/").replace(/\/+$/u,""),t=n.lastIndexOf("/");return t<0?n:n.slice(t+1)}var El=/\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64})$/iu;function yi(e){return El.exec(e.replace(/\\/gu,"/"))?.[1]?.toLowerCase()}function Cl(e,n){let t=yi(e);return t===void 0?e:`${n("image.label")} \xB7 ${t.slice(0,8)}`}function Rl(e,n,t=e,r=o=>o){let o=n?.trim()||hi(e)||"image",i={path:e,absolute:t,name:o};return{path:e,absolute:t,label:Cl(e,r),...yi(e)===void 0?{appearance:"file"}:{},text:Ve(e),ref:JSON.stringify(i)}}function bi(e){let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(!(typeof t.path!="string"||t.path===""))return{path:t.path,absolute:typeof t.absolute=="string"&&t.absolute!==""?t.absolute:t.path,name:typeof t.name=="string"&&t.name!==""?t.name:hi(t.path)}}function wi(e){let n=bi(e);return n===void 0?`@${e}`:Ve(n.path)}function Ll(e){return Promise.resolve(wi(e))}function Tl(e,n){let t={source:mi,ref:n.ref,label:n.label,clipboardText:n.text,...n.appearance===void 0?{}:{appearance:n.appearance}};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0&&e.insertReference(t,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(t,i))return"reference"}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.text,r)?"text":"failed"}async function Al(e,n){let t;try{t=await n.resolvePath(e)}catch{t=void 0}if(t===void 0)return n.notify(n.translate("image.noPath")),!1;let r=e.sessionId??n.currentSessionId();if(r===void 0)return n.notify(n.translate("image.noSession")),!1;let o=n.inputFor(r);if(o===void 0)return n.notify(n.translate("image.noSession")),!1;let i=Rl(vl(t,n.cwdOf(r)),e.name,t,n.translate);return Tl({captureSpan:()=>o.actions?.captureInsertion?.(),insertReference:(s,l)=>o.insertReference?.(s,l)??!1,insertText:(s,l)=>o.actions?.insertText?.(s,l)??!1,canInsertReference:n.canInsertReference()},i)==="failed"?(o.notify===void 0?n.notify(n.translate("image.failed")):o.notify("error",n.translate("image.failed")),!1):(o.focus?.(),!0)}var Il=/\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/iu;function Pl(e=()=>!1){return{trigger:kl,name:mi,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:wi,serialize:Ll},openReference(n,t){let r=bi(t.ref);if(r===void 0||!Il.test(r.absolute))return!1;try{return e(r.absolute)}catch{return!1}}}}var gi=/@(\S*\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64}))/gu;function Ol(e){return{id:kt,order:20,match(n,t){gi.lastIndex=t;let r=gi.exec(n);if(r===null||r.index===void 0)return;let o=r[1]??"",i=r[2]??"";if(!(o===""||i===""))return{id:kt,start:r.index,end:r.index+r[0].length,data:{path:o,label:`${e("image.label")} \xB7 ${i.slice(0,8)}`}}}}}function Nl(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function")try{return t.call(e,n)}catch{return}return e[n]}function _l(e,n){let r=e.sessions?.list?.getSnapshot?.()?.byId?.[n];return typeof r?.cwd=="string"&&r.cwd!==""?r.cwd:void 0}function Dl(e,n){try{let r=e.sessions?.scope?.(n);return r===void 0?void 0:Nl(r,"conversation")?.input?.for?.(r)}catch{return}}function Si(e,n){let t=n.pathDeps??bt(),r=!1,o=e.inject?.(["inputTriggers"],u=>{u.inputTriggers!==void 0&&u.effect(()=>{let p=u.inputTriggers.registerSource(Pl(n.openPath??(()=>!1)));return r=!0,()=>{r=!1,p()}},"dsh-better: image reference source")}),i=e.inject?.(["uiConversation"],u=>{let p=u.uiConversation?.userText;p!==void 0&&u.effect(()=>p.register(Ol(n.translate)),"dsh-better: image attachment label")}),a=e.slots,s=a?.inject?.("conversation.user.text.node",()=>a.register({name:"conversation.user.text.node",key:kt,priority:100},fi)),l=a?.inject?.("contextMenu.icon",()=>a.register({name:"contextMenu.icon",key:St},pi)),c=e.inject?.(["contextMenus"],u=>{u.contextMenus!==void 0&&u.effect(()=>u.contextMenus.register({id:"better.image.reference",target:"image",order:40,resolve:p=>p.path===void 0&&/^https?:/iu.test(p.url)?[]:[{id:xl,label:n.translate("image.reference"),icon:{key:St},run:async()=>{await Al(p,{translate:n.translate,resolvePath:h=>yt(h,t),currentSessionId:n.currentSessionId,cwdOf:h=>_l(e,h),inputFor:h=>Dl(e,h),canInsertReference:()=>r,notify:h=>u.contextMenus.notify(h)})}}]}),"dsh-better: image reference menu")});return()=>{o?.(),i?.(),s?.(),l?.(),c?.()}}var xt="dsh-better-link-hover",oe="dshBetter_linkHover",vn="dshBetter_linkHoverAddress",Ge="dshBetter_linkHoverCopy",ki=`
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
.${vn} {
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
`;function xi(e){if(e===void 0)return()=>{};if(e.getElementById(xt)!==null)return()=>{};let n=e.createElement("style");return n.id=xt,n.textContent=ki,e.head.append(n),()=>{n.remove()}}var Ml=1200,Fl=300,vi=8,Le=8,Wl='[data-slot="conversation.chat.flow"], [data-message-bubble]';function Hl(e){let n=e.trim();if(n===""||n.startsWith("#"))return!1;let t=n.replace(/[\t\n\r]/gu,"").slice(0,11).toLowerCase();return!(t.startsWith("javascript:")||t.startsWith("data:"))}function Bl(e,n,t){let r=Math.max(Le,Math.min(e.left,t.width-Le-n.width)),o=e.bottom+vi,i=e.top-vi-n.height,a=t.height-Le*2,s;return n.height<=a&&o+n.height<=t.height-Le?s=o:n.height<=a&&i>=Le?s=i:s=Math.max(Le,Math.min(o,t.height-Le-n.height)),{left:r,top:s}}async function Gl(e,n){let t=n.defaultView?.navigator.clipboard;if(t!==void 0)try{return await t.writeText(e),!0}catch{}return Ul(e,n)}function Ul(e,n){if(typeof n.execCommand!="function")return!1;let t=n.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-1000px",t.style.opacity="0",n.body.append(t);try{return t.select(),n.execCommand("copy")}catch{return!1}finally{t.remove()}}function Ei(e,n){let t=e.defaultView;if(t===null)return()=>{};if(t.matchMedia?.("(hover: none)")?.matches===!0)return()=>{};let r=xi(e),o=null,i=null,a=null,s=null,l=null,c=null,u=()=>{c!==null&&(clearTimeout(c),c=null)},p=()=>{if(o!==null)return o;let E=e.createElement("div");E.className=oe,E.setAttribute("role","tooltip"),E.hidden=!0;let C=e.createElement("span");C.className=vn;let b=e.createElement("button");return b.className=Ge,b.type="button",b.setAttribute("aria-label",n.translate("link.copyAria")),b.textContent=n.translate("link.copy"),b.addEventListener("click",A=>{A.preventDefault(),A.stopPropagation();let _=s?.href;_!==void 0&&Gl(_,e).then(D=>{b.textContent=n.translate(D?"link.copied":"link.copyFailed"),l!==null&&clearTimeout(l),l=setTimeout(()=>{l=null,b.textContent=n.translate("link.copy")},Ml)})}),E.append(C,b),e.body.append(E),o=E,i=C,a=b,E},h=E=>{let C=p(),b=E.getBoundingClientRect(),A=C.getBoundingClientRect(),_=Bl({left:b.left,top:b.top,right:b.right,bottom:b.bottom},{width:A.width,height:A.height},{width:t.innerWidth,height:t.innerHeight});C.style.left=`${_.left}px`,C.style.top=`${_.top}px`},d=()=>{s=null,u(),l!==null&&(clearTimeout(l),l=null),a!==null&&(a.textContent=n.translate("link.copy")),o!==null&&(o.hidden=!0)},f=(E,C)=>{let b=p();s={anchor:E,href:C},i!==null&&(i.textContent=C),b.hidden=!1,h(E)},g=E=>{if(!(E instanceof t.Element))return;let C=E.closest("a");if(C===null||C.closest(Wl)===null)return;let b=C.getAttribute("href");if(b!==null&&Hl(b))return{anchor:C,href:b.trim()}},m=E=>o!==null&&E instanceof t.Node&&o.contains(E),y=E=>{if(m(E.target)){u();return}let C=g(E.target);C!==void 0&&(u(),f(C.anchor,C.href))},v=E=>{if(s===null)return;let C=E.relatedTarget;if(m(C)||C instanceof t.Node&&s.anchor.contains(C))return;let b=E.target;if(b instanceof t.Node){if(s.anchor.contains(b)){u(),c=setTimeout(()=>{c=null,d()},Fl);return}m(b)&&d()}},k=E=>{let C=g(E.target);C!==void 0&&f(C.anchor,C.href)},L=E=>{if(s===null)return;let C=E.relatedTarget;m(C)||C instanceof t.Node&&s.anchor.contains(C)||d()},P=E=>{E.key==="Escape"&&s!==null&&d()},B=E=>{m(E.target)||d()};return e.addEventListener("mouseover",y,!0),e.addEventListener("mouseout",v,!0),e.addEventListener("focusin",k,!0),e.addEventListener("focusout",L,!0),e.addEventListener("keydown",P,!0),e.addEventListener("scroll",B,!0),()=>{e.removeEventListener("mouseover",y,!0),e.removeEventListener("mouseout",v,!0),e.removeEventListener("focusin",k,!0),e.removeEventListener("focusout",L,!0),e.removeEventListener("keydown",P,!0),e.removeEventListener("scroll",B,!0),u(),l!==null&&(clearTimeout(l),l=null),o?.remove(),o=null,i=null,a=null,s=null,r()}}function vt(e){let n=e.length;for(;n>1&&(e[n-1]==="/"||e[n-1]==="\\")&&!(n===3&&e[1]===":");)n-=1;return e.slice(0,n)}function Ci(e){if(e===void 0)return;let n=vt(e.trim());if(n===""||n==="/"||/^[A-Za-z]:$/u.test(n))return;let t=Math.max(n.lastIndexOf("/"),n.lastIndexOf("\\")),r=n.slice(t+1);return r===""?void 0:r}function $l(e,n){let t=vt(e.trim()),r=vt(n.trim());return t===r?!0:(/^[A-Za-z]:|\\/u.test(t)||/^[A-Za-z]:|\\/u.test(r))&&t.toLowerCase()===r.toLowerCase()}function Ri(e){let n=e.cwd,t=Ci(n)===void 0?e.workspacePath:n,r=Ci(t);if(!(r===void 0||t===void 0))return e.home!==void 0&&e.home.trim()!==""&&$l(t,e.home)?"~":r}var Et="dsh-better-session-repo",he="data-better-repo",ye="data-better-rename",Li=`
[${he}]::before {
  content: attr(${he}) " /";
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
[${ye}] {
  cursor: pointer;
  /* The header is the window's drag region on desktop. A crumb left inside it
     never receives a click at all: the window manager takes the press. Told
     apart by that attribute, the crumb becomes a normal web target again, and
     the empty space around it still drags the window. */
  -webkit-app-region: no-drag;
}
@media (hover: hover) {
  [${ye}]:hover {
    /* The same fill the shell gives its own clickable crumbs, so the affordance
       reads as native rather than as a second design. */
    background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
  }
}
`;function Ct(e){if(e===void 0)return()=>{};if(e.getElementById(Et)!==null)return()=>{};let n=e.createElement("style");return n.id=Et,n.textContent=Li,e.head.append(n),()=>{n.remove()}}var zl="[data-conversation-header-corner]",ql='[class*="crumbCurrent"]';function Ti(e,n){let t=e.defaultView,r=e.documentElement,o=Ct(e),i,a,s,l,c=!1,u=()=>{a!==void 0&&(a.nav.removeAttribute(he),a.crumb?.removeAttribute(ye),a=void 0)},p=()=>{if(i!==void 0&&i.isConnected)return i;let k=(e.querySelector(zl)?.parentElement??null)?.querySelector("nav")??void 0;return i=k,k},h=()=>{if(c)return;let y=n.sessionId(),v=y===void 0?void 0:n.repoOf(y);if(v===void 0){u();return}let k=p();if(k===void 0){u();return}k.getAttribute(he)!==v&&k.setAttribute(he,v);let L=k.querySelector(ql);(a?.nav!==k||a.crumb!==L)&&(a?.crumb?.removeAttribute(ye),L?.setAttribute(ye,""),a={nav:k,crumb:L})},d=()=>{if(!(c||s!==void 0||l!==void 0)){if(t!==null&&typeof t.requestAnimationFrame=="function"){s=t.requestAnimationFrame(()=>{s=void 0,h()});return}l=setTimeout(()=>{l=void 0,h()},16)}},f=y=>{if(c||y.defaultPrevented||y.button!==0||y.metaKey||y.ctrlKey||y.shiftKey||y.altKey)return;let v=y.target;if(v===null||typeof v.closest!="function")return;let k=v.closest(`[${he}]`);if(k===null)return;let L=k.querySelector(`[${ye}]`);if(L===null||!(v===L||L.contains(v)))return;let P=n.sessionId();if(P===void 0)return;y.preventDefault();let B=n.titleOf(P)??L.textContent??"";Promise.resolve(n.requestRename(P,B)).catch(()=>!1)},g;r!=null&&typeof MutationObserver=="function"&&(g=new MutationObserver(d),g.observe(r,{childList:!0,characterData:!0,subtree:!0})),e.addEventListener("click",f);let m=n.observe?.(d);return h(),()=>{c||(c=!0,g?.disconnect(),e.removeEventListener("click",f),m?.(),s!==void 0&&t!==null&&typeof t.cancelAnimationFrame=="function"&&t.cancelAnimationFrame(s),l!==void 0&&clearTimeout(l),s=void 0,l=void 0,u(),i=void 0,o())}}var jl="session.rename",Kl="/rename";function Rn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}function Cn(e,n){if(!(e===null||typeof e!="object"))return e[n]}function Pi(e){if(e===null||typeof e!="object")return;let n=e;if(!(typeof n.getSnapshot!="function"&&typeof n.subscribe!="function"))return n}var En=e=>typeof e=="string"&&e!==""?e:void 0;function Oi(e){let n=Pi(e);if(!(n===void 0||typeof n.getSnapshot!="function"))try{return n.getSnapshot()}catch{return}}function Ni(e){return Cn(Rn(e,"sessions"),"list")}function Ai(e){return Cn(Rn(e,"workspaces"),"list")}function Vl(e){return En(Cn(Cn(Rn(e,"remote"),"$host"),"home"))}function Ii(e,n){let r=Oi(Ni(e))?.byId?.[n];return r??void 0}async function Yl(e,n,t){let r=Rn(e,"contextMenus");if(r===void 0||typeof r.resolve!="function")return!1;let o;try{o=r.resolve({kind:"session",value:{sessionId:n,displayTitle:t}})}catch{return!1}if(o===void 0)return!1;try{o.ready!==void 0&&o.ready!==null&&await o.ready;let i=o.source?.getSnapshot?.()??[],a=c=>c.disabled!==!0&&c.children===void 0,s=i.find(c=>c.commandId===jl&&a(c))??i.find(c=>typeof c.id=="string"&&c.id.endsWith(Kl)&&a(c)),l=typeof s?.id=="string"?s.id:void 0;return l===void 0||typeof o.select!="function"?!1:(o.select(l),!0)}catch{return!1}finally{try{o.dispose?.()}catch{}}}function Jl(e){return{sessionId:()=>Je(e),repoOf:n=>{let t=Ii(e,n),o=Oi(Ai(e))?.items?.find(i=>Array.isArray(i.sessionIds)&&i.sessionIds.includes(n));return Ri({cwd:En(t?.cwd),workspacePath:En(o?.path),home:Vl(e)})},titleOf:n=>En(Ii(e,n)?.displayTitle),requestRename:(n,t)=>Yl(e,n,t),observe:n=>{let t=[];for(let r of[Ni(e),Ai(e)]){let o=Pi(r);if(!(o===void 0||typeof o.subscribe!="function"))try{let i=o.subscribe(n);typeof i=="function"&&t.push(i)}catch{}}return()=>{for(let r of t.splice(0))r()}}}}function _i(e,n){return Ti(n,Jl(e))}function Xl(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}async function Di(e,n){let t=e.sessions?.binding?.(n)?.session,r=t?.prompt;if(typeof r!="function")throw new Error("\u8FD9\u4E2A\u5BBF\u4E3B\u7684\u4F1A\u8BDD\u4E0D\u652F\u6301\u53D1\u9001\u6D88\u606F");let o=await r.call(t,[{type:"text",text:wn}],"queue");if(Xl(o))throw new Error("\u7EE7\u7EED\u6D88\u606F\u6CA1\u6709\u88AB\u5BBF\u4E3B\u63A5\u53D7")}var nn=require("react");function Ql(e){let n=e.name.trim();return n===""?e.id:n}function Rt(e,n){if(e===void 0)return{model:n};let t=Ql(e.group),r=e.model.name.trim();return r===""?{model:t}:{provider:t,model:r}}function Mi(e,n){let t=Rt(e,n);return t.provider===void 0?t.model:`${t.provider} ${t.model}`}function Zl(e){return typeof e=="string"?e:e.en??""}function Ln(e,n){if(e!==void 0)try{return e(n)}catch{}return Zl(n)}var K=require("react/jsx-runtime"),ed="@deepseek-ai/dsh-client-ui-model-selection/ModelSelect.module.css";function nd(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${ed}"]`)?.textContent??"",r=a=>new RegExp(`\\.(\\w+_${a})\\{`,"u").exec(t)?.[1],o={root:r("root"),trigger:r("trigger"),triggerIcon:r("triggerIcon"),triggerLabel:r("triggerLabel"),triggerEffort:r("triggerEffort"),chevron:r("chevron")};for(let a of Object.values(o))if(a===void 0)return;let i=r("badge");return{...o,...i===void 0?{}:{badge:i}}}function Fi(e){let n=pn(e.load),t=nd(e.document);function r(o){let i=e.native();return o.available===!1||i===void 0||t===void 0?i===void 0?null:(0,K.jsx)(i,{...o}):(0,K.jsx)(td,{props:o,primitives:n,openPicker:e.openPicker,translate:e.translate,classes:t})}return r}function td({props:e,primitives:n,openPicker:t,translate:r,classes:o}){let{directory:i,t:a,sessionId:s,locked:l,resolveText:c}=e,u=rd(i),p=a??r(),h=u?.current??null,d=h===null&&u?.status==="loading",f=od(u,h),g=p?.("trigger.fallback")??"",m=Mi(f,g),y=Rt(f,g),v=id(f,c),k=d?p?.("trigger.loading")??"":m,L=ad(u,h,f,p),P=L===void 0?k:`${k} \xB7 ${L}`,B=d?p?.("trigger.loading")??"":h===null?p?.("trigger.selectAria")??"":L===void 0?p?.("trigger.aria",{model:k})??"":p?.("trigger.ariaEffort",{model:k,effort:L})??"",E=()=>{t(s)},C=n.IconDataOutlineRegular,b=n.IconChevronDownOutlineRegular,A=n.Tag,_=o.badge;return(0,K.jsx)("div",{className:o.root,"data-dsh-better-seat":"",children:(0,K.jsxs)("button",{type:"button",className:o.trigger,"aria-label":B,"aria-haspopup":"dialog","aria-expanded":"false",title:P,disabled:l,onClick:E,children:[C===void 0?null:(0,K.jsx)(C,{className:o.triggerIcon,size:16}),(0,K.jsx)("span",{className:o.triggerLabel,"data-provider-id":h?.provider,"data-model-id":h?.model,children:d?k:(0,K.jsxs)(K.Fragment,{children:[y.provider===void 0?null:`${y.provider} `,v===void 0||_===void 0||A===void 0?null:(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(A,{className:_,tone:v.tone,children:v.text})," "]}),y.model]})}),L!==void 0&&(0,K.jsx)("span",{className:o.triggerEffort,children:L}),b===void 0?null:(0,K.jsx)(b,{className:o.chevron})]})})}function rd(e){let n=(0,nn.useCallback)(r=>e===void 0?()=>{}:e.subscribe(r),[e]),t=(0,nn.useCallback)(()=>e?.getSnapshot(),[e]);return(0,nn.useSyncExternalStore)(n,t)}function od(e,n){if(!(e===void 0||n===null||n===void 0)){for(let t of e.groups)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return{group:t,model:r}}}}function id(e,n){let t=e?.model.badge;if(t===void 0)return;let r=Ln(n,t.text);if(r!=="")return{text:r,tone:t.tone}}function ad(e,n,t,r){if(e===void 0||n===null||n===void 0)return;let o=t?.model.reasoning,i=n.reasoningEffort??o?.defaultEffort;return t===void 0?e.retainedEffort:o===void 0||i===void 0?void 0:o.efforts?.find(s=>s.id===i)?.name??i}function Wi(e){let r=e?.live?.contributions?.get("model")?.ui;return r==null?void 0:r.kind==="popupSelect"?r:void 0}function Hi(e){return{sessionId:e}}function Bi(){return{via:"enter",token:""}}var Lt="conversation.view",Tt="settings.section",$i="tabs";var de="chat",zi="dsh-better.tabs",tn="[data-conversation-tabs]";function qi(e,n){if(typeof e=="string"&&e!=="")return e;if(typeof e=="function")try{let t=e();if(typeof t=="string"&&t!=="")return t}catch{}return n}function Tn(e){let n=[],t=new Set;for(let r of e)typeof r!="string"||r===""||r===de||t.has(r)||(t.add(r),n.push(r));return n}function sd(e){if(e===void 0)return{hidden:new Set,order:[]};let n;try{n=e.getItem(zi)}catch{return{hidden:new Set,order:[]}}if(n===null||n==="")return{hidden:new Set,order:[]};try{let t=JSON.parse(n);if(Array.isArray(t))return{hidden:new Set(Tn(t)),order:[]};if(t===null||typeof t!="object")return{hidden:new Set,order:[]};let r=t;return{hidden:new Set(Tn(Array.isArray(r.hidden)?r.hidden:[])),order:Tn(Array.isArray(r.order)?r.order:[])}}catch{return{hidden:new Set,order:[]}}}function Gi(e,n){if(e===void 0)return;let t={version:2,hidden:[...n.hidden].sort(),order:[...n.order]};try{e.setItem(zi,JSON.stringify(t))}catch{}}function ld(e,n){let t=[],r=new Set;for(let a of e){let s=a.options.id;s===void 0||s===de||r.has(s)||(r.add(s),t.push(s))}let o=n.filter(a=>r.has(a)),i=t.filter(a=>!n.includes(a));return[...o,...i]}function ji(e,n){let t=[],r=new Map;for(let o of e){let i=o.options.id;i===void 0||i===de||r.has(i)||r.set(i,qi(o.options.label,i))}for(let o of ld(e,n.order)){let i=r.get(o);i!==void 0&&t.push({id:o,label:i,enabled:!n.hidden.has(o)})}return t}function At(e){let n=new Map,t=2;for(let r of e)r.enabled&&(n.set(r.id,t),t+=1);return n}function dd(e){let n=[],t=new Set;for(let r of e){let o=r.options.id;o===void 0||o===de||t.has(o)||(t.add(o),n.push({id:o,label:qi(r.options.label,o)}))}return n}function ud(e,n,t){let r=new Set;for(let o of dd(e)){if(!n.has(o.id)||o.label==="")continue;t.filter(a=>a.label===o.label).length===1&&r.add(o.label)}return t.map(o=>r.has(o.label))}function cd(e,n,t){let r=ji(e,n),o=At(r),i=t[0]?.label,a=new Map;for(let s of t)a.set(s.label,(a.get(s.label)??0)+1);for(let s of r){if((a.get(s.label)??0)>1)return t.map(()=>null);if(i!==void 0&&s.label===i)return t.map(()=>null)}return t.map(s=>{let l=r.find(c=>c.label===s.label);return l===void 0?null:o.get(l.id)??null})}function fd(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]===void 0||n[r]===null?"":String(n[r]);i!==o.order&&(o.setOrder(i),t=!0)}return t}function pd(e,n){for(let t of e)if(n!==null&&(t.target===n||n.contains?.(t.target)===!0)||Ui(t.addedNodes,n)||Ui(t.removedNodes,n))return!0;return!1}function Ui(e,n){if(e===void 0)return!1;for(let t=0;t<e.length;t+=1){let r=e[t];if(r!==void 0&&(r.matches?.(tn)===!0||r.querySelector?.(tn)!=null||n!==null&&r.contains?.(n)===!0))return!0}return!1}function gd(e){let n=e.querySelector(tn);if(n===null||typeof n!="object")return;let r=n.querySelectorAll?.(":scope > button[role='tab']");if(r===void 0)return;let o=[];for(let i=0;i<r.length;i+=1){let a=r[i];a!==void 0&&o.push({label:md(a),hidden:a.hasAttribute(An),order:a.style?.order??"",mark:s=>{s?a.setAttribute(An,""):a.removeAttribute(An)},setOrder:s=>{a.style!==void 0&&(a.style.order=s)}})}return o}function md(e){return(e.querySelector?.("[class*='tabLabel']")?.textContent??e.textContent??"").trim()}function hd(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]??!1;i!==o.hidden&&(o.mark(i),t=!0)}return t}function Ki(e){let{ledger:n,storage:t}=e,r=e.readButtons??gd,o=e.watch??wd,i=sd(t),a={hidden:new Set(i.hidden),order:[...i.order]},s=new Set,l,c=()=>{for(let p of[...s])p()},u=30;return{rows:()=>ji(n.entriesOfSlot(Lt),a),setEnabled(p,h){if(p===de)return!1;let d=a.hidden.has(p);return h===!d?!1:(h?a.hidden.delete(p):a.hidden.add(p),Gi(t,a),l?.(),c(),!0)},setOrder(p){let h=Tn(p);return h.length===a.order.length&&h.every((f,g)=>a.order[g]===f)?!1:(a.order=h,Gi(t,a),l?.(),c(),!0)},subscribe(p){return s.add(p),()=>{s.delete(p)}},attach(p){let h=p.createElement("style");h.dataset.plugin="dsh-better",h.dataset.pluginCss=yd,h.textContent=bd,p.head.append(h);let d=p.defaultView?.requestAnimationFrame?.bind(p.defaultView),f=p.defaultView?.cancelAnimationFrame?.bind(p.defaultView),g=d===void 0?0:u,m,y=()=>{let L=n.entriesOfSlot(Lt),P=r(p);if(P===void 0||P.length===0){g>0&&d!==void 0&&(g-=1,m=d(()=>y()));return}g=u,m=void 0,hd(P,ud(L,a.hidden,P)),fd(P,cd(L,a,P))},v=n.subscribe(Lt,y),k=o(p,y);return l=y,y(),()=>{v(),k(),l=void 0,m!==void 0&&f?.(m),h.remove()}}}}var yd="dsh-better/strip.css",An="data-dsh-better-tab-hidden",bd=`${tn} > button[${An}] { display: none; }`;function wd(e,n){let t=e.defaultView?.MutationObserver,r=e.documentElement;if(t===void 0||r===void 0)return()=>{};let o=new t(i=>{let a=e.querySelector(tn);pd(i,a!==null&&typeof a=="object"?a:null)&&n()});return o.observe(r,{childList:!0,subtree:!0}),()=>o.disconnect()}var Ue="data-dsh-better-tabs-row",Sd="data-dsh-better-tabs-fixed",kd="data-dsh-better-tabs-dragging",xd=`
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
`,Vi="dsh-better/tabs.css";function Yi(e){let n=`style[data-plugin-css=${JSON.stringify(Vi)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Vi,t.textContent=xd,e.head.append(t),()=>t.remove()}function Ji(e){let n;return e.React.createElement("section",{"data-dsh-better-tabs":"",ref:t=>{if(n?.(),n=void 0,t===null)return;let r=()=>{Xi(t,e)};r(),n=e.controller.subscribe(r)}})}function Xi(e,n){let t=e.ownerDocument,{controller:r,copy:o}=n;e.replaceChildren();let i=t.createElement("h2");i.setAttribute("data-dsh-better-tabs-heading",""),i.textContent=o.heading,e.append(i),e.append(vd(t,o));let a=r.rows(),s=At(a),l=null,c=!1;for(let u of a)e.append(Ed(t,n,u,s.get(u.id),{dragStart:()=>{l=u.id,c=!1},dragOver:p=>{l!==null&&(p.preventDefault(),l!==u.id&&Cd(e,l,u.id,Rd(p,It(e,u.id)))&&(c=!0))},drop:p=>{p.preventDefault()},dragEnd:()=>{l=null,c&&r.setOrder(Ld(e)),Xi(e,n)}}));if(a.length===0){let u=t.createElement("p");u.setAttribute("data-dsh-better-tabs-empty",""),u.textContent=o.empty,e.append(u)}}function vd(e,n){let t=e.createElement("div");t.setAttribute(Ue,de),t.setAttribute(Sd,""),t.append(Qi(e,1,n.chatLabel));let r=e.createElement("span");return r.setAttribute("data-dsh-better-tabs-note",""),r.textContent=n.chatNote,t.append(r),t}function Ed(e,n,t,r,o){let i=e.createElement("label");i.setAttribute(Ue,t.id),i.setAttribute("draggable","true"),i.append(Qi(e,r,t.label));let a=e.createElement("input");return a.setAttribute("data-dsh-better-tabs-check",t.id),a.type="checkbox",a.checked=t.enabled,a.setAttribute("aria-label",n.copy.checkboxLabel(t.label,t.enabled)),a.addEventListener("change",()=>{n.controller.setEnabled(t.id,a.checked)}),i.append(a),i.addEventListener("dragstart",s=>{s.dataTransfer?.setData("text/plain",t.id),i.setAttribute(kd,""),o.dragStart()}),i.addEventListener("dragover",s=>o.dragOver(s)),i.addEventListener("drop",s=>o.drop(s)),i.addEventListener("dragend",()=>o.dragEnd()),i}function Qi(e,n,t){let r=e.createElement("span");if(r.setAttribute("data-dsh-better-tabs-lead",""),n!==void 0){let i=e.createElement("span");i.setAttribute("data-dsh-better-tabs-pos",""),i.textContent=String(n),r.append(i)}let o=e.createElement("span");return o.setAttribute("data-dsh-better-tabs-name",""),o.textContent=t,r.append(o),r}function It(e,n){for(let t of e.querySelectorAll(`[${Ue}]`))if(t.getAttribute(Ue)===n)return t;return null}function Cd(e,n,t,r){let o=It(e,n),i=It(e,t);if(o===null||i===null)return!1;let a=o.parentElement;if(a===null)return!1;let s=r?i:i.nextSibling;return s===o?!1:(a.insertBefore(o,s),!0)}function Rd(e,n){if(n===null||typeof e.clientY!="number")return!0;let t=n.getBoundingClientRect();return t==null?!0:e.clientY<t.top+t.height/2}function Ld(e){let n=[];for(let t of e.querySelectorAll(`[${Ue}]`)){if(t.getAttribute("draggable")!=="true")continue;let r=t.getAttribute(Ue);r!==null&&r!==de&&n.push(r)}return n}var ue="conversation.input.overlay",Zi="settings.section",Pd="aliases",Od=56,Nd="layout",_d=57,Dd="input",Md=58,Fd="alias-watcher",ea=50,Wd="skill-enhancer",na=ea+1,Hd="dsh-better:ime-switch-watcher",Bd=na+1,Pt="conversation.input.model",Ot="conversation.input.attachments",Gd=-50,Ud=-60,ta="command-popup",$d=-100,H="better",zd="/better/api/skill-profile",qd=5e3,On=null;function ra(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){if(o.options.id!==ta)continue;let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}var oa={name:"dsh-better",inject:["slots","sessions","commandUi","conversation","locale","modelDirectories","remote","remote.session"],apply(e){let n=globalThis.document;e.effect(()=>e.locale.register(H,Qr),"dsh-better: locale"),e.effect(()=>eo(n),"dsh-better: effort badge stylesheet"),e.effect(()=>qo(n),"dsh-better: compaction count stylesheet"),e.effect(()=>ri(n),"dsh-better: continue button stylesheet"),e.effect(()=>n===void 0?()=>{}:Ei(n,{translate:Nt(e)}),"dsh-better: link address panel"),e.effect(()=>ci(n),"dsh-better: image attachment stylesheet"),e.effect(()=>Si(e,{translate:Nt(e),currentSessionId:()=>Je(e),openPath:d=>ru(e,d)}),"dsh-better: image reference"),e.effect(()=>li(n),"dsh-better: settings panel surface"),e.effect(()=>n===void 0?()=>{}:_i(e,n),"dsh-better: session title repository");let t=Ft(be()),r=Nt(e),o={open:!1};e.effect(()=>{let d=be(),f=gn(d);e.inject?.(["layout"],y=>{fo(y,f)});let m=(n===void 0?void 0:po({document:n,storage:d}))?.attach();return()=>{m?.()}},"dsh-better: panel width memory"),e.effect(()=>{if(n===void 0||globalThis.window===void 0)return()=>{};let d,f=!1,g=e.inject?.(["layout"],m=>{let y=m.layout;if(y==null||typeof y.openRightbar!="function"||typeof y.closeRightbar!="function")return;let v=Ao({layout:y,window:globalThis.window,document:n,storage:be(),desktop:globalThis.dshDesktop?.protocolVersion===1}),k=Uo({layout:y,document:n,storage:be()}),L=()=>{k(),v()};f?L():d=L});return()=>{f=!0,d?.(),d=void 0,typeof g=="function"&&g()}},"dsh-better: right panel presentation"),e.effect(()=>e.slots.inject(at,()=>e.slots.register({name:at,id:Vo,order:-1,locale:H},jo)),"dsh-better: compaction count");let i;e.inject?.(["remote"],d=>{i=d,d.effect(()=>()=>{i=void 0},"dsh-better: schedule remote reader")});let a=()=>{let d=i?.remote?.schedule;return typeof d?.create=="function"?d:void 0},s=()=>{let d=e.locale.bind?.(H)?.("continue.taskTitle")?.trim();return d!==void 0&&d!==""?d:"\u7EE7\u7EED\u4EFB\u52A1 / Resume this conversation"};e.effect(()=>e.slots.inject(lt,()=>Pn(e.slots,{name:lt,id:Yo,order:20,locale:H,inject:(d,...f)=>({submitContinue:g=>Di(e,g),get scheduleContinue(){if(a()!==void 0)return(g,m)=>{let y=a();return y===void 0?Promise.reject(new Error("schedule remote unavailable")):ni(y,g,m,s())}},retryAfterSeconds:Zd(f[0])})},ai)),"dsh-better: continue button"),e.effect(()=>e.slots.inject(ue,()=>{let d={},g=Br({load:On,native:()=>ra(e.slots.entries(ue),d.component),document:n});return d.component=g,e.slots.register({name:ue,id:ta,priority:$d,locale:H,inject:m=>{let y=Xd(e,m);return{popup:Jd(e,m),catalog:y?.groups,current:y?.current??null,selectModel:v=>e.modelDirectories?.directoryFor?.(m)?.select?.(v)}}},g)}),"dsh-better: /model provider search"),e.effect(()=>e.slots.inject(Pt,()=>{let d={},g=Fi({load:On,native:()=>_t(e.slots.entries(Pt),d.component),openPicker:m=>Vd(e,m),translate:()=>Yd(e),document:n});return d.component=g,e.slots.register({name:Pt,priority:Gd,locale:H,inject:m=>{let y=e.modelDirectories?.directoryFor?.(m),v=e.locale.resolveText;return{sessionId:m,available:!0,directory:y?.store,load:()=>{y?.load?.()},select:k=>y?.select?.(k),resolveText:k=>Ln(v?.bind(e.locale),k),renderSlot:(k,L,P)=>P?.fallback??null}}},g)}),"dsh-better: composer model trigger");let l;e.inject?.(["remote.workspaceFiles"],d=>{l=d["remote.workspaceFiles"],d.effect(()=>()=>{l=void 0},"dsh-better: workspace file reader")}),e.effect(()=>e.slots.inject(Ot,()=>{let d={},g=Kr({native:()=>_t(e.slots.entries(Ot),d.component),pathOf:Qd,reader:()=>l,translate:()=>e.locale.bind?.(H)});return d.component=g,e.slots.register({name:Ot,priority:Ud,locale:H,inject:m=>({sessionId:m,readFileDrag:jd(e),phase:()=>Kd(e,m)?.getSnapshot().phase})},g)}),"dsh-better: composer attachment selection");let c;e.inject?.(["inputTriggers"],d=>{c=d.inputTriggers,d.effect(()=>()=>{c=void 0},"dsh-better: alias trigger service"),d.effect(()=>d.inputTriggers.registerSource(Kt({config:()=>t.getSnapshot(),translate:r,bareMenuOpen:()=>o.open,routeCommand:(f,g)=>ou(e,g)})),"dsh-better: alias slash source")}),e.effect(()=>e.slots.inject(ue,()=>{let d=Qt({store:t,bareMenuOpen:o,inputStoreFor:f=>{let g=e.sessions.scope?.(f);if(!(g===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(g)?.state}catch{return}},controllerFor:f=>{let g=e.sessions.scope?.(f);if(g===void 0)return;let m=Te(e,"inputTriggers")??c;if(m!==void 0)try{return m.sessionOf(g)}catch{return}}});return Pn(e.slots,{name:ue,id:Fd,order:ea,inject:f=>({sessionId:f})},d)}),"dsh-better: alias selector watcher");let u=rr({notify:()=>tr(),enabled:()=>Wn(be()).enabled});e.effect(()=>e.slots.inject(ue,()=>{let d=or({gate:u,inputStoreFor:f=>{let g=e.sessions.scope?.(f);if(!(g===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(g)?.state}catch{return}},controllerFor:f=>{let g=e.sessions.scope?.(f);if(g===void 0)return;let m=Te(e,"inputTriggers")??c;if(m!==void 0)try{return m.sessionOf(g)}catch{return}}});return Pn(e.slots,{name:ue,id:Hd,order:Bd,inject:f=>({sessionId:f})},d)}),"dsh-better: ime switch watcher"),e.effect(()=>Rr(n),"dsh-better: skill enhancer stylesheet");let p=eu(e);e.effect(()=>e.slots.inject(ue,()=>{let d=Er({scopeFor:f=>e.sessions.scope?.(f),inputStoreFor:f=>{let g=e.sessions.scope?.(f);if(!(g===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(g)?.state}catch{return}},actionsFor:f=>{let g=e.sessions.scope?.(f);if(!(g===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(g)}catch{return}},skillNamesFor:p.names,loadProfile:async(f,g)=>nu(e,f,g,await p.pathOf(f,g)),loadUsage:(f,g)=>ia(e,f,g),translate:r,document:n});return Pn(e.slots,{name:ue,id:Wd,order:na,inject:f=>({sessionId:f})},d)}),"dsh-better: skill enhancer"),e.effect(()=>e.slots.inject(Zi,()=>{let d=n===void 0?void 0:Yt(n),f=jt({store:t,translate:r}),g=In(e.slots,{name:Zi,id:Pd,order:Od,label:()=>e.locale.bind?.(H)?.("alias.nav")??"Skill aliases",locale:H},f);return()=>{g(),d?.()}}),"dsh-better: alias settings page");let h=Ki({ledger:tu(e.slots),storage:be()});e.effect(()=>e.slots.inject(Tt,()=>{let d=globalThis.document,f=d===void 0?void 0:Yi(d),g=In(e.slots,{name:Tt,id:$i,order:55,label:()=>e.locale.bind?.(H)?.("tabs.nav")??"Tabs"},()=>{let m=iu(On);return m===null?null:Ji({React:m,controller:h,copy:au(e)})});return()=>{g(),f?.()}}),"dsh-better: tab management"),e.effect(()=>h.attach(n),"dsh-better: tab visibility"),e.effect(()=>e.slots.inject("settings.section",()=>{let d=be(),f=n===void 0?void 0:So(n),g=In(e.slots,{name:"settings.section",id:Nd,order:_d,label:()=>e.locale.bind?.(H)?.("layout.nav")??"Layout",locale:H},()=>wo({float:()=>ve(d),saveFloat:m=>Fo(d,m),dismiss:()=>yn(d),saveDismiss:m=>No(d,m),grow:()=>mn(d),saveGrow:m=>mo(d,m),translate:r}));return()=>{g(),f?.()}}),"dsh-better: layout settings page"),e.effect(()=>e.slots.inject("settings.section",()=>{let d=be(),f=n===void 0?void 0:Eo(n),g=In(e.slots,{name:"settings.section",id:Dd,order:Md,label:()=>e.locale.bind?.(H)?.("input.nav")??"Input",locale:H},()=>vo({enabled:Wn(d).enabled,saveEnabled:m=>er(d,{enabled:m}),translate:r}));return()=>{g(),f?.()}}),"dsh-better: input settings page"),e.inject?.(["shortcuts"],d=>{d.effect(()=>Xr(d.shortcuts,{currentSessionId:()=>Je(e),composerMounted:()=>Yr(n),focusComposer:f=>Jr(e,f)},()=>e.locale.bind?.(H)?.(Ye)??"Focus message input",f=>console.warn(`dsh-better: focus command not registered (${f})`)),"dsh-better: focus composer shortcut")})}};function jd(e){return n=>Te(e,"fileDrag")?.read?.(n)}function Kd(e,n){if(n===void 0)return;let t=e.sessions.scope?.(n);if(!(t===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(t)?.state}catch{return}}function _t(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}function Vd(e,n){if(n===void 0)return!1;let t=Wi(e.commandUi);if(t===void 0)return!1;let r=e.sessions.scope?.(n);if(r===void 0)return!1;let o=e.commandUi.popupFor?.(r);return o===void 0||typeof o.open!="function"?!1:(o.open("model",t,Hi(n),Bi()),!0)}function Yd(e){return e.locale?.bind?.(H)}function Jd(e,n){let t=e.sessions.scope?.(n);if(t!==void 0)return e.commandUi.popupFor?.(t)}function Xd(e,n){return e.modelDirectories?.directoryFor?.(n)?.store.getSnapshot()}function Qd(e){let n=globalThis.__DSH_HOST_PATHS__;if(n?.pathFor===void 0)return"";try{let t=n.pathFor(e);return typeof t=="string"?t:""}catch{return""}}function In(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function $e(e){return typeof e=="object"&&e!==null?e:void 0}function Zd(e){let n=$e(e);if(n===void 0)return null;let t=$e(n.turn)??n,r=$e(t.end),o=$e(r?.data),i=$e(o?.reason),s=$e(i?.error)?.providerRetryAfterMs;return typeof s!="number"||!Number.isFinite(s)||s<=0?null:Sn({reason:{error:{providerRetryAfterMs:s}}})}function Pn(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function eu(e){let n=new Map,t=new Map,r=async o=>{let i=n.get(o);if(i!==void 0)return i;let a=t.get(o);if(a!==void 0&&Date.now()-a<qd)return;let s=Te(e,"remote.skills");if(s!==void 0)try{let l=await s.list({sessionId:o});if(!l.ok){t.set(o,Date.now());return}let c=new Map(l.value.skills.map(u=>[u.name,u]));return n.set(o,c),t.delete(o),c}catch{t.set(o,Date.now());return}};return{names:async o=>new Set((await r(o))?.keys()??[]),pathOf:async(o,i)=>(await r(o))?.get(i)?.path}}async function nu(e,n,t,r){let o=`?sessionId=${encodeURIComponent(n)}&name=${encodeURIComponent(t)}`+(r===void 0?"":`&path=${encodeURIComponent(r)}`);try{let i=await fetch(`${zd}${o}`,{headers:{accept:"application/json"}});return i.ok?await i.json():void 0}catch{return}}function ia(e,n,t){let r=e.sessions.list??Te(e,"sessions.list");try{let o=r?.getSnapshot?.(),i=p=>{let d=o?.projectionsBySession?.[p]?.values?.skillUsage;if(typeof d!="object"||d===null)return;let f=d.counts;return typeof f=="object"&&f!==null?f:void 0},a=i(n)?.[t],s=typeof a=="number"&&Number.isFinite(a)?a:0,l=o?.byId?.[n]?.cwd;if(typeof l!="string"||l==="")return{session:s};let c=Object.keys(o?.byId??{}).map(p=>{let h=i(p),d=o?.byId?.[p]?.cwd;return{...typeof d=="string"?{cwd:d}:{},...h===void 0?{}:{usage:h}}}),u=Lr(c,l,t);return u===void 0?{session:s}:{session:s,workspace:u}}catch{return{session:0}}}function tu(e){return{entriesOfSlot:n=>(e.entriesOfSlot??e.entries).call(e,n),subscribe:(n,t)=>e.subscribe?.(n,t)??(()=>{})}}function ru(e,n){let t=Te(e,"sidebarRight");if(t===void 0||typeof t.openResource!="function")return!1;try{return t.openResource(wt(n)),!0}catch{return!1}}function be(){try{return globalThis.localStorage}catch{return}}function Te(e,n){try{return typeof e.get=="function"?e.get(n):e[n]}catch{return}}function ou(e,n){let t=n.session?.sessionId;if(t===void 0)return;let r=e.sessions.scope?.(t);if(r===void 0)return;let o=Te(e,"inputTriggers");if(o!==void 0)try{let i=o.sessionOf(r),a=e.conversation?.input?.for?.(r)?.state,s=0,l=()=>{let c=a?.getSnapshot();if(!(c===void 0||c.draft.trim()===""||!c.draft.startsWith("/"))){try{let u=c.draft.trimStart().split(/\s/u)[0]??"";if(!u.startsWith("/")||(i.track?.(u,u.length,{tier:"plain"},c.draftRev),i.onSpace?.()===!0))return;i.dismiss?.()}catch{}s+=1,s<4&&setTimeout(l,25)}};setTimeout(l,0)}catch{}}function Nt(e){return(n,t)=>{try{return e.locale.bind?.(H)?.(n,t)??n}catch{return n}}}function iu(e){if(e===null)return null;try{let n=e("react");if(typeof n!="object"||n===null)return null;let t=n;return typeof t.createElement=="function"?t:null}catch{return null}}function au(e){let n=e.locale.bind?.(H),t=(r,o)=>n?.(r)??o;return{heading:t("tabs.heading","Tabs"),chatLabel:t("tabs.chat","Chat"),chatNote:t("tabs.chatNote","Pinned to the front of the tab bar"),empty:t("tabs.empty","No plugin has registered a conversation tab yet."),checkboxLabel:(r,o)=>t(o?"tabs.hide":"tabs.show","{label}").replace("{label}",r)}}function su(e){On=e}var lu=oa;

    // Hand the loader's `require` to the module's `boot` export before the
    // plugin mounts. Read from `module.exports` rather than the default export:
    // esbuild emits named exports there and the plugin object separately, so the
    // default export alone never carries `boot`.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
