window.__ModuleLoader__.load({
  id: "dsh-better",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var vn=Object.defineProperty;var Ri=Object.getOwnPropertyDescriptor;var Ci=Object.getOwnPropertyNames;var Li=Object.prototype.hasOwnProperty;var Ti=(e,n)=>{for(var t in n)vn(e,t,{get:n[t],enumerable:!0})},Ai=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Ci(n))!Li.call(e,o)&&o!==t&&vn(e,o,{get:()=>n[o],enumerable:!(r=Ri(n,o))||r.enumerable});return e};var Pi=e=>Ai(vn({},"__esModule",{value:!0}),e);var cd={};Ti(cd,{boot:()=>dd,clientPlugin:()=>Si,default:()=>ud,findShadowed:()=>vi,findShadowedSingle:()=>ht,readSkillUsage:()=>Ei});module.exports=Pi(cd);var Je=require("react");var bt="dsh-better.skill-aliases";var ke=Object.freeze({prefix:!0,rows:Object.freeze([])});function Ii(e,n){if(e!==void 0)try{e.setItem(bt,JSON.stringify({v:1,prefix:n.prefix,rows:n.rows}))}catch{}}function Ye(e,n){return typeof e=="string"?e:n}function Oi(e,n){if(typeof e!="object"||e===null||Array.isArray(e))return;let t=e;if(!(typeof t.keyword!="string"&&typeof t.target!="string"&&typeof t.params!="string"))return{id:Ye(t.id,`alias-${n}`)||`alias-${n}`,keyword:Ye(t.keyword,""),target:Ye(t.target,""),params:Ye(t.params,"")}}function Ni(e){if(typeof e!="object"||e===null||Array.isArray(e))return ke;let n=e,t=typeof n.prefix=="boolean"?n.prefix:ke.prefix,r=Array.isArray(n.rows)?n.rows:[],o=[],i=new Set;for(let[a,s]of r.slice(0,200).entries()){let u=Oi(s,a);if(u===void 0)continue;let d=u.id,l=0;for(;i.has(d);)l+=1,d=`alias-${a}-${l}`;i.add(d),o.push({...u,id:d})}return{prefix:t,rows:o}}function Di(e){if(e===void 0)return ke;let n;try{n=e.getItem(bt)}catch{return ke}if(n===null||n==="")return ke;try{return Ni(JSON.parse(n))}catch{return ke}}function _i(){let e=globalThis.crypto;return e?.randomUUID!==void 0?e.randomUUID():`alias-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function wt(e,n=_i){let t=Di(e),r=new Set,o=i=>{t=i;for(let a of[...r])try{a()}catch(s){console.error("[dsh-better] alias store listener failed:",s)}Ii(e,i)};return{getSnapshot:()=>t,subscribe(i){return r.add(i),()=>{r.delete(i)}},setPrefix(i){t.prefix!==i&&o({...t,prefix:i})},addRow(){let i=n();return o({...t,rows:[...t.rows,{id:i,keyword:"",target:"",params:""}]}),i},updateRow(i,a){let s=!1,u=t.rows.map(d=>{if(d.id!==i)return d;let l={...d,...a,id:d.id};return s=l.keyword!==d.keyword||l.target!==d.target||l.params!==d.params,l});s&&o({...t,rows:u})},removeRow(i){let a=t.rows.filter(s=>s.id!==i);a.length!==t.rows.length&&o({...t,rows:a})}}}function kt(e){return e.keyword.trim()!==""&&e.target.trim()!==""}function xt(e){return e.keyword.trim().replace(/^\/+/,"").toLowerCase()}function vt(e,n){let t=n.trim().replace(/^\/+/,"").toLowerCase();return t===""?[]:e.rows.filter(r=>kt(r)&&xt(r)===t)}function St(e,n,t=!1){let r=n.trim().replace(/^\/+/,"").toLowerCase(),o=e.rows.filter(kt);if(r==="")return t?o:[];let i=[],a=[],s=[];for(let u of o){let d=xt(u);d===r?i.push(u):d.startsWith(r)?a.push(u):d.includes(r)&&s.push(u)}return[...i,...a,...s]}function Et(e){let n=e.target.trim().replace(/^\/+/,"");if(n==="")return"";let t=e.params.trim();return t===""?`/${n} `:`/${n} ${t} `}function Rt(e,n){let t=/^\/([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=vt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function Ct(e,n){let t=/^([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=vt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function Lt(e){if(e.keyword.trim()==="")return"keyword";if(e.target.trim()==="")return"target";if(/\s/.test(e.keyword.trim()))return"keyword"}var T=require("react/jsx-runtime");function Mi(e){let{row:n,store:t,t:r}=e,o=Lt(n);return(0,T.jsxs)("tr",{"data-testid":"alias-row","data-row-id":n.id,"data-incomplete":o===void 0?void 0:"",children:[(0,T.jsx)("td",{children:(0,T.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-keyword",value:n.keyword,placeholder:"wf",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.keyword"),ref:i=>{i!==null&&e.focus&&(i.focus(),e.clearFocus())},onChange:i=>t.updateRow(n.id,{keyword:i.target.value})})}),(0,T.jsx)("td",{children:(0,T.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-target",value:n.target,placeholder:"flow-workflow",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.target"),onChange:i=>t.updateRow(n.id,{target:i.target.value})})}),(0,T.jsx)("td",{children:(0,T.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-params",value:n.params,placeholder:r("alias.table.paramsPlaceholder"),spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.params"),onChange:i=>t.updateRow(n.id,{params:i.target.value})})}),(0,T.jsx)("td",{className:"dsh-better-alias-actions",children:(0,T.jsx)("button",{type:"button",className:"dsh-better-alias-delete","data-testid":"alias-remove","aria-label":r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),title:r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),onClick:()=>t.removeRow(n.id),children:"\xD7"})})]})}function Tt(e){function n(){let t=(0,Je.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),{translate:r}=e,o=(0,Je.useRef)(null),i=()=>{o.current=e.store.addRow()};return(0,T.jsxs)("section",{className:"dsh-better-alias-page","data-testid":"alias-page",children:[(0,T.jsx)("h2",{className:"dsh-better-alias-heading",children:r("alias.heading")}),(0,T.jsxs)("label",{className:"dsh-better-alias-prefix",children:[(0,T.jsxs)("span",{children:[(0,T.jsx)("span",{className:"dsh-better-alias-prefix-title",children:r("alias.prefix.title")}),(0,T.jsx)("span",{className:"dsh-better-alias-prefix-hint",children:r(t.prefix?"alias.prefix.on":"alias.prefix.off")})]}),(0,T.jsx)("input",{type:"checkbox","data-testid":"alias-prefix",checked:t.prefix,"aria-label":r("alias.prefix.title"),onChange:a=>e.store.setPrefix(a.target.checked)})]}),(0,T.jsxs)("div",{className:"dsh-better-alias-table-wrap",children:[(0,T.jsxs)("table",{className:"dsh-better-alias-table",children:[(0,T.jsx)("thead",{children:(0,T.jsxs)("tr",{children:[(0,T.jsx)("th",{scope:"col",children:r("alias.table.keyword")}),(0,T.jsx)("th",{scope:"col",children:r("alias.table.target")}),(0,T.jsx)("th",{scope:"col",children:r("alias.table.params")}),(0,T.jsx)("th",{scope:"col","aria-label":r("alias.table.actions")})]})}),(0,T.jsx)("tbody",{children:t.rows.map(a=>(0,T.jsx)(Mi,{row:a,store:e.store,t:r,focus:o.current===a.id,clearFocus:()=>{o.current=null}},a.id))})]}),t.rows.length===0?(0,T.jsx)("p",{className:"dsh-better-alias-empty","data-testid":"alias-empty",children:r("alias.empty")}):null]}),(0,T.jsx)("button",{type:"button",className:"dsh-better-alias-add","data-testid":"alias-add",onClick:i,children:r("alias.add")}),(0,T.jsx)("p",{className:"dsh-better-alias-footnote",children:r("alias.footnote")})]})}return n}var Sn="alias",Fi="/",Wi=-1;function Bi(e,n){let t=e.target.trim().replace(/^\/+/,""),r=e.keyword.trim(),o=e.params.trim();return{name:t,label:r,...o===""?{}:{description:n("alias.menu.params",{value:o})},section:n("alias.menu.section"),value:e.id}}function At(e){return{trigger:Fi,name:Sn,order:Wi,async candidates(n,t){if(t.position!=="leading")return[];let r=e.config();return!r.prefix&&e.bareMenuOpen?.()!==!0?[]:St(r,t.query,!0).map(o=>Bi(o,e.translate))},onPick(n){let t=e.config().rows.find(i=>i.id===n.candidate.value);if(t===void 0)return;let r=t.target.trim().replace(/^\/+/,"");r!==""&&e.routeCommand?.(r,n);let o=Et(t);return o===""?void 0:{text:o}}}}var Pt="dsh-better/aliases.css",Hi=`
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
`;function It(e){let n=`style[data-plugin-css=${JSON.stringify(Pt)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Pt,t.textContent=Hi,e.head.append(t),()=>t.remove()}var fe=require("react");var Ot={draft:"",draftRev:-1,phase:"plain"};function Dt(e){return function(t){let r=(0,fe.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),o=t.sessionId===void 0?void 0:e.inputStoreFor(t.sessionId),i=t.sessionId===void 0?void 0:e.controllerFor(t.sessionId),a=(0,fe.useSyncExternalStore)(u=>o===void 0?()=>{}:o.subscribe(u),()=>o===void 0?Ot:o.getSnapshot(),()=>o===void 0?Ot:o.getSnapshot()),s=(0,fe.useRef)(null);return(0,fe.useEffect)(()=>{let u=t.sessionId;if(u===void 0||a.phase!=="plain"||i===void 0)return;let d=i.menu.getSnapshot().open;if(d&&s.current===null)return;let l=En(r,a.draft);if(d){let f=s.current;if(f!==null&&(f.draftRev!==a.draftRev||f.spanEnd!==(l?.end??-1))){let p=setTimeout(()=>{let g=o?.getSnapshot()??a,h=e.controllerFor(u);if(h===void 0||g.phase!=="plain")return;s.current=null,h.dismiss();let m=En(e.store.getSnapshot(),g.draft);m!==void 0&&(e.bareMenuOpen.open=!0,Nt(h,m,g.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:g.draftRev,spanEnd:m.end})},80);return()=>clearTimeout(p)}return}if(s.current=null,l===void 0)return;let c=setTimeout(()=>{let f=o?.getSnapshot()??a,p=e.controllerFor(u);if(p===void 0||f.phase!=="plain"||p.menu.getSnapshot().open)return;let g=En(e.store.getSnapshot(),f.draft);g!==void 0&&(e.bareMenuOpen.open=!0,Nt(p,g,f.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:f.draftRev,spanEnd:g.end})},80);return()=>clearTimeout(c)},[r,a.draft,a.draftRev,a.phase,i,o,t.sessionId]),null}}function En(e,n){return e.prefix?Rt(e,n):Ct(e,n)}function Nt(e,n,t){e.toggleSource(Sn,{trigger:"/",query:n.query,quoted:!1,position:"leading",span:{start:n.start,end:n.end,draftRev:t}})}function ie(e){return e!==void 0&&e!=="plain"}var R=require("react");var Gi="[a-z0-9]+(?:-[a-z0-9]+)*",$i=new RegExp(`^/(${Gi})(?=\\s|$)`,"u");function xe(e,n){let t=$i.exec(e);if(t===null)return;let r=t[1]??"";if(n(r))return{name:r,start:0,end:1+r.length}}function _t(e,n,t){return e===void 0||!Number.isInteger(t)||t<e.end||t>n.length||t!==n.length?!1:/^[ \t]*$/u.test(n.slice(e.end,t))}var Rn=/\s/u;function zi(e){let n=[],t=0;for(;t<e.length;){for(;t<e.length&&Rn.test(e.charAt(t));)t+=1;let r=t;for(;t<e.length&&!Rn.test(e.charAt(t));)t+=1;t>r&&n.push({text:e.slice(r,t),start:r})}return n}function Mt(e,n,t){if(e==="")return;let r=xe(e,n);if(r===void 0||t.length===0)return;let i=zi(e).slice(1);if(i.length===0)return;let a=Rn.test(e.charAt(e.length-1)),s=a?i[i.length-1]:i[i.length-2],u=a?void 0:i[i.length-1];if(s===void 0)return;let d=t.find(c=>c.slot===s.text);if(d===void 0)return;if(u===void 0)return{name:r.name,slot:d.slot,query:"",start:e.length};let l=u.text;if(!l.startsWith("--"))return{name:r.name,slot:d.slot,query:l,start:u.start}}function qi(e,n){let t=e.slug.toLowerCase();if(t.startsWith(n))return 0;if(t.includes(n))return 1;if(e.summary.toLowerCase().includes(n))return 2}function We(e,n){let t=n.trim().toLowerCase();if(t==="")return e;let r=[];for(let o of e){let i=qi(o,t);i!==void 0&&r.push({entry:o,tier:i})}return r.sort((o,i)=>o.tier-i.tier),r.map(o=>o.entry)}function Ft(e,n){let t=n.trim().toLowerCase();if(t==="")return[];let r=e.toLowerCase(),o=[],i=0;for(;i<=r.length-t.length;){let a=r.indexOf(t,i);if(a===-1)break;o.push({start:a,end:a+t.length}),i=a+t.length}return o}function Wt(e,n,t,r){return e!=="Enter"&&e!=="Tab"&&e!=="ArrowUp"&&e!=="ArrowDown"||r||We(n,t).length===0?"pass":e==="Enter"||e==="Tab"?"insert":"move"}function Cn(e){return`${e.trimEnd()} `}var ji=/\s/u;function Bt(e,n){let t=xe(e,n);if(t===void 0)return;let r=e.length-1;for(;r>=0&&!ji.test(e.charAt(r));)r-=1;let o=r+1,i=e.slice(o);if(!(i.length<2||!i.startsWith("--")))return{name:t.name,query:i,start:o}}function Ze(e,n){let t=n.slice(2).toLowerCase();return e.filter(r=>r.flag.startsWith("--")?r.flag.slice(2).toLowerCase().startsWith(t):!1)}function Xe(e,n){let t=0;for(let r of n){let o=r.offset+r.length;if(e>=r.offset&&e<o)return;o<=e&&(t+=r.length-1)}return e-t}function Be(e,n,t,r){let o=Xe(t.start,n);if(o===void 0)return;let i=Xe(e.length,n);if(i!==void 0)return{start:o,end:i,draftRev:r}}function Ln(e){return`${e} `}function Ht(e,n,t,r){return r||e!=="ArrowUp"&&e!=="ArrowDown"&&e!=="ArrowLeft"&&e!=="ArrowRight"||Ze(n,t).length===0?"pass":e==="ArrowRight"?"insert":e==="ArrowLeft"?"delete":"move"}function Gt(e,n,t){if(e==="")return;let r=Xe(e.length-1,n);if(r===void 0)return;let o=Xe(e.length,n);if(!(o===void 0||r>=o))return{start:r,end:o,draftRev:t}}function Ui(e){let n=e.occurrences;if(!Array.isArray(n))return[];let t=[];for(let r of n){if(typeof r!="object"||r===null)continue;let o=r;typeof o.offset!="number"||typeof o.length!="number"||t.push({offset:o.offset,length:o.length})}return t}var Vi=/^\/([a-z0-9]+(?:-[a-z0-9]+)*)[ \t]*$/u,Ki=400,$t=200,zt=6,Yi=240,qt={draft:"",draftRev:-1,phase:"plain"};function Ji(e,n){return`${e!==""&&!/\s$/u.test(e)?" ":""}${n} `}function Jt(e){return e===void 0?void 0:Vi.exec(e)?.[1]}function Xi(e){return e===void 0?[]:e.split(`
`).map(n=>n.trim()).filter(n=>n!=="")}var An=240,Pn=640;function Xt(e){return!Number.isFinite(e)||e<=0?Pn:Math.max(An,Math.min(Pn,e-24))}function Zi(e,n){let t=Xt(n),r=Number.isFinite(e)&&e>0?e:0,o=r===0?An:r<=80?320:r<200?480:Pn;return Math.min(Math.max(o,An),t)}function Zt(e,n,t,r){if(!Number.isFinite(t)||t<=0)return e;let o=t-n-r;return Math.max(r,Math.min(e,Math.max(r,o)))}function Qi(e,n,t){if(t<=0||typeof e.createRange!="function")return;let r=e.createRange(),o=t,i=!1,a=u=>{for(let d of Array.from(u.childNodes)){if(d.nodeType===3){let l=d.textContent??"",c=Math.min(o,l.length);if(c<=0)continue;if(i||(r.setStart(d,0),i=!0),r.setEnd(d,c),o-=c,o<=0)return!0;continue}if(a(d))return!0}return!1};if(!a(n)||o>0)return;let s=r.getBoundingClientRect();if(!(s.width===0&&s.height===0))return{left:s.left,right:s.right,top:s.top,bottom:s.bottom}}function jt(e,n){let t=e.querySelectorAll("[data-composer-text-ref]");for(let r of t){if(Jt(r.textContent??"")!==n)continue;let o=Qi(e,r,n.length+1);if(o!==void 0)return o;let i=r.getBoundingClientRect();return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}}function en(e){return e.defaultView?.innerWidth??0}function Qt(e,n,t,r){let o=e.top-r,i=Number.isFinite(t)&&t>0?t:0;return i===0||i<=o?{left:e.left,top:0,anchor:"above"}:{left:e.left,top:e.bottom+r,anchor:"below"}}function Qe(e){return e.defaultView?.innerHeight??0}function Ut(e){let n=typeof e.getSelection=="function"?e.getSelection():null,t=n?.anchorNode;if(t!=null){let s=(t.nodeType===1?t:t.parentElement)?.closest("[data-composer-text-ref]");if(s!=null){let u=n?.getRangeAt===void 0||n.rangeCount===0?void 0:n.getRangeAt(0).getBoundingClientRect();if(u!==void 0&&u.height>0)return{left:u.left,right:u.left,top:u.top,bottom:u.bottom}}}let r=e.querySelectorAll("[data-composer-text-ref]"),o=r[r.length-1];if(o===void 0)return;let i=o.getBoundingClientRect();if(!(i.width===0&&i.height===0))return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}function Vt(e,n,t){if(n<=0)return;if(e===void 0)return 0;let r=Math.min(e,n-1);return t==="up"?Math.max(0,r-1):Math.min(n-1,r+1)}function ve(e,n){if(!(n<=0))return e===void 0||e<0?0:Math.min(e,n-1)}function Kt(e,n,t,r){let o=Ft(t,r);if(o.length===0){n.append(e.createTextNode(t));return}let i=0;for(let a of o){a.start>i&&n.append(e.createTextNode(t.slice(i,a.start)));let s=e.createElement("mark");s.className="dsh-better-skill-catalog-mark",s.textContent=t.slice(a.start,a.end),n.append(s),i=a.end}i<t.length&&n.append(e.createTextNode(t.slice(i)))}function ea(e,n){let t=e.createElement("div");t.className="dsh-better-skill-catalog";let r=e.createElement("div");return r.className="dsh-better-skill-catalog-title",r.textContent=`/${n.name} ${n.slot}`,t.append(r),n.getActions()?.insertText!==void 0&&n.entries.forEach((o,i)=>{t.append(na(e,n,o,i===n.selected))}),t.style.width=`${In(e)}px`,t}function na(e,n,t,r){let o=e.createElement("button");o.type="button",o.className=r?"dsh-better-skill-catalog-row dsh-better-skill-catalog-selected":"dsh-better-skill-catalog-row",o.addEventListener("pointerdown",s=>s.preventDefault());let i=e.createElement("span");i.className="dsh-better-skill-catalog-slug",Kt(e,i,t.slug,n.match.query),o.append(i);let a=e.createElement("span");return a.className="dsh-better-skill-catalog-summary",Kt(e,a,t.summary,n.match.query),o.append(a),o.addEventListener("click",()=>{let s=n.getActions(),u=s?.captureInsertion?.();if(s?.insertText===void 0||u===void 0)return;let d=Be(n.getDraft(),n.getOccurrences(),n.match,u.draftRev);d!==void 0&&s.insertText(Cn(t.slug),d)}),o}function ta(e,n){let t=e.createElement("div");t.className="dsh-better-skill-params";let r=e.createElement("div");return r.className="dsh-better-skill-params-title",r.textContent=`/${n.name}`,t.append(r),n.getActions()?.insertText!==void 0&&n.params.forEach((o,i)=>{t.append(ra(e,n,o.flag,o.detail,i===n.selected))}),t.style.width=`${In(e)}px`,t}function In(e){return Math.min(320,Xt(en(e)))}function Yt(e,n,t){if(t===void 0)return;let r=4,o=en(e),i=In(e);n.style.width=`${i}px`;let a=Qt(t,Qe(e),n.offsetHeight,r);n.style.left=`${Zt(a.left,i,o,12)}px`,a.anchor==="above"?(n.style.bottom=`${Qe(e)-t.top+r}px`,n.style.top=""):(n.style.top=`${a.top}px`,n.style.bottom="")}function ra(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className=o?"dsh-better-skill-panel-param dsh-better-skill-panel-param-selected":"dsh-better-skill-panel-param",i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=t,i.append(a),r!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=r,i.append(s)}return i.addEventListener("click",()=>{let s=n.getActions(),u=s?.captureInsertion?.();if(s?.insertText===void 0||u===void 0)return;let d=Be(n.getDraft(),n.getOccurrences(),n.match,u.draftRev);d!==void 0&&s.insertText(Ln(t),d)}),i}function er(e){return function(t){let r=e.document??globalThis.document,o=t.sessionId,i=o===void 0?void 0:e.inputStoreFor(o),a=t.useInput,s=a===void 0?void 0:a(b=>b.draft),u=a===void 0?void 0:a(b=>b.phase),d=a===void 0?void 0:a(b=>b.occurrences),l=(0,R.useSyncExternalStore)(b=>i===void 0?()=>{}:i.subscribe(b),()=>i===void 0?qt:i.getSnapshot(),()=>i===void 0?qt:i.getSnapshot()),c=s??l.draft,f=u??l.phase,[p,g]=(0,R.useState)(()=>new Set),[h,m]=(0,R.useState)(void 0),[y,C]=(0,R.useState)(void 0),[S,L]=(0,R.useState)(void 0),[N,z]=(0,R.useState)(void 0),[v,E]=(0,R.useState)(void 0),[w,P]=(0,R.useState)(void 0),[D,W]=(0,R.useState)(void 0),[U,J]=(0,R.useState)(void 0),[M,K]=(0,R.useState)(void 0),[le,De]=(0,R.useState)(void 0);(0,R.useEffect)(()=>{if(o===void 0)return;let b=!0;return e.skillNamesFor(o).then(k=>{b&&g(k)},()=>{b&&g(new Set)}),()=>{b=!1}},[o]);let x=xe(c,b=>p.has(b)),O=_t(x,c,c.length)&&!ie(f)?x?.name:void 0,I=Bt(c,b=>p.has(b)),q=I!==void 0&&!ie(f)&&v!==c,j=Mt(c,b=>p.has(b),h?.assists??[]),de=h?.catalogs?.workflows??[],te=j!==void 0&&de.length>0&&!ie(f)&&U!==c&&!q,wn=x?.name??y;(0,R.useEffect)(()=>{if(o===void 0||wn===void 0){m(void 0);return}let b=!0;return e.loadProfile(o,wn).then(k=>{b&&m(k)},()=>{b&&m(void 0)}),()=>{b=!1}},[o,wn]),(0,R.useEffect)(()=>{if(r===void 0||O===void 0){L(void 0);return}let b=()=>L(jt(r,O));b();let k=r.defaultView;return k?.addEventListener("resize",b),()=>k?.removeEventListener("resize",b)},[r,O,c]);let _e=(0,R.useRef)(null),ue=(0,R.useRef)(null),Ke=()=>{_e.current!==null&&clearTimeout(_e.current),_e.current=null},Me=()=>{ue.current!==null&&clearTimeout(ue.current),ue.current=null};(0,R.useEffect)(()=>{if(r===void 0||o===void 0)return;let b=B=>{let _=B.target;if(!(_ instanceof r.defaultView.Element))return;let ee=_.closest("[data-composer-text-ref]");if(ee===null)return;let V=Jt(ee.textContent??"");V!==void 0&&(Me(),Ke(),_e.current=setTimeout(()=>{_e.current=null,C(V),L(jt(r,V)),z(e.loadUsage(o,V))},Ki))},k=B=>{let _=B.target;_ instanceof r.defaultView.Element&&_.closest("[data-composer-text-ref]")!==null&&(Ke(),Me(),ue.current=setTimeout(()=>{ue.current=null,C(void 0)},$t))};return r.addEventListener("pointerover",b,!0),r.addEventListener("pointerout",k,!0),()=>{Ke(),Me(),r.removeEventListener("pointerover",b,!0),r.removeEventListener("pointerout",k,!0)}},[r,o]),(0,R.useEffect)(()=>{if(r===void 0||y===void 0)return;let b=k=>{k.key==="Escape"&&C(void 0)};return r.addEventListener("keydown",b),()=>r.removeEventListener("keydown",b)},[r,y]);let X=(0,R.useRef)(c);X.current=c;let be=(0,R.useRef)(void 0);be.current=t.inputActions??(o===void 0?void 0:e.actionsFor(o));let we=(0,R.useRef)([]);we.current=Ui({draft:c,draftRev:l.draftRev,phase:f,occurrences:d??l.occurrences});let kn=(0,R.useRef)(void 0),xn=(0,R.useRef)(void 0);return(0,R.useEffect)(()=>{if(r===void 0||O===void 0||S===void 0)return;let b=Xi(h?.argumentHint);if(b.length===0)return;let k=oa(r,S,b);return r.body.append(k),()=>k.remove()},[r,O,S,h]),(0,R.useEffect)(()=>{if(r===void 0||y===void 0||q)return;let b=ia(r,e,{name:y,profile:h,usage:N,box:S,sessionId:o,getActions:()=>be.current,getDraft:()=>X.current,onEnter:Me,onLeave:()=>{Ke(),Me(),ue.current=setTimeout(()=>{ue.current=null,C(void 0)},$t)}});return r.body.append(b),()=>b.remove()},[r,y,h,N,S,o,q]),(0,R.useEffect)(()=>{if(r===void 0||!q){P(void 0);return}let b=()=>P(Ut(r));b();let k=r.defaultView;return k?.addEventListener("resize",b),()=>k?.removeEventListener("resize",b)},[r,q,c]),(0,R.useEffect)(()=>{if(r===void 0||!q||I===void 0)return;let b=Ze(h?.params??[],I.query);if(b.length===0)return;let k=ta(r,{name:I.name,match:I,params:b,selected:ve(D,b.length)??0,getActions:()=>be.current,getDraft:()=>X.current,getOccurrences:()=>we.current});return kn.current=k,r.body.append(k),Yt(r,k,w),()=>{kn.current=void 0,k.remove()}},[r,q,I,h,w,D]),(0,R.useEffect)(()=>{W(void 0)},[I?.query]),(0,R.useEffect)(()=>{if(r===void 0||!q)return;let b=k=>{k.key==="Escape"&&E(X.current)};return r.addEventListener("keydown",b),()=>r.removeEventListener("keydown",b)},[r,q]),(0,R.useEffect)(()=>{if(r===void 0||!q||I===void 0)return;let b=k=>{let B=Ht(k.key,h?.params??[],I.query,k.isComposing);if(B==="pass")return;k.preventDefault(),k.stopPropagation();let _=Ze(h?.params??[],I.query);if(B==="move"){let re=_.length,oe=k.key==="ArrowUp"?"up":"down";W(ce=>Vt(ve(ce,re),re,oe));return}let ee=be.current,V=ee?.captureInsertion?.();if(ee?.insertText===void 0||V===void 0)return;if(B==="insert"){let re=ve(D,_.length),oe=re===void 0?void 0:_[re];if(oe===void 0)return;let ce=Be(X.current,we.current,I,V.draftRev);if(ce===void 0)return;ee.insertText(Ln(oe.flag),ce);return}let Fe=Gt(X.current,we.current,V.draftRev);Fe!==void 0&&ee.insertText("",Fe)};return r.addEventListener("keydown",b,!0),()=>r.removeEventListener("keydown",b,!0)},[r,q,I,h,D]),(0,R.useEffect)(()=>{if(r===void 0||!q)return;let b=k=>{let B=kn.current,_=k.target;B!==void 0&&_ instanceof Node&&B.contains(_)||E(X.current)};return r.addEventListener("pointerdown",b,!0),()=>r.removeEventListener("pointerdown",b,!0)},[r,q]),(0,R.useEffect)(()=>{if(r===void 0||!te){K(void 0);return}let b=()=>K(Ut(r));b();let k=r.defaultView;return k?.addEventListener("resize",b),()=>k?.removeEventListener("resize",b)},[r,te,c]),(0,R.useEffect)(()=>{De(void 0)},[j?.query]),(0,R.useEffect)(()=>{if(r===void 0||!te||j===void 0)return;let b=We(de,j.query);if(b.length===0)return;let k=ea(r,{name:j.name,slot:j.slot,match:j,entries:b,selected:ve(le,b.length)??0,getActions:()=>be.current,getDraft:()=>X.current,getOccurrences:()=>we.current});return xn.current=k,r.body.append(k),Yt(r,k,M),()=>{xn.current=void 0,k.remove()}},[r,te,j,de,le,M]),(0,R.useEffect)(()=>{if(r===void 0||!te)return;let b=k=>{if(k.key==="Escape"){J(X.current);return}if(k.key!=="ArrowUp"&&k.key!=="ArrowDown"&&k.key!=="Enter"&&k.key!=="Tab"||k.key==="Tab"&&k.shiftKey)return;let B=Wt(k.key,de,j?.query??"",k.isComposing);if(B==="pass")return;if(k.preventDefault(),k.stopPropagation(),B==="insert"){let V=We(de,j?.query??""),Fe=ve(le,V.length),re=Fe===void 0?void 0:V[Fe];if(re===void 0||j===void 0)return;let oe=be.current,ce=oe?.captureInsertion?.();if(oe?.insertText===void 0||ce===void 0)return;let yt=Be(X.current,we.current,j,ce.draftRev);if(yt===void 0)return;oe.insertText(Cn(re.slug),yt);return}let _=We(de,j?.query??"").length,ee=k.key==="ArrowUp"?"up":"down";De(V=>Vt(ve(V,_),_,ee))};return r.addEventListener("keydown",b,!0),()=>r.removeEventListener("keydown",b,!0)},[r,te,j,de,le]),(0,R.useEffect)(()=>{if(r===void 0||!te)return;let b=k=>{let B=xn.current,_=k.target;B!==void 0&&_ instanceof Node&&B.contains(_)||J(X.current)};return r.addEventListener("pointerdown",b,!0),()=>r.removeEventListener("pointerdown",b,!0)},[r,te]),null}}function oa(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-hint",r.textContent=t.join(`
`);let o=n.right+zt>en(e)-Yi;return r.style.left=`${o?n.left:n.right+zt}px`,r.style.top=`${o?n.bottom+2:n.top}px`,r}function ia(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-panel",r.addEventListener("pointerenter",t.onEnter),r.addEventListener("pointerleave",t.onLeave);let o=e.createElement("div");o.className="dsh-better-skill-panel-title",o.textContent=`/${t.name}`,r.append(o);let i=t.profile?.description;if(i!==void 0&&i!==""){let l=e.createElement("div");l.className="dsh-better-skill-panel-desc",l.textContent=i,l.title=i,r.append(l)}let a=t.profile?.metadata??{},s=Object.keys(a);if(s.length>0){let l=e.createElement("div");l.className="dsh-better-skill-panel-section",l.append(Tn(e,n.translate("skill.metadata")));for(let c of s){let f=e.createElement("div");f.textContent=`${c}: ${a[c]??""}`,l.append(f)}r.append(l)}let u=t.profile?.path;if(u!==void 0&&u!==""){r.append(Tn(e,n.translate("skill.path")));let l=e.createElement("div");l.className="dsh-better-skill-panel-path",l.textContent=u,r.append(l)}if(t.usage!==void 0){let l=e.createElement("div");l.className="dsh-better-skill-panel-counts",l.textContent=`${n.translate("skill.usage.session")} ${t.usage.session}`,t.usage.workspace!==void 0&&(l.textContent+=` \xB7 ${n.translate("skill.usage.workspace")} ${t.usage.workspace}`),r.append(l)}let d=t.profile?.params??[];if(d.length>0&&t.getActions()?.insertText!==void 0){r.append(Tn(e,n.translate("skill.params")));for(let l of d)r.append(aa(e,n,t,l.flag,l.detail))}{let c=en(e),f=Zi(i?.length??0,c);if(r.style.width=`${f}px`,t.box!==void 0){let p=Qt(t.box,Qe(e),r.offsetHeight,4);r.style.left=`${Zt(p.left,f,c,12)}px`,p.anchor==="above"?(r.style.bottom=`${Qe(e)-t.box.top+4}px`,r.style.top=""):(r.style.top=`${p.top}px`,r.style.bottom="")}}return r}function Tn(e,n){let t=e.createElement("div");return t.className="dsh-better-skill-panel-label",t.textContent=n,t}function aa(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className="dsh-better-skill-panel-param",i.title=n.translate("skill.hint.insert"),i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=r,i.append(a),o!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=o,i.append(s)}return i.addEventListener("click",()=>{let s=t.getActions();if(s?.insertText===void 0||s.captureInsertion===void 0)return;let u=s.captureInsertion();s.insertText(Ji(t.getDraft(),r),u)}),i}var nr="dsh-better/skill-enhancer.css",sa=`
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
`;function tr(e){if(e===void 0)return()=>{};let n=`style[data-plugin-css=${JSON.stringify(nr)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=nr,t.textContent=sa,e.head.append(t),()=>t.remove()}function rr(e,n,t){if(n===void 0||n===""||e.length===0)return;let r=0;for(let o of e){if(o.cwd!==n)continue;let i=o.usage?.[t];typeof i=="number"&&Number.isFinite(i)&&(r+=i)}return r}var A=require("react");var la="@deepseek-ai/dsh-client-ui-commands/PopupSelectView.module.css";function or(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${la}"]`)?.textContent??"",r=i=>new RegExp(`\\.(\\w+_${i})\\{`,"u").exec(t)?.[1],o={badges:"dshBetter_badges",badgeChip:"dshBetter_badgeChip",badgeChipOn:"dshBetter_badgeChipOn",card:r("card"),viewport:r("viewport"),row:r("row"),rowActive:r("rowActive"),label:r("label"),labelText:r("labelText"),badge:r("badge"),detail:r("detail"),check:r("check"),status:r("status"),search:r("search"),error:r("error"),errorText:r("errorText"),retry:r("retry")};for(let[i,a]of Object.entries(o))if(!(i==="badges"||i==="badgeChip"||i==="badgeChipOn")&&a===void 0)return;return o}function On(e,n){for(let t of e)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return r.reasoning}}function ir(e,n){let t=On(e,n)?.efforts;return t===void 0?[]:[...t]}function ar(e,n){if(e.length===0)return;let t=r=>r!==void 0&&e.some(o=>o.id===r);return t(n.remembered)?n.remembered:n.isCurrent&&t(n.currentEffort)?n.currentEffort:t(n.defaultEffort)?n.defaultEffort:e[0]?.id}function da(e){return e.length>1}function sr(e){return da(e)?e:[]}var Z=require("react/jsx-runtime");function nn(e){let n=e.group?.name;if(n===void 0)return;let t=`${n}/`,r=e.id.startsWith(t)?e.id.slice(t.length):e.id;return{provider:n,model:r}}function ua(e,n){let t=nn(e);return sr(t===void 0?[]:ir(n??[],t))}function lr({option:e,active:n,catalog:t,pointed:r,classes:o,primitives:i,onChoose:a,onPickEffort:s,onHover:u,t:d}){let l=ua(e,t),c=i.IconCheckOutlineRegular;return(0,Z.jsxs)("div",{role:"option","aria-selected":n,"aria-label":e.badge===void 0?void 0:`${e.label} ${e.badge}`,className:n?`${o.row} ${o.rowActive}`:o.row,onClick:a,onMouseEnter:u,children:[(0,Z.jsxs)("span",{className:o.label,children:[(0,Z.jsx)("span",{className:o.labelText,children:e.label}),e.badge!==void 0&&(0,Z.jsx)("sup",{className:o.badge,children:e.badge})]}),e.detail!==void 0&&(0,Z.jsx)("span",{className:o.detail,children:e.detail}),l.length>0&&(0,Z.jsx)("span",{className:o.badges,role:"group","aria-label":d?.("listbox.aria")??"",children:l.map(f=>(0,Z.jsx)("button",{type:"button",className:f.id===r?`${o.badgeChip} ${o.badgeChipOn}`:o.badgeChip,title:f.description??f.name,onClick:p=>{p.stopPropagation(),s(f.id)},children:f.name},f.id))}),e.active===!0&&l.length===0&&(0,Z.jsx)("span",{className:o.check,children:c===void 0?null:(0,Z.jsx)(c,{})})]})}function tn(e){let n=new Map;for(let t of e){let r=t.group?.name,o=n.get(r);o!==void 0?o.rows.push(t):n.set(r,{group:t.group,rows:[t]})}return[...n.values()]}function rn(e){let n=tn(e);return n.some(t=>t.group!==void 0)?n.flatMap(t=>t.rows):[...e]}function dr(e,n,t){return t===void 0?e.filter(r=>r.label.toLowerCase().includes(n)):tn(e).flatMap(r=>t(r.rows.map(o=>({name:o.label,option:o})),n).map(o=>o.option))}var Nn=new WeakSet;async function ur(e,n){let t=e.binding,r=e.state.getSnapshot();if(t===null||r.submitting||Nn.has(e))return;Nn.add(e);let o=!1;e.state.set?.({...r,submitting:!0,confirming:null,acknowledged:!1,error:null});try{let i=n();if(i===void 0)return;await i,t!==null&&e.binding===t&&e.deps?.consume?.(t.segment)}catch(i){console.error("[dsh-better] /model direct selection failed:",i),o=!0,e.binding===t&&e.state.set?.({...e.state.getSnapshot(),submitting:!1,error:ca(i)})}finally{Nn.delete(e),!o&&e.binding===t&&e.dismiss({focusComposer:!0})}}function ca(e){return e instanceof Error?e.message:String(e)}var fa="@deepseek-ai/dsh-client-ui-primitives";function on(e){if(e===null)return{};let n;try{n=e(fa)}catch{return{}}if(n===null||typeof n!="object")return{};let t=n,r=m=>typeof m=="function"||typeof m=="object"&&m!==null,o=m=>{let y=t[m];return r(y)?y:void 0},i=m=>{let y=t[m];return typeof y=="function"?y:void 0},a={},s=o("MenuSurface");s!==void 0&&(a.MenuSurface=s);let u=o("MenuGroup");u!==void 0&&(a.MenuGroup=u);let d=o("IconCheckOutlineRegular");d!==void 0&&(a.IconCheckOutlineRegular=d);let l=o("IconDataOutlineRegular");l!==void 0&&(a.IconDataOutlineRegular=l);let c=o("IconChevronDownOutlineRegular");c!==void 0&&(a.IconChevronDownOutlineRegular=c);let f=o("Tag");f!==void 0&&(a.Tag=f);let p=i("useAnchoredMaxHeight");p!==void 0&&(a.useAnchoredMaxHeight=p);let g=i("observeStickyMenuGroups");g!==void 0&&(a.observeStickyMenuGroups=g);let h=i("rankByName");return h!==void 0&&(a.rankByName=h),a}function pa(e){if(e===void 0)return[];let n=[e.name,e.label].map(t=>t.trim().toLowerCase()).filter(t=>t!=="");return[...new Set(n)]}function ga(e,n){return pa(e.group).some(t=>t.includes(n))}function ma(e,n,t,r){return t==="fuzzy-label"?dr(e,n,r):rn(e).filter(o=>o.label.toLowerCase().includes(n)||o.detail?.toLowerCase().includes(n)===!0)}function cr(e,n,t,r){let o=n.trim().toLowerCase();if(o==="")return rn(e);let i=ma(e,o,t,r),a=new Set(i),s=rn(e).filter(u=>!a.has(u)&&ga(u,o));return[...i,...s]}var F=require("react/jsx-runtime"),mr="model",fr=320;function ha(e){return e.command!==mr||!e.open||e.status!=="ready"||e.confirming!==null||e.options.length===0?!1:e.submitting||e.error===null}function ya(e){return e===void 0?!1:/Android|iPhone|iPad|iPod/i.test(e.userAgent)||e.platform==="MacIntel"&&e.maxTouchPoints>1}var ba={subscribe:()=>()=>{},getSnapshot:()=>({open:!1,command:null,status:"pending",options:[],search:"",searchLabels:null,searchMode:"substring",active:0,submitting:!1,confirming:null,acknowledged:!1,error:null})};function hr(e){let n=on(e.load);function t(r){let o=r.popup,i=o?.state??ba,a=(0,A.useCallback)(l=>i.subscribe(l),[i]),s=(0,A.useCallback)(()=>i.getSnapshot(),[i]),u=(0,A.useSyncExternalStore)(a,s),d=e.native();return o===void 0||d===void 0?null:!ha(u)||o.settle===void 0?(0,F.jsx)(d,{...r}):(0,F.jsx)(wa,{popup:o,state:u,t:r.t,primitives:n,doc:e.document,catalog:r.catalog,current:r.current,selectModel:r.selectModel})}return t}function wa({popup:e,state:n,t,primitives:r,doc:o,catalog:i,current:a,selectModel:s}){let u=(0,A.useRef)(null),d=(0,A.useRef)(null),l=(0,A.useRef)(null),c=(0,A.useMemo)(()=>or(o),[o]),f=n.searchMode,p=(0,A.useMemo)(()=>cr(n.options,n.search,f,r.rankByName),[n.options,n.search,f,r.rankByName]),g=(0,A.useMemo)(()=>tn(p),[p]),[h,m]=(0,A.useState)({}),[y,C]=(0,A.useState)(()=>pr(p));(0,A.useEffect)(()=>{C(pr(p))},[n.search,n.options]);let S=gr(p,y),L=ka(r,u,n);(0,A.useEffect)(()=>{let x=l.current;if(!(x===null||r.observeStickyMenuGroups===void 0))return r.observeStickyMenuGroups(x)},[r.observeStickyMenuGroups,n.open,n.status,g]),(0,A.useEffect)(()=>{u.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({block:"nearest"})},[S,p]),(0,A.useEffect)(()=>{if(!n.open)return;let x=O=>{let I=u.current;I!==null&&O.target instanceof Node&&I.contains(O.target)||e.dismiss()};return o?.addEventListener("pointerdown",x,!0),()=>{o?.removeEventListener("pointerdown",x,!0)}},[o,e,n.open]),(0,A.useEffect)(()=>{n.open&&(ya(o?.defaultView?.navigator)||d.current?.focus())},[o,n.open]);let N=(0,A.useCallback)((x,O)=>{if(O===void 0||s===void 0){e.settle?.(e.binding,x);return}let I=nn(x);if(I===void 0){e.settle?.(e.binding,x);return}ur(e,()=>s({...I,reasoningEffort:O}))},[e,s]),z=(0,A.useCallback)(x=>{let O=nn(x);if(O===void 0)return;let I=On(i??[],O);return ar(I?.efforts??[],{remembered:h[x.id],isCurrent:a?.provider===O.provider&&a?.model===O.model,currentEffort:a?.reasoningEffort,defaultEffort:I?.defaultEffort})},[i,a,h]),v=(0,A.useCallback)(x=>{N(x,z(x))},[z,N]),E=(0,A.useCallback)((x,O)=>{m(I=>({...I,[x.id]:O})),N(x,O)},[N]),w=(0,A.useCallback)(()=>{let x=p[S];x!==void 0&&v(x)},[S,v,p]),P=(0,A.useCallback)(x=>{p.length!==0&&C(O=>(gr(p,O)+x+p.length)%p.length)},[p]),D=x=>{switch(x.key){case"ArrowDown":x.preventDefault(),P(1);return;case"ArrowUp":x.preventDefault(),P(-1);return;case"Enter":x.preventDefault(),w();return;case"Tab":if(!x.shiftKey&&p.length===0)return;x.preventDefault(),x.shiftKey?e.dismiss({focusComposer:!0}):w();return;case"Escape":x.preventDefault(),e.dismiss({focusComposer:!0});return;default:}};if(c===void 0)return null;let W=n.searchLabels?.placeholder??t?.("search.placeholder")??"",U=n.searchLabels===null?t?.("status.empty")??"":n.options.length===0?n.searchLabels.empty:n.searchLabels.noResults,J=(x,O)=>(0,F.jsx)(lr,{option:x,active:O===S,catalog:i,pointed:O===S?z(x):void 0,classes:c,primitives:r,onChoose:()=>{v(x)},onPickEffort:I=>{E(x,I)},onHover:()=>{C(O)},t},x.id),M=0,K=g.map(({group:x,rows:O})=>{let I=O.map(q=>J(q,M++));return x===void 0?(0,F.jsx)(A.Fragment,{children:I},"ungrouped"):r.MenuGroup===void 0?(0,F.jsx)(A.Fragment,{children:I},`group:${x.name}`):(0,F.jsx)(r.MenuGroup,{label:x.label,children:I},`group:${x.name}`)}),le=(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("input",{ref:d,className:c.search,type:"text",placeholder:W,"aria-label":t?.("search.aria")??"",value:n.search,readOnly:n.submitting,onChange:x=>{e.setSearch(x.currentTarget.value)}}),n.submitting&&(0,F.jsx)("div",{className:c.status,children:t?.("status.applying")??""}),!n.submitting&&p.length===0&&(0,F.jsx)("div",{className:c.status,children:U}),p.length>0&&(0,F.jsx)("div",{ref:l,role:"listbox","aria-label":t?.("listbox.aria")??"",className:c.viewport,children:K})]}),De={className:c.card,style:{maxHeight:L},"aria-label":t?.("overlay.aria")??mr,onKeyDown:D};return r.MenuSurface===void 0?(0,F.jsx)("div",{ref:u,...De,children:le}):(0,F.jsx)(r.MenuSurface,{ref:u,...De,children:le})}function pr(e){let n=e.findIndex(t=>t.active===!0);return n===-1?0:n}function gr(e,n){return e.length===0?0:Math.min(Math.max(n,0),e.length-1)}function ka(e,n,t){let r=e.useAnchoredMaxHeight;return r===void 0?fr:r(n,fr,t)}var Y=require("react");var xa=/\s/u;function He(e){return xa.test(e)?`@"${e}"`:`@${e}`}var Dn="application/x-dsh-composer+json";var va=Object.freeze({png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",avif:"image/avif",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff"});function yr(e){return JSON.stringify({v:1,text:e.text,attachments:e.attachments.map(n=>({path:n.path,name:n.name,type:n.type,kind:n.kind}))})}function br(e){if(typeof e!="string"||e==="")return;let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(t.v!==1)return;let r=typeof t.text=="string"?t.text:"",o=Array.isArray(t.attachments)?t.attachments:[],i=[];for(let a of o){if(a===null||typeof a!="object")continue;let s=a,u=s.path;typeof u!="string"||u===""||i.push({path:u,name:typeof s.name=="string"&&s.name!==""?s.name:Mn(u),type:typeof s.type=="string"?s.type:"",kind:s.kind==="image"?"image":"file"})}return{text:r,attachments:i}}function _n(e,n){if(n.length===0)return e;let t=n.join(`
`);return e===""?t:`${e.replace(/\n+$/u,"")}

${t}`}function wr(e){if(e==="")return;let n=e.split(`
`),t=[],r=n.length;for(let i=n.length-1;i>=0;i-=1){let a=n[i]??"";if(a.trim()===""){if(t.length>0){r=i;continue}continue}let s=Sa(a);if(s===void 0)break;t.unshift(s),r=i}return t.length===0?void 0:{text:n.slice(0,r).join(`
`).replace(/\n+$/u,""),paths:t}}function Sa(e){let n=e.trim();if(n.startsWith("@")&&(n=n.slice(1)),n.startsWith('"')&&n.endsWith('"')&&n.length>1&&(n=n.slice(1,-1)),n!==""&&Ea(n)&&!/[\u0000-\u001f\u007f]/u.test(n)&&!/["\u2018\u2019\u201c\u201d\u300c\u300d\u300e\u300f\u3002\uff01\uff1f\uff1b\uff1a\uff0c\u3001\u2026*?;<>|&$`!#=]/u.test(n)&&!/(?:^|\s)-{1,2}\S/u.test(n)&&!/ line:\d+(?:-\d+)?$/u.test(n))return n}function Ea(e){return e.startsWith("/")||/^[A-Za-z]:[/\\]/u.test(e)||e.startsWith("\\\\")}function kr(e){let n=/\.([A-Za-z0-9]+)$/u.exec(e);if(n!==null)return va[n[1]?.toLowerCase()??""]}function Mn(e){return e.split(/[\\/]/u).filter(t=>t!=="").at(-1)??e}function xr(e,n){let t=new Set(n),r=[],o=[];for(let i of e){if(t.has(i.path)){o.push(i.path);continue}t.add(i.path),r.push(i)}return{accepted:r,duplicates:o}}var Se=require("react/jsx-runtime"),Ra="data-dsh-better-attach-item",Ca="data-dsh-better-attach-selected",La=4500,Ta=new Set(["a","c","x","insert"]),Aa=new Set(["meta","control","shift","alt","altgraph","capslock","os"]);function Sr(e){function n(t){let r=e.native();return r===void 0?null:(0,Se.jsx)(Pa,{native:r,props:t,deps:e})}return n}function Pa({native:e,props:n,deps:t}){let r=(0,Y.useRef)(null),[o,i]=(0,Y.useState)(!1),[a,s]=(0,Y.useState)(null),u=(n.attachments??[]).length>0,d=(0,Y.useRef)(n);d.current=n;let l=(0,Y.useRef)(o);l.current=o;let c=(p,g)=>n.t?.(p,g)??t.translate()?.(p,g)??"",f=(0,Y.useRef)(c);return f.current=c,(0,Y.useEffect)(()=>{let p=r.current;if(p===null)return;let g=p.querySelector('[role="group"]');if(g!==null)for(let h of Array.from(g.children)){if(!(h instanceof HTMLElement))continue;h.toggleAttribute(Ra,!0);let m=Da(h);m!==null&&m.toggleAttribute(Ca,o)}},[o,n.attachments]),(0,Y.useEffect)(()=>{if(a===null)return;let p=globalThis.setTimeout(()=>{s(null)},La);return()=>{globalThis.clearTimeout(p)}},[a]),(0,Y.useEffect)(()=>{let p=r.current;if(p===null)return;let g=p.closest("[data-composer-card]");if(!(g instanceof HTMLElement))return;let h=g.ownerDocument,m=w=>(w instanceof Element?w:w instanceof Node?w.parentElement:null)?.closest("[contenteditable]")??null,y=()=>{l.current&&i(!1)},C=()=>{let w=g.ownerDocument.getSelection();return w!==null&&!w.isCollapsed&&w.toString()!==""},S=w=>w instanceof Node&&g.contains(w),L=w=>{let P=w.key.toLowerCase();if(Aa.has(P))return;let D=w.metaKey||w.ctrlKey;if(D&&!w.altKey&&P==="a"){S(w.target)&&m(w.target)?.getAttribute("contenteditable")==="true"&&i(!0);return}if(D&&!w.altKey&&P==="c"&&l.current&&S(w.target)&&!C()){w.preventDefault(),Oa(d.current,t,s,f.current);return}D&&!w.altKey&&Ta.has(P)||y()},N=()=>{y()},z=w=>{let D=d.current.attachments??[],W=w.clipboardData;if(!l.current||D.length===0||W===null)return;let U=[],J=[];for(let M of D){let K=t.pathOf(M.file);if(K===""){J.push(M.file.name);continue}U.push({path:K,name:M.file.name,type:M.file.type,kind:M.kind})}if(U.length>0){let M=W.getData("text/plain");W.setData(Dn,yr({text:M,attachments:U})),W.setData("text/plain",_n(M,U.map(K=>K.path)))}J.length>0&&s(f.current("attach.copySkipped",{count:String(J.length)}))},v=w=>{let P=w.clipboardData;if(P===null||m(w.target)===null||Array.from(P.types).includes("Files"))return;let D=()=>d.current,W=br(P.getData(Dn)),U=W===void 0?wr(P.getData("text/plain")):void 0;if(W===void 0&&U===void 0)return;let J=Ia(d.current.phase?.(),f.current);if(J!==void 0){w.preventDefault(),w.stopPropagation(),s(J);return}if(w.preventDefault(),w.stopPropagation(),y(),W!==void 0){vr(W,D,t,s,f.current);return}U!==void 0&&vr({text:U.text,attachments:U.paths.map(M=>{let K=kr(M)??"";return{path:M,name:Mn(M),type:K,kind:K===""?"file":"image"}})},D,t,s,f.current)};h.addEventListener("keydown",L,!0),g.addEventListener("paste",v,!0);let E=w=>{let P=w.relatedTarget;P instanceof Node&&g.contains(P)||y()};return g.addEventListener("focusout",E),h.addEventListener("copy",z),h.addEventListener("pointerdown",N,!0),()=>{h.removeEventListener("keydown",L,!0),h.removeEventListener("copy",z),g.removeEventListener("paste",v,!0),g.removeEventListener("focusout",E),h.removeEventListener("pointerdown",N,!0)}},[t]),(0,Se.jsxs)("div",{ref:r,className:u?"dshBetter_railHost":"dshBetter_railHostEmpty",children:[(0,Se.jsx)(e,{...n}),a!==null&&(0,Se.jsx)("div",{className:"dshBetter_attachNotice",role:"status",children:a})]})}function Ia(e,n){return ie(e)?n("attach.pasteBusy"):void 0}function Oa(e,n,t,r){let o=e.attachments??[],i=[],a=0;for(let s of o){let u=n.pathOf(s.file);u===""?a+=1:i.push(u)}i.length>0&&globalThis.navigator?.clipboard?.writeText(_n("",i)).catch(()=>{t(r("attach.copyFailed"))}),a>0&&t(r("attach.copySkipped",{count:String(a)}))}function vr(e,n,t,r,o){let i=n();if(Fn(i,e.text),e.attachments.length===0)return;let a=t.reader(),s=i.sessionId;if(a===void 0||s===void 0){Fn(i,e.attachments.map(l=>l.path).join(`
`));return}let u=(i.attachments??[]).map(l=>t.pathOf(l.file)).filter(l=>l!==""),{accepted:d}=xr(e.attachments,u);d.length!==0&&(async()=>{let l=[],c=[],f=0;for(let g of d){let h=await Na(a,s,g);h.kind==="file"?l.push(h.file):h.kind==="mention"?c.push(h.mention):f+=1}let p=n();c.length>0&&Fn(p,c.join(" ")),l.length>0&&p.onAddFiles?.(l),f>0&&r(o("attach.pasteMissing",{count:String(f)})),c.length>0&&r(o("attach.pasteReferenced",{count:String(c.length)}))})()}function Fn(e,n){if(n==="")return;let t=e.inputActions,r=t?.captureInsertion?.();t?.insertText===void 0||r===void 0||t.insertText(n,r)}async function Na(e,n,t){let r=await e.readBytes?.(n,t.path,{});if(r!==void 0&&r.ok)return{kind:"file",file:new File([r.value.data],t.name,{type:t.type})};let o=await e.stat?.(n,t.path);return o!==void 0&&o.ok?{kind:"mention",mention:He(t.path)}:{kind:"missing"}}function Da(e){let n=e.querySelector("img")?.parentElement;if(n!=null)return n;let t=e.firstElementChild;return t instanceof HTMLElement?t:null}var _a="better.focusComposer",Ma=Object.freeze(["focus input","focus composer","message input"]),Ge="command.focusComposer",Fa=Object.freeze(["page","editable","terminal"]),Wa=Object.freeze({"desktop:macos":{code:"Space",modifiers:["primary"]},"desktop:windows":{code:"Space",modifiers:["primary","shift"]},"web:macos":{code:"Space",modifiers:["primary","shift"]},"web:windows":{code:"Space",modifiers:["primary","shift"]}}),Ba="[data-composer-input], [role='textbox'][aria-multiline='true']";function Rr(e){return e===void 0||typeof e.querySelector!="function"?!1:e.querySelector(Ba)!=null}function Wn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}var Er=e=>typeof e=="string"&&e!==""?e:void 0;function $e(e){let t=Wn(e,"uiSession")?.adapter?.current?.getSnapshot?.();if(t!==void 0)return Er(t.key);let r=Wn(e,"sessions");return Er(r?.list?.getSnapshot?.()?.current)}function Cr(e,n){try{let t=e.sessions?.scope?.(n);if(t===void 0)return!1;let o=Wn(t,"conversation")?.input?.for?.(t);return o===void 0||typeof o.focus!="function"?!1:(o.focus(),!0)}catch{return!1}}function Ha(e){return(n={})=>{if(n.modal!=null)return{status:"pass"};if(!e.composerMounted())return{status:"pass"};let t=e.currentSessionId();return t===void 0?{status:"pass"}:{status:"handled",run:()=>{e.focusComposer(t)}}}}function Ga(e,n){return{id:_a,label:n,aliases:Ma,defaults:Wa,regions:Fa,modals:[],resolve:Ha(e)}}function Lr(e,n,t,r){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Ga(n,t))}catch(o){return r?.(o instanceof Error?o.message:String(o)),()=>{}}}var Tr=Object.freeze({zh:{"overlay.aria":"\u9009\u62E9\u6A21\u578B","listbox.aria":"\u6A21\u578B\u5339\u914D\u9879","search.aria":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B","search.placeholder":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B\u2026","status.empty":"\u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\u3002","status.applying":"\u6B63\u5728\u5207\u6362\u2026",retry:"\u91CD\u8BD5","trigger.selectAria":"\u9009\u62E9\u6A21\u578B","trigger.aria":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.ariaEffort":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u63A8\u7406\u7B49\u7EA7 {effort}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.fallback":"\u9009\u62E9\u6A21\u578B","trigger.loading":"\u52A0\u8F7D\u6A21\u578B\u2026",[Ge]:"\u805A\u7126\u8F93\u5165\u6846","attach.copySkipped":"{count} \u4E2A\u9644\u4EF6\u6765\u81EA\u526A\u8D34\u677F\u3001\u6CA1\u6709\u672C\u5730\u8DEF\u5F84\uFF0C\u672A\u590D\u5236","attach.pasteMissing":"{count} \u4E2A\u9644\u4EF6\u5BF9\u5E94\u7684\u6587\u4EF6\u5DF2\u4E0D\u5B58\u5728\uFF0C\u672A\u7C98\u8D34","attach.pasteReferenced":"{count} \u4E2A\u9644\u4EF6\u8D85\u51FA\u5355\u6B21\u8BFB\u53D6\u4E0A\u9650\uFF0C\u5DF2\u6539\u4E3A\u8DEF\u5F84\u5F15\u7528","attach.copyFailed":"\u6D4F\u89C8\u5668\u62D2\u7EDD\u4E86\u8FD9\u6B21\u526A\u8D34\u677F\u5199\u5165","attach.pasteBusy":"\u6D88\u606F\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u7C98\u8D34","compaction.reading":"\u538B\u7F29 {count} \u6B21","compaction.readingOne":"\u538B\u7F29 1 \u6B21","compaction.tooltip":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21","compaction.tooltipWithFailures":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21\uFF0C\u53E6\u6709 {failures} \u6B21\u538B\u7F29\u5931\u8D25","tabs.nav":"Tab \u7BA1\u7406","tabs.heading":"Tab \u7BA1\u7406","tabs.chat":"\u5BF9\u8BDD","tabs.chatNote":"\u56FA\u5B9A\u5728\u6807\u7B7E\u680F\u6700\u524D\uFF0C\u4E0D\u53EF\u9690\u85CF\u6216\u62D6\u52A8","tabs.empty":"\u8FD8\u6CA1\u6709\u63D2\u4EF6\u6CE8\u518C\u4F1A\u8BDD\u6807\u7B7E\u3002","tabs.show":"\u5728\u6807\u7B7E\u680F\u663E\u793A{label}","tabs.hide":"\u4ECE\u6807\u7B7E\u680F\u9690\u85CF{label}","alias.nav":"\u6280\u80FD\u522B\u540D","alias.heading":"\u6280\u80FD\u522B\u540D","alias.prefix.title":"\u9700\u8981\u659C\u6760\u524D\u7F00","alias.prefix.on":"\u6253\u5F00\u5219\u9700\u8981\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.prefix.off":"\u6253\u5F00\u5219\u65E0\u9700\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.table.keyword":"\u5173\u952E\u8BCD","alias.table.target":"\u6280\u80FD\u6216\u547D\u4EE4","alias.table.params":"\u53C2\u6570","alias.table.paramsPlaceholder":"\u53EF\u9009\uFF0C\u5982 run","alias.table.actions":"\u64CD\u4F5C","alias.add":"\u6DFB\u52A0\u522B\u540D","alias.remove":"\u5220\u9664\u522B\u540D {keyword}","alias.unnamed":"\uFF08\u672A\u547D\u540D\uFF09","alias.empty":"\u8FD8\u6CA1\u6709\u522B\u540D\u3002\u4F8B\u5982\uFF1Awf \u2192 /flow-workflow run","alias.footnote":"\u8F93\u5165\u5173\u952E\u8BCD\u540E\u4ECE\u9762\u677F\u9009\u62E9\u5373\u53EF\u63D2\u5165\u5B8C\u6574\u8C03\u7528\uFF1B\u6539\u5B8C\u7ACB\u5373\u751F\u6548\u3002","alias.menu.section":"\u6280\u80FD\u522B\u540D","alias.menu.params":"\u53C2\u6570\uFF1A{value}","skill.metadata":"\u5143\u6570\u636E","skill.path":"\u5730\u5740","skill.usage.session":"\u672C\u4F1A\u8BDD\u8C03\u7528","skill.usage.workspace":"\u672C\u5DE5\u4F5C\u533A\u8C03\u7528","skill.params":"\u53C2\u6570","skill.hint.insert":"\u70B9\u51FB\u63D2\u5165","continue.label":"\u7EE7\u7EED","continue.sending":"\u7EE7\u7EED\u4E2D\u2026","link.copy":"\u590D\u5236","link.copied":"\u5DF2\u590D\u5236","link.copyFailed":"\u590D\u5236\u5931\u8D25","link.copyAria":"\u590D\u5236\u94FE\u63A5\u5730\u5740","image.reference":"\u5F15\u7528\u8DEF\u5F84","image.label":"\u56FE\u7247","image.noPath":"\u8FD9\u5F20\u56FE\u7247\u6CA1\u6709\u53EF\u5F15\u7528\u7684\u672C\u5730\u8DEF\u5F84","image.noSession":"\u5F53\u524D\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","image.failed":"\u5F15\u7528\u56FE\u7247\u8DEF\u5F84\u5931\u8D25","layout.nav":"\u5E03\u5C40","layout.heading":"\u5E03\u5C40","layout.float":"\u53F3\u4FA7\u680F\u4EE5\u6D6E\u7A97\u6253\u5F00","layout.floatHint":"\u6D6E\u5728\u5BF9\u8BDD\u4E4B\u4E0A\uFF0C\u4E0D\u6324\u538B\u6B63\u6587\uFF0C\u4E5F\u4E0D\u6539\u53D8\u7A97\u53E3\u5927\u5C0F\u3002\u5173\u6389\u540E\u56DE\u5230\u539F\u751F\u5206\u680F\u3002","layout.dismiss":"\u70B9\u51FB\u6D6E\u7A97\u5916\u90E8\u6536\u8D77","layout.dismissHint":"\u53F3\u4FA7\u680F\u4E0E\u7EC8\u7AEF\u5171\u7528\u8FD9\u6761\u89C4\u5219\uFF1B\u70B9\u8FDB\u53E6\u4E00\u4E2A\u6D6E\u7A97\u4E0D\u7B97\u5916\u90E8\u3002","layout.expandWindow":"\u6253\u5F00\u53F3\u4FA7\u680F\u65F6\u7A97\u53E3\u5411\u53F3\u6269\u5C55","layout.expandWindowHint":"\u53EA\u5728\u6D6E\u7A97\u5173\u95ED\u65F6\u751F\u6548\uFF1B\u9700\u8981\u684C\u9762\u7AEF\u3001\u53F3\u4FA7\u680F\u4EE5\u666E\u901A\u65B9\u5F0F\u6253\u5F00\uFF0C\u4E14\u5C4F\u5E55\u53F3\u4FA7\u6709\u7A7A\u95F4\u3002"},en:{"overlay.aria":"Select a model","listbox.aria":"Matching models","search.aria":"Search providers or models","search.placeholder":"Search providers or models\u2026","status.empty":"No models available.","status.applying":"Switching\u2026",retry:"Retry","trigger.selectAria":"Select model","trigger.aria":"Current model {model}, click to change","trigger.ariaEffort":"Current model {model}, reasoning effort {effort}, click to change","trigger.fallback":"Select model","trigger.loading":"Loading models\u2026",[Ge]:"Focus message input","attach.copySkipped":"{count} attachment(s) came from the clipboard with no local path and were not copied","attach.pasteMissing":"{count} attachment(s) no longer exist and were not pasted","attach.pasteReferenced":"{count} attachment(s) exceed the read limit and became path references","attach.copyFailed":"The browser refused this clipboard write","attach.pasteBusy":"A message is being sent; paste again in a moment","compaction.reading":"{count} compactions","compaction.readingOne":"1 compaction","compaction.tooltip":"This session's context was compressed {count} time(s)","compaction.tooltipWithFailures":"This session's context was compressed {count} time(s), with {failures} failed attempt(s)","tabs.nav":"Tabs","tabs.heading":"Tabs","tabs.chat":"Chat","tabs.chatNote":"Pinned to the front of the tab bar; it cannot be hidden or reordered","tabs.empty":"No plugin has registered a conversation tab yet.","tabs.show":"Show {label} in the tab bar","tabs.hide":"Hide {label} from the tab bar","alias.nav":"Skill aliases","alias.heading":"Skill aliases","alias.prefix.title":"Require a slash prefix","alias.prefix.on":"To open, type \u201C/\u201D to match","alias.prefix.off":"To open, type the keyword without \u201C/\u201D to match","alias.table.keyword":"Keyword","alias.table.target":"Skill or command","alias.table.params":"Arguments","alias.table.paramsPlaceholder":"Optional, e.g. run","alias.table.actions":"Actions","alias.add":"Add alias","alias.remove":"Delete alias {keyword}","alias.unnamed":"(unnamed)","alias.empty":"No aliases yet. For example: wf \u2192 /flow-workflow run","alias.footnote":"Type a keyword and pick from the panel to insert the full invocation; changes apply immediately.","alias.menu.section":"Skill aliases","alias.menu.params":"args: {value}","skill.metadata":"Metadata","skill.path":"Path","skill.usage.session":"This session","skill.usage.workspace":"This workspace","skill.params":"Arguments","skill.hint.insert":"Click to insert","continue.label":"Continue","continue.sending":"Continuing\u2026","link.copy":"Copy","link.copied":"Copied","link.copyFailed":"Copy failed","link.copyAria":"Copy link address","image.reference":"Reference image path","image.label":"Image","image.noPath":"This image has no local path to reference","image.noSession":"No composer is available to receive the path","image.failed":"Could not reference the image path","layout.nav":"Layout","layout.heading":"Layout","layout.float":"Open the right panel as a floating card","layout.floatHint":"Floats over the conversation: the transcript keeps its width and the window keeps its size. Turn it off to return to the native column.","layout.dismiss":"Collapse a floating window on an outside click","layout.dismissHint":"Shared by the right panel and the terminal; clicking another floating window does not count as outside.","layout.expandWindow":"Expand the window when the right panel opens","layout.expandWindowHint":"Applies only while the floating card is off: desktop, normal panel presentation, and room on the right of the screen."}});var Ar="dsh-better-effort",$a=`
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
`;function Pr(e){if(e===void 0)return()=>{};if(e.getElementById(Ar)!==null)return()=>{};let n=e.createElement("style");return n.id=Ar,n.textContent=$a,e.head.append(n),()=>{n.remove()}}var Nr="dsh-better.layout-widths",Ee=Object.freeze({sidebar:null,rightbar:null});function Dr(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}function an(e){if(e===void 0)return Ee;let n;try{n=e.getItem(Nr)}catch{return Ee}if(n===null||n==="")return Ee;let t;try{t=JSON.parse(n)}catch{return Ee}if(typeof t!="object"||t===null||Array.isArray(t))return Ee;let r=t;return{sidebar:Ir(r.sidebar),rightbar:Ir(r.rightbar)}}function _r(e,n){if(e===void 0)return;let t={};n.sidebar!==null&&(t.sidebar=Math.round(n.sidebar)),n.rightbar!==null&&(t.rightbar=Math.round(n.rightbar));try{e.setItem(Nr,JSON.stringify(t))}catch{}}function Ir(e){return Dr(e)?Math.round(e):null}function Mr(e){if(typeof e!="string")return Ee;let n=e.trim().split(/\s+/).filter(t=>t!=="");return{sidebar:Or(n[0]),rightbar:Or(n[2])}}function Or(e){if(e===void 0)return null;let n=/^([0-9]+(?:\.[0-9]+)?)px$/.exec(e);if(n===null)return null;let t=Number(n[1]);return Dr(t)?Math.round(t):null}function Fr(e,n,t=null){return t==="sidebar"?n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:{}:t==="rightbar"?n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}:n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}}function Wr(e,n){return{sidebar:n.sidebar??e.sidebar,rightbar:n.rightbar??e.rightbar}}function Br(e){let n=[];return e.sidebar!==null&&n.push({column:"sidebar",width:e.sidebar}),e.rightbar!==null&&n.push({column:"rightbar",width:e.rightbar}),n}var za="[data-shell-bottom]",qa="[data-side]",ja="data-better-floatbar",Ua="[data-sidebar-right-panel]",Va='[class*="_sidebarCol"]',Ka='[class*="_rightbarCol"]',Ya=600;function Ja(e){let t=e?.layout?.panels;if(typeof t!="object"||t===null)return;let r=t;if(!(typeof r.setSidebar!="function"&&typeof r.setRightbar!="function"))return r}function Gr(e,n){let t=Ja(e);if(t===void 0)return!1;let r=!1;for(let{column:o,width:i}of Br(n)){let a=o==="sidebar"?t.setSidebar:t.setRightbar;if(a!==void 0)try{a.call(t,i),r=!0}catch{}}return r}function Hr(e){return e.querySelector(za)?.parentElement??null}function Xa(e,n){let t=e.hasAttribute("data-sidebar-collapsed"),r=e.hasAttribute("data-rightbar-collapsed"),o=Mr(n?.getComputedStyle(e).gridTemplateColumns);return{sidebar:t?null:o.sidebar??Bn(e.querySelector(Va)),rightbar:Za(e)??(r?null:o.rightbar??Bn(e.querySelector(Ka)))}}function Za(e){return e.hasAttribute(ja)?Bn(e.querySelector(Ua)):null}function Bn(e){if(e===null)return null;let n=e.getBoundingClientRect().width;return Number.isFinite(n)&&n>0?Math.round(n):null}function $r(e){let{document:n,storage:t}=e,r=null,o=null,i=0,a=!1,s=null,u=()=>n.defaultView,d=()=>(r!==null&&r.isConnected||(r=Hr(n)),r),l=()=>{let m=d();return m===null?null:Xa(m,u())},c=m=>{let y=m?.getAttribute("data-side");return y==="sidebar"||y==="rightbar"?y:null},f=m=>{let y=l();if(y===null)return;let C=Fr(m.before,y,m.side);C.sidebar===void 0&&C.rightbar===void 0||_r(t,Wr(an(t),C))},p=m=>{if(s!==null)return;let y=m.target,C=typeof y?.closest=="function"?y.closest(qa):null;if(C===null)return;let S=l();S!==null&&(s={side:c(C),before:S})},g=()=>{let m=s;if(s=null,m===null)return;let y=u()?.requestAnimationFrame;if(y===void 0){f(m);return}y.call(u(),()=>f(m))},h=()=>{if(o=null,a)return;let m=Hr(n);if(m!==null){r=m;return}if(i>=Ya)return;i+=1;let y=u()?.requestAnimationFrame;y!==void 0&&(o=y.call(u(),h))};return{attach(){a=!1,i=0;let m=u();return m?.addEventListener("pointerdown",p,!0),m?.addEventListener("pointerup",g,!0),m?.addEventListener("pointercancel",g,!0),h(),()=>{a=!0,s=null,r=null,m?.removeEventListener("pointerdown",p,!0),m?.removeEventListener("pointerup",g,!0),m?.removeEventListener("pointercancel",g,!0),o!==null&&m?.cancelAnimationFrame(o),o=null}}}}var zr="dsh-better.panel-grow",Re=Object.freeze({expandWindow:!0}),Qa=2;function sn(e){if(e===void 0)return Re;let n;try{n=e.getItem(zr)}catch{return Re}if(n===null||n==="")return Re;let t;try{t=JSON.parse(n)}catch{return Re}if(typeof t!="object"||t===null||Array.isArray(t))return Re;let r=t.expandWindow;return typeof r=="boolean"?{expandWindow:r}:Re}function qr(e,n){if(e!==void 0)try{e.setItem(zr,JSON.stringify({expandWindow:n.expandWindow}))}catch{}}function jr(e){let{growth:n,geometry:t,panelWidth:r}=e;if(!e.enabled)return{action:null,growth:n,reason:"disabled"};if(!e.desktop)return{action:null,growth:n,reason:"web"};if(!e.track||e.fullscreen)return{action:null,growth:n,reason:"presentation"};if(n!==null)return{action:null,growth:n,reason:"already-grown"};if(r<=0)return{action:null,growth:n,reason:"no-panel"};let o=es(t);if(o>=r)return{action:{kind:"resize",width:Math.round(t.outerWidth+r),height:t.outerHeight},growth:{base:t.outerWidth,added:r,movedLeft:0,baseX:t.screenX},reason:"grown"};let i=t.screenX>0?t.screenX:0,a=Math.min(r,Math.max(0,o)+i);if(a<r/2)return{action:null,growth:null,reason:"no-room"};let s=Math.max(0,a-Math.max(0,o));return{action:{kind:"resize",width:Math.round(t.outerWidth+a),height:t.outerHeight,...s>0?{x:Math.round(t.screenX-s)}:{}},growth:{base:t.outerWidth,added:a,movedLeft:s,baseX:t.screenX},reason:"grown"}}function Ur(e){let{growth:n,geometry:t}=e;return n===null||e.fullscreen||!e.desktop?{action:null,growth:null}:Math.abs(t.outerWidth-(n.base+n.added))>Qa?{action:null,growth:null}:{action:{kind:"resize",width:Math.round(n.base),height:t.outerHeight,...n.movedLeft>0?{x:n.baseX}:{}},growth:null}}function es(e){return e.screenX<0?0:e.availWidth-e.screenX-e.outerWidth}var ln=require("react"),H=require("react/jsx-runtime");function ns(e){return{heading:e("layout.heading"),floatRow:e("layout.float"),floatHint:e("layout.floatHint"),dismissRow:e("layout.dismiss"),dismissHint:e("layout.dismissHint"),growRow:e("layout.expandWindow"),growHint:e("layout.expandWindowHint")}}function Kr(e){let n=ns(e.translate),[t,r]=(0,ln.useState)(()=>e.float().float),[o,i]=(0,ln.useState)(()=>e.dismiss().dismissOnOutsideClick),[a,s]=(0,ln.useState)(()=>e.grow().expandWindow);return(0,H.jsxs)("section",{className:"dsh-better-layout-page","data-testid":"layout-section",children:[(0,H.jsx)("h2",{className:"dsh-better-layout-heading",children:n.heading}),(0,H.jsxs)("label",{className:"dsh-better-layout-row",children:[(0,H.jsx)("span",{className:"dsh-better-layout-title",children:n.floatRow}),(0,H.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"sidebar-float-switch",checked:t,onChange:u=>{let d=u.target.checked;r(d),e.saveFloat({float:d})}})]}),(0,H.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"sidebar-float-hint",children:n.floatHint}),(0,H.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,H.jsx)("span",{className:"dsh-better-layout-title",children:n.dismissRow}),(0,H.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"float-dismiss-switch",disabled:!t,checked:o,onChange:u=>{let d=u.target.checked;i(d),e.saveDismiss({dismissOnOutsideClick:d})}})]}),(0,H.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"float-dismiss-hint",children:n.dismissHint}),(0,H.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,H.jsx)("span",{className:"dsh-better-layout-title",children:n.growRow}),(0,H.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"panel-grow-switch",disabled:t,checked:a,onChange:u=>{let d=u.target.checked;s(d),e.saveGrow({expandWindow:d})}})]}),(0,H.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"panel-grow-hint",children:n.growHint})]})}var ts=`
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
`,Vr="dsh-better/layout.css";function Yr(e){let n=`style[data-plugin-css=${JSON.stringify(Vr)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Vr,t.textContent=ts,e.head.append(t),()=>{t.remove()}}var rs="[data-sidebar-right-session]:not([hidden]) [data-sidebar-right-panel]",os="[data-sidebar-right-panel]",is="[data-rightbar-col]",pe="data-better-panel-grow",Jr="dsh-better-panel-grow",as=`
[${pe}] { transition: none !important; }
[${pe}] [data-side] { transition: none !important; }
[${pe}] [data-dockkit-host="dock"],
[${pe}] [data-dockkit-empty],
[${pe}] [data-dockkit-divider] { transition: none !important; }
`.trim(),Hn=Symbol.for("dsh-better.panel-grow");function eo(e){let{layout:n,window:t,document:r}=e;if(Xr(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=null,u,d=!1,l=(p,g)=>{o.call(n,p,g),a=g;try{let h=r.documentElement.dataset.fullscreen==="true",m=ss(r),y=jr({enabled:sn(e.storage).expandWindow,desktop:e.desktop,track:p,fullscreen:h||g,panelWidth:m,geometry:Zr(t),growth:s});Qr(t,y.action),s=y.growth,y.reason==="grown"&&u===void 0?u=ls(r):y.reason==="disabled"&&(u?.(),u=void 0)}catch{}},c=()=>{i.call(n);try{let p=r.documentElement.dataset.fullscreen==="true",g=Ur({desktop:e.desktop,fullscreen:p||a,geometry:Zr(t),growth:s});Qr(t,g.action),s=g.growth}catch{}};return n.openRightbar=l,n.closeRightbar=c,Object.defineProperty(n,Hn,{value:{open:l,close:c},enumerable:!1,configurable:!0}),()=>{d||(d=!0,s=null,u?.(),u=void 0,n.openRightbar===l&&(n.openRightbar=o),n.closeRightbar===c&&(n.closeRightbar=i),Xr(n)?.open===l&&Reflect.deleteProperty(n,Hn))}}function Xr(e){let n=e[Hn];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function ss(e){let t=(e.querySelector(rs)??e.querySelector(os))?.getBoundingClientRect().width??0;return Number.isFinite(t)?t:0}function Zr(e){return{outerWidth:e.outerWidth,outerHeight:e.outerHeight,screenX:e.screenX,screenY:e.screenY,availWidth:e.screen.availWidth}}function Qr(e,n){if(n!==null)try{e.resizeTo(n.width,n.height),n.x!==void 0&&e.moveTo(n.x,e.screenY)}catch{}}function ls(e){let n=e.querySelector(is)?.parentElement;if(!(!n||n.setAttribute===void 0))return ds(e),n.setAttribute(pe,""),()=>n.removeAttribute?.(pe)}function ds(e){if(e.getElementById?.(Jr)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=Jr,n.textContent=as,e.head.appendChild(n))}var ro="dsh.float-dismiss",Ce=Object.freeze({dismissOnOutsideClick:!0});function dn(e){if(e===void 0)return Ce;let n;try{n=e.getItem(ro)}catch{return Ce}if(n===null||n==="")return Ce;let t;try{t=JSON.parse(n)}catch{return Ce}if(typeof t!="object"||t===null||Array.isArray(t))return Ce;let r=t.dismissOnOutsideClick;return typeof r=="boolean"?{dismissOnOutsideClick:r}:Ce}function oo(e,n){if(e!==void 0)try{e.setItem(ro,JSON.stringify({dismissOnOutsideClick:n.dismissOnOutsideClick}))}catch{}}function io(e){let n=e;return n===null||typeof n!="object"||typeof n.closest!="function"?!1:!Gn(e,us)}function Gn(e,n){let t=e;return t===null||typeof t!="object"||typeof t.closest!="function"?!1:t.closest(n)!==null}var no=['[role="menu"]','[role="listbox"]','[role="dialog"]','[aria-modal="true"]',"[data-shortcut-modal]",'[data-popup-open="true"]'].join(",");function to(e){let n=e;return n===null||typeof n!="object"||n.hidden===!0||typeof n.getAttribute=="function"&&n.getAttribute("aria-hidden")==="true"?!1:typeof n.checkVisibility=="function"?n.checkVisibility():typeof n.getClientRects=="function"?n.getClientRects().length>0:!0}function ao(e){if(typeof e.querySelectorAll=="function")return Array.from(e.querySelectorAll(no)).some(to);let n=e.querySelector(no);return n!==null&&to(n)}var us=["[data-dsh-float-surface]","[data-side]",'[role="menu"]','[role="listbox"]','[role="dialog"]','[role="tooltip"]','[aria-modal="true"]','[data-popup-open="true"]',"[data-shortcut-modal]"].join(",");var so="dsh-better.sidebar-float",Le=Object.freeze({float:!0});function ge(e){if(e===void 0)return Le;let n;try{n=e.getItem(so)}catch{return Le}if(n===null||n==="")return Le;let t;try{t=JSON.parse(n)}catch{return Le}if(typeof t!="object"||t===null||Array.isArray(t))return Le;let r=t.float;return typeof r=="boolean"?{float:r}:Le}function lo(e,n){if(e!==void 0)try{e.setItem(so,JSON.stringify({float:n.float}))}catch{}}var po="[data-rightbar-col]",un="[data-sidebar-right-panel][data-sidebar-right-open]",ze="data-better-floatbar",uo="dsh-better-sidebar-float",co="[data-sidebar-right-toggle]",qn="data-dsh-float-surface",cs="[data-sidebar-right-panel]["+qn+"]",fs=`
[${ze}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) { overflow: visible; }
[${ze}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) > div:first-child {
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
[${ze}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-pane][data-dockkit-column='0'] {
  border-left: none;
}
`.trim(),zn=Symbol.for("dsh-better.sidebar-float");function go(e){let{layout:n,document:t,storage:r}=e;if(fo(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=g=>{ge(r).float&&dn(r).dismissOnOutsideClick&&t.querySelector(un)!==null&&(Gn(g.target,"[data-sidebar-right-expand]")||io(g.target)&&t.querySelector(co)?.click?.())},u=t.defaultView??t;u.addEventListener?.("pointerdown",s,!0);let d=g=>{g.key==="Escape"&&(g.defaultPrevented===!0||g.isComposing===!0||ge(r).float&&t.querySelector(un)!==null&&(ao(t)||(g.preventDefault?.(),g.stopPropagation?.(),t.querySelector(co)?.click?.())))};u.addEventListener?.("keydown",d,!0);let l=(g,h)=>{let m=ge(r).float;o.call(n,m?!1:g,h),m?ps(t):$n(t)},c=()=>{i.call(n),$n(t)};n.openRightbar=l,n.closeRightbar=c,Object.defineProperty(n,zn,{value:{open:l,close:c},enumerable:!1,configurable:!0});let p=t.querySelector(un);return p!==null&&ge(r).float&&l(!1,p.getAttribute?.("data-sidebar-right-panel")==="fullscreen"),()=>{a||(a=!0,$n(t),u.removeEventListener?.("pointerdown",s,!0),u.removeEventListener?.("keydown",d,!0),n.openRightbar===l&&(n.openRightbar=o),n.closeRightbar===c&&(n.closeRightbar=i),fo(n)?.open===l&&Reflect.deleteProperty(n,zn))}}function fo(e){let n=e[zn];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function ps(e){let n=e.querySelector(po)?.parentElement;n!=null&&(gs(e),n.setAttribute?.(ze,""),e.querySelector(un)?.setAttribute?.(qn,""))}function $n(e){e.querySelector(po)?.parentElement?.removeAttribute?.(ze),e.querySelector(cs)?.removeAttribute?.(qn)}function gs(e){if(e.getElementById?.(uo)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=uo,n.textContent=fs,e.head.appendChild(n))}var mo="sessionCompaction";var ho="dsh-better-compaction",jn="dshBetter_compactionStat",ms=`
.${jn} {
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

`;function yo(e){if(e===void 0)return()=>{};if(e.getElementById(ho)!==null)return()=>{};let n=e.createElement("style");return n.id=ho,n.textContent=ms,e.head.append(n),()=>{n.remove()}}var wo=require("react/jsx-runtime");function hs(e,n){if(e===void 0||n===void 0)return null;let{compactions:t,failures:r}=e;if(!Number.isSafeInteger(t)||t<=0)return null;let o=t===1?n("compaction.readingOne"):n("compaction.reading",{count:t}),i=Number.isSafeInteger(r)&&r>0?n("compaction.tooltipWithFailures",{count:t,failures:r}):n("compaction.tooltip",{count:t});return{text:o,tooltip:i}}function ys(){}function bo({useProjection:e,t:n}){let r=hs((e??ys)(mo),n);return r===null?null:(0,wo.jsx)("span",{className:jn,"data-dsh-better":"compaction-stat",title:r.tooltip,children:r.text})}var Un="conversation.composer.dock",ko="better-compaction";var Jn=require("react");var xo="continue",Vn="conversation.chat.turnTail",vo="better-continue";var bs=new Set(["aborted","interrupted"]);function So(e){let n=e.end?.reason?.kind;return n===void 0||!bs.has(n)?!1:e.latest&&!e.pending}var Eo="dsh-better-continue",Te="dshBetter_continue",Kn="dshBetter_continueError",ws=`
.${Te} {
  align-self: flex-end;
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
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

.${Te}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${Te}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

/* Disabled covers both halves of the pressed state: the request is in flight, so
   the button must not invite a second one, and the dimming is what says so. */
.${Te}:disabled {
  cursor: default;
  opacity: 0.6;
}

/* The failure line sits under the button in the same column. It is a sibling
   rather than a wrapper so the button keeps its own alignment. */
.${Kn} {
  align-self: flex-end;
  color: var(--dsw-alias-state-business-primary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}
`;function Ro(e){if(e===void 0)return()=>{};if(e.getElementById(Eo)!==null)return()=>{};let n=e.createElement("style");return n.id=Eo,n.textContent=ws,e.head.append(n),()=>{n.remove()}}var me=require("react/jsx-runtime");function ks(e){return e instanceof Error?e.message:String(e)}function xs(e,n){return e.length>0&&e[e.length-1]===n}function Yn(){}function Co({turn:e,sessionId:n,useChat:t,useSession:r,useInput:o,t:i,submitContinue:a}){let s=t??Yn,u=r??Yn,d=o??Yn,l=s(L=>L),c=u(L=>L),f=d(L=>L),[p,g]=(0,Jn.useState)(!1),[h,m]=(0,Jn.useState)(null),y=e!==void 0&&xs(l?.timeline.turnOrder??[],e.turn),C=(c?.pendingSubmissions?.length??0)>0||ie(f?.phase);return e===void 0||n===void 0||a===void 0||i===void 0||!So({end:e.end?.data,latest:y,pending:C})?null:(0,me.jsxs)(me.Fragment,{children:[(0,me.jsx)("button",{type:"button",className:Te,"data-testid":"better-continue",disabled:p,onClick:()=>{g(!0),m(null),a(n).catch(L=>{g(!1),m(ks(L))})},children:i(p?"continue.sending":"continue.label")}),h===null?null:(0,me.jsx)("span",{className:Kn,role:"alert",children:h})]})}var Lo="dsh-better-settings-surface",vs='[data-shortcut-modal="settings"]',Ss=`
${vs} {
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
}
`;function To(e){if(e===void 0)return()=>{};if(e.getElementById(Lo)!==null)return()=>{};let n=e.createElement("style");return n.id=Lo,n.textContent=Ss,e.head.append(n),()=>{n.remove()}}var Es="/better/api/image-path";async function Ao(e){let n=globalThis.crypto?.subtle;if(n!==void 0)try{let t=await n.digest("SHA-256",e);return[...new Uint8Array(t)].map(r=>r.toString(16).padStart(2,"0")).join("")}catch{return}}var Rs=/^(?:blob:|data:|https?:)/iu;async function Xn(e,n=Zn()){let t=e.path?.trim();if(t!==void 0&&t!=="")return t;if(!Rs.test(e.url))return;let r=await n.readBytes(e.url);if(r===void 0||r.byteLength===0)return;let o=await n.digest(r);if(!(o===void 0||o===""))return n.lookup(o)}function Zn(){return{readBytes:async e=>{try{let n=await fetch(e);return n.ok?await n.arrayBuffer():void 0}catch{return}},digest:Ao,lookup:async e=>{try{let n=await fetch(`${Es}?sha256=${encodeURIComponent(e)}`,{credentials:"same-origin"});if(!n.ok)return;let t=await n.json();return typeof t.path=="string"&&t.path!==""?t.path:void 0}catch{return}}}}function Qn(e){let n=e.replace(/\\/gu,"/"),t=n.startsWith("//"),r=n.replace(/^\/+/u,"").split("/").map(o=>encodeURIComponent(o).replace(/%3A/giu,":")).join("/");return`dsh-resource://file/absolute/${t?"/":""}${r}`}var Po="dsh-better-image-attachment",qe="dshBetter_imageRef",Cs=`
.${qe} {
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
  max-width: 240px;
  color: var(--dsw-alias-state-business-primary);
  white-space: nowrap;
  vertical-align: baseline;
}
.${qe} > .dshBetter_imageRefMarker {
  flex: none;
  font-weight: 500;
}
.${qe} > .dshBetter_imageRefLabel {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
`;function Io(e){if(e===void 0)return()=>{};if(e.getElementById(Po)!==null)return()=>{};let n=e.createElement("style");return n.id=Po,n.textContent=Cs,e.head.append(n),()=>n.remove()}var je=require("react/jsx-runtime");function Oo(e){return(0,je.jsxs)("span",{className:qe,title:e.raw,children:[(0,je.jsx)("span",{className:"dshBetter_imageRefMarker","aria-hidden":!0,children:"@"}),(0,je.jsx)("span",{className:"dshBetter_imageRefLabel",children:e.node.data.label})]})}var Ae=require("react/jsx-runtime"),et="better.image.reference";function No(){return(0,Ae.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[(0,Ae.jsx)("rect",{x:"2",y:"2.5",width:"12",height:"11",rx:"2",stroke:"currentColor",strokeWidth:"1.1"}),(0,Ae.jsx)("circle",{cx:"5.7",cy:"6",r:"1",fill:"currentColor"}),(0,Ae.jsx)("path",{d:"M3 11.2 6.1 8.1l2.2 2.1L10.4 8l2.6 2.6",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round"})]})}var _o="lionad.image",Ls="@",nt="better.image-attachment",Ts="reference";function As(e,n){if(n===void 0||n==="")return e;let t=i=>i.replace(/\\/gu,"/").replace(/\/+$/u,""),r=t(e),o=t(n);return o===""||r.length<=o.length||r.slice(0,o.length).toLowerCase()!==o.toLowerCase()||r.charAt(o.length)!=="/"?e:r.slice(o.length+1)}function Mo(e){let n=e.replace(/\\/gu,"/").replace(/\/+$/u,""),t=n.lastIndexOf("/");return t<0?n:n.slice(t+1)}var Ps=/\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64})$/iu;function Fo(e){return Ps.exec(e.replace(/\\/gu,"/"))?.[1]?.toLowerCase()}function Is(e,n){let t=Fo(e);return t===void 0?e:`${n("image.label")} \xB7 ${t.slice(0,8)}`}function Os(e,n,t=e,r=o=>o){let o=n?.trim()||Mo(e)||"image",i={path:e,absolute:t,name:o};return{path:e,absolute:t,label:Is(e,r),...Fo(e)===void 0?{appearance:"file"}:{},text:He(e),ref:JSON.stringify(i)}}function Wo(e){let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(!(typeof t.path!="string"||t.path===""))return{path:t.path,absolute:typeof t.absolute=="string"&&t.absolute!==""?t.absolute:t.path,name:typeof t.name=="string"&&t.name!==""?t.name:Mo(t.path)}}function Bo(e){let n=Wo(e);return n===void 0?`@${e}`:He(n.path)}function Ns(e){return Promise.resolve(Bo(e))}function Ds(e,n){let t={source:_o,ref:n.ref,label:n.label,clipboardText:n.text,...n.appearance===void 0?{}:{appearance:n.appearance}};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0&&e.insertReference(t,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(t,i))return"reference"}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.text,r)?"text":"failed"}async function _s(e,n){let t;try{t=await n.resolvePath(e)}catch{t=void 0}if(t===void 0)return n.notify(n.translate("image.noPath")),!1;let r=e.sessionId??n.currentSessionId();if(r===void 0)return n.notify(n.translate("image.noSession")),!1;let o=n.inputFor(r);if(o===void 0)return n.notify(n.translate("image.noSession")),!1;let i=Os(As(t,n.cwdOf(r)),e.name,t,n.translate);return Ds({captureSpan:()=>o.actions?.captureInsertion?.(),insertReference:(s,u)=>o.insertReference?.(s,u)??!1,insertText:(s,u)=>o.actions?.insertText?.(s,u)??!1,canInsertReference:n.canInsertReference()},i)==="failed"?(o.notify===void 0?n.notify(n.translate("image.failed")):o.notify("error",n.translate("image.failed")),!1):(o.focus?.(),!0)}var Ms=/\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/iu;function Fs(e=()=>!1){return{trigger:Ls,name:_o,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Bo,serialize:Ns},openReference(n,t){let r=Wo(t.ref);if(r===void 0||!Ms.test(r.absolute))return!1;try{return e(r.absolute)}catch{return!1}}}}var Do=/@(\S*\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64}))/gu;function Ws(e){return{id:nt,order:20,match(n,t){Do.lastIndex=t;let r=Do.exec(n);if(r===null||r.index===void 0)return;let o=r[1]??"",i=r[2]??"";if(!(o===""||i===""))return{id:nt,start:r.index,end:r.index+r[0].length,data:{path:o,label:`${e("image.label")} \xB7 ${i.slice(0,8)}`}}}}}function Bs(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function")try{return t.call(e,n)}catch{return}return e[n]}function Hs(e,n){let r=e.sessions?.list?.getSnapshot?.()?.byId?.[n];return typeof r?.cwd=="string"&&r.cwd!==""?r.cwd:void 0}function Gs(e,n){try{let r=e.sessions?.scope?.(n);return r===void 0?void 0:Bs(r,"conversation")?.input?.for?.(r)}catch{return}}function Ho(e,n){let t=n.pathDeps??Zn(),r=!1,o=e.inject?.(["inputTriggers"],l=>{l.inputTriggers!==void 0&&l.effect(()=>{let c=l.inputTriggers.registerSource(Fs(n.openPath??(()=>!1)));return r=!0,()=>{r=!1,c()}},"dsh-better: image reference source")}),i=e.inject?.(["uiConversation"],l=>{let c=l.uiConversation?.userText;c!==void 0&&l.effect(()=>c.register(Ws(n.translate)),"dsh-better: image attachment label")}),a=e.slots,s=a?.inject?.("conversation.user.text.node",()=>a.register({name:"conversation.user.text.node",key:nt,priority:100},Oo)),u=a?.inject?.("contextMenu.icon",()=>a.register({name:"contextMenu.icon",key:et},No)),d=e.inject?.(["contextMenus"],l=>{l.contextMenus!==void 0&&l.effect(()=>l.contextMenus.register({id:"better.image.reference",target:"image",order:40,resolve:c=>c.path===void 0&&/^https?:/iu.test(c.url)?[]:[{id:Ts,label:n.translate("image.reference"),icon:{key:et},run:async()=>{await _s(c,{translate:n.translate,resolvePath:f=>Xn(f,t),currentSessionId:n.currentSessionId,cwdOf:f=>Hs(e,f),inputFor:f=>Gs(e,f),canInsertReference:()=>r,notify:f=>l.contextMenus.notify(f)})}}]}),"dsh-better: image reference menu")});return()=>{o?.(),i?.(),s?.(),u?.(),d?.()}}var tt="dsh-better-link-hover",Q="dshBetter_linkHover",cn="dshBetter_linkHoverAddress",Pe="dshBetter_linkHoverCopy",Go=`
.${Q} {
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
.${Q}::before,
.${Q}::after {
  content: "";
  position: absolute;
  left: -12px;
  right: -12px;
  height: 20px;
}
.${Q}::before {
  top: -20px;
}
.${Q}::after {
  bottom: -20px;
}
.${Q}[hidden] {
  display: none;
}
.${cn} {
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
.${Pe} {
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
.${Pe}:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.${Pe}:focus-visible {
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
  .${Q} {
    animation: none;
  }
}
`;function $o(e){if(e===void 0)return()=>{};if(e.getElementById(tt)!==null)return()=>{};let n=e.createElement("style");return n.id=tt,n.textContent=Go,e.head.append(n),()=>{n.remove()}}var $s=1200,zs=300,zo=8,he=8,qs='[data-slot="conversation.chat.flow"], [data-message-bubble]';function js(e){let n=e.trim();if(n===""||n.startsWith("#"))return!1;let t=n.replace(/[\t\n\r]/gu,"").slice(0,11).toLowerCase();return!(t.startsWith("javascript:")||t.startsWith("data:"))}function Us(e,n,t){let r=Math.max(he,Math.min(e.left,t.width-he-n.width)),o=e.bottom+zo,i=e.top-zo-n.height,a=t.height-he*2,s;return n.height<=a&&o+n.height<=t.height-he?s=o:n.height<=a&&i>=he?s=i:s=Math.max(he,Math.min(o,t.height-he-n.height)),{left:r,top:s}}async function Vs(e,n){let t=n.defaultView?.navigator.clipboard;if(t!==void 0)try{return await t.writeText(e),!0}catch{}return Ks(e,n)}function Ks(e,n){if(typeof n.execCommand!="function")return!1;let t=n.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-1000px",t.style.opacity="0",n.body.append(t);try{return t.select(),n.execCommand("copy")}catch{return!1}finally{t.remove()}}function qo(e,n){let t=e.defaultView;if(t===null)return()=>{};if(t.matchMedia?.("(hover: none)")?.matches===!0)return()=>{};let r=$o(e),o=null,i=null,a=null,s=null,u=null,d=null,l=()=>{d!==null&&(clearTimeout(d),d=null)},c=()=>{if(o!==null)return o;let v=e.createElement("div");v.className=Q,v.setAttribute("role","tooltip"),v.hidden=!0;let E=e.createElement("span");E.className=cn;let w=e.createElement("button");return w.className=Pe,w.type="button",w.setAttribute("aria-label",n.translate("link.copyAria")),w.textContent=n.translate("link.copy"),w.addEventListener("click",P=>{P.preventDefault(),P.stopPropagation();let D=s?.href;D!==void 0&&Vs(D,e).then(W=>{w.textContent=n.translate(W?"link.copied":"link.copyFailed"),u!==null&&clearTimeout(u),u=setTimeout(()=>{u=null,w.textContent=n.translate("link.copy")},$s)})}),v.append(E,w),e.body.append(v),o=v,i=E,a=w,v},f=v=>{let E=c(),w=v.getBoundingClientRect(),P=E.getBoundingClientRect(),D=Us({left:w.left,top:w.top,right:w.right,bottom:w.bottom},{width:P.width,height:P.height},{width:t.innerWidth,height:t.innerHeight});E.style.left=`${D.left}px`,E.style.top=`${D.top}px`},p=()=>{s=null,l(),u!==null&&(clearTimeout(u),u=null),a!==null&&(a.textContent=n.translate("link.copy")),o!==null&&(o.hidden=!0)},g=(v,E)=>{let w=c();s={anchor:v,href:E},i!==null&&(i.textContent=E),w.hidden=!1,f(v)},h=v=>{if(!(v instanceof t.Element))return;let E=v.closest("a");if(E===null||E.closest(qs)===null)return;let w=E.getAttribute("href");if(w!==null&&js(w))return{anchor:E,href:w.trim()}},m=v=>o!==null&&v instanceof t.Node&&o.contains(v),y=v=>{if(m(v.target)){l();return}let E=h(v.target);E!==void 0&&(l(),g(E.anchor,E.href))},C=v=>{if(s===null)return;let E=v.relatedTarget;if(m(E)||E instanceof t.Node&&s.anchor.contains(E))return;let w=v.target;if(w instanceof t.Node){if(s.anchor.contains(w)){l(),d=setTimeout(()=>{d=null,p()},zs);return}m(w)&&p()}},S=v=>{let E=h(v.target);E!==void 0&&g(E.anchor,E.href)},L=v=>{if(s===null)return;let E=v.relatedTarget;m(E)||E instanceof t.Node&&s.anchor.contains(E)||p()},N=v=>{v.key==="Escape"&&s!==null&&p()},z=v=>{m(v.target)||p()};return e.addEventListener("mouseover",y,!0),e.addEventListener("mouseout",C,!0),e.addEventListener("focusin",S,!0),e.addEventListener("focusout",L,!0),e.addEventListener("keydown",N,!0),e.addEventListener("scroll",z,!0),()=>{e.removeEventListener("mouseover",y,!0),e.removeEventListener("mouseout",C,!0),e.removeEventListener("focusin",S,!0),e.removeEventListener("focusout",L,!0),e.removeEventListener("keydown",N,!0),e.removeEventListener("scroll",z,!0),l(),u!==null&&(clearTimeout(u),u=null),o?.remove(),o=null,i=null,a=null,s=null,r()}}function rt(e){let n=e.length;for(;n>1&&(e[n-1]==="/"||e[n-1]==="\\")&&!(n===3&&e[1]===":");)n-=1;return e.slice(0,n)}function jo(e){if(e===void 0)return;let n=rt(e.trim());if(n===""||n==="/"||/^[A-Za-z]:$/u.test(n))return;let t=Math.max(n.lastIndexOf("/"),n.lastIndexOf("\\")),r=n.slice(t+1);return r===""?void 0:r}function Ys(e,n){let t=rt(e.trim()),r=rt(n.trim());return t===r?!0:(/^[A-Za-z]:|\\/u.test(t)||/^[A-Za-z]:|\\/u.test(r))&&t.toLowerCase()===r.toLowerCase()}function Uo(e){let n=e.cwd,t=jo(n)===void 0?e.workspacePath:n,r=jo(t);if(!(r===void 0||t===void 0))return e.home!==void 0&&e.home.trim()!==""&&Ys(t,e.home)?"~":r}var ot="dsh-better-session-repo",ae="data-better-repo",se="data-better-rename",Vo=`
[${ae}]::before {
  content: attr(${ae}) " /";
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
[${se}] {
  cursor: pointer;
  /* The header is the window's drag region on desktop. A crumb left inside it
     never receives a click at all: the window manager takes the press. Told
     apart by that attribute, the crumb becomes a normal web target again, and
     the empty space around it still drags the window. */
  -webkit-app-region: no-drag;
}
@media (hover: hover) {
  [${se}]:hover {
    /* The same fill the shell gives its own clickable crumbs, so the affordance
       reads as native rather than as a second design. */
    background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
  }
}
`;function it(e){if(e===void 0)return()=>{};if(e.getElementById(ot)!==null)return()=>{};let n=e.createElement("style");return n.id=ot,n.textContent=Vo,e.head.append(n),()=>{n.remove()}}var Js="[data-conversation-header-corner]",Xs='[class*="crumbCurrent"]';function Ko(e,n){let t=e.defaultView,r=e.documentElement,o=it(e),i,a,s,u,d=!1,l=()=>{a!==void 0&&(a.nav.removeAttribute(ae),a.crumb?.removeAttribute(se),a=void 0)},c=()=>{if(i!==void 0&&i.isConnected)return i;let S=(e.querySelector(Js)?.parentElement??null)?.querySelector("nav")??void 0;return i=S,S},f=()=>{if(d)return;let y=n.sessionId(),C=y===void 0?void 0:n.repoOf(y);if(C===void 0){l();return}let S=c();if(S===void 0){l();return}S.getAttribute(ae)!==C&&S.setAttribute(ae,C);let L=S.querySelector(Xs);(a?.nav!==S||a.crumb!==L)&&(a?.crumb?.removeAttribute(se),L?.setAttribute(se,""),a={nav:S,crumb:L})},p=()=>{if(!(d||s!==void 0||u!==void 0)){if(t!==null&&typeof t.requestAnimationFrame=="function"){s=t.requestAnimationFrame(()=>{s=void 0,f()});return}u=setTimeout(()=>{u=void 0,f()},16)}},g=y=>{if(d||y.defaultPrevented||y.button!==0||y.metaKey||y.ctrlKey||y.shiftKey||y.altKey)return;let C=y.target;if(C===null||typeof C.closest!="function")return;let S=C.closest(`[${ae}]`);if(S===null)return;let L=S.querySelector(`[${se}]`);if(L===null||!(C===L||L.contains(C)))return;let N=n.sessionId();if(N===void 0)return;y.preventDefault();let z=n.titleOf(N)??L.textContent??"";Promise.resolve(n.requestRename(N,z)).catch(()=>!1)},h;r!=null&&typeof MutationObserver=="function"&&(h=new MutationObserver(p),h.observe(r,{childList:!0,characterData:!0,subtree:!0})),e.addEventListener("click",g);let m=n.observe?.(p);return f(),()=>{d||(d=!0,h?.disconnect(),e.removeEventListener("click",g),m?.(),s!==void 0&&t!==null&&typeof t.cancelAnimationFrame=="function"&&t.cancelAnimationFrame(s),u!==void 0&&clearTimeout(u),s=void 0,u=void 0,l(),i=void 0,o())}}var Zs="session.rename",Qs="/rename";function gn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}function pn(e,n){if(!(e===null||typeof e!="object"))return e[n]}function Xo(e){if(e===null||typeof e!="object")return;let n=e;if(!(typeof n.getSnapshot!="function"&&typeof n.subscribe!="function"))return n}var fn=e=>typeof e=="string"&&e!==""?e:void 0;function Zo(e){let n=Xo(e);if(!(n===void 0||typeof n.getSnapshot!="function"))try{return n.getSnapshot()}catch{return}}function Qo(e){return pn(gn(e,"sessions"),"list")}function Yo(e){return pn(gn(e,"workspaces"),"list")}function el(e){return fn(pn(pn(gn(e,"remote"),"$host"),"home"))}function Jo(e,n){let r=Zo(Qo(e))?.byId?.[n];return r??void 0}async function nl(e,n,t){let r=gn(e,"contextMenus");if(r===void 0||typeof r.resolve!="function")return!1;let o;try{o=r.resolve({kind:"session",value:{sessionId:n,displayTitle:t}})}catch{return!1}if(o===void 0)return!1;try{o.ready!==void 0&&o.ready!==null&&await o.ready;let i=o.source?.getSnapshot?.()??[],a=d=>d.disabled!==!0&&d.children===void 0,s=i.find(d=>d.commandId===Zs&&a(d))??i.find(d=>typeof d.id=="string"&&d.id.endsWith(Qs)&&a(d)),u=typeof s?.id=="string"?s.id:void 0;return u===void 0||typeof o.select!="function"?!1:(o.select(u),!0)}catch{return!1}finally{try{o.dispose?.()}catch{}}}function tl(e){return{sessionId:()=>$e(e),repoOf:n=>{let t=Jo(e,n),o=Zo(Yo(e))?.items?.find(i=>Array.isArray(i.sessionIds)&&i.sessionIds.includes(n));return Uo({cwd:fn(t?.cwd),workspacePath:fn(o?.path),home:el(e)})},titleOf:n=>fn(Jo(e,n)?.displayTitle),requestRename:(n,t)=>nl(e,n,t),observe:n=>{let t=[];for(let r of[Qo(e),Yo(e)]){let o=Xo(r);if(!(o===void 0||typeof o.subscribe!="function"))try{let i=o.subscribe(n);typeof i=="function"&&t.push(i)}catch{}}return()=>{for(let r of t.splice(0))r()}}}}function ei(e,n){return Ko(n,tl(e))}function rl(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}async function ni(e,n){let t=e.sessions?.binding?.(n)?.session,r=t?.prompt;if(typeof r!="function")throw new Error("\u8FD9\u4E2A\u5BBF\u4E3B\u7684\u4F1A\u8BDD\u4E0D\u652F\u6301\u53D1\u9001\u6D88\u606F");let o=await r.call(t,[{type:"text",text:xo}],"queue");if(rl(o))throw new Error("\u7EE7\u7EED\u6D88\u606F\u6CA1\u6709\u88AB\u5BBF\u4E3B\u63A5\u53D7")}var Ue=require("react");function ol(e){let n=e.name.trim();return n===""?e.id:n}function at(e,n){if(e===void 0)return{model:n};let t=ol(e.group),r=e.model.name.trim();return r===""?{model:t}:{provider:t,model:r}}function ti(e,n){let t=at(e,n);return t.provider===void 0?t.model:`${t.provider} ${t.model}`}function il(e){return typeof e=="string"?e:e.en??""}function mn(e,n){if(e!==void 0)try{return e(n)}catch{}return il(n)}var G=require("react/jsx-runtime"),al="@deepseek-ai/dsh-client-ui-model-selection/ModelSelect.module.css";function sl(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${al}"]`)?.textContent??"",r=a=>new RegExp(`\\.(\\w+_${a})\\{`,"u").exec(t)?.[1],o={root:r("root"),trigger:r("trigger"),triggerIcon:r("triggerIcon"),triggerLabel:r("triggerLabel"),triggerEffort:r("triggerEffort"),chevron:r("chevron")};for(let a of Object.values(o))if(a===void 0)return;let i=r("badge");return{...o,...i===void 0?{}:{badge:i}}}function ri(e){let n=on(e.load),t=sl(e.document);function r(o){let i=e.native();return o.available===!1||i===void 0||t===void 0?i===void 0?null:(0,G.jsx)(i,{...o}):(0,G.jsx)(ll,{props:o,primitives:n,openPicker:e.openPicker,translate:e.translate,classes:t})}return r}function ll({props:e,primitives:n,openPicker:t,translate:r,classes:o}){let{directory:i,t:a,sessionId:s,locked:u,resolveText:d}=e,l=dl(i),c=a??r(),f=l?.current??null,p=f===null&&l?.status==="loading",g=ul(l,f),h=c?.("trigger.fallback")??"",m=ti(g,h),y=at(g,h),C=cl(g,d),S=p?c?.("trigger.loading")??"":m,L=fl(l,f,g,c),N=L===void 0?S:`${S} \xB7 ${L}`,z=p?c?.("trigger.loading")??"":f===null?c?.("trigger.selectAria")??"":L===void 0?c?.("trigger.aria",{model:S})??"":c?.("trigger.ariaEffort",{model:S,effort:L})??"",v=()=>{t(s)},E=n.IconDataOutlineRegular,w=n.IconChevronDownOutlineRegular,P=n.Tag,D=o.badge;return(0,G.jsx)("div",{className:o.root,"data-dsh-better-seat":"",children:(0,G.jsxs)("button",{type:"button",className:o.trigger,"aria-label":z,"aria-haspopup":"dialog","aria-expanded":"false",title:N,disabled:u,onClick:v,children:[E===void 0?null:(0,G.jsx)(E,{className:o.triggerIcon,size:16}),(0,G.jsx)("span",{className:o.triggerLabel,"data-provider-id":f?.provider,"data-model-id":f?.model,children:p?S:(0,G.jsxs)(G.Fragment,{children:[y.provider===void 0?null:`${y.provider} `,C===void 0||D===void 0||P===void 0?null:(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(P,{className:D,tone:C.tone,children:C.text})," "]}),y.model]})}),L!==void 0&&(0,G.jsx)("span",{className:o.triggerEffort,children:L}),w===void 0?null:(0,G.jsx)(w,{className:o.chevron})]})})}function dl(e){let n=(0,Ue.useCallback)(r=>e===void 0?()=>{}:e.subscribe(r),[e]),t=(0,Ue.useCallback)(()=>e?.getSnapshot(),[e]);return(0,Ue.useSyncExternalStore)(n,t)}function ul(e,n){if(!(e===void 0||n===null||n===void 0)){for(let t of e.groups)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return{group:t,model:r}}}}function cl(e,n){let t=e?.model.badge;if(t===void 0)return;let r=mn(n,t.text);if(r!=="")return{text:r,tone:t.tone}}function fl(e,n,t,r){if(e===void 0||n===null||n===void 0)return;let o=t?.model.reasoning,i=n.reasoningEffort??o?.defaultEffort;return t===void 0?e.retainedEffort:o===void 0||i===void 0?void 0:o.efforts?.find(s=>s.id===i)?.name??i}function oi(e){let r=e?.live?.contributions?.get("model")?.ui;return r==null?void 0:r.kind==="popupSelect"?r:void 0}function ii(e){return{sessionId:e}}function ai(){return{via:"enter",token:""}}var st="conversation.view",lt="settings.section",di="tabs";var ne="chat",ui="dsh-better.tabs",Ve="[data-conversation-tabs]";function ci(e,n){if(typeof e=="string"&&e!=="")return e;if(typeof e=="function")try{let t=e();if(typeof t=="string"&&t!=="")return t}catch{}return n}function hn(e){let n=[],t=new Set;for(let r of e)typeof r!="string"||r===""||r===ne||t.has(r)||(t.add(r),n.push(r));return n}function pl(e){if(e===void 0)return{hidden:new Set,order:[]};let n;try{n=e.getItem(ui)}catch{return{hidden:new Set,order:[]}}if(n===null||n==="")return{hidden:new Set,order:[]};try{let t=JSON.parse(n);if(Array.isArray(t))return{hidden:new Set(hn(t)),order:[]};if(t===null||typeof t!="object")return{hidden:new Set,order:[]};let r=t;return{hidden:new Set(hn(Array.isArray(r.hidden)?r.hidden:[])),order:hn(Array.isArray(r.order)?r.order:[])}}catch{return{hidden:new Set,order:[]}}}function si(e,n){if(e===void 0)return;let t={version:2,hidden:[...n.hidden].sort(),order:[...n.order]};try{e.setItem(ui,JSON.stringify(t))}catch{}}function gl(e,n){let t=[],r=new Set;for(let a of e){let s=a.options.id;s===void 0||s===ne||r.has(s)||(r.add(s),t.push(s))}let o=n.filter(a=>r.has(a)),i=t.filter(a=>!n.includes(a));return[...o,...i]}function fi(e,n){let t=[],r=new Map;for(let o of e){let i=o.options.id;i===void 0||i===ne||r.has(i)||r.set(i,ci(o.options.label,i))}for(let o of gl(e,n.order)){let i=r.get(o);i!==void 0&&t.push({id:o,label:i,enabled:!n.hidden.has(o)})}return t}function dt(e){let n=new Map,t=2;for(let r of e)r.enabled&&(n.set(r.id,t),t+=1);return n}function ml(e){let n=[],t=new Set;for(let r of e){let o=r.options.id;o===void 0||o===ne||t.has(o)||(t.add(o),n.push({id:o,label:ci(r.options.label,o)}))}return n}function hl(e,n,t){let r=new Set;for(let o of ml(e)){if(!n.has(o.id)||o.label==="")continue;t.filter(a=>a.label===o.label).length===1&&r.add(o.label)}return t.map(o=>r.has(o.label))}function yl(e,n,t){let r=fi(e,n),o=dt(r),i=t[0]?.label,a=new Map;for(let s of t)a.set(s.label,(a.get(s.label)??0)+1);for(let s of r){if((a.get(s.label)??0)>1)return t.map(()=>null);if(i!==void 0&&s.label===i)return t.map(()=>null)}return t.map(s=>{let u=r.find(d=>d.label===s.label);return u===void 0?null:o.get(u.id)??null})}function bl(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]===void 0||n[r]===null?"":String(n[r]);i!==o.order&&(o.setOrder(i),t=!0)}return t}function wl(e,n){for(let t of e)if(n!==null&&(t.target===n||n.contains?.(t.target)===!0)||li(t.addedNodes,n)||li(t.removedNodes,n))return!0;return!1}function li(e,n){if(e===void 0)return!1;for(let t=0;t<e.length;t+=1){let r=e[t];if(r!==void 0&&(r.matches?.(Ve)===!0||r.querySelector?.(Ve)!=null||n!==null&&r.contains?.(n)===!0))return!0}return!1}function kl(e){let n=e.querySelector(Ve);if(n===null||typeof n!="object")return;let r=n.querySelectorAll?.(":scope > button[role='tab']");if(r===void 0)return;let o=[];for(let i=0;i<r.length;i+=1){let a=r[i];a!==void 0&&o.push({label:xl(a),hidden:a.hasAttribute(yn),order:a.style?.order??"",mark:s=>{s?a.setAttribute(yn,""):a.removeAttribute(yn)},setOrder:s=>{a.style!==void 0&&(a.style.order=s)}})}return o}function xl(e){return(e.querySelector?.("[class*='tabLabel']")?.textContent??e.textContent??"").trim()}function vl(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]??!1;i!==o.hidden&&(o.mark(i),t=!0)}return t}function pi(e){let{ledger:n,storage:t}=e,r=e.readButtons??kl,o=e.watch??Rl,i=pl(t),a={hidden:new Set(i.hidden),order:[...i.order]},s=new Set,u,d=()=>{for(let c of[...s])c()},l=30;return{rows:()=>fi(n.entriesOfSlot(st),a),setEnabled(c,f){if(c===ne)return!1;let p=a.hidden.has(c);return f===!p?!1:(f?a.hidden.delete(c):a.hidden.add(c),si(t,a),u?.(),d(),!0)},setOrder(c){let f=hn(c);return f.length===a.order.length&&f.every((g,h)=>a.order[h]===g)?!1:(a.order=f,si(t,a),u?.(),d(),!0)},subscribe(c){return s.add(c),()=>{s.delete(c)}},attach(c){let f=c.createElement("style");f.dataset.plugin="dsh-better",f.dataset.pluginCss=Sl,f.textContent=El,c.head.append(f);let p=c.defaultView?.requestAnimationFrame?.bind(c.defaultView),g=c.defaultView?.cancelAnimationFrame?.bind(c.defaultView),h=p===void 0?0:l,m,y=()=>{let L=n.entriesOfSlot(st),N=r(c);if(N===void 0||N.length===0){h>0&&p!==void 0&&(h-=1,m=p(()=>y()));return}h=l,m=void 0,vl(N,hl(L,a.hidden,N)),bl(N,yl(L,a,N))},C=n.subscribe(st,y),S=o(c,y);return u=y,y(),()=>{C(),S(),u=void 0,m!==void 0&&g?.(m),f.remove()}}}}var Sl="dsh-better/strip.css",yn="data-dsh-better-tab-hidden",El=`${Ve} > button[${yn}] { display: none; }`;function Rl(e,n){let t=e.defaultView?.MutationObserver,r=e.documentElement;if(t===void 0||r===void 0)return()=>{};let o=new t(i=>{let a=e.querySelector(Ve);wl(i,a!==null&&typeof a=="object"?a:null)&&n()});return o.observe(r,{childList:!0,subtree:!0}),()=>o.disconnect()}var Ie="data-dsh-better-tabs-row",Cl="data-dsh-better-tabs-fixed",Ll="data-dsh-better-tabs-dragging",Tl=`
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
[data-dsh-better-tabs] [data-dsh-better-tabs-row="${ne}"] {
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
`,gi="dsh-better/tabs.css";function mi(e){let n=`style[data-plugin-css=${JSON.stringify(gi)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=gi,t.textContent=Tl,e.head.append(t),()=>t.remove()}function hi(e){let n;return e.React.createElement("section",{"data-dsh-better-tabs":"",ref:t=>{if(n?.(),n=void 0,t===null)return;let r=()=>{yi(t,e)};r(),n=e.controller.subscribe(r)}})}function yi(e,n){let t=e.ownerDocument,{controller:r,copy:o}=n;e.replaceChildren();let i=t.createElement("h2");i.setAttribute("data-dsh-better-tabs-heading",""),i.textContent=o.heading,e.append(i),e.append(Al(t,o));let a=r.rows(),s=dt(a),u=null,d=!1;for(let l of a)e.append(Pl(t,n,l,s.get(l.id),{dragStart:()=>{u=l.id,d=!1},dragOver:c=>{u!==null&&(c.preventDefault(),u!==l.id&&Il(e,u,l.id,Ol(c,ut(e,l.id)))&&(d=!0))},drop:c=>{c.preventDefault()},dragEnd:()=>{u=null,d&&r.setOrder(Nl(e)),yi(e,n)}}));if(a.length===0){let l=t.createElement("p");l.setAttribute("data-dsh-better-tabs-empty",""),l.textContent=o.empty,e.append(l)}}function Al(e,n){let t=e.createElement("div");t.setAttribute(Ie,ne),t.setAttribute(Cl,""),t.append(bi(e,1,n.chatLabel));let r=e.createElement("span");return r.setAttribute("data-dsh-better-tabs-note",""),r.textContent=n.chatNote,t.append(r),t}function Pl(e,n,t,r,o){let i=e.createElement("label");i.setAttribute(Ie,t.id),i.setAttribute("draggable","true"),i.append(bi(e,r,t.label));let a=e.createElement("input");return a.setAttribute("data-dsh-better-tabs-check",t.id),a.type="checkbox",a.checked=t.enabled,a.setAttribute("aria-label",n.copy.checkboxLabel(t.label,t.enabled)),a.addEventListener("change",()=>{n.controller.setEnabled(t.id,a.checked)}),i.append(a),i.addEventListener("dragstart",s=>{s.dataTransfer?.setData("text/plain",t.id),i.setAttribute(Ll,""),o.dragStart()}),i.addEventListener("dragover",s=>o.dragOver(s)),i.addEventListener("drop",s=>o.drop(s)),i.addEventListener("dragend",()=>o.dragEnd()),i}function bi(e,n,t){let r=e.createElement("span");if(r.setAttribute("data-dsh-better-tabs-lead",""),n!==void 0){let i=e.createElement("span");i.setAttribute("data-dsh-better-tabs-pos",""),i.textContent=String(n),r.append(i)}let o=e.createElement("span");return o.setAttribute("data-dsh-better-tabs-name",""),o.textContent=t,r.append(o),r}function ut(e,n){for(let t of e.querySelectorAll(`[${Ie}]`))if(t.getAttribute(Ie)===n)return t;return null}function Il(e,n,t,r){let o=ut(e,n),i=ut(e,t);if(o===null||i===null)return!1;let a=o.parentElement;if(a===null)return!1;let s=r?i:i.nextSibling;return s===o?!1:(a.insertBefore(o,s),!0)}function Ol(e,n){if(n===null||typeof e.clientY!="number")return!0;let t=n.getBoundingClientRect();return t==null?!0:e.clientY<t.top+t.height/2}function Nl(e){let n=[];for(let t of e.querySelectorAll(`[${Ie}]`)){if(t.getAttribute("draggable")!=="true")continue;let r=t.getAttribute(Ie);r!==null&&r!==ne&&n.push(r)}return n}var ye="conversation.input.overlay",wi="settings.section",Fl="aliases",Wl=56,Bl="layout",Hl=57,Gl="alias-watcher",ki=50,$l="skill-enhancer",zl=ki+1,ct="conversation.input.model",ft="conversation.input.attachments",ql=-50,jl=-60,xi="command-popup",Ul=-100,$="better",Vl="/better/api/skill-profile",Kl=5e3,bn=null;function vi(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){if(o.options.id!==xi)continue;let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}var Si={name:"dsh-better",inject:["slots","sessions","commandUi","conversation","locale","modelDirectories","remote","remote.session"],apply(e){let n=globalThis.document;e.effect(()=>e.locale.register($,Tr),"dsh-better: locale"),e.effect(()=>Pr(n),"dsh-better: effort badge stylesheet"),e.effect(()=>yo(n),"dsh-better: compaction count stylesheet"),e.effect(()=>Ro(n),"dsh-better: continue button stylesheet"),e.effect(()=>n===void 0?()=>{}:qo(n,{translate:mt(e)}),"dsh-better: link address panel"),e.effect(()=>Io(n),"dsh-better: image attachment stylesheet"),e.effect(()=>Ho(e,{translate:mt(e),currentSessionId:()=>$e(e),openPath:d=>id(e,d)}),"dsh-better: image reference"),e.effect(()=>To(n),"dsh-better: settings panel surface"),e.effect(()=>n===void 0?()=>{}:ei(e,n),"dsh-better: session title repository");let t=wt(Oe()),r=mt(e),o={open:!1};e.effect(()=>{let d=Oe(),l=an(d);e.inject?.(["layout"],p=>{Gr(p,l)});let f=(n===void 0?void 0:$r({document:n,storage:d}))?.attach();return()=>{f?.()}},"dsh-better: panel width memory"),e.effect(()=>{if(n===void 0||globalThis.window===void 0)return()=>{};let d,l=!1,c=e.inject?.(["layout"],f=>{let p=f.layout;if(p==null||typeof p.openRightbar!="function"||typeof p.closeRightbar!="function")return;let g=eo({layout:p,window:globalThis.window,document:n,storage:Oe(),desktop:globalThis.dshDesktop?.protocolVersion===1}),h=go({layout:p,document:n,storage:Oe()}),m=()=>{h(),g()};l?m():d=m});return()=>{l=!0,d?.(),d=void 0,typeof c=="function"&&c()}},"dsh-better: right panel presentation"),e.effect(()=>e.slots.inject(Un,()=>e.slots.register({name:Un,id:ko,order:-1,locale:$},bo)),"dsh-better: compaction count"),e.effect(()=>e.slots.inject(Vn,()=>gt(e.slots,{name:Vn,id:vo,order:20,locale:$,inject:d=>({submitContinue:l=>ni(e,l)})},Co)),"dsh-better: continue button"),e.effect(()=>e.slots.inject(ye,()=>{let d={},c=hr({load:bn,native:()=>vi(e.slots.entries(ye),d.component),document:n});return d.component=c,e.slots.register({name:ye,id:xi,priority:Ul,locale:$,inject:f=>{let p=ed(e,f);return{popup:Ql(e,f),catalog:p?.groups,current:p?.current??null,selectModel:g=>e.modelDirectories?.directoryFor?.(f)?.select?.(g)}}},c)}),"dsh-better: /model provider search"),e.effect(()=>e.slots.inject(ct,()=>{let d={},c=ri({load:bn,native:()=>ht(e.slots.entries(ct),d.component),openPicker:f=>Xl(e,f),translate:()=>Zl(e),document:n});return d.component=c,e.slots.register({name:ct,priority:ql,locale:$,inject:f=>{let p=e.modelDirectories?.directoryFor?.(f),g=e.locale.resolveText;return{sessionId:f,available:!0,directory:p?.store,load:()=>{p?.load?.()},select:h=>p?.select?.(h),resolveText:h=>mn(g?.bind(e.locale),h),renderSlot:(h,m,y)=>y?.fallback??null}}},c)}),"dsh-better: composer model trigger");let i;e.inject?.(["remote.workspaceFiles"],d=>{i=d["remote.workspaceFiles"],d.effect(()=>()=>{i=void 0},"dsh-better: workspace file reader")}),e.effect(()=>e.slots.inject(ft,()=>{let d={},c=Sr({native:()=>ht(e.slots.entries(ft),d.component),pathOf:nd,reader:()=>i,translate:()=>e.locale.bind?.($)});return d.component=c,e.slots.register({name:ft,priority:jl,locale:$,inject:f=>({sessionId:f,readFileDrag:Yl(e),phase:()=>Jl(e,f)?.getSnapshot().phase})},c)}),"dsh-better: composer attachment selection");let a;e.inject?.(["inputTriggers"],d=>{a=d.inputTriggers,d.effect(()=>()=>{a=void 0},"dsh-better: alias trigger service"),d.effect(()=>d.inputTriggers.registerSource(At({config:()=>t.getSnapshot(),translate:r,bareMenuOpen:()=>o.open,routeCommand:(l,c)=>ad(e,c)})),"dsh-better: alias slash source")}),e.effect(()=>e.slots.inject(ye,()=>{let d=Dt({store:t,bareMenuOpen:o,inputStoreFor:l=>{let c=e.sessions.scope?.(l);if(!(c===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(c)?.state}catch{return}},controllerFor:l=>{let c=e.sessions.scope?.(l);if(c===void 0)return;let f=Ne(e,"inputTriggers")??a;if(f!==void 0)try{return f.sessionOf(c)}catch{return}}});return gt(e.slots,{name:ye,id:Gl,order:ki,inject:l=>({sessionId:l})},d)}),"dsh-better: alias selector watcher"),e.effect(()=>tr(n),"dsh-better: skill enhancer stylesheet");let s=td(e);e.effect(()=>e.slots.inject(ye,()=>{let d=er({scopeFor:l=>e.sessions.scope?.(l),inputStoreFor:l=>{let c=e.sessions.scope?.(l);if(!(c===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(c)?.state}catch{return}},actionsFor:l=>{let c=e.sessions.scope?.(l);if(!(c===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(c)}catch{return}},skillNamesFor:s.names,loadProfile:async(l,c)=>rd(e,l,c,await s.pathOf(l,c)),loadUsage:(l,c)=>Ei(e,l,c),translate:r,document:n});return gt(e.slots,{name:ye,id:$l,order:zl,inject:l=>({sessionId:l})},d)}),"dsh-better: skill enhancer"),e.effect(()=>e.slots.inject(wi,()=>{let d=n===void 0?void 0:It(n),l=Tt({store:t,translate:r}),c=pt(e.slots,{name:wi,id:Fl,order:Wl,label:()=>e.locale.bind?.($)?.("alias.nav")??"Skill aliases",locale:$},l);return()=>{c(),d?.()}}),"dsh-better: alias settings page");let u=pi({ledger:od(e.slots),storage:Oe()});e.effect(()=>e.slots.inject(lt,()=>{let d=globalThis.document,l=d===void 0?void 0:mi(d),c=pt(e.slots,{name:lt,id:di,order:55,label:()=>e.locale.bind?.($)?.("tabs.nav")??"Tabs"},()=>{let f=sd(bn);return f===null?null:hi({React:f,controller:u,copy:ld(e)})});return()=>{c(),l?.()}}),"dsh-better: tab management"),e.effect(()=>u.attach(n),"dsh-better: tab visibility"),e.effect(()=>e.slots.inject("settings.section",()=>{let d=Oe(),l=n===void 0?void 0:Yr(n),c=pt(e.slots,{name:"settings.section",id:Bl,order:Hl,label:()=>e.locale.bind?.($)?.("layout.nav")??"Layout",locale:$},()=>Kr({float:()=>ge(d),saveFloat:f=>lo(d,f),dismiss:()=>dn(d),saveDismiss:f=>oo(d,f),grow:()=>sn(d),saveGrow:f=>qr(d,f),translate:r}));return()=>{c(),l?.()}}),"dsh-better: layout settings page"),e.inject?.(["shortcuts"],d=>{d.effect(()=>Lr(d.shortcuts,{currentSessionId:()=>$e(e),composerMounted:()=>Rr(n),focusComposer:l=>Cr(e,l)},()=>e.locale.bind?.($)?.(Ge)??"Focus message input",l=>console.warn(`dsh-better: focus command not registered (${l})`)),"dsh-better: focus composer shortcut")})}};function Yl(e){return n=>Ne(e,"fileDrag")?.read?.(n)}function Jl(e,n){if(n===void 0)return;let t=e.sessions.scope?.(n);if(!(t===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(t)?.state}catch{return}}function ht(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}function Xl(e,n){if(n===void 0)return!1;let t=oi(e.commandUi);if(t===void 0)return!1;let r=e.sessions.scope?.(n);if(r===void 0)return!1;let o=e.commandUi.popupFor?.(r);return o===void 0||typeof o.open!="function"?!1:(o.open("model",t,ii(n),ai()),!0)}function Zl(e){return e.locale?.bind?.($)}function Ql(e,n){let t=e.sessions.scope?.(n);if(t!==void 0)return e.commandUi.popupFor?.(t)}function ed(e,n){return e.modelDirectories?.directoryFor?.(n)?.store.getSnapshot()}function nd(e){let n=globalThis.__DSH_HOST_PATHS__;if(n?.pathFor===void 0)return"";try{let t=n.pathFor(e);return typeof t=="string"?t:""}catch{return""}}function pt(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function gt(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function td(e){let n=new Map,t=new Map,r=async o=>{let i=n.get(o);if(i!==void 0)return i;let a=t.get(o);if(a!==void 0&&Date.now()-a<Kl)return;let s=Ne(e,"remote.skills");if(s!==void 0)try{let u=await s.list({sessionId:o});if(!u.ok){t.set(o,Date.now());return}let d=new Map(u.value.skills.map(l=>[l.name,l]));return n.set(o,d),t.delete(o),d}catch{t.set(o,Date.now());return}};return{names:async o=>new Set((await r(o))?.keys()??[]),pathOf:async(o,i)=>(await r(o))?.get(i)?.path}}async function rd(e,n,t,r){let o=`?sessionId=${encodeURIComponent(n)}&name=${encodeURIComponent(t)}`+(r===void 0?"":`&path=${encodeURIComponent(r)}`);try{let i=await fetch(`${Vl}${o}`,{headers:{accept:"application/json"}});return i.ok?await i.json():void 0}catch{return}}function Ei(e,n,t){let r=e.sessions.list??Ne(e,"sessions.list");try{let o=r?.getSnapshot?.(),i=c=>{let p=o?.projectionsBySession?.[c]?.values?.skillUsage;if(typeof p!="object"||p===null)return;let g=p.counts;return typeof g=="object"&&g!==null?g:void 0},a=i(n)?.[t],s=typeof a=="number"&&Number.isFinite(a)?a:0,u=o?.byId?.[n]?.cwd;if(typeof u!="string"||u==="")return{session:s};let d=Object.keys(o?.byId??{}).map(c=>{let f=i(c),p=o?.byId?.[c]?.cwd;return{...typeof p=="string"?{cwd:p}:{},...f===void 0?{}:{usage:f}}}),l=rr(d,u,t);return l===void 0?{session:s}:{session:s,workspace:l}}catch{return{session:0}}}function od(e){return{entriesOfSlot:n=>(e.entriesOfSlot??e.entries).call(e,n),subscribe:(n,t)=>e.subscribe?.(n,t)??(()=>{})}}function id(e,n){let t=Ne(e,"sidebarRight");if(t===void 0||typeof t.openResource!="function")return!1;try{return t.openResource(Qn(n)),!0}catch{return!1}}function Oe(){try{return globalThis.localStorage}catch{return}}function Ne(e,n){try{return typeof e.get=="function"?e.get(n):e[n]}catch{return}}function ad(e,n){let t=n.session?.sessionId;if(t===void 0)return;let r=e.sessions.scope?.(t);if(r===void 0)return;let o=Ne(e,"inputTriggers");if(o!==void 0)try{let i=o.sessionOf(r),a=e.conversation?.input?.for?.(r)?.state,s=0,u=()=>{let d=a?.getSnapshot();if(!(d===void 0||d.draft.trim()===""||!d.draft.startsWith("/"))){try{let l=d.draft.trimStart().split(/\s/u)[0]??"";if(!l.startsWith("/")||(i.track?.(l,l.length,{tier:"plain"},d.draftRev),i.onSpace?.()===!0))return;i.dismiss?.()}catch{}s+=1,s<4&&setTimeout(u,25)}};setTimeout(u,0)}catch{}}function mt(e){return(n,t)=>{try{return e.locale.bind?.($)?.(n,t)??n}catch{return n}}}function sd(e){if(e===null)return null;try{let n=e("react");if(typeof n!="object"||n===null)return null;let t=n;return typeof t.createElement=="function"?t:null}catch{return null}}function ld(e){let n=e.locale.bind?.($),t=(r,o)=>n?.(r)??o;return{heading:t("tabs.heading","Tabs"),chatLabel:t("tabs.chat","Chat"),chatNote:t("tabs.chatNote","Pinned to the front of the tab bar"),empty:t("tabs.empty","No plugin has registered a conversation tab yet."),checkboxLabel:(r,o)=>t(o?"tabs.hide":"tabs.show","{label}").replace("{label}",r)}}function dd(e){bn=e}var ud=Si;

    // Hand the loader's `require` to the module's `boot` export before the
    // plugin mounts. Read from `module.exports` rather than the default export:
    // esbuild emits named exports there and the plugin object separately, so the
    // default export alone never carries `boot`.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
