window.__ModuleLoader__.load({
  id: "dsh-pr-review",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var z=Object.defineProperty;var te=Object.getOwnPropertyDescriptor;var ae=Object.getOwnPropertyNames;var ne=Object.prototype.hasOwnProperty;var ie=(e,r)=>{for(var t in r)z(e,t,{get:r[t],enumerable:!0})},oe=(e,r,t,o)=>{if(r&&typeof r=="object"||typeof r=="function")for(let i of ae(r))!ne.call(e,i)&&i!==t&&z(e,i,{get:()=>r[i],enumerable:!(o=te(r,i))||o.enumerable});return e};var de=e=>oe(z({},"__esModule",{value:!0}),e);var fe={};ie(fe,{apply:()=>ee,default:()=>ve,inject:()=>Q});module.exports=de(fe);var G="dsh-pr-review",A="conversation.view",K="pr-review";var P="pr-review",R="/pr-review/api";function N(e){if(!(e==="."||e===".."))return/^[A-Za-z0-9_.-]+$/u.test(e)?e:void 0}var M={"pr-review.tabTitle":"PR \u8BC4\u5BA1","pr-review.title":"PR \u8BC4\u5BA1","pr-review.repoLabel":"\u4ED3\u5E93","pr-review.repoPlaceholder":"owner/repo","pr-review.load":"\u52A0\u8F7D","pr-review.refresh":"\u91CD\u65B0\u8BFB\u53D6","pr-review.credentialConfigured":"\u51ED\u636E\u5DF2\u914D\u7F6E","pr-review.credentialMissing":"\u672A\u914D\u7F6E\u51ED\u636E","pr-review.loading":"\u52A0\u8F7D\u4E2D","pr-review.idleTitle":"\u8F93\u5165 Gitee \u4ED3\u5E93\u5F00\u59CB\u8BC4\u5BA1","pr-review.idleHint":"\u5F62\u5982 owner/repo\u3002\u53EA\u8BFB\u5F00\u653E PR\uFF0C\u4E0D\u505A\u4EFB\u4F55\u5199\u64CD\u4F5C\u3002","pr-review.listEmpty":"\u6CA1\u6709\u5F00\u653E\u7684 PR","pr-review.listEmptyHint":"\u8FD9\u4E2A\u4ED3\u5E93\u5F53\u524D\u6CA1\u6709\u5F00\u653E\u7684\u62C9\u53D6\u8BF7\u6C42\u3002","pr-review.pullsCount":"{count} \u4E2A\u5F00\u653E PR","pr-review.truncated":"\u5217\u8868\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 100 \u6761","pr-review.detailEmpty":"\u9009\u62E9\u5DE6\u4FA7\u4E00\u4E2A PR \u5F00\u59CB\u8BC4\u5BA1","pr-review.detailPlaceholder":"\u8BC4\u5BA1\u533A\u5C06\u5728\u8FD9\u91CC\u94FA\u5F00\u8BE5 PR \u7684\u6539\u52A8\u4E0E\u8BA8\u8BBA\u3002","pr-review.stateOpen":"\u5F00\u653E","pr-review.stateClosed":"\u5DF2\u5173\u95ED","pr-review.stateMerged":"\u5DF2\u5408\u5E76","pr-review.stateUnknown":"\u672A\u77E5","pr-review.draft":"\u8349\u7A3F","pr-review.errorNoCredential":"\u672A\u914D\u7F6E Gitee \u51ED\u636E\uFF0C\u8BF7\u5148\u5728\u5BBF\u4E3B\u51ED\u636E\u4E2D\u914D\u7F6E\u540E\u518D\u52A0\u8F7D\u3002","pr-review.errorUnauthorized":"\u51ED\u636E\u65E0\u6548\u6216\u6743\u9650\u4E0D\u8DB3","pr-review.errorNotFound":"\u4ED3\u5E93\u6216 PR \u4E0D\u5B58\u5728\uFF08\u79C1\u6709\u4ED3\u5E93\u9700\u8981\u53EF\u8BBF\u95EE\u7684\u51ED\u636E\uFF09","pr-review.errorRateLimited":"Gitee \u63A5\u53E3\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5","pr-review.errorTooLarge":"\u54CD\u5E94\u8FC7\u5927\uFF0C\u5DF2\u4E2D\u6B62\u8BFB\u53D6","pr-review.errorTimeout":"\u8BFB\u53D6\u8D85\u65F6","pr-review.errorUpstream":"Gitee \u8BFB\u53D6\u5931\u8D25","pr-review.errorBadRequest":"\u4ED3\u5E93\u683C\u5F0F\u4E0D\u6B63\u786E\uFF0C\u5E94\u4E3A owner/repo","pr-review.errorUnreadable":"\u5BBF\u4E3B\u8BFB\u53D6\u5931\u8D25","pr-review.errorUnknown":"\u8BFB\u53D6\u5217\u8868\u65F6\u51FA\u9519"},D={"pr-review.tabTitle":"PR Review","pr-review.title":"PR Review","pr-review.repoLabel":"Repository","pr-review.repoPlaceholder":"owner/repo","pr-review.load":"Load","pr-review.refresh":"Reload","pr-review.credentialConfigured":"Credential configured","pr-review.credentialMissing":"No credential configured","pr-review.loading":"Loading","pr-review.idleTitle":"Enter a Gitee repository to start reviewing","pr-review.idleHint":"In the form owner/repo. Reads open pulls only; nothing is ever written.","pr-review.listEmpty":"No open pulls","pr-review.listEmptyHint":"This repository has no open pull requests right now.","pr-review.pullsCount":"{count} open pulls","pr-review.truncated":"List truncated; showing the first 100","pr-review.detailEmpty":"Select a pull on the left to start reviewing","pr-review.detailPlaceholder":"The review pane will unfold this pull's changes and discussion here.","pr-review.stateOpen":"Open","pr-review.stateClosed":"Closed","pr-review.stateMerged":"Merged","pr-review.stateUnknown":"Unknown","pr-review.draft":"Draft","pr-review.errorNoCredential":"No Gitee credential configured. Configure one in the host credentials, then load.","pr-review.errorUnauthorized":"The credential is invalid or lacks permission","pr-review.errorNotFound":"Repository or pull not found (a private repository needs a credential that can see it)","pr-review.errorRateLimited":"Gitee is rate limiting; try again later","pr-review.errorTooLarge":"The response was too large; the read was aborted","pr-review.errorTimeout":"The read timed out","pr-review.errorUpstream":"Reading from Gitee failed","pr-review.errorBadRequest":"The repository must be in the form owner/repo","pr-review.errorUnreadable":"The host could not read the answer","pr-review.errorUnknown":"Something went wrong reading the list"};var F="data-dsh-pr-review",le=`[data-testid="pr-review"] {
  position: relative;
  display: flex;
  flex-direction: column;
  /* The host only gives the conversation view a definite height when the panel
     declares itself a composer overlay (see the attribute in view.tsx). Without
     \`flex: 1 1 auto\` plus \`align-self: stretch\` the panel sits at its content
     height inside a column flex parent, and \`height: 100%\` then resolves
     against an auto parent. */
  flex: 1 1 auto;
  align-self: stretch;
  height: 100%;
  min-height: 0;
  box-sizing: border-box;
  overflow: hidden;
  padding: 22px 26px calc(var(--dsh-composer-height, 140px) + 12px);
  color: var(--dsw-alias-label-primary, #14110d);
  background: var(--dsw-alias-bg-layer-1, #ffffff);
  font-family: var(--dsh-font-sans, ui-sans-serif, system-ui, sans-serif);
  font-size: var(--dsh-content-font-size, 14px);
  line-height: 1.45;

  --rm-mono: var(--dsh-font-mono, ui-monospace, SFMono-Regular, monospace);
  --rm-code: var(--dsh-code-font-size, 11px);
  --rm-accent: var(--dsw-alias-accent-primary, #1a7f37);
  --rm-warn: var(--dsw-alias-state-warning-primary, #9a6700);
}

/* Header: identity, the credential badge, the repository input, the actions. */
[data-testid="pr-review"] [data-rm="header"] {
  flex: none;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
}

[data-testid="pr-review"] [data-rm="title"] {
  margin: 0;
  font-size: calc(var(--dsh-content-font-size, 14px) * 17 / 14);
  font-weight: 600;
}

[data-testid="pr-review"] [data-rm="credential"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  padding: 1px 8px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  color: var(--dsw-alias-label-secondary, #6b655c);
  white-space: nowrap;
}

[data-testid="pr-review"] [data-rm="credential"][data-configured="true"] {
  color: var(--rm-accent);
  border-color: color-mix(in srgb, var(--rm-accent) 40%, transparent);
}

[data-testid="pr-review"] [data-rm="credential"][data-configured="false"] {
  color: var(--rm-warn);
  border-color: color-mix(in srgb, var(--rm-warn) 40%, transparent);
}

[data-testid="pr-review"] [data-rm="repo-field"] {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}

[data-testid="pr-review"] [data-rm="repo-label"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-testid="repo-input"] {
  font: inherit;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-primary, #14110d);
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.02));
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 4px;
  padding: 3px 8px;
  width: 18em;
}

[data-testid="pr-review"] [data-testid="repo-input"]:focus {
  outline: none;
  border-color: var(--rm-accent);
}

[data-testid="pr-review"] button {
  font: inherit;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  color: var(--dsw-alias-label-primary, #14110d);
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.02));
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 4px;
  padding: 3px 12px;
  cursor: pointer;
}

[data-testid="pr-review"] button:hover:not(:disabled) {
  border-color: var(--rm-accent);
}

[data-testid="pr-review"] button:disabled {
  opacity: 0.45;
  cursor: default;
}

/* The one-line reading above the split: how many, and whether it is the whole. */
[data-testid="pr-review"] [data-rm="summary"] {
  flex: none;
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 10px 2px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="truncated"] {
  color: var(--rm-warn);
}

/* The split: the queue on the left, the review surface on the right. */
[data-testid="pr-review"] [data-rm="split"] {
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(280px, 380px) 1fr;
  gap: 14px;
}

[data-testid="pr-review"] [data-rm="list-pane"] {
  min-height: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 6px;
  overflow: hidden;
}

[data-testid="pr-review"] [data-rm="list"] {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  outline: none;
}

[data-testid="pr-review"] [data-rm="row"] {
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-areas:
    "number title"
    "meta meta";
  column-gap: 8px;
  row-gap: 2px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
  cursor: pointer;
}

[data-testid="pr-review"] [data-rm="row"]:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.02));
}

[data-testid="pr-review"] [data-rm="row"][data-selected="true"] {
  background: color-mix(in srgb, var(--rm-accent) 10%, transparent);
  box-shadow: inset 2px 0 0 var(--rm-accent);
}

[data-testid="pr-review"] [data-rm="number"] {
  grid-area: number;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-rm="title"] {
  grid-area: title;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

[data-testid="pr-review"] [data-rm="meta"] {
  grid-area: meta;
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="branches"] {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 22em;
}

[data-testid="pr-review"] [data-rm="draft"] {
  color: var(--rm-warn);
  border: 1px solid color-mix(in srgb, var(--rm-warn) 40%, transparent);
  border-radius: 999px;
  padding: 0 6px;
}

[data-testid="pr-review"] [data-rm="detail-pane"] {
  min-height: 0;
  overflow-y: auto;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 6px;
  padding: 16px 18px;
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="detail-title"] {
  margin: 0 0 8px;
  font-size: var(--dsh-content-font-size, 14px);
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #14110d);
}

[data-testid="pr-review"] [data-rm="detail-hint"],
[data-testid="pr-review"] [data-rm="detail-empty"] {
  margin: 0;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
}

/* The states that are not a list: idle, loading, error, empty. */
[data-testid="pr-review"] [data-rm="empty"] {
  margin: auto;
  max-width: 34em;
  padding: 24px;
  text-align: center;
}

[data-testid="pr-review"] [data-rm="empty-title"] {
  margin: 0 0 6px;
  font-size: var(--dsh-content-font-size, 14px);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="empty-hint"] {
  margin: 0;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-rm="loading"],
[data-testid="pr-review"] [data-rm="error"],
[data-testid="pr-review"] [data-rm="list-empty"] {
  margin: 16px 2px;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="error"] {
  color: var(--dsw-alias-state-error-primary, #cf222e);
}

[data-testid="pr-review"] [data-rm="list-empty"] {
  margin: 0;
  padding: 20px 14px;
  text-align: center;
}
`;function W(e=typeof document>"u"?void 0:document){if(e===void 0)return;let r=e.querySelector(`style[${F}]`);if(r!==null)return r;let t=e.createElement("style");return t.setAttribute(F,""),t.textContent=le,e.head.append(t),t}var d=require("react");async function H(e,r){let t=await e(r);if(!t.ok)throw new Error(`${r} answered ${String(t.status)}`);return await t.json()}function B(e=fetch){return{async loadCredential(){return await H(e,`${R}/credential`)},async loadPulls(r,t,o="open"){let i=new URLSearchParams({owner:r,repo:t,state:o});return await H(e,`${R}/pulls?${i.toString()}`)},async loadPull(r,t,o){let i=new URLSearchParams({owner:r,repo:t,number:String(o)});return await H(e,`${R}/pull?${i.toString()}`)}}}function j(e){return[...e].sort((r,t)=>{let o=Date.parse(t.updatedAt)-Date.parse(r.updatedAt);return Number.isFinite(o)&&o!==0?o:t.number-r.number})}function X(e){return e.authorName!==""?e.authorName:e.authorLogin}function V(e){return`${e.head.ref} \u2192 ${e.base.ref}`}function Y(e){return e==="open"||e==="closed"||e==="merged"?e:"unknown"}function _(e){let t=e.trim().split("/");if(t.length!==2)return;let o=N(t[0]??""),i=N(t[1]??"");if(!(o===void 0||i===void 0))return{owner:o,repo:i}}function Z(e,r){return e.replace(/\{(\w+)\}/gu,(t,o)=>r[o]??t)}var a=require("react/jsx-runtime");function se(){let e=new Map;return{forSession(r){let t=r??"",o=e.get(t);return o===void 0&&(o={},e.set(t,o)),o}}}function pe(e,r){switch(e){case"no-credential":return r.errorNoCredential;case"unauthorized":return r.errorUnauthorized;case"not-found":return r.errorNotFound;case"rate-limited":return r.errorRateLimited;case"too-large":return r.errorTooLarge;case"timeout":return r.errorTimeout;case"upstream":return r.errorUpstream;case"bad-request":return r.errorBadRequest;case"unreadable":return r.errorUnreadable;default:return r.errorUnknown}}function ue(e,r){let t=Y(e);return t==="open"?r.stateOpen:t==="closed"?r.stateClosed:t==="merged"?r.stateMerged:r.stateUnknown}function ce({pull:e,strings:r,selected:t,tabStop:o,onSelect:i}){return(0,a.jsxs)("div",{role:"option","data-testid":"pr-row","data-rm":"row","data-number":e.number,"data-selected":t?"true":"false","data-draft":e.draft?"true":"false","aria-selected":t,tabIndex:o?0:-1,onClick:()=>i(e.number),children:[(0,a.jsxs)("span",{"data-rm":"number",children:["#",e.number]}),(0,a.jsx)("span",{"data-rm":"title",title:e.title,children:e.title}),(0,a.jsxs)("span",{"data-rm":"meta",children:[(0,a.jsx)("span",{"data-rm":"author",children:X(e)}),(0,a.jsx)("span",{"data-rm":"branches",title:V(e),children:V(e)}),(0,a.jsx)("span",{"data-rm":"state",children:ue(e.state,r)}),e.draft?(0,a.jsx)("span",{"data-rm":"draft",children:r.draft}):null]})]})}function J({strings:e,runtime:r=B()}){let t=se();return function({sessionId:i}){let s=(0,d.useMemo)(()=>t.forSession(i),[t,i]),[y,O]=(0,d.useState)(s.repo??""),[k,q]=(0,d.useState)(void 0),[v,f]=(0,d.useState)({kind:"idle"}),[g,C]=(0,d.useState)(s.selected),T=(0,d.useRef)(0),L=(0,d.useRef)(0),I=(0,d.useRef)(i),b=(0,d.useCallback)(n=>{let l=_(n);if(l===void 0){f({kind:"error",code:"bad-request"});return}s.repo=`${l.owner}/${l.repo}`;let p=++T.current;f({kind:"loading"}),r.loadPulls(l.owner,l.repo).then(u=>{if(p!==T.current)return;if(!u.ok){f({kind:"error",code:u.error});return}let m=j(u.pulls);f({kind:"ready",pulls:m,truncated:u.truncated}),C(w=>{let h=w!==void 0&&m.some(x=>x.number===w)?w:void 0;return s.selected=h,h})}).catch(()=>{p===T.current&&f({kind:"error",code:"unreadable"})})},[r,s]);(0,d.useEffect)(()=>{if(I.current!==i){I.current=i;let p=t.forSession(i);O(p.repo??""),C(p.selected),f({kind:"idle"})}let n=++L.current;r.loadCredential().then(p=>{n===L.current&&q(p)}).catch(()=>{n===L.current&&q(void 0)});let l=t.forSession(i).repo;l!==void 0&&b(l)},[i,r,t,b]);let c=v.kind==="ready"?v:void 0,U=c?.pulls.find(n=>n.number===g),$=(0,d.useCallback)(n=>{s.selected=n,C(n)},[s]),re=n=>{if(c===void 0||c.pulls.length===0)return;let l=c.pulls,p=l.findIndex(w=>w.number===g),u=w=>{let h=Math.min(l.length-1,Math.max(0,w)),x=l[h];x!==void 0&&$(x.number)},m=p===-1?0:p;if(n.key==="ArrowDown"){n.preventDefault(),u(p===-1?0:m+1);return}if(n.key==="ArrowUp"){n.preventDefault(),u(m-1);return}if(n.key==="PageDown"){n.preventDefault(),u(m+10);return}if(n.key==="PageUp"){n.preventDefault(),u(m-10);return}if(n.key==="Home"){n.preventDefault(),u(0);return}n.key==="End"&&(n.preventDefault(),u(l.length-1))};return(0,a.jsxs)("div",{"data-testid":"pr-review","data-conversation-composer-overlay":"",children:[(0,a.jsxs)("div",{"data-rm":"header",children:[(0,a.jsx)("h2",{"data-rm":"title",children:e.title}),(0,a.jsx)("span",{"data-rm":"credential","data-testid":"credential-status","data-configured":k?.configured===!0?"true":"false",children:k===void 0?"":k.configured?e.credentialConfigured:e.credentialMissing}),(0,a.jsxs)("label",{"data-rm":"repo-field",children:[(0,a.jsx)("span",{"data-rm":"repo-label",children:e.repoLabel}),(0,a.jsx)("input",{"data-testid":"repo-input",type:"text",value:y,placeholder:e.repoPlaceholder,spellCheck:!1,onChange:n=>O(n.target.value),onKeyDown:n=>{n.key==="Enter"&&b(y)}})]}),(0,a.jsx)("button",{type:"button","data-testid":"load",onClick:()=>b(y),children:e.load}),(0,a.jsx)("button",{type:"button","data-testid":"refresh",onClick:()=>b(y),disabled:_(y)===void 0,children:e.refresh})]}),v.kind==="idle"?(0,a.jsxs)("div",{"data-rm":"empty",children:[(0,a.jsx)("p",{"data-rm":"empty-title",children:e.idleTitle}),(0,a.jsx)("p",{"data-rm":"empty-hint",children:e.idleHint})]}):null,v.kind==="loading"?(0,a.jsx)("p",{"data-rm":"loading",children:e.loading}):null,v.kind==="error"?(0,a.jsx)("p",{"data-rm":"error",children:pe(v.code,e)}):null,c!==void 0?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{"data-rm":"summary",children:[(0,a.jsx)("span",{"data-rm":"count",children:Z(e.pullsCount,{count:String(c.pulls.length)})}),c.truncated?(0,a.jsx)("span",{"data-rm":"truncated",children:e.truncated}):null]}),(0,a.jsxs)("div",{"data-rm":"split",children:[(0,a.jsx)("div",{"data-rm":"list-pane",children:(0,a.jsx)("div",{"data-rm":"list","data-testid":"pr-list",role:"listbox","aria-label":e.repoLabel,"data-page-keys":"own",tabIndex:-1,onKeyDown:re,children:c.pulls.length===0?(0,a.jsxs)("p",{"data-rm":"list-empty",children:[e.listEmpty,(0,a.jsx)("br",{}),e.listEmptyHint]}):c.pulls.map((n,l)=>(0,a.jsx)(ce,{pull:n,strings:e,selected:n.number===g,tabStop:n.number===g||g===void 0&&l===0,onSelect:$},n.number))})}),(0,a.jsx)("div",{"data-rm":"detail-pane","data-testid":"pr-detail-placeholder",children:U===void 0?(0,a.jsx)("p",{"data-rm":"detail-empty",children:e.detailEmpty}):(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("p",{"data-rm":"detail-title",children:["#",U.number," ",U.title]}),(0,a.jsx)("p",{"data-rm":"detail-hint",children:e.detailPlaceholder})]})})]})]}):null]})}}var Q=["slots","locale","workbench"],E,S;function we(e){let r=e.locale.getSnapshot?.();return typeof r?.active=="string"?r.active:"zh"}function ee(e){W();let r=e.locale.bind(P);E?.();let t=e.locale.register(P,{zh:M,en:D});E=t;let o=J({strings:{title:r("pr-review.title"),repoLabel:r("pr-review.repoLabel"),repoPlaceholder:r("pr-review.repoPlaceholder"),load:r("pr-review.load"),refresh:r("pr-review.refresh"),credentialConfigured:r("pr-review.credentialConfigured"),credentialMissing:r("pr-review.credentialMissing"),loading:r("pr-review.loading"),idleTitle:r("pr-review.idleTitle"),idleHint:r("pr-review.idleHint"),listEmpty:r("pr-review.listEmpty"),listEmptyHint:r("pr-review.listEmptyHint"),pullsCount:r("pr-review.pullsCount"),truncated:r("pr-review.truncated"),detailEmpty:r("pr-review.detailEmpty"),detailPlaceholder:r("pr-review.detailPlaceholder"),stateOpen:r("pr-review.stateOpen"),stateClosed:r("pr-review.stateClosed"),stateMerged:r("pr-review.stateMerged"),stateUnknown:r("pr-review.stateUnknown"),draft:r("pr-review.draft"),errorNoCredential:r("pr-review.errorNoCredential"),errorUnauthorized:r("pr-review.errorUnauthorized"),errorNotFound:r("pr-review.errorNotFound"),errorRateLimited:r("pr-review.errorRateLimited"),errorTooLarge:r("pr-review.errorTooLarge"),errorTimeout:r("pr-review.errorTimeout"),errorUpstream:r("pr-review.errorUpstream"),errorBadRequest:r("pr-review.errorBadRequest"),errorUnreadable:r("pr-review.errorUnreadable"),errorUnknown:r("pr-review.errorUnknown")}}),i;return e.slots.inject(A,()=>{S?.();let s=e.slots.register({name:A,id:K,order:116,label:()=>we(e).startsWith("zh")?M["pr-review.tabTitle"]:D["pr-review.tabTitle"],locale:P},o);return S=s,i=s,()=>{s(),S===s&&(S=void 0)}}),()=>{i?.(),E===t&&(t(),E=void 0)}}var ve={name:G,inject:Q,apply:ee};

    return module.exports.default ?? module.exports;
  }
});
