window.__ModuleLoader__.load({
  id: "dsh-pr-review",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var xe=Object.defineProperty;var hr=Object.getOwnPropertyDescriptor;var br=Object.getOwnPropertyNames;var xr=Object.prototype.hasOwnProperty;var Rr=(e,r)=>{for(var n in r)xe(e,n,{get:r[n],enumerable:!0})},kr=(e,r,n,i)=>{if(r&&typeof r=="object"||typeof r=="function")for(let a of br(r))!xr.call(e,a)&&a!==n&&xe(e,a,{get:()=>r[a],enumerable:!(i=hr(r,a))||i.enumerable});return e};var Pr=e=>kr(xe({},"__esModule",{value:!0}),e);var Wr={};Rr(Wr,{apply:()=>cr,boot:()=>jr,default:()=>Kr,inject:()=>pr});module.exports=Pr(Wr);var M="dsh-pr-review",Re="conversation.view",C="pr-review";var de="pr-review",U="/pr-review/api";function K(e){if(!(e==="."||e===".."))return/^[A-Za-z0-9_.-]+$/u.test(e)?e:void 0}var ke={"pr-review.tabTitle":"PR \u8BC4\u5BA1","pr-review.title":"PR \u8BC4\u5BA1","pr-review.repoLabel":"\u4ED3\u5E93","pr-review.repoPlaceholder":"owner/repo","pr-review.load":"\u52A0\u8F7D","pr-review.refresh":"\u91CD\u65B0\u8BFB\u53D6","pr-review.credentialConfigured":"\u51ED\u636E\u5DF2\u914D\u7F6E","pr-review.credentialMissing":"\u672A\u914D\u7F6E\u51ED\u636E","pr-review.loading":"\u52A0\u8F7D\u4E2D","pr-review.idleTitle":"\u8F93\u5165 Gitee \u4ED3\u5E93\u5F00\u59CB\u8BC4\u5BA1","pr-review.idleHint":"\u5F62\u5982 owner/repo\u3002\u53EA\u8BFB\u5F00\u653E PR\uFF0C\u4E0D\u505A\u4EFB\u4F55\u5199\u64CD\u4F5C\u3002","pr-review.listEmpty":"\u6CA1\u6709\u5F00\u653E\u7684 PR","pr-review.listEmptyHint":"\u8FD9\u4E2A\u4ED3\u5E93\u5F53\u524D\u6CA1\u6709\u5F00\u653E\u7684\u62C9\u53D6\u8BF7\u6C42\u3002","pr-review.pullsCount":"{count} \u4E2A\u5F00\u653E PR","pr-review.truncated":"\u5217\u8868\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 100 \u6761","pr-review.detailEmpty":"\u9009\u62E9\u5DE6\u4FA7\u4E00\u4E2A PR \u5F00\u59CB\u8BC4\u5BA1","pr-review.filesCount":"{count} \u4E2A\u6539\u52A8\u6587\u4EF6","pr-review.filesTruncated":"\u5BF9\u6BD4\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u90E8\u5206\u6587\u4EF6","pr-review.filesEmpty":"\u8FD9\u4E2A PR \u6CA1\u6709\u6587\u4EF6\u6539\u52A8","pr-review.diffEmpty":"\u9009\u62E9\u5DE6\u4FA7\u4E00\u4E2A\u6587\u4EF6\u67E5\u770B\u6539\u52A8","pr-review.diffTruncated":"\u8865\u4E01\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u53D8\u66F4\u5757","pr-review.diffBinary":"\u4E8C\u8FDB\u5236\u6587\u4EF6 {size}","pr-review.diffUnknownSize":"\u672A\u77E5\u5927\u5C0F","pr-review.diffNoChange":"\u8BE5\u6587\u4EF6\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5DEE\u5F02","pr-review.diffBadRequest":"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u6587\u4EF6","pr-review.assigneesLabel":"\u8BC4\u5BA1\u4EBA","pr-review.accepted":"\u5DF2\u63A5\u53D7","pr-review.pendingReview":"\u5F85\u8BC4\u5BA1","pr-review.fileStatusAdded":"\u65B0\u589E","pr-review.fileStatusModified":"\u4FEE\u6539","pr-review.fileStatusRemoved":"\u5220\u9664","pr-review.fileStatusRenamed":"\u91CD\u547D\u540D","pr-review.fileStatusUnknown":"\u672A\u77E5","pr-review.stateOpen":"\u5F00\u653E","pr-review.stateClosed":"\u5DF2\u5173\u95ED","pr-review.stateMerged":"\u5DF2\u5408\u5E76","pr-review.stateUnknown":"\u672A\u77E5","pr-review.draft":"\u8349\u7A3F","pr-review.errorNoCredential":"\u672A\u914D\u7F6E Gitee \u51ED\u636E\uFF0C\u8BF7\u5148\u5728\u5BBF\u4E3B\u51ED\u636E\u4E2D\u914D\u7F6E\u540E\u518D\u52A0\u8F7D\u3002","pr-review.errorUnauthorized":"\u51ED\u636E\u65E0\u6548\u6216\u6743\u9650\u4E0D\u8DB3","pr-review.errorNotFound":"\u4ED3\u5E93\u6216 PR \u4E0D\u5B58\u5728\uFF08\u79C1\u6709\u4ED3\u5E93\u9700\u8981\u53EF\u8BBF\u95EE\u7684\u51ED\u636E\uFF09","pr-review.errorRateLimited":"Gitee \u63A5\u53E3\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5","pr-review.errorTooLarge":"\u54CD\u5E94\u8FC7\u5927\uFF0C\u5DF2\u4E2D\u6B62\u8BFB\u53D6","pr-review.errorTimeout":"\u8BFB\u53D6\u8D85\u65F6","pr-review.errorUpstream":"Gitee \u8BFB\u53D6\u5931\u8D25","pr-review.errorBadRequest":"\u4ED3\u5E93\u683C\u5F0F\u4E0D\u6B63\u786E\uFF0C\u5E94\u4E3A owner/repo","pr-review.errorUnreadable":"\u5BBF\u4E3B\u8BFB\u53D6\u5931\u8D25","pr-review.errorUnknown":"\u8BFB\u53D6\u5217\u8868\u65F6\u51FA\u9519","pr-review.commentsGeneral":"\u603B\u8BC4","pr-review.detailUnavailable":"\u8BE6\u60C5\u7EC4\u4EF6\u52A0\u8F7D\u5931\u8D25\uFF0C\u91CD\u65B0\u9009\u62E9\u8BE5 PR \u91CD\u8BD5","pr-review.quotePull":"\u5F15\u7528","pr-review.quoteFile":"\u5F15\u7528\u6587\u4EF6","pr-review.quoteLines":"\u5F15\u7528\u884C","pr-review.referenceFailed":"\u5F15\u7528\u5199\u5165\u5931\u8D25"},Pe={"pr-review.tabTitle":"PR Review","pr-review.title":"PR Review","pr-review.repoLabel":"Repository","pr-review.repoPlaceholder":"owner/repo","pr-review.load":"Load","pr-review.refresh":"Reload","pr-review.credentialConfigured":"Credential configured","pr-review.credentialMissing":"No credential configured","pr-review.loading":"Loading","pr-review.idleTitle":"Enter a Gitee repository to start reviewing","pr-review.idleHint":"In the form owner/repo. Reads open pulls only; nothing is ever written.","pr-review.listEmpty":"No open pulls","pr-review.listEmptyHint":"This repository has no open pull requests right now.","pr-review.pullsCount":"{count} open pulls","pr-review.truncated":"List truncated; showing the first 100","pr-review.detailEmpty":"Select a pull on the left to start reviewing","pr-review.filesCount":"{count} changed files","pr-review.filesTruncated":"Comparison truncated; showing part of the files","pr-review.filesEmpty":"This pull changes no files","pr-review.diffEmpty":"Select a file on the left to read its changes","pr-review.diffTruncated":"Patch truncated; showing hunks only","pr-review.diffBinary":"Binary file {size}","pr-review.diffUnknownSize":"unknown size","pr-review.diffNoChange":"No visible changes in this file","pr-review.diffBadRequest":"This file cannot be read","pr-review.assigneesLabel":"Reviewers","pr-review.accepted":"accepted","pr-review.pendingReview":"pending","pr-review.fileStatusAdded":"Added","pr-review.fileStatusModified":"Modified","pr-review.fileStatusRemoved":"Deleted","pr-review.fileStatusRenamed":"Renamed","pr-review.fileStatusUnknown":"Unknown","pr-review.stateOpen":"Open","pr-review.stateClosed":"Closed","pr-review.stateMerged":"Merged","pr-review.stateUnknown":"Unknown","pr-review.draft":"Draft","pr-review.errorNoCredential":"No Gitee credential configured. Configure one in the host credentials, then load.","pr-review.errorUnauthorized":"The credential is invalid or lacks permission","pr-review.errorNotFound":"Repository or pull not found (a private repository needs a credential that can see it)","pr-review.errorRateLimited":"Gitee is rate limiting; try again later","pr-review.errorTooLarge":"The response was too large; the read was aborted","pr-review.errorTimeout":"The read timed out","pr-review.errorUpstream":"Reading from Gitee failed","pr-review.errorBadRequest":"The repository must be in the form owner/repo","pr-review.errorUnreadable":"The host could not read the answer","pr-review.errorUnknown":"Something went wrong reading the list","pr-review.commentsGeneral":"General comments","pr-review.detailUnavailable":"The detail component failed to load; select the pull again to retry","pr-review.quotePull":"Quote","pr-review.quoteFile":"Quote file","pr-review.quoteLines":"Quote lines","pr-review.referenceFailed":"Could not write the reference"};var Ae="client.highlight.js",Se=new Map,Ne=null,W=null;function Ve(e){Ne=e}function Sr(){if(W!==null)return W;let e=Ne;if(e===null||typeof e.async!="function")return Promise.reject(new Error(`${M}: the loader require was not handed over`));let r=e.async(`./${Ae}`).then(n=>{let i=n;if(i===null||typeof i.languageOf!="function"||i.renderer!=="highlight")throw new Error(`${M}: chunk ${Ae} is not the highlighter`);return i.boot?.(e),i});return W=r,r.catch(()=>{W===r&&(W=null)}),r}function Oe(){return{async highlight(e,r){let n;try{n=await Sr()}catch{return Se}let i=n.languageOf(e,r.firstLine);if(i===null)return Se;try{let a=await Promise.all(r.blocks.map(async u=>({old:u.old===""?[]:await n.tokenize(u.old,i),new:u.new===""?[]:await n.tokenize(u.new,i)}))),l=new Map;for(let u of r.lines){let y=a[u.block];y!==void 0&&l.set(u.key,(u.side==="old"?y.old:y.new)[u.line]??[])}return l}catch{return Se}}}}var Be="client.detail.js",_e=null,Q=null;function Ge(e){_e=e}function Cr(){if(Q!==null)return Q;let e=_e;if(e===null||typeof e.async!="function")return Promise.reject(new Error(`${M}: the loader require was not handed over`));let r=e.async(`./${Be}`).then(n=>{let i=n;if(i===null||i.renderer!=="detail"||typeof i.DiffBody!="function"||typeof i.ThreadList!="function"||typeof i.indexComments!="function"||typeof i.prReferencePayload!="function"||typeof i.insertReference!="function"||typeof i.ensureStyles!="function")throw new Error(`${M}: chunk ${Be} is not the detail surface`);return i});return Q=r,r.catch(()=>{Q===r&&(Q=null)}),r}function je(){return{load:Cr}}function Ke(e){return[...e].sort((r,n)=>{let i=Date.parse(n.updatedAt)-Date.parse(r.updatedAt);return Number.isFinite(i)&&i!==0?i:n.number-r.number})}function Te(e){return e.authorName!==""?e.authorName:e.authorLogin}function X(e){return`${e.head.ref} \u2192 ${e.base.ref}`}function We(e){return e==="open"||e==="closed"||e==="merged"?e:"unknown"}function z(e){let n=e.trim().split("/");if(n.length!==2)return;let i=K(n[0]??""),a=K(n[1]??"");if(!(i===void 0||a===void 0))return{owner:i,repo:a}}function Le(e,r){return e.replace(/\{(\w+)\}/gu,(n,i)=>r[i]??n)}function Qe(e){return[...e].sort((r,n)=>{let i=n.additions+n.deletions-(r.additions+r.deletions);return i!==0?i:r.filename<n.filename?-1:r.filename>n.filename?1:0})}function Xe(e){return e==="added"?"A":e==="modified"?"M":e==="removed"?"D":e==="renamed"?"R":"?"}function Ye(e){return{additions:e.additions>0?e.additions:null,deletions:e.deletions>0?e.deletions:null}}var Tr="\u2212";function Ze(e){let r=[];return e.additions!==null&&r.push(`+${String(e.additions)}`),e.deletions!==null&&r.push(`${Tr}${String(e.deletions)}`),r.join(" ")}function Je(e){let r=e.lastIndexOf("/");return r===-1?{dir:"",name:e}:{dir:e.slice(0,r+1),name:e.slice(r+1)}}var Ce="pr:gitee:";function er(e){return e===void 0?"":e[0]===e[1]?`#L${String(e[0])}`:`#L${String(e[0])}-L${String(e[1])}`}function rr(e){let r=e.path===void 0?"":`:${e.path}`,n=e.path===void 0?"":er(e.lines);return`${Ce}${e.owner}/${e.repo}:${String(e.number)}${r}${n}`}function Lr(e){return e===""||e.startsWith("/")?!1:e.split("/").every(r=>r!==""&&r!=="."&&r!=="..")}function le(e){if(e===void 0||!e.startsWith(Ce))return;let r=e.slice(Ce.length),n=r.indexOf("#"),i=n<0?r:r.slice(0,n),a=n<0?void 0:r.slice(n+1),l=i.split(":");if(l.length<2||l.length>3)return;let u=(l[0]??"").split("/");if(u.length!==2)return;let y=K(u[0]??""),h=K(u[1]??"");if(y===void 0||h===void 0||!/^\d+$/u.test(l[1]??""))return;let g=Number(l[1]);if(!Number.isSafeInteger(g)||g<1)return;let v=l[2];if(!(v!==void 0&&!Lr(v))){if(a!==void 0){if(v===void 0)return;let b=/^L(\d+)(?:-L(\d+))?$/u.exec(a);if(b===null)return;let x=Number(b[1]),c=b[2]===void 0?x:Number(b[2]);return x<1||c<1||!Number.isSafeInteger(x)||!Number.isSafeInteger(c)?void 0:{owner:y,repo:h,number:g,path:v,lines:x<=c?[x,c]:[c,x]}}return v===void 0?{owner:y,repo:h,number:g}:{owner:y,repo:h,number:g,path:v}}}function De(e){let r=`[gitee pr ${e.owner}/${e.repo}#${String(e.number)}]`;return e.path===void 0?r:`${r} ${e.path}${er(e.lines)}`}var Dr="lionad.pr-review",Er="@";function Fr(e){if(!Array.isArray(e)||e.length!==2)return;let[r,n]=e;if(!(typeof r!="number"||typeof n!="number")&&!(!Number.isInteger(r)||!Number.isInteger(n)||r<1||n<1))return r<=n?[r,n]:[n,r]}function Ee(e){let r;try{r=JSON.parse(e)}catch{return}if(r===null||typeof r!="object")return;let n=r;if(typeof n.owner!="string"||typeof n.repo!="string"||typeof n.number!="number"||!Number.isSafeInteger(n.number)||n.number<1)return;let i=typeof n.path=="string"&&n.path!==""?n.path:void 0,a=i===void 0?void 0:Fr(n.lines);return{owner:n.owner,repo:n.repo,number:n.number,...i===void 0?{}:{path:i},...a===void 0?{}:{lines:a}}}function qr(e){let r=Ee(e);return r===void 0?e:De(r)}function Ir(e){let r=Ee(e);return r===void 0?e:De(r)}function nr(e){if(e===null||typeof e!="object")return{};let r=e,n=r.views,i=n?.open,a=r.openView,l=r.viewFocus,u=l?.request,y=l?.take,h=r.openViewOrSwitch,g=r.currentSessionId;return{openView:typeof i=="function"?(v,b,x)=>i.call(n,v,b,x):typeof a=="function"?(v,b,x)=>a.call(r,b,x):void 0,requestFocus:typeof u=="function"?(v,b)=>{u.call(l,v,b)}:void 0,takeFocus:typeof y=="function"?v=>{y.call(l,v)}:void 0,openViewOrSwitch:typeof h=="function"?(v,b)=>h.call(r,v,b):void 0,currentSessionId:typeof g=="function"?()=>g.call(r):void 0}}function Mr(e){if(e===null||typeof e!="object")return;let r=e;if(typeof r.id=="string"&&r.id!=="")return r.id;if(typeof r.sessionId=="string"&&r.sessionId!=="")return r.sessionId}function $r(e,r,n){let i=Ee(n);if(i===void 0||r===void 0||r==="")return!1;let a=e.currentSessionId?.();if(a!==void 0&&a!==r)return!1;let l=rr(i);return e.openView?.(r,C,l)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(C,l),e.openViewOrSwitch?.(C)?.opened===!0?!0:(e.takeFocus?.(C),!1)):e.openViewOrSwitch?.(C,l)?.focused===!0}function tr(e){return r=>{let n=e.get?.("sessions"),i=e.get?.("conversation");if(n?.scope===void 0||i?.input?.for===void 0)return;let a;try{let h=n.scope(r);if(h===void 0)return;a=i.input.for(h)}catch{return}if(a==null)return;let l=a.insertReference,u=a.focus,y=a.notify;return{...typeof l=="function"?{insertReference:(h,g)=>l.call(a,h,g)}:{},...typeof u=="function"?{focus:()=>u.call(a)}:{},...typeof y=="function"?{notify:(h,g)=>y.call(a,h,g)}:{}}}}function ir(e){if(e===null||typeof e!="object")return;let r=e.viewFocus;if(r===null||typeof r!="object")return;let n=r;if(typeof n.take!="function")return;let i=n.take,a=n.subscribe;return{take:l=>i.call(r,l),...typeof a=="function"?{subscribe:l=>a.call(r,l)}:{}}}function Hr(e=()=>({})){return{trigger:Er,name:Dr,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:qr,async serialize(r){return Ir(r)}},openReference(r,n){let i=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof i!="string")return!1;try{let a=e(),l=Mr(r)??a.currentSessionId?.();return $r(a,l,i)}catch{return!1}}}}function Ur(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function or(e,r){let n=Hr(r),i,a=()=>{i?.(),i=void 0},l={get available(){return i!==void 0},dispose:a};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],u=>{u.effect(()=>(i=u.inputTriggers.registerSource(n),a),"dsh-pr-review: reference source")}),l}catch{}try{let u=e.get?.("inputTriggers");if(Ur(u))return i=u.registerSource(n),l}catch{}return l}var ar="data-dsh-pr-review",zr=`[data-testid="pr-review"] {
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
  --rm-add: var(--dsw-alias-state-success-primary, #1a7f37);
  --rm-del: var(--dsw-alias-state-error-primary, #cf222e);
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

/* The detail pane: meta header on top, the file list and the diff below.
   It is a size container so the inner split can stack when the pane is too
   narrow for two columns \u2014 the host's panel width is not ours to assume. */
[data-testid="pr-review"] [data-rm="detail-pane"] {
  container-type: inline-size;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 6px;
  padding: 14px 16px;
}

[data-testid="pr-review"] [data-rm="detail-empty"] {
  margin: auto;
  text-align: center;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

/* Meta header: the pull's identity, read before any of its files. */
[data-testid="pr-review"] [data-rm="pull-meta"] {
  flex: none;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
}

[data-testid="pr-review"] [data-rm="meta-title"] {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}

[data-testid="pr-review"] [data-rm="meta-number"] {
  flex: none;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-rm="meta-name"] {
  margin: 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(var(--dsh-content-font-size, 14px) * 15 / 14);
  font-weight: 600;
}

[data-testid="pr-review"] [data-rm="meta-state"] {
  flex: none;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--rm-accent);
}

[data-testid="pr-review"] [data-rm="meta-sub"] {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin-top: 4px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="meta-branches"] {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

[data-testid="pr-review"] [data-rm="meta-assignees"] {
  display: inline-flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 10px;
}

[data-testid="pr-review"] [data-rm="assignees-label"] {
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-rm="assignee"][data-accept="true"] {
  color: var(--rm-add);
}

/* General comments: the PR-level conversation, under the meta header and
   above the files. Bounded and scrolling so a long thread cannot push the
   diff out of the pane; the cards themselves are the detail chunk's. */
[data-testid="pr-review"] [data-rm="general-comments"] {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 32%;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 8px 0;
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
}

[data-testid="pr-review"] [data-rm="general-title"] {
  margin: 0;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #6b655c);
}

/* A comments read that failed is a note, not a broken diff. */
[data-testid="pr-review"] [data-rm="comments-error"] {
  flex: none;
  margin: 4px 0 0;
  font-size: var(--rm-code);
  color: var(--rm-warn);
}

/* The inner split: the file list beside the diff, each scrolling alone. */
[data-testid="pr-review"] [data-rm="review-split"] {
  flex: 1 1 auto;
  display: flex;
  gap: 16px;
  min-height: 0;
  padding-top: 10px;
}

[data-testid="pr-review"] [data-rm="files-pane"] {
  /* Shrinks before the diff does: a clipped path is readable, a zero-width
     diff column wraps every character onto its own line. */
  flex: 0 1 250px;
  box-sizing: border-box;
  min-width: 150px;
  display: flex;
  flex-direction: column;
  min-height: 0;
  padding-right: 12px;
  border-right: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
}

/* Too narrow for two columns: the file list becomes a band above the diff. */
@container (max-width: 560px) {
  [data-testid="pr-review"] [data-rm="review-split"] {
    flex-direction: column;
    gap: 10px;
  }
  [data-testid="pr-review"] [data-rm="files-pane"] {
    flex: none;
    width: auto;
    min-width: 0;
    max-height: 160px;
    padding-right: 0;
    padding-bottom: 8px;
    border-right: none;
    border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
  }
}

[data-testid="pr-review"] [data-rm="files-summary"] {
  flex: none;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 2px 8px;
  padding: 0 2px 8px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="quote"] {
  flex: none;
  margin-left: auto;
  padding: 1px 8px;
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="diff-toolbar"] {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 2px 6px;
}

[data-testid="pr-review"] [data-rm="selection-label"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="files-truncated"] {
  color: var(--rm-warn);
}

[data-testid="pr-review"] [data-rm="files-empty"] {
  margin: 16px 2px;
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="files"] {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  outline: none;
}

[data-testid="pr-review"] [data-rm="file-row"] {
  display: grid;
  grid-template-columns: 1.4em minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 6px;
  padding: 5px 8px;
  border-radius: 6px;
  cursor: pointer;
}

[data-testid="pr-review"] [data-rm="file-row"]:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.02));
}

[data-testid="pr-review"] [data-rm="file-row"][data-selected="true"] {
  background: color-mix(in srgb, var(--rm-accent) 10%, transparent);
  box-shadow: inset 2px 0 0 var(--rm-accent);
}

[data-testid="pr-review"] [data-rm="file-mark"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  text-align: center;
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="file-mark"][data-status="added"] {
  color: var(--rm-add);
}

[data-testid="pr-review"] [data-rm="file-mark"][data-status="removed"] {
  color: var(--rm-del);
}

[data-testid="pr-review"] [data-rm="file-mark"][data-status="renamed"] {
  color: var(--rm-warn);
}

[data-testid="pr-review"] [data-rm="file-path"] {
  display: flex;
  min-width: 0;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
}

/* The directory yields its tail to the ellipsis; the file name is what a
   reviewer scans for, so it never truncates while the directory still can. */
[data-testid="pr-review"] [data-rm="file-dir"] {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-rm="file-name"] {
  flex: none;
  white-space: nowrap;
  font-weight: 500;
}

[data-testid="pr-review"] [data-rm="file-churn"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary, #6b655c);
  white-space: nowrap;
}

/* The diff pane. */
[data-testid="pr-review"] [data-rm="diff-pane"] {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

[data-testid="pr-review"] [data-rm="diff-empty"],
[data-testid="pr-review"] [data-rm="diff-nochange"],
[data-testid="pr-review"] [data-rm="diff-binary"] {
  margin: 24px 0;
  text-align: center;
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="diff-truncated"] {
  flex: none;
  margin: 0 0 6px;
  font-size: var(--rm-code);
  color: var(--rm-warn);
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
`;function dr(e=typeof document>"u"?void 0:document){if(e===void 0)return;let r=e.querySelector(`style[${ar}]`);if(r!==null)return r;let n=e.createElement("style");return n.setAttribute(ar,""),n.textContent=zr,e.head.append(n),n}var s=require("react");async function B(e,r){let n=await e(r);if(!n.ok)throw new Error(`${r} answered ${String(n.status)}`);return await n.json()}function lr(e=fetch){return{async loadCredential(){return await B(e,`${U}/credential`)},async loadPulls(r,n,i="open"){let a=new URLSearchParams({owner:r,repo:n,state:i});return await B(e,`${U}/pulls?${a.toString()}`)},async loadPull(r,n,i){let a=new URLSearchParams({owner:r,repo:n,number:String(i)});return await B(e,`${U}/pull?${a.toString()}`)},async loadFiles(r,n,i){let a=new URLSearchParams({owner:r,repo:n,number:String(i)});return await B(e,`${U}/files?${a.toString()}`)},async loadDiff(r,n,i,a){let l=new URLSearchParams({owner:r,repo:n,number:String(i),path:a});return await B(e,`${U}/diff?${l.toString()}`)},async loadComments(r,n,i){let a=new URLSearchParams({owner:r,repo:n,number:String(i)});return await B(e,`${U}/comments?${a.toString()}`)}}}var o=require("react/jsx-runtime");function Ar(){let e=new Map;return{forSession(r){let n=r??"",i=e.get(n);return i===void 0&&(i={},e.set(n,i)),i}}}function Fe(e,r){switch(e){case"no-credential":return r.errorNoCredential;case"unauthorized":return r.errorUnauthorized;case"not-found":return r.errorNotFound;case"rate-limited":return r.errorRateLimited;case"too-large":return r.errorTooLarge;case"timeout":return r.errorTimeout;case"upstream":return r.errorUpstream;case"bad-request":return r.errorBadRequest;case"unreadable":return r.errorUnreadable;default:return r.errorUnknown}}function sr(e,r){return e==="bad-request"?r.diffBadRequest:Fe(e,r)}function ur(e,r){let n=We(e);return n==="open"?r.stateOpen:n==="closed"?r.stateClosed:n==="merged"?r.stateMerged:r.stateUnknown}function Nr(e,r){return e==="added"?r.fileStatusAdded:e==="modified"?r.fileStatusModified:e==="removed"?r.fileStatusRemoved:e==="renamed"?r.fileStatusRenamed:r.fileStatusUnknown}function Vr({pull:e,strings:r,selected:n,tabStop:i,onSelect:a}){return(0,o.jsxs)("div",{role:"option","data-testid":"pr-row","data-rm":"row","data-number":e.number,"data-selected":n?"true":"false","data-draft":e.draft?"true":"false","aria-selected":n,tabIndex:i?0:-1,onClick:()=>a(e.number),children:[(0,o.jsxs)("span",{"data-rm":"number",children:["#",e.number]}),(0,o.jsx)("span",{"data-rm":"title",title:e.title,children:e.title}),(0,o.jsxs)("span",{"data-rm":"meta",children:[(0,o.jsx)("span",{"data-rm":"author",children:Te(e)}),(0,o.jsx)("span",{"data-rm":"branches",title:X(e),children:X(e)}),(0,o.jsx)("span",{"data-rm":"state",children:ur(e.state,r)}),e.draft?(0,o.jsx)("span",{"data-rm":"draft",children:r.draft}):null]})]})}function Or({pull:e,strings:r,onQuote:n}){return(0,o.jsxs)("div",{"data-rm":"pull-meta","data-testid":"pr-meta",children:[(0,o.jsxs)("div",{"data-rm":"meta-title",children:[(0,o.jsxs)("span",{"data-rm":"meta-number",children:["#",e.number]}),(0,o.jsx)("h3",{"data-rm":"meta-name",title:e.title,children:e.title}),(0,o.jsx)("span",{"data-rm":"meta-state",children:ur(e.state,r)}),e.draft?(0,o.jsx)("span",{"data-rm":"draft",children:r.draft}):null,(0,o.jsx)("button",{type:"button","data-rm":"quote","data-testid":"quote-pull",onClick:n,children:r.quotePull})]}),(0,o.jsxs)("div",{"data-rm":"meta-sub",children:[(0,o.jsx)("span",{"data-rm":"meta-author",children:Te(e)}),(0,o.jsx)("span",{"data-rm":"meta-branches",title:X(e),children:X(e)}),e.assignees.length>0?(0,o.jsxs)("span",{"data-rm":"meta-assignees",children:[(0,o.jsx)("span",{"data-rm":"assignees-label",children:r.assigneesLabel}),e.assignees.map(i=>(0,o.jsxs)("span",{"data-rm":"assignee","data-accept":i.accept?"true":"false",children:[i.login," \xB7 ",i.accept?r.accepted:r.pendingReview]},i.login))]}):null]})]})}function Br({file:e,strings:r,selected:n,tabStop:i,onSelect:a}){let l=Je(e.filename),u=Ze(Ye(e));return(0,o.jsxs)("div",{role:"option","data-testid":"pr-file-row","data-rm":"file-row","data-path":e.filename,"data-status":e.status,"data-selected":n?"true":"false","aria-selected":n,tabIndex:i?0:-1,onClick:()=>a(e.filename),children:[(0,o.jsx)("span",{"data-rm":"file-mark","data-status":e.status,title:Nr(e.status,r),children:Xe(e.status)}),(0,o.jsxs)("span",{"data-rm":"file-path",title:e.filename,children:[(0,o.jsx)("span",{"data-rm":"file-dir",children:l.dir}),(0,o.jsx)("span",{"data-rm":"file-name",children:l.name})]}),u===""?null:(0,o.jsx)("span",{"data-rm":"file-churn",children:u})]})}function fr({strings:e,runtime:r=lr(),highlighter:n=Oe(),detail:i=je(),resolveReference:a,referenceSourceAvailable:l,focusQueue:u}){let y=Ar();return function({sessionId:g,viewRequest:v,completeViewRequest:b,inputActions:x}){let c=(0,s.useMemo)(()=>y.forSession(g),[y,g]),[_,fe]=(0,s.useState)(c.repo??""),[pe,qe]=(0,s.useState)(void 0),[L,A]=(0,s.useState)({kind:"idle"}),[F,Y]=(0,s.useState)(c.selected),[G,N]=(0,s.useState)({kind:"idle"}),[V,Z]=(0,s.useState)(c.file),[S,$]=(0,s.useState)({kind:"idle"}),[J,O]=(0,s.useState)({kind:"idle"}),[q,Ie]=(0,s.useState)(void 0),[mr,Me]=(0,s.useState)(!1),[R,j]=(0,s.useState)(void 0),[yr,ee]=(0,s.useState)(void 0),ce=(0,s.useRef)(0),me=(0,s.useRef)(0),re=(0,s.useRef)(0),ne=(0,s.useRef)(0),te=(0,s.useRef)(0),$e=(0,s.useRef)(g),D=(0,s.useRef)(void 0),ye=(0,s.useRef)(void 0),H=(0,s.useCallback)(t=>{let d=z(t);if(d===void 0){A({kind:"error",code:"bad-request"});return}c.repo=`${d.owner}/${d.repo}`;let f=++ce.current;A({kind:"loading"}),r.loadPulls(d.owner,d.repo).then(m=>{if(f!==ce.current)return;if(!m.ok){A({kind:"error",code:m.error});return}let p=Ke(m.pulls);A({kind:"ready",pulls:p,truncated:m.truncated}),Y(w=>{let T=w!==void 0&&p.some(P=>P.number===w)?w:void 0;return c.selected=T,T})}).catch(()=>{f===ce.current&&A({kind:"error",code:"unreadable"})})},[r,c]),ie=(0,s.useCallback)((t,d,f,m)=>{let p=++ne.current;$({kind:"loading"}),r.loadDiff(t,d,f,m).then(w=>{if(p===ne.current){if(!w.ok){$({kind:"error",code:w.error});return}$({kind:"ready",diff:w.diff})}}).catch(()=>{p===ne.current&&$({kind:"error",code:"unreadable"})})},[r]);(0,s.useEffect)(()=>{if($e.current!==g){$e.current=g;let f=y.forSession(g);fe(f.repo??""),Y(f.selected),Z(f.file),A({kind:"idle"}),N({kind:"idle"}),$({kind:"idle"}),O({kind:"idle"}),j(void 0),ee(void 0),D.current=void 0,ye.current=void 0}let t=++me.current;r.loadCredential().then(f=>{t===me.current&&qe(f)}).catch(()=>{t===me.current&&qe(void 0)});let d=y.forSession(g).repo;d!==void 0&&H(d)},[g,r,y,H]);let E=L.kind==="ready"?L:void 0,k=E?.pulls.find(t=>t.number===F);(0,s.useEffect)(()=>{if(k===void 0){re.current+=1,ne.current+=1,N({kind:"idle"}),$({kind:"idle"}),Z(void 0);return}let t=z(c.repo??"");if(t===void 0)return;let d=k.number,f=++re.current;N({kind:"loading"}),$({kind:"idle"}),r.loadFiles(t.owner,t.repo,d).then(m=>{if(f!==re.current)return;if(!m.ok){N({kind:"error",code:m.error});return}let p=Qe(m.files);N({kind:"ready",files:p,truncated:m.truncated});let w=D.current?.path,T=c.file,P=w!==void 0&&p.some(be=>be.filename===w)?w:T!==void 0&&p.some(be=>be.filename===T)?T:p[0]?.filename;c.file=P,Z(P),j(void 0),P!==void 0&&ie(t.owner,t.repo,d,P)}).catch(()=>{f===re.current&&N({kind:"error",code:"unreadable"})})},[k,r,c,ie]),(0,s.useEffect)(()=>{if(k===void 0)return;let t=!0;return Me(!1),i.load().then(d=>{t&&(d.ensureStyles(),Ie(d))},()=>{t&&(Ie(void 0),Me(!0))}),()=>{t=!1}},[k,i]),(0,s.useEffect)(()=>{if(k===void 0){te.current+=1,O({kind:"idle"});return}let t=z(c.repo??"");if(t===void 0)return;let d=++te.current;O({kind:"loading"}),r.loadComments(t.owner,t.repo,k.number).then(f=>{if(d===te.current){if(!f.ok){O({kind:"error",code:f.error});return}O({kind:"ready",comments:f.comments})}}).catch(()=>{d===te.current&&O({kind:"error",code:"unreadable"})})},[k,r,c]);let ge=J.kind==="ready"?J.comments:void 0,oe=(0,s.useMemo)(()=>q!==void 0&&ge!==void 0?q.indexComments(ge):void 0,[q,ge]),we=q?.ThreadList,He=q?.DiffBody,ae=(0,s.useCallback)(t=>{D.current=t;let d=`${t.owner}/${t.repo}`;c.repo=d,c.selected=t.number,fe(d),Y(t.number),j(void 0),ee(void 0),H(d)},[H,c]);(0,s.useEffect)(()=>{let t=v;if(t==null||t.view!==C)return;let d=`${t.view}:${t.focus}`;if(ye.current===d)return;ye.current=d;let f=le(t.focus);f!==void 0&&ae(f),b?.()},[v,b,ae]),(0,s.useEffect)(()=>{if(u===void 0)return;let t=()=>{let d=u.take(C);if(d===void 0)return;let f=le(d);f!==void 0&&ae(f)};return t(),u.subscribe?.(t)},[u,ae]),(0,s.useEffect)(()=>{let t=D.current;t===void 0||L.kind!=="ready"||L.pulls.some(d=>d.number===t.number)||(D.current=void 0)},[L]),(0,s.useEffect)(()=>{let t=D.current;t!==void 0&&(S.kind==="ready"?(t.path===S.diff.path&&t.lines!==void 0&&ee({from:t.lines[0],to:t.lines[1]}),D.current=void 0):S.kind==="error"&&(D.current=void 0))},[S]);let gr=t=>{if(g===void 0||q===void 0)return;let d=a?.(g),f=q.prReferencePayload(t);q.insertReference({captureSpan:()=>{let p=x?.captureInsertion?.();return p===void 0?void 0:{start:p.start,end:p.end,draftRev:p.draftRev}},insertReference:(p,w)=>d?.insertReference?.(p,w)??!1,insertText:(p,w)=>x?.insertText?.(p,w)??!1,canInsertReference:l?.()===!0},f)!=="failed"?d?.focus?.():d?.notify?.("error",e.referenceFailed)},ve=z(c.repo??""),he=t=>{if(ve===void 0||k===void 0)return;let d=t==="pull"?void 0:V;t!=="pull"&&d===void 0||t==="lines"&&R===void 0||gr({owner:ve.owner,repo:ve.repo,number:k.number,...d===void 0?{}:{path:d},...t==="lines"&&R!==void 0?{lines:[R.from,R.to]}:{}})},Ue=(0,s.useCallback)(t=>{c.selected=t,Y(t)},[c]),ze=(0,s.useCallback)(t=>{c.file=t,Z(t),D.current=void 0,ee(void 0),j(void 0);let d=z(c.repo??"");d!==void 0&&F!==void 0&&ie(d.owner,d.repo,F,t)},[c,F,ie]),wr=t=>{if(E===void 0||E.pulls.length===0)return;let d=E.pulls,f=d.findIndex(w=>w.number===F),m=w=>{let T=Math.min(d.length-1,Math.max(0,w)),P=d[T];P!==void 0&&Ue(P.number)},p=f===-1?0:f;if(t.key==="ArrowDown"){t.preventDefault(),m(f===-1?0:p+1);return}if(t.key==="ArrowUp"){t.preventDefault(),m(p-1);return}if(t.key==="PageDown"){t.preventDefault(),m(p+10);return}if(t.key==="PageUp"){t.preventDefault(),m(p-10);return}if(t.key==="Home"){t.preventDefault(),m(0);return}t.key==="End"&&(t.preventDefault(),m(d.length-1))},I=G.kind==="ready"?G:void 0,vr=t=>{if(I===void 0||I.files.length===0)return;let d=I.files,f=d.findIndex(w=>w.filename===V),m=w=>{let T=Math.min(d.length-1,Math.max(0,w)),P=d[T];P!==void 0&&ze(P.filename)},p=f===-1?0:f;if(t.key==="ArrowDown"){t.preventDefault(),m(f===-1?0:p+1);return}if(t.key==="ArrowUp"){t.preventDefault(),m(p-1);return}if(t.key==="PageDown"){t.preventDefault(),m(p+10);return}if(t.key==="PageUp"){t.preventDefault(),m(p-10);return}if(t.key==="Home"){t.preventDefault(),m(0);return}t.key==="End"&&(t.preventDefault(),m(d.length-1))};return(0,o.jsxs)("div",{"data-testid":"pr-review","data-conversation-composer-overlay":"",children:[(0,o.jsxs)("div",{"data-rm":"header",children:[(0,o.jsx)("h2",{"data-rm":"title",children:e.title}),(0,o.jsx)("span",{"data-rm":"credential","data-testid":"credential-status","data-configured":pe?.configured===!0?"true":"false",children:pe===void 0?"":pe.configured?e.credentialConfigured:e.credentialMissing}),(0,o.jsxs)("label",{"data-rm":"repo-field",children:[(0,o.jsx)("span",{"data-rm":"repo-label",children:e.repoLabel}),(0,o.jsx)("input",{"data-testid":"repo-input",type:"text",value:_,placeholder:e.repoPlaceholder,spellCheck:!1,onChange:t=>fe(t.target.value),onKeyDown:t=>{t.key==="Enter"&&H(_)}})]}),(0,o.jsx)("button",{type:"button","data-testid":"load",onClick:()=>H(_),children:e.load}),(0,o.jsx)("button",{type:"button","data-testid":"refresh",onClick:()=>H(_),disabled:z(_)===void 0,children:e.refresh})]}),L.kind==="idle"?(0,o.jsxs)("div",{"data-rm":"empty",children:[(0,o.jsx)("p",{"data-rm":"empty-title",children:e.idleTitle}),(0,o.jsx)("p",{"data-rm":"empty-hint",children:e.idleHint})]}):null,L.kind==="loading"?(0,o.jsx)("p",{"data-rm":"loading",children:e.loading}):null,L.kind==="error"?(0,o.jsx)("p",{"data-rm":"error",children:Fe(L.code,e)}):null,E!==void 0?(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)("div",{"data-rm":"summary",children:[(0,o.jsx)("span",{"data-rm":"count",children:Le(e.pullsCount,{count:String(E.pulls.length)})}),E.truncated?(0,o.jsx)("span",{"data-rm":"truncated",children:e.truncated}):null]}),(0,o.jsxs)("div",{"data-rm":"split",children:[(0,o.jsx)("div",{"data-rm":"list-pane",children:(0,o.jsx)("div",{"data-rm":"list","data-testid":"pr-list",role:"listbox","aria-label":e.repoLabel,"data-page-keys":"own",tabIndex:-1,onKeyDown:wr,children:E.pulls.length===0?(0,o.jsxs)("p",{"data-rm":"list-empty",children:[e.listEmpty,(0,o.jsx)("br",{}),e.listEmptyHint]}):E.pulls.map((t,d)=>(0,o.jsx)(Vr,{pull:t,strings:e,selected:t.number===F,tabStop:t.number===F||F===void 0&&d===0,onSelect:Ue},t.number))})}),(0,o.jsx)("div",{"data-rm":"detail-pane","data-testid":"pr-detail",children:k===void 0?(0,o.jsx)("p",{"data-rm":"detail-empty",children:e.detailEmpty}):(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(Or,{pull:k,strings:e,onQuote:()=>he("pull")}),J.kind==="error"?(0,o.jsx)("p",{"data-rm":"comments-error","data-testid":"comments-error",children:Fe(J.code,e)}):null,oe!==void 0&&oe.general.length>0&&we!==void 0?(0,o.jsxs)("div",{"data-rm":"general-comments","data-testid":"general-comments",children:[(0,o.jsx)("h3",{"data-rm":"general-title",children:e.commentsGeneral}),(0,o.jsx)(we,{threads:oe.general})]}):null,(0,o.jsxs)("div",{"data-rm":"review-split",children:[(0,o.jsxs)("div",{"data-rm":"files-pane",children:[G.kind==="loading"?(0,o.jsx)("p",{"data-rm":"loading",children:e.loading}):null,G.kind==="error"?(0,o.jsx)("p",{"data-rm":"error",children:sr(G.code,e)}):null,I!==void 0?(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)("div",{"data-rm":"files-summary",children:[(0,o.jsx)("span",{"data-rm":"files-count",children:Le(e.filesCount,{count:String(I.files.length)})}),I.truncated?(0,o.jsx)("span",{"data-rm":"files-truncated","data-testid":"files-truncated",children:e.filesTruncated}):null,(0,o.jsx)("button",{type:"button","data-rm":"quote","data-testid":"quote-file",disabled:V===void 0,onClick:()=>he("file"),children:e.quoteFile})]}),I.files.length===0?(0,o.jsx)("p",{"data-rm":"files-empty",children:e.filesEmpty}):(0,o.jsx)("div",{"data-rm":"files","data-testid":"pr-files",role:"listbox","aria-label":e.filesCount,"data-page-keys":"own",tabIndex:-1,onKeyDown:vr,children:I.files.map((t,d)=>(0,o.jsx)(Br,{file:t,strings:e,selected:t.filename===V,tabStop:t.filename===V||V===void 0&&d===0,onSelect:ze},t.filename))})]}):null]}),(0,o.jsxs)("div",{"data-rm":"diff-pane","data-testid":"pr-diff",children:[S.kind==="idle"?(0,o.jsx)("p",{"data-rm":"diff-empty",children:e.diffEmpty}):null,S.kind==="loading"?(0,o.jsx)("p",{"data-rm":"loading",children:e.loading}):null,S.kind==="error"?(0,o.jsx)("p",{"data-rm":"error",children:sr(S.code,e)}):null,S.kind==="ready"?mr?(0,o.jsx)("p",{"data-rm":"error","data-testid":"detail-unavailable",children:e.detailUnavailable}):He===void 0?(0,o.jsx)("p",{"data-rm":"loading",children:e.loading}):(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)("div",{"data-rm":"diff-toolbar",children:[(0,o.jsx)("span",{"data-rm":"selection-label","data-testid":"selection-label",children:R===void 0?"":R.from===R.to?`L${String(R.from)}`:`L${String(R.from)}-L${String(R.to)}`}),(0,o.jsx)("button",{type:"button","data-rm":"quote","data-testid":"quote-lines",disabled:R===void 0,onClick:()=>he("lines"),children:e.quoteLines})]}),(0,o.jsx)(He,{diff:S.diff,strings:e,highlighter:n,threadsByLine:oe?.byLine,ThreadList:we,onSelectionChange:j,selection:R,focusRange:yr},S.diff.path)]}):null]})]})]})})]})]}):null]})}}var pr=["slots","locale","workbench"],se,ue;function Gr(e){let r=e.locale.getSnapshot?.();return typeof r?.active=="string"?r.active:"zh"}function cr(e){dr();let r=e.locale.bind(de);se?.();let n=e.locale.register(de,{zh:ke,en:Pe});se=n;let i=tr(e),a=or(e,()=>nr(e.workbench)),l=fr({resolveReference:i,referenceSourceAvailable:()=>a.available,focusQueue:ir(e.workbench),strings:{title:r("pr-review.title"),repoLabel:r("pr-review.repoLabel"),repoPlaceholder:r("pr-review.repoPlaceholder"),load:r("pr-review.load"),refresh:r("pr-review.refresh"),credentialConfigured:r("pr-review.credentialConfigured"),credentialMissing:r("pr-review.credentialMissing"),loading:r("pr-review.loading"),idleTitle:r("pr-review.idleTitle"),idleHint:r("pr-review.idleHint"),listEmpty:r("pr-review.listEmpty"),listEmptyHint:r("pr-review.listEmptyHint"),pullsCount:r("pr-review.pullsCount"),truncated:r("pr-review.truncated"),detailEmpty:r("pr-review.detailEmpty"),filesCount:r("pr-review.filesCount"),filesTruncated:r("pr-review.filesTruncated"),filesEmpty:r("pr-review.filesEmpty"),diffEmpty:r("pr-review.diffEmpty"),diffTruncated:r("pr-review.diffTruncated"),diffBinary:r("pr-review.diffBinary"),diffUnknownSize:r("pr-review.diffUnknownSize"),diffNoChange:r("pr-review.diffNoChange"),diffBadRequest:r("pr-review.diffBadRequest"),assigneesLabel:r("pr-review.assigneesLabel"),accepted:r("pr-review.accepted"),pendingReview:r("pr-review.pendingReview"),fileStatusAdded:r("pr-review.fileStatusAdded"),fileStatusModified:r("pr-review.fileStatusModified"),fileStatusRemoved:r("pr-review.fileStatusRemoved"),fileStatusRenamed:r("pr-review.fileStatusRenamed"),fileStatusUnknown:r("pr-review.fileStatusUnknown"),stateOpen:r("pr-review.stateOpen"),stateClosed:r("pr-review.stateClosed"),stateMerged:r("pr-review.stateMerged"),stateUnknown:r("pr-review.stateUnknown"),draft:r("pr-review.draft"),errorNoCredential:r("pr-review.errorNoCredential"),errorUnauthorized:r("pr-review.errorUnauthorized"),errorNotFound:r("pr-review.errorNotFound"),errorRateLimited:r("pr-review.errorRateLimited"),errorTooLarge:r("pr-review.errorTooLarge"),errorTimeout:r("pr-review.errorTimeout"),errorUpstream:r("pr-review.errorUpstream"),errorBadRequest:r("pr-review.errorBadRequest"),errorUnreadable:r("pr-review.errorUnreadable"),errorUnknown:r("pr-review.errorUnknown"),commentsGeneral:r("pr-review.commentsGeneral"),detailUnavailable:r("pr-review.detailUnavailable"),quotePull:r("pr-review.quotePull"),quoteFile:r("pr-review.quoteFile"),quoteLines:r("pr-review.quoteLines"),referenceFailed:r("pr-review.referenceFailed")}}),u;return e.slots.inject(Re,()=>{ue?.();let y=e.slots.register({name:Re,id:C,order:116,label:()=>Gr(e).startsWith("zh")?ke["pr-review.tabTitle"]:Pe["pr-review.tabTitle"],locale:de},l);return ue=y,u=y,()=>{y(),ue===y&&(ue=void 0)}}),()=>{u?.(),a.dispose(),se===n&&(n(),se=void 0)}}function jr(e){Ve(e),Ge(e)}var Kr={name:M,inject:pr,apply:cr};

module.exports.boot?.(require);
    return module.exports.default ?? module.exports;
  }
});
