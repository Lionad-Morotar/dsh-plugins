window.__ModuleLoader__.load({
  id: "dsh-pr-review",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var te=Object.defineProperty;var Ke=Object.getOwnPropertyDescriptor;var je=Object.getOwnPropertyNames;var We=Object.prototype.hasOwnProperty;var Ye=(e,r)=>{for(var n in r)te(e,n,{get:r[n],enumerable:!0})},Xe=(e,r,n,a)=>{if(r&&typeof r=="object"||typeof r=="function")for(let d of je(r))!We.call(e,d)&&d!==n&&te(e,d,{get:()=>r[d],enumerable:!(a=Ke(r,d))||a.enumerable});return e};var Ze=e=>Xe(te({},"__esModule",{value:!0}),e);var ur={};Ye(ur,{apply:()=>Ge,boot:()=>sr,default:()=>pr,inject:()=>Ie});module.exports=Ze(ur);var k="dsh-pr-review",ne="conversation.view",ve="pr-review";var j="pr-review",P="/pr-review/api";function ie(e){if(!(e==="."||e===".."))return/^[A-Za-z0-9_.-]+$/u.test(e)?e:void 0}var ae={"pr-review.tabTitle":"PR \u8BC4\u5BA1","pr-review.title":"PR \u8BC4\u5BA1","pr-review.repoLabel":"\u4ED3\u5E93","pr-review.repoPlaceholder":"owner/repo","pr-review.load":"\u52A0\u8F7D","pr-review.refresh":"\u91CD\u65B0\u8BFB\u53D6","pr-review.credentialConfigured":"\u51ED\u636E\u5DF2\u914D\u7F6E","pr-review.credentialMissing":"\u672A\u914D\u7F6E\u51ED\u636E","pr-review.loading":"\u52A0\u8F7D\u4E2D","pr-review.idleTitle":"\u8F93\u5165 Gitee \u4ED3\u5E93\u5F00\u59CB\u8BC4\u5BA1","pr-review.idleHint":"\u5F62\u5982 owner/repo\u3002\u53EA\u8BFB\u5F00\u653E PR\uFF0C\u4E0D\u505A\u4EFB\u4F55\u5199\u64CD\u4F5C\u3002","pr-review.listEmpty":"\u6CA1\u6709\u5F00\u653E\u7684 PR","pr-review.listEmptyHint":"\u8FD9\u4E2A\u4ED3\u5E93\u5F53\u524D\u6CA1\u6709\u5F00\u653E\u7684\u62C9\u53D6\u8BF7\u6C42\u3002","pr-review.pullsCount":"{count} \u4E2A\u5F00\u653E PR","pr-review.truncated":"\u5217\u8868\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 100 \u6761","pr-review.detailEmpty":"\u9009\u62E9\u5DE6\u4FA7\u4E00\u4E2A PR \u5F00\u59CB\u8BC4\u5BA1","pr-review.filesCount":"{count} \u4E2A\u6539\u52A8\u6587\u4EF6","pr-review.filesTruncated":"\u5BF9\u6BD4\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u90E8\u5206\u6587\u4EF6","pr-review.filesEmpty":"\u8FD9\u4E2A PR \u6CA1\u6709\u6587\u4EF6\u6539\u52A8","pr-review.diffEmpty":"\u9009\u62E9\u5DE6\u4FA7\u4E00\u4E2A\u6587\u4EF6\u67E5\u770B\u6539\u52A8","pr-review.diffTruncated":"\u8865\u4E01\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u53D8\u66F4\u5757","pr-review.diffBinary":"\u4E8C\u8FDB\u5236\u6587\u4EF6 {size}","pr-review.diffUnknownSize":"\u672A\u77E5\u5927\u5C0F","pr-review.diffNoChange":"\u8BE5\u6587\u4EF6\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5DEE\u5F02","pr-review.diffBadRequest":"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u6587\u4EF6","pr-review.assigneesLabel":"\u8BC4\u5BA1\u4EBA","pr-review.accepted":"\u5DF2\u63A5\u53D7","pr-review.pendingReview":"\u5F85\u8BC4\u5BA1","pr-review.fileStatusAdded":"\u65B0\u589E","pr-review.fileStatusModified":"\u4FEE\u6539","pr-review.fileStatusRemoved":"\u5220\u9664","pr-review.fileStatusRenamed":"\u91CD\u547D\u540D","pr-review.fileStatusUnknown":"\u672A\u77E5","pr-review.stateOpen":"\u5F00\u653E","pr-review.stateClosed":"\u5DF2\u5173\u95ED","pr-review.stateMerged":"\u5DF2\u5408\u5E76","pr-review.stateUnknown":"\u672A\u77E5","pr-review.draft":"\u8349\u7A3F","pr-review.errorNoCredential":"\u672A\u914D\u7F6E Gitee \u51ED\u636E\uFF0C\u8BF7\u5148\u5728\u5BBF\u4E3B\u51ED\u636E\u4E2D\u914D\u7F6E\u540E\u518D\u52A0\u8F7D\u3002","pr-review.errorUnauthorized":"\u51ED\u636E\u65E0\u6548\u6216\u6743\u9650\u4E0D\u8DB3","pr-review.errorNotFound":"\u4ED3\u5E93\u6216 PR \u4E0D\u5B58\u5728\uFF08\u79C1\u6709\u4ED3\u5E93\u9700\u8981\u53EF\u8BBF\u95EE\u7684\u51ED\u636E\uFF09","pr-review.errorRateLimited":"Gitee \u63A5\u53E3\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5","pr-review.errorTooLarge":"\u54CD\u5E94\u8FC7\u5927\uFF0C\u5DF2\u4E2D\u6B62\u8BFB\u53D6","pr-review.errorTimeout":"\u8BFB\u53D6\u8D85\u65F6","pr-review.errorUpstream":"Gitee \u8BFB\u53D6\u5931\u8D25","pr-review.errorBadRequest":"\u4ED3\u5E93\u683C\u5F0F\u4E0D\u6B63\u786E\uFF0C\u5E94\u4E3A owner/repo","pr-review.errorUnreadable":"\u5BBF\u4E3B\u8BFB\u53D6\u5931\u8D25","pr-review.errorUnknown":"\u8BFB\u53D6\u5217\u8868\u65F6\u51FA\u9519","pr-review.commentsGeneral":"\u603B\u8BC4","pr-review.detailUnavailable":"\u8BE6\u60C5\u7EC4\u4EF6\u52A0\u8F7D\u5931\u8D25\uFF0C\u91CD\u65B0\u9009\u62E9\u8BE5 PR \u91CD\u8BD5"},oe={"pr-review.tabTitle":"PR Review","pr-review.title":"PR Review","pr-review.repoLabel":"Repository","pr-review.repoPlaceholder":"owner/repo","pr-review.load":"Load","pr-review.refresh":"Reload","pr-review.credentialConfigured":"Credential configured","pr-review.credentialMissing":"No credential configured","pr-review.loading":"Loading","pr-review.idleTitle":"Enter a Gitee repository to start reviewing","pr-review.idleHint":"In the form owner/repo. Reads open pulls only; nothing is ever written.","pr-review.listEmpty":"No open pulls","pr-review.listEmptyHint":"This repository has no open pull requests right now.","pr-review.pullsCount":"{count} open pulls","pr-review.truncated":"List truncated; showing the first 100","pr-review.detailEmpty":"Select a pull on the left to start reviewing","pr-review.filesCount":"{count} changed files","pr-review.filesTruncated":"Comparison truncated; showing part of the files","pr-review.filesEmpty":"This pull changes no files","pr-review.diffEmpty":"Select a file on the left to read its changes","pr-review.diffTruncated":"Patch truncated; showing hunks only","pr-review.diffBinary":"Binary file {size}","pr-review.diffUnknownSize":"unknown size","pr-review.diffNoChange":"No visible changes in this file","pr-review.diffBadRequest":"This file cannot be read","pr-review.assigneesLabel":"Reviewers","pr-review.accepted":"accepted","pr-review.pendingReview":"pending","pr-review.fileStatusAdded":"Added","pr-review.fileStatusModified":"Modified","pr-review.fileStatusRemoved":"Deleted","pr-review.fileStatusRenamed":"Renamed","pr-review.fileStatusUnknown":"Unknown","pr-review.stateOpen":"Open","pr-review.stateClosed":"Closed","pr-review.stateMerged":"Merged","pr-review.stateUnknown":"Unknown","pr-review.draft":"Draft","pr-review.errorNoCredential":"No Gitee credential configured. Configure one in the host credentials, then load.","pr-review.errorUnauthorized":"The credential is invalid or lacks permission","pr-review.errorNotFound":"Repository or pull not found (a private repository needs a credential that can see it)","pr-review.errorRateLimited":"Gitee is rate limiting; try again later","pr-review.errorTooLarge":"The response was too large; the read was aborted","pr-review.errorTimeout":"The read timed out","pr-review.errorUpstream":"Reading from Gitee failed","pr-review.errorBadRequest":"The repository must be in the form owner/repo","pr-review.errorUnreadable":"The host could not read the answer","pr-review.errorUnknown":"Something went wrong reading the list","pr-review.commentsGeneral":"General comments","pr-review.detailUnavailable":"The detail component failed to load; select the pull again to retry"};var be="client.highlight.js",de=new Map,xe=null,A=null;function ke(e){xe=e}function Je(){if(A!==null)return A;let e=xe;if(e===null||typeof e.async!="function")return Promise.reject(new Error(`${k}: the loader require was not handed over`));let r=e.async(`./${be}`).then(n=>{let a=n;if(a===null||typeof a.languageOf!="function"||a.renderer!=="highlight")throw new Error(`${k}: chunk ${be} is not the highlighter`);return a.boot?.(e),a});return A=r,r.catch(()=>{A===r&&(A=null)}),r}function Re(){return{async highlight(e,r){let n;try{n=await Je()}catch{return de}let a=n.languageOf(e,r.firstLine);if(a===null)return de;try{let d=await Promise.all(r.blocks.map(async u=>({old:u.old===""?[]:await n.tokenize(u.old,a),new:u.new===""?[]:await n.tokenize(u.new,a)}))),y=new Map;for(let u of r.lines){let f=d[u.block];f!==void 0&&y.set(u.key,(u.side==="old"?f.old:f.new)[u.line]??[])}return y}catch{return de}}}}var Ce="client.detail.js",Pe=null,N=null;function Se(e){Pe=e}function Qe(){if(N!==null)return N;let e=Pe;if(e===null||typeof e.async!="function")return Promise.reject(new Error(`${k}: the loader require was not handed over`));let r=e.async(`./${Ce}`).then(n=>{let a=n;if(a===null||a.renderer!=="detail"||typeof a.DiffBody!="function"||typeof a.ThreadList!="function"||typeof a.indexComments!="function"||typeof a.ensureStyles!="function")throw new Error(`${k}: chunk ${Ce} is not the detail surface`);return a});return N=r,r.catch(()=>{N===r&&(N=null)}),r}function De(){return{load:Qe}}var Le="data-dsh-pr-review",er=`[data-testid="pr-review"] {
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
  flex-direction: column;
  gap: 2px;
  padding: 0 2px 8px;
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
`;function Ee(e=typeof document>"u"?void 0:document){if(e===void 0)return;let r=e.querySelector(`style[${Le}]`);if(r!==null)return r;let n=e.createElement("style");return n.setAttribute(Le,""),n.textContent=er,e.head.append(n),n}var l=require("react");async function T(e,r){let n=await e(r);if(!n.ok)throw new Error(`${r} answered ${String(n.status)}`);return await n.json()}function Te(e=fetch){return{async loadCredential(){return await T(e,`${P}/credential`)},async loadPulls(r,n,a="open"){let d=new URLSearchParams({owner:r,repo:n,state:a});return await T(e,`${P}/pulls?${d.toString()}`)},async loadPull(r,n,a){let d=new URLSearchParams({owner:r,repo:n,number:String(a)});return await T(e,`${P}/pull?${d.toString()}`)},async loadFiles(r,n,a){let d=new URLSearchParams({owner:r,repo:n,number:String(a)});return await T(e,`${P}/files?${d.toString()}`)},async loadDiff(r,n,a,d){let y=new URLSearchParams({owner:r,repo:n,number:String(a),path:d});return await T(e,`${P}/diff?${y.toString()}`)},async loadComments(r,n,a){let d=new URLSearchParams({owner:r,repo:n,number:String(a)});return await T(e,`${P}/comments?${d.toString()}`)}}}function Me(e){return[...e].sort((r,n)=>{let a=Date.parse(n.updatedAt)-Date.parse(r.updatedAt);return Number.isFinite(a)&&a!==0?a:n.number-r.number})}function le(e){return e.authorName!==""?e.authorName:e.authorLogin}function $(e){return`${e.head.ref} \u2192 ${e.base.ref}`}function He(e){return e==="open"||e==="closed"||e==="merged"?e:"unknown"}function M(e){let n=e.trim().split("/");if(n.length!==2)return;let a=ie(n[0]??""),d=ie(n[1]??"");if(!(a===void 0||d===void 0))return{owner:a,repo:d}}function se(e,r){return e.replace(/\{(\w+)\}/gu,(n,a)=>r[a]??n)}function Fe(e){return[...e].sort((r,n)=>{let a=n.additions+n.deletions-(r.additions+r.deletions);return a!==0?a:r.filename<n.filename?-1:r.filename>n.filename?1:0})}function Ue(e){return e==="added"?"A":e==="modified"?"M":e==="removed"?"D":e==="renamed"?"R":"?"}function ze(e){return{additions:e.additions>0?e.additions:null,deletions:e.deletions>0?e.deletions:null}}var rr="\u2212";function Ae(e){let r=[];return e.additions!==null&&r.push(`+${String(e.additions)}`),e.deletions!==null&&r.push(`${rr}${String(e.deletions)}`),r.join(" ")}function Ne(e){let r=e.lastIndexOf("/");return r===-1?{dir:"",name:e}:{dir:e.slice(0,r+1),name:e.slice(r+1)}}var t=require("react/jsx-runtime");function tr(){let e=new Map;return{forSession(r){let n=r??"",a=e.get(n);return a===void 0&&(a={},e.set(n,a)),a}}}function pe(e,r){switch(e){case"no-credential":return r.errorNoCredential;case"unauthorized":return r.errorUnauthorized;case"not-found":return r.errorNotFound;case"rate-limited":return r.errorRateLimited;case"too-large":return r.errorTooLarge;case"timeout":return r.errorTimeout;case"upstream":return r.errorUpstream;case"bad-request":return r.errorBadRequest;case"unreadable":return r.errorUnreadable;default:return r.errorUnknown}}function $e(e,r){return e==="bad-request"?r.diffBadRequest:pe(e,r)}function qe(e,r){let n=He(e);return n==="open"?r.stateOpen:n==="closed"?r.stateClosed:n==="merged"?r.stateMerged:r.stateUnknown}function nr(e,r){return e==="added"?r.fileStatusAdded:e==="modified"?r.fileStatusModified:e==="removed"?r.fileStatusRemoved:e==="renamed"?r.fileStatusRenamed:r.fileStatusUnknown}function ir({pull:e,strings:r,selected:n,tabStop:a,onSelect:d}){return(0,t.jsxs)("div",{role:"option","data-testid":"pr-row","data-rm":"row","data-number":e.number,"data-selected":n?"true":"false","data-draft":e.draft?"true":"false","aria-selected":n,tabIndex:a?0:-1,onClick:()=>d(e.number),children:[(0,t.jsxs)("span",{"data-rm":"number",children:["#",e.number]}),(0,t.jsx)("span",{"data-rm":"title",title:e.title,children:e.title}),(0,t.jsxs)("span",{"data-rm":"meta",children:[(0,t.jsx)("span",{"data-rm":"author",children:le(e)}),(0,t.jsx)("span",{"data-rm":"branches",title:$(e),children:$(e)}),(0,t.jsx)("span",{"data-rm":"state",children:qe(e.state,r)}),e.draft?(0,t.jsx)("span",{"data-rm":"draft",children:r.draft}):null]})]})}function ar({pull:e,strings:r}){return(0,t.jsxs)("div",{"data-rm":"pull-meta","data-testid":"pr-meta",children:[(0,t.jsxs)("div",{"data-rm":"meta-title",children:[(0,t.jsxs)("span",{"data-rm":"meta-number",children:["#",e.number]}),(0,t.jsx)("h3",{"data-rm":"meta-name",title:e.title,children:e.title}),(0,t.jsx)("span",{"data-rm":"meta-state",children:qe(e.state,r)}),e.draft?(0,t.jsx)("span",{"data-rm":"draft",children:r.draft}):null]}),(0,t.jsxs)("div",{"data-rm":"meta-sub",children:[(0,t.jsx)("span",{"data-rm":"meta-author",children:le(e)}),(0,t.jsx)("span",{"data-rm":"meta-branches",title:$(e),children:$(e)}),e.assignees.length>0?(0,t.jsxs)("span",{"data-rm":"meta-assignees",children:[(0,t.jsx)("span",{"data-rm":"assignees-label",children:r.assigneesLabel}),e.assignees.map(n=>(0,t.jsxs)("span",{"data-rm":"assignee","data-accept":n.accept?"true":"false",children:[n.login," \xB7 ",n.accept?r.accepted:r.pendingReview]},n.login))]}):null]})]})}function or({file:e,strings:r,selected:n,tabStop:a,onSelect:d}){let y=Ne(e.filename),u=Ae(ze(e));return(0,t.jsxs)("div",{role:"option","data-testid":"pr-file-row","data-rm":"file-row","data-path":e.filename,"data-status":e.status,"data-selected":n?"true":"false","aria-selected":n,tabIndex:a?0:-1,onClick:()=>d(e.filename),children:[(0,t.jsx)("span",{"data-rm":"file-mark","data-status":e.status,title:nr(e.status,r),children:Ue(e.status)}),(0,t.jsxs)("span",{"data-rm":"file-path",title:e.filename,children:[(0,t.jsx)("span",{"data-rm":"file-dir",children:y.dir}),(0,t.jsx)("span",{"data-rm":"file-name",children:y.name})]}),u===""?null:(0,t.jsx)("span",{"data-rm":"file-churn",children:u})]})}function Be({strings:e,runtime:r=Te(),highlighter:n=Re(),detail:a=De()}){let d=tr();return function({sessionId:u}){let f=(0,l.useMemo)(()=>d.forSession(u),[d,u]),[H,ue]=(0,l.useState)(f.repo??""),[X,fe]=(0,l.useState)(void 0),[S,D]=(0,l.useState)({kind:"idle"}),[b,Z]=(0,l.useState)(f.selected),[F,L]=(0,l.useState)({kind:"idle"}),[q,B]=(0,l.useState)(f.file),[R,C]=(0,l.useState)({kind:"idle"}),[I,E]=(0,l.useState)({kind:"idle"}),[U,me]=(0,l.useState)(void 0),[Ve,ce]=(0,l.useState)(!1),J=(0,l.useRef)(0),Q=(0,l.useRef)(0),G=(0,l.useRef)(0),V=(0,l.useRef)(0),_=(0,l.useRef)(0),ye=(0,l.useRef)(u),z=(0,l.useCallback)(i=>{let o=M(i);if(o===void 0){D({kind:"error",code:"bad-request"});return}f.repo=`${o.owner}/${o.repo}`;let s=++J.current;D({kind:"loading"}),r.loadPulls(o.owner,o.repo).then(p=>{if(s!==J.current)return;if(!p.ok){D({kind:"error",code:p.error});return}let m=Me(p.pulls);D({kind:"ready",pulls:m,truncated:p.truncated}),Z(c=>{let w=c!==void 0&&m.some(v=>v.number===c)?c:void 0;return f.selected=w,w})}).catch(()=>{s===J.current&&D({kind:"error",code:"unreadable"})})},[r,f]),O=(0,l.useCallback)((i,o,s,p)=>{let m=++V.current;C({kind:"loading"}),r.loadDiff(i,o,s,p).then(c=>{if(m===V.current){if(!c.ok){C({kind:"error",code:c.error});return}C({kind:"ready",diff:c.diff})}}).catch(()=>{m===V.current&&C({kind:"error",code:"unreadable"})})},[r]);(0,l.useEffect)(()=>{if(ye.current!==u){ye.current=u;let s=d.forSession(u);ue(s.repo??""),Z(s.selected),B(s.file),D({kind:"idle"}),L({kind:"idle"}),C({kind:"idle"}),E({kind:"idle"})}let i=++Q.current;r.loadCredential().then(s=>{i===Q.current&&fe(s)}).catch(()=>{i===Q.current&&fe(void 0)});let o=d.forSession(u).repo;o!==void 0&&z(o)},[u,r,d,z]);let h=S.kind==="ready"?S:void 0,g=h?.pulls.find(i=>i.number===b);(0,l.useEffect)(()=>{if(g===void 0){G.current+=1,V.current+=1,L({kind:"idle"}),C({kind:"idle"}),B(void 0);return}let i=M(f.repo??"");if(i===void 0)return;let o=g.number,s=++G.current;L({kind:"loading"}),C({kind:"idle"}),r.loadFiles(i.owner,i.repo,o).then(p=>{if(s!==G.current)return;if(!p.ok){L({kind:"error",code:p.error});return}let m=Fe(p.files);L({kind:"ready",files:m,truncated:p.truncated});let c=f.file,w=c!==void 0&&m.some(v=>v.filename===c)?c:m[0]?.filename;f.file=w,B(w),w!==void 0&&O(i.owner,i.repo,o,w)}).catch(()=>{s===G.current&&L({kind:"error",code:"unreadable"})})},[g,r,f,O]),(0,l.useEffect)(()=>{if(g===void 0)return;let i=!0;return ce(!1),a.load().then(o=>{i&&(o.ensureStyles(),me(o))},()=>{i&&(me(void 0),ce(!0))}),()=>{i=!1}},[g,a]),(0,l.useEffect)(()=>{if(g===void 0){_.current+=1,E({kind:"idle"});return}let i=M(f.repo??"");if(i===void 0)return;let o=++_.current;E({kind:"loading"}),r.loadComments(i.owner,i.repo,g.number).then(s=>{if(o===_.current){if(!s.ok){E({kind:"error",code:s.error});return}E({kind:"ready",comments:s.comments})}}).catch(()=>{o===_.current&&E({kind:"error",code:"unreadable"})})},[g,r,f]);let ee=I.kind==="ready"?I.comments:void 0,K=(0,l.useMemo)(()=>U!==void 0&&ee!==void 0?U.indexComments(ee):void 0,[U,ee]),re=U?.ThreadList,we=U?.DiffBody,ge=(0,l.useCallback)(i=>{f.selected=i,Z(i)},[f]),he=(0,l.useCallback)(i=>{f.file=i,B(i);let o=M(f.repo??"");o!==void 0&&b!==void 0&&O(o.owner,o.repo,b,i)},[f,b,O]),_e=i=>{if(h===void 0||h.pulls.length===0)return;let o=h.pulls,s=o.findIndex(c=>c.number===b),p=c=>{let w=Math.min(o.length-1,Math.max(0,c)),v=o[w];v!==void 0&&ge(v.number)},m=s===-1?0:s;if(i.key==="ArrowDown"){i.preventDefault(),p(s===-1?0:m+1);return}if(i.key==="ArrowUp"){i.preventDefault(),p(m-1);return}if(i.key==="PageDown"){i.preventDefault(),p(m+10);return}if(i.key==="PageUp"){i.preventDefault(),p(m-10);return}if(i.key==="Home"){i.preventDefault(),p(0);return}i.key==="End"&&(i.preventDefault(),p(o.length-1))},x=F.kind==="ready"?F:void 0,Oe=i=>{if(x===void 0||x.files.length===0)return;let o=x.files,s=o.findIndex(c=>c.filename===q),p=c=>{let w=Math.min(o.length-1,Math.max(0,c)),v=o[w];v!==void 0&&he(v.filename)},m=s===-1?0:s;if(i.key==="ArrowDown"){i.preventDefault(),p(s===-1?0:m+1);return}if(i.key==="ArrowUp"){i.preventDefault(),p(m-1);return}if(i.key==="PageDown"){i.preventDefault(),p(m+10);return}if(i.key==="PageUp"){i.preventDefault(),p(m-10);return}if(i.key==="Home"){i.preventDefault(),p(0);return}i.key==="End"&&(i.preventDefault(),p(o.length-1))};return(0,t.jsxs)("div",{"data-testid":"pr-review","data-conversation-composer-overlay":"",children:[(0,t.jsxs)("div",{"data-rm":"header",children:[(0,t.jsx)("h2",{"data-rm":"title",children:e.title}),(0,t.jsx)("span",{"data-rm":"credential","data-testid":"credential-status","data-configured":X?.configured===!0?"true":"false",children:X===void 0?"":X.configured?e.credentialConfigured:e.credentialMissing}),(0,t.jsxs)("label",{"data-rm":"repo-field",children:[(0,t.jsx)("span",{"data-rm":"repo-label",children:e.repoLabel}),(0,t.jsx)("input",{"data-testid":"repo-input",type:"text",value:H,placeholder:e.repoPlaceholder,spellCheck:!1,onChange:i=>ue(i.target.value),onKeyDown:i=>{i.key==="Enter"&&z(H)}})]}),(0,t.jsx)("button",{type:"button","data-testid":"load",onClick:()=>z(H),children:e.load}),(0,t.jsx)("button",{type:"button","data-testid":"refresh",onClick:()=>z(H),disabled:M(H)===void 0,children:e.refresh})]}),S.kind==="idle"?(0,t.jsxs)("div",{"data-rm":"empty",children:[(0,t.jsx)("p",{"data-rm":"empty-title",children:e.idleTitle}),(0,t.jsx)("p",{"data-rm":"empty-hint",children:e.idleHint})]}):null,S.kind==="loading"?(0,t.jsx)("p",{"data-rm":"loading",children:e.loading}):null,S.kind==="error"?(0,t.jsx)("p",{"data-rm":"error",children:pe(S.code,e)}):null,h!==void 0?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)("div",{"data-rm":"summary",children:[(0,t.jsx)("span",{"data-rm":"count",children:se(e.pullsCount,{count:String(h.pulls.length)})}),h.truncated?(0,t.jsx)("span",{"data-rm":"truncated",children:e.truncated}):null]}),(0,t.jsxs)("div",{"data-rm":"split",children:[(0,t.jsx)("div",{"data-rm":"list-pane",children:(0,t.jsx)("div",{"data-rm":"list","data-testid":"pr-list",role:"listbox","aria-label":e.repoLabel,"data-page-keys":"own",tabIndex:-1,onKeyDown:_e,children:h.pulls.length===0?(0,t.jsxs)("p",{"data-rm":"list-empty",children:[e.listEmpty,(0,t.jsx)("br",{}),e.listEmptyHint]}):h.pulls.map((i,o)=>(0,t.jsx)(ir,{pull:i,strings:e,selected:i.number===b,tabStop:i.number===b||b===void 0&&o===0,onSelect:ge},i.number))})}),(0,t.jsx)("div",{"data-rm":"detail-pane","data-testid":"pr-detail",children:g===void 0?(0,t.jsx)("p",{"data-rm":"detail-empty",children:e.detailEmpty}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(ar,{pull:g,strings:e}),I.kind==="error"?(0,t.jsx)("p",{"data-rm":"comments-error","data-testid":"comments-error",children:pe(I.code,e)}):null,K!==void 0&&K.general.length>0&&re!==void 0?(0,t.jsxs)("div",{"data-rm":"general-comments","data-testid":"general-comments",children:[(0,t.jsx)("h3",{"data-rm":"general-title",children:e.commentsGeneral}),(0,t.jsx)(re,{threads:K.general})]}):null,(0,t.jsxs)("div",{"data-rm":"review-split",children:[(0,t.jsxs)("div",{"data-rm":"files-pane",children:[F.kind==="loading"?(0,t.jsx)("p",{"data-rm":"loading",children:e.loading}):null,F.kind==="error"?(0,t.jsx)("p",{"data-rm":"error",children:$e(F.code,e)}):null,x!==void 0?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)("div",{"data-rm":"files-summary",children:[(0,t.jsx)("span",{"data-rm":"files-count",children:se(e.filesCount,{count:String(x.files.length)})}),x.truncated?(0,t.jsx)("span",{"data-rm":"files-truncated","data-testid":"files-truncated",children:e.filesTruncated}):null]}),x.files.length===0?(0,t.jsx)("p",{"data-rm":"files-empty",children:e.filesEmpty}):(0,t.jsx)("div",{"data-rm":"files","data-testid":"pr-files",role:"listbox","aria-label":e.filesCount,"data-page-keys":"own",tabIndex:-1,onKeyDown:Oe,children:x.files.map((i,o)=>(0,t.jsx)(or,{file:i,strings:e,selected:i.filename===q,tabStop:i.filename===q||q===void 0&&o===0,onSelect:he},i.filename))})]}):null]}),(0,t.jsxs)("div",{"data-rm":"diff-pane","data-testid":"pr-diff",children:[R.kind==="idle"?(0,t.jsx)("p",{"data-rm":"diff-empty",children:e.diffEmpty}):null,R.kind==="loading"?(0,t.jsx)("p",{"data-rm":"loading",children:e.loading}):null,R.kind==="error"?(0,t.jsx)("p",{"data-rm":"error",children:$e(R.code,e)}):null,R.kind==="ready"?Ve?(0,t.jsx)("p",{"data-rm":"error","data-testid":"detail-unavailable",children:e.detailUnavailable}):we===void 0?(0,t.jsx)("p",{"data-rm":"loading",children:e.loading}):(0,t.jsx)(we,{diff:R.diff,strings:e,highlighter:n,threadsByLine:K?.byLine,ThreadList:re},R.diff.path):null]})]})]})})]})]}):null]})}}var Ie=["slots","locale","workbench"],W,Y;function lr(e){let r=e.locale.getSnapshot?.();return typeof r?.active=="string"?r.active:"zh"}function Ge(e){Ee();let r=e.locale.bind(j);W?.();let n=e.locale.register(j,{zh:ae,en:oe});W=n;let a=Be({strings:{title:r("pr-review.title"),repoLabel:r("pr-review.repoLabel"),repoPlaceholder:r("pr-review.repoPlaceholder"),load:r("pr-review.load"),refresh:r("pr-review.refresh"),credentialConfigured:r("pr-review.credentialConfigured"),credentialMissing:r("pr-review.credentialMissing"),loading:r("pr-review.loading"),idleTitle:r("pr-review.idleTitle"),idleHint:r("pr-review.idleHint"),listEmpty:r("pr-review.listEmpty"),listEmptyHint:r("pr-review.listEmptyHint"),pullsCount:r("pr-review.pullsCount"),truncated:r("pr-review.truncated"),detailEmpty:r("pr-review.detailEmpty"),filesCount:r("pr-review.filesCount"),filesTruncated:r("pr-review.filesTruncated"),filesEmpty:r("pr-review.filesEmpty"),diffEmpty:r("pr-review.diffEmpty"),diffTruncated:r("pr-review.diffTruncated"),diffBinary:r("pr-review.diffBinary"),diffUnknownSize:r("pr-review.diffUnknownSize"),diffNoChange:r("pr-review.diffNoChange"),diffBadRequest:r("pr-review.diffBadRequest"),assigneesLabel:r("pr-review.assigneesLabel"),accepted:r("pr-review.accepted"),pendingReview:r("pr-review.pendingReview"),fileStatusAdded:r("pr-review.fileStatusAdded"),fileStatusModified:r("pr-review.fileStatusModified"),fileStatusRemoved:r("pr-review.fileStatusRemoved"),fileStatusRenamed:r("pr-review.fileStatusRenamed"),fileStatusUnknown:r("pr-review.fileStatusUnknown"),stateOpen:r("pr-review.stateOpen"),stateClosed:r("pr-review.stateClosed"),stateMerged:r("pr-review.stateMerged"),stateUnknown:r("pr-review.stateUnknown"),draft:r("pr-review.draft"),errorNoCredential:r("pr-review.errorNoCredential"),errorUnauthorized:r("pr-review.errorUnauthorized"),errorNotFound:r("pr-review.errorNotFound"),errorRateLimited:r("pr-review.errorRateLimited"),errorTooLarge:r("pr-review.errorTooLarge"),errorTimeout:r("pr-review.errorTimeout"),errorUpstream:r("pr-review.errorUpstream"),errorBadRequest:r("pr-review.errorBadRequest"),errorUnreadable:r("pr-review.errorUnreadable"),errorUnknown:r("pr-review.errorUnknown"),commentsGeneral:r("pr-review.commentsGeneral"),detailUnavailable:r("pr-review.detailUnavailable")}}),d;return e.slots.inject(ne,()=>{Y?.();let y=e.slots.register({name:ne,id:ve,order:116,label:()=>lr(e).startsWith("zh")?ae["pr-review.tabTitle"]:oe["pr-review.tabTitle"],locale:j},a);return Y=y,d=y,()=>{y(),Y===y&&(Y=void 0)}}),()=>{d?.(),W===n&&(n(),W=void 0)}}function sr(e){ke(e),Se(e)}var pr={name:k,inject:Ie,apply:Ge};

module.exports.boot?.(require);
    return module.exports.default ?? module.exports;
  }
});
