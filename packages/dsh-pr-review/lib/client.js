window.__ModuleLoader__.load({
  id: "dsh-pr-review",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var J=Object.defineProperty;var Ue=Object.getOwnPropertyDescriptor;var Ne=Object.getOwnPropertyNames;var Ae=Object.prototype.hasOwnProperty;var $e=(e,r)=>{for(var i in r)J(e,i,{get:r[i],enumerable:!0})},qe=(e,r,i,n)=>{if(r&&typeof r=="object"||typeof r=="function")for(let o of Ne(r))!Ae.call(e,o)&&o!==i&&J(e,o,{get:()=>r[o],enumerable:!(n=Ue(r,o))||n.enumerable});return e};var Be=e=>qe(J({},"__esModule",{value:!0}),e);var ar={};$e(ar,{apply:()=>ze,boot:()=>ir,default:()=>nr,inject:()=>He});module.exports=Be(ar);var U="dsh-pr-review",Q="conversation.view",de="pr-review";var G="pr-review",H="/pr-review/api";function ee(e){if(!(e==="."||e===".."))return/^[A-Za-z0-9_.-]+$/u.test(e)?e:void 0}var re={"pr-review.tabTitle":"PR \u8BC4\u5BA1","pr-review.title":"PR \u8BC4\u5BA1","pr-review.repoLabel":"\u4ED3\u5E93","pr-review.repoPlaceholder":"owner/repo","pr-review.load":"\u52A0\u8F7D","pr-review.refresh":"\u91CD\u65B0\u8BFB\u53D6","pr-review.credentialConfigured":"\u51ED\u636E\u5DF2\u914D\u7F6E","pr-review.credentialMissing":"\u672A\u914D\u7F6E\u51ED\u636E","pr-review.loading":"\u52A0\u8F7D\u4E2D","pr-review.idleTitle":"\u8F93\u5165 Gitee \u4ED3\u5E93\u5F00\u59CB\u8BC4\u5BA1","pr-review.idleHint":"\u5F62\u5982 owner/repo\u3002\u53EA\u8BFB\u5F00\u653E PR\uFF0C\u4E0D\u505A\u4EFB\u4F55\u5199\u64CD\u4F5C\u3002","pr-review.listEmpty":"\u6CA1\u6709\u5F00\u653E\u7684 PR","pr-review.listEmptyHint":"\u8FD9\u4E2A\u4ED3\u5E93\u5F53\u524D\u6CA1\u6709\u5F00\u653E\u7684\u62C9\u53D6\u8BF7\u6C42\u3002","pr-review.pullsCount":"{count} \u4E2A\u5F00\u653E PR","pr-review.truncated":"\u5217\u8868\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 100 \u6761","pr-review.detailEmpty":"\u9009\u62E9\u5DE6\u4FA7\u4E00\u4E2A PR \u5F00\u59CB\u8BC4\u5BA1","pr-review.filesCount":"{count} \u4E2A\u6539\u52A8\u6587\u4EF6","pr-review.filesTruncated":"\u5BF9\u6BD4\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u90E8\u5206\u6587\u4EF6","pr-review.filesEmpty":"\u8FD9\u4E2A PR \u6CA1\u6709\u6587\u4EF6\u6539\u52A8","pr-review.diffEmpty":"\u9009\u62E9\u5DE6\u4FA7\u4E00\u4E2A\u6587\u4EF6\u67E5\u770B\u6539\u52A8","pr-review.diffTruncated":"\u8865\u4E01\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u53D8\u66F4\u5757","pr-review.diffBinary":"\u4E8C\u8FDB\u5236\u6587\u4EF6 {size}","pr-review.diffUnknownSize":"\u672A\u77E5\u5927\u5C0F","pr-review.diffNoChange":"\u8BE5\u6587\u4EF6\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5DEE\u5F02","pr-review.diffBadRequest":"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u6587\u4EF6","pr-review.assigneesLabel":"\u8BC4\u5BA1\u4EBA","pr-review.accepted":"\u5DF2\u63A5\u53D7","pr-review.pendingReview":"\u5F85\u8BC4\u5BA1","pr-review.fileStatusAdded":"\u65B0\u589E","pr-review.fileStatusModified":"\u4FEE\u6539","pr-review.fileStatusRemoved":"\u5220\u9664","pr-review.fileStatusRenamed":"\u91CD\u547D\u540D","pr-review.fileStatusUnknown":"\u672A\u77E5","pr-review.stateOpen":"\u5F00\u653E","pr-review.stateClosed":"\u5DF2\u5173\u95ED","pr-review.stateMerged":"\u5DF2\u5408\u5E76","pr-review.stateUnknown":"\u672A\u77E5","pr-review.draft":"\u8349\u7A3F","pr-review.errorNoCredential":"\u672A\u914D\u7F6E Gitee \u51ED\u636E\uFF0C\u8BF7\u5148\u5728\u5BBF\u4E3B\u51ED\u636E\u4E2D\u914D\u7F6E\u540E\u518D\u52A0\u8F7D\u3002","pr-review.errorUnauthorized":"\u51ED\u636E\u65E0\u6548\u6216\u6743\u9650\u4E0D\u8DB3","pr-review.errorNotFound":"\u4ED3\u5E93\u6216 PR \u4E0D\u5B58\u5728\uFF08\u79C1\u6709\u4ED3\u5E93\u9700\u8981\u53EF\u8BBF\u95EE\u7684\u51ED\u636E\uFF09","pr-review.errorRateLimited":"Gitee \u63A5\u53E3\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5","pr-review.errorTooLarge":"\u54CD\u5E94\u8FC7\u5927\uFF0C\u5DF2\u4E2D\u6B62\u8BFB\u53D6","pr-review.errorTimeout":"\u8BFB\u53D6\u8D85\u65F6","pr-review.errorUpstream":"Gitee \u8BFB\u53D6\u5931\u8D25","pr-review.errorBadRequest":"\u4ED3\u5E93\u683C\u5F0F\u4E0D\u6B63\u786E\uFF0C\u5E94\u4E3A owner/repo","pr-review.errorUnreadable":"\u5BBF\u4E3B\u8BFB\u53D6\u5931\u8D25","pr-review.errorUnknown":"\u8BFB\u53D6\u5217\u8868\u65F6\u51FA\u9519"},te={"pr-review.tabTitle":"PR Review","pr-review.title":"PR Review","pr-review.repoLabel":"Repository","pr-review.repoPlaceholder":"owner/repo","pr-review.load":"Load","pr-review.refresh":"Reload","pr-review.credentialConfigured":"Credential configured","pr-review.credentialMissing":"No credential configured","pr-review.loading":"Loading","pr-review.idleTitle":"Enter a Gitee repository to start reviewing","pr-review.idleHint":"In the form owner/repo. Reads open pulls only; nothing is ever written.","pr-review.listEmpty":"No open pulls","pr-review.listEmptyHint":"This repository has no open pull requests right now.","pr-review.pullsCount":"{count} open pulls","pr-review.truncated":"List truncated; showing the first 100","pr-review.detailEmpty":"Select a pull on the left to start reviewing","pr-review.filesCount":"{count} changed files","pr-review.filesTruncated":"Comparison truncated; showing part of the files","pr-review.filesEmpty":"This pull changes no files","pr-review.diffEmpty":"Select a file on the left to read its changes","pr-review.diffTruncated":"Patch truncated; showing hunks only","pr-review.diffBinary":"Binary file {size}","pr-review.diffUnknownSize":"unknown size","pr-review.diffNoChange":"No visible changes in this file","pr-review.diffBadRequest":"This file cannot be read","pr-review.assigneesLabel":"Reviewers","pr-review.accepted":"accepted","pr-review.pendingReview":"pending","pr-review.fileStatusAdded":"Added","pr-review.fileStatusModified":"Modified","pr-review.fileStatusRemoved":"Deleted","pr-review.fileStatusRenamed":"Renamed","pr-review.fileStatusUnknown":"Unknown","pr-review.stateOpen":"Open","pr-review.stateClosed":"Closed","pr-review.stateMerged":"Merged","pr-review.stateUnknown":"Unknown","pr-review.draft":"Draft","pr-review.errorNoCredential":"No Gitee credential configured. Configure one in the host credentials, then load.","pr-review.errorUnauthorized":"The credential is invalid or lacks permission","pr-review.errorNotFound":"Repository or pull not found (a private repository needs a credential that can see it)","pr-review.errorRateLimited":"Gitee is rate limiting; try again later","pr-review.errorTooLarge":"The response was too large; the read was aborted","pr-review.errorTimeout":"The read timed out","pr-review.errorUpstream":"Reading from Gitee failed","pr-review.errorBadRequest":"The repository must be in the form owner/repo","pr-review.errorUnreadable":"The host could not read the answer","pr-review.errorUnknown":"Something went wrong reading the list"};var le="client.highlight.js",D=new Map,se=null,N=null;function pe(e){se=e}function Ve(){if(N!==null)return N;let e=se;if(e===null||typeof e.async!="function")return Promise.reject(new Error(`${U}: the loader require was not handed over`));let r=e.async(`./${le}`).then(i=>{let n=i;if(n===null||typeof n.languageOf!="function"||n.renderer!=="highlight")throw new Error(`${U}: chunk ${le} is not the highlighter`);return n.boot?.(e),n});return N=r,r.catch(()=>{N===r&&(N=null)}),r}function fe(){return{async highlight(e,r){let i;try{i=await Ve()}catch{return D}let n=i.languageOf(e,r.firstLine);if(n===null)return D;try{let o=await Promise.all(r.blocks.map(async l=>({old:l.old===""?[]:await i.tokenize(l.old,n),new:l.new===""?[]:await i.tokenize(l.new,n)}))),d=new Map;for(let l of r.lines){let c=o[l.block];c!==void 0&&d.set(l.key,(l.side==="old"?c.old:c.new)[l.line]??[])}return d}catch{return D}}}}var ue=Object.freeze([{id:"keyword"},{id:"string"},{id:"number"},{id:"comment",italic:!0},{id:"function"},{id:"type"},{id:"property"},{id:"heading",weight:"600"},{id:"link",underline:!0},{id:"invalid"}]);function Oe(e){switch(e){case"keyword":return"var(--dsw-alias-state-business-primary, currentColor)";case"string":return"var(--dsw-alias-state-success-primary, currentColor)";case"number":return"var(--dsw-alias-state-warn-primary, currentColor)";case"comment":return"var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, currentColor))";case"function":return"color-mix(in oklab, var(--dsw-alias-brand-primary, currentColor) 65%, var(--dsw-alias-state-success-primary, currentColor))";case"type":return"var(--dsw-alias-state-error-primary, currentColor)";case"property":return"var(--dsw-alias-label-secondary, currentColor)";case"heading":return"var(--dsw-alias-label-primary, currentColor)";case"link":return"var(--dsw-alias-brand-primary, currentColor)";case"invalid":return"var(--dsw-alias-state-error-primary, currentColor)";default:throw new Error(`dsh-text-highlight: unknown syntax role ${e}`)}}function Ie(e){return`hl-syn-${e}`}function ce(e,r){let i=ue.map(o=>`  --${r}-syn-${o.id}: ${Oe(o.id)};`),n=ue.map(o=>{let d=[`color: var(--${r}-syn-${o.id})`];return o.italic===!0&&d.push("font-style: italic"),o.weight!==void 0&&d.push(`font-weight: ${o.weight}`),o.underline===!0&&d.push("text-decoration: underline"),`${e} .${Ie(o.id)} { ${d.join("; ")}; }`});return[`${e} {`,...i,"}","",...n,""].join(`
`)}var me="data-dsh-pr-review",_e=`${ce('[data-testid="pr-review"]',"prr")}
[data-testid="pr-review"] {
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

/* Diff rows: two number gutters, a sign, then the text. A whole-file view
   keeps both gutters: the old number is what a reviewer cross-references
   against the base branch. */
[data-testid="pr-review"] [data-rm="diff"] {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  /* No horizontal scroll: a long line wraps rather than turning the pane
     into a two-axis scroller. */
  overflow-x: hidden;
  outline: none;
}

[data-testid="pr-review"] [data-rm="diff-hunk"] {
  padding: 2px 10px;
  color: var(--dsw-alias-label-tertiary, #a39c91);
  background: var(--dsw-alias-bg-layer-3, rgba(0, 0, 0, 0.05));
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

[data-testid="pr-review"] [data-rm="diff-line"] {
  display: grid;
  grid-template-columns: 3.2em 3.2em 1.2em minmax(0, 1fr);
  align-items: baseline;
  /* Compact: a diff is read by scanning, and 20px is the tightest line that
     still separates two rows of a mono face at this size. */
  line-height: 20px;
  min-height: 20px;
}

/* One gutter for an added file: every line is new, so the second column,
   the sign and the tint would repeat the header's +N three ways. */
[data-testid="pr-review"] [data-rm="diff"][data-mode="file"] [data-rm="diff-line"] {
  grid-template-columns: 3.2em minmax(0, 1fr);
}

[data-testid="pr-review"] [data-rm="diff"][data-mode="file"] [data-rm="diff-line"][data-kind="add"] {
  background: none;
}

[data-testid="pr-review"] [data-rm="diff-old"],
[data-testid="pr-review"] [data-rm="diff-new"] {
  text-align: right;
  padding-right: 6px;
  color: var(--dsw-alias-label-tertiary, #a39c91);
  font-variant-numeric: tabular-nums;
  user-select: none;
}

[data-testid="pr-review"] [data-rm="diff-sign"] {
  text-align: center;
  color: var(--dsw-alias-label-secondary, #6b655c);
  user-select: none;
}

[data-testid="pr-review"] [data-rm="diff-text"] {
  padding-right: 10px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  color: var(--dsw-alias-label-primary, #14110d);
}

/* The two state colours are mixed with the surface rather than used at full
   strength: a solid green block behind every added line is unreadable in a
   dark theme, and the mix keeps the text's contrast against the panel. */
[data-testid="pr-review"] [data-rm="diff-line"][data-kind="add"] {
  background: color-mix(in srgb, var(--rm-add) 14%, transparent);
}

[data-testid="pr-review"] [data-rm="diff-line"][data-kind="add"] [data-rm="diff-sign"] {
  color: var(--rm-add);
}

[data-testid="pr-review"] [data-rm="diff-line"][data-kind="del"] {
  background: color-mix(in srgb, var(--rm-del) 14%, transparent);
}

[data-testid="pr-review"] [data-rm="diff-line"][data-kind="del"] [data-rm="diff-sign"] {
  color: var(--rm-del);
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
`;function we(e=typeof document>"u"?void 0:document){if(e===void 0)return;let r=e.querySelector(`style[${me}]`);if(r!==null)return r;let i=e.createElement("style");return i.setAttribute(me,""),i.textContent=_e,e.head.append(i),i}var u=require("react");async function A(e,r){let i=await e(r);if(!i.ok)throw new Error(`${r} answered ${String(i.status)}`);return await i.json()}function ge(e=fetch){return{async loadCredential(){return await A(e,`${H}/credential`)},async loadPulls(r,i,n="open"){let o=new URLSearchParams({owner:r,repo:i,state:n});return await A(e,`${H}/pulls?${o.toString()}`)},async loadPull(r,i,n){let o=new URLSearchParams({owner:r,repo:i,number:String(n)});return await A(e,`${H}/pull?${o.toString()}`)},async loadFiles(r,i,n){let o=new URLSearchParams({owner:r,repo:i,number:String(n)});return await A(e,`${H}/files?${o.toString()}`)},async loadDiff(r,i,n,o){let d=new URLSearchParams({owner:r,repo:i,number:String(n),path:o});return await A(e,`${H}/diff?${d.toString()}`)}}}function ye(e){return[...e].sort((r,i)=>{let n=Date.parse(i.updatedAt)-Date.parse(r.updatedAt);return Number.isFinite(n)&&n!==0?n:i.number-r.number})}function ie(e){return e.authorName!==""?e.authorName:e.authorLogin}function q(e){return`${e.head.ref} \u2192 ${e.base.ref}`}function he(e){return e==="open"||e==="closed"||e==="merged"?e:"unknown"}function B(e){let i=e.trim().split("/");if(i.length!==2)return;let n=ee(i[0]??""),o=ee(i[1]??"");if(!(n===void 0||o===void 0))return{owner:n,repo:o}}function j(e,r){return e.replace(/\{(\w+)\}/gu,(i,n)=>r[n]??i)}function ve(e){return[...e].sort((r,i)=>{let n=i.additions+i.deletions-(r.additions+r.deletions);return n!==0?n:r.filename<i.filename?-1:r.filename>i.filename?1:0})}function be(e){return e==="added"?"A":e==="modified"?"M":e==="removed"?"D":e==="renamed"?"R":"?"}function xe(e){return{additions:e.additions>0?e.additions:null,deletions:e.deletions>0?e.deletions:null}}var ke="\u2212";function Re(e){let r=[];return e.additions!==null&&r.push(`+${String(e.additions)}`),e.deletions!==null&&r.push(`${ke}${String(e.deletions)}`),r.join(" ")}function Se(e){let r=e.lastIndexOf("/");return r===-1?{dir:"",name:e}:{dir:e.slice(0,r+1),name:e.slice(r+1)}}function Pe(e){return e<1024?`${String(e)} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function Ke(e){let r=`@@ -${String(e.oldStart)},${String(e.oldLines)} +${String(e.newStart)},${String(e.newLines)} @@`;return e.heading===void 0||e.heading===""?r:`${r} ${e.heading}`}function Ge(e){return e==="add"?"+":e==="del"?ke:" "}function $(e,r,i,n){return{kind:"line",key:`${String(r??"x")}:${String(i??"x")}`,lineKind:e,oldLine:r,newLine:i,sign:Ge(e),text:n}}function je(e,r){let i=[],n=[{old:"",new:r.join(`
`)}],o=[],d=0,l=0,c=p=>{let y=$("context",p+d,p,r[p-1]??"");i.push(y),o.push({key:y.key,block:0,side:"new",line:p-1}),l=p};for(let p of e.hunks){let y=p.lines.find(w=>w.newLine!==null)?.newLine??p.newStart+1;for(let w=l+1;w<y;w+=1)c(w);let m=p.lines.some(w=>w.kind==="del")?n.push({old:p.lines.filter(w=>w.kind!=="add").map(w=>w.text).join(`
`),new:""})-1:0,v=0;for(let w of p.lines){let C=$(w.kind,w.oldLine,w.newLine,w.text);i.push(C),w.kind==="del"?(o.push({key:C.key,block:m,side:"old",line:v}),v+=1,d+=1):(o.push({key:C.key,block:0,side:"new",line:(w.newLine??1)-1}),w.kind==="context"?v+=1:d-=1,l=w.newLine??l)}}for(let p=l+1;p<=r.length;p+=1)c(p);return{mode:"full",rows:i,highlight:{blocks:n,lines:o,firstLine:r[0]}}}function Ce(e){if(e.kind==="binary")return{mode:"diff",rows:[],highlight:null};if(e.kind==="deleted"){let c=e.lines.map((p,y)=>$("del",y+1,null,p));return{mode:"diff",rows:c,highlight:{blocks:[{old:e.lines.join(`
`),new:""}],lines:c.map((p,y)=>({key:p.key,block:0,side:"old",line:y})),firstLine:e.lines[0]}}}if(e.kind==="added"){let c=e.lines.map((p,y)=>$("add",null,y+1,p));return{mode:"file",rows:c,highlight:{blocks:[{old:"",new:e.lines.join(`
`)}],lines:c.map((p,y)=>({key:p.key,block:0,side:"new",line:y})),firstLine:e.lines[0]}}}let r=[],i=[],n=[],o;e.hunks.forEach((c,p)=>{r.push({kind:"hunk",header:Ke(c)});let y=[],s=[];for(let m of c.lines){let v=$(m.kind,m.oldLine,m.newLine,m.text);r.push(v),m.kind==="del"?(n.push({key:v.key,block:p,side:"old",line:y.length}),y.push(m.text)):m.kind==="add"?(n.push({key:v.key,block:p,side:"new",line:s.length}),s.push(m.text)):(n.push({key:v.key,block:p,side:"new",line:s.length}),y.push(m.text),s.push(m.text)),o===void 0&&(m.oldLine===1||m.newLine===1)&&(o=m.text)}i.push({old:y.join(`
`),new:s.join(`
`)})});let d=e.full;return d!==void 0&&!e.truncated&&e.hunks.every(c=>c.newLines===0||c.newStart+c.newLines-1<=d.length)&&d!==void 0?je(e,d):{mode:"diff",rows:r,highlight:{blocks:i,lines:n,firstLine:o}}}var t=require("react/jsx-runtime");function We(){let e=new Map;return{forSession(r){let i=r??"",n=e.get(i);return n===void 0&&(n={},e.set(i,n)),n}}}function Le(e,r){switch(e){case"no-credential":return r.errorNoCredential;case"unauthorized":return r.errorUnauthorized;case"not-found":return r.errorNotFound;case"rate-limited":return r.errorRateLimited;case"too-large":return r.errorTooLarge;case"timeout":return r.errorTimeout;case"upstream":return r.errorUpstream;case"bad-request":return r.errorBadRequest;case"unreadable":return r.errorUnreadable;default:return r.errorUnknown}}function Ee(e,r){return e==="bad-request"?r.diffBadRequest:Le(e,r)}function De(e,r){let i=he(e);return i==="open"?r.stateOpen:i==="closed"?r.stateClosed:i==="merged"?r.stateMerged:r.stateUnknown}function Xe(e,r){return e==="added"?r.fileStatusAdded:e==="modified"?r.fileStatusModified:e==="removed"?r.fileStatusRemoved:e==="renamed"?r.fileStatusRenamed:r.fileStatusUnknown}function Ye({pull:e,strings:r,selected:i,tabStop:n,onSelect:o}){return(0,t.jsxs)("div",{role:"option","data-testid":"pr-row","data-rm":"row","data-number":e.number,"data-selected":i?"true":"false","data-draft":e.draft?"true":"false","aria-selected":i,tabIndex:n?0:-1,onClick:()=>o(e.number),children:[(0,t.jsxs)("span",{"data-rm":"number",children:["#",e.number]}),(0,t.jsx)("span",{"data-rm":"title",title:e.title,children:e.title}),(0,t.jsxs)("span",{"data-rm":"meta",children:[(0,t.jsx)("span",{"data-rm":"author",children:ie(e)}),(0,t.jsx)("span",{"data-rm":"branches",title:q(e),children:q(e)}),(0,t.jsx)("span",{"data-rm":"state",children:De(e.state,r)}),e.draft?(0,t.jsx)("span",{"data-rm":"draft",children:r.draft}):null]})]})}function Ze({pull:e,strings:r}){return(0,t.jsxs)("div",{"data-rm":"pull-meta","data-testid":"pr-meta",children:[(0,t.jsxs)("div",{"data-rm":"meta-title",children:[(0,t.jsxs)("span",{"data-rm":"meta-number",children:["#",e.number]}),(0,t.jsx)("h3",{"data-rm":"meta-name",title:e.title,children:e.title}),(0,t.jsx)("span",{"data-rm":"meta-state",children:De(e.state,r)}),e.draft?(0,t.jsx)("span",{"data-rm":"draft",children:r.draft}):null]}),(0,t.jsxs)("div",{"data-rm":"meta-sub",children:[(0,t.jsx)("span",{"data-rm":"meta-author",children:ie(e)}),(0,t.jsx)("span",{"data-rm":"meta-branches",title:q(e),children:q(e)}),e.assignees.length>0?(0,t.jsxs)("span",{"data-rm":"meta-assignees",children:[(0,t.jsx)("span",{"data-rm":"assignees-label",children:r.assigneesLabel}),e.assignees.map(i=>(0,t.jsxs)("span",{"data-rm":"assignee","data-accept":i.accept?"true":"false",children:[i.login," \xB7 ",i.accept?r.accepted:r.pendingReview]},i.login))]}):null]})]})}function Je({file:e,strings:r,selected:i,tabStop:n,onSelect:o}){let d=Se(e.filename),l=Re(xe(e));return(0,t.jsxs)("div",{role:"option","data-testid":"pr-file-row","data-rm":"file-row","data-path":e.filename,"data-status":e.status,"data-selected":i?"true":"false","aria-selected":i,tabIndex:n?0:-1,onClick:()=>o(e.filename),children:[(0,t.jsx)("span",{"data-rm":"file-mark","data-status":e.status,title:Xe(e.status,r),children:be(e.status)}),(0,t.jsxs)("span",{"data-rm":"file-path",title:e.filename,children:[(0,t.jsx)("span",{"data-rm":"file-dir",children:d.dir}),(0,t.jsx)("span",{"data-rm":"file-name",children:d.name})]}),l===""?null:(0,t.jsx)("span",{"data-rm":"file-churn",children:l})]})}function Qe({text:e,spans:r}){if(r===void 0||r.length===0)return(0,t.jsx)(t.Fragment,{children:e});let i=[],n=0;return r.forEach((o,d)=>{o.from>n&&i.push(e.slice(n,o.from)),i.push((0,t.jsx)("span",{className:o.className,children:e.slice(o.from,o.to)},d)),n=o.to}),n<e.length&&i.push(e.slice(n)),(0,t.jsx)(t.Fragment,{children:i})}function er({diff:e,strings:r,highlighter:i}){let n=(0,u.useMemo)(()=>Ce(e),[e]),[o,d]=(0,u.useState)(D),l=(0,u.useRef)(null);if((0,u.useLayoutEffect)(()=>{let s=l.current;if(s===null)return;let m=n.mode==="full"?s.querySelector('[data-testid="diff-line"][data-kind="add"],[data-testid="diff-line"][data-kind="del"]'):null;if(m===null){s.scrollTop=0;return}let v=m.getBoundingClientRect().top-s.getBoundingClientRect().top;s.scrollTop=Math.max(0,s.scrollTop+v-60)},[n]),(0,u.useEffect)(()=>{let s=n.highlight;if(s===null)return;let m=!0;return d(D),i.highlight(e.path,s).then(v=>{m&&d(v)},()=>{m&&d(D)}),()=>{m=!1}},[n,e.path,i]),e.kind==="binary"){let s=e.bytes===null?r.diffUnknownSize:Pe(e.bytes);return(0,t.jsx)("p",{"data-rm":"diff-binary",children:j(r.diffBinary,{size:s})})}let c=n.rows;if(c.length===0)return(0,t.jsx)("p",{"data-rm":"diff-nochange",children:r.diffNoChange});let p=n.mode==="file",y=n.mode==="full"?c.find(s=>s.kind==="line"&&s.lineKind!=="context")?.key:void 0;return(0,t.jsxs)(t.Fragment,{children:[e.kind==="text"&&e.truncated?(0,t.jsx)("p",{"data-rm":"diff-truncated","data-testid":"diff-truncated",children:r.diffTruncated}):null,(0,t.jsx)("div",{"data-rm":"diff","data-testid":"pr-diff-body","data-mode":n.mode,ref:l,"data-page-keys":"own",tabIndex:-1,children:c.map(s=>s.kind==="hunk"?(0,t.jsx)("div",{"data-rm":"diff-hunk","data-testid":"diff-hunk",children:s.header},`hunk:${s.header}`):(0,t.jsxs)("div",{"data-rm":"diff-line","data-testid":"diff-line","data-kind":s.lineKind,...s.key===y?{"data-first-change":"true"}:{},children:[p?null:(0,t.jsx)("span",{"data-rm":"diff-old","data-testid":"diff-old",children:s.oldLine??""}),(0,t.jsx)("span",{"data-rm":"diff-new","data-testid":"diff-new",children:p?s.newLine??s.oldLine:s.newLine??""}),p?null:(0,t.jsx)("span",{"data-rm":"diff-sign","data-testid":"diff-sign",children:s.sign}),(0,t.jsx)("span",{"data-rm":"diff-text","data-testid":"diff-text",children:(0,t.jsx)(Qe,{text:s.text,spans:o.get(s.key)})})]},s.key))})]})}function Te({strings:e,runtime:r=ge(),highlighter:i=fe()}){let n=We();return function({sessionId:d}){let l=(0,u.useMemo)(()=>n.forSession(d),[n,d]),[c,p]=(0,u.useState)(l.repo??""),[y,s]=(0,u.useState)(void 0),[m,v]=(0,u.useState)({kind:"idle"}),[w,C]=(0,u.useState)(l.selected),[z,T]=(0,u.useState)({kind:"idle"}),[V,O]=(0,u.useState)(l.file),[E,L]=(0,u.useState)({kind:"idle"}),Y=(0,u.useRef)(0),Z=(0,u.useRef)(0),I=(0,u.useRef)(0),_=(0,u.useRef)(0),ne=(0,u.useRef)(d),M=(0,u.useCallback)(a=>{let f=B(a);if(f===void 0){v({kind:"error",code:"bad-request"});return}l.repo=`${f.owner}/${f.repo}`;let h=++Y.current;v({kind:"loading"}),r.loadPulls(f.owner,f.repo).then(g=>{if(h!==Y.current)return;if(!g.ok){v({kind:"error",code:g.error});return}let b=ye(g.pulls);v({kind:"ready",pulls:b,truncated:g.truncated}),C(x=>{let k=x!==void 0&&b.some(S=>S.number===x)?x:void 0;return l.selected=k,k})}).catch(()=>{h===Y.current&&v({kind:"error",code:"unreadable"})})},[r,l]),K=(0,u.useCallback)((a,f,h,g)=>{let b=++_.current;L({kind:"loading"}),r.loadDiff(a,f,h,g).then(x=>{if(b===_.current){if(!x.ok){L({kind:"error",code:x.error});return}L({kind:"ready",diff:x.diff})}}).catch(()=>{b===_.current&&L({kind:"error",code:"unreadable"})})},[r]);(0,u.useEffect)(()=>{if(ne.current!==d){ne.current=d;let h=n.forSession(d);p(h.repo??""),C(h.selected),O(h.file),v({kind:"idle"}),T({kind:"idle"}),L({kind:"idle"})}let a=++Z.current;r.loadCredential().then(h=>{a===Z.current&&s(h)}).catch(()=>{a===Z.current&&s(void 0)});let f=n.forSession(d).repo;f!==void 0&&M(f)},[d,r,n,M]);let R=m.kind==="ready"?m:void 0,F=R?.pulls.find(a=>a.number===w);(0,u.useEffect)(()=>{if(F===void 0){I.current+=1,_.current+=1,T({kind:"idle"}),L({kind:"idle"}),O(void 0);return}let a=B(l.repo??"");if(a===void 0)return;let f=F.number,h=++I.current;T({kind:"loading"}),L({kind:"idle"}),r.loadFiles(a.owner,a.repo,f).then(g=>{if(h!==I.current)return;if(!g.ok){T({kind:"error",code:g.error});return}let b=ve(g.files);T({kind:"ready",files:b,truncated:g.truncated});let x=l.file,k=x!==void 0&&b.some(S=>S.filename===x)?x:b[0]?.filename;l.file=k,O(k),k!==void 0&&K(a.owner,a.repo,f,k)}).catch(()=>{h===I.current&&T({kind:"error",code:"unreadable"})})},[F,r,l,K]);let ae=(0,u.useCallback)(a=>{l.selected=a,C(a)},[l]),oe=(0,u.useCallback)(a=>{l.file=a,O(a);let f=B(l.repo??"");f!==void 0&&w!==void 0&&K(f.owner,f.repo,w,a)},[l,w,K]),Me=a=>{if(R===void 0||R.pulls.length===0)return;let f=R.pulls,h=f.findIndex(x=>x.number===w),g=x=>{let k=Math.min(f.length-1,Math.max(0,x)),S=f[k];S!==void 0&&ae(S.number)},b=h===-1?0:h;if(a.key==="ArrowDown"){a.preventDefault(),g(h===-1?0:b+1);return}if(a.key==="ArrowUp"){a.preventDefault(),g(b-1);return}if(a.key==="PageDown"){a.preventDefault(),g(b+10);return}if(a.key==="PageUp"){a.preventDefault(),g(b-10);return}if(a.key==="Home"){a.preventDefault(),g(0);return}a.key==="End"&&(a.preventDefault(),g(f.length-1))},P=z.kind==="ready"?z:void 0,Fe=a=>{if(P===void 0||P.files.length===0)return;let f=P.files,h=f.findIndex(x=>x.filename===V),g=x=>{let k=Math.min(f.length-1,Math.max(0,x)),S=f[k];S!==void 0&&oe(S.filename)},b=h===-1?0:h;if(a.key==="ArrowDown"){a.preventDefault(),g(h===-1?0:b+1);return}if(a.key==="ArrowUp"){a.preventDefault(),g(b-1);return}if(a.key==="PageDown"){a.preventDefault(),g(b+10);return}if(a.key==="PageUp"){a.preventDefault(),g(b-10);return}if(a.key==="Home"){a.preventDefault(),g(0);return}a.key==="End"&&(a.preventDefault(),g(f.length-1))};return(0,t.jsxs)("div",{"data-testid":"pr-review","data-conversation-composer-overlay":"",children:[(0,t.jsxs)("div",{"data-rm":"header",children:[(0,t.jsx)("h2",{"data-rm":"title",children:e.title}),(0,t.jsx)("span",{"data-rm":"credential","data-testid":"credential-status","data-configured":y?.configured===!0?"true":"false",children:y===void 0?"":y.configured?e.credentialConfigured:e.credentialMissing}),(0,t.jsxs)("label",{"data-rm":"repo-field",children:[(0,t.jsx)("span",{"data-rm":"repo-label",children:e.repoLabel}),(0,t.jsx)("input",{"data-testid":"repo-input",type:"text",value:c,placeholder:e.repoPlaceholder,spellCheck:!1,onChange:a=>p(a.target.value),onKeyDown:a=>{a.key==="Enter"&&M(c)}})]}),(0,t.jsx)("button",{type:"button","data-testid":"load",onClick:()=>M(c),children:e.load}),(0,t.jsx)("button",{type:"button","data-testid":"refresh",onClick:()=>M(c),disabled:B(c)===void 0,children:e.refresh})]}),m.kind==="idle"?(0,t.jsxs)("div",{"data-rm":"empty",children:[(0,t.jsx)("p",{"data-rm":"empty-title",children:e.idleTitle}),(0,t.jsx)("p",{"data-rm":"empty-hint",children:e.idleHint})]}):null,m.kind==="loading"?(0,t.jsx)("p",{"data-rm":"loading",children:e.loading}):null,m.kind==="error"?(0,t.jsx)("p",{"data-rm":"error",children:Le(m.code,e)}):null,R!==void 0?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)("div",{"data-rm":"summary",children:[(0,t.jsx)("span",{"data-rm":"count",children:j(e.pullsCount,{count:String(R.pulls.length)})}),R.truncated?(0,t.jsx)("span",{"data-rm":"truncated",children:e.truncated}):null]}),(0,t.jsxs)("div",{"data-rm":"split",children:[(0,t.jsx)("div",{"data-rm":"list-pane",children:(0,t.jsx)("div",{"data-rm":"list","data-testid":"pr-list",role:"listbox","aria-label":e.repoLabel,"data-page-keys":"own",tabIndex:-1,onKeyDown:Me,children:R.pulls.length===0?(0,t.jsxs)("p",{"data-rm":"list-empty",children:[e.listEmpty,(0,t.jsx)("br",{}),e.listEmptyHint]}):R.pulls.map((a,f)=>(0,t.jsx)(Ye,{pull:a,strings:e,selected:a.number===w,tabStop:a.number===w||w===void 0&&f===0,onSelect:ae},a.number))})}),(0,t.jsx)("div",{"data-rm":"detail-pane","data-testid":"pr-detail",children:F===void 0?(0,t.jsx)("p",{"data-rm":"detail-empty",children:e.detailEmpty}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(Ze,{pull:F,strings:e}),(0,t.jsxs)("div",{"data-rm":"review-split",children:[(0,t.jsxs)("div",{"data-rm":"files-pane",children:[z.kind==="loading"?(0,t.jsx)("p",{"data-rm":"loading",children:e.loading}):null,z.kind==="error"?(0,t.jsx)("p",{"data-rm":"error",children:Ee(z.code,e)}):null,P!==void 0?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)("div",{"data-rm":"files-summary",children:[(0,t.jsx)("span",{"data-rm":"files-count",children:j(e.filesCount,{count:String(P.files.length)})}),P.truncated?(0,t.jsx)("span",{"data-rm":"files-truncated","data-testid":"files-truncated",children:e.filesTruncated}):null]}),P.files.length===0?(0,t.jsx)("p",{"data-rm":"files-empty",children:e.filesEmpty}):(0,t.jsx)("div",{"data-rm":"files","data-testid":"pr-files",role:"listbox","aria-label":e.filesCount,"data-page-keys":"own",tabIndex:-1,onKeyDown:Fe,children:P.files.map((a,f)=>(0,t.jsx)(Je,{file:a,strings:e,selected:a.filename===V,tabStop:a.filename===V||V===void 0&&f===0,onSelect:oe},a.filename))})]}):null]}),(0,t.jsxs)("div",{"data-rm":"diff-pane","data-testid":"pr-diff",children:[E.kind==="idle"?(0,t.jsx)("p",{"data-rm":"diff-empty",children:e.diffEmpty}):null,E.kind==="loading"?(0,t.jsx)("p",{"data-rm":"loading",children:e.loading}):null,E.kind==="error"?(0,t.jsx)("p",{"data-rm":"error",children:Ee(E.code,e)}):null,E.kind==="ready"?(0,t.jsx)(er,{diff:E.diff,strings:e,highlighter:i},E.diff.path):null]})]})]})})]})]}):null]})}}var He=["slots","locale","workbench"],W,X;function tr(e){let r=e.locale.getSnapshot?.();return typeof r?.active=="string"?r.active:"zh"}function ze(e){we();let r=e.locale.bind(G);W?.();let i=e.locale.register(G,{zh:re,en:te});W=i;let n=Te({strings:{title:r("pr-review.title"),repoLabel:r("pr-review.repoLabel"),repoPlaceholder:r("pr-review.repoPlaceholder"),load:r("pr-review.load"),refresh:r("pr-review.refresh"),credentialConfigured:r("pr-review.credentialConfigured"),credentialMissing:r("pr-review.credentialMissing"),loading:r("pr-review.loading"),idleTitle:r("pr-review.idleTitle"),idleHint:r("pr-review.idleHint"),listEmpty:r("pr-review.listEmpty"),listEmptyHint:r("pr-review.listEmptyHint"),pullsCount:r("pr-review.pullsCount"),truncated:r("pr-review.truncated"),detailEmpty:r("pr-review.detailEmpty"),filesCount:r("pr-review.filesCount"),filesTruncated:r("pr-review.filesTruncated"),filesEmpty:r("pr-review.filesEmpty"),diffEmpty:r("pr-review.diffEmpty"),diffTruncated:r("pr-review.diffTruncated"),diffBinary:r("pr-review.diffBinary"),diffUnknownSize:r("pr-review.diffUnknownSize"),diffNoChange:r("pr-review.diffNoChange"),diffBadRequest:r("pr-review.diffBadRequest"),assigneesLabel:r("pr-review.assigneesLabel"),accepted:r("pr-review.accepted"),pendingReview:r("pr-review.pendingReview"),fileStatusAdded:r("pr-review.fileStatusAdded"),fileStatusModified:r("pr-review.fileStatusModified"),fileStatusRemoved:r("pr-review.fileStatusRemoved"),fileStatusRenamed:r("pr-review.fileStatusRenamed"),fileStatusUnknown:r("pr-review.fileStatusUnknown"),stateOpen:r("pr-review.stateOpen"),stateClosed:r("pr-review.stateClosed"),stateMerged:r("pr-review.stateMerged"),stateUnknown:r("pr-review.stateUnknown"),draft:r("pr-review.draft"),errorNoCredential:r("pr-review.errorNoCredential"),errorUnauthorized:r("pr-review.errorUnauthorized"),errorNotFound:r("pr-review.errorNotFound"),errorRateLimited:r("pr-review.errorRateLimited"),errorTooLarge:r("pr-review.errorTooLarge"),errorTimeout:r("pr-review.errorTimeout"),errorUpstream:r("pr-review.errorUpstream"),errorBadRequest:r("pr-review.errorBadRequest"),errorUnreadable:r("pr-review.errorUnreadable"),errorUnknown:r("pr-review.errorUnknown")}}),o;return e.slots.inject(Q,()=>{X?.();let d=e.slots.register({name:Q,id:de,order:116,label:()=>tr(e).startsWith("zh")?re["pr-review.tabTitle"]:te["pr-review.tabTitle"],locale:G},n);return X=d,o=d,()=>{d(),X===d&&(X=void 0)}}),()=>{o?.(),W===i&&(i(),W=void 0)}}function ir(e){pe(e)}var nr={name:U,inject:He,apply:ze};

module.exports.boot?.(require);
    return module.exports.default ?? module.exports;
  }
});
