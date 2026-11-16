window.__ModuleLoader__.load({
  id: "dsh-better",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var un=Object.defineProperty;var li=Object.getOwnPropertyDescriptor;var di=Object.getOwnPropertyNames;var ui=Object.prototype.hasOwnProperty;var ci=(e,n)=>{for(var t in n)un(e,t,{get:n[t],enumerable:!0})},fi=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of di(n))!ui.call(e,o)&&o!==t&&un(e,o,{get:()=>n[o],enumerable:!(r=li(n,o))||r.enumerable});return e};var pi=e=>fi(un({},"__esModule",{value:!0}),e);var ql={};ci(ql,{boot:()=>zl,clientPlugin:()=>ai,default:()=>jl,findShadowed:()=>ii,findShadowedSingle:()=>tt,readSkillUsage:()=>si});module.exports=pi(ql);var Ge=require("react");var st="dsh-better.skill-aliases";var fe=Object.freeze({prefix:!0,rows:Object.freeze([])});function gi(e,n){if(e!==void 0)try{e.setItem(st,JSON.stringify({v:1,prefix:n.prefix,rows:n.rows}))}catch{}}function He(e,n){return typeof e=="string"?e:n}function mi(e,n){if(typeof e!="object"||e===null||Array.isArray(e))return;let t=e;if(!(typeof t.keyword!="string"&&typeof t.target!="string"&&typeof t.params!="string"))return{id:He(t.id,`alias-${n}`)||`alias-${n}`,keyword:He(t.keyword,""),target:He(t.target,""),params:He(t.params,"")}}function hi(e){if(typeof e!="object"||e===null||Array.isArray(e))return fe;let n=e,t=typeof n.prefix=="boolean"?n.prefix:fe.prefix,r=Array.isArray(n.rows)?n.rows:[],o=[],i=new Set;for(let[a,s]of r.slice(0,200).entries()){let c=mi(s,a);if(c===void 0)continue;let d=c.id,l=0;for(;i.has(d);)l+=1,d=`alias-${a}-${l}`;i.add(d),o.push({...c,id:d})}return{prefix:t,rows:o}}function yi(e){if(e===void 0)return fe;let n;try{n=e.getItem(st)}catch{return fe}if(n===null||n==="")return fe;try{return hi(JSON.parse(n))}catch{return fe}}function bi(){let e=globalThis.crypto;return e?.randomUUID!==void 0?e.randomUUID():`alias-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function lt(e,n=bi){let t=yi(e),r=new Set,o=i=>{t=i;for(let a of[...r])try{a()}catch(s){console.error("[dsh-better] alias store listener failed:",s)}gi(e,i)};return{getSnapshot:()=>t,subscribe(i){return r.add(i),()=>{r.delete(i)}},setPrefix(i){t.prefix!==i&&o({...t,prefix:i})},addRow(){let i=n();return o({...t,rows:[...t.rows,{id:i,keyword:"",target:"",params:""}]}),i},updateRow(i,a){let s=!1,c=t.rows.map(d=>{if(d.id!==i)return d;let l={...d,...a,id:d.id};return s=l.keyword!==d.keyword||l.target!==d.target||l.params!==d.params,l});s&&o({...t,rows:c})},removeRow(i){let a=t.rows.filter(s=>s.id!==i);a.length!==t.rows.length&&o({...t,rows:a})}}}function dt(e){return e.keyword.trim()!==""&&e.target.trim()!==""}function ut(e){return e.keyword.trim().replace(/^\/+/,"").toLowerCase()}function ct(e,n){let t=n.trim().replace(/^\/+/,"").toLowerCase();return t===""?[]:e.rows.filter(r=>dt(r)&&ut(r)===t)}function ft(e,n,t=!1){let r=n.trim().replace(/^\/+/,"").toLowerCase(),o=e.rows.filter(dt);if(r==="")return t?o:[];let i=[],a=[],s=[];for(let c of o){let d=ut(c);d===r?i.push(c):d.startsWith(r)?a.push(c):d.includes(r)&&s.push(c)}return[...i,...a,...s]}function pt(e){let n=e.target.trim().replace(/^\/+/,"");if(n==="")return"";let t=e.params.trim();return t===""?`/${n} `:`/${n} ${t} `}function gt(e,n){let t=/^\/([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=ct(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function mt(e,n){let t=/^([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=ct(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function ht(e){if(e.keyword.trim()==="")return"keyword";if(e.target.trim()==="")return"target";if(/\s/.test(e.keyword.trim()))return"keyword"}var I=require("react/jsx-runtime");function wi(e){let{row:n,store:t,t:r}=e,o=ht(n);return(0,I.jsxs)("tr",{"data-testid":"alias-row","data-row-id":n.id,"data-incomplete":o===void 0?void 0:"",children:[(0,I.jsx)("td",{children:(0,I.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-keyword",value:n.keyword,placeholder:"wf",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.keyword"),ref:i=>{i!==null&&e.focus&&(i.focus(),e.clearFocus())},onChange:i=>t.updateRow(n.id,{keyword:i.target.value})})}),(0,I.jsx)("td",{children:(0,I.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-target",value:n.target,placeholder:"flow-workflow",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.target"),onChange:i=>t.updateRow(n.id,{target:i.target.value})})}),(0,I.jsx)("td",{children:(0,I.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-params",value:n.params,placeholder:r("alias.table.paramsPlaceholder"),spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.params"),onChange:i=>t.updateRow(n.id,{params:i.target.value})})}),(0,I.jsx)("td",{className:"dsh-better-alias-actions",children:(0,I.jsx)("button",{type:"button",className:"dsh-better-alias-delete","data-testid":"alias-remove","aria-label":r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),title:r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),onClick:()=>t.removeRow(n.id),children:"\xD7"})})]})}function yt(e){function n(){let t=(0,Ge.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),{translate:r}=e,o=(0,Ge.useRef)(null),i=()=>{o.current=e.store.addRow()};return(0,I.jsxs)("section",{className:"dsh-better-alias-page","data-testid":"alias-page",children:[(0,I.jsx)("h2",{className:"dsh-better-alias-heading",children:r("alias.heading")}),(0,I.jsxs)("label",{className:"dsh-better-alias-prefix",children:[(0,I.jsxs)("span",{children:[(0,I.jsx)("span",{className:"dsh-better-alias-prefix-title",children:r("alias.prefix.title")}),(0,I.jsx)("span",{className:"dsh-better-alias-prefix-hint",children:r(t.prefix?"alias.prefix.on":"alias.prefix.off")})]}),(0,I.jsx)("input",{type:"checkbox","data-testid":"alias-prefix",checked:t.prefix,"aria-label":r("alias.prefix.title"),onChange:a=>e.store.setPrefix(a.target.checked)})]}),(0,I.jsxs)("div",{className:"dsh-better-alias-table-wrap",children:[(0,I.jsxs)("table",{className:"dsh-better-alias-table",children:[(0,I.jsx)("thead",{children:(0,I.jsxs)("tr",{children:[(0,I.jsx)("th",{scope:"col",children:r("alias.table.keyword")}),(0,I.jsx)("th",{scope:"col",children:r("alias.table.target")}),(0,I.jsx)("th",{scope:"col",children:r("alias.table.params")}),(0,I.jsx)("th",{scope:"col","aria-label":r("alias.table.actions")})]})}),(0,I.jsx)("tbody",{children:t.rows.map(a=>(0,I.jsx)(wi,{row:a,store:e.store,t:r,focus:o.current===a.id,clearFocus:()=>{o.current=null}},a.id))})]}),t.rows.length===0?(0,I.jsx)("p",{className:"dsh-better-alias-empty","data-testid":"alias-empty",children:r("alias.empty")}):null]}),(0,I.jsx)("button",{type:"button",className:"dsh-better-alias-add","data-testid":"alias-add",onClick:i,children:r("alias.add")}),(0,I.jsx)("p",{className:"dsh-better-alias-footnote",children:r("alias.footnote")})]})}return n}var cn="alias",ki="/",xi=-1;function vi(e,n){let t=e.target.trim().replace(/^\/+/,""),r=e.keyword.trim(),o=e.params.trim();return{name:t,label:r,...o===""?{}:{description:n("alias.menu.params",{value:o})},section:n("alias.menu.section"),value:e.id}}function bt(e){return{trigger:ki,name:cn,order:xi,async candidates(n,t){if(t.position!=="leading")return[];let r=e.config();return!r.prefix&&e.bareMenuOpen?.()!==!0?[]:ft(r,t.query,!0).map(o=>vi(o,e.translate))},onPick(n){let t=e.config().rows.find(i=>i.id===n.candidate.value);if(t===void 0)return;let r=t.target.trim().replace(/^\/+/,"");r!==""&&e.routeCommand?.(r,n);let o=pt(t);return o===""?void 0:{text:o}}}}var wt="dsh-better/aliases.css",Si=`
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
`;function kt(e){let n=`style[data-plugin-css=${JSON.stringify(wt)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=wt,t.textContent=Si,e.head.append(t),()=>t.remove()}var ae=require("react");var xt={draft:"",draftRev:-1,phase:"plain"};function St(e){return function(t){let r=(0,ae.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),o=t.sessionId===void 0?void 0:e.inputStoreFor(t.sessionId),i=t.sessionId===void 0?void 0:e.controllerFor(t.sessionId),a=(0,ae.useSyncExternalStore)(c=>o===void 0?()=>{}:o.subscribe(c),()=>o===void 0?xt:o.getSnapshot(),()=>o===void 0?xt:o.getSnapshot()),s=(0,ae.useRef)(null);return(0,ae.useEffect)(()=>{let c=t.sessionId;if(c===void 0||a.phase!=="plain"||i===void 0)return;let d=i.menu.getSnapshot().open;if(d&&s.current===null)return;let l=fn(r,a.draft);if(d){let f=s.current;if(f!==null&&(f.draftRev!==a.draftRev||f.spanEnd!==(l?.end??-1))){let p=setTimeout(()=>{let g=o?.getSnapshot()??a,b=e.controllerFor(c);if(b===void 0||g.phase!=="plain")return;s.current=null,b.dismiss();let m=fn(e.store.getSnapshot(),g.draft);m!==void 0&&(e.bareMenuOpen.open=!0,vt(b,m,g.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:g.draftRev,spanEnd:m.end})},80);return()=>clearTimeout(p)}return}if(s.current=null,l===void 0)return;let u=setTimeout(()=>{let f=o?.getSnapshot()??a,p=e.controllerFor(c);if(p===void 0||f.phase!=="plain"||p.menu.getSnapshot().open)return;let g=fn(e.store.getSnapshot(),f.draft);g!==void 0&&(e.bareMenuOpen.open=!0,vt(p,g,f.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:f.draftRev,spanEnd:g.end})},80);return()=>clearTimeout(u)},[r,a.draft,a.draftRev,a.phase,i,o,t.sessionId]),null}}function fn(e,n){return e.prefix?gt(e,n):mt(e,n)}function vt(e,n,t){e.toggleSource(cn,{trigger:"/",query:n.query,quoted:!1,position:"leading",span:{start:n.start,end:n.end,draftRev:t}})}function te(e){return e!==void 0&&e!=="plain"}var L=require("react");var Ei="[a-z0-9]+(?:-[a-z0-9]+)*",Ri=new RegExp(`^/(${Ei})(?=\\s|$)`,"u");function pe(e,n){let t=Ri.exec(e);if(t===null)return;let r=t[1]??"";if(n(r))return{name:r,start:0,end:1+r.length}}function Et(e,n,t){return e===void 0||!Number.isInteger(t)||t<e.end||t>n.length||t!==n.length?!1:/^[ \t]*$/u.test(n.slice(e.end,t))}var pn=/\s/u;function Ci(e){let n=[],t=0;for(;t<e.length;){for(;t<e.length&&pn.test(e.charAt(t));)t+=1;let r=t;for(;t<e.length&&!pn.test(e.charAt(t));)t+=1;t>r&&n.push({text:e.slice(r,t),start:r})}return n}function Rt(e,n,t){if(e==="")return;let r=pe(e,n);if(r===void 0||t.length===0)return;let i=Ci(e).slice(1);if(i.length===0)return;let a=pn.test(e.charAt(e.length-1)),s=a?i[i.length-1]:i[i.length-2],c=a?void 0:i[i.length-1];if(s===void 0)return;let d=t.find(u=>u.slot===s.text);if(d===void 0)return;if(c===void 0)return{name:r.name,slot:d.slot,query:"",start:e.length};let l=c.text;if(!l.startsWith("--"))return{name:r.name,slot:d.slot,query:l,start:c.start}}function Li(e,n){let t=e.slug.toLowerCase();if(t.startsWith(n))return 0;if(t.includes(n))return 1;if(e.summary.toLowerCase().includes(n))return 2}function Le(e,n){let t=n.trim().toLowerCase();if(t==="")return e;let r=[];for(let o of e){let i=Li(o,t);i!==void 0&&r.push({entry:o,tier:i})}return r.sort((o,i)=>o.tier-i.tier),r.map(o=>o.entry)}function Ct(e,n){let t=n.trim().toLowerCase();if(t==="")return[];let r=e.toLowerCase(),o=[],i=0;for(;i<=r.length-t.length;){let a=r.indexOf(t,i);if(a===-1)break;o.push({start:a,end:a+t.length}),i=a+t.length}return o}function Lt(e,n,t,r){return e!=="Enter"&&e!=="Tab"&&e!=="ArrowUp"&&e!=="ArrowDown"||r||Le(n,t).length===0?"pass":e==="Enter"||e==="Tab"?"insert":"move"}function gn(e){return`${e.trimEnd()} `}var Ti=/\s/u;function At(e,n){let t=pe(e,n);if(t===void 0)return;let r=e.length-1;for(;r>=0&&!Ti.test(e.charAt(r));)r-=1;let o=r+1,i=e.slice(o);if(!(i.length<2||!i.startsWith("--")))return{name:t.name,query:i,start:o}}function It(e,n){let t=n.slice(2).toLowerCase();return e.filter(r=>r.flag.startsWith("--")?r.flag.slice(2).toLowerCase().startsWith(t):!1)}function Tt(e,n){let t=0;for(let r of n){let o=r.offset+r.length;if(e>=r.offset&&e<o)return;o<=e&&(t+=r.length-1)}return e-t}function $e(e,n,t,r){let o=Tt(t.start,n);if(o===void 0)return;let i=Tt(e.length,n);if(i!==void 0)return{start:o,end:i,draftRev:r}}function Pt(e){return`${e} `}function Ai(e){let n=e.occurrences;if(!Array.isArray(n))return[];let t=[];for(let r of n){if(typeof r!="object"||r===null)continue;let o=r;typeof o.offset!="number"||typeof o.length!="number"||t.push({offset:o.offset,length:o.length})}return t}var Ii=/^\/([a-z0-9]+(?:-[a-z0-9]+)*)[ \t]*$/u,Pi=400,Ot=200,Nt=6,Oi=240,_t={draft:"",draftRev:-1,phase:"plain"};function Ni(e,n){return`${e!==""&&!/\s$/u.test(e)?" ":""}${n} `}function Bt(e){return e===void 0?void 0:Ii.exec(e)?.[1]}function _i(e){return e===void 0?[]:e.split(`
`).map(n=>n.trim()).filter(n=>n!=="")}var yn=240,bn=640;function Ht(e){return!Number.isFinite(e)||e<=0?bn:Math.max(yn,Math.min(bn,e-24))}function Di(e,n){let t=Ht(n),r=Number.isFinite(e)&&e>0?e:0,o=r===0?yn:r<=80?320:r<200?480:bn;return Math.min(Math.max(o,yn),t)}function Gt(e,n,t,r){if(!Number.isFinite(t)||t<=0)return e;let o=t-n-r;return Math.max(r,Math.min(e,Math.max(r,o)))}function Mi(e,n,t){if(t<=0||typeof e.createRange!="function")return;let r=e.createRange(),o=t,i=!1,a=c=>{for(let d of Array.from(c.childNodes)){if(d.nodeType===3){let l=d.textContent??"",u=Math.min(o,l.length);if(u<=0)continue;if(i||(r.setStart(d,0),i=!0),r.setEnd(d,u),o-=u,o<=0)return!0;continue}if(a(d))return!0}return!1};if(!a(n)||o>0)return;let s=r.getBoundingClientRect();if(!(s.width===0&&s.height===0))return{left:s.left,right:s.right,top:s.top,bottom:s.bottom}}function Dt(e,n){let t=e.querySelectorAll("[data-composer-text-ref]");for(let r of t){if(Bt(r.textContent??"")!==n)continue;let o=Mi(e,r,n.length+1);if(o!==void 0)return o;let i=r.getBoundingClientRect();return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}}function je(e){return e.defaultView?.innerWidth??0}function $t(e,n,t,r){let o=e.top-r,i=Number.isFinite(t)&&t>0?t:0;return i===0||i<=o?{left:e.left,top:0,anchor:"above"}:{left:e.left,top:e.bottom+r,anchor:"below"}}function ze(e){return e.defaultView?.innerHeight??0}function Mt(e){let n=typeof e.getSelection=="function"?e.getSelection():null,t=n?.anchorNode;if(t!=null){let s=(t.nodeType===1?t:t.parentElement)?.closest("[data-composer-text-ref]");if(s!=null){let c=n?.getRangeAt===void 0||n.rangeCount===0?void 0:n.getRangeAt(0).getBoundingClientRect();if(c!==void 0&&c.height>0)return{left:c.left,right:c.left,top:c.top,bottom:c.bottom}}}let r=e.querySelectorAll("[data-composer-text-ref]"),o=r[r.length-1];if(o===void 0)return;let i=o.getBoundingClientRect();if(!(i.width===0&&i.height===0))return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}function Fi(e,n,t){if(n<=0)return;if(e===void 0)return 0;let r=Math.min(e,n-1);return t==="up"?Math.max(0,r-1):Math.min(n-1,r+1)}function mn(e,n){if(!(n<=0))return e===void 0||e<0?0:Math.min(e,n-1)}function Ft(e,n,t,r){let o=Ct(t,r);if(o.length===0){n.append(e.createTextNode(t));return}let i=0;for(let a of o){a.start>i&&n.append(e.createTextNode(t.slice(i,a.start)));let s=e.createElement("mark");s.className="dsh-better-skill-catalog-mark",s.textContent=t.slice(a.start,a.end),n.append(s),i=a.end}i<t.length&&n.append(e.createTextNode(t.slice(i)))}function Wi(e,n){let t=e.createElement("div");t.className="dsh-better-skill-catalog";let r=e.createElement("div");return r.className="dsh-better-skill-catalog-title",r.textContent=`/${n.name} ${n.slot}`,t.append(r),n.getActions()?.insertText!==void 0&&n.entries.forEach((o,i)=>{t.append(Bi(e,n,o,i===n.selected))}),t.style.width=`${wn(e)}px`,t}function Bi(e,n,t,r){let o=e.createElement("button");o.type="button",o.className=r?"dsh-better-skill-catalog-row dsh-better-skill-catalog-selected":"dsh-better-skill-catalog-row",o.addEventListener("pointerdown",s=>s.preventDefault());let i=e.createElement("span");i.className="dsh-better-skill-catalog-slug",Ft(e,i,t.slug,n.match.query),o.append(i);let a=e.createElement("span");return a.className="dsh-better-skill-catalog-summary",Ft(e,a,t.summary,n.match.query),o.append(a),o.addEventListener("click",()=>{let s=n.getActions(),c=s?.captureInsertion?.();if(s?.insertText===void 0||c===void 0)return;let d=$e(n.getDraft(),n.getOccurrences(),n.match,c.draftRev);d!==void 0&&s.insertText(gn(t.slug),d)}),o}function Hi(e,n){let t=e.createElement("div");t.className="dsh-better-skill-params";let r=e.createElement("div");if(r.className="dsh-better-skill-params-title",r.textContent=`/${n.name}`,t.append(r),n.getActions()?.insertText!==void 0)for(let o of n.params)t.append(Gi(e,n,o.flag,o.detail));return t.style.width=`${wn(e)}px`,t}function wn(e){return Math.min(320,Ht(je(e)))}function Wt(e,n,t){if(t===void 0)return;let r=4,o=je(e),i=wn(e);n.style.width=`${i}px`;let a=$t(t,ze(e),n.offsetHeight,r);n.style.left=`${Gt(a.left,i,o,12)}px`,a.anchor==="above"?(n.style.bottom=`${ze(e)-t.top+r}px`,n.style.top=""):(n.style.top=`${a.top}px`,n.style.bottom="")}function Gi(e,n,t,r){let o=e.createElement("button");o.type="button",o.className="dsh-better-skill-panel-param",o.addEventListener("pointerdown",a=>a.preventDefault());let i=e.createElement("span");if(i.className="dsh-better-skill-panel-param-flag",i.textContent=t,o.append(i),r!==""){let a=e.createElement("span");a.className="dsh-better-skill-panel-param-detail",a.textContent=r,o.append(a)}return o.addEventListener("click",()=>{let a=n.getActions(),s=a?.captureInsertion?.();if(a?.insertText===void 0||s===void 0)return;let c=$e(n.getDraft(),n.getOccurrences(),n.match,s.draftRev);c!==void 0&&a.insertText(Pt(t),c)}),o}function zt(e){return function(t){let r=e.document??globalThis.document,o=t.sessionId,i=o===void 0?void 0:e.inputStoreFor(o),a=t.useInput,s=a===void 0?void 0:a(w=>w.draft),c=a===void 0?void 0:a(w=>w.phase),d=a===void 0?void 0:a(w=>w.occurrences),l=(0,L.useSyncExternalStore)(w=>i===void 0?()=>{}:i.subscribe(w),()=>i===void 0?_t:i.getSnapshot(),()=>i===void 0?_t:i.getSnapshot()),u=s??l.draft,f=c??l.phase,[p,g]=(0,L.useState)(()=>new Set),[b,m]=(0,L.useState)(void 0),[h,R]=(0,L.useState)(void 0),[S,C]=(0,L.useState)(void 0),[N,H]=(0,L.useState)(void 0),[v,E]=(0,L.useState)(void 0),[y,O]=(0,L.useState)(void 0),[_,F]=(0,L.useState)(void 0),[G,V]=(0,L.useState)(void 0),[D,z]=(0,L.useState)(void 0);(0,L.useEffect)(()=>{if(o===void 0)return;let w=!0;return e.skillNamesFor(o).then(x=>{w&&g(x)},()=>{w&&g(new Set)}),()=>{w=!1}},[o]);let ce=pe(u,w=>p.has(w)),ee=Et(ce,u,u.length)&&!te(f)?ce?.name:void 0,k=At(u,w=>p.has(w)),T=k!==void 0&&!te(f)&&v!==u,A=Rt(u,w=>p.has(w),b?.assists??[]),X=b?.catalogs?.workflows??[],ne=A!==void 0&&X.length>0&&!te(f)&&_!==u&&!T,an=ce?.name??h;(0,L.useEffect)(()=>{if(o===void 0||an===void 0){m(void 0);return}let w=!0;return e.loadProfile(o,an).then(x=>{w&&m(x)},()=>{w&&m(void 0)}),()=>{w=!1}},[o,an]),(0,L.useEffect)(()=>{if(r===void 0||ee===void 0){C(void 0);return}let w=()=>C(Dt(r,ee));w();let x=r.defaultView;return x?.addEventListener("resize",w),()=>x?.removeEventListener("resize",w)},[r,ee,u]);let Ee=(0,L.useRef)(null),ie=(0,L.useRef)(null),Fe=()=>{Ee.current!==null&&clearTimeout(Ee.current),Ee.current=null},Re=()=>{ie.current!==null&&clearTimeout(ie.current),ie.current=null};(0,L.useEffect)(()=>{if(r===void 0||o===void 0)return;let w=j=>{let $=j.target;if(!($ instanceof r.defaultView.Element))return;let Be=$.closest("[data-composer-text-ref]");if(Be===null)return;let Z=Bt(Be.textContent??"");Z!==void 0&&(Re(),Fe(),Ee.current=setTimeout(()=>{Ee.current=null,R(Z),C(Dt(r,Z)),H(e.loadUsage(o,Z))},Pi))},x=j=>{let $=j.target;$ instanceof r.defaultView.Element&&$.closest("[data-composer-text-ref]")!==null&&(Fe(),Re(),ie.current=setTimeout(()=>{ie.current=null,R(void 0)},Ot))};return r.addEventListener("pointerover",w,!0),r.addEventListener("pointerout",x,!0),()=>{Fe(),Re(),r.removeEventListener("pointerover",w,!0),r.removeEventListener("pointerout",x,!0)}},[r,o]),(0,L.useEffect)(()=>{if(r===void 0||h===void 0)return;let w=x=>{x.key==="Escape"&&R(void 0)};return r.addEventListener("keydown",w),()=>r.removeEventListener("keydown",w)},[r,h]);let J=(0,L.useRef)(u);J.current=u;let Ce=(0,L.useRef)(void 0);Ce.current=t.inputActions??(o===void 0?void 0:e.actionsFor(o));let We=(0,L.useRef)([]);We.current=Ai({draft:u,draftRev:l.draftRev,phase:f,occurrences:d??l.occurrences});let sn=(0,L.useRef)(void 0),ln=(0,L.useRef)(void 0);return(0,L.useEffect)(()=>{if(r===void 0||ee===void 0||S===void 0)return;let w=_i(b?.argumentHint);if(w.length===0)return;let x=$i(r,S,w);return r.body.append(x),()=>x.remove()},[r,ee,S,b]),(0,L.useEffect)(()=>{if(r===void 0||h===void 0||T)return;let w=zi(r,e,{name:h,profile:b,usage:N,box:S,sessionId:o,getActions:()=>Ce.current,getDraft:()=>J.current,onEnter:Re,onLeave:()=>{Fe(),Re(),ie.current=setTimeout(()=>{ie.current=null,R(void 0)},Ot)}});return r.body.append(w),()=>w.remove()},[r,h,b,N,S,o,T]),(0,L.useEffect)(()=>{if(r===void 0||!T){O(void 0);return}let w=()=>O(Mt(r));w();let x=r.defaultView;return x?.addEventListener("resize",w),()=>x?.removeEventListener("resize",w)},[r,T,u]),(0,L.useEffect)(()=>{if(r===void 0||!T||k===void 0)return;let w=It(b?.params??[],k.query);if(w.length===0)return;let x=Hi(r,{name:k.name,match:k,params:w,getActions:()=>Ce.current,getDraft:()=>J.current,getOccurrences:()=>We.current});return sn.current=x,r.body.append(x),Wt(r,x,y),()=>{sn.current=void 0,x.remove()}},[r,T,k,b,y]),(0,L.useEffect)(()=>{if(r===void 0||!T)return;let w=x=>{x.key==="Escape"&&E(J.current)};return r.addEventListener("keydown",w),()=>r.removeEventListener("keydown",w)},[r,T]),(0,L.useEffect)(()=>{if(r===void 0||!T)return;let w=x=>{let j=sn.current,$=x.target;j!==void 0&&$ instanceof Node&&j.contains($)||E(J.current)};return r.addEventListener("pointerdown",w,!0),()=>r.removeEventListener("pointerdown",w,!0)},[r,T]),(0,L.useEffect)(()=>{if(r===void 0||!ne){V(void 0);return}let w=()=>V(Mt(r));w();let x=r.defaultView;return x?.addEventListener("resize",w),()=>x?.removeEventListener("resize",w)},[r,ne,u]),(0,L.useEffect)(()=>{z(void 0)},[A?.query]),(0,L.useEffect)(()=>{if(r===void 0||!ne||A===void 0)return;let w=Le(X,A.query);if(w.length===0)return;let x=Wi(r,{name:A.name,slot:A.slot,match:A,entries:w,selected:mn(D,w.length)??0,getActions:()=>Ce.current,getDraft:()=>J.current,getOccurrences:()=>We.current});return ln.current=x,r.body.append(x),Wt(r,x,G),()=>{ln.current=void 0,x.remove()}},[r,ne,A,X,D,G]),(0,L.useEffect)(()=>{if(r===void 0||!ne)return;let w=x=>{if(x.key==="Escape"){F(J.current);return}if(x.key!=="ArrowUp"&&x.key!=="ArrowDown"&&x.key!=="Enter"&&x.key!=="Tab"||x.key==="Tab"&&x.shiftKey)return;let j=Lt(x.key,X,A?.query??"",x.isComposing);if(j==="pass")return;if(x.preventDefault(),x.stopPropagation(),j==="insert"){let Z=Le(X,A?.query??""),rt=mn(D,Z.length),ot=rt===void 0?void 0:Z[rt];if(ot===void 0||A===void 0)return;let dn=Ce.current,it=dn?.captureInsertion?.();if(dn?.insertText===void 0||it===void 0)return;let at=$e(J.current,We.current,A,it.draftRev);if(at===void 0)return;dn.insertText(gn(ot.slug),at);return}let $=Le(X,A?.query??"").length,Be=x.key==="ArrowUp"?"up":"down";z(Z=>Fi(mn(Z,$),$,Be))};return r.addEventListener("keydown",w,!0),()=>r.removeEventListener("keydown",w,!0)},[r,ne,A,X,D]),(0,L.useEffect)(()=>{if(r===void 0||!ne)return;let w=x=>{let j=ln.current,$=x.target;j!==void 0&&$ instanceof Node&&j.contains($)||F(J.current)};return r.addEventListener("pointerdown",w,!0),()=>r.removeEventListener("pointerdown",w,!0)},[r,ne]),null}}function $i(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-hint",r.textContent=t.join(`
`);let o=n.right+Nt>je(e)-Oi;return r.style.left=`${o?n.left:n.right+Nt}px`,r.style.top=`${o?n.bottom+2:n.top}px`,r}function zi(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-panel",r.addEventListener("pointerenter",t.onEnter),r.addEventListener("pointerleave",t.onLeave);let o=e.createElement("div");o.className="dsh-better-skill-panel-title",o.textContent=`/${t.name}`,r.append(o);let i=t.profile?.description;if(i!==void 0&&i!==""){let l=e.createElement("div");l.className="dsh-better-skill-panel-desc",l.textContent=i,l.title=i,r.append(l)}let a=t.profile?.metadata??{},s=Object.keys(a);if(s.length>0){let l=e.createElement("div");l.className="dsh-better-skill-panel-section",l.append(hn(e,n.translate("skill.metadata")));for(let u of s){let f=e.createElement("div");f.textContent=`${u}: ${a[u]??""}`,l.append(f)}r.append(l)}let c=t.profile?.path;if(c!==void 0&&c!==""){r.append(hn(e,n.translate("skill.path")));let l=e.createElement("div");l.className="dsh-better-skill-panel-path",l.textContent=c,r.append(l)}if(t.usage!==void 0){let l=e.createElement("div");l.className="dsh-better-skill-panel-counts",l.textContent=`${n.translate("skill.usage.session")} ${t.usage.session}`,t.usage.workspace!==void 0&&(l.textContent+=` \xB7 ${n.translate("skill.usage.workspace")} ${t.usage.workspace}`),r.append(l)}let d=t.profile?.params??[];if(d.length>0&&t.getActions()?.insertText!==void 0){r.append(hn(e,n.translate("skill.params")));for(let l of d)r.append(ji(e,n,t,l.flag,l.detail))}{let u=je(e),f=Di(i?.length??0,u);if(r.style.width=`${f}px`,t.box!==void 0){let p=$t(t.box,ze(e),r.offsetHeight,4);r.style.left=`${Gt(p.left,f,u,12)}px`,p.anchor==="above"?(r.style.bottom=`${ze(e)-t.box.top+4}px`,r.style.top=""):(r.style.top=`${p.top}px`,r.style.bottom="")}}return r}function hn(e,n){let t=e.createElement("div");return t.className="dsh-better-skill-panel-label",t.textContent=n,t}function ji(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className="dsh-better-skill-panel-param",i.title=n.translate("skill.hint.insert"),i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=r,i.append(a),o!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=o,i.append(s)}return i.addEventListener("click",()=>{let s=t.getActions();if(s?.insertText===void 0||s.captureInsertion===void 0)return;let c=s.captureInsertion();s.insertText(Ni(t.getDraft(),r),c)}),i}var jt="dsh-better/skill-enhancer.css",qi=`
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
`;function qt(e){if(e===void 0)return()=>{};let n=`style[data-plugin-css=${JSON.stringify(jt)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=jt,t.textContent=qi,e.head.append(t),()=>t.remove()}function Ut(e,n,t){if(n===void 0||n===""||e.length===0)return;let r=0;for(let o of e){if(o.cwd!==n)continue;let i=o.usage?.[t];typeof i=="number"&&Number.isFinite(i)&&(r+=i)}return r}var P=require("react");var Ui="@deepseek-ai/dsh-client-ui-commands/PopupSelectView.module.css";function Vt(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${Ui}"]`)?.textContent??"",r=i=>new RegExp(`\\.(\\w+_${i})\\{`,"u").exec(t)?.[1],o={badges:"dshBetter_badges",badgeChip:"dshBetter_badgeChip",badgeChipOn:"dshBetter_badgeChipOn",card:r("card"),viewport:r("viewport"),row:r("row"),rowActive:r("rowActive"),label:r("label"),labelText:r("labelText"),badge:r("badge"),detail:r("detail"),check:r("check"),status:r("status"),search:r("search"),error:r("error"),errorText:r("errorText"),retry:r("retry")};for(let[i,a]of Object.entries(o))if(!(i==="badges"||i==="badgeChip"||i==="badgeChipOn")&&a===void 0)return;return o}function kn(e,n){for(let t of e)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return r.reasoning}}function Kt(e,n){let t=kn(e,n)?.efforts;return t===void 0?[]:[...t]}function Yt(e,n){if(e.length===0)return;let t=r=>r!==void 0&&e.some(o=>o.id===r);return t(n.remembered)?n.remembered:n.isCurrent&&t(n.currentEffort)?n.currentEffort:t(n.defaultEffort)?n.defaultEffort:e[0]?.id}function Vi(e){return e.length>1}function Xt(e){return Vi(e)?e:[]}var K=require("react/jsx-runtime");function qe(e){let n=e.group?.name;if(n===void 0)return;let t=`${n}/`,r=e.id.startsWith(t)?e.id.slice(t.length):e.id;return{provider:n,model:r}}function Ki(e,n){let t=qe(e);return Xt(t===void 0?[]:Kt(n??[],t))}function Jt({option:e,active:n,catalog:t,pointed:r,classes:o,primitives:i,onChoose:a,onPickEffort:s,onHover:c,t:d}){let l=Ki(e,t),u=i.IconCheckOutlineRegular;return(0,K.jsxs)("div",{role:"option","aria-selected":n,"aria-label":e.badge===void 0?void 0:`${e.label} ${e.badge}`,className:n?`${o.row} ${o.rowActive}`:o.row,onClick:a,onMouseEnter:c,children:[(0,K.jsxs)("span",{className:o.label,children:[(0,K.jsx)("span",{className:o.labelText,children:e.label}),e.badge!==void 0&&(0,K.jsx)("sup",{className:o.badge,children:e.badge})]}),e.detail!==void 0&&(0,K.jsx)("span",{className:o.detail,children:e.detail}),l.length>0&&(0,K.jsx)("span",{className:o.badges,role:"group","aria-label":d?.("listbox.aria")??"",children:l.map(f=>(0,K.jsx)("button",{type:"button",className:f.id===r?`${o.badgeChip} ${o.badgeChipOn}`:o.badgeChip,title:f.description??f.name,onClick:p=>{p.stopPropagation(),s(f.id)},children:f.name},f.id))}),e.active===!0&&l.length===0&&(0,K.jsx)("span",{className:o.check,children:u===void 0?null:(0,K.jsx)(u,{})})]})}function Ue(e){let n=new Map;for(let t of e){let r=t.group?.name,o=n.get(r);o!==void 0?o.rows.push(t):n.set(r,{group:t.group,rows:[t]})}return[...n.values()]}function Ve(e){let n=Ue(e);return n.some(t=>t.group!==void 0)?n.flatMap(t=>t.rows):[...e]}function Zt(e,n,t){return t===void 0?e.filter(r=>r.label.toLowerCase().includes(n)):Ue(e).flatMap(r=>t(r.rows.map(o=>({name:o.label,option:o})),n).map(o=>o.option))}var xn=new WeakSet;async function Qt(e,n){let t=e.binding,r=e.state.getSnapshot();if(t===null||r.submitting||xn.has(e))return;xn.add(e);let o=!1;e.state.set?.({...r,submitting:!0,confirming:null,acknowledged:!1,error:null});try{let i=n();if(i===void 0)return;await i,t!==null&&e.binding===t&&e.deps?.consume?.(t.segment)}catch(i){console.error("[dsh-better] /model direct selection failed:",i),o=!0,e.binding===t&&e.state.set?.({...e.state.getSnapshot(),submitting:!1,error:Yi(i)})}finally{xn.delete(e),!o&&e.binding===t&&e.dismiss({focusComposer:!0})}}function Yi(e){return e instanceof Error?e.message:String(e)}var Xi="@deepseek-ai/dsh-client-ui-primitives";function Ke(e){if(e===null)return{};let n;try{n=e(Xi)}catch{return{}}if(n===null||typeof n!="object")return{};let t=n,r=m=>typeof m=="function"||typeof m=="object"&&m!==null,o=m=>{let h=t[m];return r(h)?h:void 0},i=m=>{let h=t[m];return typeof h=="function"?h:void 0},a={},s=o("MenuSurface");s!==void 0&&(a.MenuSurface=s);let c=o("MenuGroup");c!==void 0&&(a.MenuGroup=c);let d=o("IconCheckOutlineRegular");d!==void 0&&(a.IconCheckOutlineRegular=d);let l=o("IconDataOutlineRegular");l!==void 0&&(a.IconDataOutlineRegular=l);let u=o("IconChevronDownOutlineRegular");u!==void 0&&(a.IconChevronDownOutlineRegular=u);let f=o("Tag");f!==void 0&&(a.Tag=f);let p=i("useAnchoredMaxHeight");p!==void 0&&(a.useAnchoredMaxHeight=p);let g=i("observeStickyMenuGroups");g!==void 0&&(a.observeStickyMenuGroups=g);let b=i("rankByName");return b!==void 0&&(a.rankByName=b),a}function Ji(e){if(e===void 0)return[];let n=[e.name,e.label].map(t=>t.trim().toLowerCase()).filter(t=>t!=="");return[...new Set(n)]}function Zi(e,n){return Ji(e.group).some(t=>t.includes(n))}function Qi(e,n,t,r){return t==="fuzzy-label"?Zt(e,n,r):Ve(e).filter(o=>o.label.toLowerCase().includes(n)||o.detail?.toLowerCase().includes(n)===!0)}function er(e,n,t,r){let o=n.trim().toLowerCase();if(o==="")return Ve(e);let i=Qi(e,o,t,r),a=new Set(i),s=Ve(e).filter(c=>!a.has(c)&&Zi(c,o));return[...i,...s]}var M=require("react/jsx-runtime"),or="model",nr=320;function ea(e){return e.command!==or||!e.open||e.status!=="ready"||e.confirming!==null||e.options.length===0?!1:e.submitting||e.error===null}function na(e){return e===void 0?!1:/Android|iPhone|iPad|iPod/i.test(e.userAgent)||e.platform==="MacIntel"&&e.maxTouchPoints>1}var ta={subscribe:()=>()=>{},getSnapshot:()=>({open:!1,command:null,status:"pending",options:[],search:"",searchLabels:null,searchMode:"substring",active:0,submitting:!1,confirming:null,acknowledged:!1,error:null})};function ir(e){let n=Ke(e.load);function t(r){let o=r.popup,i=o?.state??ta,a=(0,P.useCallback)(l=>i.subscribe(l),[i]),s=(0,P.useCallback)(()=>i.getSnapshot(),[i]),c=(0,P.useSyncExternalStore)(a,s),d=e.native();return o===void 0||d===void 0?null:!ea(c)||o.settle===void 0?(0,M.jsx)(d,{...r}):(0,M.jsx)(ra,{popup:o,state:c,t:r.t,primitives:n,doc:e.document,catalog:r.catalog,current:r.current,selectModel:r.selectModel})}return t}function ra({popup:e,state:n,t,primitives:r,doc:o,catalog:i,current:a,selectModel:s}){let c=(0,P.useRef)(null),d=(0,P.useRef)(null),l=(0,P.useRef)(null),u=(0,P.useMemo)(()=>Vt(o),[o]),f=n.searchMode,p=(0,P.useMemo)(()=>er(n.options,n.search,f,r.rankByName),[n.options,n.search,f,r.rankByName]),g=(0,P.useMemo)(()=>Ue(p),[p]),[b,m]=(0,P.useState)({}),[h,R]=(0,P.useState)(()=>tr(p));(0,P.useEffect)(()=>{R(tr(p))},[n.search,n.options]);let S=rr(p,h),C=oa(r,c,n);(0,P.useEffect)(()=>{let k=l.current;if(!(k===null||r.observeStickyMenuGroups===void 0))return r.observeStickyMenuGroups(k)},[r.observeStickyMenuGroups,n.open,n.status,g]),(0,P.useEffect)(()=>{c.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({block:"nearest"})},[S,p]),(0,P.useEffect)(()=>{if(!n.open)return;let k=T=>{let A=c.current;A!==null&&T.target instanceof Node&&A.contains(T.target)||e.dismiss()};return o?.addEventListener("pointerdown",k,!0),()=>{o?.removeEventListener("pointerdown",k,!0)}},[o,e,n.open]),(0,P.useEffect)(()=>{n.open&&(na(o?.defaultView?.navigator)||d.current?.focus())},[o,n.open]);let N=(0,P.useCallback)((k,T)=>{if(T===void 0||s===void 0){e.settle?.(e.binding,k);return}let A=qe(k);if(A===void 0){e.settle?.(e.binding,k);return}Qt(e,()=>s({...A,reasoningEffort:T}))},[e,s]),H=(0,P.useCallback)(k=>{let T=qe(k);if(T===void 0)return;let A=kn(i??[],T);return Yt(A?.efforts??[],{remembered:b[k.id],isCurrent:a?.provider===T.provider&&a?.model===T.model,currentEffort:a?.reasoningEffort,defaultEffort:A?.defaultEffort})},[i,a,b]),v=(0,P.useCallback)(k=>{N(k,H(k))},[H,N]),E=(0,P.useCallback)((k,T)=>{m(A=>({...A,[k.id]:T})),N(k,T)},[N]),y=(0,P.useCallback)(()=>{let k=p[S];k!==void 0&&v(k)},[S,v,p]),O=(0,P.useCallback)(k=>{p.length!==0&&R(T=>(rr(p,T)+k+p.length)%p.length)},[p]),_=k=>{switch(k.key){case"ArrowDown":k.preventDefault(),O(1);return;case"ArrowUp":k.preventDefault(),O(-1);return;case"Enter":k.preventDefault(),y();return;case"Tab":if(!k.shiftKey&&p.length===0)return;k.preventDefault(),k.shiftKey?e.dismiss({focusComposer:!0}):y();return;case"Escape":k.preventDefault(),e.dismiss({focusComposer:!0});return;default:}};if(u===void 0)return null;let F=n.searchLabels?.placeholder??t?.("search.placeholder")??"",G=n.searchLabels===null?t?.("status.empty")??"":n.options.length===0?n.searchLabels.empty:n.searchLabels.noResults,V=(k,T)=>(0,M.jsx)(Jt,{option:k,active:T===S,catalog:i,pointed:T===S?H(k):void 0,classes:u,primitives:r,onChoose:()=>{v(k)},onPickEffort:A=>{E(k,A)},onHover:()=>{R(T)},t},k.id),D=0,z=g.map(({group:k,rows:T})=>{let A=T.map(X=>V(X,D++));return k===void 0?(0,M.jsx)(P.Fragment,{children:A},"ungrouped"):r.MenuGroup===void 0?(0,M.jsx)(P.Fragment,{children:A},`group:${k.name}`):(0,M.jsx)(r.MenuGroup,{label:k.label,children:A},`group:${k.name}`)}),ce=(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("input",{ref:d,className:u.search,type:"text",placeholder:F,"aria-label":t?.("search.aria")??"",value:n.search,readOnly:n.submitting,onChange:k=>{e.setSearch(k.currentTarget.value)}}),n.submitting&&(0,M.jsx)("div",{className:u.status,children:t?.("status.applying")??""}),!n.submitting&&p.length===0&&(0,M.jsx)("div",{className:u.status,children:G}),p.length>0&&(0,M.jsx)("div",{ref:l,role:"listbox","aria-label":t?.("listbox.aria")??"",className:u.viewport,children:z})]}),ee={className:u.card,style:{maxHeight:C},"aria-label":t?.("overlay.aria")??or,onKeyDown:_};return r.MenuSurface===void 0?(0,M.jsx)("div",{ref:c,...ee,children:ce}):(0,M.jsx)(r.MenuSurface,{ref:c,...ee,children:ce})}function tr(e){let n=e.findIndex(t=>t.active===!0);return n===-1?0:n}function rr(e,n){return e.length===0?0:Math.min(Math.max(n,0),e.length-1)}function oa(e,n,t){let r=e.useAnchoredMaxHeight;return r===void 0?nr:r(n,nr,t)}var q=require("react");var ia=/\s/u;function Te(e){return ia.test(e)?`@"${e}"`:`@${e}`}var vn="application/x-dsh-composer+json";var aa=Object.freeze({png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",avif:"image/avif",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff"});function ar(e){return JSON.stringify({v:1,text:e.text,attachments:e.attachments.map(n=>({path:n.path,name:n.name,type:n.type,kind:n.kind}))})}function sr(e){if(typeof e!="string"||e==="")return;let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(t.v!==1)return;let r=typeof t.text=="string"?t.text:"",o=Array.isArray(t.attachments)?t.attachments:[],i=[];for(let a of o){if(a===null||typeof a!="object")continue;let s=a,c=s.path;typeof c!="string"||c===""||i.push({path:c,name:typeof s.name=="string"&&s.name!==""?s.name:En(c),type:typeof s.type=="string"?s.type:"",kind:s.kind==="image"?"image":"file"})}return{text:r,attachments:i}}function Sn(e,n){if(n.length===0)return e;let t=n.join(`
`);return e===""?t:`${e.replace(/\n+$/u,"")}

${t}`}function lr(e){if(e==="")return;let n=e.split(`
`),t=[],r=n.length;for(let i=n.length-1;i>=0;i-=1){let a=n[i]??"";if(a.trim()===""){if(t.length>0){r=i;continue}continue}let s=sa(a);if(s===void 0)break;t.unshift(s),r=i}return t.length===0?void 0:{text:n.slice(0,r).join(`
`).replace(/\n+$/u,""),paths:t}}function sa(e){let n=e.trim();if(n.startsWith("@")&&(n=n.slice(1)),n.startsWith('"')&&n.endsWith('"')&&n.length>1&&(n=n.slice(1,-1)),n!==""&&la(n)&&!/[\u0000-\u001f\u007f]/u.test(n)&&!/["\u2018\u2019\u201c\u201d\u300c\u300d\u300e\u300f\u3002\uff01\uff1f\uff1b\uff1a\uff0c\u3001\u2026*?;<>|&$`!#=]/u.test(n)&&!/(?:^|\s)-{1,2}\S/u.test(n)&&!/ line:\d+(?:-\d+)?$/u.test(n))return n}function la(e){return e.startsWith("/")||/^[A-Za-z]:[/\\]/u.test(e)||e.startsWith("\\\\")}function dr(e){let n=/\.([A-Za-z0-9]+)$/u.exec(e);if(n!==null)return aa[n[1]?.toLowerCase()??""]}function En(e){return e.split(/[\\/]/u).filter(t=>t!=="").at(-1)??e}function ur(e,n){let t=new Set(n),r=[],o=[];for(let i of e){if(t.has(i.path)){o.push(i.path);continue}t.add(i.path),r.push(i)}return{accepted:r,duplicates:o}}var ge=require("react/jsx-runtime"),da="data-dsh-better-attach-item",ua="data-dsh-better-attach-selected",ca=4500,fa=new Set(["a","c","x","insert"]),pa=new Set(["meta","control","shift","alt","altgraph","capslock","os"]);function fr(e){function n(t){let r=e.native();return r===void 0?null:(0,ge.jsx)(ga,{native:r,props:t,deps:e})}return n}function ga({native:e,props:n,deps:t}){let r=(0,q.useRef)(null),[o,i]=(0,q.useState)(!1),[a,s]=(0,q.useState)(null),c=(n.attachments??[]).length>0,d=(0,q.useRef)(n);d.current=n;let l=(0,q.useRef)(o);l.current=o;let u=(p,g)=>n.t?.(p,g)??t.translate()?.(p,g)??"",f=(0,q.useRef)(u);return f.current=u,(0,q.useEffect)(()=>{let p=r.current;if(p===null)return;let g=p.querySelector('[role="group"]');if(g!==null)for(let b of Array.from(g.children)){if(!(b instanceof HTMLElement))continue;b.toggleAttribute(da,!0);let m=ba(b);m!==null&&m.toggleAttribute(ua,o)}},[o,n.attachments]),(0,q.useEffect)(()=>{if(a===null)return;let p=globalThis.setTimeout(()=>{s(null)},ca);return()=>{globalThis.clearTimeout(p)}},[a]),(0,q.useEffect)(()=>{let p=r.current;if(p===null)return;let g=p.closest("[data-composer-card]");if(!(g instanceof HTMLElement))return;let b=g.ownerDocument,m=y=>(y instanceof Element?y:y instanceof Node?y.parentElement:null)?.closest("[contenteditable]")??null,h=()=>{l.current&&i(!1)},R=()=>{let y=g.ownerDocument.getSelection();return y!==null&&!y.isCollapsed&&y.toString()!==""},S=y=>y instanceof Node&&g.contains(y),C=y=>{let O=y.key.toLowerCase();if(pa.has(O))return;let _=y.metaKey||y.ctrlKey;if(_&&!y.altKey&&O==="a"){S(y.target)&&m(y.target)?.getAttribute("contenteditable")==="true"&&i(!0);return}if(_&&!y.altKey&&O==="c"&&l.current&&S(y.target)&&!R()){y.preventDefault(),ha(d.current,t,s,f.current);return}_&&!y.altKey&&fa.has(O)||h()},N=()=>{h()},H=y=>{let _=d.current.attachments??[],F=y.clipboardData;if(!l.current||_.length===0||F===null)return;let G=[],V=[];for(let D of _){let z=t.pathOf(D.file);if(z===""){V.push(D.file.name);continue}G.push({path:z,name:D.file.name,type:D.file.type,kind:D.kind})}if(G.length>0){let D=F.getData("text/plain");F.setData(vn,ar({text:D,attachments:G})),F.setData("text/plain",Sn(D,G.map(z=>z.path)))}V.length>0&&s(f.current("attach.copySkipped",{count:String(V.length)}))},v=y=>{let O=y.clipboardData;if(O===null||m(y.target)===null||Array.from(O.types).includes("Files"))return;let _=()=>d.current,F=sr(O.getData(vn)),G=F===void 0?lr(O.getData("text/plain")):void 0;if(F===void 0&&G===void 0)return;let V=ma(d.current.phase?.(),f.current);if(V!==void 0){y.preventDefault(),y.stopPropagation(),s(V);return}if(y.preventDefault(),y.stopPropagation(),h(),F!==void 0){cr(F,_,t,s,f.current);return}G!==void 0&&cr({text:G.text,attachments:G.paths.map(D=>{let z=dr(D)??"";return{path:D,name:En(D),type:z,kind:z===""?"file":"image"}})},_,t,s,f.current)};b.addEventListener("keydown",C,!0),g.addEventListener("paste",v,!0);let E=y=>{let O=y.relatedTarget;O instanceof Node&&g.contains(O)||h()};return g.addEventListener("focusout",E),b.addEventListener("copy",H),b.addEventListener("pointerdown",N,!0),()=>{b.removeEventListener("keydown",C,!0),b.removeEventListener("copy",H),g.removeEventListener("paste",v,!0),g.removeEventListener("focusout",E),b.removeEventListener("pointerdown",N,!0)}},[t]),(0,ge.jsxs)("div",{ref:r,className:c?"dshBetter_railHost":"dshBetter_railHostEmpty",children:[(0,ge.jsx)(e,{...n}),a!==null&&(0,ge.jsx)("div",{className:"dshBetter_attachNotice",role:"status",children:a})]})}function ma(e,n){return te(e)?n("attach.pasteBusy"):void 0}function ha(e,n,t,r){let o=e.attachments??[],i=[],a=0;for(let s of o){let c=n.pathOf(s.file);c===""?a+=1:i.push(c)}i.length>0&&globalThis.navigator?.clipboard?.writeText(Sn("",i)).catch(()=>{t(r("attach.copyFailed"))}),a>0&&t(r("attach.copySkipped",{count:String(a)}))}function cr(e,n,t,r,o){let i=n();if(Rn(i,e.text),e.attachments.length===0)return;let a=t.reader(),s=i.sessionId;if(a===void 0||s===void 0){Rn(i,e.attachments.map(l=>l.path).join(`
`));return}let c=(i.attachments??[]).map(l=>t.pathOf(l.file)).filter(l=>l!==""),{accepted:d}=ur(e.attachments,c);d.length!==0&&(async()=>{let l=[],u=[],f=0;for(let g of d){let b=await ya(a,s,g);b.kind==="file"?l.push(b.file):b.kind==="mention"?u.push(b.mention):f+=1}let p=n();u.length>0&&Rn(p,u.join(" ")),l.length>0&&p.onAddFiles?.(l),f>0&&r(o("attach.pasteMissing",{count:String(f)})),u.length>0&&r(o("attach.pasteReferenced",{count:String(u.length)}))})()}function Rn(e,n){if(n==="")return;let t=e.inputActions,r=t?.captureInsertion?.();t?.insertText===void 0||r===void 0||t.insertText(n,r)}async function ya(e,n,t){let r=await e.readBytes?.(n,t.path,{});if(r!==void 0&&r.ok)return{kind:"file",file:new File([r.value.data],t.name,{type:t.type})};let o=await e.stat?.(n,t.path);return o!==void 0&&o.ok?{kind:"mention",mention:Te(t.path)}:{kind:"missing"}}function ba(e){let n=e.querySelector("img")?.parentElement;if(n!=null)return n;let t=e.firstElementChild;return t instanceof HTMLElement?t:null}var wa="better.focusComposer",ka=Object.freeze(["focus input","focus composer","message input"]),Ae="command.focusComposer",xa=Object.freeze(["page","editable","terminal"]),va=Object.freeze({"desktop:macos":{code:"Space",modifiers:["primary"]},"desktop:windows":{code:"Space",modifiers:["primary","shift"]},"web:macos":{code:"Space",modifiers:["primary","shift"]},"web:windows":{code:"Space",modifiers:["primary","shift"]}}),Sa="[data-composer-input], [role='textbox'][aria-multiline='true']";function gr(e){return e===void 0||typeof e.querySelector!="function"?!1:e.querySelector(Sa)!=null}function Cn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}var pr=e=>typeof e=="string"&&e!==""?e:void 0;function Ie(e){let t=Cn(e,"uiSession")?.adapter?.current?.getSnapshot?.();if(t!==void 0)return pr(t.key);let r=Cn(e,"sessions");return pr(r?.list?.getSnapshot?.()?.current)}function mr(e,n){try{let t=e.sessions?.scope?.(n);if(t===void 0)return!1;let o=Cn(t,"conversation")?.input?.for?.(t);return o===void 0||typeof o.focus!="function"?!1:(o.focus(),!0)}catch{return!1}}function Ea(e){return(n={})=>{if(n.modal!=null)return{status:"pass"};if(!e.composerMounted())return{status:"pass"};let t=e.currentSessionId();return t===void 0?{status:"pass"}:{status:"handled",run:()=>{e.focusComposer(t)}}}}function Ra(e,n){return{id:wa,label:n,aliases:ka,defaults:va,regions:xa,modals:[],resolve:Ea(e)}}function hr(e,n,t,r){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Ra(n,t))}catch(o){return r?.(o instanceof Error?o.message:String(o)),()=>{}}}var yr=Object.freeze({zh:{"overlay.aria":"\u9009\u62E9\u6A21\u578B","listbox.aria":"\u6A21\u578B\u5339\u914D\u9879","search.aria":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B","search.placeholder":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B\u2026","status.empty":"\u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\u3002","status.applying":"\u6B63\u5728\u5207\u6362\u2026",retry:"\u91CD\u8BD5","trigger.selectAria":"\u9009\u62E9\u6A21\u578B","trigger.aria":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.ariaEffort":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u63A8\u7406\u7B49\u7EA7 {effort}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.fallback":"\u9009\u62E9\u6A21\u578B","trigger.loading":"\u52A0\u8F7D\u6A21\u578B\u2026",[Ae]:"\u805A\u7126\u8F93\u5165\u6846","attach.copySkipped":"{count} \u4E2A\u9644\u4EF6\u6765\u81EA\u526A\u8D34\u677F\u3001\u6CA1\u6709\u672C\u5730\u8DEF\u5F84\uFF0C\u672A\u590D\u5236","attach.pasteMissing":"{count} \u4E2A\u9644\u4EF6\u5BF9\u5E94\u7684\u6587\u4EF6\u5DF2\u4E0D\u5B58\u5728\uFF0C\u672A\u7C98\u8D34","attach.pasteReferenced":"{count} \u4E2A\u9644\u4EF6\u8D85\u51FA\u5355\u6B21\u8BFB\u53D6\u4E0A\u9650\uFF0C\u5DF2\u6539\u4E3A\u8DEF\u5F84\u5F15\u7528","attach.copyFailed":"\u6D4F\u89C8\u5668\u62D2\u7EDD\u4E86\u8FD9\u6B21\u526A\u8D34\u677F\u5199\u5165","attach.pasteBusy":"\u6D88\u606F\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u7C98\u8D34","compaction.reading":"\u538B\u7F29 {count} \u6B21","compaction.readingOne":"\u538B\u7F29 1 \u6B21","compaction.tooltip":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21","compaction.tooltipWithFailures":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21\uFF0C\u53E6\u6709 {failures} \u6B21\u538B\u7F29\u5931\u8D25","tabs.nav":"Tab \u7BA1\u7406","tabs.heading":"Tab \u7BA1\u7406","tabs.chat":"\u5BF9\u8BDD","tabs.chatNote":"\u56FA\u5B9A\u5728\u6807\u7B7E\u680F\u6700\u524D\uFF0C\u4E0D\u53EF\u9690\u85CF\u6216\u62D6\u52A8","tabs.empty":"\u8FD8\u6CA1\u6709\u63D2\u4EF6\u6CE8\u518C\u4F1A\u8BDD\u6807\u7B7E\u3002","tabs.show":"\u5728\u6807\u7B7E\u680F\u663E\u793A{label}","tabs.hide":"\u4ECE\u6807\u7B7E\u680F\u9690\u85CF{label}","alias.nav":"\u6280\u80FD\u522B\u540D","alias.heading":"\u6280\u80FD\u522B\u540D","alias.prefix.title":"\u9700\u8981\u659C\u6760\u524D\u7F00","alias.prefix.on":"\u6253\u5F00\u5219\u9700\u8981\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.prefix.off":"\u6253\u5F00\u5219\u65E0\u9700\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.table.keyword":"\u5173\u952E\u8BCD","alias.table.target":"\u6280\u80FD\u6216\u547D\u4EE4","alias.table.params":"\u53C2\u6570","alias.table.paramsPlaceholder":"\u53EF\u9009\uFF0C\u5982 run","alias.table.actions":"\u64CD\u4F5C","alias.add":"\u6DFB\u52A0\u522B\u540D","alias.remove":"\u5220\u9664\u522B\u540D {keyword}","alias.unnamed":"\uFF08\u672A\u547D\u540D\uFF09","alias.empty":"\u8FD8\u6CA1\u6709\u522B\u540D\u3002\u4F8B\u5982\uFF1Awf \u2192 /flow-workflow run","alias.footnote":"\u8F93\u5165\u5173\u952E\u8BCD\u540E\u4ECE\u9762\u677F\u9009\u62E9\u5373\u53EF\u63D2\u5165\u5B8C\u6574\u8C03\u7528\uFF1B\u6539\u5B8C\u7ACB\u5373\u751F\u6548\u3002","alias.menu.section":"\u6280\u80FD\u522B\u540D","alias.menu.params":"\u53C2\u6570\uFF1A{value}","skill.metadata":"\u5143\u6570\u636E","skill.path":"\u5730\u5740","skill.usage.session":"\u672C\u4F1A\u8BDD\u8C03\u7528","skill.usage.workspace":"\u672C\u5DE5\u4F5C\u533A\u8C03\u7528","skill.params":"\u53C2\u6570","skill.hint.insert":"\u70B9\u51FB\u63D2\u5165","continue.label":"\u7EE7\u7EED","continue.sending":"\u7EE7\u7EED\u4E2D\u2026","link.copy":"\u590D\u5236","link.copied":"\u5DF2\u590D\u5236","link.copyFailed":"\u590D\u5236\u5931\u8D25","link.copyAria":"\u590D\u5236\u94FE\u63A5\u5730\u5740","image.reference":"\u5F15\u7528\u8DEF\u5F84","image.label":"\u56FE\u7247","image.noPath":"\u8FD9\u5F20\u56FE\u7247\u6CA1\u6709\u53EF\u5F15\u7528\u7684\u672C\u5730\u8DEF\u5F84","image.noSession":"\u5F53\u524D\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","image.failed":"\u5F15\u7528\u56FE\u7247\u8DEF\u5F84\u5931\u8D25","layout.nav":"\u5E03\u5C40","layout.heading":"\u5E03\u5C40","layout.float":"\u53F3\u4FA7\u680F\u4EE5\u6D6E\u7A97\u6253\u5F00","layout.floatHint":"\u6D6E\u5728\u5BF9\u8BDD\u4E4B\u4E0A\uFF0C\u4E0D\u6324\u538B\u6B63\u6587\uFF0C\u4E5F\u4E0D\u6539\u53D8\u7A97\u53E3\u5927\u5C0F\u3002\u5173\u6389\u540E\u56DE\u5230\u539F\u751F\u5206\u680F\u3002","layout.expandWindow":"\u6253\u5F00\u53F3\u4FA7\u680F\u65F6\u7A97\u53E3\u5411\u53F3\u6269\u5C55","layout.expandWindowHint":"\u53EA\u5728\u6D6E\u7A97\u5173\u95ED\u65F6\u751F\u6548\uFF1B\u9700\u8981\u684C\u9762\u7AEF\u3001\u53F3\u4FA7\u680F\u4EE5\u666E\u901A\u65B9\u5F0F\u6253\u5F00\uFF0C\u4E14\u5C4F\u5E55\u53F3\u4FA7\u6709\u7A7A\u95F4\u3002"},en:{"overlay.aria":"Select a model","listbox.aria":"Matching models","search.aria":"Search providers or models","search.placeholder":"Search providers or models\u2026","status.empty":"No models available.","status.applying":"Switching\u2026",retry:"Retry","trigger.selectAria":"Select model","trigger.aria":"Current model {model}, click to change","trigger.ariaEffort":"Current model {model}, reasoning effort {effort}, click to change","trigger.fallback":"Select model","trigger.loading":"Loading models\u2026",[Ae]:"Focus message input","attach.copySkipped":"{count} attachment(s) came from the clipboard with no local path and were not copied","attach.pasteMissing":"{count} attachment(s) no longer exist and were not pasted","attach.pasteReferenced":"{count} attachment(s) exceed the read limit and became path references","attach.copyFailed":"The browser refused this clipboard write","attach.pasteBusy":"A message is being sent; paste again in a moment","compaction.reading":"{count} compactions","compaction.readingOne":"1 compaction","compaction.tooltip":"This session's context was compressed {count} time(s)","compaction.tooltipWithFailures":"This session's context was compressed {count} time(s), with {failures} failed attempt(s)","tabs.nav":"Tabs","tabs.heading":"Tabs","tabs.chat":"Chat","tabs.chatNote":"Pinned to the front of the tab bar; it cannot be hidden or reordered","tabs.empty":"No plugin has registered a conversation tab yet.","tabs.show":"Show {label} in the tab bar","tabs.hide":"Hide {label} from the tab bar","alias.nav":"Skill aliases","alias.heading":"Skill aliases","alias.prefix.title":"Require a slash prefix","alias.prefix.on":"To open, type \u201C/\u201D to match","alias.prefix.off":"To open, type the keyword without \u201C/\u201D to match","alias.table.keyword":"Keyword","alias.table.target":"Skill or command","alias.table.params":"Arguments","alias.table.paramsPlaceholder":"Optional, e.g. run","alias.table.actions":"Actions","alias.add":"Add alias","alias.remove":"Delete alias {keyword}","alias.unnamed":"(unnamed)","alias.empty":"No aliases yet. For example: wf \u2192 /flow-workflow run","alias.footnote":"Type a keyword and pick from the panel to insert the full invocation; changes apply immediately.","alias.menu.section":"Skill aliases","alias.menu.params":"args: {value}","skill.metadata":"Metadata","skill.path":"Path","skill.usage.session":"This session","skill.usage.workspace":"This workspace","skill.params":"Arguments","skill.hint.insert":"Click to insert","continue.label":"Continue","continue.sending":"Continuing\u2026","link.copy":"Copy","link.copied":"Copied","link.copyFailed":"Copy failed","link.copyAria":"Copy link address","image.reference":"Reference image path","image.label":"Image","image.noPath":"This image has no local path to reference","image.noSession":"No composer is available to receive the path","image.failed":"Could not reference the image path","layout.nav":"Layout","layout.heading":"Layout","layout.float":"Open the right panel as a floating card","layout.floatHint":"Floats over the conversation: the transcript keeps its width and the window keeps its size. Turn it off to return to the native column.","layout.expandWindow":"Expand the window when the right panel opens","layout.expandWindowHint":"Applies only while the floating card is off: desktop, normal panel presentation, and room on the right of the screen."}});var br="dsh-better-effort",Ca=`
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
`;function wr(e){if(e===void 0)return()=>{};if(e.getElementById(br)!==null)return()=>{};let n=e.createElement("style");return n.id=br,n.textContent=Ca,e.head.append(n),()=>{n.remove()}}var vr="dsh-better.layout-widths",me=Object.freeze({sidebar:null,rightbar:null});function Sr(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}function Ye(e){if(e===void 0)return me;let n;try{n=e.getItem(vr)}catch{return me}if(n===null||n==="")return me;let t;try{t=JSON.parse(n)}catch{return me}if(typeof t!="object"||t===null||Array.isArray(t))return me;let r=t;return{sidebar:kr(r.sidebar),rightbar:kr(r.rightbar)}}function Er(e,n){if(e===void 0)return;let t={};n.sidebar!==null&&(t.sidebar=Math.round(n.sidebar)),n.rightbar!==null&&(t.rightbar=Math.round(n.rightbar));try{e.setItem(vr,JSON.stringify(t))}catch{}}function kr(e){return Sr(e)?Math.round(e):null}function Rr(e){if(typeof e!="string")return me;let n=e.trim().split(/\s+/).filter(t=>t!=="");return{sidebar:xr(n[0]),rightbar:xr(n[2])}}function xr(e){if(e===void 0)return null;let n=/^([0-9]+(?:\.[0-9]+)?)px$/.exec(e);if(n===null)return null;let t=Number(n[1]);return Sr(t)?Math.round(t):null}function Cr(e,n,t=null){return t==="sidebar"?n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:{}:t==="rightbar"?n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}:n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}}function Lr(e,n){return{sidebar:n.sidebar??e.sidebar,rightbar:n.rightbar??e.rightbar}}function Tr(e){let n=[];return e.sidebar!==null&&n.push({column:"sidebar",width:e.sidebar}),e.rightbar!==null&&n.push({column:"rightbar",width:e.rightbar}),n}var La="[data-shell-bottom]",Ta="[data-side]",Aa='[class*="_sidebarCol"]',Ia='[class*="_rightbarCol"]',Pa=600;function Oa(e){let t=e?.layout?.panels;if(typeof t!="object"||t===null)return;let r=t;if(!(typeof r.setSidebar!="function"&&typeof r.setRightbar!="function"))return r}function Pr(e,n){let t=Oa(e);if(t===void 0)return!1;let r=!1;for(let{column:o,width:i}of Tr(n)){let a=o==="sidebar"?t.setSidebar:t.setRightbar;if(a!==void 0)try{a.call(t,i),r=!0}catch{}}return r}function Ar(e){return e.querySelector(La)?.parentElement??null}function Na(e,n){let t=e.hasAttribute("data-sidebar-collapsed"),r=e.hasAttribute("data-rightbar-collapsed"),o=Rr(n?.getComputedStyle(e).gridTemplateColumns);return{sidebar:t?null:o.sidebar??Ir(e.querySelector(Aa)),rightbar:r?null:o.rightbar??Ir(e.querySelector(Ia))}}function Ir(e){if(e===null)return null;let n=e.getBoundingClientRect().width;return Number.isFinite(n)&&n>0?Math.round(n):null}function Or(e){let{document:n,storage:t}=e,r=null,o=null,i=0,a=!1,s=null,c=()=>n.defaultView,d=()=>(r!==null&&r.isConnected||(r=Ar(n)),r),l=()=>{let m=d();return m===null?null:Na(m,c())},u=m=>{let h=m?.getAttribute("data-side");return h==="sidebar"||h==="rightbar"?h:null},f=m=>{let h=l();if(h===null)return;let R=Cr(m.before,h,m.side);R.sidebar===void 0&&R.rightbar===void 0||Er(t,Lr(Ye(t),R))},p=m=>{if(s!==null)return;let h=m.target,R=typeof h?.closest=="function"?h.closest(Ta):null;if(R===null)return;let S=l();S!==null&&(s={side:u(R),before:S})},g=()=>{let m=s;if(s=null,m===null)return;let h=c()?.requestAnimationFrame;if(h===void 0){f(m);return}h.call(c(),()=>f(m))},b=()=>{if(o=null,a)return;let m=Ar(n);if(m!==null){r=m;return}if(i>=Pa)return;i+=1;let h=c()?.requestAnimationFrame;h!==void 0&&(o=h.call(c(),b))};return{attach(){a=!1,i=0;let m=c();return m?.addEventListener("pointerdown",p,!0),m?.addEventListener("pointerup",g,!0),m?.addEventListener("pointercancel",g,!0),b(),()=>{a=!0,s=null,r=null,m?.removeEventListener("pointerdown",p,!0),m?.removeEventListener("pointerup",g,!0),m?.removeEventListener("pointercancel",g,!0),o!==null&&m?.cancelAnimationFrame(o),o=null}}}}var Nr="dsh-better.panel-grow",he=Object.freeze({expandWindow:!0}),_a=2;function Xe(e){if(e===void 0)return he;let n;try{n=e.getItem(Nr)}catch{return he}if(n===null||n==="")return he;let t;try{t=JSON.parse(n)}catch{return he}if(typeof t!="object"||t===null||Array.isArray(t))return he;let r=t.expandWindow;return typeof r=="boolean"?{expandWindow:r}:he}function _r(e,n){if(e!==void 0)try{e.setItem(Nr,JSON.stringify({expandWindow:n.expandWindow}))}catch{}}function Dr(e){let{growth:n,geometry:t,panelWidth:r}=e;if(!e.enabled)return{action:null,growth:n,reason:"disabled"};if(!e.desktop)return{action:null,growth:n,reason:"web"};if(!e.track||e.fullscreen)return{action:null,growth:n,reason:"presentation"};if(n!==null)return{action:null,growth:n,reason:"already-grown"};if(r<=0)return{action:null,growth:n,reason:"no-panel"};let o=Da(t);if(o>=r)return{action:{kind:"resize",width:Math.round(t.outerWidth+r),height:t.outerHeight},growth:{base:t.outerWidth,added:r,movedLeft:0,baseX:t.screenX},reason:"grown"};let i=t.screenX>0?t.screenX:0,a=Math.min(r,Math.max(0,o)+i);if(a<r/2)return{action:null,growth:null,reason:"no-room"};let s=Math.max(0,a-Math.max(0,o));return{action:{kind:"resize",width:Math.round(t.outerWidth+a),height:t.outerHeight,...s>0?{x:Math.round(t.screenX-s)}:{}},growth:{base:t.outerWidth,added:a,movedLeft:s,baseX:t.screenX},reason:"grown"}}function Mr(e){let{growth:n,geometry:t}=e;return n===null||e.fullscreen||!e.desktop?{action:null,growth:null}:Math.abs(t.outerWidth-(n.base+n.added))>_a?{action:null,growth:null}:{action:{kind:"resize",width:Math.round(n.base),height:t.outerHeight,...n.movedLeft>0?{x:n.baseX}:{}},growth:null}}function Da(e){return e.screenX<0?0:e.availWidth-e.screenX-e.outerWidth}var Ln=require("react"),U=require("react/jsx-runtime");function Ma(e){return{heading:e("layout.heading"),floatRow:e("layout.float"),floatHint:e("layout.floatHint"),growRow:e("layout.expandWindow"),growHint:e("layout.expandWindowHint")}}function Wr(e){let n=Ma(e.translate),[t,r]=(0,Ln.useState)(()=>e.float().float),[o,i]=(0,Ln.useState)(()=>e.grow().expandWindow);return(0,U.jsxs)("section",{className:"dsh-better-layout-page","data-testid":"layout-section",children:[(0,U.jsx)("h2",{className:"dsh-better-layout-heading",children:n.heading}),(0,U.jsxs)("label",{className:"dsh-better-layout-row",children:[(0,U.jsx)("span",{className:"dsh-better-layout-title",children:n.floatRow}),(0,U.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"sidebar-float-switch",checked:t,onChange:a=>{let s=a.target.checked;r(s),e.saveFloat({float:s})}})]}),(0,U.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"sidebar-float-hint",children:n.floatHint}),(0,U.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,U.jsx)("span",{className:"dsh-better-layout-title",children:n.growRow}),(0,U.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"panel-grow-switch",disabled:t,checked:o,onChange:a=>{let s=a.target.checked;i(s),e.saveGrow({expandWindow:s})}})]}),(0,U.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"panel-grow-hint",children:n.growHint})]})}var Fa=`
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
`,Fr="dsh-better/layout.css";function Br(e){let n=`style[data-plugin-css=${JSON.stringify(Fr)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Fr,t.textContent=Fa,e.head.append(t),()=>{t.remove()}}var Wa="[data-sidebar-right-session]:not([hidden]) [data-sidebar-right-panel]",Ba="[data-sidebar-right-panel]",Ha="[data-rightbar-col]",se="data-better-panel-grow",Hr="dsh-better-panel-grow",Ga=`
[${se}] { transition: none !important; }
[${se}] [data-side] { transition: none !important; }
[${se}] [data-dockkit-host="dock"],
[${se}] [data-dockkit-empty],
[${se}] [data-dockkit-divider] { transition: none !important; }
`.trim(),Tn=Symbol.for("dsh-better.panel-grow");function jr(e){let{layout:n,window:t,document:r}=e;if(Gr(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=null,c,d=!1,l=(p,g)=>{o.call(n,p,g),a=g;try{let b=r.documentElement.dataset.fullscreen==="true",m=$a(r),h=Dr({enabled:Xe(e.storage).expandWindow,desktop:e.desktop,track:p,fullscreen:b||g,panelWidth:m,geometry:$r(t),growth:s});zr(t,h.action),s=h.growth,h.reason==="grown"&&c===void 0?c=za(r):h.reason==="disabled"&&(c?.(),c=void 0)}catch{}},u=()=>{i.call(n);try{let p=r.documentElement.dataset.fullscreen==="true",g=Mr({desktop:e.desktop,fullscreen:p||a,geometry:$r(t),growth:s});zr(t,g.action),s=g.growth}catch{}};return n.openRightbar=l,n.closeRightbar=u,Object.defineProperty(n,Tn,{value:{open:l,close:u},enumerable:!1,configurable:!0}),()=>{d||(d=!0,s=null,c?.(),c=void 0,n.openRightbar===l&&(n.openRightbar=o),n.closeRightbar===u&&(n.closeRightbar=i),Gr(n)?.open===l&&Reflect.deleteProperty(n,Tn))}}function Gr(e){let n=e[Tn];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function $a(e){let t=(e.querySelector(Wa)??e.querySelector(Ba))?.getBoundingClientRect().width??0;return Number.isFinite(t)?t:0}function $r(e){return{outerWidth:e.outerWidth,outerHeight:e.outerHeight,screenX:e.screenX,screenY:e.screenY,availWidth:e.screen.availWidth}}function zr(e,n){if(n!==null)try{e.resizeTo(n.width,n.height),n.x!==void 0&&e.moveTo(n.x,e.screenY)}catch{}}function za(e){let n=e.querySelector(Ha)?.parentElement;if(!(!n||n.setAttribute===void 0))return ja(e),n.setAttribute(se,""),()=>n.removeAttribute?.(se)}function ja(e){if(e.getElementById?.(Hr)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=Hr,n.textContent=Ga,e.head.appendChild(n))}var qr="dsh-better.sidebar-float",ye=Object.freeze({float:!0});function Pe(e){if(e===void 0)return ye;let n;try{n=e.getItem(qr)}catch{return ye}if(n===null||n==="")return ye;let t;try{t=JSON.parse(n)}catch{return ye}if(typeof t!="object"||t===null||Array.isArray(t))return ye;let r=t.float;return typeof r=="boolean"?{float:r}:ye}function Ur(e,n){if(e!==void 0)try{e.setItem(qr,JSON.stringify({float:n.float}))}catch{}}var Yr="[data-rightbar-col]",qa="[data-sidebar-right-panel][data-sidebar-right-open]",Oe="data-better-floatbar",Vr="dsh-better-sidebar-float",Ua=`
[${Oe}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) { overflow: visible; }
[${Oe}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) > div:first-child {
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
[${Oe}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-pane][data-dockkit-column='0'] {
  border-left: none;
}
`.trim(),In=Symbol.for("dsh-better.sidebar-float");function Xr(e){let{layout:n,document:t,storage:r}=e;if(Kr(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=(u,f)=>{let p=Pe(r).float;o.call(n,p?!1:u,f),p?Va(t):An(t)},c=()=>{i.call(n),An(t)};n.openRightbar=s,n.closeRightbar=c,Object.defineProperty(n,In,{value:{open:s,close:c},enumerable:!1,configurable:!0});let l=t.querySelector(qa);return l!==null&&Pe(r).float&&s(!1,l.getAttribute?.("data-sidebar-right-panel")==="fullscreen"),()=>{a||(a=!0,An(t),n.openRightbar===s&&(n.openRightbar=o),n.closeRightbar===c&&(n.closeRightbar=i),Kr(n)?.open===s&&Reflect.deleteProperty(n,In))}}function Kr(e){let n=e[In];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function Va(e){let n=e.querySelector(Yr)?.parentElement;n!=null&&(Ka(e),n.setAttribute?.(Oe,""))}function An(e){e.querySelector(Yr)?.parentElement?.removeAttribute?.(Oe)}function Ka(e){if(e.getElementById?.(Vr)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=Vr,n.textContent=Ua,e.head.appendChild(n))}var Jr="sessionCompaction";var Zr="dsh-better-compaction",Pn="dshBetter_compactionStat",Ya=`
.${Pn} {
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

`;function Qr(e){if(e===void 0)return()=>{};if(e.getElementById(Zr)!==null)return()=>{};let n=e.createElement("style");return n.id=Zr,n.textContent=Ya,e.head.append(n),()=>{n.remove()}}var no=require("react/jsx-runtime");function Xa(e,n){if(e===void 0||n===void 0)return null;let{compactions:t,failures:r}=e;if(!Number.isSafeInteger(t)||t<=0)return null;let o=t===1?n("compaction.readingOne"):n("compaction.reading",{count:t}),i=Number.isSafeInteger(r)&&r>0?n("compaction.tooltipWithFailures",{count:t,failures:r}):n("compaction.tooltip",{count:t});return{text:o,tooltip:i}}function Ja(){}function eo({useProjection:e,t:n}){let r=Xa((e??Ja)(Jr),n);return r===null?null:(0,no.jsx)("span",{className:Pn,"data-dsh-better":"compaction-stat",title:r.tooltip,children:r.text})}var On="conversation.composer.dock",to="better-compaction";var Mn=require("react");var ro="continue",Nn="conversation.chat.turnTail",oo="better-continue";var Za=new Set(["aborted","interrupted"]);function io(e){let n=e.end?.reason?.kind;return n===void 0||!Za.has(n)?!1:e.latest&&!e.pending}var ao="dsh-better-continue",be="dshBetter_continue",_n="dshBetter_continueError",Qa=`
.${be} {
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

.${be}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${be}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

/* Disabled covers both halves of the pressed state: the request is in flight, so
   the button must not invite a second one, and the dimming is what says so. */
.${be}:disabled {
  cursor: default;
  opacity: 0.6;
}

/* The failure line sits under the button in the same column. It is a sibling
   rather than a wrapper so the button keeps its own alignment. */
.${_n} {
  align-self: flex-end;
  color: var(--dsw-alias-state-business-primary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}
`;function so(e){if(e===void 0)return()=>{};if(e.getElementById(ao)!==null)return()=>{};let n=e.createElement("style");return n.id=ao,n.textContent=Qa,e.head.append(n),()=>{n.remove()}}var le=require("react/jsx-runtime");function es(e){return e instanceof Error?e.message:String(e)}function ns(e,n){return e.length>0&&e[e.length-1]===n}function Dn(){}function lo({turn:e,sessionId:n,useChat:t,useSession:r,useInput:o,t:i,submitContinue:a}){let s=t??Dn,c=r??Dn,d=o??Dn,l=s(C=>C),u=c(C=>C),f=d(C=>C),[p,g]=(0,Mn.useState)(!1),[b,m]=(0,Mn.useState)(null),h=e!==void 0&&ns(l?.timeline.turnOrder??[],e.turn),R=(u?.pendingSubmissions?.length??0)>0||te(f?.phase);return e===void 0||n===void 0||a===void 0||i===void 0||!io({end:e.end?.data,latest:h,pending:R})?null:(0,le.jsxs)(le.Fragment,{children:[(0,le.jsx)("button",{type:"button",className:be,"data-testid":"better-continue",disabled:p,onClick:()=>{g(!0),m(null),a(n).catch(C=>{g(!1),m(es(C))})},children:i(p?"continue.sending":"continue.label")}),b===null?null:(0,le.jsx)("span",{className:_n,role:"alert",children:b})]})}var uo="dsh-better-settings-surface",ts='[data-shortcut-modal="settings"]',rs=`
${ts} {
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
}
`;function co(e){if(e===void 0)return()=>{};if(e.getElementById(uo)!==null)return()=>{};let n=e.createElement("style");return n.id=uo,n.textContent=rs,e.head.append(n),()=>{n.remove()}}var os="/better/api/image-path";async function fo(e){let n=globalThis.crypto?.subtle;if(n!==void 0)try{let t=await n.digest("SHA-256",e);return[...new Uint8Array(t)].map(r=>r.toString(16).padStart(2,"0")).join("")}catch{return}}var is=/^(?:blob:|data:|https?:)/iu;async function Fn(e,n=Wn()){let t=e.path?.trim();if(t!==void 0&&t!=="")return t;if(!is.test(e.url))return;let r=await n.readBytes(e.url);if(r===void 0||r.byteLength===0)return;let o=await n.digest(r);if(!(o===void 0||o===""))return n.lookup(o)}function Wn(){return{readBytes:async e=>{try{let n=await fetch(e);return n.ok?await n.arrayBuffer():void 0}catch{return}},digest:fo,lookup:async e=>{try{let n=await fetch(`${os}?sha256=${encodeURIComponent(e)}`,{credentials:"same-origin"});if(!n.ok)return;let t=await n.json();return typeof t.path=="string"&&t.path!==""?t.path:void 0}catch{return}}}}function Bn(e){let n=e.replace(/\\/gu,"/"),t=n.startsWith("//"),r=n.replace(/^\/+/u,"").split("/").map(o=>encodeURIComponent(o).replace(/%3A/giu,":")).join("/");return`dsh-resource://file/absolute/${t?"/":""}${r}`}var po="dsh-better-image-attachment",Ne="dshBetter_imageRef",as=`
.${Ne} {
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
  max-width: 240px;
  color: var(--dsw-alias-state-business-primary);
  white-space: nowrap;
  vertical-align: baseline;
}
.${Ne} > .dshBetter_imageRefMarker {
  flex: none;
  font-weight: 500;
}
.${Ne} > .dshBetter_imageRefLabel {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
`;function go(e){if(e===void 0)return()=>{};if(e.getElementById(po)!==null)return()=>{};let n=e.createElement("style");return n.id=po,n.textContent=as,e.head.append(n),()=>n.remove()}var _e=require("react/jsx-runtime");function mo(e){return(0,_e.jsxs)("span",{className:Ne,title:e.raw,children:[(0,_e.jsx)("span",{className:"dshBetter_imageRefMarker","aria-hidden":!0,children:"@"}),(0,_e.jsx)("span",{className:"dshBetter_imageRefLabel",children:e.node.data.label})]})}var we=require("react/jsx-runtime"),Hn="better.image.reference";function ho(){return(0,we.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[(0,we.jsx)("rect",{x:"2",y:"2.5",width:"12",height:"11",rx:"2",stroke:"currentColor",strokeWidth:"1.1"}),(0,we.jsx)("circle",{cx:"5.7",cy:"6",r:"1",fill:"currentColor"}),(0,we.jsx)("path",{d:"M3 11.2 6.1 8.1l2.2 2.1L10.4 8l2.6 2.6",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round"})]})}var bo="lionad.image",ss="@",Gn="better.image-attachment",ls="reference";function ds(e,n){if(n===void 0||n==="")return e;let t=i=>i.replace(/\\/gu,"/").replace(/\/+$/u,""),r=t(e),o=t(n);return o===""||r.length<=o.length||r.slice(0,o.length).toLowerCase()!==o.toLowerCase()||r.charAt(o.length)!=="/"?e:r.slice(o.length+1)}function wo(e){let n=e.replace(/\\/gu,"/").replace(/\/+$/u,""),t=n.lastIndexOf("/");return t<0?n:n.slice(t+1)}var us=/\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64})$/iu;function ko(e){return us.exec(e.replace(/\\/gu,"/"))?.[1]?.toLowerCase()}function cs(e,n){let t=ko(e);return t===void 0?e:`${n("image.label")} \xB7 ${t.slice(0,8)}`}function fs(e,n,t=e,r=o=>o){let o=n?.trim()||wo(e)||"image",i={path:e,absolute:t,name:o};return{path:e,absolute:t,label:cs(e,r),...ko(e)===void 0?{appearance:"file"}:{},text:Te(e),ref:JSON.stringify(i)}}function xo(e){let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(!(typeof t.path!="string"||t.path===""))return{path:t.path,absolute:typeof t.absolute=="string"&&t.absolute!==""?t.absolute:t.path,name:typeof t.name=="string"&&t.name!==""?t.name:wo(t.path)}}function vo(e){let n=xo(e);return n===void 0?`@${e}`:Te(n.path)}function ps(e){return Promise.resolve(vo(e))}function gs(e,n){let t={source:bo,ref:n.ref,label:n.label,clipboardText:n.text,...n.appearance===void 0?{}:{appearance:n.appearance}};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0&&e.insertReference(t,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(t,i))return"reference"}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.text,r)?"text":"failed"}async function ms(e,n){let t;try{t=await n.resolvePath(e)}catch{t=void 0}if(t===void 0)return n.notify(n.translate("image.noPath")),!1;let r=e.sessionId??n.currentSessionId();if(r===void 0)return n.notify(n.translate("image.noSession")),!1;let o=n.inputFor(r);if(o===void 0)return n.notify(n.translate("image.noSession")),!1;let i=fs(ds(t,n.cwdOf(r)),e.name,t,n.translate);return gs({captureSpan:()=>o.actions?.captureInsertion?.(),insertReference:(s,c)=>o.insertReference?.(s,c)??!1,insertText:(s,c)=>o.actions?.insertText?.(s,c)??!1,canInsertReference:n.canInsertReference()},i)==="failed"?(o.notify===void 0?n.notify(n.translate("image.failed")):o.notify("error",n.translate("image.failed")),!1):(o.focus?.(),!0)}var hs=/\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/iu;function ys(e=()=>!1){return{trigger:ss,name:bo,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:vo,serialize:ps},openReference(n,t){let r=xo(t.ref);if(r===void 0||!hs.test(r.absolute))return!1;try{return e(r.absolute)}catch{return!1}}}}var yo=/@(\S*\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64}))/gu;function bs(e){return{id:Gn,order:20,match(n,t){yo.lastIndex=t;let r=yo.exec(n);if(r===null||r.index===void 0)return;let o=r[1]??"",i=r[2]??"";if(!(o===""||i===""))return{id:Gn,start:r.index,end:r.index+r[0].length,data:{path:o,label:`${e("image.label")} \xB7 ${i.slice(0,8)}`}}}}}function ws(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function")try{return t.call(e,n)}catch{return}return e[n]}function ks(e,n){let r=e.sessions?.list?.getSnapshot?.()?.byId?.[n];return typeof r?.cwd=="string"&&r.cwd!==""?r.cwd:void 0}function xs(e,n){try{let r=e.sessions?.scope?.(n);return r===void 0?void 0:ws(r,"conversation")?.input?.for?.(r)}catch{return}}function So(e,n){let t=n.pathDeps??Wn(),r=!1,o=e.inject?.(["inputTriggers"],l=>{l.inputTriggers!==void 0&&l.effect(()=>{let u=l.inputTriggers.registerSource(ys(n.openPath??(()=>!1)));return r=!0,()=>{r=!1,u()}},"dsh-better: image reference source")}),i=e.inject?.(["uiConversation"],l=>{let u=l.uiConversation?.userText;u!==void 0&&l.effect(()=>u.register(bs(n.translate)),"dsh-better: image attachment label")}),a=e.slots,s=a?.inject?.("conversation.user.text.node",()=>a.register({name:"conversation.user.text.node",key:Gn,priority:100},mo)),c=a?.inject?.("contextMenu.icon",()=>a.register({name:"contextMenu.icon",key:Hn},ho)),d=e.inject?.(["contextMenus"],l=>{l.contextMenus!==void 0&&l.effect(()=>l.contextMenus.register({id:"better.image.reference",target:"image",order:40,resolve:u=>u.path===void 0&&/^https?:/iu.test(u.url)?[]:[{id:ls,label:n.translate("image.reference"),icon:{key:Hn},run:async()=>{await ms(u,{translate:n.translate,resolvePath:f=>Fn(f,t),currentSessionId:n.currentSessionId,cwdOf:f=>ks(e,f),inputFor:f=>xs(e,f),canInsertReference:()=>r,notify:f=>l.contextMenus.notify(f)})}}]}),"dsh-better: image reference menu")});return()=>{o?.(),i?.(),s?.(),c?.(),d?.()}}var $n="dsh-better-link-hover",Y="dshBetter_linkHover",Je="dshBetter_linkHoverAddress",ke="dshBetter_linkHoverCopy",Eo=`
.${Y} {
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
.${Y}::before,
.${Y}::after {
  content: "";
  position: absolute;
  left: -12px;
  right: -12px;
  height: 20px;
}
.${Y}::before {
  top: -20px;
}
.${Y}::after {
  bottom: -20px;
}
.${Y}[hidden] {
  display: none;
}
.${Je} {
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
.${ke} {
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
.${ke}:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.${ke}:focus-visible {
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
  .${Y} {
    animation: none;
  }
}
`;function Ro(e){if(e===void 0)return()=>{};if(e.getElementById($n)!==null)return()=>{};let n=e.createElement("style");return n.id=$n,n.textContent=Eo,e.head.append(n),()=>{n.remove()}}var vs=1200,Ss=300,Co=8,de=8,Es='[data-slot="conversation.chat.flow"], [data-message-bubble]';function Rs(e){let n=e.trim();if(n===""||n.startsWith("#"))return!1;let t=n.replace(/[\t\n\r]/gu,"").slice(0,11).toLowerCase();return!(t.startsWith("javascript:")||t.startsWith("data:"))}function Cs(e,n,t){let r=Math.max(de,Math.min(e.left,t.width-de-n.width)),o=e.bottom+Co,i=e.top-Co-n.height,a=t.height-de*2,s;return n.height<=a&&o+n.height<=t.height-de?s=o:n.height<=a&&i>=de?s=i:s=Math.max(de,Math.min(o,t.height-de-n.height)),{left:r,top:s}}async function Ls(e,n){let t=n.defaultView?.navigator.clipboard;if(t!==void 0)try{return await t.writeText(e),!0}catch{}return Ts(e,n)}function Ts(e,n){if(typeof n.execCommand!="function")return!1;let t=n.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-1000px",t.style.opacity="0",n.body.append(t);try{return t.select(),n.execCommand("copy")}catch{return!1}finally{t.remove()}}function Lo(e,n){let t=e.defaultView;if(t===null)return()=>{};if(t.matchMedia?.("(hover: none)")?.matches===!0)return()=>{};let r=Ro(e),o=null,i=null,a=null,s=null,c=null,d=null,l=()=>{d!==null&&(clearTimeout(d),d=null)},u=()=>{if(o!==null)return o;let v=e.createElement("div");v.className=Y,v.setAttribute("role","tooltip"),v.hidden=!0;let E=e.createElement("span");E.className=Je;let y=e.createElement("button");return y.className=ke,y.type="button",y.setAttribute("aria-label",n.translate("link.copyAria")),y.textContent=n.translate("link.copy"),y.addEventListener("click",O=>{O.preventDefault(),O.stopPropagation();let _=s?.href;_!==void 0&&Ls(_,e).then(F=>{y.textContent=n.translate(F?"link.copied":"link.copyFailed"),c!==null&&clearTimeout(c),c=setTimeout(()=>{c=null,y.textContent=n.translate("link.copy")},vs)})}),v.append(E,y),e.body.append(v),o=v,i=E,a=y,v},f=v=>{let E=u(),y=v.getBoundingClientRect(),O=E.getBoundingClientRect(),_=Cs({left:y.left,top:y.top,right:y.right,bottom:y.bottom},{width:O.width,height:O.height},{width:t.innerWidth,height:t.innerHeight});E.style.left=`${_.left}px`,E.style.top=`${_.top}px`},p=()=>{s=null,l(),c!==null&&(clearTimeout(c),c=null),a!==null&&(a.textContent=n.translate("link.copy")),o!==null&&(o.hidden=!0)},g=(v,E)=>{let y=u();s={anchor:v,href:E},i!==null&&(i.textContent=E),y.hidden=!1,f(v)},b=v=>{if(!(v instanceof t.Element))return;let E=v.closest("a");if(E===null||E.closest(Es)===null)return;let y=E.getAttribute("href");if(y!==null&&Rs(y))return{anchor:E,href:y.trim()}},m=v=>o!==null&&v instanceof t.Node&&o.contains(v),h=v=>{if(m(v.target)){l();return}let E=b(v.target);E!==void 0&&(l(),g(E.anchor,E.href))},R=v=>{if(s===null)return;let E=v.relatedTarget;if(m(E)||E instanceof t.Node&&s.anchor.contains(E))return;let y=v.target;if(y instanceof t.Node){if(s.anchor.contains(y)){l(),d=setTimeout(()=>{d=null,p()},Ss);return}m(y)&&p()}},S=v=>{let E=b(v.target);E!==void 0&&g(E.anchor,E.href)},C=v=>{if(s===null)return;let E=v.relatedTarget;m(E)||E instanceof t.Node&&s.anchor.contains(E)||p()},N=v=>{v.key==="Escape"&&s!==null&&p()},H=v=>{m(v.target)||p()};return e.addEventListener("mouseover",h,!0),e.addEventListener("mouseout",R,!0),e.addEventListener("focusin",S,!0),e.addEventListener("focusout",C,!0),e.addEventListener("keydown",N,!0),e.addEventListener("scroll",H,!0),()=>{e.removeEventListener("mouseover",h,!0),e.removeEventListener("mouseout",R,!0),e.removeEventListener("focusin",S,!0),e.removeEventListener("focusout",C,!0),e.removeEventListener("keydown",N,!0),e.removeEventListener("scroll",H,!0),l(),c!==null&&(clearTimeout(c),c=null),o?.remove(),o=null,i=null,a=null,s=null,r()}}function zn(e){let n=e.length;for(;n>1&&(e[n-1]==="/"||e[n-1]==="\\")&&!(n===3&&e[1]===":");)n-=1;return e.slice(0,n)}function To(e){if(e===void 0)return;let n=zn(e.trim());if(n===""||n==="/"||/^[A-Za-z]:$/u.test(n))return;let t=Math.max(n.lastIndexOf("/"),n.lastIndexOf("\\")),r=n.slice(t+1);return r===""?void 0:r}function As(e,n){let t=zn(e.trim()),r=zn(n.trim());return t===r?!0:(/^[A-Za-z]:|\\/u.test(t)||/^[A-Za-z]:|\\/u.test(r))&&t.toLowerCase()===r.toLowerCase()}function Ao(e){let n=e.cwd,t=To(n)===void 0?e.workspacePath:n,r=To(t);if(!(r===void 0||t===void 0))return e.home!==void 0&&e.home.trim()!==""&&As(t,e.home)?"~":r}var jn="dsh-better-session-repo",re="data-better-repo",oe="data-better-rename",Io=`
[${re}]::before {
  content: attr(${re}) " /";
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
[${oe}] {
  cursor: pointer;
  /* The header is the window's drag region on desktop. A crumb left inside it
     never receives a click at all: the window manager takes the press. Told
     apart by that attribute, the crumb becomes a normal web target again, and
     the empty space around it still drags the window. */
  -webkit-app-region: no-drag;
}
@media (hover: hover) {
  [${oe}]:hover {
    /* The same fill the shell gives its own clickable crumbs, so the affordance
       reads as native rather than as a second design. */
    background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
  }
}
`;function qn(e){if(e===void 0)return()=>{};if(e.getElementById(jn)!==null)return()=>{};let n=e.createElement("style");return n.id=jn,n.textContent=Io,e.head.append(n),()=>{n.remove()}}var Is="[data-conversation-header-corner]",Ps='[class*="crumbCurrent"]';function Po(e,n){let t=e.defaultView,r=e.documentElement,o=qn(e),i,a,s,c,d=!1,l=()=>{a!==void 0&&(a.nav.removeAttribute(re),a.crumb?.removeAttribute(oe),a=void 0)},u=()=>{if(i!==void 0&&i.isConnected)return i;let S=(e.querySelector(Is)?.parentElement??null)?.querySelector("nav")??void 0;return i=S,S},f=()=>{if(d)return;let h=n.sessionId(),R=h===void 0?void 0:n.repoOf(h);if(R===void 0){l();return}let S=u();if(S===void 0){l();return}S.getAttribute(re)!==R&&S.setAttribute(re,R);let C=S.querySelector(Ps);(a?.nav!==S||a.crumb!==C)&&(a?.crumb?.removeAttribute(oe),C?.setAttribute(oe,""),a={nav:S,crumb:C})},p=()=>{if(!(d||s!==void 0||c!==void 0)){if(t!==null&&typeof t.requestAnimationFrame=="function"){s=t.requestAnimationFrame(()=>{s=void 0,f()});return}c=setTimeout(()=>{c=void 0,f()},16)}},g=h=>{if(d||h.defaultPrevented||h.button!==0||h.metaKey||h.ctrlKey||h.shiftKey||h.altKey)return;let R=h.target;if(R===null||typeof R.closest!="function")return;let S=R.closest(`[${re}]`);if(S===null)return;let C=S.querySelector(`[${oe}]`);if(C===null||!(R===C||C.contains(R)))return;let N=n.sessionId();if(N===void 0)return;h.preventDefault();let H=n.titleOf(N)??C.textContent??"";Promise.resolve(n.requestRename(N,H)).catch(()=>!1)},b;r!=null&&typeof MutationObserver=="function"&&(b=new MutationObserver(p),b.observe(r,{childList:!0,characterData:!0,subtree:!0})),e.addEventListener("click",g);let m=n.observe?.(p);return f(),()=>{d||(d=!0,b?.disconnect(),e.removeEventListener("click",g),m?.(),s!==void 0&&t!==null&&typeof t.cancelAnimationFrame=="function"&&t.cancelAnimationFrame(s),c!==void 0&&clearTimeout(c),s=void 0,c=void 0,l(),i=void 0,o())}}var Os="session.rename",Ns="/rename";function en(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}function Qe(e,n){if(!(e===null||typeof e!="object"))return e[n]}function _o(e){if(e===null||typeof e!="object")return;let n=e;if(!(typeof n.getSnapshot!="function"&&typeof n.subscribe!="function"))return n}var Ze=e=>typeof e=="string"&&e!==""?e:void 0;function Do(e){let n=_o(e);if(!(n===void 0||typeof n.getSnapshot!="function"))try{return n.getSnapshot()}catch{return}}function Mo(e){return Qe(en(e,"sessions"),"list")}function Oo(e){return Qe(en(e,"workspaces"),"list")}function _s(e){return Ze(Qe(Qe(en(e,"remote"),"$host"),"home"))}function No(e,n){let r=Do(Mo(e))?.byId?.[n];return r??void 0}async function Ds(e,n,t){let r=en(e,"contextMenus");if(r===void 0||typeof r.resolve!="function")return!1;let o;try{o=r.resolve({kind:"session",value:{sessionId:n,displayTitle:t}})}catch{return!1}if(o===void 0)return!1;try{o.ready!==void 0&&o.ready!==null&&await o.ready;let i=o.source?.getSnapshot?.()??[],a=d=>d.disabled!==!0&&d.children===void 0,s=i.find(d=>d.commandId===Os&&a(d))??i.find(d=>typeof d.id=="string"&&d.id.endsWith(Ns)&&a(d)),c=typeof s?.id=="string"?s.id:void 0;return c===void 0||typeof o.select!="function"?!1:(o.select(c),!0)}catch{return!1}finally{try{o.dispose?.()}catch{}}}function Ms(e){return{sessionId:()=>Ie(e),repoOf:n=>{let t=No(e,n),o=Do(Oo(e))?.items?.find(i=>Array.isArray(i.sessionIds)&&i.sessionIds.includes(n));return Ao({cwd:Ze(t?.cwd),workspacePath:Ze(o?.path),home:_s(e)})},titleOf:n=>Ze(No(e,n)?.displayTitle),requestRename:(n,t)=>Ds(e,n,t),observe:n=>{let t=[];for(let r of[Mo(e),Oo(e)]){let o=_o(r);if(!(o===void 0||typeof o.subscribe!="function"))try{let i=o.subscribe(n);typeof i=="function"&&t.push(i)}catch{}}return()=>{for(let r of t.splice(0))r()}}}}function Fo(e,n){return Po(n,Ms(e))}function Fs(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}async function Wo(e,n){let t=e.sessions?.binding?.(n)?.session,r=t?.prompt;if(typeof r!="function")throw new Error("\u8FD9\u4E2A\u5BBF\u4E3B\u7684\u4F1A\u8BDD\u4E0D\u652F\u6301\u53D1\u9001\u6D88\u606F");let o=await r.call(t,[{type:"text",text:ro}],"queue");if(Fs(o))throw new Error("\u7EE7\u7EED\u6D88\u606F\u6CA1\u6709\u88AB\u5BBF\u4E3B\u63A5\u53D7")}var De=require("react");function Ws(e){let n=e.name.trim();return n===""?e.id:n}function Un(e,n){if(e===void 0)return{model:n};let t=Ws(e.group),r=e.model.name.trim();return r===""?{model:t}:{provider:t,model:r}}function Bo(e,n){let t=Un(e,n);return t.provider===void 0?t.model:`${t.provider} ${t.model}`}function Bs(e){return typeof e=="string"?e:e.en??""}function nn(e,n){if(e!==void 0)try{return e(n)}catch{}return Bs(n)}var W=require("react/jsx-runtime"),Hs="@deepseek-ai/dsh-client-ui-model-selection/ModelSelect.module.css";function Gs(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${Hs}"]`)?.textContent??"",r=a=>new RegExp(`\\.(\\w+_${a})\\{`,"u").exec(t)?.[1],o={root:r("root"),trigger:r("trigger"),triggerIcon:r("triggerIcon"),triggerLabel:r("triggerLabel"),triggerEffort:r("triggerEffort"),chevron:r("chevron")};for(let a of Object.values(o))if(a===void 0)return;let i=r("badge");return{...o,...i===void 0?{}:{badge:i}}}function Ho(e){let n=Ke(e.load),t=Gs(e.document);function r(o){let i=e.native();return o.available===!1||i===void 0||t===void 0?i===void 0?null:(0,W.jsx)(i,{...o}):(0,W.jsx)($s,{props:o,primitives:n,openPicker:e.openPicker,translate:e.translate,classes:t})}return r}function $s({props:e,primitives:n,openPicker:t,translate:r,classes:o}){let{directory:i,t:a,sessionId:s,locked:c,resolveText:d}=e,l=zs(i),u=a??r(),f=l?.current??null,p=f===null&&l?.status==="loading",g=js(l,f),b=u?.("trigger.fallback")??"",m=Bo(g,b),h=Un(g,b),R=qs(g,d),S=p?u?.("trigger.loading")??"":m,C=Us(l,f,g,u),N=C===void 0?S:`${S} \xB7 ${C}`,H=p?u?.("trigger.loading")??"":f===null?u?.("trigger.selectAria")??"":C===void 0?u?.("trigger.aria",{model:S})??"":u?.("trigger.ariaEffort",{model:S,effort:C})??"",v=()=>{t(s)},E=n.IconDataOutlineRegular,y=n.IconChevronDownOutlineRegular,O=n.Tag,_=o.badge;return(0,W.jsx)("div",{className:o.root,"data-dsh-better-seat":"",children:(0,W.jsxs)("button",{type:"button",className:o.trigger,"aria-label":H,"aria-haspopup":"dialog","aria-expanded":"false",title:N,disabled:c,onClick:v,children:[E===void 0?null:(0,W.jsx)(E,{className:o.triggerIcon,size:16}),(0,W.jsx)("span",{className:o.triggerLabel,"data-provider-id":f?.provider,"data-model-id":f?.model,children:p?S:(0,W.jsxs)(W.Fragment,{children:[h.provider===void 0?null:`${h.provider} `,R===void 0||_===void 0||O===void 0?null:(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(O,{className:_,tone:R.tone,children:R.text})," "]}),h.model]})}),C!==void 0&&(0,W.jsx)("span",{className:o.triggerEffort,children:C}),y===void 0?null:(0,W.jsx)(y,{className:o.chevron})]})})}function zs(e){let n=(0,De.useCallback)(r=>e===void 0?()=>{}:e.subscribe(r),[e]),t=(0,De.useCallback)(()=>e?.getSnapshot(),[e]);return(0,De.useSyncExternalStore)(n,t)}function js(e,n){if(!(e===void 0||n===null||n===void 0)){for(let t of e.groups)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return{group:t,model:r}}}}function qs(e,n){let t=e?.model.badge;if(t===void 0)return;let r=nn(n,t.text);if(r!=="")return{text:r,tone:t.tone}}function Us(e,n,t,r){if(e===void 0||n===null||n===void 0)return;let o=t?.model.reasoning,i=n.reasoningEffort??o?.defaultEffort;return t===void 0?e.retainedEffort:o===void 0||i===void 0?void 0:o.efforts?.find(s=>s.id===i)?.name??i}function Go(e){let r=e?.live?.contributions?.get("model")?.ui;return r==null?void 0:r.kind==="popupSelect"?r:void 0}function $o(e){return{sessionId:e}}function zo(){return{via:"enter",token:""}}var Vn="conversation.view",Kn="settings.section",Uo="tabs";var Q="chat",Vo="dsh-better.tabs",Me="[data-conversation-tabs]";function Ko(e,n){if(typeof e=="string"&&e!=="")return e;if(typeof e=="function")try{let t=e();if(typeof t=="string"&&t!=="")return t}catch{}return n}function tn(e){let n=[],t=new Set;for(let r of e)typeof r!="string"||r===""||r===Q||t.has(r)||(t.add(r),n.push(r));return n}function Vs(e){if(e===void 0)return{hidden:new Set,order:[]};let n;try{n=e.getItem(Vo)}catch{return{hidden:new Set,order:[]}}if(n===null||n==="")return{hidden:new Set,order:[]};try{let t=JSON.parse(n);if(Array.isArray(t))return{hidden:new Set(tn(t)),order:[]};if(t===null||typeof t!="object")return{hidden:new Set,order:[]};let r=t;return{hidden:new Set(tn(Array.isArray(r.hidden)?r.hidden:[])),order:tn(Array.isArray(r.order)?r.order:[])}}catch{return{hidden:new Set,order:[]}}}function jo(e,n){if(e===void 0)return;let t={version:2,hidden:[...n.hidden].sort(),order:[...n.order]};try{e.setItem(Vo,JSON.stringify(t))}catch{}}function Ks(e,n){let t=[],r=new Set;for(let a of e){let s=a.options.id;s===void 0||s===Q||r.has(s)||(r.add(s),t.push(s))}let o=n.filter(a=>r.has(a)),i=t.filter(a=>!n.includes(a));return[...o,...i]}function Yo(e,n){let t=[],r=new Map;for(let o of e){let i=o.options.id;i===void 0||i===Q||r.has(i)||r.set(i,Ko(o.options.label,i))}for(let o of Ks(e,n.order)){let i=r.get(o);i!==void 0&&t.push({id:o,label:i,enabled:!n.hidden.has(o)})}return t}function Yn(e){let n=new Map,t=2;for(let r of e)r.enabled&&(n.set(r.id,t),t+=1);return n}function Ys(e){let n=[],t=new Set;for(let r of e){let o=r.options.id;o===void 0||o===Q||t.has(o)||(t.add(o),n.push({id:o,label:Ko(r.options.label,o)}))}return n}function Xs(e,n,t){let r=new Set;for(let o of Ys(e)){if(!n.has(o.id)||o.label==="")continue;t.filter(a=>a.label===o.label).length===1&&r.add(o.label)}return t.map(o=>r.has(o.label))}function Js(e,n,t){let r=Yo(e,n),o=Yn(r),i=t[0]?.label,a=new Map;for(let s of t)a.set(s.label,(a.get(s.label)??0)+1);for(let s of r){if((a.get(s.label)??0)>1)return t.map(()=>null);if(i!==void 0&&s.label===i)return t.map(()=>null)}return t.map(s=>{let c=r.find(d=>d.label===s.label);return c===void 0?null:o.get(c.id)??null})}function Zs(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]===void 0||n[r]===null?"":String(n[r]);i!==o.order&&(o.setOrder(i),t=!0)}return t}function Qs(e,n){for(let t of e)if(n!==null&&(t.target===n||n.contains?.(t.target)===!0)||qo(t.addedNodes,n)||qo(t.removedNodes,n))return!0;return!1}function qo(e,n){if(e===void 0)return!1;for(let t=0;t<e.length;t+=1){let r=e[t];if(r!==void 0&&(r.matches?.(Me)===!0||r.querySelector?.(Me)!=null||n!==null&&r.contains?.(n)===!0))return!0}return!1}function el(e){let n=e.querySelector(Me);if(n===null||typeof n!="object")return;let r=n.querySelectorAll?.(":scope > button[role='tab']");if(r===void 0)return;let o=[];for(let i=0;i<r.length;i+=1){let a=r[i];a!==void 0&&o.push({label:nl(a),hidden:a.hasAttribute(rn),order:a.style?.order??"",mark:s=>{s?a.setAttribute(rn,""):a.removeAttribute(rn)},setOrder:s=>{a.style!==void 0&&(a.style.order=s)}})}return o}function nl(e){return(e.querySelector?.("[class*='tabLabel']")?.textContent??e.textContent??"").trim()}function tl(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]??!1;i!==o.hidden&&(o.mark(i),t=!0)}return t}function Xo(e){let{ledger:n,storage:t}=e,r=e.readButtons??el,o=e.watch??il,i=Vs(t),a={hidden:new Set(i.hidden),order:[...i.order]},s=new Set,c,d=()=>{for(let u of[...s])u()},l=30;return{rows:()=>Yo(n.entriesOfSlot(Vn),a),setEnabled(u,f){if(u===Q)return!1;let p=a.hidden.has(u);return f===!p?!1:(f?a.hidden.delete(u):a.hidden.add(u),jo(t,a),c?.(),d(),!0)},setOrder(u){let f=tn(u);return f.length===a.order.length&&f.every((g,b)=>a.order[b]===g)?!1:(a.order=f,jo(t,a),c?.(),d(),!0)},subscribe(u){return s.add(u),()=>{s.delete(u)}},attach(u){let f=u.createElement("style");f.dataset.plugin="dsh-better",f.dataset.pluginCss=rl,f.textContent=ol,u.head.append(f);let p=u.defaultView?.requestAnimationFrame?.bind(u.defaultView),g=u.defaultView?.cancelAnimationFrame?.bind(u.defaultView),b=p===void 0?0:l,m,h=()=>{let C=n.entriesOfSlot(Vn),N=r(u);if(N===void 0||N.length===0){b>0&&p!==void 0&&(b-=1,m=p(()=>h()));return}b=l,m=void 0,tl(N,Xs(C,a.hidden,N)),Zs(N,Js(C,a,N))},R=n.subscribe(Vn,h),S=o(u,h);return c=h,h(),()=>{R(),S(),c=void 0,m!==void 0&&g?.(m),f.remove()}}}}var rl="dsh-better/strip.css",rn="data-dsh-better-tab-hidden",ol=`${Me} > button[${rn}] { display: none; }`;function il(e,n){let t=e.defaultView?.MutationObserver,r=e.documentElement;if(t===void 0||r===void 0)return()=>{};let o=new t(i=>{let a=e.querySelector(Me);Qs(i,a!==null&&typeof a=="object"?a:null)&&n()});return o.observe(r,{childList:!0,subtree:!0}),()=>o.disconnect()}var xe="data-dsh-better-tabs-row",al="data-dsh-better-tabs-fixed",sl="data-dsh-better-tabs-dragging",ll=`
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
[data-dsh-better-tabs] [data-dsh-better-tabs-row="${Q}"] {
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
`,Jo="dsh-better/tabs.css";function Zo(e){let n=`style[data-plugin-css=${JSON.stringify(Jo)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Jo,t.textContent=ll,e.head.append(t),()=>t.remove()}function Qo(e){let n;return e.React.createElement("section",{"data-dsh-better-tabs":"",ref:t=>{if(n?.(),n=void 0,t===null)return;let r=()=>{ei(t,e)};r(),n=e.controller.subscribe(r)}})}function ei(e,n){let t=e.ownerDocument,{controller:r,copy:o}=n;e.replaceChildren();let i=t.createElement("h2");i.setAttribute("data-dsh-better-tabs-heading",""),i.textContent=o.heading,e.append(i),e.append(dl(t,o));let a=r.rows(),s=Yn(a),c=null,d=!1;for(let l of a)e.append(ul(t,n,l,s.get(l.id),{dragStart:()=>{c=l.id,d=!1},dragOver:u=>{c!==null&&(u.preventDefault(),c!==l.id&&cl(e,c,l.id,fl(u,Xn(e,l.id)))&&(d=!0))},drop:u=>{u.preventDefault()},dragEnd:()=>{c=null,d&&r.setOrder(pl(e)),ei(e,n)}}));if(a.length===0){let l=t.createElement("p");l.setAttribute("data-dsh-better-tabs-empty",""),l.textContent=o.empty,e.append(l)}}function dl(e,n){let t=e.createElement("div");t.setAttribute(xe,Q),t.setAttribute(al,""),t.append(ni(e,1,n.chatLabel));let r=e.createElement("span");return r.setAttribute("data-dsh-better-tabs-note",""),r.textContent=n.chatNote,t.append(r),t}function ul(e,n,t,r,o){let i=e.createElement("label");i.setAttribute(xe,t.id),i.setAttribute("draggable","true"),i.append(ni(e,r,t.label));let a=e.createElement("input");return a.setAttribute("data-dsh-better-tabs-check",t.id),a.type="checkbox",a.checked=t.enabled,a.setAttribute("aria-label",n.copy.checkboxLabel(t.label,t.enabled)),a.addEventListener("change",()=>{n.controller.setEnabled(t.id,a.checked)}),i.append(a),i.addEventListener("dragstart",s=>{s.dataTransfer?.setData("text/plain",t.id),i.setAttribute(sl,""),o.dragStart()}),i.addEventListener("dragover",s=>o.dragOver(s)),i.addEventListener("drop",s=>o.drop(s)),i.addEventListener("dragend",()=>o.dragEnd()),i}function ni(e,n,t){let r=e.createElement("span");if(r.setAttribute("data-dsh-better-tabs-lead",""),n!==void 0){let i=e.createElement("span");i.setAttribute("data-dsh-better-tabs-pos",""),i.textContent=String(n),r.append(i)}let o=e.createElement("span");return o.setAttribute("data-dsh-better-tabs-name",""),o.textContent=t,r.append(o),r}function Xn(e,n){for(let t of e.querySelectorAll(`[${xe}]`))if(t.getAttribute(xe)===n)return t;return null}function cl(e,n,t,r){let o=Xn(e,n),i=Xn(e,t);if(o===null||i===null)return!1;let a=o.parentElement;if(a===null)return!1;let s=r?i:i.nextSibling;return s===o?!1:(a.insertBefore(o,s),!0)}function fl(e,n){if(n===null||typeof e.clientY!="number")return!0;let t=n.getBoundingClientRect();return t==null?!0:e.clientY<t.top+t.height/2}function pl(e){let n=[];for(let t of e.querySelectorAll(`[${xe}]`)){if(t.getAttribute("draggable")!=="true")continue;let r=t.getAttribute(xe);r!==null&&r!==Q&&n.push(r)}return n}var ue="conversation.input.overlay",ti="settings.section",yl="aliases",bl=56,wl="layout",kl=57,xl="alias-watcher",ri=50,vl="skill-enhancer",Sl=ri+1,Jn="conversation.input.model",Zn="conversation.input.attachments",El=-50,Rl=-60,oi="command-popup",Cl=-100,B="better",Ll="/better/api/skill-profile",Tl=5e3,on=null;function ii(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){if(o.options.id!==oi)continue;let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}var ai={name:"dsh-better",inject:["slots","sessions","commandUi","conversation","locale","modelDirectories","remote","remote.session"],apply(e){let n=globalThis.document;e.effect(()=>e.locale.register(B,yr),"dsh-better: locale"),e.effect(()=>wr(n),"dsh-better: effort badge stylesheet"),e.effect(()=>Qr(n),"dsh-better: compaction count stylesheet"),e.effect(()=>so(n),"dsh-better: continue button stylesheet"),e.effect(()=>n===void 0?()=>{}:Lo(n,{translate:nt(e)}),"dsh-better: link address panel"),e.effect(()=>go(n),"dsh-better: image attachment stylesheet"),e.effect(()=>So(e,{translate:nt(e),currentSessionId:()=>Ie(e),openPath:d=>Bl(e,d)}),"dsh-better: image reference"),e.effect(()=>co(n),"dsh-better: settings panel surface"),e.effect(()=>n===void 0?()=>{}:Fo(e,n),"dsh-better: session title repository");let t=lt(ve()),r=nt(e),o={open:!1};e.effect(()=>{let d=ve(),l=Ye(d);e.inject?.(["layout"],p=>{Pr(p,l)});let f=(n===void 0?void 0:Or({document:n,storage:d}))?.attach();return()=>{f?.()}},"dsh-better: panel width memory"),e.effect(()=>{if(n===void 0||globalThis.window===void 0)return()=>{};let d,l=!1,u=e.inject?.(["layout"],f=>{let p=f.layout;if(p==null||typeof p.openRightbar!="function"||typeof p.closeRightbar!="function")return;let g=jr({layout:p,window:globalThis.window,document:n,storage:ve(),desktop:globalThis.dshDesktop?.protocolVersion===1}),b=Xr({layout:p,document:n,storage:ve()}),m=()=>{b(),g()};l?m():d=m});return()=>{l=!0,d?.(),d=void 0,typeof u=="function"&&u()}},"dsh-better: right panel presentation"),e.effect(()=>e.slots.inject(On,()=>e.slots.register({name:On,id:to,order:-1,locale:B},eo)),"dsh-better: compaction count"),e.effect(()=>e.slots.inject(Nn,()=>et(e.slots,{name:Nn,id:oo,order:20,locale:B,inject:d=>({submitContinue:l=>Wo(e,l)})},lo)),"dsh-better: continue button"),e.effect(()=>e.slots.inject(ue,()=>{let d={},u=ir({load:on,native:()=>ii(e.slots.entries(ue),d.component),document:n});return d.component=u,e.slots.register({name:ue,id:oi,priority:Cl,locale:B,inject:f=>{let p=_l(e,f);return{popup:Nl(e,f),catalog:p?.groups,current:p?.current??null,selectModel:g=>e.modelDirectories?.directoryFor?.(f)?.select?.(g)}}},u)}),"dsh-better: /model provider search"),e.effect(()=>e.slots.inject(Jn,()=>{let d={},u=Ho({load:on,native:()=>tt(e.slots.entries(Jn),d.component),openPicker:f=>Pl(e,f),translate:()=>Ol(e),document:n});return d.component=u,e.slots.register({name:Jn,priority:El,locale:B,inject:f=>{let p=e.modelDirectories?.directoryFor?.(f),g=e.locale.resolveText;return{sessionId:f,available:!0,directory:p?.store,load:()=>{p?.load?.()},select:b=>p?.select?.(b),resolveText:b=>nn(g?.bind(e.locale),b),renderSlot:(b,m,h)=>h?.fallback??null}}},u)}),"dsh-better: composer model trigger");let i;e.inject?.(["remote.workspaceFiles"],d=>{i=d["remote.workspaceFiles"],d.effect(()=>()=>{i=void 0},"dsh-better: workspace file reader")}),e.effect(()=>e.slots.inject(Zn,()=>{let d={},u=fr({native:()=>tt(e.slots.entries(Zn),d.component),pathOf:Dl,reader:()=>i,translate:()=>e.locale.bind?.(B)});return d.component=u,e.slots.register({name:Zn,priority:Rl,locale:B,inject:f=>({sessionId:f,readFileDrag:Al(e),phase:()=>Il(e,f)?.getSnapshot().phase})},u)}),"dsh-better: composer attachment selection");let a;e.inject?.(["inputTriggers"],d=>{a=d.inputTriggers,d.effect(()=>()=>{a=void 0},"dsh-better: alias trigger service"),d.effect(()=>d.inputTriggers.registerSource(bt({config:()=>t.getSnapshot(),translate:r,bareMenuOpen:()=>o.open,routeCommand:(l,u)=>Hl(e,u)})),"dsh-better: alias slash source")}),e.effect(()=>e.slots.inject(ue,()=>{let d=St({store:t,bareMenuOpen:o,inputStoreFor:l=>{let u=e.sessions.scope?.(l);if(!(u===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(u)?.state}catch{return}},controllerFor:l=>{let u=e.sessions.scope?.(l);if(u===void 0)return;let f=Se(e,"inputTriggers")??a;if(f!==void 0)try{return f.sessionOf(u)}catch{return}}});return et(e.slots,{name:ue,id:xl,order:ri,inject:l=>({sessionId:l})},d)}),"dsh-better: alias selector watcher"),e.effect(()=>qt(n),"dsh-better: skill enhancer stylesheet");let s=Ml(e);e.effect(()=>e.slots.inject(ue,()=>{let d=zt({scopeFor:l=>e.sessions.scope?.(l),inputStoreFor:l=>{let u=e.sessions.scope?.(l);if(!(u===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(u)?.state}catch{return}},actionsFor:l=>{let u=e.sessions.scope?.(l);if(!(u===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(u)}catch{return}},skillNamesFor:s.names,loadProfile:async(l,u)=>Fl(e,l,u,await s.pathOf(l,u)),loadUsage:(l,u)=>si(e,l,u),translate:r,document:n});return et(e.slots,{name:ue,id:vl,order:Sl,inject:l=>({sessionId:l})},d)}),"dsh-better: skill enhancer"),e.effect(()=>e.slots.inject(ti,()=>{let d=n===void 0?void 0:kt(n),l=yt({store:t,translate:r}),u=Qn(e.slots,{name:ti,id:yl,order:bl,label:()=>e.locale.bind?.(B)?.("alias.nav")??"Skill aliases",locale:B},l);return()=>{u(),d?.()}}),"dsh-better: alias settings page");let c=Xo({ledger:Wl(e.slots),storage:ve()});e.effect(()=>e.slots.inject(Kn,()=>{let d=globalThis.document,l=d===void 0?void 0:Zo(d),u=Qn(e.slots,{name:Kn,id:Uo,order:55,label:()=>e.locale.bind?.(B)?.("tabs.nav")??"Tabs"},()=>{let f=Gl(on);return f===null?null:Qo({React:f,controller:c,copy:$l(e)})});return()=>{u(),l?.()}}),"dsh-better: tab management"),e.effect(()=>c.attach(n),"dsh-better: tab visibility"),e.effect(()=>e.slots.inject("settings.section",()=>{let d=ve(),l=n===void 0?void 0:Br(n),u=Qn(e.slots,{name:"settings.section",id:wl,order:kl,label:()=>e.locale.bind?.(B)?.("layout.nav")??"Layout",locale:B},()=>Wr({float:()=>Pe(d),saveFloat:f=>Ur(d,f),grow:()=>Xe(d),saveGrow:f=>_r(d,f),translate:r}));return()=>{u(),l?.()}}),"dsh-better: layout settings page"),e.inject?.(["shortcuts"],d=>{d.effect(()=>hr(d.shortcuts,{currentSessionId:()=>Ie(e),composerMounted:()=>gr(n),focusComposer:l=>mr(e,l)},()=>e.locale.bind?.(B)?.(Ae)??"Focus message input",l=>console.warn(`dsh-better: focus command not registered (${l})`)),"dsh-better: focus composer shortcut")})}};function Al(e){return n=>Se(e,"fileDrag")?.read?.(n)}function Il(e,n){if(n===void 0)return;let t=e.sessions.scope?.(n);if(!(t===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(t)?.state}catch{return}}function tt(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}function Pl(e,n){if(n===void 0)return!1;let t=Go(e.commandUi);if(t===void 0)return!1;let r=e.sessions.scope?.(n);if(r===void 0)return!1;let o=e.commandUi.popupFor?.(r);return o===void 0||typeof o.open!="function"?!1:(o.open("model",t,$o(n),zo()),!0)}function Ol(e){return e.locale?.bind?.(B)}function Nl(e,n){let t=e.sessions.scope?.(n);if(t!==void 0)return e.commandUi.popupFor?.(t)}function _l(e,n){return e.modelDirectories?.directoryFor?.(n)?.store.getSnapshot()}function Dl(e){let n=globalThis.__DSH_HOST_PATHS__;if(n?.pathFor===void 0)return"";try{let t=n.pathFor(e);return typeof t=="string"?t:""}catch{return""}}function Qn(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function et(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function Ml(e){let n=new Map,t=new Map,r=async o=>{let i=n.get(o);if(i!==void 0)return i;let a=t.get(o);if(a!==void 0&&Date.now()-a<Tl)return;let s=Se(e,"remote.skills");if(s!==void 0)try{let c=await s.list({sessionId:o});if(!c.ok){t.set(o,Date.now());return}let d=new Map(c.value.skills.map(l=>[l.name,l]));return n.set(o,d),t.delete(o),d}catch{t.set(o,Date.now());return}};return{names:async o=>new Set((await r(o))?.keys()??[]),pathOf:async(o,i)=>(await r(o))?.get(i)?.path}}async function Fl(e,n,t,r){let o=`?sessionId=${encodeURIComponent(n)}&name=${encodeURIComponent(t)}`+(r===void 0?"":`&path=${encodeURIComponent(r)}`);try{let i=await fetch(`${Ll}${o}`,{headers:{accept:"application/json"}});return i.ok?await i.json():void 0}catch{return}}function si(e,n,t){let r=e.sessions.list??Se(e,"sessions.list");try{let o=r?.getSnapshot?.(),i=u=>{let p=o?.projectionsBySession?.[u]?.values?.skillUsage;if(typeof p!="object"||p===null)return;let g=p.counts;return typeof g=="object"&&g!==null?g:void 0},a=i(n)?.[t],s=typeof a=="number"&&Number.isFinite(a)?a:0,c=o?.byId?.[n]?.cwd;if(typeof c!="string"||c==="")return{session:s};let d=Object.keys(o?.byId??{}).map(u=>{let f=i(u),p=o?.byId?.[u]?.cwd;return{...typeof p=="string"?{cwd:p}:{},...f===void 0?{}:{usage:f}}}),l=Ut(d,c,t);return l===void 0?{session:s}:{session:s,workspace:l}}catch{return{session:0}}}function Wl(e){return{entriesOfSlot:n=>(e.entriesOfSlot??e.entries).call(e,n),subscribe:(n,t)=>e.subscribe?.(n,t)??(()=>{})}}function Bl(e,n){let t=Se(e,"sidebarRight");if(t===void 0||typeof t.openResource!="function")return!1;try{return t.openResource(Bn(n)),!0}catch{return!1}}function ve(){try{return globalThis.localStorage}catch{return}}function Se(e,n){try{return typeof e.get=="function"?e.get(n):e[n]}catch{return}}function Hl(e,n){let t=n.session?.sessionId;if(t===void 0)return;let r=e.sessions.scope?.(t);if(r===void 0)return;let o=Se(e,"inputTriggers");if(o!==void 0)try{let i=o.sessionOf(r),a=e.conversation?.input?.for?.(r)?.state,s=0,c=()=>{let d=a?.getSnapshot();if(!(d===void 0||d.draft.trim()===""||!d.draft.startsWith("/"))){try{let l=d.draft.trimStart().split(/\s/u)[0]??"";if(!l.startsWith("/")||(i.track?.(l,l.length,{tier:"plain"},d.draftRev),i.onSpace?.()===!0))return;i.dismiss?.()}catch{}s+=1,s<4&&setTimeout(c,25)}};setTimeout(c,0)}catch{}}function nt(e){return(n,t)=>{try{return e.locale.bind?.(B)?.(n,t)??n}catch{return n}}}function Gl(e){if(e===null)return null;try{let n=e("react");if(typeof n!="object"||n===null)return null;let t=n;return typeof t.createElement=="function"?t:null}catch{return null}}function $l(e){let n=e.locale.bind?.(B),t=(r,o)=>n?.(r)??o;return{heading:t("tabs.heading","Tabs"),chatLabel:t("tabs.chat","Chat"),chatNote:t("tabs.chatNote","Pinned to the front of the tab bar"),empty:t("tabs.empty","No plugin has registered a conversation tab yet."),checkboxLabel:(r,o)=>t(o?"tabs.hide":"tabs.show","{label}").replace("{label}",r)}}function zl(e){on=e}var jl=ai;

    // Hand the loader's `require` to the module's `boot` export before the
    // plugin mounts. Read from `module.exports` rather than the default export:
    // esbuild emits named exports there and the plugin object separately, so the
    // default export alone never carries `boot`.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
