window.__ModuleLoader__.load({
  id: "dsh-pr-review",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var De=Object.defineProperty;var Ir=Object.getOwnPropertyDescriptor;var Mr=Object.getOwnPropertyNames;var qr=Object.prototype.hasOwnProperty;var Hr=(e,r)=>{for(var t in r)De(e,t,{get:r[t],enumerable:!0})},$r=(e,r,t,i)=>{if(r&&typeof r=="object"||typeof r=="function")for(let a of Mr(r))!qr.call(e,a)&&a!==t&&De(e,a,{get:()=>r[a],enumerable:!(i=Ir(r,a))||i.enumerable});return e};var Ur=e=>$r(De({},"__esModule",{value:!0}),e);var dn={};Hr(dn,{apply:()=>Rr,boot:()=>on,default:()=>an,inject:()=>xr});module.exports=Ur(dn);var I="dsh-pr-review",Le="conversation.view",k="pr-review";var ue="pr-review",$="/pr-review/api";function Fe(e){if(!(e==="."||e===".."))return/^[A-Za-z0-9_.-]+$/u.test(e)?e:void 0}var Ee={"pr-review.tabTitle":"PR \u8BC4\u5BA1","pr-review.title":"PR \u8BC4\u5BA1","pr-review.repoLabel":"\u4ED3\u5E93","pr-review.repoPlaceholder":"owner/repo","pr-review.load":"\u52A0\u8F7D","pr-review.refresh":"\u91CD\u65B0\u8BFB\u53D6","pr-review.credentialConfigured":"\u51ED\u636E\u5DF2\u914D\u7F6E","pr-review.credentialMissing":"\u672A\u914D\u7F6E\u51ED\u636E","pr-review.loading":"\u52A0\u8F7D\u4E2D","pr-review.idleTitle":"\u8F93\u5165 Gitee \u4ED3\u5E93\u5F00\u59CB\u8BC4\u5BA1","pr-review.idleHint":"\u5F62\u5982 owner/repo\u3002\u53EA\u8BFB\u5F00\u653E PR\uFF0C\u4E0D\u505A\u4EFB\u4F55\u5199\u64CD\u4F5C\u3002","pr-review.listEmpty":"\u6CA1\u6709\u5F00\u653E\u7684 PR","pr-review.listEmptyHint":"\u8FD9\u4E2A\u4ED3\u5E93\u5F53\u524D\u6CA1\u6709\u5F00\u653E\u7684\u62C9\u53D6\u8BF7\u6C42\u3002","pr-review.pullsCount":"{count} \u4E2A\u5F00\u653E PR","pr-review.truncated":"\u5217\u8868\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 100 \u6761","pr-review.detailEmpty":"\u9009\u62E9\u5DE6\u4FA7\u4E00\u4E2A PR \u5F00\u59CB\u8BC4\u5BA1","pr-review.filesCount":"{count} \u4E2A\u6539\u52A8\u6587\u4EF6","pr-review.filesTruncated":"\u5BF9\u6BD4\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u90E8\u5206\u6587\u4EF6","pr-review.filesEmpty":"\u8FD9\u4E2A PR \u6CA1\u6709\u6587\u4EF6\u6539\u52A8","pr-review.diffEmpty":"\u9009\u62E9\u5DE6\u4FA7\u4E00\u4E2A\u6587\u4EF6\u67E5\u770B\u6539\u52A8","pr-review.diffTruncated":"\u8865\u4E01\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u53D8\u66F4\u5757","pr-review.diffBinary":"\u4E8C\u8FDB\u5236\u6587\u4EF6 {size}","pr-review.diffUnknownSize":"\u672A\u77E5\u5927\u5C0F","pr-review.diffNoChange":"\u8BE5\u6587\u4EF6\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5DEE\u5F02","pr-review.diffBadRequest":"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u6587\u4EF6","pr-review.assigneesLabel":"\u8BC4\u5BA1\u4EBA","pr-review.testersLabel":"\u6D4B\u8BD5\u4EBA","pr-review.mergeableConflict":"\u5B58\u5728\u51B2\u7A81","pr-review.accepted":"\u5DF2\u63A5\u53D7","pr-review.pendingReview":"\u5F85\u8BC4\u5BA1","pr-review.fileStatusAdded":"\u65B0\u589E","pr-review.fileStatusModified":"\u4FEE\u6539","pr-review.fileStatusRemoved":"\u5220\u9664","pr-review.fileStatusRenamed":"\u91CD\u547D\u540D","pr-review.fileStatusUnknown":"\u672A\u77E5","pr-review.stateOpen":"\u5F00\u653E","pr-review.stateClosed":"\u5DF2\u5173\u95ED","pr-review.stateMerged":"\u5DF2\u5408\u5E76","pr-review.stateUnknown":"\u672A\u77E5","pr-review.draft":"\u8349\u7A3F","pr-review.errorNoCredential":"\u672A\u914D\u7F6E Gitee \u51ED\u636E\uFF0C\u8BF7\u5148\u5728\u5BBF\u4E3B\u51ED\u636E\u4E2D\u914D\u7F6E\u540E\u518D\u52A0\u8F7D\u3002","pr-review.errorUnauthorized":"\u51ED\u636E\u65E0\u6548\u6216\u6743\u9650\u4E0D\u8DB3","pr-review.errorNotFound":"\u4ED3\u5E93\u6216 PR \u4E0D\u5B58\u5728\uFF08\u79C1\u6709\u4ED3\u5E93\u9700\u8981\u53EF\u8BBF\u95EE\u7684\u51ED\u636E\uFF09","pr-review.errorRateLimited":"Gitee \u63A5\u53E3\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5","pr-review.errorTooLarge":"\u54CD\u5E94\u8FC7\u5927\uFF0C\u5DF2\u4E2D\u6B62\u8BFB\u53D6","pr-review.errorTimeout":"\u8BFB\u53D6\u8D85\u65F6","pr-review.errorUpstream":"Gitee \u8BFB\u53D6\u5931\u8D25","pr-review.errorBadRequest":"\u4ED3\u5E93\u683C\u5F0F\u4E0D\u6B63\u786E\uFF0C\u5E94\u4E3A owner/repo","pr-review.errorUnreadable":"\u5BBF\u4E3B\u8BFB\u53D6\u5931\u8D25","pr-review.errorUnknown":"\u8BFB\u53D6\u5217\u8868\u65F6\u51FA\u9519","pr-review.commentsGeneral":"\u603B\u8BC4","pr-review.detailUnavailable":"\u8BE6\u60C5\u7EC4\u4EF6\u52A0\u8F7D\u5931\u8D25","pr-review.detailRetry":"\u91CD\u8BD5","pr-review.quotePull":"\u5F15\u7528","pr-review.quoteFile":"\u5F15\u7528\u6587\u4EF6","pr-review.quoteLines":"\u5F15\u7528\u884C","pr-review.referenceFailed":"\u5F15\u7528\u5199\u5165\u5931\u8D25"},Ie={"pr-review.tabTitle":"PR Review","pr-review.title":"PR Review","pr-review.repoLabel":"Repository","pr-review.repoPlaceholder":"owner/repo","pr-review.load":"Load","pr-review.refresh":"Reload","pr-review.credentialConfigured":"Credential configured","pr-review.credentialMissing":"No credential configured","pr-review.loading":"Loading","pr-review.idleTitle":"Enter a Gitee repository to start reviewing","pr-review.idleHint":"In the form owner/repo. Reads open pulls only; nothing is ever written.","pr-review.listEmpty":"No open pulls","pr-review.listEmptyHint":"This repository has no open pull requests right now.","pr-review.pullsCount":"{count} open pulls","pr-review.truncated":"List truncated; showing the first 100","pr-review.detailEmpty":"Select a pull on the left to start reviewing","pr-review.filesCount":"{count} changed files","pr-review.filesTruncated":"Comparison truncated; showing part of the files","pr-review.filesEmpty":"This pull changes no files","pr-review.diffEmpty":"Select a file on the left to read its changes","pr-review.diffTruncated":"Patch truncated; showing hunks only","pr-review.diffBinary":"Binary file {size}","pr-review.diffUnknownSize":"unknown size","pr-review.diffNoChange":"No visible changes in this file","pr-review.diffBadRequest":"This file cannot be read","pr-review.assigneesLabel":"Reviewers","pr-review.testersLabel":"Testers","pr-review.mergeableConflict":"Has conflicts","pr-review.accepted":"accepted","pr-review.pendingReview":"pending","pr-review.fileStatusAdded":"Added","pr-review.fileStatusModified":"Modified","pr-review.fileStatusRemoved":"Deleted","pr-review.fileStatusRenamed":"Renamed","pr-review.fileStatusUnknown":"Unknown","pr-review.stateOpen":"Open","pr-review.stateClosed":"Closed","pr-review.stateMerged":"Merged","pr-review.stateUnknown":"Unknown","pr-review.draft":"Draft","pr-review.errorNoCredential":"No Gitee credential configured. Configure one in the host credentials, then load.","pr-review.errorUnauthorized":"The credential is invalid or lacks permission","pr-review.errorNotFound":"Repository or pull not found (a private repository needs a credential that can see it)","pr-review.errorRateLimited":"Gitee is rate limiting; try again later","pr-review.errorTooLarge":"The response was too large; the read was aborted","pr-review.errorTimeout":"The read timed out","pr-review.errorUpstream":"Reading from Gitee failed","pr-review.errorBadRequest":"The repository must be in the form owner/repo","pr-review.errorUnreadable":"The host could not read the answer","pr-review.errorUnknown":"Something went wrong reading the list","pr-review.commentsGeneral":"General comments","pr-review.detailUnavailable":"The detail component failed to load","pr-review.detailRetry":"Retry","pr-review.quotePull":"Quote","pr-review.quoteFile":"Quote file","pr-review.quoteLines":"Quote lines","pr-review.referenceFailed":"Could not write the reference"};var Ke="client.highlight.js",Me=new Map,Qe=null,Q=null;function Xe(e){Qe=e}function Ar(){if(Q!==null)return Q;let e=Qe;if(e===null||typeof e.async!="function")return Promise.reject(new Error(`${I}: the loader require was not handed over`));let r=e.async(`./${Ke}`).then(t=>{let i=t;if(i===null||typeof i.languageOf!="function"||i.renderer!=="highlight")throw new Error(`${I}: chunk ${Ke} is not the highlighter`);return i.boot?.(e),i});return Q=r,r.catch(()=>{Q===r&&(Q=null)}),r}function Ye(){return{async highlight(e,r){let t;try{t=await Ar()}catch{return Me}let i=t.languageOf(e,r.firstLine);if(i===null)return Me;try{let a=await Promise.all(r.blocks.map(async u=>({old:u.old===""?[]:await t.tokenize(u.old,i),new:u.new===""?[]:await t.tokenize(u.new,i)}))),s=new Map;for(let u of r.lines){let y=a[u.block];y!==void 0&&s.set(u.key,(u.side==="old"?y.old:y.new)[u.line]??[])}return s}catch{return Me}}}}var Ze="client.detail.js",Je=null,X=null;function er(e){Je=e}function zr(){if(X!==null)return X;let e=Je;if(e===null||typeof e.async!="function")return Promise.reject(new Error(`${I}: the loader require was not handed over`));let r=e.async(`./${Ze}`).then(t=>{let i=t;if(i===null||i.renderer!=="detail"||typeof i.DiffBody!="function"||typeof i.ThreadList!="function"||typeof i.MetaHeader!="function"||typeof i.DiffToolbar!="function"||typeof i.FocusIntake!="function"||typeof i.indexComments!="function"||typeof i.prReferencePayload!="function"||typeof i.insertReference!="function"||typeof i.writeQuote!="function"||typeof i.ensureStyles!="function")throw new Error(`${I}: chunk ${Ze} is not the detail surface`);return i});return X=r,r.catch(()=>{X===r&&(X=null)}),r}function rr(){return{load:zr}}function nr(e){return[...e].sort((r,t)=>{let i=Date.parse(t.updatedAt)-Date.parse(r.updatedAt);return Number.isFinite(i)&&i!==0?i:t.number-r.number})}function tr(e){return e.authorName!==""?e.authorName:e.authorLogin}function qe(e){return`${e.head.ref} \u2192 ${e.base.ref}`}function Nr(e){return e==="open"||e==="closed"||e==="merged"?e:"unknown"}function ir(e,r){let t=Nr(e);return t==="open"?r.stateOpen:t==="closed"?r.stateClosed:t==="merged"?r.stateMerged:r.stateUnknown}function M(e){let t=e.trim().split("/");if(t.length!==2)return;let i=Fe(t[0]??""),a=Fe(t[1]??"");if(!(i===void 0||a===void 0))return{owner:i,repo:a}}function He(e,r){return e.replace(/\{(\w+)\}/gu,(t,i)=>r[i]??t)}function or(e){return[...e].sort((r,t)=>{let i=t.additions+t.deletions-(r.additions+r.deletions);return i!==0?i:r.filename<t.filename?-1:r.filename>t.filename?1:0})}function ar(e){return e==="added"?"A":e==="modified"?"M":e==="removed"?"D":e==="renamed"?"R":"?"}function dr(e){return{additions:e.additions>0?e.additions:null,deletions:e.deletions>0?e.deletions:null}}var Vr="\u2212";function lr(e){let r=[];return e.additions!==null&&r.push(`+${String(e.additions)}`),e.deletions!==null&&r.push(`${Vr}${String(e.deletions)}`),r.join(" ")}function sr(e){let r=e.lastIndexOf("/");return r===-1?{dir:"",name:e}:{dir:e.slice(0,r+1),name:e.slice(r+1)}}var fe="pr:gitee:";function ur(e){return e===void 0?"":e[0]===e[1]?`#L${String(e[0])}`:`#L${String(e[0])}-L${String(e[1])}`}function fr(e){let r=e.path===void 0?"":`:${e.path}`,t=e.path===void 0?"":ur(e.lines);return`${fe}${e.owner}/${e.repo}:${String(e.number)}${r}${t}`}function $e(e){let r=`[gitee pr ${e.owner}/${e.repo}#${String(e.number)}]`;return e.path===void 0?r:`${r} ${e.path}${ur(e.lines)}`}var Or="lionad.pr-review",Br="@";function _r(e){if(!Array.isArray(e)||e.length!==2)return;let[r,t]=e;if(!(typeof r!="number"||typeof t!="number")&&!(!Number.isInteger(r)||!Number.isInteger(t)||r<1||t<1))return r<=t?[r,t]:[t,r]}function Ue(e){let r;try{r=JSON.parse(e)}catch{return}if(r===null||typeof r!="object")return;let t=r;if(typeof t.owner!="string"||typeof t.repo!="string"||typeof t.number!="number"||!Number.isSafeInteger(t.number)||t.number<1)return;let i=typeof t.path=="string"&&t.path!==""?t.path:void 0,a=i===void 0?void 0:_r(t.lines);return{owner:t.owner,repo:t.repo,number:t.number,...i===void 0?{}:{path:i},...a===void 0?{}:{lines:a}}}function Gr(e){let r=Ue(e);return r===void 0?e:$e(r)}function jr(e){let r=Ue(e);return r===void 0?e:$e(r)}function pr(e){if(e===null||typeof e!="object")return{};let r=e,t=r.views,i=t?.open,a=r.openView,s=r.viewFocus,u=s?.request,y=s?.take,P=r.openViewOrSwitch,w=r.currentSessionId;return{openView:typeof i=="function"?(x,S,_)=>i.call(t,x,S,_):typeof a=="function"?(x,S,_)=>a.call(r,S,_):void 0,requestFocus:typeof u=="function"?(x,S)=>{u.call(s,x,S)}:void 0,takeFocus:typeof y=="function"?x=>{y.call(s,x)}:void 0,openViewOrSwitch:typeof P=="function"?(x,S)=>P.call(r,x,S):void 0,currentSessionId:typeof w=="function"?()=>w.call(r):void 0}}function Wr(e){if(e===null||typeof e!="object")return;let r=e;if(typeof r.id=="string"&&r.id!=="")return r.id;if(typeof r.sessionId=="string"&&r.sessionId!=="")return r.sessionId}function Kr(e,r,t){let i=Ue(t);if(i===void 0||r===void 0||r==="")return!1;let a=e.currentSessionId?.();if(a!==void 0&&a!==r)return!1;let s=fr(i);return e.openView?.(r,k,s)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(k,s),e.openViewOrSwitch?.(k)?.opened===!0?!0:(e.takeFocus?.(k),!1)):e.openViewOrSwitch?.(k,s)?.focused===!0}function cr(e){return r=>{let t=e.get?.("sessions"),i=e.get?.("conversation");if(t?.scope===void 0||i?.input?.for===void 0)return;let a;try{let P=t.scope(r);if(P===void 0)return;a=i.input.for(P)}catch{return}if(a==null)return;let s=a.insertReference,u=a.focus,y=a.notify;return{...typeof s=="function"?{insertReference:(P,w)=>s.call(a,P,w)}:{},...typeof u=="function"?{focus:()=>u.call(a)}:{},...typeof y=="function"?{notify:(P,w)=>y.call(a,P,w)}:{}}}}function mr(e){if(e===null||typeof e!="object")return;let r=e.viewFocus;if(r===null||typeof r!="object")return;let t=r;if(typeof t.take!="function")return;let i=t.take,a=t.subscribe;return{take:s=>i.call(r,s),...typeof a=="function"?{subscribe:s=>a.call(r,s)}:{}}}function Qr(e=()=>({})){return{trigger:Br,name:Or,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Gr,async serialize(r){return jr(r)}},openReference(r,t){let i=t!==null&&typeof t=="object"?t.ref:void 0;if(typeof i!="string")return!1;try{let a=e(),s=Wr(r)??a.currentSessionId?.();return Kr(a,s,i)}catch{return!1}}}}function Xr(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function yr(e,r){let t=Qr(r),i,a=()=>{i?.(),i=void 0},s={get available(){return i!==void 0},dispose:a};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],u=>{u.effect(()=>(i=u.inputTriggers.registerSource(t),a),"dsh-pr-review: reference source")}),s}catch{}try{let u=e.get?.("inputTriggers");if(Xr(u))return i=u.registerSource(t),s}catch{}return s}var gr="data-dsh-pr-review",Yr=`[data-testid="pr-review"] {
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
`;function wr(e=typeof document>"u"?void 0:document){if(e===void 0)return;let r=e.querySelector(`style[${gr}]`);if(r!==null)return r;let t=e.createElement("style");return t.setAttribute(gr,""),t.textContent=Yr,e.head.append(t),t}var l=require("react");async function B(e,r){let t=await e(r);if(!t.ok)throw new Error(`${r} answered ${String(t.status)}`);return await t.json()}function hr(e=fetch){return{async loadCredential(){return await B(e,`${$}/credential`)},async loadPulls(r,t,i="open"){let a=new URLSearchParams({owner:r,repo:t,state:i});return await B(e,`${$}/pulls?${a.toString()}`)},async loadPull(r,t,i){let a=new URLSearchParams({owner:r,repo:t,number:String(i)});return await B(e,`${$}/pull?${a.toString()}`)},async loadFiles(r,t,i,a){let s=new URLSearchParams({owner:r,repo:t,number:String(i)});return a===!0&&s.set("refresh","1"),await B(e,`${$}/files?${s.toString()}`)},async loadDiff(r,t,i,a,s){let u=new URLSearchParams({owner:r,repo:t,number:String(i),path:a});return s===!0&&u.set("refresh","1"),await B(e,`${$}/diff?${u.toString()}`)},async loadComments(r,t,i){let a=new URLSearchParams({owner:r,repo:t,number:String(i)});return await B(e,`${$}/comments?${a.toString()}`)}}}var o=require("react/jsx-runtime");function Zr(){let e=new Map;return{forSession(r){let t=r??"",i=e.get(t);return i===void 0&&(i={},e.set(t,i)),i}}}function Ae(e,r){switch(e){case"no-credential":return r.errorNoCredential;case"unauthorized":return r.errorUnauthorized;case"not-found":return r.errorNotFound;case"rate-limited":return r.errorRateLimited;case"too-large":return r.errorTooLarge;case"timeout":return r.errorTimeout;case"upstream":return r.errorUpstream;case"bad-request":return r.errorBadRequest;case"unreadable":return r.errorUnreadable;default:return r.errorUnknown}}function vr(e,r){return e==="bad-request"?r.diffBadRequest:Ae(e,r)}function Jr(e,r){return e==="added"?r.fileStatusAdded:e==="modified"?r.fileStatusModified:e==="removed"?r.fileStatusRemoved:e==="renamed"?r.fileStatusRenamed:r.fileStatusUnknown}function en({pull:e,strings:r,selected:t,tabStop:i,onSelect:a}){return(0,o.jsxs)("div",{role:"option","data-testid":"pr-row","data-rm":"row","data-number":e.number,"data-selected":t?"true":"false","data-draft":e.draft?"true":"false","aria-selected":t,tabIndex:i?0:-1,onClick:()=>a(e.number),children:[(0,o.jsxs)("span",{"data-rm":"number",children:["#",e.number]}),(0,o.jsx)("span",{"data-rm":"title",title:e.title,children:e.title}),(0,o.jsxs)("span",{"data-rm":"meta",children:[(0,o.jsx)("span",{"data-rm":"author",children:tr(e)}),(0,o.jsx)("span",{"data-rm":"branches",title:qe(e),children:qe(e)}),(0,o.jsx)("span",{"data-rm":"state",children:ir(e.state,r)}),e.draft?(0,o.jsx)("span",{"data-rm":"draft",children:r.draft}):null]})]})}function rn({file:e,strings:r,selected:t,tabStop:i,onSelect:a}){let s=sr(e.filename),u=lr(dr(e));return(0,o.jsxs)("div",{role:"option","data-testid":"pr-file-row","data-rm":"file-row","data-path":e.filename,"data-status":e.status,"data-selected":t?"true":"false","aria-selected":t,tabIndex:i?0:-1,onClick:()=>a(e.filename),children:[(0,o.jsx)("span",{"data-rm":"file-mark","data-status":e.status,title:Jr(e.status,r),children:ar(e.status)}),(0,o.jsxs)("span",{"data-rm":"file-path",title:e.filename,children:[(0,o.jsx)("span",{"data-rm":"file-dir",children:s.dir}),(0,o.jsx)("span",{"data-rm":"file-name",children:s.name})]}),u===""?null:(0,o.jsx)("span",{"data-rm":"file-churn",children:u})]})}function br({strings:e,runtime:r=hr(),highlighter:t=Ye(),detail:i=rr(),resolveReference:a,referenceSourceAvailable:s,focusQueue:u}){let y=Zr();return function({sessionId:w,viewRequest:x,completeViewRequest:S,inputActions:_}){let c=(0,l.useMemo)(()=>y.forSession(w),[y,w]),[G,me]=(0,l.useState)(c.repo??""),[ye,ze]=(0,l.useState)(void 0),[T,U]=(0,l.useState)({kind:"idle"}),[F,Y]=(0,l.useState)(c.selected),[j,A]=(0,l.useState)({kind:"idle"}),[z,Z]=(0,l.useState)(c.file),[R,q]=(0,l.useState)({kind:"idle"}),[J,N]=(0,l.useState)({kind:"idle"}),[C,ee]=(0,l.useState)(void 0),[Ne,re]=(0,l.useState)(!1),[ge,we]=(0,l.useState)(void 0),[kr,Pr]=(0,l.useState)(0),[V,W]=(0,l.useState)(void 0),[Sr,ne]=(0,l.useState)(void 0),[K,Cr]=(0,l.useState)(0),he=(0,l.useRef)(0),ve=(0,l.useRef)(0),te=(0,l.useRef)(0),ie=(0,l.useRef)(0),oe=(0,l.useRef)(0),ae=(0,l.useRef)(0),Ve=(0,l.useRef)(w),D=(0,l.useRef)(void 0),be=(0,l.useRef)(void 0),xe=(0,l.useRef)(0),H=(0,l.useCallback)((n,d=!1)=>{let f=M(n);if(f===void 0){U({kind:"error",code:"bad-request"});return}d&&Cr(m=>m+1),c.repo=`${f.owner}/${f.repo}`;let p=++he.current;U({kind:"loading"}),r.loadPulls(f.owner,f.repo).then(m=>{if(p!==he.current)return;if(!m.ok){U({kind:"error",code:m.error});return}let g=nr(m.pulls);U({kind:"ready",pulls:g,truncated:m.truncated}),Y(v=>{let b=v!==void 0&&g.some(O=>O.number===v)?v:void 0;return c.selected=b,b})}).catch(()=>{p===he.current&&U({kind:"error",code:"unreadable"})})},[r,c]),de=(0,l.useCallback)((n,d,f,p,m=!1)=>{let g=++ie.current;q({kind:"loading"}),r.loadDiff(n,d,f,p,m).then(v=>{if(g===ie.current){if(!v.ok){q({kind:"error",code:v.error});return}q({kind:"ready",diff:v.diff})}}).catch(()=>{g===ie.current&&q({kind:"error",code:"unreadable"})})},[r]);(0,l.useEffect)(()=>{if(Ve.current!==w){Ve.current=w;let f=y.forSession(w);me(f.repo??""),Y(f.selected),Z(f.file),U({kind:"idle"}),A({kind:"idle"}),q({kind:"idle"}),N({kind:"idle"}),W(void 0),ne(void 0),D.current=void 0,be.current=void 0,xe.current=K}let n=++ve.current;r.loadCredential().then(f=>{n===ve.current&&ze(f)}).catch(()=>{n===ve.current&&ze(void 0)});let d=y.forSession(w).repo;d!==void 0&&H(d)},[w,r,y,H]);let L=T.kind==="ready"?T:void 0,h=L?.pulls.find(n=>n.number===F);(0,l.useEffect)(()=>{if(h===void 0){te.current+=1,ie.current+=1,A({kind:"idle"}),q({kind:"idle"}),Z(void 0);return}let n=M(c.repo??"");if(n===void 0)return;let d=h.number,f=K!==xe.current;xe.current=K;let p=++te.current;A({kind:"loading"}),q({kind:"idle"}),r.loadFiles(n.owner,n.repo,d,f).then(m=>{if(p!==te.current)return;if(!m.ok){A({kind:"error",code:m.error});return}let g=or(m.files);A({kind:"ready",files:g,truncated:m.truncated});let v=D.current?.path,b=c.file,O=v!==void 0&&g.some(Te=>Te.filename===v)?v:b!==void 0&&g.some(Te=>Te.filename===b)?b:g[0]?.filename;c.file=O,Z(O),W(void 0),O!==void 0&&de(n.owner,n.repo,d,O,f)}).catch(()=>{p===te.current&&A({kind:"error",code:"unreadable"})})},[h,r,c,de,K]),(0,l.useEffect)(()=>{if(h===void 0)return;let n=!0;return re(!1),i.load().then(d=>{n&&(d.ensureStyles(),ee(d))},()=>{n&&(ee(void 0),re(!0))}),()=>{n=!1}},[h,i,kr]),(0,l.useEffect)(()=>{if(h===void 0){oe.current+=1,N({kind:"idle"});return}let n=M(c.repo??"");if(n===void 0)return;let d=++oe.current;N({kind:"loading"}),r.loadComments(n.owner,n.repo,h.number).then(f=>{if(d===oe.current){if(!f.ok){N({kind:"error",code:f.error});return}N({kind:"ready",comments:f.comments})}}).catch(()=>{d===oe.current&&N({kind:"error",code:"unreadable"})})},[h,r,c]),(0,l.useEffect)(()=>{if(h===void 0){ae.current+=1,we(void 0);return}let n=M(c.repo??"");if(n===void 0)return;let d=h.number,f=++ae.current;r.loadPull(n.owner,n.repo,d).then(p=>{f===ae.current&&we(p.ok&&p.pull.number===d?p.pull:void 0)}).catch(()=>{f===ae.current&&we(void 0)})},[h,r,c,K]);let Re=J.kind==="ready"?J.comments:void 0,le=(0,l.useMemo)(()=>C!==void 0&&Re!==void 0?C.indexComments(Re):void 0,[C,Re]),ke=C?.ThreadList,Oe=C?.DiffBody,Be=C?.MetaHeader,_e=C?.DiffToolbar,Ge=C?.FocusIntake,Tr=(0,l.useCallback)(n=>{D.current=n;let d=`${n.owner}/${n.repo}`;c.repo=d,c.selected=n.number,me(d),Y(n.number),W(void 0),ne(void 0),H(d)},[H,c]),[Dr,Pe]=(0,l.useState)(void 0),Lr=(0,l.useCallback)(()=>Pe(void 0),[]),se=(0,l.useCallback)(()=>{i.load().then(n=>{ee(n),re(!1),n.ensureStyles()},()=>{ee(void 0),re(!0)})},[i]);(0,l.useEffect)(()=>{let n=x;if(n==null||n.view!==k)return;let d=`${n.view}:${n.focus}`;be.current!==d&&(be.current=d,n.focus.startsWith(fe)&&(Pe(n.focus),se()),S?.())},[x,S,se]),(0,l.useEffect)(()=>{if(u===void 0)return;let n=()=>{let d=u.take(k);d===void 0||!d.startsWith(fe)||(Pe(d),se())};return n(),u.subscribe?.(n)},[u,se]),(0,l.useEffect)(()=>{let n=D.current;n===void 0||T.kind!=="ready"||T.pulls.some(d=>d.number===n.number)||(D.current=void 0)},[T]),(0,l.useEffect)(()=>{let n=D.current;n!==void 0&&(R.kind==="ready"?(n.path===R.diff.path&&n.lines!==void 0&&ne({from:n.lines[0],to:n.lines[1]}),D.current=void 0):R.kind==="error"&&(D.current=void 0))},[R]);let Se=M(c.repo??""),Ce=n=>{if(Se===void 0||h===void 0||C===void 0)return;let d=n==="pull"?void 0:z;n!=="pull"&&d===void 0||n==="lines"&&V===void 0||C.writeQuote({sessionId:w,resolveReference:a,referenceSourceAvailable:s,inputActions:_,failedText:e.referenceFailed},{owner:Se.owner,repo:Se.repo,number:h.number,...d===void 0?{}:{path:d},...n==="lines"&&V!==void 0?{lines:[V.from,V.to]}:{}})},je=(0,l.useCallback)(n=>{c.selected=n,Y(n)},[c]),We=(0,l.useCallback)(n=>{c.file=n,Z(n),D.current=void 0,ne(void 0),W(void 0);let d=M(c.repo??"");d!==void 0&&F!==void 0&&de(d.owner,d.repo,F,n)},[c,F,de]),Fr=n=>{if(L===void 0||L.pulls.length===0)return;let d=L.pulls,f=d.findIndex(g=>g.number===F),p=g=>{let v=Math.min(d.length-1,Math.max(0,g)),b=d[v];b!==void 0&&je(b.number)},m=f===-1?0:f;if(n.key==="ArrowDown"){n.preventDefault(),p(f===-1?0:m+1);return}if(n.key==="ArrowUp"){n.preventDefault(),p(m-1);return}if(n.key==="PageDown"){n.preventDefault(),p(m+10);return}if(n.key==="PageUp"){n.preventDefault(),p(m-10);return}if(n.key==="Home"){n.preventDefault(),p(0);return}n.key==="End"&&(n.preventDefault(),p(d.length-1))},E=j.kind==="ready"?j:void 0,Er=n=>{if(E===void 0||E.files.length===0)return;let d=E.files,f=d.findIndex(g=>g.filename===z),p=g=>{let v=Math.min(d.length-1,Math.max(0,g)),b=d[v];b!==void 0&&We(b.filename)},m=f===-1?0:f;if(n.key==="ArrowDown"){n.preventDefault(),p(f===-1?0:m+1);return}if(n.key==="ArrowUp"){n.preventDefault(),p(m-1);return}if(n.key==="PageDown"){n.preventDefault(),p(m+10);return}if(n.key==="PageUp"){n.preventDefault(),p(m-10);return}if(n.key==="Home"){n.preventDefault(),p(0);return}n.key==="End"&&(n.preventDefault(),p(d.length-1))};return(0,o.jsxs)("div",{"data-testid":"pr-review","data-conversation-composer-overlay":"",children:[Ge!==void 0?(0,o.jsx)(Ge,{rawFocus:Dr,onFocusTarget:Tr,onConsumed:Lr}):null,(0,o.jsxs)("div",{"data-rm":"header",children:[(0,o.jsx)("h2",{"data-rm":"title",children:e.title}),(0,o.jsx)("span",{"data-rm":"credential","data-testid":"credential-status","data-configured":ye?.configured===!0?"true":"false",children:ye===void 0?"":ye.configured?e.credentialConfigured:e.credentialMissing}),(0,o.jsxs)("label",{"data-rm":"repo-field",children:[(0,o.jsx)("span",{"data-rm":"repo-label",children:e.repoLabel}),(0,o.jsx)("input",{"data-testid":"repo-input",type:"text",value:G,placeholder:e.repoPlaceholder,spellCheck:!1,onChange:n=>me(n.target.value),onKeyDown:n=>{n.key==="Enter"&&H(G)}})]}),(0,o.jsx)("button",{type:"button","data-testid":"load",onClick:()=>H(G),children:e.load}),(0,o.jsx)("button",{type:"button","data-testid":"refresh",onClick:()=>H(G,!0),disabled:M(G)===void 0,children:e.refresh})]}),T.kind==="idle"?(0,o.jsxs)("div",{"data-rm":"empty",children:[(0,o.jsx)("p",{"data-rm":"empty-title",children:e.idleTitle}),(0,o.jsx)("p",{"data-rm":"empty-hint",children:e.idleHint})]}):null,T.kind==="loading"?(0,o.jsx)("p",{"data-rm":"loading",children:e.loading}):null,T.kind==="error"?(0,o.jsx)("p",{"data-rm":"error",children:Ae(T.code,e)}):null,L!==void 0?(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)("div",{"data-rm":"summary",children:[(0,o.jsx)("span",{"data-rm":"count",children:He(e.pullsCount,{count:String(L.pulls.length)})}),L.truncated?(0,o.jsx)("span",{"data-rm":"truncated",children:e.truncated}):null]}),(0,o.jsxs)("div",{"data-rm":"split",children:[(0,o.jsx)("div",{"data-rm":"list-pane",children:(0,o.jsx)("div",{"data-rm":"list","data-testid":"pr-list",role:"listbox","aria-label":e.repoLabel,"data-page-keys":"own",tabIndex:-1,onKeyDown:Fr,children:L.pulls.length===0?(0,o.jsxs)("p",{"data-rm":"list-empty",children:[e.listEmpty,(0,o.jsx)("br",{}),e.listEmptyHint]}):L.pulls.map((n,d)=>(0,o.jsx)(en,{pull:n,strings:e,selected:n.number===F,tabStop:n.number===F||F===void 0&&d===0,onSelect:je},n.number))})}),(0,o.jsx)("div",{"data-rm":"detail-pane","data-testid":"pr-detail",children:h===void 0?(0,o.jsx)("p",{"data-rm":"detail-empty",children:e.detailEmpty}):(0,o.jsxs)(o.Fragment,{children:[Ne?(0,o.jsxs)("div",{"data-rm":"detail-failed","data-testid":"detail-failed",children:[(0,o.jsx)("p",{"data-rm":"error","data-testid":"detail-unavailable",children:e.detailUnavailable}),(0,o.jsx)("button",{type:"button","data-testid":"detail-retry",onClick:()=>Pr(n=>n+1),children:e.detailRetry})]}):Be!==void 0?(0,o.jsx)(Be,{pull:ge!==void 0&&ge.number===h.number?ge:h,strings:e,onQuote:()=>Ce("pull")}):null,J.kind==="error"?(0,o.jsx)("p",{"data-rm":"comments-error","data-testid":"comments-error",children:Ae(J.code,e)}):null,le!==void 0&&le.general.length>0&&ke!==void 0?(0,o.jsxs)("div",{"data-rm":"general-comments","data-testid":"general-comments",children:[(0,o.jsx)("h3",{"data-rm":"general-title",children:e.commentsGeneral}),(0,o.jsx)(ke,{threads:le.general})]}):null,(0,o.jsxs)("div",{"data-rm":"review-split",children:[(0,o.jsxs)("div",{"data-rm":"files-pane",children:[j.kind==="loading"?(0,o.jsx)("p",{"data-rm":"loading",children:e.loading}):null,j.kind==="error"?(0,o.jsx)("p",{"data-rm":"error",children:vr(j.code,e)}):null,E!==void 0?(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)("div",{"data-rm":"files-summary",children:[(0,o.jsx)("span",{"data-rm":"files-count",children:He(e.filesCount,{count:String(E.files.length)})}),E.truncated?(0,o.jsx)("span",{"data-rm":"files-truncated","data-testid":"files-truncated",children:e.filesTruncated}):null,(0,o.jsx)("button",{type:"button","data-rm":"quote","data-testid":"quote-file",disabled:z===void 0,onClick:()=>Ce("file"),children:e.quoteFile})]}),E.files.length===0?(0,o.jsx)("p",{"data-rm":"files-empty",children:e.filesEmpty}):(0,o.jsx)("div",{"data-rm":"files","data-testid":"pr-files",role:"listbox","aria-label":e.filesCount,"data-page-keys":"own",tabIndex:-1,onKeyDown:Er,children:E.files.map((n,d)=>(0,o.jsx)(rn,{file:n,strings:e,selected:n.filename===z,tabStop:n.filename===z||z===void 0&&d===0,onSelect:We},n.filename))})]}):null]}),(0,o.jsxs)("div",{"data-rm":"diff-pane","data-testid":"pr-diff",children:[R.kind==="idle"?(0,o.jsx)("p",{"data-rm":"diff-empty",children:e.diffEmpty}):null,R.kind==="loading"?(0,o.jsx)("p",{"data-rm":"loading",children:e.loading}):null,R.kind==="error"?(0,o.jsx)("p",{"data-rm":"error",children:vr(R.code,e)}):null,R.kind==="ready"?Ne?null:Oe===void 0?(0,o.jsx)("p",{"data-rm":"loading",children:e.loading}):(0,o.jsxs)(o.Fragment,{children:[_e!==void 0?(0,o.jsx)(_e,{selection:V,onQuote:()=>Ce("lines"),strings:e}):null,(0,o.jsx)(Oe,{diff:R.diff,strings:e,highlighter:t,threadsByLine:le?.byLine,ThreadList:ke,onSelectionChange:W,selection:V,focusRange:Sr},R.diff.path)]}):null]})]})]})})]})]}):null]})}}var xr=["slots","locale","workbench"],pe,ce;function tn(e){let r=e.locale.getSnapshot?.();return typeof r?.active=="string"?r.active:"zh"}function Rr(e){wr();let r=e.locale.bind(ue);pe?.();let t=e.locale.register(ue,{zh:Ee,en:Ie});pe=t;let i=cr(e),a=yr(e,()=>pr(e.workbench)),s=br({resolveReference:i,referenceSourceAvailable:()=>a.available,focusQueue:mr(e.workbench),strings:{title:r("pr-review.title"),repoLabel:r("pr-review.repoLabel"),repoPlaceholder:r("pr-review.repoPlaceholder"),load:r("pr-review.load"),refresh:r("pr-review.refresh"),credentialConfigured:r("pr-review.credentialConfigured"),credentialMissing:r("pr-review.credentialMissing"),loading:r("pr-review.loading"),idleTitle:r("pr-review.idleTitle"),idleHint:r("pr-review.idleHint"),listEmpty:r("pr-review.listEmpty"),listEmptyHint:r("pr-review.listEmptyHint"),pullsCount:r("pr-review.pullsCount"),truncated:r("pr-review.truncated"),detailEmpty:r("pr-review.detailEmpty"),filesCount:r("pr-review.filesCount"),filesTruncated:r("pr-review.filesTruncated"),filesEmpty:r("pr-review.filesEmpty"),diffEmpty:r("pr-review.diffEmpty"),diffTruncated:r("pr-review.diffTruncated"),diffBinary:r("pr-review.diffBinary"),diffUnknownSize:r("pr-review.diffUnknownSize"),diffNoChange:r("pr-review.diffNoChange"),diffBadRequest:r("pr-review.diffBadRequest"),assigneesLabel:r("pr-review.assigneesLabel"),testersLabel:r("pr-review.testersLabel"),mergeableConflict:r("pr-review.mergeableConflict"),accepted:r("pr-review.accepted"),pendingReview:r("pr-review.pendingReview"),fileStatusAdded:r("pr-review.fileStatusAdded"),fileStatusModified:r("pr-review.fileStatusModified"),fileStatusRemoved:r("pr-review.fileStatusRemoved"),fileStatusRenamed:r("pr-review.fileStatusRenamed"),fileStatusUnknown:r("pr-review.fileStatusUnknown"),stateOpen:r("pr-review.stateOpen"),stateClosed:r("pr-review.stateClosed"),stateMerged:r("pr-review.stateMerged"),stateUnknown:r("pr-review.stateUnknown"),draft:r("pr-review.draft"),errorNoCredential:r("pr-review.errorNoCredential"),errorUnauthorized:r("pr-review.errorUnauthorized"),errorNotFound:r("pr-review.errorNotFound"),errorRateLimited:r("pr-review.errorRateLimited"),errorTooLarge:r("pr-review.errorTooLarge"),errorTimeout:r("pr-review.errorTimeout"),errorUpstream:r("pr-review.errorUpstream"),errorBadRequest:r("pr-review.errorBadRequest"),errorUnreadable:r("pr-review.errorUnreadable"),errorUnknown:r("pr-review.errorUnknown"),commentsGeneral:r("pr-review.commentsGeneral"),detailUnavailable:r("pr-review.detailUnavailable"),detailRetry:r("pr-review.detailRetry"),quotePull:r("pr-review.quotePull"),quoteFile:r("pr-review.quoteFile"),quoteLines:r("pr-review.quoteLines"),referenceFailed:r("pr-review.referenceFailed")}}),u;return e.slots.inject(Le,()=>{ce?.();let y=e.slots.register({name:Le,id:k,order:116,label:()=>tn(e).startsWith("zh")?Ee["pr-review.tabTitle"]:Ie["pr-review.tabTitle"],locale:ue},s);return ce=y,u=y,()=>{y(),ce===y&&(ce=void 0)}}),()=>{u?.(),a.dispose(),pe===t&&(t(),pe=void 0)}}function on(e){Xe(e),er(e)}var an={name:I,inject:xr,apply:Rr};

module.exports.boot?.(require);
    return module.exports.default ?? module.exports;
  }
});
