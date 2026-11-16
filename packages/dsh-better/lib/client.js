window.__ModuleLoader__.load({
  id: "dsh-better",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var vn=Object.defineProperty;var Ni=Object.getOwnPropertyDescriptor;var _i=Object.getOwnPropertyNames;var Di=Object.prototype.hasOwnProperty;var Mi=(e,n)=>{for(var t in n)vn(e,t,{get:n[t],enumerable:!0})},Fi=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of _i(n))!Di.call(e,o)&&o!==t&&vn(e,o,{get:()=>n[o],enumerable:!(r=Ni(n,o))||r.enumerable});return e};var Wi=e=>Fi(vn({},"__esModule",{value:!0}),e);var Sd={};Mi(Sd,{boot:()=>xd,clientPlugin:()=>Pi,default:()=>vd,findShadowed:()=>Ii,findShadowedSingle:()=>xt,readSkillUsage:()=>Oi});module.exports=Wi(Sd);var Ke=require("react");var Rt="dsh-better.skill-aliases";var we=Object.freeze({prefix:!0,rows:Object.freeze([])});function Hi(e,n){if(e!==void 0)try{e.setItem(Rt,JSON.stringify({v:1,prefix:n.prefix,rows:n.rows}))}catch{}}function Ve(e,n){return typeof e=="string"?e:n}function Bi(e,n){if(typeof e!="object"||e===null||Array.isArray(e))return;let t=e;if(!(typeof t.keyword!="string"&&typeof t.target!="string"&&typeof t.params!="string"))return{id:Ve(t.id,`alias-${n}`)||`alias-${n}`,keyword:Ve(t.keyword,""),target:Ve(t.target,""),params:Ve(t.params,"")}}function $i(e){if(typeof e!="object"||e===null||Array.isArray(e))return we;let n=e,t=typeof n.prefix=="boolean"?n.prefix:we.prefix,r=Array.isArray(n.rows)?n.rows:[],o=[],i=new Set;for(let[a,s]of r.slice(0,200).entries()){let l=Bi(s,a);if(l===void 0)continue;let c=l.id,u=0;for(;i.has(c);)u+=1,c=`alias-${a}-${u}`;i.add(c),o.push({...l,id:c})}return{prefix:t,rows:o}}function Gi(e){if(e===void 0)return we;let n;try{n=e.getItem(Rt)}catch{return we}if(n===null||n==="")return we;try{return $i(JSON.parse(n))}catch{return we}}function Ui(){let e=globalThis.crypto;return e?.randomUUID!==void 0?e.randomUUID():`alias-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function Lt(e,n=Ui){let t=Gi(e),r=new Set,o=i=>{t=i;for(let a of[...r])try{a()}catch(s){console.error("[dsh-better] alias store listener failed:",s)}Hi(e,i)};return{getSnapshot:()=>t,subscribe(i){return r.add(i),()=>{r.delete(i)}},setPrefix(i){t.prefix!==i&&o({...t,prefix:i})},addRow(){let i=n();return o({...t,rows:[...t.rows,{id:i,keyword:"",target:"",params:""}]}),i},updateRow(i,a){let s=!1,l=t.rows.map(c=>{if(c.id!==i)return c;let u={...c,...a,id:c.id};return s=u.keyword!==c.keyword||u.target!==c.target||u.params!==c.params,u});s&&o({...t,rows:l})},removeRow(i){let a=t.rows.filter(s=>s.id!==i);a.length!==t.rows.length&&o({...t,rows:a})}}}function Tt(e){return e.keyword.trim()!==""&&e.target.trim()!==""}function At(e){return e.keyword.trim().replace(/^\/+/,"").toLowerCase()}function It(e,n){let t=n.trim().replace(/^\/+/,"").toLowerCase();return t===""?[]:e.rows.filter(r=>Tt(r)&&At(r)===t)}function Pt(e,n,t=!1){let r=n.trim().replace(/^\/+/,"").toLowerCase(),o=e.rows.filter(Tt);if(r==="")return t?o:[];let i=[],a=[],s=[];for(let l of o){let c=At(l);c===r?i.push(l):c.startsWith(r)?a.push(l):c.includes(r)&&s.push(l)}return[...i,...a,...s]}function Ot(e){let n=e.target.trim().replace(/^\/+/,"");if(n==="")return"";let t=e.params.trim();return t===""?`/${n} `:`/${n} ${t} `}function Nt(e,n){let t=/^\/([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=It(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function _t(e,n){let t=/^([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=It(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function Dt(e){if(e.keyword.trim()==="")return"keyword";if(e.target.trim()==="")return"target";if(/\s/.test(e.keyword.trim()))return"keyword"}var P=require("react/jsx-runtime");function zi(e){let{row:n,store:t,t:r}=e,o=Dt(n);return(0,P.jsxs)("tr",{"data-testid":"alias-row","data-row-id":n.id,"data-incomplete":o===void 0?void 0:"",children:[(0,P.jsx)("td",{children:(0,P.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-keyword",value:n.keyword,placeholder:"wf",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.keyword"),ref:i=>{i!==null&&e.focus&&(i.focus(),e.clearFocus())},onChange:i=>t.updateRow(n.id,{keyword:i.target.value})})}),(0,P.jsx)("td",{children:(0,P.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-target",value:n.target,placeholder:"flow-workflow",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.target"),onChange:i=>t.updateRow(n.id,{target:i.target.value})})}),(0,P.jsx)("td",{children:(0,P.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-params",value:n.params,placeholder:r("alias.table.paramsPlaceholder"),spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.params"),onChange:i=>t.updateRow(n.id,{params:i.target.value})})}),(0,P.jsx)("td",{className:"dsh-better-alias-actions",children:(0,P.jsx)("button",{type:"button",className:"dsh-better-alias-delete","data-testid":"alias-remove","aria-label":r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),title:r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),onClick:()=>t.removeRow(n.id),children:"\xD7"})})]})}function Mt(e){function n(){let t=(0,Ke.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),{translate:r}=e,o=(0,Ke.useRef)(null),i=()=>{o.current=e.store.addRow()};return(0,P.jsxs)("section",{className:"dsh-better-alias-page","data-testid":"alias-page",children:[(0,P.jsx)("h2",{className:"dsh-better-alias-heading",children:r("alias.heading")}),(0,P.jsxs)("label",{className:"dsh-better-alias-prefix",children:[(0,P.jsxs)("span",{children:[(0,P.jsx)("span",{className:"dsh-better-alias-prefix-title",children:r("alias.prefix.title")}),(0,P.jsx)("span",{className:"dsh-better-alias-prefix-hint",children:r(t.prefix?"alias.prefix.on":"alias.prefix.off")})]}),(0,P.jsx)("input",{type:"checkbox","data-testid":"alias-prefix",checked:t.prefix,"aria-label":r("alias.prefix.title"),onChange:a=>e.store.setPrefix(a.target.checked)})]}),(0,P.jsxs)("div",{className:"dsh-better-alias-table-wrap",children:[(0,P.jsxs)("table",{className:"dsh-better-alias-table",children:[(0,P.jsx)("thead",{children:(0,P.jsxs)("tr",{children:[(0,P.jsx)("th",{scope:"col",children:r("alias.table.keyword")}),(0,P.jsx)("th",{scope:"col",children:r("alias.table.target")}),(0,P.jsx)("th",{scope:"col",children:r("alias.table.params")}),(0,P.jsx)("th",{scope:"col","aria-label":r("alias.table.actions")})]})}),(0,P.jsx)("tbody",{children:t.rows.map(a=>(0,P.jsx)(zi,{row:a,store:e.store,t:r,focus:o.current===a.id,clearFocus:()=>{o.current=null}},a.id))})]}),t.rows.length===0?(0,P.jsx)("p",{className:"dsh-better-alias-empty","data-testid":"alias-empty",children:r("alias.empty")}):null]}),(0,P.jsx)("button",{type:"button",className:"dsh-better-alias-add","data-testid":"alias-add",onClick:i,children:r("alias.add")}),(0,P.jsx)("p",{className:"dsh-better-alias-footnote",children:r("alias.footnote")})]})}return n}var Sn="alias",qi="/",ji=-1;function Vi(e,n){let t=e.target.trim().replace(/^\/+/,""),r=e.keyword.trim(),o=e.params.trim();return{name:t,label:r,...o===""?{}:{description:n("alias.menu.params",{value:o})},section:n("alias.menu.section"),value:e.id}}function Ft(e){return{trigger:qi,name:Sn,order:ji,async candidates(n,t){if(t.position!=="leading")return[];let r=e.config();return!r.prefix&&e.bareMenuOpen?.()!==!0?[]:Pt(r,t.query,!0).map(o=>Vi(o,e.translate))},onPick(n){let t=e.config().rows.find(i=>i.id===n.candidate.value);if(t===void 0)return;let r=t.target.trim().replace(/^\/+/,"");r!==""&&e.routeCommand?.(r,n);let o=Ot(t);return o===""?void 0:{text:o}}}}var Wt="dsh-better/aliases.css",Ki=`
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
`;function Ht(e){let n=`style[data-plugin-css=${JSON.stringify(Wt)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Wt,t.textContent=Ki,e.head.append(t),()=>t.remove()}var fe=require("react");var Bt={draft:"",draftRev:-1,phase:"plain"};function Gt(e){return function(t){let r=(0,fe.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),o=t.sessionId===void 0?void 0:e.inputStoreFor(t.sessionId),i=t.sessionId===void 0?void 0:e.controllerFor(t.sessionId),a=(0,fe.useSyncExternalStore)(l=>o===void 0?()=>{}:o.subscribe(l),()=>o===void 0?Bt:o.getSnapshot(),()=>o===void 0?Bt:o.getSnapshot()),s=(0,fe.useRef)(null);return(0,fe.useEffect)(()=>{let l=t.sessionId;if(l===void 0||a.phase!=="plain"||i===void 0)return;let c=i.menu.getSnapshot().open;if(c&&s.current===null)return;let u=En(r,a.draft);if(c){let d=s.current;if(d!==null&&(d.draftRev!==a.draftRev||d.spanEnd!==(u?.end??-1))){let f=setTimeout(()=>{let g=o?.getSnapshot()??a,m=e.controllerFor(l);if(m===void 0||g.phase!=="plain")return;s.current=null,m.dismiss();let h=En(e.store.getSnapshot(),g.draft);h!==void 0&&(e.bareMenuOpen.open=!0,$t(m,h,g.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:g.draftRev,spanEnd:h.end})},80);return()=>clearTimeout(f)}return}if(s.current=null,u===void 0)return;let p=setTimeout(()=>{let d=o?.getSnapshot()??a,f=e.controllerFor(l);if(f===void 0||d.phase!=="plain"||f.menu.getSnapshot().open)return;let g=En(e.store.getSnapshot(),d.draft);g!==void 0&&(e.bareMenuOpen.open=!0,$t(f,g,d.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:d.draftRev,spanEnd:g.end})},80);return()=>clearTimeout(p)},[r,a.draft,a.draftRev,a.phase,i,o,t.sessionId]),null}}function En(e,n){return e.prefix?Nt(e,n):_t(e,n)}function $t(e,n,t){e.toggleSource(Sn,{trigger:"/",query:n.query,quoted:!1,position:"leading",span:{start:n.start,end:n.end,draftRev:t}})}function se(e){return e!==void 0&&e!=="plain"}var L=require("react");var Yi="[a-z0-9]+(?:-[a-z0-9]+)*",Ji=new RegExp(`^/(${Yi})(?=\\s|$)`,"u");function ke(e,n){let t=Ji.exec(e);if(t===null)return;let r=t[1]??"";if(n(r))return{name:r,start:0,end:1+r.length}}function Ut(e,n,t){return e===void 0||!Number.isInteger(t)||t<e.end||t>n.length||t!==n.length?!1:/^[ \t]*$/u.test(n.slice(e.end,t))}var Cn=/\s/u;function Xi(e){let n=[],t=0;for(;t<e.length;){for(;t<e.length&&Cn.test(e.charAt(t));)t+=1;let r=t;for(;t<e.length&&!Cn.test(e.charAt(t));)t+=1;t>r&&n.push({text:e.slice(r,t),start:r})}return n}function zt(e,n,t){if(e==="")return;let r=ke(e,n);if(r===void 0||t.length===0)return;let i=Xi(e).slice(1);if(i.length===0)return;let a=Cn.test(e.charAt(e.length-1)),s=a?i[i.length-1]:i[i.length-2],l=a?void 0:i[i.length-1];if(s===void 0)return;let c=t.find(p=>p.slot===s.text);if(c===void 0)return;if(l===void 0)return{name:r.name,slot:c.slot,query:"",start:e.length};let u=l.text;if(!u.startsWith("--"))return{name:r.name,slot:c.slot,query:u,start:l.start}}function Zi(e,n){let t=e.slug.toLowerCase();if(t.startsWith(n))return 0;if(t.includes(n))return 1;if(e.summary.toLowerCase().includes(n))return 2}function De(e,n){let t=n.trim().toLowerCase();if(t==="")return e;let r=[];for(let o of e){let i=Zi(o,t);i!==void 0&&r.push({entry:o,tier:i})}return r.sort((o,i)=>o.tier-i.tier),r.map(o=>o.entry)}function qt(e,n){let t=n.trim().toLowerCase();if(t==="")return[];let r=e.toLowerCase(),o=[],i=0;for(;i<=r.length-t.length;){let a=r.indexOf(t,i);if(a===-1)break;o.push({start:a,end:a+t.length}),i=a+t.length}return o}function jt(e,n,t,r){return e!=="Enter"&&e!=="Tab"&&e!=="ArrowUp"&&e!=="ArrowDown"||r||De(n,t).length===0?"pass":e==="Enter"||e==="Tab"?"insert":"move"}function Rn(e){return`${e.trimEnd()} `}var Qi=/\s/u;function Kt(e,n){let t=ke(e,n);if(t===void 0)return;let r=e.length-1;for(;r>=0&&!Qi.test(e.charAt(r));)r-=1;let o=r+1,i=e.slice(o);if(!(i.length<2||!i.startsWith("--")))return{name:t.name,query:i,start:o}}function Yt(e,n){let t=n.slice(2).toLowerCase();return e.filter(r=>r.flag.startsWith("--")?r.flag.slice(2).toLowerCase().startsWith(t):!1)}function Vt(e,n){let t=0;for(let r of n){let o=r.offset+r.length;if(e>=r.offset&&e<o)return;o<=e&&(t+=r.length-1)}return e-t}function Ye(e,n,t,r){let o=Vt(t.start,n);if(o===void 0)return;let i=Vt(e.length,n);if(i!==void 0)return{start:o,end:i,draftRev:r}}function Jt(e){return`${e} `}function ea(e){let n=e.occurrences;if(!Array.isArray(n))return[];let t=[];for(let r of n){if(typeof r!="object"||r===null)continue;let o=r;typeof o.offset!="number"||typeof o.length!="number"||t.push({offset:o.offset,length:o.length})}return t}var na=/^\/([a-z0-9]+(?:-[a-z0-9]+)*)[ \t]*$/u,ta=400,Xt=200,Zt=6,ra=240,Qt={draft:"",draftRev:-1,phase:"plain"};function oa(e,n){return`${e!==""&&!/\s$/u.test(e)?" ":""}${n} `}function or(e){return e===void 0?void 0:na.exec(e)?.[1]}function ia(e){return e===void 0?[]:e.split(`
`).map(n=>n.trim()).filter(n=>n!=="")}var An=240,In=640;function ir(e){return!Number.isFinite(e)||e<=0?In:Math.max(An,Math.min(In,e-24))}function aa(e,n){let t=ir(n),r=Number.isFinite(e)&&e>0?e:0,o=r===0?An:r<=80?320:r<200?480:In;return Math.min(Math.max(o,An),t)}function ar(e,n,t,r){if(!Number.isFinite(t)||t<=0)return e;let o=t-n-r;return Math.max(r,Math.min(e,Math.max(r,o)))}function sa(e,n,t){if(t<=0||typeof e.createRange!="function")return;let r=e.createRange(),o=t,i=!1,a=l=>{for(let c of Array.from(l.childNodes)){if(c.nodeType===3){let u=c.textContent??"",p=Math.min(o,u.length);if(p<=0)continue;if(i||(r.setStart(c,0),i=!0),r.setEnd(c,p),o-=p,o<=0)return!0;continue}if(a(c))return!0}return!1};if(!a(n)||o>0)return;let s=r.getBoundingClientRect();if(!(s.width===0&&s.height===0))return{left:s.left,right:s.right,top:s.top,bottom:s.bottom}}function er(e,n){let t=e.querySelectorAll("[data-composer-text-ref]");for(let r of t){if(or(r.textContent??"")!==n)continue;let o=sa(e,r,n.length+1);if(o!==void 0)return o;let i=r.getBoundingClientRect();return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}}function Xe(e){return e.defaultView?.innerWidth??0}function sr(e,n,t,r){let o=e.top-r,i=Number.isFinite(t)&&t>0?t:0;return i===0||i<=o?{left:e.left,top:0,anchor:"above"}:{left:e.left,top:e.bottom+r,anchor:"below"}}function Je(e){return e.defaultView?.innerHeight??0}function nr(e){let n=typeof e.getSelection=="function"?e.getSelection():null,t=n?.anchorNode;if(t!=null){let s=(t.nodeType===1?t:t.parentElement)?.closest("[data-composer-text-ref]");if(s!=null){let l=n?.getRangeAt===void 0||n.rangeCount===0?void 0:n.getRangeAt(0).getBoundingClientRect();if(l!==void 0&&l.height>0)return{left:l.left,right:l.left,top:l.top,bottom:l.bottom}}}let r=e.querySelectorAll("[data-composer-text-ref]"),o=r[r.length-1];if(o===void 0)return;let i=o.getBoundingClientRect();if(!(i.width===0&&i.height===0))return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}function la(e,n,t){if(n<=0)return;if(e===void 0)return 0;let r=Math.min(e,n-1);return t==="up"?Math.max(0,r-1):Math.min(n-1,r+1)}function Ln(e,n){if(!(n<=0))return e===void 0||e<0?0:Math.min(e,n-1)}function tr(e,n,t,r){let o=qt(t,r);if(o.length===0){n.append(e.createTextNode(t));return}let i=0;for(let a of o){a.start>i&&n.append(e.createTextNode(t.slice(i,a.start)));let s=e.createElement("mark");s.className="dsh-better-skill-catalog-mark",s.textContent=t.slice(a.start,a.end),n.append(s),i=a.end}i<t.length&&n.append(e.createTextNode(t.slice(i)))}function da(e,n){let t=e.createElement("div");t.className="dsh-better-skill-catalog";let r=e.createElement("div");return r.className="dsh-better-skill-catalog-title",r.textContent=`/${n.name} ${n.slot}`,t.append(r),n.getActions()?.insertText!==void 0&&n.entries.forEach((o,i)=>{t.append(ua(e,n,o,i===n.selected))}),t.style.width=`${Pn(e)}px`,t}function ua(e,n,t,r){let o=e.createElement("button");o.type="button",o.className=r?"dsh-better-skill-catalog-row dsh-better-skill-catalog-selected":"dsh-better-skill-catalog-row",o.addEventListener("pointerdown",s=>s.preventDefault());let i=e.createElement("span");i.className="dsh-better-skill-catalog-slug",tr(e,i,t.slug,n.match.query),o.append(i);let a=e.createElement("span");return a.className="dsh-better-skill-catalog-summary",tr(e,a,t.summary,n.match.query),o.append(a),o.addEventListener("click",()=>{let s=n.getActions(),l=s?.captureInsertion?.();if(s?.insertText===void 0||l===void 0)return;let c=Ye(n.getDraft(),n.getOccurrences(),n.match,l.draftRev);c!==void 0&&s.insertText(Rn(t.slug),c)}),o}function ca(e,n){let t=e.createElement("div");t.className="dsh-better-skill-params";let r=e.createElement("div");if(r.className="dsh-better-skill-params-title",r.textContent=`/${n.name}`,t.append(r),n.getActions()?.insertText!==void 0)for(let o of n.params)t.append(fa(e,n,o.flag,o.detail));return t.style.width=`${Pn(e)}px`,t}function Pn(e){return Math.min(320,ir(Xe(e)))}function rr(e,n,t){if(t===void 0)return;let r=4,o=Xe(e),i=Pn(e);n.style.width=`${i}px`;let a=sr(t,Je(e),n.offsetHeight,r);n.style.left=`${ar(a.left,i,o,12)}px`,a.anchor==="above"?(n.style.bottom=`${Je(e)-t.top+r}px`,n.style.top=""):(n.style.top=`${a.top}px`,n.style.bottom="")}function fa(e,n,t,r){let o=e.createElement("button");o.type="button",o.className="dsh-better-skill-panel-param",o.addEventListener("pointerdown",a=>a.preventDefault());let i=e.createElement("span");if(i.className="dsh-better-skill-panel-param-flag",i.textContent=t,o.append(i),r!==""){let a=e.createElement("span");a.className="dsh-better-skill-panel-param-detail",a.textContent=r,o.append(a)}return o.addEventListener("click",()=>{let a=n.getActions(),s=a?.captureInsertion?.();if(a?.insertText===void 0||s===void 0)return;let l=Ye(n.getDraft(),n.getOccurrences(),n.match,s.draftRev);l!==void 0&&a.insertText(Jt(t),l)}),o}function lr(e){return function(t){let r=e.document??globalThis.document,o=t.sessionId,i=o===void 0?void 0:e.inputStoreFor(o),a=t.useInput,s=a===void 0?void 0:a(w=>w.draft),l=a===void 0?void 0:a(w=>w.phase),c=a===void 0?void 0:a(w=>w.occurrences),u=(0,L.useSyncExternalStore)(w=>i===void 0?()=>{}:i.subscribe(w),()=>i===void 0?Qt:i.getSnapshot(),()=>i===void 0?Qt:i.getSnapshot()),p=s??u.draft,d=l??u.phase,[f,g]=(0,L.useState)(()=>new Set),[m,h]=(0,L.useState)(void 0),[y,S]=(0,L.useState)(void 0),[x,T]=(0,L.useState)(void 0),[N,H]=(0,L.useState)(void 0),[E,C]=(0,L.useState)(void 0),[b,A]=(0,L.useState)(void 0),[_,F]=(0,L.useState)(void 0),[G,q]=(0,L.useState)(void 0),[M,j]=(0,L.useState)(void 0);(0,L.useEffect)(()=>{if(o===void 0)return;let w=!0;return e.skillNamesFor(o).then(v=>{w&&g(v)},()=>{w&&g(new Set)}),()=>{w=!1}},[o]);let ae=ke(p,w=>f.has(w)),K=Ut(ae,p,p.length)&&!se(d)?ae?.name:void 0,k=Kt(p,w=>f.has(w)),R=k!==void 0&&!se(d)&&E!==p,I=zt(p,w=>f.has(w),m?.assists??[]),Q=m?.catalogs?.workflows??[],ne=I!==void 0&&Q.length>0&&!se(d)&&_!==p&&!R,Ne=ae?.name??y;(0,L.useEffect)(()=>{if(o===void 0||Ne===void 0){h(void 0);return}let w=!0;return e.loadProfile(o,Ne).then(v=>{w&&h(v)},()=>{w&&h(void 0)}),()=>{w=!1}},[o,Ne]),(0,L.useEffect)(()=>{if(r===void 0||K===void 0){T(void 0);return}let w=()=>T(er(r,K));w();let v=r.defaultView;return v?.addEventListener("resize",w),()=>v?.removeEventListener("resize",w)},[r,K,p]);let ue=(0,L.useRef)(null),D=(0,L.useRef)(null),ce=()=>{ue.current!==null&&clearTimeout(ue.current),ue.current=null},te=()=>{D.current!==null&&clearTimeout(D.current),D.current=null};(0,L.useEffect)(()=>{if(r===void 0||o===void 0)return;let w=X=>{let V=X.target;if(!(V instanceof r.defaultView.Element))return;let je=V.closest("[data-composer-text-ref]");if(je===null)return;let oe=or(je.textContent??"");oe!==void 0&&(te(),ce(),ue.current=setTimeout(()=>{ue.current=null,S(oe),T(er(r,oe)),H(e.loadUsage(o,oe))},ta))},v=X=>{let V=X.target;V instanceof r.defaultView.Element&&V.closest("[data-composer-text-ref]")!==null&&(ce(),te(),D.current=setTimeout(()=>{D.current=null,S(void 0)},Xt))};return r.addEventListener("pointerover",w,!0),r.addEventListener("pointerout",v,!0),()=>{ce(),te(),r.removeEventListener("pointerover",w,!0),r.removeEventListener("pointerout",v,!0)}},[r,o]),(0,L.useEffect)(()=>{if(r===void 0||y===void 0)return;let w=v=>{v.key==="Escape"&&S(void 0)};return r.addEventListener("keydown",w),()=>r.removeEventListener("keydown",w)},[r,y]);let J=(0,L.useRef)(p);J.current=p;let _e=(0,L.useRef)(void 0);_e.current=t.inputActions??(o===void 0?void 0:e.actionsFor(o));let qe=(0,L.useRef)([]);qe.current=ea({draft:p,draftRev:u.draftRev,phase:d,occurrences:c??u.occurrences});let wn=(0,L.useRef)(void 0),kn=(0,L.useRef)(void 0);return(0,L.useEffect)(()=>{if(r===void 0||K===void 0||x===void 0)return;let w=ia(m?.argumentHint);if(w.length===0)return;let v=pa(r,x,w);return r.body.append(v),()=>v.remove()},[r,K,x,m]),(0,L.useEffect)(()=>{if(r===void 0||y===void 0||R)return;let w=ga(r,e,{name:y,profile:m,usage:N,box:x,sessionId:o,getActions:()=>_e.current,getDraft:()=>J.current,onEnter:te,onLeave:()=>{ce(),te(),D.current=setTimeout(()=>{D.current=null,S(void 0)},Xt)}});return r.body.append(w),()=>w.remove()},[r,y,m,N,x,o,R]),(0,L.useEffect)(()=>{if(r===void 0||!R){A(void 0);return}let w=()=>A(nr(r));w();let v=r.defaultView;return v?.addEventListener("resize",w),()=>v?.removeEventListener("resize",w)},[r,R,p]),(0,L.useEffect)(()=>{if(r===void 0||!R||k===void 0)return;let w=Yt(m?.params??[],k.query);if(w.length===0)return;let v=ca(r,{name:k.name,match:k,params:w,getActions:()=>_e.current,getDraft:()=>J.current,getOccurrences:()=>qe.current});return wn.current=v,r.body.append(v),rr(r,v,b),()=>{wn.current=void 0,v.remove()}},[r,R,k,m,b]),(0,L.useEffect)(()=>{if(r===void 0||!R)return;let w=v=>{v.key==="Escape"&&C(J.current)};return r.addEventListener("keydown",w),()=>r.removeEventListener("keydown",w)},[r,R]),(0,L.useEffect)(()=>{if(r===void 0||!R)return;let w=v=>{let X=wn.current,V=v.target;X!==void 0&&V instanceof Node&&X.contains(V)||C(J.current)};return r.addEventListener("pointerdown",w,!0),()=>r.removeEventListener("pointerdown",w,!0)},[r,R]),(0,L.useEffect)(()=>{if(r===void 0||!ne){q(void 0);return}let w=()=>q(nr(r));w();let v=r.defaultView;return v?.addEventListener("resize",w),()=>v?.removeEventListener("resize",w)},[r,ne,p]),(0,L.useEffect)(()=>{j(void 0)},[I?.query]),(0,L.useEffect)(()=>{if(r===void 0||!ne||I===void 0)return;let w=De(Q,I.query);if(w.length===0)return;let v=da(r,{name:I.name,slot:I.slot,match:I,entries:w,selected:Ln(M,w.length)??0,getActions:()=>_e.current,getDraft:()=>J.current,getOccurrences:()=>qe.current});return kn.current=v,r.body.append(v),rr(r,v,G),()=>{kn.current=void 0,v.remove()}},[r,ne,I,Q,M,G]),(0,L.useEffect)(()=>{if(r===void 0||!ne)return;let w=v=>{if(v.key==="Escape"){F(J.current);return}if(v.key!=="ArrowUp"&&v.key!=="ArrowDown"&&v.key!=="Enter"&&v.key!=="Tab"||v.key==="Tab"&&v.shiftKey)return;let X=jt(v.key,Q,I?.query??"",v.isComposing);if(X==="pass")return;if(v.preventDefault(),v.stopPropagation(),X==="insert"){let oe=De(Q,I?.query??""),vt=Ln(M,oe.length),St=vt===void 0?void 0:oe[vt];if(St===void 0||I===void 0)return;let xn=_e.current,Et=xn?.captureInsertion?.();if(xn?.insertText===void 0||Et===void 0)return;let Ct=Ye(J.current,qe.current,I,Et.draftRev);if(Ct===void 0)return;xn.insertText(Rn(St.slug),Ct);return}let V=De(Q,I?.query??"").length,je=v.key==="ArrowUp"?"up":"down";j(oe=>la(Ln(oe,V),V,je))};return r.addEventListener("keydown",w,!0),()=>r.removeEventListener("keydown",w,!0)},[r,ne,I,Q,M]),(0,L.useEffect)(()=>{if(r===void 0||!ne)return;let w=v=>{let X=kn.current,V=v.target;X!==void 0&&V instanceof Node&&X.contains(V)||F(J.current)};return r.addEventListener("pointerdown",w,!0),()=>r.removeEventListener("pointerdown",w,!0)},[r,ne]),null}}function pa(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-hint",r.textContent=t.join(`
`);let o=n.right+Zt>Xe(e)-ra;return r.style.left=`${o?n.left:n.right+Zt}px`,r.style.top=`${o?n.bottom+2:n.top}px`,r}function ga(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-panel",r.addEventListener("pointerenter",t.onEnter),r.addEventListener("pointerleave",t.onLeave);let o=e.createElement("div");o.className="dsh-better-skill-panel-title",o.textContent=`/${t.name}`,r.append(o);let i=t.profile?.description;if(i!==void 0&&i!==""){let u=e.createElement("div");u.className="dsh-better-skill-panel-desc",u.textContent=i,u.title=i,r.append(u)}let a=t.profile?.metadata??{},s=Object.keys(a);if(s.length>0){let u=e.createElement("div");u.className="dsh-better-skill-panel-section",u.append(Tn(e,n.translate("skill.metadata")));for(let p of s){let d=e.createElement("div");d.textContent=`${p}: ${a[p]??""}`,u.append(d)}r.append(u)}let l=t.profile?.path;if(l!==void 0&&l!==""){r.append(Tn(e,n.translate("skill.path")));let u=e.createElement("div");u.className="dsh-better-skill-panel-path",u.textContent=l,r.append(u)}if(t.usage!==void 0){let u=e.createElement("div");u.className="dsh-better-skill-panel-counts",u.textContent=`${n.translate("skill.usage.session")} ${t.usage.session}`,t.usage.workspace!==void 0&&(u.textContent+=` \xB7 ${n.translate("skill.usage.workspace")} ${t.usage.workspace}`),r.append(u)}let c=t.profile?.params??[];if(c.length>0&&t.getActions()?.insertText!==void 0){r.append(Tn(e,n.translate("skill.params")));for(let u of c)r.append(ma(e,n,t,u.flag,u.detail))}{let p=Xe(e),d=aa(i?.length??0,p);if(r.style.width=`${d}px`,t.box!==void 0){let f=sr(t.box,Je(e),r.offsetHeight,4);r.style.left=`${ar(f.left,d,p,12)}px`,f.anchor==="above"?(r.style.bottom=`${Je(e)-t.box.top+4}px`,r.style.top=""):(r.style.top=`${f.top}px`,r.style.bottom="")}}return r}function Tn(e,n){let t=e.createElement("div");return t.className="dsh-better-skill-panel-label",t.textContent=n,t}function ma(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className="dsh-better-skill-panel-param",i.title=n.translate("skill.hint.insert"),i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=r,i.append(a),o!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=o,i.append(s)}return i.addEventListener("click",()=>{let s=t.getActions();if(s?.insertText===void 0||s.captureInsertion===void 0)return;let l=s.captureInsertion();s.insertText(oa(t.getDraft(),r),l)}),i}var dr="dsh-better/skill-enhancer.css",ha=`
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
`;function ur(e){if(e===void 0)return()=>{};let n=`style[data-plugin-css=${JSON.stringify(dr)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=dr,t.textContent=ha,e.head.append(t),()=>t.remove()}function cr(e,n,t){if(n===void 0||n===""||e.length===0)return;let r=0;for(let o of e){if(o.cwd!==n)continue;let i=o.usage?.[t];typeof i=="number"&&Number.isFinite(i)&&(r+=i)}return r}var O=require("react");var ya="@deepseek-ai/dsh-client-ui-commands/PopupSelectView.module.css";function fr(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${ya}"]`)?.textContent??"",r=i=>new RegExp(`\\.(\\w+_${i})\\{`,"u").exec(t)?.[1],o={badges:"dshBetter_badges",badgeChip:"dshBetter_badgeChip",badgeChipOn:"dshBetter_badgeChipOn",card:r("card"),viewport:r("viewport"),row:r("row"),rowActive:r("rowActive"),label:r("label"),labelText:r("labelText"),badge:r("badge"),detail:r("detail"),check:r("check"),status:r("status"),search:r("search"),error:r("error"),errorText:r("errorText"),retry:r("retry")};for(let[i,a]of Object.entries(o))if(!(i==="badges"||i==="badgeChip"||i==="badgeChipOn")&&a===void 0)return;return o}function On(e,n){for(let t of e)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return r.reasoning}}function pr(e,n){let t=On(e,n)?.efforts;return t===void 0?[]:[...t]}function gr(e,n){if(e.length===0)return;let t=r=>r!==void 0&&e.some(o=>o.id===r);return t(n.remembered)?n.remembered:n.isCurrent&&t(n.currentEffort)?n.currentEffort:t(n.defaultEffort)?n.defaultEffort:e[0]?.id}function ba(e){return e.length>1}function mr(e){return ba(e)?e:[]}var ee=require("react/jsx-runtime");function Ze(e){let n=e.group?.name;if(n===void 0)return;let t=`${n}/`,r=e.id.startsWith(t)?e.id.slice(t.length):e.id;return{provider:n,model:r}}function wa(e,n){let t=Ze(e);return mr(t===void 0?[]:pr(n??[],t))}function hr({option:e,active:n,catalog:t,pointed:r,classes:o,primitives:i,onChoose:a,onPickEffort:s,onHover:l,t:c}){let u=wa(e,t),p=i.IconCheckOutlineRegular;return(0,ee.jsxs)("div",{role:"option","aria-selected":n,"aria-label":e.badge===void 0?void 0:`${e.label} ${e.badge}`,className:n?`${o.row} ${o.rowActive}`:o.row,onClick:a,onMouseEnter:l,children:[(0,ee.jsxs)("span",{className:o.label,children:[(0,ee.jsx)("span",{className:o.labelText,children:e.label}),e.badge!==void 0&&(0,ee.jsx)("sup",{className:o.badge,children:e.badge})]}),e.detail!==void 0&&(0,ee.jsx)("span",{className:o.detail,children:e.detail}),u.length>0&&(0,ee.jsx)("span",{className:o.badges,role:"group","aria-label":c?.("listbox.aria")??"",children:u.map(d=>(0,ee.jsx)("button",{type:"button",className:d.id===r?`${o.badgeChip} ${o.badgeChipOn}`:o.badgeChip,title:d.description??d.name,onClick:f=>{f.stopPropagation(),s(d.id)},children:d.name},d.id))}),e.active===!0&&u.length===0&&(0,ee.jsx)("span",{className:o.check,children:p===void 0?null:(0,ee.jsx)(p,{})})]})}function Qe(e){let n=new Map;for(let t of e){let r=t.group?.name,o=n.get(r);o!==void 0?o.rows.push(t):n.set(r,{group:t.group,rows:[t]})}return[...n.values()]}function en(e){let n=Qe(e);return n.some(t=>t.group!==void 0)?n.flatMap(t=>t.rows):[...e]}function yr(e,n,t){return t===void 0?e.filter(r=>r.label.toLowerCase().includes(n)):Qe(e).flatMap(r=>t(r.rows.map(o=>({name:o.label,option:o})),n).map(o=>o.option))}var Nn=new WeakSet;async function br(e,n){let t=e.binding,r=e.state.getSnapshot();if(t===null||r.submitting||Nn.has(e))return;Nn.add(e);let o=!1;e.state.set?.({...r,submitting:!0,confirming:null,acknowledged:!1,error:null});try{let i=n();if(i===void 0)return;await i,t!==null&&e.binding===t&&e.deps?.consume?.(t.segment)}catch(i){console.error("[dsh-better] /model direct selection failed:",i),o=!0,e.binding===t&&e.state.set?.({...e.state.getSnapshot(),submitting:!1,error:ka(i)})}finally{Nn.delete(e),!o&&e.binding===t&&e.dismiss({focusComposer:!0})}}function ka(e){return e instanceof Error?e.message:String(e)}var xa="@deepseek-ai/dsh-client-ui-primitives";function nn(e){if(e===null)return{};let n;try{n=e(xa)}catch{return{}}if(n===null||typeof n!="object")return{};let t=n,r=h=>typeof h=="function"||typeof h=="object"&&h!==null,o=h=>{let y=t[h];return r(y)?y:void 0},i=h=>{let y=t[h];return typeof y=="function"?y:void 0},a={},s=o("MenuSurface");s!==void 0&&(a.MenuSurface=s);let l=o("MenuGroup");l!==void 0&&(a.MenuGroup=l);let c=o("IconCheckOutlineRegular");c!==void 0&&(a.IconCheckOutlineRegular=c);let u=o("IconDataOutlineRegular");u!==void 0&&(a.IconDataOutlineRegular=u);let p=o("IconChevronDownOutlineRegular");p!==void 0&&(a.IconChevronDownOutlineRegular=p);let d=o("Tag");d!==void 0&&(a.Tag=d);let f=i("useAnchoredMaxHeight");f!==void 0&&(a.useAnchoredMaxHeight=f);let g=i("observeStickyMenuGroups");g!==void 0&&(a.observeStickyMenuGroups=g);let m=i("rankByName");return m!==void 0&&(a.rankByName=m),a}function va(e){if(e===void 0)return[];let n=[e.name,e.label].map(t=>t.trim().toLowerCase()).filter(t=>t!=="");return[...new Set(n)]}function Sa(e,n){return va(e.group).some(t=>t.includes(n))}function Ea(e,n,t,r){return t==="fuzzy-label"?yr(e,n,r):en(e).filter(o=>o.label.toLowerCase().includes(n)||o.detail?.toLowerCase().includes(n)===!0)}function wr(e,n,t,r){let o=n.trim().toLowerCase();if(o==="")return en(e);let i=Ea(e,o,t,r),a=new Set(i),s=en(e).filter(l=>!a.has(l)&&Sa(l,o));return[...i,...s]}var B=require("react/jsx-runtime"),Sr="model",kr=320;function Ca(e){return e.command!==Sr||!e.open||e.status!=="ready"||e.confirming!==null||e.options.length===0?!1:e.submitting||e.error===null}function Ra(e){return e===void 0?!1:/Android|iPhone|iPad|iPod/i.test(e.userAgent)||e.platform==="MacIntel"&&e.maxTouchPoints>1}var La={subscribe:()=>()=>{},getSnapshot:()=>({open:!1,command:null,status:"pending",options:[],search:"",searchLabels:null,searchMode:"substring",active:0,submitting:!1,confirming:null,acknowledged:!1,error:null})};function Er(e){let n=nn(e.load);function t(r){let o=r.popup,i=o?.state??La,a=(0,O.useCallback)(u=>i.subscribe(u),[i]),s=(0,O.useCallback)(()=>i.getSnapshot(),[i]),l=(0,O.useSyncExternalStore)(a,s),c=e.native();return o===void 0||c===void 0?null:!Ca(l)||o.settle===void 0?(0,B.jsx)(c,{...r}):(0,B.jsx)(Ta,{popup:o,state:l,t:r.t,primitives:n,doc:e.document,catalog:r.catalog,current:r.current,selectModel:r.selectModel})}return t}function Ta({popup:e,state:n,t,primitives:r,doc:o,catalog:i,current:a,selectModel:s}){let l=(0,O.useRef)(null),c=(0,O.useRef)(null),u=(0,O.useRef)(null),p=(0,O.useMemo)(()=>fr(o),[o]),d=n.searchMode,f=(0,O.useMemo)(()=>wr(n.options,n.search,d,r.rankByName),[n.options,n.search,d,r.rankByName]),g=(0,O.useMemo)(()=>Qe(f),[f]),[m,h]=(0,O.useState)({}),[y,S]=(0,O.useState)(()=>xr(f));(0,O.useEffect)(()=>{S(xr(f))},[n.search,n.options]);let x=vr(f,y),T=Aa(r,l,n);(0,O.useEffect)(()=>{let k=u.current;if(!(k===null||r.observeStickyMenuGroups===void 0))return r.observeStickyMenuGroups(k)},[r.observeStickyMenuGroups,n.open,n.status,g]),(0,O.useEffect)(()=>{l.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({block:"nearest"})},[x,f]),(0,O.useEffect)(()=>{if(!n.open)return;let k=R=>{let I=l.current;I!==null&&R.target instanceof Node&&I.contains(R.target)||e.dismiss()};return o?.addEventListener("pointerdown",k,!0),()=>{o?.removeEventListener("pointerdown",k,!0)}},[o,e,n.open]),(0,O.useEffect)(()=>{n.open&&(Ra(o?.defaultView?.navigator)||c.current?.focus())},[o,n.open]);let N=(0,O.useCallback)((k,R)=>{if(R===void 0||s===void 0){e.settle?.(e.binding,k);return}let I=Ze(k);if(I===void 0){e.settle?.(e.binding,k);return}br(e,()=>s({...I,reasoningEffort:R}))},[e,s]),H=(0,O.useCallback)(k=>{let R=Ze(k);if(R===void 0)return;let I=On(i??[],R);return gr(I?.efforts??[],{remembered:m[k.id],isCurrent:a?.provider===R.provider&&a?.model===R.model,currentEffort:a?.reasoningEffort,defaultEffort:I?.defaultEffort})},[i,a,m]),E=(0,O.useCallback)(k=>{N(k,H(k))},[H,N]),C=(0,O.useCallback)((k,R)=>{h(I=>({...I,[k.id]:R})),N(k,R)},[N]),b=(0,O.useCallback)(()=>{let k=f[x];k!==void 0&&E(k)},[x,E,f]),A=(0,O.useCallback)(k=>{f.length!==0&&S(R=>(vr(f,R)+k+f.length)%f.length)},[f]),_=k=>{switch(k.key){case"ArrowDown":k.preventDefault(),A(1);return;case"ArrowUp":k.preventDefault(),A(-1);return;case"Enter":k.preventDefault(),b();return;case"Tab":if(!k.shiftKey&&f.length===0)return;k.preventDefault(),k.shiftKey?e.dismiss({focusComposer:!0}):b();return;case"Escape":k.preventDefault(),e.dismiss({focusComposer:!0});return;default:}};if(p===void 0)return null;let F=n.searchLabels?.placeholder??t?.("search.placeholder")??"",G=n.searchLabels===null?t?.("status.empty")??"":n.options.length===0?n.searchLabels.empty:n.searchLabels.noResults,q=(k,R)=>(0,B.jsx)(hr,{option:k,active:R===x,catalog:i,pointed:R===x?H(k):void 0,classes:p,primitives:r,onChoose:()=>{E(k)},onPickEffort:I=>{C(k,I)},onHover:()=>{S(R)},t},k.id),M=0,j=g.map(({group:k,rows:R})=>{let I=R.map(Q=>q(Q,M++));return k===void 0?(0,B.jsx)(O.Fragment,{children:I},"ungrouped"):r.MenuGroup===void 0?(0,B.jsx)(O.Fragment,{children:I},`group:${k.name}`):(0,B.jsx)(r.MenuGroup,{label:k.label,children:I},`group:${k.name}`)}),ae=(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)("input",{ref:c,className:p.search,type:"text",placeholder:F,"aria-label":t?.("search.aria")??"",value:n.search,readOnly:n.submitting,onChange:k=>{e.setSearch(k.currentTarget.value)}}),n.submitting&&(0,B.jsx)("div",{className:p.status,children:t?.("status.applying")??""}),!n.submitting&&f.length===0&&(0,B.jsx)("div",{className:p.status,children:G}),f.length>0&&(0,B.jsx)("div",{ref:u,role:"listbox","aria-label":t?.("listbox.aria")??"",className:p.viewport,children:j})]}),K={className:p.card,style:{maxHeight:T},"aria-label":t?.("overlay.aria")??Sr,onKeyDown:_};return r.MenuSurface===void 0?(0,B.jsx)("div",{ref:l,...K,children:ae}):(0,B.jsx)(r.MenuSurface,{ref:l,...K,children:ae})}function xr(e){let n=e.findIndex(t=>t.active===!0);return n===-1?0:n}function vr(e,n){return e.length===0?0:Math.min(Math.max(n,0),e.length-1)}function Aa(e,n,t){let r=e.useAnchoredMaxHeight;return r===void 0?kr:r(n,kr,t)}var Z=require("react");var Ia=/\s/u;function Me(e){return Ia.test(e)?`@"${e}"`:`@${e}`}var _n="application/x-dsh-composer+json";var Pa=Object.freeze({png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",avif:"image/avif",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff"});function Cr(e){return JSON.stringify({v:1,text:e.text,attachments:e.attachments.map(n=>({path:n.path,name:n.name,type:n.type,kind:n.kind}))})}function Rr(e){if(typeof e!="string"||e==="")return;let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(t.v!==1)return;let r=typeof t.text=="string"?t.text:"",o=Array.isArray(t.attachments)?t.attachments:[],i=[];for(let a of o){if(a===null||typeof a!="object")continue;let s=a,l=s.path;typeof l!="string"||l===""||i.push({path:l,name:typeof s.name=="string"&&s.name!==""?s.name:Mn(l),type:typeof s.type=="string"?s.type:"",kind:s.kind==="image"?"image":"file"})}return{text:r,attachments:i}}function Dn(e,n){if(n.length===0)return e;let t=n.join(`
`);return e===""?t:`${e.replace(/\n+$/u,"")}

${t}`}function Lr(e){if(e==="")return;let n=e.split(`
`),t=[],r=n.length;for(let i=n.length-1;i>=0;i-=1){let a=n[i]??"";if(a.trim()===""){if(t.length>0){r=i;continue}continue}let s=Oa(a);if(s===void 0)break;t.unshift(s),r=i}return t.length===0?void 0:{text:n.slice(0,r).join(`
`).replace(/\n+$/u,""),paths:t}}function Oa(e){let n=e.trim();if(n.startsWith("@")&&(n=n.slice(1)),n.startsWith('"')&&n.endsWith('"')&&n.length>1&&(n=n.slice(1,-1)),n!==""&&Na(n)&&!/[\u0000-\u001f\u007f]/u.test(n)&&!/["\u2018\u2019\u201c\u201d\u300c\u300d\u300e\u300f\u3002\uff01\uff1f\uff1b\uff1a\uff0c\u3001\u2026*?;<>|&$`!#=]/u.test(n)&&!/(?:^|\s)-{1,2}\S/u.test(n)&&!/ line:\d+(?:-\d+)?$/u.test(n))return n}function Na(e){return e.startsWith("/")||/^[A-Za-z]:[/\\]/u.test(e)||e.startsWith("\\\\")}function Tr(e){let n=/\.([A-Za-z0-9]+)$/u.exec(e);if(n!==null)return Pa[n[1]?.toLowerCase()??""]}function Mn(e){return e.split(/[\\/]/u).filter(t=>t!=="").at(-1)??e}function Ar(e,n){let t=new Set(n),r=[],o=[];for(let i of e){if(t.has(i.path)){o.push(i.path);continue}t.add(i.path),r.push(i)}return{accepted:r,duplicates:o}}var xe=require("react/jsx-runtime"),_a="data-dsh-better-attach-item",Da="data-dsh-better-attach-selected",Ma=4500,Fa=new Set(["a","c","x","insert"]),Wa=new Set(["meta","control","shift","alt","altgraph","capslock","os"]);function Pr(e){function n(t){let r=e.native();return r===void 0?null:(0,xe.jsx)(Ha,{native:r,props:t,deps:e})}return n}function Ha({native:e,props:n,deps:t}){let r=(0,Z.useRef)(null),[o,i]=(0,Z.useState)(!1),[a,s]=(0,Z.useState)(null),l=(n.attachments??[]).length>0,c=(0,Z.useRef)(n);c.current=n;let u=(0,Z.useRef)(o);u.current=o;let p=(f,g)=>n.t?.(f,g)??t.translate()?.(f,g)??"",d=(0,Z.useRef)(p);return d.current=p,(0,Z.useEffect)(()=>{let f=r.current;if(f===null)return;let g=f.querySelector('[role="group"]');if(g!==null)for(let m of Array.from(g.children)){if(!(m instanceof HTMLElement))continue;m.toggleAttribute(_a,!0);let h=Ua(m);h!==null&&h.toggleAttribute(Da,o)}},[o,n.attachments]),(0,Z.useEffect)(()=>{if(a===null)return;let f=globalThis.setTimeout(()=>{s(null)},Ma);return()=>{globalThis.clearTimeout(f)}},[a]),(0,Z.useEffect)(()=>{let f=r.current;if(f===null)return;let g=f.closest("[data-composer-card]");if(!(g instanceof HTMLElement))return;let m=g.ownerDocument,h=b=>(b instanceof Element?b:b instanceof Node?b.parentElement:null)?.closest("[contenteditable]")??null,y=()=>{u.current&&i(!1)},S=()=>{let b=g.ownerDocument.getSelection();return b!==null&&!b.isCollapsed&&b.toString()!==""},x=b=>b instanceof Node&&g.contains(b),T=b=>{let A=b.key.toLowerCase();if(Wa.has(A))return;let _=b.metaKey||b.ctrlKey;if(_&&!b.altKey&&A==="a"){x(b.target)&&h(b.target)?.getAttribute("contenteditable")==="true"&&i(!0);return}if(_&&!b.altKey&&A==="c"&&u.current&&x(b.target)&&!S()){b.preventDefault(),$a(c.current,t,s,d.current);return}_&&!b.altKey&&Fa.has(A)||y()},N=()=>{y()},H=b=>{let _=c.current.attachments??[],F=b.clipboardData;if(!u.current||_.length===0||F===null)return;let G=[],q=[];for(let M of _){let j=t.pathOf(M.file);if(j===""){q.push(M.file.name);continue}G.push({path:j,name:M.file.name,type:M.file.type,kind:M.kind})}if(G.length>0){let M=F.getData("text/plain");F.setData(_n,Cr({text:M,attachments:G})),F.setData("text/plain",Dn(M,G.map(j=>j.path)))}q.length>0&&s(d.current("attach.copySkipped",{count:String(q.length)}))},E=b=>{let A=b.clipboardData;if(A===null||h(b.target)===null||Array.from(A.types).includes("Files"))return;let _=()=>c.current,F=Rr(A.getData(_n)),G=F===void 0?Lr(A.getData("text/plain")):void 0;if(F===void 0&&G===void 0)return;let q=Ba(c.current.phase?.(),d.current);if(q!==void 0){b.preventDefault(),b.stopPropagation(),s(q);return}if(b.preventDefault(),b.stopPropagation(),y(),F!==void 0){Ir(F,_,t,s,d.current);return}G!==void 0&&Ir({text:G.text,attachments:G.paths.map(M=>{let j=Tr(M)??"";return{path:M,name:Mn(M),type:j,kind:j===""?"file":"image"}})},_,t,s,d.current)};m.addEventListener("keydown",T,!0),g.addEventListener("paste",E,!0);let C=b=>{let A=b.relatedTarget;A instanceof Node&&g.contains(A)||y()};return g.addEventListener("focusout",C),m.addEventListener("copy",H),m.addEventListener("pointerdown",N,!0),()=>{m.removeEventListener("keydown",T,!0),m.removeEventListener("copy",H),g.removeEventListener("paste",E,!0),g.removeEventListener("focusout",C),m.removeEventListener("pointerdown",N,!0)}},[t]),(0,xe.jsxs)("div",{ref:r,className:l?"dshBetter_railHost":"dshBetter_railHostEmpty",children:[(0,xe.jsx)(e,{...n}),a!==null&&(0,xe.jsx)("div",{className:"dshBetter_attachNotice",role:"status",children:a})]})}function Ba(e,n){return se(e)?n("attach.pasteBusy"):void 0}function $a(e,n,t,r){let o=e.attachments??[],i=[],a=0;for(let s of o){let l=n.pathOf(s.file);l===""?a+=1:i.push(l)}i.length>0&&globalThis.navigator?.clipboard?.writeText(Dn("",i)).catch(()=>{t(r("attach.copyFailed"))}),a>0&&t(r("attach.copySkipped",{count:String(a)}))}function Ir(e,n,t,r,o){let i=n();if(Fn(i,e.text),e.attachments.length===0)return;let a=t.reader(),s=i.sessionId;if(a===void 0||s===void 0){Fn(i,e.attachments.map(u=>u.path).join(`
`));return}let l=(i.attachments??[]).map(u=>t.pathOf(u.file)).filter(u=>u!==""),{accepted:c}=Ar(e.attachments,l);c.length!==0&&(async()=>{let u=[],p=[],d=0;for(let g of c){let m=await Ga(a,s,g);m.kind==="file"?u.push(m.file):m.kind==="mention"?p.push(m.mention):d+=1}let f=n();p.length>0&&Fn(f,p.join(" ")),u.length>0&&f.onAddFiles?.(u),d>0&&r(o("attach.pasteMissing",{count:String(d)})),p.length>0&&r(o("attach.pasteReferenced",{count:String(p.length)}))})()}function Fn(e,n){if(n==="")return;let t=e.inputActions,r=t?.captureInsertion?.();t?.insertText===void 0||r===void 0||t.insertText(n,r)}async function Ga(e,n,t){let r=await e.readBytes?.(n,t.path,{});if(r!==void 0&&r.ok)return{kind:"file",file:new File([r.value.data],t.name,{type:t.type})};let o=await e.stat?.(n,t.path);return o!==void 0&&o.ok?{kind:"mention",mention:Me(t.path)}:{kind:"missing"}}function Ua(e){let n=e.querySelector("img")?.parentElement;if(n!=null)return n;let t=e.firstElementChild;return t instanceof HTMLElement?t:null}var za="better.focusComposer",qa=Object.freeze(["focus input","focus composer","message input"]),Fe="command.focusComposer",ja=Object.freeze(["page","editable","terminal"]),Va=Object.freeze({"desktop:macos":{code:"Space",modifiers:["primary"]},"desktop:windows":{code:"Space",modifiers:["primary","shift"]},"web:macos":{code:"Space",modifiers:["primary","shift"]},"web:windows":{code:"Space",modifiers:["primary","shift"]}}),Ka="[data-composer-input], [role='textbox'][aria-multiline='true']";function Nr(e){return e===void 0||typeof e.querySelector!="function"?!1:e.querySelector(Ka)!=null}function Wn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}var Or=e=>typeof e=="string"&&e!==""?e:void 0;function We(e){let t=Wn(e,"uiSession")?.adapter?.current?.getSnapshot?.();if(t!==void 0)return Or(t.key);let r=Wn(e,"sessions");return Or(r?.list?.getSnapshot?.()?.current)}function _r(e,n){try{let t=e.sessions?.scope?.(n);if(t===void 0)return!1;let o=Wn(t,"conversation")?.input?.for?.(t);return o===void 0||typeof o.focus!="function"?!1:(o.focus(),!0)}catch{return!1}}function Ya(e){return(n={})=>{if(n.modal!=null)return{status:"pass"};if(!e.composerMounted())return{status:"pass"};let t=e.currentSessionId();return t===void 0?{status:"pass"}:{status:"handled",run:()=>{e.focusComposer(t)}}}}function Ja(e,n){return{id:za,label:n,aliases:qa,defaults:Va,regions:ja,modals:[],resolve:Ya(e)}}function Dr(e,n,t,r){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Ja(n,t))}catch(o){return r?.(o instanceof Error?o.message:String(o)),()=>{}}}var Mr=Object.freeze({zh:{"overlay.aria":"\u9009\u62E9\u6A21\u578B","listbox.aria":"\u6A21\u578B\u5339\u914D\u9879","search.aria":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B","search.placeholder":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B\u2026","status.empty":"\u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\u3002","status.applying":"\u6B63\u5728\u5207\u6362\u2026",retry:"\u91CD\u8BD5","trigger.selectAria":"\u9009\u62E9\u6A21\u578B","trigger.aria":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.ariaEffort":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u63A8\u7406\u7B49\u7EA7 {effort}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.fallback":"\u9009\u62E9\u6A21\u578B","trigger.loading":"\u52A0\u8F7D\u6A21\u578B\u2026",[Fe]:"\u805A\u7126\u8F93\u5165\u6846","attach.copySkipped":"{count} \u4E2A\u9644\u4EF6\u6765\u81EA\u526A\u8D34\u677F\u3001\u6CA1\u6709\u672C\u5730\u8DEF\u5F84\uFF0C\u672A\u590D\u5236","attach.pasteMissing":"{count} \u4E2A\u9644\u4EF6\u5BF9\u5E94\u7684\u6587\u4EF6\u5DF2\u4E0D\u5B58\u5728\uFF0C\u672A\u7C98\u8D34","attach.pasteReferenced":"{count} \u4E2A\u9644\u4EF6\u8D85\u51FA\u5355\u6B21\u8BFB\u53D6\u4E0A\u9650\uFF0C\u5DF2\u6539\u4E3A\u8DEF\u5F84\u5F15\u7528","attach.copyFailed":"\u6D4F\u89C8\u5668\u62D2\u7EDD\u4E86\u8FD9\u6B21\u526A\u8D34\u677F\u5199\u5165","attach.pasteBusy":"\u6D88\u606F\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u7C98\u8D34","compaction.reading":"\u538B\u7F29 {count} \u6B21","compaction.readingOne":"\u538B\u7F29 1 \u6B21","compaction.tooltip":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21","compaction.tooltipWithFailures":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21\uFF0C\u53E6\u6709 {failures} \u6B21\u538B\u7F29\u5931\u8D25","tabs.nav":"Tab \u7BA1\u7406","tabs.heading":"Tab \u7BA1\u7406","tabs.chat":"\u5BF9\u8BDD","tabs.chatNote":"\u56FA\u5B9A\u5728\u6807\u7B7E\u680F\u6700\u524D\uFF0C\u4E0D\u53EF\u9690\u85CF\u6216\u62D6\u52A8","tabs.empty":"\u8FD8\u6CA1\u6709\u63D2\u4EF6\u6CE8\u518C\u4F1A\u8BDD\u6807\u7B7E\u3002","tabs.show":"\u5728\u6807\u7B7E\u680F\u663E\u793A{label}","tabs.hide":"\u4ECE\u6807\u7B7E\u680F\u9690\u85CF{label}","alias.nav":"\u6280\u80FD\u522B\u540D","alias.heading":"\u6280\u80FD\u522B\u540D","alias.prefix.title":"\u9700\u8981\u659C\u6760\u524D\u7F00","alias.prefix.on":"\u6253\u5F00\u5219\u9700\u8981\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.prefix.off":"\u6253\u5F00\u5219\u65E0\u9700\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.table.keyword":"\u5173\u952E\u8BCD","alias.table.target":"\u6280\u80FD\u6216\u547D\u4EE4","alias.table.params":"\u53C2\u6570","alias.table.paramsPlaceholder":"\u53EF\u9009\uFF0C\u5982 run","alias.table.actions":"\u64CD\u4F5C","alias.add":"\u6DFB\u52A0\u522B\u540D","alias.remove":"\u5220\u9664\u522B\u540D {keyword}","alias.unnamed":"\uFF08\u672A\u547D\u540D\uFF09","alias.empty":"\u8FD8\u6CA1\u6709\u522B\u540D\u3002\u4F8B\u5982\uFF1Awf \u2192 /flow-workflow run","alias.footnote":"\u8F93\u5165\u5173\u952E\u8BCD\u540E\u4ECE\u9762\u677F\u9009\u62E9\u5373\u53EF\u63D2\u5165\u5B8C\u6574\u8C03\u7528\uFF1B\u6539\u5B8C\u7ACB\u5373\u751F\u6548\u3002","alias.menu.section":"\u6280\u80FD\u522B\u540D","alias.menu.params":"\u53C2\u6570\uFF1A{value}","skill.metadata":"\u5143\u6570\u636E","skill.path":"\u5730\u5740","skill.usage.session":"\u672C\u4F1A\u8BDD\u8C03\u7528","skill.usage.workspace":"\u672C\u5DE5\u4F5C\u533A\u8C03\u7528","skill.params":"\u53C2\u6570","skill.hint.insert":"\u70B9\u51FB\u63D2\u5165","continue.label":"\u7EE7\u7EED","continue.sending":"\u7EE7\u7EED\u4E2D\u2026","continue.menuAria":"\u8BBE\u5B9A\u5B9A\u65F6\u7EE7\u7EED","continue.schedule":"\u5B9A\u65F6\u7EE7\u7EED","continue.hours":"\u5C0F\u65F6","continue.minutes":"\u5206\u949F","continue.set":"\u8BBE\u5B9A","continue.scheduling":"\u8BBE\u5B9A\u4E2D\u2026","continue.retryAfter":"\u6309\u5EFA\u8BAE\u65F6\u95F4","continue.scheduled":"\u5DF2\u8BBE\u5B9A","continue.scheduleFailed":"\u5B9A\u65F6\u7EE7\u7EED\u8BBE\u5B9A\u5931\u8D25","continue.invalidDelay":"\u8BF7\u586B\u5199\u6709\u6548\u7684\u5C0F\u65F6\u6216\u5206\u949F","continue.taskTitle":"\u7EE7\u7EED\u672C\u4F1A\u8BDD","link.copy":"\u590D\u5236","link.copied":"\u5DF2\u590D\u5236","link.copyFailed":"\u590D\u5236\u5931\u8D25","link.copyAria":"\u590D\u5236\u94FE\u63A5\u5730\u5740","image.reference":"\u5F15\u7528\u8DEF\u5F84","image.label":"\u56FE\u7247","image.noPath":"\u8FD9\u5F20\u56FE\u7247\u6CA1\u6709\u53EF\u5F15\u7528\u7684\u672C\u5730\u8DEF\u5F84","image.noSession":"\u5F53\u524D\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","image.failed":"\u5F15\u7528\u56FE\u7247\u8DEF\u5F84\u5931\u8D25","layout.nav":"\u5E03\u5C40","layout.heading":"\u5E03\u5C40","layout.float":"\u53F3\u4FA7\u680F\u4EE5\u6D6E\u7A97\u6253\u5F00","layout.floatHint":"\u6D6E\u5728\u5BF9\u8BDD\u4E4B\u4E0A\uFF0C\u4E0D\u6324\u538B\u6B63\u6587\uFF0C\u4E5F\u4E0D\u6539\u53D8\u7A97\u53E3\u5927\u5C0F\u3002\u5173\u6389\u540E\u56DE\u5230\u539F\u751F\u5206\u680F\u3002","layout.dismiss":"\u70B9\u51FB\u6D6E\u7A97\u5916\u90E8\u6536\u8D77","layout.dismissHint":"\u53F3\u4FA7\u680F\u4E0E\u7EC8\u7AEF\u5171\u7528\u8FD9\u6761\u89C4\u5219\uFF1B\u70B9\u8FDB\u53E6\u4E00\u4E2A\u6D6E\u7A97\u4E0D\u7B97\u5916\u90E8\u3002","layout.expandWindow":"\u6253\u5F00\u53F3\u4FA7\u680F\u65F6\u7A97\u53E3\u5411\u53F3\u6269\u5C55","layout.expandWindowHint":"\u53EA\u5728\u6D6E\u7A97\u5173\u95ED\u65F6\u751F\u6548\uFF1B\u9700\u8981\u684C\u9762\u7AEF\u3001\u53F3\u4FA7\u680F\u4EE5\u666E\u901A\u65B9\u5F0F\u6253\u5F00\uFF0C\u4E14\u5C4F\u5E55\u53F3\u4FA7\u6709\u7A7A\u95F4\u3002"},en:{"overlay.aria":"Select a model","listbox.aria":"Matching models","search.aria":"Search providers or models","search.placeholder":"Search providers or models\u2026","status.empty":"No models available.","status.applying":"Switching\u2026",retry:"Retry","trigger.selectAria":"Select model","trigger.aria":"Current model {model}, click to change","trigger.ariaEffort":"Current model {model}, reasoning effort {effort}, click to change","trigger.fallback":"Select model","trigger.loading":"Loading models\u2026",[Fe]:"Focus message input","attach.copySkipped":"{count} attachment(s) came from the clipboard with no local path and were not copied","attach.pasteMissing":"{count} attachment(s) no longer exist and were not pasted","attach.pasteReferenced":"{count} attachment(s) exceed the read limit and became path references","attach.copyFailed":"The browser refused this clipboard write","attach.pasteBusy":"A message is being sent; paste again in a moment","compaction.reading":"{count} compactions","compaction.readingOne":"1 compaction","compaction.tooltip":"This session's context was compressed {count} time(s)","compaction.tooltipWithFailures":"This session's context was compressed {count} time(s), with {failures} failed attempt(s)","tabs.nav":"Tabs","tabs.heading":"Tabs","tabs.chat":"Chat","tabs.chatNote":"Pinned to the front of the tab bar; it cannot be hidden or reordered","tabs.empty":"No plugin has registered a conversation tab yet.","tabs.show":"Show {label} in the tab bar","tabs.hide":"Hide {label} from the tab bar","alias.nav":"Skill aliases","alias.heading":"Skill aliases","alias.prefix.title":"Require a slash prefix","alias.prefix.on":"To open, type \u201C/\u201D to match","alias.prefix.off":"To open, type the keyword without \u201C/\u201D to match","alias.table.keyword":"Keyword","alias.table.target":"Skill or command","alias.table.params":"Arguments","alias.table.paramsPlaceholder":"Optional, e.g. run","alias.table.actions":"Actions","alias.add":"Add alias","alias.remove":"Delete alias {keyword}","alias.unnamed":"(unnamed)","alias.empty":"No aliases yet. For example: wf \u2192 /flow-workflow run","alias.footnote":"Type a keyword and pick from the panel to insert the full invocation; changes apply immediately.","alias.menu.section":"Skill aliases","alias.menu.params":"args: {value}","skill.metadata":"Metadata","skill.path":"Path","skill.usage.session":"This session","skill.usage.workspace":"This workspace","skill.params":"Arguments","skill.hint.insert":"Click to insert","continue.label":"Continue","continue.sending":"Continuing\u2026","continue.menuAria":"Schedule a later resume","continue.schedule":"Schedule a resume","continue.hours":"Hours","continue.minutes":"Minutes","continue.set":"Set","continue.scheduling":"Scheduling\u2026","continue.retryAfter":"Use suggested time","continue.scheduled":"Scheduled","continue.scheduleFailed":"Could not schedule the resume","continue.invalidDelay":"Enter a valid hour or minute","continue.taskTitle":"Resume this conversation","link.copy":"Copy","link.copied":"Copied","link.copyFailed":"Copy failed","link.copyAria":"Copy link address","image.reference":"Reference image path","image.label":"Image","image.noPath":"This image has no local path to reference","image.noSession":"No composer is available to receive the path","image.failed":"Could not reference the image path","layout.nav":"Layout","layout.heading":"Layout","layout.float":"Open the right panel as a floating card","layout.floatHint":"Floats over the conversation: the transcript keeps its width and the window keeps its size. Turn it off to return to the native column.","layout.dismiss":"Collapse a floating window on an outside click","layout.dismissHint":"Shared by the right panel and the terminal; clicking another floating window does not count as outside.","layout.expandWindow":"Expand the window when the right panel opens","layout.expandWindowHint":"Applies only while the floating card is off: desktop, normal panel presentation, and room on the right of the screen."}});var Fr="dsh-better-effort",Xa=`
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
`;function Wr(e){if(e===void 0)return()=>{};if(e.getElementById(Fr)!==null)return()=>{};let n=e.createElement("style");return n.id=Fr,n.textContent=Xa,e.head.append(n),()=>{n.remove()}}var $r="dsh-better.layout-widths",ve=Object.freeze({sidebar:null,rightbar:null});function Gr(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}function tn(e){if(e===void 0)return ve;let n;try{n=e.getItem($r)}catch{return ve}if(n===null||n==="")return ve;let t;try{t=JSON.parse(n)}catch{return ve}if(typeof t!="object"||t===null||Array.isArray(t))return ve;let r=t;return{sidebar:Hr(r.sidebar),rightbar:Hr(r.rightbar)}}function Ur(e,n){if(e===void 0)return;let t={};n.sidebar!==null&&(t.sidebar=Math.round(n.sidebar)),n.rightbar!==null&&(t.rightbar=Math.round(n.rightbar));try{e.setItem($r,JSON.stringify(t))}catch{}}function Hr(e){return Gr(e)?Math.round(e):null}function zr(e){if(typeof e!="string")return ve;let n=e.trim().split(/\s+/).filter(t=>t!=="");return{sidebar:Br(n[0]),rightbar:Br(n[2])}}function Br(e){if(e===void 0)return null;let n=/^([0-9]+(?:\.[0-9]+)?)px$/.exec(e);if(n===null)return null;let t=Number(n[1]);return Gr(t)?Math.round(t):null}function qr(e,n,t=null){return t==="sidebar"?n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:{}:t==="rightbar"?n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}:n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}}function jr(e,n){return{sidebar:n.sidebar??e.sidebar,rightbar:n.rightbar??e.rightbar}}function Vr(e){let n=[];return e.sidebar!==null&&n.push({column:"sidebar",width:e.sidebar}),e.rightbar!==null&&n.push({column:"rightbar",width:e.rightbar}),n}var Za="[data-shell-bottom]",Qa="[data-side]",es='[class*="_sidebarCol"]',ns='[class*="_rightbarCol"]',ts=600;function rs(e){let t=e?.layout?.panels;if(typeof t!="object"||t===null)return;let r=t;if(!(typeof r.setSidebar!="function"&&typeof r.setRightbar!="function"))return r}function Jr(e,n){let t=rs(e);if(t===void 0)return!1;let r=!1;for(let{column:o,width:i}of Vr(n)){let a=o==="sidebar"?t.setSidebar:t.setRightbar;if(a!==void 0)try{a.call(t,i),r=!0}catch{}}return r}function Kr(e){return e.querySelector(Za)?.parentElement??null}function os(e,n){let t=e.hasAttribute("data-sidebar-collapsed"),r=e.hasAttribute("data-rightbar-collapsed"),o=zr(n?.getComputedStyle(e).gridTemplateColumns);return{sidebar:t?null:o.sidebar??Yr(e.querySelector(es)),rightbar:r?null:o.rightbar??Yr(e.querySelector(ns))}}function Yr(e){if(e===null)return null;let n=e.getBoundingClientRect().width;return Number.isFinite(n)&&n>0?Math.round(n):null}function Xr(e){let{document:n,storage:t}=e,r=null,o=null,i=0,a=!1,s=null,l=()=>n.defaultView,c=()=>(r!==null&&r.isConnected||(r=Kr(n)),r),u=()=>{let h=c();return h===null?null:os(h,l())},p=h=>{let y=h?.getAttribute("data-side");return y==="sidebar"||y==="rightbar"?y:null},d=h=>{let y=u();if(y===null)return;let S=qr(h.before,y,h.side);S.sidebar===void 0&&S.rightbar===void 0||Ur(t,jr(tn(t),S))},f=h=>{if(s!==null)return;let y=h.target,S=typeof y?.closest=="function"?y.closest(Qa):null;if(S===null)return;let x=u();x!==null&&(s={side:p(S),before:x})},g=()=>{let h=s;if(s=null,h===null)return;let y=l()?.requestAnimationFrame;if(y===void 0){d(h);return}y.call(l(),()=>d(h))},m=()=>{if(o=null,a)return;let h=Kr(n);if(h!==null){r=h;return}if(i>=ts)return;i+=1;let y=l()?.requestAnimationFrame;y!==void 0&&(o=y.call(l(),m))};return{attach(){a=!1,i=0;let h=l();return h?.addEventListener("pointerdown",f,!0),h?.addEventListener("pointerup",g,!0),h?.addEventListener("pointercancel",g,!0),m(),()=>{a=!0,s=null,r=null,h?.removeEventListener("pointerdown",f,!0),h?.removeEventListener("pointerup",g,!0),h?.removeEventListener("pointercancel",g,!0),o!==null&&h?.cancelAnimationFrame(o),o=null}}}}var Zr="dsh-better.panel-grow",Se=Object.freeze({expandWindow:!0}),is=2;function rn(e){if(e===void 0)return Se;let n;try{n=e.getItem(Zr)}catch{return Se}if(n===null||n==="")return Se;let t;try{t=JSON.parse(n)}catch{return Se}if(typeof t!="object"||t===null||Array.isArray(t))return Se;let r=t.expandWindow;return typeof r=="boolean"?{expandWindow:r}:Se}function Qr(e,n){if(e!==void 0)try{e.setItem(Zr,JSON.stringify({expandWindow:n.expandWindow}))}catch{}}function eo(e){let{growth:n,geometry:t,panelWidth:r}=e;if(!e.enabled)return{action:null,growth:n,reason:"disabled"};if(!e.desktop)return{action:null,growth:n,reason:"web"};if(!e.track||e.fullscreen)return{action:null,growth:n,reason:"presentation"};if(n!==null)return{action:null,growth:n,reason:"already-grown"};if(r<=0)return{action:null,growth:n,reason:"no-panel"};let o=as(t);if(o>=r)return{action:{kind:"resize",width:Math.round(t.outerWidth+r),height:t.outerHeight},growth:{base:t.outerWidth,added:r,movedLeft:0,baseX:t.screenX},reason:"grown"};let i=t.screenX>0?t.screenX:0,a=Math.min(r,Math.max(0,o)+i);if(a<r/2)return{action:null,growth:null,reason:"no-room"};let s=Math.max(0,a-Math.max(0,o));return{action:{kind:"resize",width:Math.round(t.outerWidth+a),height:t.outerHeight,...s>0?{x:Math.round(t.screenX-s)}:{}},growth:{base:t.outerWidth,added:a,movedLeft:s,baseX:t.screenX},reason:"grown"}}function no(e){let{growth:n,geometry:t}=e;return n===null||e.fullscreen||!e.desktop?{action:null,growth:null}:Math.abs(t.outerWidth-(n.base+n.added))>is?{action:null,growth:null}:{action:{kind:"resize",width:Math.round(n.base),height:t.outerHeight,...n.movedLeft>0?{x:n.baseX}:{}},growth:null}}function as(e){return e.screenX<0?0:e.availWidth-e.screenX-e.outerWidth}var on=require("react"),U=require("react/jsx-runtime");function ss(e){return{heading:e("layout.heading"),floatRow:e("layout.float"),floatHint:e("layout.floatHint"),dismissRow:e("layout.dismiss"),dismissHint:e("layout.dismissHint"),growRow:e("layout.expandWindow"),growHint:e("layout.expandWindowHint")}}function ro(e){let n=ss(e.translate),[t,r]=(0,on.useState)(()=>e.float().float),[o,i]=(0,on.useState)(()=>e.dismiss().dismissOnOutsideClick),[a,s]=(0,on.useState)(()=>e.grow().expandWindow);return(0,U.jsxs)("section",{className:"dsh-better-layout-page","data-testid":"layout-section",children:[(0,U.jsx)("h2",{className:"dsh-better-layout-heading",children:n.heading}),(0,U.jsxs)("label",{className:"dsh-better-layout-row",children:[(0,U.jsx)("span",{className:"dsh-better-layout-title",children:n.floatRow}),(0,U.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"sidebar-float-switch",checked:t,onChange:l=>{let c=l.target.checked;r(c),e.saveFloat({float:c})}})]}),(0,U.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"sidebar-float-hint",children:n.floatHint}),(0,U.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,U.jsx)("span",{className:"dsh-better-layout-title",children:n.dismissRow}),(0,U.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"float-dismiss-switch",disabled:!t,checked:o,onChange:l=>{let c=l.target.checked;i(c),e.saveDismiss({dismissOnOutsideClick:c})}})]}),(0,U.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"float-dismiss-hint",children:n.dismissHint}),(0,U.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,U.jsx)("span",{className:"dsh-better-layout-title",children:n.growRow}),(0,U.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"panel-grow-switch",disabled:t,checked:a,onChange:l=>{let c=l.target.checked;s(c),e.saveGrow({expandWindow:c})}})]}),(0,U.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"panel-grow-hint",children:n.growHint})]})}var ls=`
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
`,to="dsh-better/layout.css";function oo(e){let n=`style[data-plugin-css=${JSON.stringify(to)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=to,t.textContent=ls,e.head.append(t),()=>{t.remove()}}var ds="[data-sidebar-right-session]:not([hidden]) [data-sidebar-right-panel]",us="[data-sidebar-right-panel]",cs="[data-rightbar-col]",pe="data-better-panel-grow",io="dsh-better-panel-grow",fs=`
[${pe}] { transition: none !important; }
[${pe}] [data-side] { transition: none !important; }
[${pe}] [data-dockkit-host="dock"],
[${pe}] [data-dockkit-empty],
[${pe}] [data-dockkit-divider] { transition: none !important; }
`.trim(),Hn=Symbol.for("dsh-better.panel-grow");function uo(e){let{layout:n,window:t,document:r}=e;if(ao(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=null,l,c=!1,u=(f,g)=>{o.call(n,f,g),a=g;try{let m=r.documentElement.dataset.fullscreen==="true",h=ps(r),y=eo({enabled:rn(e.storage).expandWindow,desktop:e.desktop,track:f,fullscreen:m||g,panelWidth:h,geometry:so(t),growth:s});lo(t,y.action),s=y.growth,y.reason==="grown"&&l===void 0?l=gs(r):y.reason==="disabled"&&(l?.(),l=void 0)}catch{}},p=()=>{i.call(n);try{let f=r.documentElement.dataset.fullscreen==="true",g=no({desktop:e.desktop,fullscreen:f||a,geometry:so(t),growth:s});lo(t,g.action),s=g.growth}catch{}};return n.openRightbar=u,n.closeRightbar=p,Object.defineProperty(n,Hn,{value:{open:u,close:p},enumerable:!1,configurable:!0}),()=>{c||(c=!0,s=null,l?.(),l=void 0,n.openRightbar===u&&(n.openRightbar=o),n.closeRightbar===p&&(n.closeRightbar=i),ao(n)?.open===u&&Reflect.deleteProperty(n,Hn))}}function ao(e){let n=e[Hn];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function ps(e){let t=(e.querySelector(ds)??e.querySelector(us))?.getBoundingClientRect().width??0;return Number.isFinite(t)?t:0}function so(e){return{outerWidth:e.outerWidth,outerHeight:e.outerHeight,screenX:e.screenX,screenY:e.screenY,availWidth:e.screen.availWidth}}function lo(e,n){if(n!==null)try{e.resizeTo(n.width,n.height),n.x!==void 0&&e.moveTo(n.x,e.screenY)}catch{}}function gs(e){let n=e.querySelector(cs)?.parentElement;if(!(!n||n.setAttribute===void 0))return ms(e),n.setAttribute(pe,""),()=>n.removeAttribute?.(pe)}function ms(e){if(e.getElementById?.(io)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=io,n.textContent=fs,e.head.appendChild(n))}var co="dsh.float-dismiss",Ee=Object.freeze({dismissOnOutsideClick:!0});function an(e){if(e===void 0)return Ee;let n;try{n=e.getItem(co)}catch{return Ee}if(n===null||n==="")return Ee;let t;try{t=JSON.parse(n)}catch{return Ee}if(typeof t!="object"||t===null||Array.isArray(t))return Ee;let r=t.dismissOnOutsideClick;return typeof r=="boolean"?{dismissOnOutsideClick:r}:Ee}function fo(e,n){if(e!==void 0)try{e.setItem(co,JSON.stringify({dismissOnOutsideClick:n.dismissOnOutsideClick}))}catch{}}function po(e){let n=e;return n===null||typeof n!="object"||typeof n.closest!="function"?!1:!Bn(e,hs)}function Bn(e,n){let t=e;return t===null||typeof t!="object"||typeof t.closest!="function"?!1:t.closest(n)!==null}var hs=["[data-dsh-float-surface]",'[role="menu"]','[role="listbox"]','[role="dialog"]','[role="tooltip"]','[aria-modal="true"]','[data-popup-open="true"]',"[data-shortcut-modal]"].join(",");var go="dsh-better.sidebar-float",Ce=Object.freeze({float:!0});function Re(e){if(e===void 0)return Ce;let n;try{n=e.getItem(go)}catch{return Ce}if(n===null||n==="")return Ce;let t;try{t=JSON.parse(n)}catch{return Ce}if(typeof t!="object"||t===null||Array.isArray(t))return Ce;let r=t.float;return typeof r=="boolean"?{float:r}:Ce}function mo(e,n){if(e!==void 0)try{e.setItem(go,JSON.stringify({float:n.float}))}catch{}}var bo="[data-rightbar-col]",Gn="[data-sidebar-right-panel][data-sidebar-right-open]",He="data-better-floatbar",ho="dsh-better-sidebar-float",ys="[data-sidebar-right-toggle]",zn="data-dsh-float-surface",bs="[data-sidebar-right-panel]["+zn+"]",ws=`
[${He}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) { overflow: visible; }
[${He}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) > div:first-child {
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
[${He}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-pane][data-dockkit-column='0'] {
  border-left: none;
}
`.trim(),Un=Symbol.for("dsh-better.sidebar-float");function wo(e){let{layout:n,document:t,storage:r}=e;if(yo(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=d=>{Re(r).float&&an(r).dismissOnOutsideClick&&t.querySelector(Gn)!==null&&(Bn(d.target,"[data-sidebar-right-expand]")||po(d.target)&&t.querySelector(ys)?.click?.())};t.addEventListener?.("pointerdown",s,!0);let l=(d,f)=>{let g=Re(r).float;o.call(n,g?!1:d,f),g?ks(t):$n(t)},c=()=>{i.call(n),$n(t)};n.openRightbar=l,n.closeRightbar=c,Object.defineProperty(n,Un,{value:{open:l,close:c},enumerable:!1,configurable:!0});let p=t.querySelector(Gn);return p!==null&&Re(r).float&&l(!1,p.getAttribute?.("data-sidebar-right-panel")==="fullscreen"),()=>{a||(a=!0,$n(t),t.removeEventListener?.("pointerdown",s,!0),n.openRightbar===l&&(n.openRightbar=o),n.closeRightbar===c&&(n.closeRightbar=i),yo(n)?.open===l&&Reflect.deleteProperty(n,Un))}}function yo(e){let n=e[Un];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function ks(e){let n=e.querySelector(bo)?.parentElement;n!=null&&(xs(e),n.setAttribute?.(He,""),e.querySelector(Gn)?.setAttribute?.(zn,""))}function $n(e){e.querySelector(bo)?.parentElement?.removeAttribute?.(He),e.querySelector(bs)?.removeAttribute?.(zn)}function xs(e){if(e.getElementById?.(ho)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=ho,n.textContent=ws,e.head.appendChild(n))}var ko="sessionCompaction";var xo="dsh-better-compaction",qn="dshBetter_compactionStat",vs=`
.${qn} {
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

`;function vo(e){if(e===void 0)return()=>{};if(e.getElementById(xo)!==null)return()=>{};let n=e.createElement("style");return n.id=xo,n.textContent=vs,e.head.append(n),()=>{n.remove()}}var Eo=require("react/jsx-runtime");function Ss(e,n){if(e===void 0||n===void 0)return null;let{compactions:t,failures:r}=e;if(!Number.isSafeInteger(t)||t<=0)return null;let o=t===1?n("compaction.readingOne"):n("compaction.reading",{count:t}),i=Number.isSafeInteger(r)&&r>0?n("compaction.tooltipWithFailures",{count:t,failures:r}):n("compaction.tooltip",{count:t});return{text:o,tooltip:i}}function Es(){}function So({useProjection:e,t:n}){let r=Ss((e??Es)(ko),n);return r===null?null:(0,Eo.jsx)("span",{className:qn,"data-dsh-better":"compaction-stat",title:r.tooltip,children:r.text})}var jn="conversation.composer.dock",Co="better-compaction";var Y=require("react");var sn="continue",Vn="conversation.chat.turnTail",Ro="better-continue";var Cs=new Set(["aborted","interrupted"]),Rs=new Set(["RATE_LIMIT","QUOTA","ACCOUNT_QUOTA"]);function Lo(e){let n=e.end?.reason,t=n?.kind,r=t!==void 0&&Cs.has(t),o=n?.error?.code,i=t==="error"&&typeof o=="string"&&Rs.has(o);return!r&&!i?!1:e.latest&&!e.pending}function ln(e){let n=e?.reason?.error?.providerRetryAfterMs;return typeof n!="number"||!Number.isFinite(n)?null:Math.max(1,Math.ceil(n/6e4))*60}function Ao(e,n){if(!Number.isFinite(e)||!Number.isFinite(n)||e<0||n<0)return null;let t=e*3600+n*60;return t>0?t:null}function Ls(e,n,t){return{title:t,prompt:sn,timing:{kind:"after",after_seconds:n},target:{kind:"session",sessionId:e}}}function Ts(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}function To(e){return e instanceof Error&&e.message.trim()?e.message:typeof e=="string"&&e.trim()?e:"\u5BBF\u4E3B\u672A\u7ED9\u51FA\u539F\u56E0"}async function Io(e,n,t,r){let o=Ls(n,t,r),i;try{i=await e.create(o)}catch(a){throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${To(a)}`)}if(Ts(i))throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${To(i.error)}`)}var Po="dsh-better-continue",me="dshBetter_continue",Kn="dshBetter_continueStandalone",Yn="dshBetter_continueRow",ge="dshBetter_continueMenu",Jn="dshBetter_continueError",dn="dshBetter_continueSchedule",Xn="dshBetter_continueScheduleFields",un="dshBetter_continueScheduleField",Be="dshBetter_continueScheduleInput",Zn="dshBetter_continueScheduleActions",he="dshBetter_continueScheduleAction",Qn="dshBetter_continueScheduleError",et="dshBetter_continueScheduleStatus",As=`
.${Yn} {
  position: relative;
  align-self: flex-end;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: 4px;
}

.${me} {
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
.${Kn} {
  border-radius: var(--dsw-radius-sm, 6px);
}

.${me}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${me}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

/* Disabled covers both halves of the pressed state: the request is in flight, so
   the button must not invite a second one, and the dimming is what says so. */
.${me}:disabled {
  cursor: default;
  opacity: 0.6;
}

.${ge} {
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

.${ge}:hover:not(:disabled),
.${ge}[aria-expanded="true"] {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${ge}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${ge}:disabled {
  cursor: default;
  opacity: 0.6;
}

/* The failure line sits under the button in the same column. It is a sibling
   rather than a wrapper so the button keeps its own alignment. */
.${Jn} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-state-business-primary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}

/* Opaque on purpose: the panel floats over arbitrary transcript content. The
   skin may publish layer-2 as a translucent ground colour, so the solid twin
   pins alpha 1 while keeping the hue the skin chose. */
.${dn} {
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
  .${dn} {
    animation: none;
  }
}

.${Xn} {
  display: flex;
  gap: 8px;
}

.${un} {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 4px;
  color: var(--dsw-alias-label-secondary);
}

.${Be} {
  box-sizing: border-box;
  width: 100%;
  padding: 2px 6px;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm, 6px);
}

.${Be}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${Zn} {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.${he} {
  padding: 2px 8px;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
  white-space: nowrap;
}

.${he}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}

.${he}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${he}:disabled {
  cursor: default;
  opacity: 0.6;
}

.${Qn} {
  color: var(--dsw-alias-state-business-primary);
}

.${et} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-label-secondary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}
`;function Oo(e){if(e===void 0)return()=>{};if(e.getElementById(Po)!==null)return()=>{};let n=e.createElement("style");return n.id=Po,n.textContent=As,e.head.append(n),()=>{n.remove()}}var W=require("react/jsx-runtime");function Is(e){return e instanceof Error?e.message:String(e)}function Ps(e,n){return e.length>0&&e[e.length-1]===n}function nt(){}function No(e){return e.trim()===""?Number.NaN:Number(e)}function Os({t:e,hours:n=1,minutes:t=0,retryAfterSeconds:r=null,busy:o=!1,error:i=null,onHoursChange:a=()=>{},onMinutesChange:s=()=>{},onSubmit:l=()=>{},onRetryAfter:c=()=>{}}){let u=typeof r=="number"&&Number.isFinite(r)&&r>0?r:null;return(0,W.jsxs)("div",{className:dn,"data-testid":"better-continue-schedule",role:"group","aria-label":e("continue.schedule"),children:[(0,W.jsxs)("div",{className:Xn,children:[(0,W.jsxs)("label",{className:un,children:[(0,W.jsx)("span",{children:e("continue.hours")}),(0,W.jsx)("input",{className:Be,"data-testid":"better-continue-hours",type:"number",min:"0",step:"1",value:n,"aria-label":e("continue.hours"),onChange:p=>a(No(p.currentTarget.value))})]}),(0,W.jsxs)("label",{className:un,children:[(0,W.jsx)("span",{children:e("continue.minutes")}),(0,W.jsx)("input",{className:Be,"data-testid":"better-continue-minutes",type:"number",min:"0",step:"1",value:t,"aria-label":e("continue.minutes"),onChange:p=>s(No(p.currentTarget.value))})]})]}),(0,W.jsxs)("div",{className:Zn,children:[(0,W.jsx)("button",{type:"button",className:he,"data-testid":"better-continue-schedule-submit",disabled:o,onClick:l,children:e(o?"continue.scheduling":"continue.set")}),u===null?null:(0,W.jsx)("button",{type:"button",className:he,"data-testid":"better-continue-retry-after",disabled:o,onClick:c,children:e("continue.retryAfter")})]}),i===null?null:(0,W.jsx)("span",{className:Qn,role:"alert",children:i})]})}function _o({turn:e,sessionId:n,useChat:t,useSession:r,useInput:o,t:i,submitContinue:a,scheduleContinue:s,retryAfterSeconds:l}){let c=t??nt,u=r??nt,p=o??nt,d=c(D=>D),f=u(D=>D),g=p(D=>D),[m,h]=(0,Y.useState)(!1),[y,S]=(0,Y.useState)(null),[x,T]=(0,Y.useState)(!1),[N,H]=(0,Y.useState)(1),[E,C]=(0,Y.useState)(0),[b,A]=(0,Y.useState)(!1),[_,F]=(0,Y.useState)(null),[G,q]=(0,Y.useState)(!1),M=(0,Y.useRef)(null);(0,Y.useEffect)(()=>{if(!x||typeof document>"u")return;let D=te=>{te.key==="Escape"&&T(!1)},ce=te=>{let J=M.current;J!==null&&te.target instanceof Node&&!J.contains(te.target)&&T(!1)};return document.addEventListener("keydown",D),document.addEventListener("pointerdown",ce),()=>{document.removeEventListener("keydown",D),document.removeEventListener("pointerdown",ce)}},[x]);let j=e!==void 0&&Ps(d?.timeline.turnOrder??[],e.turn),ae=(f?.pendingSubmissions?.length??0)>0||se(g?.phase);if(e===void 0||n===void 0||a===void 0||i===void 0||!Lo({end:e.end?.data,latest:j,pending:ae}))return null;let K=l??ln(e.end?.data),k=typeof K=="number"&&Number.isFinite(K)&&K>0?K:null,R=s,I=R===void 0?`${me} ${Kn}`:me,Q=()=>{h(!0),S(null),a(n).catch(D=>{h(!1),S(Is(D))})},ne=()=>{T(D=>!D),F(null),q(!1)},Ne=()=>{k!==null&&(H(Math.floor(k/3600)),C(Math.floor(k%3600/60)))},ue=()=>{let D=Ao(N,E);if(D===null){F(i("continue.invalidDelay"));return}R===void 0||b||(A(!0),F(null),R(n,D).then(()=>{A(!1),T(!1),q(!0)}).catch(()=>{A(!1),F(i("continue.scheduleFailed"))}))};return(0,W.jsxs)("div",{className:Yn,ref:M,children:[(0,W.jsx)("button",{type:"button",className:I,"data-testid":"better-continue",disabled:m,onClick:Q,children:i(m?"continue.sending":"continue.label")}),R===void 0?null:(0,W.jsx)("button",{type:"button",className:ge,"data-testid":"better-continue-menu","aria-expanded":x,"aria-haspopup":"dialog","aria-label":i("continue.menuAria"),onClick:ne,children:"\u25BE"}),x&&R!==void 0?(0,W.jsx)(Os,{t:i,hours:N,minutes:E,retryAfterSeconds:k,busy:b,error:_,onHoursChange:H,onMinutesChange:C,onSubmit:ue,onRetryAfter:Ne}):null,y===null?null:(0,W.jsx)("span",{className:Jn,role:"alert",children:y}),G&&!x?(0,W.jsx)("span",{className:et,role:"status",children:i("continue.scheduled")}):null]})}var Do="dsh-better-settings-surface",Ns='[data-shortcut-modal="settings"]',_s=`
${Ns} {
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
}
`;function Mo(e){if(e===void 0)return()=>{};if(e.getElementById(Do)!==null)return()=>{};let n=e.createElement("style");return n.id=Do,n.textContent=_s,e.head.append(n),()=>{n.remove()}}var Ds="/better/api/image-path";async function Fo(e){let n=globalThis.crypto?.subtle;if(n!==void 0)try{let t=await n.digest("SHA-256",e);return[...new Uint8Array(t)].map(r=>r.toString(16).padStart(2,"0")).join("")}catch{return}}var Ms=/^(?:blob:|data:|https?:)/iu;async function tt(e,n=rt()){let t=e.path?.trim();if(t!==void 0&&t!=="")return t;if(!Ms.test(e.url))return;let r=await n.readBytes(e.url);if(r===void 0||r.byteLength===0)return;let o=await n.digest(r);if(!(o===void 0||o===""))return n.lookup(o)}function rt(){return{readBytes:async e=>{try{let n=await fetch(e);return n.ok?await n.arrayBuffer():void 0}catch{return}},digest:Fo,lookup:async e=>{try{let n=await fetch(`${Ds}?sha256=${encodeURIComponent(e)}`,{credentials:"same-origin"});if(!n.ok)return;let t=await n.json();return typeof t.path=="string"&&t.path!==""?t.path:void 0}catch{return}}}}function ot(e){let n=e.replace(/\\/gu,"/"),t=n.startsWith("//"),r=n.replace(/^\/+/u,"").split("/").map(o=>encodeURIComponent(o).replace(/%3A/giu,":")).join("/");return`dsh-resource://file/absolute/${t?"/":""}${r}`}var Wo="dsh-better-image-attachment",$e="dshBetter_imageRef",Fs=`
.${$e} {
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
  max-width: 240px;
  color: var(--dsw-alias-state-business-primary);
  white-space: nowrap;
  vertical-align: baseline;
}
.${$e} > .dshBetter_imageRefMarker {
  flex: none;
  font-weight: 500;
}
.${$e} > .dshBetter_imageRefLabel {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
`;function Ho(e){if(e===void 0)return()=>{};if(e.getElementById(Wo)!==null)return()=>{};let n=e.createElement("style");return n.id=Wo,n.textContent=Fs,e.head.append(n),()=>n.remove()}var Ge=require("react/jsx-runtime");function Bo(e){return(0,Ge.jsxs)("span",{className:$e,title:e.raw,children:[(0,Ge.jsx)("span",{className:"dshBetter_imageRefMarker","aria-hidden":!0,children:"@"}),(0,Ge.jsx)("span",{className:"dshBetter_imageRefLabel",children:e.node.data.label})]})}var Le=require("react/jsx-runtime"),it="better.image.reference";function $o(){return(0,Le.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[(0,Le.jsx)("rect",{x:"2",y:"2.5",width:"12",height:"11",rx:"2",stroke:"currentColor",strokeWidth:"1.1"}),(0,Le.jsx)("circle",{cx:"5.7",cy:"6",r:"1",fill:"currentColor"}),(0,Le.jsx)("path",{d:"M3 11.2 6.1 8.1l2.2 2.1L10.4 8l2.6 2.6",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Uo="lionad.image",Ws="@",at="better.image-attachment",Hs="reference";function Bs(e,n){if(n===void 0||n==="")return e;let t=i=>i.replace(/\\/gu,"/").replace(/\/+$/u,""),r=t(e),o=t(n);return o===""||r.length<=o.length||r.slice(0,o.length).toLowerCase()!==o.toLowerCase()||r.charAt(o.length)!=="/"?e:r.slice(o.length+1)}function zo(e){let n=e.replace(/\\/gu,"/").replace(/\/+$/u,""),t=n.lastIndexOf("/");return t<0?n:n.slice(t+1)}var $s=/\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64})$/iu;function qo(e){return $s.exec(e.replace(/\\/gu,"/"))?.[1]?.toLowerCase()}function Gs(e,n){let t=qo(e);return t===void 0?e:`${n("image.label")} \xB7 ${t.slice(0,8)}`}function Us(e,n,t=e,r=o=>o){let o=n?.trim()||zo(e)||"image",i={path:e,absolute:t,name:o};return{path:e,absolute:t,label:Gs(e,r),...qo(e)===void 0?{appearance:"file"}:{},text:Me(e),ref:JSON.stringify(i)}}function jo(e){let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(!(typeof t.path!="string"||t.path===""))return{path:t.path,absolute:typeof t.absolute=="string"&&t.absolute!==""?t.absolute:t.path,name:typeof t.name=="string"&&t.name!==""?t.name:zo(t.path)}}function Vo(e){let n=jo(e);return n===void 0?`@${e}`:Me(n.path)}function zs(e){return Promise.resolve(Vo(e))}function qs(e,n){let t={source:Uo,ref:n.ref,label:n.label,clipboardText:n.text,...n.appearance===void 0?{}:{appearance:n.appearance}};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0&&e.insertReference(t,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(t,i))return"reference"}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.text,r)?"text":"failed"}async function js(e,n){let t;try{t=await n.resolvePath(e)}catch{t=void 0}if(t===void 0)return n.notify(n.translate("image.noPath")),!1;let r=e.sessionId??n.currentSessionId();if(r===void 0)return n.notify(n.translate("image.noSession")),!1;let o=n.inputFor(r);if(o===void 0)return n.notify(n.translate("image.noSession")),!1;let i=Us(Bs(t,n.cwdOf(r)),e.name,t,n.translate);return qs({captureSpan:()=>o.actions?.captureInsertion?.(),insertReference:(s,l)=>o.insertReference?.(s,l)??!1,insertText:(s,l)=>o.actions?.insertText?.(s,l)??!1,canInsertReference:n.canInsertReference()},i)==="failed"?(o.notify===void 0?n.notify(n.translate("image.failed")):o.notify("error",n.translate("image.failed")),!1):(o.focus?.(),!0)}var Vs=/\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/iu;function Ks(e=()=>!1){return{trigger:Ws,name:Uo,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Vo,serialize:zs},openReference(n,t){let r=jo(t.ref);if(r===void 0||!Vs.test(r.absolute))return!1;try{return e(r.absolute)}catch{return!1}}}}var Go=/@(\S*\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64}))/gu;function Ys(e){return{id:at,order:20,match(n,t){Go.lastIndex=t;let r=Go.exec(n);if(r===null||r.index===void 0)return;let o=r[1]??"",i=r[2]??"";if(!(o===""||i===""))return{id:at,start:r.index,end:r.index+r[0].length,data:{path:o,label:`${e("image.label")} \xB7 ${i.slice(0,8)}`}}}}}function Js(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function")try{return t.call(e,n)}catch{return}return e[n]}function Xs(e,n){let r=e.sessions?.list?.getSnapshot?.()?.byId?.[n];return typeof r?.cwd=="string"&&r.cwd!==""?r.cwd:void 0}function Zs(e,n){try{let r=e.sessions?.scope?.(n);return r===void 0?void 0:Js(r,"conversation")?.input?.for?.(r)}catch{return}}function Ko(e,n){let t=n.pathDeps??rt(),r=!1,o=e.inject?.(["inputTriggers"],u=>{u.inputTriggers!==void 0&&u.effect(()=>{let p=u.inputTriggers.registerSource(Ks(n.openPath??(()=>!1)));return r=!0,()=>{r=!1,p()}},"dsh-better: image reference source")}),i=e.inject?.(["uiConversation"],u=>{let p=u.uiConversation?.userText;p!==void 0&&u.effect(()=>p.register(Ys(n.translate)),"dsh-better: image attachment label")}),a=e.slots,s=a?.inject?.("conversation.user.text.node",()=>a.register({name:"conversation.user.text.node",key:at,priority:100},Bo)),l=a?.inject?.("contextMenu.icon",()=>a.register({name:"contextMenu.icon",key:it},$o)),c=e.inject?.(["contextMenus"],u=>{u.contextMenus!==void 0&&u.effect(()=>u.contextMenus.register({id:"better.image.reference",target:"image",order:40,resolve:p=>p.path===void 0&&/^https?:/iu.test(p.url)?[]:[{id:Hs,label:n.translate("image.reference"),icon:{key:it},run:async()=>{await js(p,{translate:n.translate,resolvePath:d=>tt(d,t),currentSessionId:n.currentSessionId,cwdOf:d=>Xs(e,d),inputFor:d=>Zs(e,d),canInsertReference:()=>r,notify:d=>u.contextMenus.notify(d)})}}]}),"dsh-better: image reference menu")});return()=>{o?.(),i?.(),s?.(),l?.(),c?.()}}var st="dsh-better-link-hover",re="dshBetter_linkHover",cn="dshBetter_linkHoverAddress",Te="dshBetter_linkHoverCopy",Yo=`
.${re} {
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
.${re}::before,
.${re}::after {
  content: "";
  position: absolute;
  left: -12px;
  right: -12px;
  height: 20px;
}
.${re}::before {
  top: -20px;
}
.${re}::after {
  bottom: -20px;
}
.${re}[hidden] {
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
.${Te} {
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
.${Te}:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.${Te}:focus-visible {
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
  .${re} {
    animation: none;
  }
}
`;function Jo(e){if(e===void 0)return()=>{};if(e.getElementById(st)!==null)return()=>{};let n=e.createElement("style");return n.id=st,n.textContent=Yo,e.head.append(n),()=>{n.remove()}}var Qs=1200,el=300,Xo=8,ye=8,nl='[data-slot="conversation.chat.flow"], [data-message-bubble]';function tl(e){let n=e.trim();if(n===""||n.startsWith("#"))return!1;let t=n.replace(/[\t\n\r]/gu,"").slice(0,11).toLowerCase();return!(t.startsWith("javascript:")||t.startsWith("data:"))}function rl(e,n,t){let r=Math.max(ye,Math.min(e.left,t.width-ye-n.width)),o=e.bottom+Xo,i=e.top-Xo-n.height,a=t.height-ye*2,s;return n.height<=a&&o+n.height<=t.height-ye?s=o:n.height<=a&&i>=ye?s=i:s=Math.max(ye,Math.min(o,t.height-ye-n.height)),{left:r,top:s}}async function ol(e,n){let t=n.defaultView?.navigator.clipboard;if(t!==void 0)try{return await t.writeText(e),!0}catch{}return il(e,n)}function il(e,n){if(typeof n.execCommand!="function")return!1;let t=n.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-1000px",t.style.opacity="0",n.body.append(t);try{return t.select(),n.execCommand("copy")}catch{return!1}finally{t.remove()}}function Zo(e,n){let t=e.defaultView;if(t===null)return()=>{};if(t.matchMedia?.("(hover: none)")?.matches===!0)return()=>{};let r=Jo(e),o=null,i=null,a=null,s=null,l=null,c=null,u=()=>{c!==null&&(clearTimeout(c),c=null)},p=()=>{if(o!==null)return o;let E=e.createElement("div");E.className=re,E.setAttribute("role","tooltip"),E.hidden=!0;let C=e.createElement("span");C.className=cn;let b=e.createElement("button");return b.className=Te,b.type="button",b.setAttribute("aria-label",n.translate("link.copyAria")),b.textContent=n.translate("link.copy"),b.addEventListener("click",A=>{A.preventDefault(),A.stopPropagation();let _=s?.href;_!==void 0&&ol(_,e).then(F=>{b.textContent=n.translate(F?"link.copied":"link.copyFailed"),l!==null&&clearTimeout(l),l=setTimeout(()=>{l=null,b.textContent=n.translate("link.copy")},Qs)})}),E.append(C,b),e.body.append(E),o=E,i=C,a=b,E},d=E=>{let C=p(),b=E.getBoundingClientRect(),A=C.getBoundingClientRect(),_=rl({left:b.left,top:b.top,right:b.right,bottom:b.bottom},{width:A.width,height:A.height},{width:t.innerWidth,height:t.innerHeight});C.style.left=`${_.left}px`,C.style.top=`${_.top}px`},f=()=>{s=null,u(),l!==null&&(clearTimeout(l),l=null),a!==null&&(a.textContent=n.translate("link.copy")),o!==null&&(o.hidden=!0)},g=(E,C)=>{let b=p();s={anchor:E,href:C},i!==null&&(i.textContent=C),b.hidden=!1,d(E)},m=E=>{if(!(E instanceof t.Element))return;let C=E.closest("a");if(C===null||C.closest(nl)===null)return;let b=C.getAttribute("href");if(b!==null&&tl(b))return{anchor:C,href:b.trim()}},h=E=>o!==null&&E instanceof t.Node&&o.contains(E),y=E=>{if(h(E.target)){u();return}let C=m(E.target);C!==void 0&&(u(),g(C.anchor,C.href))},S=E=>{if(s===null)return;let C=E.relatedTarget;if(h(C)||C instanceof t.Node&&s.anchor.contains(C))return;let b=E.target;if(b instanceof t.Node){if(s.anchor.contains(b)){u(),c=setTimeout(()=>{c=null,f()},el);return}h(b)&&f()}},x=E=>{let C=m(E.target);C!==void 0&&g(C.anchor,C.href)},T=E=>{if(s===null)return;let C=E.relatedTarget;h(C)||C instanceof t.Node&&s.anchor.contains(C)||f()},N=E=>{E.key==="Escape"&&s!==null&&f()},H=E=>{h(E.target)||f()};return e.addEventListener("mouseover",y,!0),e.addEventListener("mouseout",S,!0),e.addEventListener("focusin",x,!0),e.addEventListener("focusout",T,!0),e.addEventListener("keydown",N,!0),e.addEventListener("scroll",H,!0),()=>{e.removeEventListener("mouseover",y,!0),e.removeEventListener("mouseout",S,!0),e.removeEventListener("focusin",x,!0),e.removeEventListener("focusout",T,!0),e.removeEventListener("keydown",N,!0),e.removeEventListener("scroll",H,!0),u(),l!==null&&(clearTimeout(l),l=null),o?.remove(),o=null,i=null,a=null,s=null,r()}}function lt(e){let n=e.length;for(;n>1&&(e[n-1]==="/"||e[n-1]==="\\")&&!(n===3&&e[1]===":");)n-=1;return e.slice(0,n)}function Qo(e){if(e===void 0)return;let n=lt(e.trim());if(n===""||n==="/"||/^[A-Za-z]:$/u.test(n))return;let t=Math.max(n.lastIndexOf("/"),n.lastIndexOf("\\")),r=n.slice(t+1);return r===""?void 0:r}function al(e,n){let t=lt(e.trim()),r=lt(n.trim());return t===r?!0:(/^[A-Za-z]:|\\/u.test(t)||/^[A-Za-z]:|\\/u.test(r))&&t.toLowerCase()===r.toLowerCase()}function ei(e){let n=e.cwd,t=Qo(n)===void 0?e.workspacePath:n,r=Qo(t);if(!(r===void 0||t===void 0))return e.home!==void 0&&e.home.trim()!==""&&al(t,e.home)?"~":r}var dt="dsh-better-session-repo",le="data-better-repo",de="data-better-rename",ni=`
[${le}]::before {
  content: attr(${le}) " /";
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
[${de}] {
  cursor: pointer;
  /* The header is the window's drag region on desktop. A crumb left inside it
     never receives a click at all: the window manager takes the press. Told
     apart by that attribute, the crumb becomes a normal web target again, and
     the empty space around it still drags the window. */
  -webkit-app-region: no-drag;
}
@media (hover: hover) {
  [${de}]:hover {
    /* The same fill the shell gives its own clickable crumbs, so the affordance
       reads as native rather than as a second design. */
    background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
  }
}
`;function ut(e){if(e===void 0)return()=>{};if(e.getElementById(dt)!==null)return()=>{};let n=e.createElement("style");return n.id=dt,n.textContent=ni,e.head.append(n),()=>{n.remove()}}var sl="[data-conversation-header-corner]",ll='[class*="crumbCurrent"]';function ti(e,n){let t=e.defaultView,r=e.documentElement,o=ut(e),i,a,s,l,c=!1,u=()=>{a!==void 0&&(a.nav.removeAttribute(le),a.crumb?.removeAttribute(de),a=void 0)},p=()=>{if(i!==void 0&&i.isConnected)return i;let x=(e.querySelector(sl)?.parentElement??null)?.querySelector("nav")??void 0;return i=x,x},d=()=>{if(c)return;let y=n.sessionId(),S=y===void 0?void 0:n.repoOf(y);if(S===void 0){u();return}let x=p();if(x===void 0){u();return}x.getAttribute(le)!==S&&x.setAttribute(le,S);let T=x.querySelector(ll);(a?.nav!==x||a.crumb!==T)&&(a?.crumb?.removeAttribute(de),T?.setAttribute(de,""),a={nav:x,crumb:T})},f=()=>{if(!(c||s!==void 0||l!==void 0)){if(t!==null&&typeof t.requestAnimationFrame=="function"){s=t.requestAnimationFrame(()=>{s=void 0,d()});return}l=setTimeout(()=>{l=void 0,d()},16)}},g=y=>{if(c||y.defaultPrevented||y.button!==0||y.metaKey||y.ctrlKey||y.shiftKey||y.altKey)return;let S=y.target;if(S===null||typeof S.closest!="function")return;let x=S.closest(`[${le}]`);if(x===null)return;let T=x.querySelector(`[${de}]`);if(T===null||!(S===T||T.contains(S)))return;let N=n.sessionId();if(N===void 0)return;y.preventDefault();let H=n.titleOf(N)??T.textContent??"";Promise.resolve(n.requestRename(N,H)).catch(()=>!1)},m;r!=null&&typeof MutationObserver=="function"&&(m=new MutationObserver(f),m.observe(r,{childList:!0,characterData:!0,subtree:!0})),e.addEventListener("click",g);let h=n.observe?.(f);return d(),()=>{c||(c=!0,m?.disconnect(),e.removeEventListener("click",g),h?.(),s!==void 0&&t!==null&&typeof t.cancelAnimationFrame=="function"&&t.cancelAnimationFrame(s),l!==void 0&&clearTimeout(l),s=void 0,l=void 0,u(),i=void 0,o())}}var dl="session.rename",ul="/rename";function gn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}function pn(e,n){if(!(e===null||typeof e!="object"))return e[n]}function ii(e){if(e===null||typeof e!="object")return;let n=e;if(!(typeof n.getSnapshot!="function"&&typeof n.subscribe!="function"))return n}var fn=e=>typeof e=="string"&&e!==""?e:void 0;function ai(e){let n=ii(e);if(!(n===void 0||typeof n.getSnapshot!="function"))try{return n.getSnapshot()}catch{return}}function si(e){return pn(gn(e,"sessions"),"list")}function ri(e){return pn(gn(e,"workspaces"),"list")}function cl(e){return fn(pn(pn(gn(e,"remote"),"$host"),"home"))}function oi(e,n){let r=ai(si(e))?.byId?.[n];return r??void 0}async function fl(e,n,t){let r=gn(e,"contextMenus");if(r===void 0||typeof r.resolve!="function")return!1;let o;try{o=r.resolve({kind:"session",value:{sessionId:n,displayTitle:t}})}catch{return!1}if(o===void 0)return!1;try{o.ready!==void 0&&o.ready!==null&&await o.ready;let i=o.source?.getSnapshot?.()??[],a=c=>c.disabled!==!0&&c.children===void 0,s=i.find(c=>c.commandId===dl&&a(c))??i.find(c=>typeof c.id=="string"&&c.id.endsWith(ul)&&a(c)),l=typeof s?.id=="string"?s.id:void 0;return l===void 0||typeof o.select!="function"?!1:(o.select(l),!0)}catch{return!1}finally{try{o.dispose?.()}catch{}}}function pl(e){return{sessionId:()=>We(e),repoOf:n=>{let t=oi(e,n),o=ai(ri(e))?.items?.find(i=>Array.isArray(i.sessionIds)&&i.sessionIds.includes(n));return ei({cwd:fn(t?.cwd),workspacePath:fn(o?.path),home:cl(e)})},titleOf:n=>fn(oi(e,n)?.displayTitle),requestRename:(n,t)=>fl(e,n,t),observe:n=>{let t=[];for(let r of[si(e),ri(e)]){let o=ii(r);if(!(o===void 0||typeof o.subscribe!="function"))try{let i=o.subscribe(n);typeof i=="function"&&t.push(i)}catch{}}return()=>{for(let r of t.splice(0))r()}}}}function li(e,n){return ti(n,pl(e))}function gl(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}async function di(e,n){let t=e.sessions?.binding?.(n)?.session,r=t?.prompt;if(typeof r!="function")throw new Error("\u8FD9\u4E2A\u5BBF\u4E3B\u7684\u4F1A\u8BDD\u4E0D\u652F\u6301\u53D1\u9001\u6D88\u606F");let o=await r.call(t,[{type:"text",text:sn}],"queue");if(gl(o))throw new Error("\u7EE7\u7EED\u6D88\u606F\u6CA1\u6709\u88AB\u5BBF\u4E3B\u63A5\u53D7")}var Ue=require("react");function ml(e){let n=e.name.trim();return n===""?e.id:n}function ct(e,n){if(e===void 0)return{model:n};let t=ml(e.group),r=e.model.name.trim();return r===""?{model:t}:{provider:t,model:r}}function ui(e,n){let t=ct(e,n);return t.provider===void 0?t.model:`${t.provider} ${t.model}`}function hl(e){return typeof e=="string"?e:e.en??""}function mn(e,n){if(e!==void 0)try{return e(n)}catch{}return hl(n)}var z=require("react/jsx-runtime"),yl="@deepseek-ai/dsh-client-ui-model-selection/ModelSelect.module.css";function bl(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${yl}"]`)?.textContent??"",r=a=>new RegExp(`\\.(\\w+_${a})\\{`,"u").exec(t)?.[1],o={root:r("root"),trigger:r("trigger"),triggerIcon:r("triggerIcon"),triggerLabel:r("triggerLabel"),triggerEffort:r("triggerEffort"),chevron:r("chevron")};for(let a of Object.values(o))if(a===void 0)return;let i=r("badge");return{...o,...i===void 0?{}:{badge:i}}}function ci(e){let n=nn(e.load),t=bl(e.document);function r(o){let i=e.native();return o.available===!1||i===void 0||t===void 0?i===void 0?null:(0,z.jsx)(i,{...o}):(0,z.jsx)(wl,{props:o,primitives:n,openPicker:e.openPicker,translate:e.translate,classes:t})}return r}function wl({props:e,primitives:n,openPicker:t,translate:r,classes:o}){let{directory:i,t:a,sessionId:s,locked:l,resolveText:c}=e,u=kl(i),p=a??r(),d=u?.current??null,f=d===null&&u?.status==="loading",g=xl(u,d),m=p?.("trigger.fallback")??"",h=ui(g,m),y=ct(g,m),S=vl(g,c),x=f?p?.("trigger.loading")??"":h,T=Sl(u,d,g,p),N=T===void 0?x:`${x} \xB7 ${T}`,H=f?p?.("trigger.loading")??"":d===null?p?.("trigger.selectAria")??"":T===void 0?p?.("trigger.aria",{model:x})??"":p?.("trigger.ariaEffort",{model:x,effort:T})??"",E=()=>{t(s)},C=n.IconDataOutlineRegular,b=n.IconChevronDownOutlineRegular,A=n.Tag,_=o.badge;return(0,z.jsx)("div",{className:o.root,"data-dsh-better-seat":"",children:(0,z.jsxs)("button",{type:"button",className:o.trigger,"aria-label":H,"aria-haspopup":"dialog","aria-expanded":"false",title:N,disabled:l,onClick:E,children:[C===void 0?null:(0,z.jsx)(C,{className:o.triggerIcon,size:16}),(0,z.jsx)("span",{className:o.triggerLabel,"data-provider-id":d?.provider,"data-model-id":d?.model,children:f?x:(0,z.jsxs)(z.Fragment,{children:[y.provider===void 0?null:`${y.provider} `,S===void 0||_===void 0||A===void 0?null:(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(A,{className:_,tone:S.tone,children:S.text})," "]}),y.model]})}),T!==void 0&&(0,z.jsx)("span",{className:o.triggerEffort,children:T}),b===void 0?null:(0,z.jsx)(b,{className:o.chevron})]})})}function kl(e){let n=(0,Ue.useCallback)(r=>e===void 0?()=>{}:e.subscribe(r),[e]),t=(0,Ue.useCallback)(()=>e?.getSnapshot(),[e]);return(0,Ue.useSyncExternalStore)(n,t)}function xl(e,n){if(!(e===void 0||n===null||n===void 0)){for(let t of e.groups)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return{group:t,model:r}}}}function vl(e,n){let t=e?.model.badge;if(t===void 0)return;let r=mn(n,t.text);if(r!=="")return{text:r,tone:t.tone}}function Sl(e,n,t,r){if(e===void 0||n===null||n===void 0)return;let o=t?.model.reasoning,i=n.reasoningEffort??o?.defaultEffort;return t===void 0?e.retainedEffort:o===void 0||i===void 0?void 0:o.efforts?.find(s=>s.id===i)?.name??i}function fi(e){let r=e?.live?.contributions?.get("model")?.ui;return r==null?void 0:r.kind==="popupSelect"?r:void 0}function pi(e){return{sessionId:e}}function gi(){return{via:"enter",token:""}}var ft="conversation.view",pt="settings.section",yi="tabs";var ie="chat",bi="dsh-better.tabs",ze="[data-conversation-tabs]";function wi(e,n){if(typeof e=="string"&&e!=="")return e;if(typeof e=="function")try{let t=e();if(typeof t=="string"&&t!=="")return t}catch{}return n}function hn(e){let n=[],t=new Set;for(let r of e)typeof r!="string"||r===""||r===ie||t.has(r)||(t.add(r),n.push(r));return n}function El(e){if(e===void 0)return{hidden:new Set,order:[]};let n;try{n=e.getItem(bi)}catch{return{hidden:new Set,order:[]}}if(n===null||n==="")return{hidden:new Set,order:[]};try{let t=JSON.parse(n);if(Array.isArray(t))return{hidden:new Set(hn(t)),order:[]};if(t===null||typeof t!="object")return{hidden:new Set,order:[]};let r=t;return{hidden:new Set(hn(Array.isArray(r.hidden)?r.hidden:[])),order:hn(Array.isArray(r.order)?r.order:[])}}catch{return{hidden:new Set,order:[]}}}function mi(e,n){if(e===void 0)return;let t={version:2,hidden:[...n.hidden].sort(),order:[...n.order]};try{e.setItem(bi,JSON.stringify(t))}catch{}}function Cl(e,n){let t=[],r=new Set;for(let a of e){let s=a.options.id;s===void 0||s===ie||r.has(s)||(r.add(s),t.push(s))}let o=n.filter(a=>r.has(a)),i=t.filter(a=>!n.includes(a));return[...o,...i]}function ki(e,n){let t=[],r=new Map;for(let o of e){let i=o.options.id;i===void 0||i===ie||r.has(i)||r.set(i,wi(o.options.label,i))}for(let o of Cl(e,n.order)){let i=r.get(o);i!==void 0&&t.push({id:o,label:i,enabled:!n.hidden.has(o)})}return t}function gt(e){let n=new Map,t=2;for(let r of e)r.enabled&&(n.set(r.id,t),t+=1);return n}function Rl(e){let n=[],t=new Set;for(let r of e){let o=r.options.id;o===void 0||o===ie||t.has(o)||(t.add(o),n.push({id:o,label:wi(r.options.label,o)}))}return n}function Ll(e,n,t){let r=new Set;for(let o of Rl(e)){if(!n.has(o.id)||o.label==="")continue;t.filter(a=>a.label===o.label).length===1&&r.add(o.label)}return t.map(o=>r.has(o.label))}function Tl(e,n,t){let r=ki(e,n),o=gt(r),i=t[0]?.label,a=new Map;for(let s of t)a.set(s.label,(a.get(s.label)??0)+1);for(let s of r){if((a.get(s.label)??0)>1)return t.map(()=>null);if(i!==void 0&&s.label===i)return t.map(()=>null)}return t.map(s=>{let l=r.find(c=>c.label===s.label);return l===void 0?null:o.get(l.id)??null})}function Al(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]===void 0||n[r]===null?"":String(n[r]);i!==o.order&&(o.setOrder(i),t=!0)}return t}function Il(e,n){for(let t of e)if(n!==null&&(t.target===n||n.contains?.(t.target)===!0)||hi(t.addedNodes,n)||hi(t.removedNodes,n))return!0;return!1}function hi(e,n){if(e===void 0)return!1;for(let t=0;t<e.length;t+=1){let r=e[t];if(r!==void 0&&(r.matches?.(ze)===!0||r.querySelector?.(ze)!=null||n!==null&&r.contains?.(n)===!0))return!0}return!1}function Pl(e){let n=e.querySelector(ze);if(n===null||typeof n!="object")return;let r=n.querySelectorAll?.(":scope > button[role='tab']");if(r===void 0)return;let o=[];for(let i=0;i<r.length;i+=1){let a=r[i];a!==void 0&&o.push({label:Ol(a),hidden:a.hasAttribute(yn),order:a.style?.order??"",mark:s=>{s?a.setAttribute(yn,""):a.removeAttribute(yn)},setOrder:s=>{a.style!==void 0&&(a.style.order=s)}})}return o}function Ol(e){return(e.querySelector?.("[class*='tabLabel']")?.textContent??e.textContent??"").trim()}function Nl(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]??!1;i!==o.hidden&&(o.mark(i),t=!0)}return t}function xi(e){let{ledger:n,storage:t}=e,r=e.readButtons??Pl,o=e.watch??Ml,i=El(t),a={hidden:new Set(i.hidden),order:[...i.order]},s=new Set,l,c=()=>{for(let p of[...s])p()},u=30;return{rows:()=>ki(n.entriesOfSlot(ft),a),setEnabled(p,d){if(p===ie)return!1;let f=a.hidden.has(p);return d===!f?!1:(d?a.hidden.delete(p):a.hidden.add(p),mi(t,a),l?.(),c(),!0)},setOrder(p){let d=hn(p);return d.length===a.order.length&&d.every((g,m)=>a.order[m]===g)?!1:(a.order=d,mi(t,a),l?.(),c(),!0)},subscribe(p){return s.add(p),()=>{s.delete(p)}},attach(p){let d=p.createElement("style");d.dataset.plugin="dsh-better",d.dataset.pluginCss=_l,d.textContent=Dl,p.head.append(d);let f=p.defaultView?.requestAnimationFrame?.bind(p.defaultView),g=p.defaultView?.cancelAnimationFrame?.bind(p.defaultView),m=f===void 0?0:u,h,y=()=>{let T=n.entriesOfSlot(ft),N=r(p);if(N===void 0||N.length===0){m>0&&f!==void 0&&(m-=1,h=f(()=>y()));return}m=u,h=void 0,Nl(N,Ll(T,a.hidden,N)),Al(N,Tl(T,a,N))},S=n.subscribe(ft,y),x=o(p,y);return l=y,y(),()=>{S(),x(),l=void 0,h!==void 0&&g?.(h),d.remove()}}}}var _l="dsh-better/strip.css",yn="data-dsh-better-tab-hidden",Dl=`${ze} > button[${yn}] { display: none; }`;function Ml(e,n){let t=e.defaultView?.MutationObserver,r=e.documentElement;if(t===void 0||r===void 0)return()=>{};let o=new t(i=>{let a=e.querySelector(ze);Il(i,a!==null&&typeof a=="object"?a:null)&&n()});return o.observe(r,{childList:!0,subtree:!0}),()=>o.disconnect()}var Ae="data-dsh-better-tabs-row",Fl="data-dsh-better-tabs-fixed",Wl="data-dsh-better-tabs-dragging",Hl=`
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
[data-dsh-better-tabs] [data-dsh-better-tabs-row="${ie}"] {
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
`,vi="dsh-better/tabs.css";function Si(e){let n=`style[data-plugin-css=${JSON.stringify(vi)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=vi,t.textContent=Hl,e.head.append(t),()=>t.remove()}function Ei(e){let n;return e.React.createElement("section",{"data-dsh-better-tabs":"",ref:t=>{if(n?.(),n=void 0,t===null)return;let r=()=>{Ci(t,e)};r(),n=e.controller.subscribe(r)}})}function Ci(e,n){let t=e.ownerDocument,{controller:r,copy:o}=n;e.replaceChildren();let i=t.createElement("h2");i.setAttribute("data-dsh-better-tabs-heading",""),i.textContent=o.heading,e.append(i),e.append(Bl(t,o));let a=r.rows(),s=gt(a),l=null,c=!1;for(let u of a)e.append($l(t,n,u,s.get(u.id),{dragStart:()=>{l=u.id,c=!1},dragOver:p=>{l!==null&&(p.preventDefault(),l!==u.id&&Gl(e,l,u.id,Ul(p,mt(e,u.id)))&&(c=!0))},drop:p=>{p.preventDefault()},dragEnd:()=>{l=null,c&&r.setOrder(zl(e)),Ci(e,n)}}));if(a.length===0){let u=t.createElement("p");u.setAttribute("data-dsh-better-tabs-empty",""),u.textContent=o.empty,e.append(u)}}function Bl(e,n){let t=e.createElement("div");t.setAttribute(Ae,ie),t.setAttribute(Fl,""),t.append(Ri(e,1,n.chatLabel));let r=e.createElement("span");return r.setAttribute("data-dsh-better-tabs-note",""),r.textContent=n.chatNote,t.append(r),t}function $l(e,n,t,r,o){let i=e.createElement("label");i.setAttribute(Ae,t.id),i.setAttribute("draggable","true"),i.append(Ri(e,r,t.label));let a=e.createElement("input");return a.setAttribute("data-dsh-better-tabs-check",t.id),a.type="checkbox",a.checked=t.enabled,a.setAttribute("aria-label",n.copy.checkboxLabel(t.label,t.enabled)),a.addEventListener("change",()=>{n.controller.setEnabled(t.id,a.checked)}),i.append(a),i.addEventListener("dragstart",s=>{s.dataTransfer?.setData("text/plain",t.id),i.setAttribute(Wl,""),o.dragStart()}),i.addEventListener("dragover",s=>o.dragOver(s)),i.addEventListener("drop",s=>o.drop(s)),i.addEventListener("dragend",()=>o.dragEnd()),i}function Ri(e,n,t){let r=e.createElement("span");if(r.setAttribute("data-dsh-better-tabs-lead",""),n!==void 0){let i=e.createElement("span");i.setAttribute("data-dsh-better-tabs-pos",""),i.textContent=String(n),r.append(i)}let o=e.createElement("span");return o.setAttribute("data-dsh-better-tabs-name",""),o.textContent=t,r.append(o),r}function mt(e,n){for(let t of e.querySelectorAll(`[${Ae}]`))if(t.getAttribute(Ae)===n)return t;return null}function Gl(e,n,t,r){let o=mt(e,n),i=mt(e,t);if(o===null||i===null)return!1;let a=o.parentElement;if(a===null)return!1;let s=r?i:i.nextSibling;return s===o?!1:(a.insertBefore(o,s),!0)}function Ul(e,n){if(n===null||typeof e.clientY!="number")return!0;let t=n.getBoundingClientRect();return t==null?!0:e.clientY<t.top+t.height/2}function zl(e){let n=[];for(let t of e.querySelectorAll(`[${Ae}]`)){if(t.getAttribute("draggable")!=="true")continue;let r=t.getAttribute(Ae);r!==null&&r!==ie&&n.push(r)}return n}var be="conversation.input.overlay",Li="settings.section",Kl="aliases",Yl=56,Jl="layout",Xl=57,Zl="alias-watcher",Ti=50,Ql="skill-enhancer",ed=Ti+1,ht="conversation.input.model",yt="conversation.input.attachments",nd=-50,td=-60,Ai="command-popup",rd=-100,$="better",od="/better/api/skill-profile",id=5e3,bn=null;function Ii(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){if(o.options.id!==Ai)continue;let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}var Pi={name:"dsh-better",inject:["slots","sessions","commandUi","conversation","locale","modelDirectories","remote","remote.session"],apply(e){let n=globalThis.document;e.effect(()=>e.locale.register($,Mr),"dsh-better: locale"),e.effect(()=>Wr(n),"dsh-better: effort badge stylesheet"),e.effect(()=>vo(n),"dsh-better: compaction count stylesheet"),e.effect(()=>Oo(n),"dsh-better: continue button stylesheet"),e.effect(()=>n===void 0?()=>{}:Zo(n,{translate:kt(e)}),"dsh-better: link address panel"),e.effect(()=>Ho(n),"dsh-better: image attachment stylesheet"),e.effect(()=>Ko(e,{translate:kt(e),currentSessionId:()=>We(e),openPath:d=>yd(e,d)}),"dsh-better: image reference"),e.effect(()=>Mo(n),"dsh-better: settings panel surface"),e.effect(()=>n===void 0?()=>{}:li(e,n),"dsh-better: session title repository");let t=Lt(Pe()),r=kt(e),o={open:!1};e.effect(()=>{let d=Pe(),f=tn(d);e.inject?.(["layout"],h=>{Jr(h,f)});let m=(n===void 0?void 0:Xr({document:n,storage:d}))?.attach();return()=>{m?.()}},"dsh-better: panel width memory"),e.effect(()=>{if(n===void 0||globalThis.window===void 0)return()=>{};let d,f=!1,g=e.inject?.(["layout"],m=>{let h=m.layout;if(h==null||typeof h.openRightbar!="function"||typeof h.closeRightbar!="function")return;let y=uo({layout:h,window:globalThis.window,document:n,storage:Pe(),desktop:globalThis.dshDesktop?.protocolVersion===1}),S=wo({layout:h,document:n,storage:Pe()}),x=()=>{S(),y()};f?x():d=x});return()=>{f=!0,d?.(),d=void 0,typeof g=="function"&&g()}},"dsh-better: right panel presentation"),e.effect(()=>e.slots.inject(jn,()=>e.slots.register({name:jn,id:Co,order:-1,locale:$},So)),"dsh-better: compaction count");let i;e.inject?.(["remote"],d=>{i=d,d.effect(()=>()=>{i=void 0},"dsh-better: schedule remote reader")});let a=()=>{let d=i?.remote?.schedule;return typeof d?.create=="function"?d:void 0},s=()=>{let d=e.locale.bind?.($)?.("continue.taskTitle")?.trim();return d!==void 0&&d!==""?d:"\u7EE7\u7EED\u4EFB\u52A1 / Resume this conversation"};e.effect(()=>e.slots.inject(Vn,()=>wt(e.slots,{name:Vn,id:Ro,order:20,locale:$,inject:(d,...f)=>({submitContinue:g=>di(e,g),get scheduleContinue(){if(a()!==void 0)return(g,m)=>{let h=a();return h===void 0?Promise.reject(new Error("schedule remote unavailable")):Io(h,g,m,s())}},retryAfterSeconds:pd(f[0])})},_o)),"dsh-better: continue button"),e.effect(()=>e.slots.inject(be,()=>{let d={},g=Er({load:bn,native:()=>Ii(e.slots.entries(be),d.component),document:n});return d.component=g,e.slots.register({name:be,id:Ai,priority:rd,locale:$,inject:m=>{let h=cd(e,m);return{popup:ud(e,m),catalog:h?.groups,current:h?.current??null,selectModel:y=>e.modelDirectories?.directoryFor?.(m)?.select?.(y)}}},g)}),"dsh-better: /model provider search"),e.effect(()=>e.slots.inject(ht,()=>{let d={},g=ci({load:bn,native:()=>xt(e.slots.entries(ht),d.component),openPicker:m=>ld(e,m),translate:()=>dd(e),document:n});return d.component=g,e.slots.register({name:ht,priority:nd,locale:$,inject:m=>{let h=e.modelDirectories?.directoryFor?.(m),y=e.locale.resolveText;return{sessionId:m,available:!0,directory:h?.store,load:()=>{h?.load?.()},select:S=>h?.select?.(S),resolveText:S=>mn(y?.bind(e.locale),S),renderSlot:(S,x,T)=>T?.fallback??null}}},g)}),"dsh-better: composer model trigger");let l;e.inject?.(["remote.workspaceFiles"],d=>{l=d["remote.workspaceFiles"],d.effect(()=>()=>{l=void 0},"dsh-better: workspace file reader")}),e.effect(()=>e.slots.inject(yt,()=>{let d={},g=Pr({native:()=>xt(e.slots.entries(yt),d.component),pathOf:fd,reader:()=>l,translate:()=>e.locale.bind?.($)});return d.component=g,e.slots.register({name:yt,priority:td,locale:$,inject:m=>({sessionId:m,readFileDrag:ad(e),phase:()=>sd(e,m)?.getSnapshot().phase})},g)}),"dsh-better: composer attachment selection");let c;e.inject?.(["inputTriggers"],d=>{c=d.inputTriggers,d.effect(()=>()=>{c=void 0},"dsh-better: alias trigger service"),d.effect(()=>d.inputTriggers.registerSource(Ft({config:()=>t.getSnapshot(),translate:r,bareMenuOpen:()=>o.open,routeCommand:(f,g)=>bd(e,g)})),"dsh-better: alias slash source")}),e.effect(()=>e.slots.inject(be,()=>{let d=Gt({store:t,bareMenuOpen:o,inputStoreFor:f=>{let g=e.sessions.scope?.(f);if(!(g===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(g)?.state}catch{return}},controllerFor:f=>{let g=e.sessions.scope?.(f);if(g===void 0)return;let m=Oe(e,"inputTriggers")??c;if(m!==void 0)try{return m.sessionOf(g)}catch{return}}});return wt(e.slots,{name:be,id:Zl,order:Ti,inject:f=>({sessionId:f})},d)}),"dsh-better: alias selector watcher"),e.effect(()=>ur(n),"dsh-better: skill enhancer stylesheet");let u=gd(e);e.effect(()=>e.slots.inject(be,()=>{let d=lr({scopeFor:f=>e.sessions.scope?.(f),inputStoreFor:f=>{let g=e.sessions.scope?.(f);if(!(g===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(g)?.state}catch{return}},actionsFor:f=>{let g=e.sessions.scope?.(f);if(!(g===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(g)}catch{return}},skillNamesFor:u.names,loadProfile:async(f,g)=>md(e,f,g,await u.pathOf(f,g)),loadUsage:(f,g)=>Oi(e,f,g),translate:r,document:n});return wt(e.slots,{name:be,id:Ql,order:ed,inject:f=>({sessionId:f})},d)}),"dsh-better: skill enhancer"),e.effect(()=>e.slots.inject(Li,()=>{let d=n===void 0?void 0:Ht(n),f=Mt({store:t,translate:r}),g=bt(e.slots,{name:Li,id:Kl,order:Yl,label:()=>e.locale.bind?.($)?.("alias.nav")??"Skill aliases",locale:$},f);return()=>{g(),d?.()}}),"dsh-better: alias settings page");let p=xi({ledger:hd(e.slots),storage:Pe()});e.effect(()=>e.slots.inject(pt,()=>{let d=globalThis.document,f=d===void 0?void 0:Si(d),g=bt(e.slots,{name:pt,id:yi,order:55,label:()=>e.locale.bind?.($)?.("tabs.nav")??"Tabs"},()=>{let m=wd(bn);return m===null?null:Ei({React:m,controller:p,copy:kd(e)})});return()=>{g(),f?.()}}),"dsh-better: tab management"),e.effect(()=>p.attach(n),"dsh-better: tab visibility"),e.effect(()=>e.slots.inject("settings.section",()=>{let d=Pe(),f=n===void 0?void 0:oo(n),g=bt(e.slots,{name:"settings.section",id:Jl,order:Xl,label:()=>e.locale.bind?.($)?.("layout.nav")??"Layout",locale:$},()=>ro({float:()=>Re(d),saveFloat:m=>mo(d,m),dismiss:()=>an(d),saveDismiss:m=>fo(d,m),grow:()=>rn(d),saveGrow:m=>Qr(d,m),translate:r}));return()=>{g(),f?.()}}),"dsh-better: layout settings page"),e.inject?.(["shortcuts"],d=>{d.effect(()=>Dr(d.shortcuts,{currentSessionId:()=>We(e),composerMounted:()=>Nr(n),focusComposer:f=>_r(e,f)},()=>e.locale.bind?.($)?.(Fe)??"Focus message input",f=>console.warn(`dsh-better: focus command not registered (${f})`)),"dsh-better: focus composer shortcut")})}};function ad(e){return n=>Oe(e,"fileDrag")?.read?.(n)}function sd(e,n){if(n===void 0)return;let t=e.sessions.scope?.(n);if(!(t===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(t)?.state}catch{return}}function xt(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}function ld(e,n){if(n===void 0)return!1;let t=fi(e.commandUi);if(t===void 0)return!1;let r=e.sessions.scope?.(n);if(r===void 0)return!1;let o=e.commandUi.popupFor?.(r);return o===void 0||typeof o.open!="function"?!1:(o.open("model",t,pi(n),gi()),!0)}function dd(e){return e.locale?.bind?.($)}function ud(e,n){let t=e.sessions.scope?.(n);if(t!==void 0)return e.commandUi.popupFor?.(t)}function cd(e,n){return e.modelDirectories?.directoryFor?.(n)?.store.getSnapshot()}function fd(e){let n=globalThis.__DSH_HOST_PATHS__;if(n?.pathFor===void 0)return"";try{let t=n.pathFor(e);return typeof t=="string"?t:""}catch{return""}}function bt(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function Ie(e){return typeof e=="object"&&e!==null?e:void 0}function pd(e){let n=Ie(e);if(n===void 0)return null;let t=Ie(n.turn)??n,r=Ie(t.end),o=Ie(r?.data),i=Ie(o?.reason),s=Ie(i?.error)?.providerRetryAfterMs;return typeof s!="number"||!Number.isFinite(s)||s<=0?null:ln({reason:{error:{providerRetryAfterMs:s}}})}function wt(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function gd(e){let n=new Map,t=new Map,r=async o=>{let i=n.get(o);if(i!==void 0)return i;let a=t.get(o);if(a!==void 0&&Date.now()-a<id)return;let s=Oe(e,"remote.skills");if(s!==void 0)try{let l=await s.list({sessionId:o});if(!l.ok){t.set(o,Date.now());return}let c=new Map(l.value.skills.map(u=>[u.name,u]));return n.set(o,c),t.delete(o),c}catch{t.set(o,Date.now());return}};return{names:async o=>new Set((await r(o))?.keys()??[]),pathOf:async(o,i)=>(await r(o))?.get(i)?.path}}async function md(e,n,t,r){let o=`?sessionId=${encodeURIComponent(n)}&name=${encodeURIComponent(t)}`+(r===void 0?"":`&path=${encodeURIComponent(r)}`);try{let i=await fetch(`${od}${o}`,{headers:{accept:"application/json"}});return i.ok?await i.json():void 0}catch{return}}function Oi(e,n,t){let r=e.sessions.list??Oe(e,"sessions.list");try{let o=r?.getSnapshot?.(),i=p=>{let f=o?.projectionsBySession?.[p]?.values?.skillUsage;if(typeof f!="object"||f===null)return;let g=f.counts;return typeof g=="object"&&g!==null?g:void 0},a=i(n)?.[t],s=typeof a=="number"&&Number.isFinite(a)?a:0,l=o?.byId?.[n]?.cwd;if(typeof l!="string"||l==="")return{session:s};let c=Object.keys(o?.byId??{}).map(p=>{let d=i(p),f=o?.byId?.[p]?.cwd;return{...typeof f=="string"?{cwd:f}:{},...d===void 0?{}:{usage:d}}}),u=cr(c,l,t);return u===void 0?{session:s}:{session:s,workspace:u}}catch{return{session:0}}}function hd(e){return{entriesOfSlot:n=>(e.entriesOfSlot??e.entries).call(e,n),subscribe:(n,t)=>e.subscribe?.(n,t)??(()=>{})}}function yd(e,n){let t=Oe(e,"sidebarRight");if(t===void 0||typeof t.openResource!="function")return!1;try{return t.openResource(ot(n)),!0}catch{return!1}}function Pe(){try{return globalThis.localStorage}catch{return}}function Oe(e,n){try{return typeof e.get=="function"?e.get(n):e[n]}catch{return}}function bd(e,n){let t=n.session?.sessionId;if(t===void 0)return;let r=e.sessions.scope?.(t);if(r===void 0)return;let o=Oe(e,"inputTriggers");if(o!==void 0)try{let i=o.sessionOf(r),a=e.conversation?.input?.for?.(r)?.state,s=0,l=()=>{let c=a?.getSnapshot();if(!(c===void 0||c.draft.trim()===""||!c.draft.startsWith("/"))){try{let u=c.draft.trimStart().split(/\s/u)[0]??"";if(!u.startsWith("/")||(i.track?.(u,u.length,{tier:"plain"},c.draftRev),i.onSpace?.()===!0))return;i.dismiss?.()}catch{}s+=1,s<4&&setTimeout(l,25)}};setTimeout(l,0)}catch{}}function kt(e){return(n,t)=>{try{return e.locale.bind?.($)?.(n,t)??n}catch{return n}}}function wd(e){if(e===null)return null;try{let n=e("react");if(typeof n!="object"||n===null)return null;let t=n;return typeof t.createElement=="function"?t:null}catch{return null}}function kd(e){let n=e.locale.bind?.($),t=(r,o)=>n?.(r)??o;return{heading:t("tabs.heading","Tabs"),chatLabel:t("tabs.chat","Chat"),chatNote:t("tabs.chatNote","Pinned to the front of the tab bar"),empty:t("tabs.empty","No plugin has registered a conversation tab yet."),checkboxLabel:(r,o)=>t(o?"tabs.hide":"tabs.show","{label}").replace("{label}",r)}}function xd(e){bn=e}var vd=Pi;

    // Hand the loader's `require` to the module's `boot` export before the
    // plugin mounts. Read from `module.exports` rather than the default export:
    // esbuild emits named exports there and the plugin object separately, so the
    // default export alone never carries `boot`.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
