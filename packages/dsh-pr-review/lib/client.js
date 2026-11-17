window.__ModuleLoader__.load({
  id: "dsh-pr-review",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var Se=Object.defineProperty;var Tr=Object.getOwnPropertyDescriptor;var Dr=Object.getOwnPropertyNames;var Lr=Object.prototype.hasOwnProperty;var Fr=(e,r)=>{for(var n in r)Se(e,n,{get:r[n],enumerable:!0})},Er=(e,r,n,i)=>{if(r&&typeof r=="object"||typeof r=="function")for(let a of Dr(r))!Lr.call(e,a)&&a!==n&&Se(e,a,{get:()=>r[a],enumerable:!(i=Tr(r,a))||i.enumerable});return e};var Ir=e=>Er(Se({},"__esModule",{value:!0}),e);var rn={};Fr(rn,{apply:()=>hr,boot:()=>Jr,default:()=>en,inject:()=>wr});module.exports=Ir(rn);var I="dsh-pr-review",Ce="conversation.view",k="pr-review";var se="pr-review",$="/pr-review/api";function Te(e){if(!(e==="."||e===".."))return/^[A-Za-z0-9_.-]+$/u.test(e)?e:void 0}var De={"pr-review.tabTitle":"PR \u8BC4\u5BA1","pr-review.title":"PR \u8BC4\u5BA1","pr-review.repoLabel":"\u4ED3\u5E93","pr-review.repoPlaceholder":"owner/repo","pr-review.load":"\u52A0\u8F7D","pr-review.refresh":"\u91CD\u65B0\u8BFB\u53D6","pr-review.credentialConfigured":"\u51ED\u636E\u5DF2\u914D\u7F6E","pr-review.credentialMissing":"\u672A\u914D\u7F6E\u51ED\u636E","pr-review.loading":"\u52A0\u8F7D\u4E2D","pr-review.idleTitle":"\u8F93\u5165 Gitee \u4ED3\u5E93\u5F00\u59CB\u8BC4\u5BA1","pr-review.idleHint":"\u5F62\u5982 owner/repo\u3002\u53EA\u8BFB\u5F00\u653E PR\uFF0C\u4E0D\u505A\u4EFB\u4F55\u5199\u64CD\u4F5C\u3002","pr-review.listEmpty":"\u6CA1\u6709\u5F00\u653E\u7684 PR","pr-review.listEmptyHint":"\u8FD9\u4E2A\u4ED3\u5E93\u5F53\u524D\u6CA1\u6709\u5F00\u653E\u7684\u62C9\u53D6\u8BF7\u6C42\u3002","pr-review.pullsCount":"{count} \u4E2A\u5F00\u653E PR","pr-review.truncated":"\u5217\u8868\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 100 \u6761","pr-review.detailEmpty":"\u9009\u62E9\u5DE6\u4FA7\u4E00\u4E2A PR \u5F00\u59CB\u8BC4\u5BA1","pr-review.filesCount":"{count} \u4E2A\u6539\u52A8\u6587\u4EF6","pr-review.filesTruncated":"\u5BF9\u6BD4\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u90E8\u5206\u6587\u4EF6","pr-review.filesEmpty":"\u8FD9\u4E2A PR \u6CA1\u6709\u6587\u4EF6\u6539\u52A8","pr-review.diffEmpty":"\u9009\u62E9\u5DE6\u4FA7\u4E00\u4E2A\u6587\u4EF6\u67E5\u770B\u6539\u52A8","pr-review.diffTruncated":"\u8865\u4E01\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u53D8\u66F4\u5757","pr-review.diffBinary":"\u4E8C\u8FDB\u5236\u6587\u4EF6 {size}","pr-review.diffUnknownSize":"\u672A\u77E5\u5927\u5C0F","pr-review.diffNoChange":"\u8BE5\u6587\u4EF6\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5DEE\u5F02","pr-review.diffBadRequest":"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u6587\u4EF6","pr-review.assigneesLabel":"\u8BC4\u5BA1\u4EBA","pr-review.accepted":"\u5DF2\u63A5\u53D7","pr-review.pendingReview":"\u5F85\u8BC4\u5BA1","pr-review.fileStatusAdded":"\u65B0\u589E","pr-review.fileStatusModified":"\u4FEE\u6539","pr-review.fileStatusRemoved":"\u5220\u9664","pr-review.fileStatusRenamed":"\u91CD\u547D\u540D","pr-review.fileStatusUnknown":"\u672A\u77E5","pr-review.stateOpen":"\u5F00\u653E","pr-review.stateClosed":"\u5DF2\u5173\u95ED","pr-review.stateMerged":"\u5DF2\u5408\u5E76","pr-review.stateUnknown":"\u672A\u77E5","pr-review.draft":"\u8349\u7A3F","pr-review.errorNoCredential":"\u672A\u914D\u7F6E Gitee \u51ED\u636E\uFF0C\u8BF7\u5148\u5728\u5BBF\u4E3B\u51ED\u636E\u4E2D\u914D\u7F6E\u540E\u518D\u52A0\u8F7D\u3002","pr-review.errorUnauthorized":"\u51ED\u636E\u65E0\u6548\u6216\u6743\u9650\u4E0D\u8DB3","pr-review.errorNotFound":"\u4ED3\u5E93\u6216 PR \u4E0D\u5B58\u5728\uFF08\u79C1\u6709\u4ED3\u5E93\u9700\u8981\u53EF\u8BBF\u95EE\u7684\u51ED\u636E\uFF09","pr-review.errorRateLimited":"Gitee \u63A5\u53E3\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5","pr-review.errorTooLarge":"\u54CD\u5E94\u8FC7\u5927\uFF0C\u5DF2\u4E2D\u6B62\u8BFB\u53D6","pr-review.errorTimeout":"\u8BFB\u53D6\u8D85\u65F6","pr-review.errorUpstream":"Gitee \u8BFB\u53D6\u5931\u8D25","pr-review.errorBadRequest":"\u4ED3\u5E93\u683C\u5F0F\u4E0D\u6B63\u786E\uFF0C\u5E94\u4E3A owner/repo","pr-review.errorUnreadable":"\u5BBF\u4E3B\u8BFB\u53D6\u5931\u8D25","pr-review.errorUnknown":"\u8BFB\u53D6\u5217\u8868\u65F6\u51FA\u9519","pr-review.commentsGeneral":"\u603B\u8BC4","pr-review.detailUnavailable":"\u8BE6\u60C5\u7EC4\u4EF6\u52A0\u8F7D\u5931\u8D25\uFF0C\u91CD\u65B0\u9009\u62E9\u8BE5 PR \u91CD\u8BD5","pr-review.quotePull":"\u5F15\u7528","pr-review.quoteFile":"\u5F15\u7528\u6587\u4EF6","pr-review.quoteLines":"\u5F15\u7528\u884C","pr-review.referenceFailed":"\u5F15\u7528\u5199\u5165\u5931\u8D25"},Le={"pr-review.tabTitle":"PR Review","pr-review.title":"PR Review","pr-review.repoLabel":"Repository","pr-review.repoPlaceholder":"owner/repo","pr-review.load":"Load","pr-review.refresh":"Reload","pr-review.credentialConfigured":"Credential configured","pr-review.credentialMissing":"No credential configured","pr-review.loading":"Loading","pr-review.idleTitle":"Enter a Gitee repository to start reviewing","pr-review.idleHint":"In the form owner/repo. Reads open pulls only; nothing is ever written.","pr-review.listEmpty":"No open pulls","pr-review.listEmptyHint":"This repository has no open pull requests right now.","pr-review.pullsCount":"{count} open pulls","pr-review.truncated":"List truncated; showing the first 100","pr-review.detailEmpty":"Select a pull on the left to start reviewing","pr-review.filesCount":"{count} changed files","pr-review.filesTruncated":"Comparison truncated; showing part of the files","pr-review.filesEmpty":"This pull changes no files","pr-review.diffEmpty":"Select a file on the left to read its changes","pr-review.diffTruncated":"Patch truncated; showing hunks only","pr-review.diffBinary":"Binary file {size}","pr-review.diffUnknownSize":"unknown size","pr-review.diffNoChange":"No visible changes in this file","pr-review.diffBadRequest":"This file cannot be read","pr-review.assigneesLabel":"Reviewers","pr-review.accepted":"accepted","pr-review.pendingReview":"pending","pr-review.fileStatusAdded":"Added","pr-review.fileStatusModified":"Modified","pr-review.fileStatusRemoved":"Deleted","pr-review.fileStatusRenamed":"Renamed","pr-review.fileStatusUnknown":"Unknown","pr-review.stateOpen":"Open","pr-review.stateClosed":"Closed","pr-review.stateMerged":"Merged","pr-review.stateUnknown":"Unknown","pr-review.draft":"Draft","pr-review.errorNoCredential":"No Gitee credential configured. Configure one in the host credentials, then load.","pr-review.errorUnauthorized":"The credential is invalid or lacks permission","pr-review.errorNotFound":"Repository or pull not found (a private repository needs a credential that can see it)","pr-review.errorRateLimited":"Gitee is rate limiting; try again later","pr-review.errorTooLarge":"The response was too large; the read was aborted","pr-review.errorTimeout":"The read timed out","pr-review.errorUpstream":"Reading from Gitee failed","pr-review.errorBadRequest":"The repository must be in the form owner/repo","pr-review.errorUnreadable":"The host could not read the answer","pr-review.errorUnknown":"Something went wrong reading the list","pr-review.commentsGeneral":"General comments","pr-review.detailUnavailable":"The detail component failed to load; select the pull again to retry","pr-review.quotePull":"Quote","pr-review.quoteFile":"Quote file","pr-review.quoteLines":"Quote lines","pr-review.referenceFailed":"Could not write the reference"};var _e="client.highlight.js",Fe=new Map,Ge=null,K=null;function je(e){Ge=e}function Mr(){if(K!==null)return K;let e=Ge;if(e===null||typeof e.async!="function")return Promise.reject(new Error(`${I}: the loader require was not handed over`));let r=e.async(`./${_e}`).then(n=>{let i=n;if(i===null||typeof i.languageOf!="function"||i.renderer!=="highlight")throw new Error(`${I}: chunk ${_e} is not the highlighter`);return i.boot?.(e),i});return K=r,r.catch(()=>{K===r&&(K=null)}),r}function We(){return{async highlight(e,r){let n;try{n=await Mr()}catch{return Fe}let i=n.languageOf(e,r.firstLine);if(i===null)return Fe;try{let a=await Promise.all(r.blocks.map(async u=>({old:u.old===""?[]:await n.tokenize(u.old,i),new:u.new===""?[]:await n.tokenize(u.new,i)}))),s=new Map;for(let u of r.lines){let c=a[u.block];c!==void 0&&s.set(u.key,(u.side==="old"?c.old:c.new)[u.line]??[])}return s}catch{return Fe}}}}var Ke="client.detail.js",Qe=null,Q=null;function Xe(e){Qe=e}function qr(){if(Q!==null)return Q;let e=Qe;if(e===null||typeof e.async!="function")return Promise.reject(new Error(`${I}: the loader require was not handed over`));let r=e.async(`./${Ke}`).then(n=>{let i=n;if(i===null||i.renderer!=="detail"||typeof i.DiffBody!="function"||typeof i.ThreadList!="function"||typeof i.MetaHeader!="function"||typeof i.DiffToolbar!="function"||typeof i.FocusIntake!="function"||typeof i.indexComments!="function"||typeof i.prReferencePayload!="function"||typeof i.insertReference!="function"||typeof i.writeQuote!="function"||typeof i.ensureStyles!="function")throw new Error(`${I}: chunk ${Ke} is not the detail surface`);return i});return Q=r,r.catch(()=>{Q===r&&(Q=null)}),r}function Ye(){return{load:qr}}function Ze(e){return[...e].sort((r,n)=>{let i=Date.parse(n.updatedAt)-Date.parse(r.updatedAt);return Number.isFinite(i)&&i!==0?i:n.number-r.number})}function Je(e){return e.authorName!==""?e.authorName:e.authorLogin}function Ee(e){return`${e.head.ref} \u2192 ${e.base.ref}`}function $r(e){return e==="open"||e==="closed"||e==="merged"?e:"unknown"}function er(e,r){let n=$r(e);return n==="open"?r.stateOpen:n==="closed"?r.stateClosed:n==="merged"?r.stateMerged:r.stateUnknown}function H(e){let n=e.trim().split("/");if(n.length!==2)return;let i=Te(n[0]??""),a=Te(n[1]??"");if(!(i===void 0||a===void 0))return{owner:i,repo:a}}function Ie(e,r){return e.replace(/\{(\w+)\}/gu,(n,i)=>r[i]??n)}function rr(e){return[...e].sort((r,n)=>{let i=n.additions+n.deletions-(r.additions+r.deletions);return i!==0?i:r.filename<n.filename?-1:r.filename>n.filename?1:0})}function nr(e){return e==="added"?"A":e==="modified"?"M":e==="removed"?"D":e==="renamed"?"R":"?"}function tr(e){return{additions:e.additions>0?e.additions:null,deletions:e.deletions>0?e.deletions:null}}var Hr="\u2212";function ir(e){let r=[];return e.additions!==null&&r.push(`+${String(e.additions)}`),e.deletions!==null&&r.push(`${Hr}${String(e.deletions)}`),r.join(" ")}function or(e){let r=e.lastIndexOf("/");return r===-1?{dir:"",name:e}:{dir:e.slice(0,r+1),name:e.slice(r+1)}}var ue="pr:gitee:";function ar(e){return e===void 0?"":e[0]===e[1]?`#L${String(e[0])}`:`#L${String(e[0])}-L${String(e[1])}`}function dr(e){let r=e.path===void 0?"":`:${e.path}`,n=e.path===void 0?"":ar(e.lines);return`${ue}${e.owner}/${e.repo}:${String(e.number)}${r}${n}`}function Me(e){let r=`[gitee pr ${e.owner}/${e.repo}#${String(e.number)}]`;return e.path===void 0?r:`${r} ${e.path}${ar(e.lines)}`}var Ur="lionad.pr-review",Ar="@";function zr(e){if(!Array.isArray(e)||e.length!==2)return;let[r,n]=e;if(!(typeof r!="number"||typeof n!="number")&&!(!Number.isInteger(r)||!Number.isInteger(n)||r<1||n<1))return r<=n?[r,n]:[n,r]}function qe(e){let r;try{r=JSON.parse(e)}catch{return}if(r===null||typeof r!="object")return;let n=r;if(typeof n.owner!="string"||typeof n.repo!="string"||typeof n.number!="number"||!Number.isSafeInteger(n.number)||n.number<1)return;let i=typeof n.path=="string"&&n.path!==""?n.path:void 0,a=i===void 0?void 0:zr(n.lines);return{owner:n.owner,repo:n.repo,number:n.number,...i===void 0?{}:{path:i},...a===void 0?{}:{lines:a}}}function Nr(e){let r=qe(e);return r===void 0?e:Me(r)}function Vr(e){let r=qe(e);return r===void 0?e:Me(r)}function lr(e){if(e===null||typeof e!="object")return{};let r=e,n=r.views,i=n?.open,a=r.openView,s=r.viewFocus,u=s?.request,c=s?.take,P=r.openViewOrSwitch,w=r.currentSessionId;return{openView:typeof i=="function"?(x,S,_)=>i.call(n,x,S,_):typeof a=="function"?(x,S,_)=>a.call(r,S,_):void 0,requestFocus:typeof u=="function"?(x,S)=>{u.call(s,x,S)}:void 0,takeFocus:typeof c=="function"?x=>{c.call(s,x)}:void 0,openViewOrSwitch:typeof P=="function"?(x,S)=>P.call(r,x,S):void 0,currentSessionId:typeof w=="function"?()=>w.call(r):void 0}}function Or(e){if(e===null||typeof e!="object")return;let r=e;if(typeof r.id=="string"&&r.id!=="")return r.id;if(typeof r.sessionId=="string"&&r.sessionId!=="")return r.sessionId}function Br(e,r,n){let i=qe(n);if(i===void 0||r===void 0||r==="")return!1;let a=e.currentSessionId?.();if(a!==void 0&&a!==r)return!1;let s=dr(i);return e.openView?.(r,k,s)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(k,s),e.openViewOrSwitch?.(k)?.opened===!0?!0:(e.takeFocus?.(k),!1)):e.openViewOrSwitch?.(k,s)?.focused===!0}function sr(e){return r=>{let n=e.get?.("sessions"),i=e.get?.("conversation");if(n?.scope===void 0||i?.input?.for===void 0)return;let a;try{let P=n.scope(r);if(P===void 0)return;a=i.input.for(P)}catch{return}if(a==null)return;let s=a.insertReference,u=a.focus,c=a.notify;return{...typeof s=="function"?{insertReference:(P,w)=>s.call(a,P,w)}:{},...typeof u=="function"?{focus:()=>u.call(a)}:{},...typeof c=="function"?{notify:(P,w)=>c.call(a,P,w)}:{}}}}function ur(e){if(e===null||typeof e!="object")return;let r=e.viewFocus;if(r===null||typeof r!="object")return;let n=r;if(typeof n.take!="function")return;let i=n.take,a=n.subscribe;return{take:s=>i.call(r,s),...typeof a=="function"?{subscribe:s=>a.call(r,s)}:{}}}function _r(e=()=>({})){return{trigger:Ar,name:Ur,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Nr,async serialize(r){return Vr(r)}},openReference(r,n){let i=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof i!="string")return!1;try{let a=e(),s=Or(r)??a.currentSessionId?.();return Br(a,s,i)}catch{return!1}}}}function Gr(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function fr(e,r){let n=_r(r),i,a=()=>{i?.(),i=void 0},s={get available(){return i!==void 0},dispose:a};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],u=>{u.effect(()=>(i=u.inputTriggers.registerSource(n),a),"dsh-pr-review: reference source")}),s}catch{}try{let u=e.get?.("inputTriggers");if(Gr(u))return i=u.registerSource(n),s}catch{}return s}var pr="data-dsh-pr-review",jr=`[data-testid="pr-review"] {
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
`;function cr(e=typeof document>"u"?void 0:document){if(e===void 0)return;let r=e.querySelector(`style[${pr}]`);if(r!==null)return r;let n=e.createElement("style");return n.setAttribute(pr,""),n.textContent=jr,e.head.append(n),n}var l=require("react");async function B(e,r){let n=await e(r);if(!n.ok)throw new Error(`${r} answered ${String(n.status)}`);return await n.json()}function mr(e=fetch){return{async loadCredential(){return await B(e,`${$}/credential`)},async loadPulls(r,n,i="open"){let a=new URLSearchParams({owner:r,repo:n,state:i});return await B(e,`${$}/pulls?${a.toString()}`)},async loadPull(r,n,i){let a=new URLSearchParams({owner:r,repo:n,number:String(i)});return await B(e,`${$}/pull?${a.toString()}`)},async loadFiles(r,n,i,a){let s=new URLSearchParams({owner:r,repo:n,number:String(i)});return a===!0&&s.set("refresh","1"),await B(e,`${$}/files?${s.toString()}`)},async loadDiff(r,n,i,a,s){let u=new URLSearchParams({owner:r,repo:n,number:String(i),path:a});return s===!0&&u.set("refresh","1"),await B(e,`${$}/diff?${u.toString()}`)},async loadComments(r,n,i){let a=new URLSearchParams({owner:r,repo:n,number:String(i)});return await B(e,`${$}/comments?${a.toString()}`)}}}var o=require("react/jsx-runtime");function Wr(){let e=new Map;return{forSession(r){let n=r??"",i=e.get(n);return i===void 0&&(i={},e.set(n,i)),i}}}function $e(e,r){switch(e){case"no-credential":return r.errorNoCredential;case"unauthorized":return r.errorUnauthorized;case"not-found":return r.errorNotFound;case"rate-limited":return r.errorRateLimited;case"too-large":return r.errorTooLarge;case"timeout":return r.errorTimeout;case"upstream":return r.errorUpstream;case"bad-request":return r.errorBadRequest;case"unreadable":return r.errorUnreadable;default:return r.errorUnknown}}function yr(e,r){return e==="bad-request"?r.diffBadRequest:$e(e,r)}function Kr(e,r){return e==="added"?r.fileStatusAdded:e==="modified"?r.fileStatusModified:e==="removed"?r.fileStatusRemoved:e==="renamed"?r.fileStatusRenamed:r.fileStatusUnknown}function Qr({pull:e,strings:r,selected:n,tabStop:i,onSelect:a}){return(0,o.jsxs)("div",{role:"option","data-testid":"pr-row","data-rm":"row","data-number":e.number,"data-selected":n?"true":"false","data-draft":e.draft?"true":"false","aria-selected":n,tabIndex:i?0:-1,onClick:()=>a(e.number),children:[(0,o.jsxs)("span",{"data-rm":"number",children:["#",e.number]}),(0,o.jsx)("span",{"data-rm":"title",title:e.title,children:e.title}),(0,o.jsxs)("span",{"data-rm":"meta",children:[(0,o.jsx)("span",{"data-rm":"author",children:Je(e)}),(0,o.jsx)("span",{"data-rm":"branches",title:Ee(e),children:Ee(e)}),(0,o.jsx)("span",{"data-rm":"state",children:er(e.state,r)}),e.draft?(0,o.jsx)("span",{"data-rm":"draft",children:r.draft}):null]})]})}function Xr({file:e,strings:r,selected:n,tabStop:i,onSelect:a}){let s=or(e.filename),u=ir(tr(e));return(0,o.jsxs)("div",{role:"option","data-testid":"pr-file-row","data-rm":"file-row","data-path":e.filename,"data-status":e.status,"data-selected":n?"true":"false","aria-selected":n,tabIndex:i?0:-1,onClick:()=>a(e.filename),children:[(0,o.jsx)("span",{"data-rm":"file-mark","data-status":e.status,title:Kr(e.status,r),children:nr(e.status)}),(0,o.jsxs)("span",{"data-rm":"file-path",title:e.filename,children:[(0,o.jsx)("span",{"data-rm":"file-dir",children:s.dir}),(0,o.jsx)("span",{"data-rm":"file-name",children:s.name})]}),u===""?null:(0,o.jsx)("span",{"data-rm":"file-churn",children:u})]})}function gr({strings:e,runtime:r=mr(),highlighter:n=We(),detail:i=Ye(),resolveReference:a,referenceSourceAvailable:s,focusQueue:u}){let c=Wr();return function({sessionId:w,viewRequest:x,completeViewRequest:S,inputActions:_}){let m=(0,l.useMemo)(()=>c.forSession(w),[c,w]),[G,ce]=(0,l.useState)(m.repo??""),[me,He]=(0,l.useState)(void 0),[T,U]=(0,l.useState)({kind:"idle"}),[F,X]=(0,l.useState)(m.selected),[j,A]=(0,l.useState)({kind:"idle"}),[z,Y]=(0,l.useState)(m.file),[R,M]=(0,l.useState)({kind:"idle"}),[Z,N]=(0,l.useState)({kind:"idle"}),[C,J]=(0,l.useState)(void 0),[vr,ee]=(0,l.useState)(!1),[V,W]=(0,l.useState)(void 0),[br,re]=(0,l.useState)(void 0),[ne,xr]=(0,l.useState)(0),ye=(0,l.useRef)(0),ge=(0,l.useRef)(0),te=(0,l.useRef)(0),ie=(0,l.useRef)(0),oe=(0,l.useRef)(0),Ue=(0,l.useRef)(w),D=(0,l.useRef)(void 0),we=(0,l.useRef)(void 0),he=(0,l.useRef)(0),q=(0,l.useCallback)((t,d=!1)=>{let f=H(t);if(f===void 0){U({kind:"error",code:"bad-request"});return}d&&xr(p=>p+1),m.repo=`${f.owner}/${f.repo}`;let y=++ye.current;U({kind:"loading"}),r.loadPulls(f.owner,f.repo).then(p=>{if(y!==ye.current)return;if(!p.ok){U({kind:"error",code:p.error});return}let g=Ze(p.pulls);U({kind:"ready",pulls:g,truncated:p.truncated}),X(h=>{let b=h!==void 0&&g.some(O=>O.number===h)?h:void 0;return m.selected=b,b})}).catch(()=>{y===ye.current&&U({kind:"error",code:"unreadable"})})},[r,m]),ae=(0,l.useCallback)((t,d,f,y,p=!1)=>{let g=++ie.current;M({kind:"loading"}),r.loadDiff(t,d,f,y,p).then(h=>{if(g===ie.current){if(!h.ok){M({kind:"error",code:h.error});return}M({kind:"ready",diff:h.diff})}}).catch(()=>{g===ie.current&&M({kind:"error",code:"unreadable"})})},[r]);(0,l.useEffect)(()=>{if(Ue.current!==w){Ue.current=w;let f=c.forSession(w);ce(f.repo??""),X(f.selected),Y(f.file),U({kind:"idle"}),A({kind:"idle"}),M({kind:"idle"}),N({kind:"idle"}),W(void 0),re(void 0),D.current=void 0,we.current=void 0,he.current=ne}let t=++ge.current;r.loadCredential().then(f=>{t===ge.current&&He(f)}).catch(()=>{t===ge.current&&He(void 0)});let d=c.forSession(w).repo;d!==void 0&&q(d)},[w,r,c,q]);let L=T.kind==="ready"?T:void 0,v=L?.pulls.find(t=>t.number===F);(0,l.useEffect)(()=>{if(v===void 0){te.current+=1,ie.current+=1,A({kind:"idle"}),M({kind:"idle"}),Y(void 0);return}let t=H(m.repo??"");if(t===void 0)return;let d=v.number,f=ne!==he.current;he.current=ne;let y=++te.current;A({kind:"loading"}),M({kind:"idle"}),r.loadFiles(t.owner,t.repo,d,f).then(p=>{if(y!==te.current)return;if(!p.ok){A({kind:"error",code:p.error});return}let g=rr(p.files);A({kind:"ready",files:g,truncated:p.truncated});let h=D.current?.path,b=m.file,O=h!==void 0&&g.some(Pe=>Pe.filename===h)?h:b!==void 0&&g.some(Pe=>Pe.filename===b)?b:g[0]?.filename;m.file=O,Y(O),W(void 0),O!==void 0&&ae(t.owner,t.repo,d,O,f)}).catch(()=>{y===te.current&&A({kind:"error",code:"unreadable"})})},[v,r,m,ae,ne]),(0,l.useEffect)(()=>{if(v===void 0)return;let t=!0;return ee(!1),i.load().then(d=>{t&&(d.ensureStyles(),J(d))},()=>{t&&(J(void 0),ee(!0))}),()=>{t=!1}},[v,i]),(0,l.useEffect)(()=>{if(v===void 0){oe.current+=1,N({kind:"idle"});return}let t=H(m.repo??"");if(t===void 0)return;let d=++oe.current;N({kind:"loading"}),r.loadComments(t.owner,t.repo,v.number).then(f=>{if(d===oe.current){if(!f.ok){N({kind:"error",code:f.error});return}N({kind:"ready",comments:f.comments})}}).catch(()=>{d===oe.current&&N({kind:"error",code:"unreadable"})})},[v,r,m]);let ve=Z.kind==="ready"?Z.comments:void 0,de=(0,l.useMemo)(()=>C!==void 0&&ve!==void 0?C.indexComments(ve):void 0,[C,ve]),be=C?.ThreadList,Ae=C?.DiffBody,ze=C?.MetaHeader,Ne=C?.DiffToolbar,Ve=C?.FocusIntake,Rr=(0,l.useCallback)(t=>{D.current=t;let d=`${t.owner}/${t.repo}`;m.repo=d,m.selected=t.number,ce(d),X(t.number),W(void 0),re(void 0),q(d)},[q,m]),[kr,xe]=(0,l.useState)(void 0),Pr=(0,l.useCallback)(()=>xe(void 0),[]),le=(0,l.useCallback)(()=>{i.load().then(t=>{J(t),ee(!1),t.ensureStyles()},()=>{J(void 0),ee(!0)})},[i]);(0,l.useEffect)(()=>{let t=x;if(t==null||t.view!==k)return;let d=`${t.view}:${t.focus}`;we.current!==d&&(we.current=d,t.focus.startsWith(ue)&&(xe(t.focus),le()),S?.())},[x,S,le]),(0,l.useEffect)(()=>{if(u===void 0)return;let t=()=>{let d=u.take(k);d===void 0||!d.startsWith(ue)||(xe(d),le())};return t(),u.subscribe?.(t)},[u,le]),(0,l.useEffect)(()=>{let t=D.current;t===void 0||T.kind!=="ready"||T.pulls.some(d=>d.number===t.number)||(D.current=void 0)},[T]),(0,l.useEffect)(()=>{let t=D.current;t!==void 0&&(R.kind==="ready"?(t.path===R.diff.path&&t.lines!==void 0&&re({from:t.lines[0],to:t.lines[1]}),D.current=void 0):R.kind==="error"&&(D.current=void 0))},[R]);let Re=H(m.repo??""),ke=t=>{if(Re===void 0||v===void 0||C===void 0)return;let d=t==="pull"?void 0:z;t!=="pull"&&d===void 0||t==="lines"&&V===void 0||C.writeQuote({sessionId:w,resolveReference:a,referenceSourceAvailable:s,inputActions:_,failedText:e.referenceFailed},{owner:Re.owner,repo:Re.repo,number:v.number,...d===void 0?{}:{path:d},...t==="lines"&&V!==void 0?{lines:[V.from,V.to]}:{}})},Oe=(0,l.useCallback)(t=>{m.selected=t,X(t)},[m]),Be=(0,l.useCallback)(t=>{m.file=t,Y(t),D.current=void 0,re(void 0),W(void 0);let d=H(m.repo??"");d!==void 0&&F!==void 0&&ae(d.owner,d.repo,F,t)},[m,F,ae]),Sr=t=>{if(L===void 0||L.pulls.length===0)return;let d=L.pulls,f=d.findIndex(g=>g.number===F),y=g=>{let h=Math.min(d.length-1,Math.max(0,g)),b=d[h];b!==void 0&&Oe(b.number)},p=f===-1?0:f;if(t.key==="ArrowDown"){t.preventDefault(),y(f===-1?0:p+1);return}if(t.key==="ArrowUp"){t.preventDefault(),y(p-1);return}if(t.key==="PageDown"){t.preventDefault(),y(p+10);return}if(t.key==="PageUp"){t.preventDefault(),y(p-10);return}if(t.key==="Home"){t.preventDefault(),y(0);return}t.key==="End"&&(t.preventDefault(),y(d.length-1))},E=j.kind==="ready"?j:void 0,Cr=t=>{if(E===void 0||E.files.length===0)return;let d=E.files,f=d.findIndex(g=>g.filename===z),y=g=>{let h=Math.min(d.length-1,Math.max(0,g)),b=d[h];b!==void 0&&Be(b.filename)},p=f===-1?0:f;if(t.key==="ArrowDown"){t.preventDefault(),y(f===-1?0:p+1);return}if(t.key==="ArrowUp"){t.preventDefault(),y(p-1);return}if(t.key==="PageDown"){t.preventDefault(),y(p+10);return}if(t.key==="PageUp"){t.preventDefault(),y(p-10);return}if(t.key==="Home"){t.preventDefault(),y(0);return}t.key==="End"&&(t.preventDefault(),y(d.length-1))};return(0,o.jsxs)("div",{"data-testid":"pr-review","data-conversation-composer-overlay":"",children:[Ve!==void 0?(0,o.jsx)(Ve,{rawFocus:kr,onFocusTarget:Rr,onConsumed:Pr}):null,(0,o.jsxs)("div",{"data-rm":"header",children:[(0,o.jsx)("h2",{"data-rm":"title",children:e.title}),(0,o.jsx)("span",{"data-rm":"credential","data-testid":"credential-status","data-configured":me?.configured===!0?"true":"false",children:me===void 0?"":me.configured?e.credentialConfigured:e.credentialMissing}),(0,o.jsxs)("label",{"data-rm":"repo-field",children:[(0,o.jsx)("span",{"data-rm":"repo-label",children:e.repoLabel}),(0,o.jsx)("input",{"data-testid":"repo-input",type:"text",value:G,placeholder:e.repoPlaceholder,spellCheck:!1,onChange:t=>ce(t.target.value),onKeyDown:t=>{t.key==="Enter"&&q(G)}})]}),(0,o.jsx)("button",{type:"button","data-testid":"load",onClick:()=>q(G),children:e.load}),(0,o.jsx)("button",{type:"button","data-testid":"refresh",onClick:()=>q(G,!0),disabled:H(G)===void 0,children:e.refresh})]}),T.kind==="idle"?(0,o.jsxs)("div",{"data-rm":"empty",children:[(0,o.jsx)("p",{"data-rm":"empty-title",children:e.idleTitle}),(0,o.jsx)("p",{"data-rm":"empty-hint",children:e.idleHint})]}):null,T.kind==="loading"?(0,o.jsx)("p",{"data-rm":"loading",children:e.loading}):null,T.kind==="error"?(0,o.jsx)("p",{"data-rm":"error",children:$e(T.code,e)}):null,L!==void 0?(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)("div",{"data-rm":"summary",children:[(0,o.jsx)("span",{"data-rm":"count",children:Ie(e.pullsCount,{count:String(L.pulls.length)})}),L.truncated?(0,o.jsx)("span",{"data-rm":"truncated",children:e.truncated}):null]}),(0,o.jsxs)("div",{"data-rm":"split",children:[(0,o.jsx)("div",{"data-rm":"list-pane",children:(0,o.jsx)("div",{"data-rm":"list","data-testid":"pr-list",role:"listbox","aria-label":e.repoLabel,"data-page-keys":"own",tabIndex:-1,onKeyDown:Sr,children:L.pulls.length===0?(0,o.jsxs)("p",{"data-rm":"list-empty",children:[e.listEmpty,(0,o.jsx)("br",{}),e.listEmptyHint]}):L.pulls.map((t,d)=>(0,o.jsx)(Qr,{pull:t,strings:e,selected:t.number===F,tabStop:t.number===F||F===void 0&&d===0,onSelect:Oe},t.number))})}),(0,o.jsx)("div",{"data-rm":"detail-pane","data-testid":"pr-detail",children:v===void 0?(0,o.jsx)("p",{"data-rm":"detail-empty",children:e.detailEmpty}):(0,o.jsxs)(o.Fragment,{children:[ze!==void 0?(0,o.jsx)(ze,{pull:v,strings:e,onQuote:()=>ke("pull")}):null,Z.kind==="error"?(0,o.jsx)("p",{"data-rm":"comments-error","data-testid":"comments-error",children:$e(Z.code,e)}):null,de!==void 0&&de.general.length>0&&be!==void 0?(0,o.jsxs)("div",{"data-rm":"general-comments","data-testid":"general-comments",children:[(0,o.jsx)("h3",{"data-rm":"general-title",children:e.commentsGeneral}),(0,o.jsx)(be,{threads:de.general})]}):null,(0,o.jsxs)("div",{"data-rm":"review-split",children:[(0,o.jsxs)("div",{"data-rm":"files-pane",children:[j.kind==="loading"?(0,o.jsx)("p",{"data-rm":"loading",children:e.loading}):null,j.kind==="error"?(0,o.jsx)("p",{"data-rm":"error",children:yr(j.code,e)}):null,E!==void 0?(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)("div",{"data-rm":"files-summary",children:[(0,o.jsx)("span",{"data-rm":"files-count",children:Ie(e.filesCount,{count:String(E.files.length)})}),E.truncated?(0,o.jsx)("span",{"data-rm":"files-truncated","data-testid":"files-truncated",children:e.filesTruncated}):null,(0,o.jsx)("button",{type:"button","data-rm":"quote","data-testid":"quote-file",disabled:z===void 0,onClick:()=>ke("file"),children:e.quoteFile})]}),E.files.length===0?(0,o.jsx)("p",{"data-rm":"files-empty",children:e.filesEmpty}):(0,o.jsx)("div",{"data-rm":"files","data-testid":"pr-files",role:"listbox","aria-label":e.filesCount,"data-page-keys":"own",tabIndex:-1,onKeyDown:Cr,children:E.files.map((t,d)=>(0,o.jsx)(Xr,{file:t,strings:e,selected:t.filename===z,tabStop:t.filename===z||z===void 0&&d===0,onSelect:Be},t.filename))})]}):null]}),(0,o.jsxs)("div",{"data-rm":"diff-pane","data-testid":"pr-diff",children:[R.kind==="idle"?(0,o.jsx)("p",{"data-rm":"diff-empty",children:e.diffEmpty}):null,R.kind==="loading"?(0,o.jsx)("p",{"data-rm":"loading",children:e.loading}):null,R.kind==="error"?(0,o.jsx)("p",{"data-rm":"error",children:yr(R.code,e)}):null,R.kind==="ready"?vr?(0,o.jsx)("p",{"data-rm":"error","data-testid":"detail-unavailable",children:e.detailUnavailable}):Ae===void 0?(0,o.jsx)("p",{"data-rm":"loading",children:e.loading}):(0,o.jsxs)(o.Fragment,{children:[Ne!==void 0?(0,o.jsx)(Ne,{selection:V,onQuote:()=>ke("lines"),strings:e}):null,(0,o.jsx)(Ae,{diff:R.diff,strings:e,highlighter:n,threadsByLine:de?.byLine,ThreadList:be,onSelectionChange:W,selection:V,focusRange:br},R.diff.path)]}):null]})]})]})})]})]}):null]})}}var wr=["slots","locale","workbench"],fe,pe;function Zr(e){let r=e.locale.getSnapshot?.();return typeof r?.active=="string"?r.active:"zh"}function hr(e){cr();let r=e.locale.bind(se);fe?.();let n=e.locale.register(se,{zh:De,en:Le});fe=n;let i=sr(e),a=fr(e,()=>lr(e.workbench)),s=gr({resolveReference:i,referenceSourceAvailable:()=>a.available,focusQueue:ur(e.workbench),strings:{title:r("pr-review.title"),repoLabel:r("pr-review.repoLabel"),repoPlaceholder:r("pr-review.repoPlaceholder"),load:r("pr-review.load"),refresh:r("pr-review.refresh"),credentialConfigured:r("pr-review.credentialConfigured"),credentialMissing:r("pr-review.credentialMissing"),loading:r("pr-review.loading"),idleTitle:r("pr-review.idleTitle"),idleHint:r("pr-review.idleHint"),listEmpty:r("pr-review.listEmpty"),listEmptyHint:r("pr-review.listEmptyHint"),pullsCount:r("pr-review.pullsCount"),truncated:r("pr-review.truncated"),detailEmpty:r("pr-review.detailEmpty"),filesCount:r("pr-review.filesCount"),filesTruncated:r("pr-review.filesTruncated"),filesEmpty:r("pr-review.filesEmpty"),diffEmpty:r("pr-review.diffEmpty"),diffTruncated:r("pr-review.diffTruncated"),diffBinary:r("pr-review.diffBinary"),diffUnknownSize:r("pr-review.diffUnknownSize"),diffNoChange:r("pr-review.diffNoChange"),diffBadRequest:r("pr-review.diffBadRequest"),assigneesLabel:r("pr-review.assigneesLabel"),accepted:r("pr-review.accepted"),pendingReview:r("pr-review.pendingReview"),fileStatusAdded:r("pr-review.fileStatusAdded"),fileStatusModified:r("pr-review.fileStatusModified"),fileStatusRemoved:r("pr-review.fileStatusRemoved"),fileStatusRenamed:r("pr-review.fileStatusRenamed"),fileStatusUnknown:r("pr-review.fileStatusUnknown"),stateOpen:r("pr-review.stateOpen"),stateClosed:r("pr-review.stateClosed"),stateMerged:r("pr-review.stateMerged"),stateUnknown:r("pr-review.stateUnknown"),draft:r("pr-review.draft"),errorNoCredential:r("pr-review.errorNoCredential"),errorUnauthorized:r("pr-review.errorUnauthorized"),errorNotFound:r("pr-review.errorNotFound"),errorRateLimited:r("pr-review.errorRateLimited"),errorTooLarge:r("pr-review.errorTooLarge"),errorTimeout:r("pr-review.errorTimeout"),errorUpstream:r("pr-review.errorUpstream"),errorBadRequest:r("pr-review.errorBadRequest"),errorUnreadable:r("pr-review.errorUnreadable"),errorUnknown:r("pr-review.errorUnknown"),commentsGeneral:r("pr-review.commentsGeneral"),detailUnavailable:r("pr-review.detailUnavailable"),quotePull:r("pr-review.quotePull"),quoteFile:r("pr-review.quoteFile"),quoteLines:r("pr-review.quoteLines"),referenceFailed:r("pr-review.referenceFailed")}}),u;return e.slots.inject(Ce,()=>{pe?.();let c=e.slots.register({name:Ce,id:k,order:116,label:()=>Zr(e).startsWith("zh")?De["pr-review.tabTitle"]:Le["pr-review.tabTitle"],locale:se},s);return pe=c,u=c,()=>{c(),pe===c&&(pe=void 0)}}),()=>{u?.(),a.dispose(),fe===n&&(n(),fe=void 0)}}function Jr(e){je(e),Xe(e)}var en={name:I,inject:wr,apply:hr};

module.exports.boot?.(require);
    return module.exports.default ?? module.exports;
  }
});
