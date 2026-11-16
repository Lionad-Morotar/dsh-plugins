window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var Vt=Object.defineProperty;var ii=Object.getOwnPropertyDescriptor;var ai=Object.getOwnPropertyNames;var si=Object.prototype.hasOwnProperty;var ci=(e,t)=>{for(var n in t)Vt(e,n,{get:t[n],enumerable:!0})},li=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of ai(t))!si.call(e,o)&&o!==n&&Vt(e,o,{get:()=>t[o],enumerable:!(r=ii(t,o))||r.enumerable});return e};var di=e=>li(Vt({},"__esModule",{value:!0}),e);var os={};ci(os,{__test:()=>Ao,apply:()=>Io,boot:()=>Xn,clientPlugin:()=>No,createReferenceResolver:()=>Po,createRemoteResolver:()=>Mo,createRpcCall:()=>Eo,createWorkspaceSwitch:()=>Ho,createWorkspaceWatch:()=>Lo,default:()=>rs,inject:()=>To});module.exports=di(os);var Hn={"tab.label":"Git","view.title":"Git","head.refresh":"\u5237\u65B0","head.changes":"\u53D8\u66F4","head.commits":"\u63D0\u4EA4","head.branches":"\u5206\u652F","head.detached":"\u6E38\u79BB HEAD","head.ahead":"\u9886\u5148","head.behind":"\u843D\u540E","workspace.title":"\u5207\u6362\u5DE5\u4F5C\u533A","workspace.search":"\u641C\u7D22\u5DE5\u4F5C\u533A","workspace.empty":"\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u533A","workspace.none":"\u8FD8\u6CA1\u6709\u6CE8\u518C\u5DE5\u4F5C\u533A","workspace.failed":"\u5207\u6362\u5DE5\u4F5C\u533A\u5931\u8D25","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0CGit \u9762\u677F\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"Git \u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5BBF\u4E3B\u6CA1\u6709\u6302\u8F7D gitExplorer \u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4 dsh-git-explorer \u7684 host \u534A\u5DF2\u52A0\u8F7D\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u4ED3\u5E93\u2026","state.failed.title":"\u8BFB\u53D6\u4ED3\u5E93\u5931\u8D25","state.notRepository.title":"\u5F53\u524D\u76EE\u5F55\u4E0D\u662F Git \u4ED3\u5E93","state.notRepository.description":"\u5728\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u521D\u59CB\u5316\u4ED3\u5E93\u540E\uFF0C\u70B9\u51FB\u91CD\u8BD5\u3002","state.emptyRepository.title":"\u7A7A\u4ED3\u5E93","state.emptyRepository.description":"\u4ED3\u5E93\u91CC\u8FD8\u6CA1\u6709\u63D0\u4EA4\uFF0C\u6682\u5B58\u6587\u4EF6\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","action.retry":"\u91CD\u8BD5","branch.title":"\u5207\u6362\u5206\u652F","branch.loading":"\u52A0\u8F7D\u4E2D","branch.empty":"\u8FD8\u6CA1\u6709\u672C\u5730\u5206\u652F","branch.unborn":"\u7A7A\u4ED3\u5E93","branch.current":"\u5F53\u524D","branch.worktree":"\u5DF2\u5728\u5176\u4ED6\u5DE5\u4F5C\u6811\u68C0\u51FA","branch.taken":"\u5176\u4ED6\u5DE5\u4F5C\u6811","branch.search":"\u641C\u7D22\u5206\u652F","branch.scope":"\u5207\u6362\u4F5C\u7528\u4E8E","branch.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","branch.worktreePrefix":"\u5DE5\u4F5C\u533A","branch.worktreeSep":"\uFF0C","branch.worktreeClean":"\u5DE5\u4F5C\u533A\u5E72\u51C0","branch.worktreeDirty":"\u5DE5\u4F5C\u533A\u6709\u672A\u63D0\u4EA4\u6539\u52A8","branch.worktreeFile":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeFiles":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeUntracked":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.worktreeUntrackedFiles":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.divergePrefix":"\u76F8\u5BF9","branch.divergeBehind":"\u843D\u540E","branch.divergeAhead":"\u9886\u5148","branch.divergeCommit":"\u4E2A\u63D0\u4EA4","branch.divergeChanges":"\u6539\u52A8","branch.divergeLine":"\u884C","branch.divergeSync":"\u5DF2\u540C\u6B65","branch.stashConflict":"\u6539\u52A8\u5DF2\u4FDD\u5B58\u5728 stash\uFF0C\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5DE6\u680F\u5BBD\u5EA6","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","sidebar.collapse":"\u6536\u8D77\u53D8\u66F4\u680F","sidebar.expand":"\u5C55\u5F00\u53D8\u66F4\u680F","detail.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u63D0\u4EA4\u8BE6\u60C5\u9AD8\u5EA6","detail.resizeHint":"\u62D6\u62FD\u6216 \u2191/\u2193 \u8C03\u6574\u9AD8\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","changes.title":"\u53D8\u66F4","changes.empty":"\u5DE5\u4F5C\u533A\u5E72\u51C0","changes.root":"\u6839\u76EE\u5F55","changes.jump":"\u5728\u6587\u4EF6\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00","changes.directory":"\u76EE\u5F55","changes.staged":"\u5DF2\u6682\u5B58","changes.filter":"\u8FC7\u6EE4\u6587\u4EF6","changes.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6","status.added":"\u65B0\u589E","status.modified":"\u4FEE\u6539","status.deleted":"\u5220\u9664","status.renamed":"\u91CD\u547D\u540D","status.copied":"\u590D\u5236","status.typechange":"\u7C7B\u578B\u53D8\u66F4","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u51B2\u7A81","history.title":"\u5386\u53F2","history.empty":"\u8FD8\u6CA1\u6709\u63D0\u4EA4","history.loading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u2026","history.loadMore":"\u52A0\u8F7D\u66F4\u591A","history.noMore":"\u5DF2\u5230\u672B\u5C3E","history.loaded":"\u5DF2\u52A0\u8F7D","history.total":"\u5171","history.detailLoading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u2026","history.search":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F","history.searching":"\u6B63\u5728\u641C\u7D22\u2026","history.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4EA4","history.col.graph":"\u56FE\u8868","history.col.subject":"\u63CF\u8FF0","history.col.time":"\u65E5\u671F","history.col.author":"\u4F5C\u8005","history.col.hash":"\u63D0\u4EA4","history.col.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5217\u5BBD","history.col.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5217\u5BBD\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","commit.menu.copyHash":"\u590D\u5236\u63D0\u4EA4\u54C8\u5E0C","commit.menu.copySubject":"\u590D\u5236\u63D0\u4EA4\u63CF\u8FF0","commit.menu.checkout":"\u68C0\u51FA\u6B64\u63D0\u4EA4","commit.menu.addTag":"\u65B0\u5EFA\u6807\u7B7E","commit.menu.createBranch":"\u65B0\u5EFA\u5206\u652F","commit.menu.cherryPick":"\u62E3\u9009\u6B64\u63D0\u4EA4","commit.menu.revert":"\u56DE\u9000\u6B64\u63D0\u4EA4","commit.menu.merge":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.menu.rebase":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.menu.reset":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.menu.disabled.hash":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.addTag.title":"\u65B0\u5EFA\u6807\u7B7E","commit.action.createBranch.title":"\u65B0\u5EFA\u5206\u652F","commit.action.createBranch.hint":"\u53EA\u521B\u5EFA\u5F15\u7528\uFF0C\u4E0D\u4F1A\u5207\u6362\u5F53\u524D\u5DE5\u4F5C\u533A","commit.action.createBranch.checkout":"\u540C\u65F6\u68C0\u51FA","commit.action.createBranch.checkoutHint":"\u521B\u5EFA\u5206\u652F\u540E\u7ACB\u5373\u5207\u6362\u8FC7\u53BB\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.createBranch.submitCheckedOut":"\u65B0\u5EFA\u5E76\u68C0\u51FA","commit.action.checkout.title":"\u68C0\u51FA\u63D0\u4EA4","commit.action.checkout.hint":"\u8FDB\u5165\u6E38\u79BB HEAD\uFF0C\u4E0D\u521B\u5EFA\u5206\u652F\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.checkout.submit":"\u68C0\u51FA","commit.action.checkout.submitting":"\u68C0\u51FA\u4E2D\u2026","commit.action.cherryPick.title":"\u62E3\u9009\u63D0\u4EA4","commit.action.cherryPick.hint":"\u628A\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u5E94\u7528\u4E3A\u5F53\u524D\u5206\u652F\u7684\u65B0\u63D0\u4EA4\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.cherryPick.submit":"\u62E3\u9009","commit.action.cherryPick.submitting":"\u62E3\u9009\u4E2D\u2026","commit.action.revert.title":"\u56DE\u9000\u63D0\u4EA4","commit.action.revert.hint":"\u751F\u6210\u4E00\u4E2A\u53CD\u5411\u63D0\u4EA4\u6765\u62B5\u6D88\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.revert.submit":"\u56DE\u9000","commit.action.revert.submitting":"\u56DE\u9000\u4E2D\u2026","commit.action.merge.title":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.action.merge.hint":"\u628A\u6B64\u63D0\u4EA4\u5408\u5165\u5F53\u524D\u5206\u652F\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.merge.noFastForward":"\u5373\u4F7F\u53EF\u4EE5\u5FEB\u8FDB\u4E5F\u751F\u6210\u5408\u5E76\u63D0\u4EA4\uFF08--no-ff\uFF09","commit.action.merge.submit":"\u5408\u5165","commit.action.merge.submitting":"\u5408\u5165\u4E2D\u2026","commit.action.rebase.title":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.action.rebase.hint":"\u4F1A\u6539\u5199\u5F53\u524D\u5206\u652F\u5386\u53F2\uFF1A\u672C\u5206\u652F\u7684\u63D0\u4EA4\u4F1A\u9010\u4E2A\u91CD\u653E\u5230\u6B64\u63D0\u4EA4\u4E4B\u4E0A\uFF0C\u54C8\u5E0C\u5168\u90E8\u6539\u53D8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.rebase.submit":"\u53D8\u57FA","commit.action.rebase.submitting":"\u53D8\u57FA\u4E2D\u2026","commit.action.reset.title":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.action.reset.hint":"\u628A\u5F53\u524D\u5206\u652F\u6307\u5411\u8FD9\u4E2A\u63D0\u4EA4\u3002\u4E0D\u81EA\u52A8\u6682\u5B58\uFF0C\u4E5F\u4E0D\u6E05\u7406\u5DE5\u4F5C\u533A\uFF1B\u6E38\u79BB HEAD \u4E0A\u4E0D\u53EF\u7528\u3002","commit.action.reset.mode":"\u6A21\u5F0F","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF1B\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u539F\u6837\u4FDD\u7559\uFF0C\u539F\u6765\u7684\u6539\u52A8\u4ECD\u7559\u5728\u6682\u5B58\u533A\u3002","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF0C\u7D22\u5F15\u91CD\u7F6E\u4E3A\u76EE\u6807\u7684\u6811\uFF1B\u5DE5\u4F5C\u533A\u6587\u4EF6\u4E0D\u52A8\uFF0C\u539F\u6539\u52A8\u53D8\u56DE\u672A\u6682\u5B58\u3002","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD\u3001\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u90FD\u6362\u6210\u76EE\u6807\u7684\u6811\uFF0C\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u88AB\u4E22\u5F03\uFF1B\u76EE\u6807\u6811\u91CC\u5DF2\u6210\u53D7\u8DDF\u8E2A\u6587\u4EF6\u7684\u540C\u540D\u672A\u8DDF\u8E2A\u6587\u4EF6\u4E5F\u4F1A\u88AB\u8986\u76D6\u3002","commit.action.reset.detached":"\u6E38\u79BB HEAD \u4E0A\u6CA1\u6709\u53EF\u79FB\u52A8\u7684\u5206\u652F\uFF0C\u8BF7\u5148\u68C0\u51FA\u672C\u5730\u5206\u652F\u3002","commit.action.reset.branchLabel":"\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u786E\u8BA4","commit.action.reset.branchHint":"Hard \u4F1A\u4E22\u5F03\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u7684\u6539\u52A8\uFF0C\u8BF7\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u540E\u624D\u4F1A\u6267\u884C\u3002","commit.action.reset.submit":"\u91CD\u7F6E","commit.action.reset.submitting":"\u91CD\u7F6E\u4E2D\u2026","commit.action.noop":"\u5F53\u524D\u5206\u652F\u5DF2\u7ECF\u5305\u542B\u8FD9\u4E2A\u63D0\u4EA4\uFF0CHEAD \u6CA1\u6709\u53D8\u5316","commit.action.mainline":"\u4E3B\u7EBF\u7236","commit.action.mainlinePlaceholder":"\u8BF7\u9009\u62E9\u4E3B\u7EBF\u7236","commit.action.conflict":"\u52A8\u4F5C\u505C\u5728\u51B2\u7A81\uFF0C\u5DE5\u4F5C\u533A\u4FDD\u7559\u4E86\u672A\u5408\u5E76\u6587\u4EF6\uFF0C\u8BF7\u89E3\u51B3\u540E\u81EA\u884C\u7EE7\u7EED\u6216\u4E2D\u6B62","commit.action.empty":"\u6CA1\u6709\u53EF\u63D0\u4EA4\u7684\u6539\u52A8\uFF0C\u8FD9\u4E2A\u63D0\u4EA4\u5DF2\u8DF3\u8FC7","commit.action.stashConflict":"\u52A8\u4F5C\u5DF2\u5B8C\u6210\uFF0C\u4F46\u6539\u52A8\u4ECD\u7559\u5728 stash\uFF1A\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","commit.action.name":"\u540D\u79F0","commit.action.namePlaceholder.tag":"\u4F8B\u5982 v1.0.0","commit.action.namePlaceholder.branch":"\u4F8B\u5982 feat/login","commit.action.tagKind":"\u7C7B\u578B","commit.action.lightweight":"\u8F7B\u91CF","commit.action.annotated":"\u9644\u6CE8","commit.action.message":"\u8BF4\u660E","commit.action.submit":"\u521B\u5EFA","commit.action.submitting":"\u521B\u5EFA\u4E2D\u2026","commit.action.cancel":"\u53D6\u6D88","commit.action.error.hashIncomplete":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.error.nameRequired":"\u8BF7\u586B\u5199\u540D\u79F0","commit.action.error.nameShape":"\u540D\u79F0\u4E0D\u80FD\u542B\u7A7A\u683C\u3001\u4E0D\u80FD\u4EE5 - \u5F00\u5934\uFF0C\u4E5F\u4E0D\u80FD\u662F\u54C8\u5E0C\u6216\u4FEE\u8BA2\u8868\u8FBE\u5F0F","commit.action.error.nameRefs":"\u540D\u79F0\u4E0D\u80FD\u4EE5 refs/ \u5F00\u5934","commit.action.error.messageRequired":"\u9644\u6CE8\u6807\u7B7E\u9700\u8981\u586B\u5199\u8BF4\u660E","commit.action.error.mainlineRequired":"\u5FC5\u987B\u5148\u9009\u62E9\u4E3B\u7EBF\u7236\u624D\u80FD\u91CD\u653E\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4","commit.action.error.mainlineRange":"\u4E3B\u7EBF\u7236\u5FC5\u987B\u662F\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4\u771F\u5B9E\u5B58\u5728\u7684\u7236","commit.action.error.branchConfirm":"Hard \u9700\u8981\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u624D\u80FD\u6267\u884C","commit.action.error.branchMismatch":"\u8F93\u5165\u7684\u540D\u79F0\u4E0E\u5F53\u524D\u5206\u652F\u4E0D\u4E00\u81F4","commit.action.error.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","commit.action.error.sessionChanged":"\u4F1A\u8BDD\u5DF2\u5207\u6362\uFF0C\u8FD9\u6B21\u64CD\u4F5C\u5DF2\u53D6\u6D88\uFF1B\u8BF7\u5728\u65B0\u4F1A\u8BDD\u91CC\u91CD\u65B0\u6253\u5F00\u83DC\u5355","uncommitted.title":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.label":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.hint":"\u67E5\u770B\u5DE5\u4F5C\u533A\u53D8\u66F4","uncommitted.files":"\u4E2A\u6587\u4EF6","detail.title":"\u63D0\u4EA4\u8BE6\u60C5","detail.parents":"\u7236\u63D0\u4EA4","detail.noParents":"\u6839\u63D0\u4EA4","detail.files":"\u53D8\u66F4\u6587\u4EF6","detail.noFiles":"\u6CA1\u6709\u6587\u4EF6\u53D8\u66F4","detail.body":"\u63D0\u4EA4\u8BF4\u660E","detail.failed":"\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u5931\u8D25","detail.empty":"\u9009\u62E9\u4E00\u4E2A\u63D0\u4EA4\u67E5\u770B\u8BE6\u60C5","compare.action":"\u4E0E HEAD \u5BF9\u6BD4","compare.hint":"\u5728\u8BC4\u5BA1\u89C6\u56FE\u91CC\u5BF9\u6BD4\u8FD9\u4E2A\u63D0\u4EA4\u4E0E HEAD","review.action":"\u8BC4\u5BA1","review.hint":"\u8BC4\u5BA1\u6B64\u63D0\u4EA4\u7684\u6539\u52A8","reference.action":"\u5F15\u7528","reference.hint":"\u628A\u8FD9\u4E2A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","reference.disabled.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","reference.disabled.noComposer":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","reference.disabled.busy":"\u8F93\u5165\u6846\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u8BD5","reference.disabled.noSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","reference.failed":"\u65E0\u6CD5\u628A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","preview.revision":"\u8BE5\u63D0\u4EA4\u65F6\u7684\u7248\u672C","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u8BE5\u63D0\u4EA4\u7684\u7248\u672C\u2026","preview.unavailable":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u6587\u4EF6\u9884\u89C8","preview.binary":"\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.submodule":"\u5B50\u6A21\u5757\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.tooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u9884\u89C8","preview.notFound":"\u8BE5\u63D0\u4EA4\u4E2D\u627E\u4E0D\u5230\u6B64\u6587\u4EF6","preview.deleted":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.truncated":"\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 40 \u884C","preview.empty":"\uFF08\u7A7A\u6587\u4EF6\uFF09"},Ln={"tab.label":"Git","view.title":"Git","head.refresh":"Refresh","head.changes":"Changes","head.commits":"Commits","head.branches":"Branches","head.detached":"detached HEAD","head.ahead":"ahead","head.behind":"behind","workspace.title":"Switch workspace","workspace.search":"Search workspaces","workspace.empty":"No matching workspace","workspace.none":"No workspace registered yet","workspace.failed":"Could not switch workspace","state.noSession.title":"Select a conversation first","state.noSession.description":"The Git panel opens here once a conversation is selected.","state.noService.title":"Git service unavailable","state.noService.description":"The host did not mount the gitExplorer service. Check that the dsh-git-explorer host half is loaded.","state.loading":"Reading repository\u2026","state.failed.title":"Could not read the repository","state.notRepository.title":"This directory is not a Git repository","state.notRepository.description":"Initialize a repository in the session working directory, then retry.","state.emptyRepository.title":"Empty repository","state.emptyRepository.description":"There are no commits yet. Staged files will show up here.","action.retry":"Retry","branch.title":"Switch branch","branch.loading":"Loading","branch.empty":"No local branches","branch.unborn":"Empty repository","branch.current":"current","branch.worktree":"Checked out in another worktree","branch.taken":"Other worktree","branch.search":"Search branches","branch.scope":"Switch applies to","branch.noMatch":"No matching branch","branch.worktreePrefix":"Working tree","branch.worktreeSep":", ","branch.worktreeClean":"Working tree clean","branch.worktreeDirty":"Uncommitted changes in the working tree","branch.worktreeFile":"file changed","branch.worktreeFiles":"files changed","branch.worktreeUntracked":"untracked file","branch.worktreeUntrackedFiles":"untracked files","branch.divergePrefix":"vs","branch.divergeBehind":"behind","branch.divergeAhead":"ahead","branch.divergeCommit":"commits","branch.divergeChanges":"diff","branch.divergeLine":"lines","branch.divergeSync":"up to date","branch.stashConflict":"Changes are kept in the stash; applying them back hit a conflict","pane.resize":"Drag or use arrow keys to resize the left column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","sidebar.collapse":"Collapse the changes column","sidebar.expand":"Expand the changes column","detail.resize":"Drag or use arrow keys to resize the commit detail","detail.resizeHint":"Drag or \u2191/\u2193 to resize; double-click or Delete to reset","changes.title":"Changes","changes.empty":"Working tree clean","changes.root":"root","changes.jump":"Open in file explorer","changes.directory":"Directory","changes.staged":"Staged","changes.filter":"Filter files","changes.noMatch":"No matching file","status.added":"Added","status.modified":"Modified","status.deleted":"Deleted","status.renamed":"Renamed","status.copied":"Copied","status.typechange":"Type changed","status.untracked":"Untracked","status.conflicted":"Conflicted","history.title":"History","history.empty":"No commits yet","history.loading":"Loading commits\u2026","history.loadMore":"Load more","history.noMore":"End of history","history.loaded":"Loaded","history.total":"of","history.detailLoading":"Loading commit\u2026","history.search":"Search commit messages","history.searching":"Searching\u2026","history.noMatch":"No matching commit","history.col.graph":"Graph","history.col.subject":"Subject","history.col.time":"Date","history.col.author":"Author","history.col.hash":"Commit","history.col.resize":"Drag or use arrow keys to resize the column","history.col.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","commit.menu.copyHash":"Copy commit hash","commit.menu.copySubject":"Copy commit subject","commit.menu.checkout":"Check out this commit","commit.menu.addTag":"New tag","commit.menu.createBranch":"New branch","commit.menu.cherryPick":"Cherry-pick this commit","commit.menu.revert":"Revert this commit","commit.menu.merge":"Merge into current branch","commit.menu.rebase":"Rebase current branch on this commit","commit.menu.reset":"Reset current branch to this commit","commit.menu.disabled.hash":"Incomplete commit hash","commit.action.addTag.title":"New tag","commit.action.createBranch.title":"New branch","commit.action.createBranch.hint":"Creates the ref only; the working tree stays where it is","commit.action.createBranch.checkout":"Check out too","commit.action.createBranch.checkoutHint":"Switches to the new branch right away; uncommitted changes are stashed and restored","commit.action.createBranch.submitCheckedOut":"Create and check out","commit.action.checkout.title":"Check out commit","commit.action.checkout.hint":"Detaches HEAD without creating a branch; uncommitted changes are stashed and restored","commit.action.checkout.submit":"Check out","commit.action.checkout.submitting":"Checking out\u2026","commit.action.cherryPick.title":"Cherry-pick commit","commit.action.cherryPick.hint":"Applies this commit's change as a new commit on the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.cherryPick.submit":"Cherry-pick","commit.action.cherryPick.submitting":"Cherry-picking\u2026","commit.action.revert.title":"Revert commit","commit.action.revert.hint":"Creates an inverse commit that cancels this commit's change. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.revert.submit":"Revert","commit.action.revert.submitting":"Reverting\u2026","commit.action.merge.title":"Merge into current branch","commit.action.merge.hint":"Merges this commit into the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.merge.noFastForward":"Create a merge commit even when a fast-forward is possible (--no-ff)","commit.action.merge.submit":"Merge","commit.action.merge.submitting":"Merging\u2026","commit.action.rebase.title":"Rebase current branch on this commit","commit.action.rebase.hint":"Rewrites the current branch's history: its commits are replayed on top of this one and every hash changes. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.rebase.submit":"Rebase","commit.action.rebase.submitting":"Rebasing\u2026","commit.action.reset.title":"Reset current branch to this commit","commit.action.reset.hint":"Points the current branch at this commit. Nothing is stashed and the worktree is not cleaned; unavailable on a detached HEAD.","commit.action.reset.mode":"Mode","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD moves to the target; the index and the worktree stay as they are, so the earlier changes remain staged.","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD moves and the index is reset to the target tree; worktree files stay untouched and the earlier changes become unstaged.","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD, the index and the worktree all become the target tree; uncommitted work is discarded, and an untracked file that the target tree tracks is overwritten.","commit.action.reset.detached":"A detached HEAD has no branch to move; check out a local branch first.","commit.action.reset.branchLabel":"Type the current branch name to confirm","commit.action.reset.branchHint":"Hard discards the index and worktree changes; it runs only after the current branch name is typed in.","commit.action.reset.submit":"Reset","commit.action.reset.submitting":"Resetting\u2026","commit.action.noop":"The current branch already contains this commit; HEAD did not move","commit.action.mainline":"Mainline parent","commit.action.mainlinePlaceholder":"Choose the mainline parent","commit.action.conflict":"Stopped on a conflict; the unmerged files stay in the working tree. Resolve them and continue or abort yourself","commit.action.empty":"Nothing to commit; this commit was skipped","commit.action.stashConflict":"The action ran, but the changes stayed in the stash: applying them back hit a conflict","commit.action.name":"Name","commit.action.namePlaceholder.tag":"e.g. v1.0.0","commit.action.namePlaceholder.branch":"e.g. feat/login","commit.action.tagKind":"Kind","commit.action.lightweight":"Lightweight","commit.action.annotated":"Annotated","commit.action.message":"Message","commit.action.submit":"Create","commit.action.submitting":"Creating\u2026","commit.action.cancel":"Cancel","commit.action.error.hashIncomplete":"The commit hash is incomplete","commit.action.error.nameRequired":"Enter a name","commit.action.error.nameShape":"A name cannot contain spaces, start with a dash, or be a hash or revision","commit.action.error.nameRefs":"A name cannot start with refs/","commit.action.error.messageRequired":"An annotated tag needs a message","commit.action.error.mainlineRequired":"Choose a mainline parent before replaying this merge commit","commit.action.error.mainlineRange":"The mainline parent must be a real parent of this merge commit","commit.action.error.branchConfirm":"A hard reset needs the current branch name typed in","commit.action.error.branchMismatch":"The typed name does not match the current branch","commit.action.error.noService":"This host does not support write actions","commit.action.error.sessionChanged":"The conversation changed, so this action was cancelled; reopen the menu in the new one","uncommitted.title":"Uncommitted Changes","uncommitted.label":"Uncommitted changes","uncommitted.hint":"View working tree changes","uncommitted.files":"files","detail.title":"Commit","detail.parents":"Parents","detail.noParents":"Root commit","detail.files":"Changed files","detail.noFiles":"No file changes","detail.body":"Message","detail.failed":"Could not load the commit","detail.empty":"Select a commit to see its detail","compare.action":"Compare to HEAD","compare.hint":"Compare this commit against HEAD in the review view","review.action":"Review","review.hint":"Review this commit's changes","reference.action":"Reference","reference.hint":"Insert this commit into the composer","reference.disabled.noSession":"No session to insert into","reference.disabled.noComposer":"This host has no composer to insert into","reference.disabled.busy":"The composer is sending; try again in a moment","reference.disabled.noSource":"The reference source is not registered, so the chip could not be sent","reference.failed":"Could not insert the commit into the composer","preview.revision":"version at this commit","preview.loading":"Reading this commit's version\u2026","preview.unavailable":"Preview unavailable","preview.noService":"This host does not provide file previews","preview.binary":"Binary file, no preview","preview.submodule":"Submodule, no preview","preview.tooLarge":"File too large to preview","preview.notFound":"File not found in this commit","preview.deleted":"This commit deleted the file; showing the first parent","preview.truncated":"Truncated to the first 40 lines","preview.empty":"(empty file)"};var Dn=require("react"),Fn=14,ui="--dsh-content-font-size",In=Fn;function mi(e,t){return Math.max(e,Math.round(e*t/Fn))}function pi(e,t){if(e===void 0)return t;let n=Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:t}function Wn(){return typeof document>"u"||document.body===null?In:pi(document.body.style.getPropertyValue(ui),In)}var qt=Wn(),jt=new Set;function An(){return qt}function hi(e){return jt.add(e),()=>{jt.delete(e)}}function fi(e){if(e!==qt){qt=e;for(let t of[...jt])t()}}function Nn(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function gi(e){if(e===null||typeof e!="object")return;let t=e.fontSizes;if(t===null||typeof t!="object")return;let n=t.text;return typeof n=="number"&&Number.isFinite(n)&&n>0?n:void 0}function xi(e){try{let t=e.get?.("theme");if(Nn(t))return t}catch{}try{let t=e.theme;if(Nn(t))return t}catch{}}function Gn(e){let t=e.inject;if(typeof t!="function")return()=>{};let n,r;try{let o=t.call(e,["theme"],i=>{let s=xi(i);if(s===void 0)return;let c=()=>{try{let f=gi(s.getTheme());fi(f??Wn())}catch{}};c();let m=i.on?.("theme/change",c);if(typeof m!="function")return;let d=m;return n=d,d});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{n?.(),r?.()}}function On(e){let t=(0,Dn.useSyncExternalStore)(hi,An,An);return mi(e,t)}var Ut="conversation.view",Re="git-explorer";var Jt="conversation.session.header.actions",_n="git-branch";var ot="git-explorer",zn="gitExplorer";var $=require("react");var Bn=Object.freeze([]);function $n(e,t){let n=t.trim();if(n==="")return e.map(o=>({branch:o,ranges:Bn}));let r=[];return e.forEach((o,i)=>{let s=yi(o.name,n);s!==void 0&&r.push({match:{branch:o,ranges:bi(s)},order:i,run:vi(s)})}),r.sort((o,i)=>i.run-o.run||o.order-i.order),r.map(o=>o.match)}function Xt(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(n!==void 0&&Yt(n.branch))return t}return-1}function Kn(e,t,n){if(e.length===0)return-1;if(n===0)return t;if(t<0)return Xt(e);for(let r=t+n;r>=0&&r<e.length;r+=n){let o=e[r];if(o!==void 0&&Yt(o.branch))return r}return t}function Vn(e,t){if(t<0)return;let n=e[t];if(!(n===void 0||!Yt(n.branch)))return n.branch}function Yt(e){return e.worktreePath===void 0}function yi(e,t){let n=[],r=0;for(let o=0;o<t.length;o+=1){let i=t.charAt(o).toLowerCase(),s=-1;for(let c=r;c<e.length;c+=1)if(e.charAt(c).toLowerCase()===i){s=c;break}if(s===-1)return;n.push(s),r=s+1}return n}function bi(e){let t=e[0];if(t===void 0)return Bn;let n=[],r=t,o=t+1;for(let i=1;i<e.length;i+=1){let s=e[i];if(s!==void 0){if(s===o){o=s+1;continue}n.push([r,o]),r=s,o=s+1}}return n.push([r,o]),n}function vi(e){let t=0,n=0,r=-2;for(let o of e)n=o===r+1?n+1:1,r=o,n>t&&(t=n);return t}function qn(e){let t=n=>(r,o)=>e(n,{args:{request:r}},o);return{snapshot:t("snapshot"),query:t("query"),commit:t("commit"),branches:t("branches"),switchBranch:t("switchBranch"),show:t("show"),run:t("run")}}var it="0".repeat(40);function Ae(e){if(e===null||typeof e!="object")return{ok:!1,message:"malformed remote response"};let t=e;if(t.ok!==!0){let r=t.error;return{ok:!1,message:typeof r?.message=="string"&&r.message!==""?r.message:typeof r?.code=="string"?r.code:"request failed"}}let n=t.value;return n!==null&&typeof n=="object"&&typeof n.ok=="boolean"?{ok:!0,result:n}:{ok:!0,result:t}}function Ne(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e!==null&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message!=="")return t.message;if(typeof t.code=="string")return t.code}return"unknown error"}var bt="service-unavailable",wi=Object.freeze({status:"idle",revision:0,sessionId:null}),Qt;function ki(e){let t=wi,n=-1,r=0,o=new Set,i=d=>{t=d;for(let f of[...o])f()},s=d=>t.sessionId===d&&t.status==="ready"&&t.error===void 0&&t.list!==void 0&&n===t.revision;return{subscribe(d){return o.add(d),()=>{o.delete(d)}},getSnapshot:()=>t,load:async d=>{if(s(d))return;let f=e(),h=++r,a=t.revision,g=t.sessionId===d;i({status:"loading",...g&&t.list!==void 0?{list:t.list}:{},revision:a,sessionId:d});let b=()=>h!==r||t.revision!==a;if(typeof f?.branches!="function"){if(b())return;i({status:"error",error:bt,revision:a,sessionId:d});return}try{let O=await f.branches({sessionId:d});if(b())return;let N=Ae(O);if(!N.ok){i({status:"error",error:N.message,revision:a,sessionId:d});return}if(N.result.ok===!1){i({status:"error",error:N.result.error.message,revision:a,sessionId:d});return}n=a,i({status:"ready",list:N.result.list,revision:a,sessionId:d})}catch(O){if(b())return;i({status:"error",error:Ne(O),revision:a,sessionId:d})}},switchTo:async(d,f)=>{let h=()=>t.sessionId!==d,a=e();if(typeof a?.switchBranch!="function")return h()||i({...t,error:bt}),{switched:!1};try{let g=await a.switchBranch({sessionId:d,name:f}),b=Ae(g),O=b.ok?b.result.ok===!1?b.result.error.message:void 0:b.message;if(O!==void 0)return h()||i({...t,error:O}),{switched:!1};if(h())return{switched:!0};let N=b.ok&&b.result.ok===!0?b.result:void 0,M=N===void 0?f:N.branch,S=t.list;return i({status:S===void 0?t.status:"ready",...S===void 0?{}:{list:{...S,detached:!1,headHash:null,branches:S.branches.map(I=>({...I,current:I.name===M}))}},revision:t.revision+1,sessionId:d}),N===void 0||N.stash===void 0?{switched:!0}:{switched:!0,stash:N.stash}}catch(g){return h()||i({...t,error:Ne(g)}),{switched:!1}}},bump(){i({...t,revision:t.revision+1})}}}function Ci(e){return Qt=ki(e),Qt}var jn=Ci;function Un(){return Qt}var $e=require("react"),Si=Object.freeze({}),vt=null,Zt;function Xn(e){vt=e}function Ke(){if(Zt!=null)return Zt;if(vt===null)return Si;let e=Jn(vt,"@deepseek-ai/dsh-client-ui-primitives"),t=Jn(vt,"react-dom"),n=e?.IconBranchOutlineRegular,r=e?.IconChevronDownOutlineRegular,o=e?.useAnchoredPosition,i=e?.useDismissOnOutsidePointer,s=t?.createPortal,c=e?.Menu;return{...typeof n=="function"?{IconBranch:n}:{},...typeof r=="function"?{IconChevron:r}:{},...typeof o=="function"?{useAnchoredPosition:o}:{},...typeof i=="function"?{useDismissOnOutsidePointer:i}:{},...typeof s=="function"?{createPortal:s}:{},...typeof c=="function"?{Menu:c}:{}}}function Jn(e,t){try{let n=e(t);return n===null||typeof n!="object"&&typeof n!="function"?void 0:n}catch{return}}var Yn={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1},Qn=e=>(0,$e.createElement)("svg",{...Yn,className:e.className},(0,$e.createElement)("circle",{key:"root",cx:4.5,cy:3.6,r:1.6}),(0,$e.createElement)("circle",{key:"tip",cx:11.5,cy:6.2,r:1.6}),(0,$e.createElement)("circle",{key:"base",cx:4.5,cy:12.4,r:1.6}),(0,$e.createElement)("path",{key:"trunk",d:"M4.5 5.2v5.6"}),(0,$e.createElement)("path",{key:"fork",d:"M11.5 7.8c0 2.4-2.6 2.4-5.4 3"})),Zn=e=>(0,$e.createElement)("svg",{...Yn,width:12,height:12,viewBox:"0 0 12 12",className:e.className},(0,$e.createElement)("path",{key:"chevron",d:"M3 4.75 6 7.75l3-3"}));var j=require("react/jsx-runtime"),er=320,Ri="min(420px, 100vw - 32px)",tr=5,wt=8;function Ti(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,side:"bottom",align:"end",gap:tr,margin:wt})??void 0:Mi(t,n)}function Mi(e,t){let[n,r]=(0,$.useState)(void 0);return(0,$.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let s=i.getBoundingClientRect(),c=Math.min(er,Math.max(160,window.innerWidth-wt*2)),m=Math.min(Math.max(s.right-c,wt),window.innerWidth-c-wt);r({left:m,top:s.bottom+tr,width:c})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function Ei(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}Pi(t,n,o,i)}function Pi(e,t,n,r){(0,$.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[n,r,e,t])}function Hi(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[s,c]=o;s>r&&n.push((0,j.jsx)("span",{children:e.slice(r,s)},`plain-${i}`)),n.push((0,j.jsx)("span",{className:"gx-branch-match",children:e.slice(s,c)},`hit-${i}`)),r=c}),r<e.length&&n.push((0,j.jsx)("span",{children:e.slice(r)},"tail")),n}function Li(e){let t=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t<0?{parent:"",name:e}:{parent:e.slice(0,t+1),name:e.slice(t+1)}}function Ii(e,t){if(!e.dirty)return{additions:0,deletions:0,dot:!1,description:t("branch.worktreeClean")};let n=[];e.additions>0&&n.push(`+${e.additions}`),e.deletions>0&&n.push(`\u2212${e.deletions}`);let r=[];if(e.trackedFiles>0){let i=e.trackedFiles===1?t("branch.worktreeFile"):t("branch.worktreeFiles");r.push(`${e.trackedFiles} ${i}`)}if(e.untrackedFiles>0){let i=e.untrackedFiles===1?t("branch.worktreeUntracked"):t("branch.worktreeUntrackedFiles");r.push(`${e.untrackedFiles} ${i}`)}let o=n.length===0?t("branch.worktreeDirty"):`${t("branch.worktreePrefix")} ${n.join(" ")}`;return{additions:e.additions,deletions:e.deletions,dot:n.length===0,description:[o,...r].join(t("branch.worktreeSep"))}}function nr({store:e,t}){function n({sessionId:r}){let o=(0,$.useSyncExternalStore)(e.subscribe,e.getSnapshot),[i,s]=(0,$.useState)(!1),[c,m]=(0,$.useState)(""),[d,f]=(0,$.useState)(-1),[h,a]=(0,$.useState)(null),[g,b]=(0,$.useState)(null),O=(0,$.useRef)(r);O.current=r;let N=(0,$.useRef)(null),M=(0,$.useRef)(null),S=(0,$.useRef)(null),I=(0,$.useRef)(null),E=(0,$.useRef)(null),te=(0,$.useRef)(!1),se=(0,$.useId)(),U=(0,$.useId)(),K=Ke(),C=K.createPortal!==void 0,W=K.IconBranch??Qn,le=K.IconChevron??Zn,p=o.list,D=p===void 0?void 0:Li(p.root),V=(0,$.useMemo)(()=>$n(p?.branches??[],c),[p,c]),A=(0,$.useCallback)(()=>{s(!1),m(""),b(null)},[]),xe=(0,$.useCallback)(()=>{te.current=!0,A(),M.current?.focus({preventScroll:!0})},[A]),T=(0,$.useCallback)(()=>{te.current=!0,A()},[A]);(0,$.useEffect)(()=>{A(),a(null),r!==void 0&&e.load(r)},[e,r,A]),(0,$.useLayoutEffect)(()=>{i&&I.current?.focus({preventScroll:!0})},[i]),(0,$.useLayoutEffect)(()=>{if(i||!te.current)return;te.current=!1;let _=document.activeElement;(_===null||_===document.body||_===M.current||N.current?.contains(_)===!0)&&M.current?.focus({preventScroll:!0})},[i]),(0,$.useEffect)(()=>{f(Xt(V))},[V]),(0,$.useEffect)(()=>{E.current?.scrollIntoView?.({block:"nearest"})},[d,V]),(0,$.useEffect)(()=>{if(!i)return;let _=B=>{B.key!=="Escape"||B.isComposing||(B.preventDefault(),xe())};return document.addEventListener("keydown",_),()=>document.removeEventListener("keydown",_)},[i,xe]);let F=Ti(K,i,M,S);Ei(K,N,S,C,i,T);let G=()=>{if(i){A();return}s(!0),r!==void 0&&e.load(r)},X=()=>{r!==void 0&&e.load(r)},q=async _=>{if(h!==null||_.worktreePath!==void 0)return;if(_.current){xe();return}if(r===void 0)return;a(_.name);let B=await e.switchTo(r,_.name);if(O.current===r&&(a(null),!!B.switched)){if(e.load(r),B.stash?.conflict===!0){b(B.stash);return}xe()}},Te=()=>{let _=Vn(V,d);_!==void 0&&q(_)},H=_=>{if(!(_.metaKey||_.ctrlKey||_.altKey)&&!_.nativeEvent.isComposing){if(_.key==="ArrowDown"||_.key==="ArrowUp"){_.preventDefault();let B=_.key==="ArrowDown"?1:-1;f(ce=>Kn(V,ce,B));return}_.key==="Enter"&&(_.preventDefault(),Te())}};if(r===void 0)return null;let Y=p?.branches.find(_=>_.current)?.name,fe=p===void 0?t("branch.loading"):p.detached?p.headHash??t("head.detached"):Y??t("branch.unborn");if(!i&&p?.isRepository!==!0)return null;let Pe=`${t("head.detached")} ${p?.headHash??""}`.trim(),Ce=p?.detached===!0?Pe:fe,He=p?.isRepository===!0?p.worktree:void 0,ue=He===void 0?void 0:Ii(He,t),Je=t("branch.worktreeSep"),Oe=ue===void 0?Ce:ue.description,tt=ue===void 0||He?.dirty!==!0?`${t("branch.title")}: ${Ce}`:`${t("branch.title")}: ${Ce}${Je}${ue.description}`,Xe=o.error===bt?t("state.noService.title"):o.error,nt=(0,j.jsxs)("div",{ref:S,id:U,className:"gx-branch-panel","data-testid":"gx-branch-panel",role:"dialog","aria-label":t("branch.title"),style:{width:er,maxWidth:Ri,...F},children:[g?.conflict===!0?(0,j.jsxs)("div",{className:"gx-branch-warning","data-testid":"gx-branch-stash-warning",role:"alert",children:[(0,j.jsx)("span",{className:"gx-branch-warning-text",children:t("branch.stashConflict")}),g.message===void 0||g.message===""?null:(0,j.jsx)("span",{className:"gx-branch-warning-detail",children:g.message})]}):null,p===void 0||D===void 0?null:(0,j.jsxs)("div",{className:"gx-branch-scope","data-testid":"gx-branch-scope",title:p.root,children:[(0,j.jsx)("span",{className:"gx-branch-scope-label",children:t("branch.scope")}),(0,j.jsxs)("span",{className:"gx-branch-scope-path",children:[(0,j.jsx)("span",{className:"gx-branch-scope-parent",children:D.parent}),(0,j.jsx)("span",{className:"gx-branch-scope-name",children:D.name})]})]}),(0,j.jsx)("input",{ref:I,type:"text",className:"gx-branch-search","data-testid":"gx-branch-search",value:c,placeholder:t("branch.search"),"aria-label":t("branch.search"),role:"combobox","aria-haspopup":"listbox","aria-expanded":"true","aria-autocomplete":"list","aria-controls":p===void 0?void 0:se,"aria-activedescendant":d>=0&&p!==void 0?`${se}-option-${d}`:void 0,autoComplete:"off",autoFocus:!0,spellCheck:!1,onChange:_=>m(_.target.value),onKeyDown:H}),Xe!==void 0?(0,j.jsxs)("div",{className:"gx-branch-error","data-testid":"gx-branch-error",role:"alert",children:[(0,j.jsx)("span",{className:"gx-branch-error-text",children:Xe}),(0,j.jsx)("button",{type:"button",className:"gx-branch-retry",onClick:X,children:t("action.retry")})]}):null,o.status==="loading"&&p===void 0?(0,j.jsx)("div",{className:"gx-branch-hint",children:t("branch.loading")}):null,p!==void 0?(0,j.jsxs)("div",{className:"gx-branch-list",id:se,role:"listbox","aria-label":t("branch.title"),children:[p.branches.length===0?(0,j.jsx)("div",{className:"gx-branch-hint",children:t("branch.empty")}):null,p.branches.length>0&&V.length===0?(0,j.jsx)("div",{className:"gx-branch-nomatch","data-testid":"gx-branch-no-match",children:t("branch.noMatch")}):null,V.map((_,B)=>{let ce=_.branch,Se=B===d;return(0,j.jsxs)("button",{ref:Se?E:void 0,type:"button",role:"option",id:`${se}-option-${B}`,"aria-selected":Se,"data-active":Se?"true":void 0,className:"gx-branch-row","data-testid":`gx-branch-row-${ce.name}`,"data-current":ce.current?"true":void 0,"aria-current":ce.current?"true":void 0,title:ce.worktreePath===void 0?ce.name:`${ce.name} ${t("branch.worktree")}: ${ce.worktreePath}`,disabled:h!==null||ce.worktreePath!==void 0,onClick:()=>{q(ce)},children:[(0,j.jsx)("span",{className:"gx-branch-row-name",children:Hi(ce.name,_.ranges)}),ce.worktreePath===void 0?null:(0,j.jsx)("span",{className:"gx-branch-taken","data-testid":"gx-branch-row-taken",children:t("branch.taken")}),ce.current?(0,j.jsx)("span",{className:"gx-branch-tag",children:t("branch.current")}):null]},ce.name)})]}):null]});return(0,j.jsxs)("div",{className:"gx-branch-action",ref:N,children:[(0,j.jsxs)("button",{ref:M,type:"button",className:"gx-branch-trigger","data-testid":"gx-branch-trigger","aria-label":tt,"aria-haspopup":"dialog","aria-expanded":i,"aria-controls":i?U:void 0,title:Oe,onClick:G,children:[(0,j.jsx)(W,{className:"gx-branch-icon"}),(0,j.jsx)("span",{className:"gx-branch-name",title:Ce,children:fe}),ue===void 0||He?.dirty!==!0?null:(0,j.jsxs)("span",{className:"gx-branch-dirty","data-testid":"gx-branch-dirty","aria-hidden":"true",title:ue.dot?t("branch.worktreeDirty"):void 0,children:[ue.additions>0?(0,j.jsxs)("span",{className:"gx-branch-add",children:["+",ue.additions]}):null,ue.deletions>0?(0,j.jsxs)("span",{className:"gx-branch-del",children:["\u2212",ue.deletions]}):null,ue.dot?(0,j.jsx)("span",{className:"gx-branch-dot",children:"\u2022"}):null]}),(0,j.jsx)(le,{className:"gx-branch-chevron"})]}),i?K.createPortal===void 0?nt:K.createPortal(nt,document.body):null]})}return n}function rr(e){let t=Math.max(0,e.scrollTop),n=Math.max(0,e.viewport),r=Math.max(0,e.height),o=Math.max(0,e.top);return o<t?o:o+r>t+n?Math.max(0,o+r-n):t}function kt(e,t){let n=t>0?t:1;return Math.max(1,Math.floor(Math.max(0,e)/2/n))}function Ct(e){if(e.composing||e.alt||e.ctrl||e.meta||e.shift)return null;switch(e.key){case"ArrowDown":return"down";case"ArrowUp":return"up";case"Home":return"first";case"End":return"last";case"PageDown":return"pageDown";case"PageUp":return"pageUp";case"Enter":return"activate";default:return null}}function St(e,t,n,r=10){if(n<=0)return;let o=n-1,i=Math.max(1,Math.floor(r));switch(t){case"down":return e===void 0?0:Math.min(e+1,o);case"up":return e===void 0?o:Math.max(e-1,0);case"first":return 0;case"last":return o;case"pageDown":return Math.min(e===void 0?i:e+i,o);case"pageUp":return Math.max(e===void 0?o-i:e-i,0);default:return e===void 0?0:Math.min(Math.max(e,0),o)}}function or(e,t,n){return e===void 0||t<=0?!1:e>=t-Math.max(1,Math.trunc(n))}var Ai={added:"A",modified:"M",deleted:"D",renamed:"R",copied:"C",typechange:"T",untracked:"U",conflicted:"!"};function Ze(e){return Ai[e]}var ir={modified:1,typechange:2,deleted:3,added:4,copied:5,renamed:6,untracked:7,conflicted:8};function Ni(e,t){return(ir[e]??0)>=(ir[t]??0)?e:t}function ar(e){if(e==="??")return"untracked";let t=e[0]??".",n=e[1]??".";return t==="U"||n==="U"?"conflicted":t==="R"||n==="R"?"renamed":t==="C"||n==="C"?"copied":t==="A"||n==="A"?"added":t==="D"||n==="D"?"deleted":t==="T"||n==="T"?"typechange":"modified"}function en(e,t){let n=0;for(let r=0;r<t;r+=1){let o=e.indexOf(" ",n);if(o<0)return"";n=o+1}return e.slice(n)}function Di(e){let t=e.split("\0"),n=new Map,r=o=>{let i=n.get(o.path);if(i===void 0){n.set(o.path,o);return}n.set(o.path,{...i,status:Ni(i.status,o.status),staged:i.staged||o.staged,isDirectory:i.isDirectory||o.isDirectory,...i.origPath===void 0&&o.origPath===void 0?{}:{origPath:i.origPath??o.origPath}})};for(let o=0;o<t.length;o+=1){let i=t[o];if(i===void 0||i===""||i.startsWith("#"))continue;let s=i[0];if(s==="1"){let c=i.slice(2),m=c.slice(0,2),d=en(c,7);d!==""&&r({path:d,status:ar(m),staged:m[0]!==".",isDirectory:!1})}else if(s==="2"){let c=i.slice(2),m=c.slice(0,2),d=en(c,8),f=t[o+1]??"";d!==""&&f!==""&&(o+=1,r({path:d,status:ar(m),staged:m[0]!==".",isDirectory:!1,origPath:f}))}else if(s==="u"){let c=i.slice(2),m=en(c,9);m!==""&&r({path:m,status:"conflicted",staged:!1,isDirectory:!1})}else if(s==="?"){let c=i.slice(2);if(c==="")continue;let m=c.endsWith("/");r({path:m?c.slice(0,-1):c,status:"untracked",staged:!1,isDirectory:m})}}return[...n.values()]}function Fi(e){let t=e.lastIndexOf("/");return t<0?"":e.slice(0,t)}function tn(e){let t=new Map;for(let n of e){let r=Fi(n.path),o=t.get(r);o===void 0?t.set(r,[n]):o.push(n)}return[...t.entries()].sort(([n],[r])=>n===""?-1:r===""?1:n.localeCompare(r)).map(([n,r])=>({dir:n,files:[...r].sort((o,i)=>o.path.localeCompare(i.path))}))}function at(e){return tn(Di(e))}function nn(e,t=Date.now()){let n=Math.max(0,Math.floor(t/1e3)-Math.trunc(e));if(n<60)return"now";let r=Math.floor(n/60);if(r<60)return`${r}m`;let o=Math.floor(r/60);if(o<24)return`${o}h`;let i=Math.floor(o/24);if(i<7)return`${i}d`;let s=Math.floor(i/7);if(s<5)return`${s}w`;let c=Math.floor(i/30);return c<12?`${c}mo`:`${Math.floor(i/365)}y`}function Tt(e,t=Date.now()){return{shortHash:e.hash.slice(0,7),author:e.author,subject:e.subject,relative:nn(e.time,t)}}function Mt({views:e,sessionId:t}){return(n,r=1)=>{if(n==="")return;let o=n.replace(/^\.\//u,"").replace(/\\/gu,"/"),i=Number.isFinite(r)&&r>0?Math.floor(r):1;e.open(t,"fs-explorer",`path:${o}:${i}`)}}function Rt(e,t,n,r){if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.(n,r);let o=e.openViewOrSwitch(n,r);if(o.focused)return e.viewFocus?.take?.(n),!0;if(o.opened)return!0;e.viewFocus?.take?.(n)}return e.views?.open(t,n,r)===!0||e.openView?.(n,r)===!0}function rn(e){let t=typeof e=="string"?e.trim().toLowerCase():"";return t===""?void 0:t}function Wi(e,t,n=1){let r=rn(e);if(r===void 0||typeof t!="string")return;let o=t.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(o==="")return;let i=Number.isFinite(n)&&n>0?Math.floor(n):1;return{reviewFocus:`commit:${r}:${o}`,fsFocus:`git:${r}:${String(i)}:${o}`}}function sr({seam:e,sessionId:t}){return(n,r,o=1)=>{let i=Wi(n,r,o);i!==void 0&&(Rt(e,t,"review-map",i.reviewFocus)||Rt(e,t,"fs-explorer",i.fsFocus)||e.viewFocus?.request?.("fs-explorer",i.fsFocus))}}function cr({seam:e,sessionId:t}){return n=>{let r=rn(n);if(r===void 0)return;let o=`compare:${r}:HEAD`;Rt(e,t,"pr-explorer",o)||e.viewFocus?.request?.("pr-explorer",o)}}function lr({seam:e,sessionId:t}){return n=>{let r=rn(n);if(r===void 0||!/^[0-9a-f]{4,64}$/u.test(r))return;let o=`commit:${r}`;Rt(e,t,"review-map",o)||e.viewFocus?.request?.("review-map",o)}}var Gi=/^commit:([0-9a-f]{4,64})$/iu;function dr(e){if(e===void 0)return;let t=Gi.exec(e);return t===null?void 0:{hash:(t[1]??"").toLowerCase()}}var ur=24;function Et(e,t){let n=Math.max(1,t.rowHeight||1),r=Math.max(0,t.height||0),o=Math.max(0,Math.trunc(t.overscan??6)),i=Math.max(1,Math.ceil(r/n)),s=Math.max(0,e.length-i-o*2),c=Math.floor(Math.max(0,t.scrollTop)/n)-o,m=Math.min(Math.max(c,0),s),d=Math.min(e.length,m+i+o*2);return{rows:e.slice(m,d),startIndex:m,endIndex:d}}function mr(e){let t=Math.max(1,e.rowHeight||1),n=Math.max(0,Math.trunc(e.rowCount)-1),r=Math.min(Math.max(0,Math.trunc(e.index)),n);return rr({scrollTop:e.scrollTop,viewport:e.viewport,top:r*t,height:t})}function pr(e){let t=[],n=[],r=[],o=0,i=[],s=()=>r.length===0?o++:(r.sort((f,h)=>f-h),r.shift()??o++),c=d=>{d!==null&&!r.includes(d)&&r.push(d)},m=()=>{let d=t.indexOf(null);return d>=0?d:(t.push(null),n.push(null),t.length-1)};for(let d of e){let f=[...t],h=[...n],a=f.indexOf(d.hash),g=a>=0;g||(a=m());let b=g?n[a]??null:null;b===null&&(b=s(),n[a]=b);for(let S=0;S<f.length;S+=1)S!==a&&f[S]===d.hash&&(c(n[S]??null),t[S]=null,n[S]=null);let O=d.parents[0];O===void 0?(c(n[a]??null),t[a]=null,n[a]=null):(t[a]=O,n[a]=b);let N=[];for(let S=1;S<d.parents.length;S+=1){let I=d.parents[S];if(I===void 0)continue;let E=t.indexOf(I);E<0&&(E=m(),t[E]=I),n[E]===null&&(n[E]=s()),N.push(E)}let M=[];for(let S=0;S<f.length;S+=1){let I=f[S];if(I===null)continue;let E=h[S]??b;I===d.hash?M.push({kind:"into",from:S,to:a,color:E}):M.push({kind:"pass",from:S,to:S,color:E})}O!==void 0&&M.push({kind:"out",from:a,to:a,color:n[a]??b});for(let S of N)M.push({kind:"out",from:a,to:S,color:n[S]??b});for(i.push({lane:a,color:b,merge:d.parents.length>=2,segments:M});t.length>0&&t[t.length-1]===null;)t.pop(),n.pop()}return i}function hr(e){let t=0;for(let n of e)t=Math.max(t,n.lane,n.segments.reduce((r,o)=>Math.max(r,o.from,o.to),0));return t+1}function Fe(e){let t=e.lastIndexOf("/");return t<0?e:e.slice(t+1)}function fr(e,t){return`${e.trim().toLowerCase()}\0${t}`}function gr(e){let t=Math.max(1,Math.trunc(e)),n=new Map;return{get(r){let o=n.get(r);if(o!==void 0)return n.delete(r),n.set(r,o),o},set(r,o){if(n.delete(r),n.set(r,o),n.size>t){let i=n.keys().next();i.done||n.delete(i.value)}},get size(){return n.size}}}function xr(e,t,n,r=10,o=8){let i=Math.max(o,n.width-t.width-o),s=e.right+r;s>i&&(s=e.left-t.width-r,s<o&&(s=Math.min(i,Math.max(o,e.left))));let c=Math.max(o,n.height-t.height-o),m=e.bottom+r,d=e.top-t.height-r,f;return m<=c?f=Math.max(o,m):d>=o?f=d:f=Math.min(c,Math.max(o,e.top)),{left:s,top:f}}var yr="dsh-git-explorer-styles",Oi=`
/* The token block is shared with the hover card because the card portals out of
   .gx-root and would otherwise lose the theme variables with it. */
.gx-root, .gx-preview, .gx-workspace-panel {
  --gx-font: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  --gx-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
  /* The host's own axes: body text for the interface, code size for monospace
     text. Both keep the design baseline as their fallback so a host that
     writes neither still gets the sizes this panel shipped with. */
  --gx-fs: var(--dsh-content-font-size, 14px);
  --gx-fs-code: var(--dsh-code-font-size, 11px);
  /* The one row height the virtual window and this sheet share; the floor
     keeps a row clickable below the design baseline, matching the TS helper. */
  --gx-row-h: max(24px, calc(var(--gx-fs) * 1.7143));
  --gx-text: var(--dsw-alias-label-primary, inherit);
  --gx-text-2: var(--dsw-alias-label-secondary, inherit);
  --gx-text-3: var(--dsw-alias-label-tertiary, inherit);
  --gx-caption: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
  --gx-border: var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent));
  --gx-border-soft: var(--dsw-alias-border-l1, color-mix(in srgb, currentColor 10%, transparent));
  --gx-panel: var(--dsw-alias-bg-layer-1, transparent);
  /* The hover card portals out of the panel and can be read over another
     surface, so its fallback must be opaque: Canvas is the system surface
     colour, which keeps the card solid on a host that publishes no layer-2. */
  --gx-panel-2: var(--dsw-alias-bg-layer-2, Canvas);
  --gx-hover: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent));
  --gx-active: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, currentColor 12%, transparent));
  --gx-accent: var(--dsw-alias-brand-primary, currentColor);
  --gx-added: var(--dsw-alias-state-success-primary, currentColor);
  --gx-deleted: var(--dsw-alias-state-error-primary, currentColor);
  --gx-modified: var(--dsw-alias-state-warn-primary, currentColor);
  --gx-renamed: var(--dsw-alias-state-business-primary, currentColor);
  --gx-untracked: var(--dsw-alias-state-success-primary, currentColor);
  --gx-conflict: var(--dsw-alias-state-error-primary, currentColor);
  --gx-lane-0: var(--dsw-alias-brand-primary, currentColor);
  --gx-lane-1: var(--dsw-alias-state-success-primary, currentColor);
  --gx-lane-2: var(--dsw-alias-state-warn-primary, currentColor);
  --gx-lane-3: var(--dsw-alias-state-business-primary, currentColor);
  --gx-lane-4: color-mix(in oklab, var(--dsw-alias-brand-primary, currentColor) 55%, var(--dsw-alias-state-success-primary, currentColor));
  --gx-lane-5: color-mix(in oklab, var(--dsw-alias-state-warn-primary, currentColor) 60%, var(--dsw-alias-brand-primary, currentColor));
  --gx-lane-6: color-mix(in oklab, var(--dsw-alias-state-error-primary, currentColor) 55%, var(--dsw-alias-state-business-primary, currentColor));
  --gx-lane-7: var(--dsw-alias-label-tertiary, currentColor);
}
.gx-root {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  align-self: stretch;
  height: 100%;
  min-height: 0;
  box-sizing: border-box;
  overflow: hidden;
  color: var(--gx-text);
  background: var(--dsw-alias-bg-base, transparent);
  font-family: var(--gx-font);
  font-size: calc(var(--gx-fs) * 0.8571);
  line-height: 1.45;
  padding-bottom: calc(var(--dsh-composer-height, 140px) + 12px);
}

.gx-head {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: none;
  min-height: calc(var(--gx-fs) * 2.7143);
  padding: 6px 12px;
  border-bottom: 1px solid var(--gx-border-soft);
}
.gx-head-main { display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1; }
.gx-head-icon { display: inline-flex; color: var(--gx-accent); flex: none; }
.gx-repo {
  font-weight: 600;
  font-size: calc(var(--gx-fs) * 0.9286);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 34ch;
}
/* The switchable name keeps the label's metrics so the header does not reflow
   when the host gains the Workspace services; only the affordance is new. */
.gx-repo-switch {
  display: inline-flex;
  align-items: center;
  padding: 1px 5px;
  margin: -1px -5px;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: inherit;
  font: inherit;
  font-weight: 600;
  font-size: calc(var(--gx-fs) * 0.9286);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 34ch;
  cursor: pointer;
}
.gx-repo-switch:hover { background: var(--gx-hover); }
.gx-repo-switch:focus-visible { outline: 2px solid var(--gx-accent); outline-offset: -2px; }
.gx-repo-switch[aria-expanded="true"] { background: var(--gx-active); }
.gx-branch, .gx-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: calc(var(--gx-fs-code) * 1.6364);
  padding: 0 7px;
  border: 1px solid var(--gx-border);
  border-radius: 999px;
  color: var(--gx-text-2);
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.9545);
  white-space: nowrap;
  flex: none;
}
.gx-branch { color: var(--gx-accent); border-color: color-mix(in srgb, var(--gx-accent) 40%, transparent); }
.gx-head-meta { display: flex; align-items: center; gap: 8px; flex: none; color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.7857); }
.gx-head-meta b { color: var(--gx-text-2); font-weight: 600; font-variant-numeric: tabular-nums; }
.gx-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: calc(var(--gx-fs) * 1.7143);
  min-width: 24px;
  padding: 0 6px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--gx-text-2);
  font: inherit;
  cursor: pointer;
}
.gx-btn:hover:not(:disabled) { background: var(--gx-hover); color: var(--gx-text); border-color: var(--gx-border-soft); }
.gx-btn:disabled { opacity: .45; cursor: default; }
.gx-btn:focus-visible { outline: 2px solid var(--gx-accent); outline-offset: -2px; }

.gx-body {
  display: grid;
  /* A user-dragged width arrives as the --gx-left-col inline variable; the
     fallback keeps the shipped fluid track for everyone who never dragged. The
     middle track carries the divider and replaces the old column gap, so the
     gutter between the columns stays 10px. */
  grid-template-columns: var(--gx-left-col, minmax(240px, 31%)) 10px minmax(0, 1fr);
  row-gap: 10px;
  column-gap: 0;
  flex: 1;
  min-height: 0;
  padding: 10px 12px 0;
  box-sizing: border-box;
}
.gx-pane-handle {
  position: relative;
  width: 6px;
  justify-self: center;
  cursor: col-resize;
  touch-action: none;
}
/* A collapsed left column leaves the two-track split behind: the rail sizes
   itself and the reading column takes the rest. */
.gx-body[data-sidebar="collapsed"] { grid-template-columns: auto minmax(0, 1fr); }
/* The strip the changes column leaves behind when it is collapsed. It exists
   to keep the expand button at the edge the collapse button sat on, and
   nothing else. */
.gx-sidebar-rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 3px;
}
/* Header-parked affordances (the sidebar collapse button) keep the filter's
   neighbourhood: one gesture from the column they act on. */
.gx-pane-actions { display: inline-flex; align-items: center; gap: 4px; flex: none; }
.gx-pane-handle::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 1px;
  transform: translateX(-.5px);
  background: var(--gx-accent);
  opacity: 0;
}
.gx-pane-handle:hover::before { opacity: .55; }
/* The handle is 6px wide, so the default focus ring collapses into noise;
   the keyboard focus reuses the hover line instead. */
.gx-pane-handle:focus-visible { outline: none; }
.gx-pane-handle:focus-visible::before { opacity: .55; }
/* Applied to the document body while a drag is live: no text selection under a
   moving pointer and a stable cursor wherever it travels. */
body.gx-pane-resizing { user-select: none; cursor: col-resize; }
/* The right column is history, a row separator, then the detail pane. The
   separator is the gutter itself, so the column keeps the 10px rhythm it had
   when the two panes were simply spaced, and the vertical divider above stays
   the only element that owns a grid track. */
.gx-col { display: flex; flex-direction: column; min-width: 0; min-height: 0; gap: 0; }
.gx-col > .gx-pane { flex: 1; }
.gx-row-handle {
  position: relative;
  flex: 0 0 10px;
  cursor: row-resize;
  touch-action: none;
}
.gx-row-handle::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1px;
  transform: translateY(-.5px);
  background: var(--gx-accent);
  opacity: 0;
}
.gx-row-handle:hover::before { opacity: .55; }
/* 10px tall, so the default focus ring collapses into noise; the keyboard
   focus reuses the hover line instead, exactly like the column divider. */
.gx-row-handle:focus-visible { outline: none; }
.gx-row-handle:focus-visible::before { opacity: .55; }
body.gx-row-resizing { user-select: none; cursor: row-resize; }
.gx-pane {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  border: 1px solid var(--gx-border);
  border-radius: 10px;
  background: var(--gx-panel);
  overflow: hidden;
}
.gx-pane-head {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  height: calc(var(--gx-fs) * 2.1429);
  padding: 0 10px;
  border-bottom: 1px solid var(--gx-border-soft);
  color: var(--gx-text-2);
  font-size: calc(var(--gx-fs) * 0.7857);
  font-weight: 600;
  letter-spacing: .02em;
}
.gx-pane-head .gx-count { color: var(--gx-caption); font-weight: 400; font-variant-numeric: tabular-nums; }
.gx-pane-head .gx-spacer { flex: 1; }
/* The filter seat sits in the header, so it keeps the header's type scale and
   only grows a hairline: a full input chrome would outweigh the row list. */
.gx-filter {
  flex: none;
  width: 132px;
  height: calc(var(--gx-fs) * 1.4286);
  padding: 0 6px;
  box-sizing: border-box;
  border: 1px solid transparent;
  border-radius: 5px;
  background: color-mix(in srgb, currentColor 7%, transparent);
  color: var(--gx-text);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.7857);
  font-weight: 400;
  letter-spacing: 0;
  outline: none;
}
.gx-filter::placeholder { color: var(--gx-caption); }
.gx-filter:hover { background: color-mix(in srgb, currentColor 11%, transparent); }
.gx-filter:focus { border-color: var(--gx-accent); background: transparent; }
/* The search reads as an input rather than as a text field with a control bar:
   the native cancel affordance is the only chrome the seat needs. */
.gx-filter::-webkit-search-cancel-button { cursor: pointer; }
/* The in-flight note lives in the footer, where the row count already reports
   progress; it is caption-weight so it never competes with a load error. */
.gx-search-status { color: var(--gx-caption); }
.gx-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  /* The keyboard cursor lives here, so the container must not grow a second ring
     on top of the row it already outlines. */
  outline: none;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--dsw-alias-scrollbar-bg-l2, color-mix(in srgb, currentColor 22%, transparent)) transparent;
}
.gx-scroll::-webkit-scrollbar { width: 10px; height: 10px; }
.gx-scroll::-webkit-scrollbar-thumb { background: var(--dsw-alias-scrollbar-bg-l2, color-mix(in srgb, currentColor 22%, transparent)); border-radius: 999px; border: 3px solid transparent; background-clip: padding-box; }
.gx-scroll::-webkit-scrollbar-thumb:hover { background: var(--dsw-alias-scrollbar-hover-l2, color-mix(in srgb, currentColor 34%, transparent)); background-clip: padding-box; }

.gx-group-head {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 6px;
  height: calc(var(--gx-fs) * 1.5714);
  padding: 0 10px;
  background: var(--gx-panel-2);
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.75);
  border-bottom: 1px solid var(--gx-border-soft);
}
.gx-group-head .gx-group-dir { font-family: var(--gx-mono); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gx-group-head .gx-count { margin-left: auto; font-variant-numeric: tabular-nums; }
/* A group header is a cursor stop too, so it needs the same stroke the file rows
   use. -2px rather than -1.5px because the header is only 22px tall and is
   already separated by hairlines; the softer inset keeps the stroke off them. */
.gx-group-head[data-cursor="true"] { outline: 1.5px solid var(--gx-accent); outline-offset: -2px; }

.gx-file {
  display: grid;
  /* The status badge scales with the code axis, so its track has to as well. */
  grid-template-columns: calc(var(--gx-fs-code) * 1.4545) minmax(0, 1fr) auto;
  align-items: center;
  gap: 7px;
  width: 100%;
  height: var(--gx-row-h);
  padding: 0 8px 0 10px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--gx-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
}
.gx-file:hover { background: var(--gx-hover); }
.gx-file:focus-visible { outline: 2px solid var(--gx-accent); outline-offset: -2px; }
/* The keyboard cursor, in the same language as the file tree: a 1.5px inset
   stroke that reads as "this row" without competing with the selection wash. */
.gx-file[data-cursor="true"] { outline: 1.5px solid var(--gx-accent); outline-offset: -1.5px; z-index: 1; }
/* The cursor outlives the pointer leaving the row, so it reuses the hover wash
   instead of inventing a second selection colour. */
.gx-file[data-cursor="true"]:hover { background: var(--gx-hover); }
.gx-file[data-directory="true"] { cursor: default; color: var(--gx-text-2); }
.gx-file-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: calc(var(--gx-fs) * 0.8571); }
.gx-file-name .gx-file-dir { color: var(--gx-caption); font-family: var(--gx-mono); font-size: calc(var(--gx-fs-code) * 0.9545); margin-right: 4px; }
.gx-file[data-renamed="true"] .gx-file-name { color: var(--gx-text-2); }
.gx-file-orig { color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.7143); margin-left: 4px; text-decoration: line-through; }
.gx-file-stats { display: inline-flex; align-items: center; gap: 5px; font-family: var(--gx-mono); font-size: calc(var(--gx-fs-code) * 0.9545); font-variant-numeric: tabular-nums; }
.gx-add { color: var(--gx-added); }
.gx-del { color: var(--gx-deleted); }
.gx-stat-muted { color: var(--gx-caption); }

.gx-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: calc(var(--gx-fs-code) * 1.3636);
  height: calc(var(--gx-fs-code) * 1.3636);
  border-radius: 4px;
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.8636);
  font-weight: 700;
  line-height: 1;
  background: color-mix(in oklab, currentColor 16%, transparent);
  color: var(--gx-text-2);
}
.gx-badge[data-status="added"] { color: var(--gx-added); }
.gx-badge[data-status="modified"] { color: var(--gx-modified); }
.gx-badge[data-status="deleted"] { color: var(--gx-deleted); }
.gx-badge[data-status="renamed"] { color: var(--gx-renamed); }
.gx-badge[data-status="copied"] { color: var(--gx-renamed); }
.gx-badge[data-status="typechange"] { color: var(--gx-modified); }
.gx-badge[data-status="untracked"] { color: var(--gx-untracked); }
.gx-badge[data-status="conflicted"] { color: var(--gx-conflict); }

.gx-vlist { position: relative; width: 100%; }
/* The row and the header share one grid template, built from the column
   variables the pane root publishes. Two templates would drift the moment a
   column is dragged, and the header would stop labelling the cells under it. */
.gx-row {
  position: absolute;
  left: 0;
  right: 0;
  display: grid;
  grid-template-columns: var(--gx-col-graph, 16px) minmax(140px, 1fr) var(--gx-col-time, 84px) var(--gx-col-author, 96px) var(--gx-col-hash, 68px);
  align-items: center;
  column-gap: 8px;
  height: var(--gx-row-h);
  padding: 0 10px 0 4px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--gx-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
  white-space: nowrap;
}
.gx-row:hover { background: var(--gx-hover); }
.gx-row[data-selected="true"] { background: var(--gx-active); box-shadow: inset 2px 0 0 var(--gx-accent); }
.gx-row:focus-visible { outline: 2px solid var(--gx-accent); outline-offset: -2px; }
/* Same cursor language as the changes pane and the file tree. z-index keeps
   the stroke above the neighbouring rows, which are absolutely positioned and
   would otherwise paint over its edge. */
.gx-row[data-cursor="true"] { outline: 1.5px solid var(--gx-accent); outline-offset: -1.5px; z-index: 1; }
.gx-graph { flex: none; display: block; overflow: visible; }
/* The hash column moved to the end, where it reads as the commit's identity
   rather than as a prefix in front of the subject. */
.gx-hash { min-width: 0; overflow: hidden; text-overflow: ellipsis; color: var(--gx-caption); font-family: var(--gx-mono); font-size: calc(var(--gx-fs-code) * 0.9545); text-align: right; }
.gx-subject {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  overflow: hidden;
  font-size: calc(var(--gx-fs) * 0.8571);
}
/* The subject text is one flex item beside the refs chips, so the ellipsis
   moves onto its own box: the parent now clips the row, not the sentence. */
.gx-subject-text { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* The refs chips share the subject cell. The container never grows beyond its
   content and clips from the right, so a commit carrying many refs degrades
   into shorter chips before it can push the date column off the row. */
.gx-refs { display: flex; align-items: center; gap: 4px; flex: none; min-width: 0; overflow: hidden; }
.gx-refs:empty { display: none; }
.gx-ref {
  position: relative;
  flex: 0 1 auto;
  min-width: 4ch;
  max-width: 40ch;
  padding: 0 5px;
  border: 1px solid color-mix(in srgb, var(--gx-accent) 35%, transparent);
  border-radius: 999px;
  color: var(--gx-accent);
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.8636);
  line-height: calc(var(--gx-fs-code) * 1.3636);
}
.gx-ref-name { display: block; overflow: hidden; text-overflow: ellipsis; }
/* The chip lives inside the row button, whose title suppresses a child's native
   tooltip, so the full ref name is a hover label of its own. */
.gx-ref-tip {
  display: none;
  position: absolute;
  z-index: 5;
  top: calc(100% + 4px);
  right: 0;
  max-width: 48ch;
  padding: 2px 6px;
  border: 1px solid var(--gx-border);
  border-radius: 6px;
  background: var(--gx-panel-2);
  color: var(--gx-text);
  font-size: calc(var(--gx-fs) * 0.75);
  line-height: calc(var(--gx-fs) * 1.1429);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  box-shadow: 0 4px 14px color-mix(in srgb, var(--gx-text) 16%, transparent);
  pointer-events: none;
}
.gx-ref:hover .gx-ref-tip { display: block; }
.gx-ref[data-kind="tag"] { color: var(--gx-modified); border-color: color-mix(in srgb, var(--gx-modified) 35%, transparent); }
.gx-author, .gx-time { min-width: 0; color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.75); }
.gx-author { overflow: hidden; text-overflow: ellipsis; }
.gx-time { font-family: var(--gx-mono); font-variant-numeric: tabular-nums; text-align: right; }

/* The header is the row grid without a row: same template, same gap, same
   horizontal padding, so every label sits over the cells it names. It stays
   outside the scroller, so the pane pads it by the scrollbar gutter instead. */
.gx-colhead {
  display: grid;
  grid-template-columns: var(--gx-col-graph, 16px) minmax(140px, 1fr) var(--gx-col-time, 84px) var(--gx-col-author, 96px) var(--gx-col-hash, 68px);
  align-items: center;
  column-gap: 8px;
  flex: none;
  /* The header labels the cells under it, so it takes the row height itself
     rather than a second expression that could round differently. */
  height: var(--gx-row-h);
  padding: 0 10px 0 4px;
  box-sizing: border-box;
  border-bottom: 1px solid var(--gx-border-soft);
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.7143);
  font-weight: 600;
  letter-spacing: .02em;
  white-space: nowrap;
}
/* The cell stretches the full header height and centres its label. It must not
   clip: the handle hangs across the column boundary, and overflow hidden here
   would cut off the half that sits over the next column, leaving a 4px sliver
   to grab. The label below is what truncates the text instead. */
.gx-colhead-cell {
  position: relative;
  align-self: stretch;
  display: flex;
  align-items: center;
  min-width: 0;
  overflow: visible;
}
.gx-colhead-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* Right alignment moves to the flex container now that the text is a child box
   rather than the cell's own inline content. */
.gx-colhead-time, .gx-colhead-hash { justify-content: flex-end; }
/* The working-tree row carries a resting band, not just a selected one. The
   reference graph reads this line as a summary header above the commits: the
   reader scans for "is anything uncommitted" before reading any single row, and
   a row that only differs once selected is invisible during that scan. The band
   is the layer-2 panel colour rather than a literal grey, so it keeps its
   contrast in both themes.
   It is deliberately a single-class rule placed after .gx-row: that puts it
   over the row's own transparent while staying under .gx-row:hover and
   .gx-row[data-selected="true"], which both outrank it on specificity, so
   hover and selection still paint over the band without any !important. The
   cursor's outline is a separate property and is untouched. */
.gx-uncommitted { background: var(--gx-panel-2); }
/* The working-tree row reads as a peer of the commits, but its label is what
   says so: the row carries no hash, so the weight has to do the work. */
.gx-uncommitted-label { font-weight: 600; color: var(--gx-text); }
/* The line totals sit in the date column, where a commit shows its age. */
.gx-uncommitted .gx-time { display: flex; justify-content: flex-end; gap: 4px; }
.gx-uncommitted .gx-add { color: var(--gx-added); }
.gx-uncommitted .gx-del { color: var(--gx-deleted); }
/* The handle sits on the column's right edge and overhangs it, so the hit area
   straddles the boundary the pointer is aiming at. It spans the header's full
   height: a handle only as tall as the text line would leave the top and bottom
   of the boundary dead, and the reader aims at the boundary, not at the glyphs. */
.gx-col-handle {
  position: absolute;
  top: 0;
  right: -5px;
  bottom: 0;
  width: 11px;
  cursor: col-resize;
  touch-action: none;
}
.gx-col-handle::before {
  content: "";
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 50%;
  width: 1px;
  transform: translateX(-.5px);
  background: var(--gx-accent);
  opacity: 0;
}
.gx-col-handle:hover::before { opacity: .55; }
/* The handle is 11px wide, so the default focus ring collapses into noise; the
   keyboard focus reuses the hover line instead, like the column divider. */
.gx-col-handle:focus-visible { outline: none; }
.gx-col-handle:focus-visible::before { opacity: .55; }
/* Applied to the document body while a column drag is live: no text selection
   under a moving pointer and a stable cursor wherever it travels. */
body.gx-col-resizing { user-select: none; cursor: col-resize; }

.gx-loadbar {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  height: calc(var(--gx-fs) * 2);
  padding: 0 10px;
  border-top: 1px solid var(--gx-border-soft);
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.75);
}
.gx-loadbar .gx-spacer { flex: 1; }
.gx-loadbar .gx-del { max-width: 42ch; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gx-linkbtn {
  border: 0;
  background: transparent;
  color: var(--gx-accent);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.7857);
  cursor: pointer;
  padding: 2px 4px;
  border-radius: 4px;
}
.gx-linkbtn:hover:not(:disabled) { background: var(--gx-hover); }
.gx-linkbtn:disabled { opacity: .45; cursor: default; }

.gx-detail { display: flex; flex-direction: column; flex: none; height: var(--gx-detail-h, 38%); min-height: 180px; border: 1px solid var(--gx-border); border-radius: 10px; background: var(--gx-panel); overflow: hidden; }
.gx-detail-head { display: flex; align-items: center; gap: 8px; flex: none; height: calc(var(--gx-fs) * 2); padding: 0 10px; border-bottom: 1px solid var(--gx-border-soft); color: var(--gx-text-2); font-size: calc(var(--gx-fs) * 0.7857); font-weight: 600; }
.gx-detail-head .gx-hash { color: var(--gx-text-2); }
/* The reference button rides the header's own height instead of the generic
   .gx-btn box, so it lines up with the hash beside it and does not grow the
   header when the label is long. */
.gx-refbtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  height: calc(var(--gx-fs) * 1.5714);
  padding: 0 7px;
  border: 1px solid var(--gx-border-soft);
  border-radius: 5px;
  background: transparent;
  color: var(--gx-text-2);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.7857);
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
}
.gx-refbtn:hover:not(:disabled) { background: var(--gx-hover); color: var(--gx-text); border-color: var(--gx-border); }
.gx-refbtn:disabled { opacity: .45; cursor: default; }
.gx-refbtn:focus-visible { outline: 2px solid var(--gx-accent); outline-offset: -2px; }
.gx-detail-body { flex: 1; min-height: 0; overflow: auto; padding: 8px 10px 10px; box-sizing: border-box; }
.gx-detail-subject { font-size: calc(var(--gx-fs) * 0.9286); font-weight: 600; line-height: 1.4; word-break: break-word; }
.gx-detail-meta { display: flex; align-items: center; gap: 8px; margin-top: 4px; color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.75); }
.gx-detail-meta .gx-author { max-width: none; }
.gx-parents { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 8px; }
.gx-parents-label { color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.7143); }
.gx-parent {
  border: 1px solid var(--gx-border);
  border-radius: 5px;
  background: transparent;
  color: var(--gx-text-2);
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.9091);
  padding: 1px 5px;
  cursor: pointer;
}
.gx-parent:hover { color: var(--gx-accent); border-color: color-mix(in srgb, var(--gx-accent) 45%, transparent); }
.gx-body-text { margin: 8px 0 0; padding: 6px 8px; border-radius: 6px; background: var(--gx-panel-2); color: var(--gx-text-2); font-family: var(--gx-mono); font-size: calc(var(--gx-fs-code) * 0.9545); line-height: 1.5; white-space: pre-wrap; word-break: break-word; }
.gx-detail-files { margin-top: 10px; }
.gx-detail-files-title { color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.7143); letter-spacing: .02em; margin-bottom: 2px; }
.gx-detail-group { margin-top: 4px; }
.gx-detail-dir { color: var(--gx-caption); font-family: var(--gx-mono); font-size: calc(var(--gx-fs-code) * 0.9091); }
.gx-detail-file {
  display: grid;
  grid-template-columns: calc(var(--gx-fs-code) * 1.3636) minmax(0, 1fr) auto;
  align-items: center;
  gap: 6px;
  width: 100%;
  height: calc(var(--gx-fs) * 1.4286);
  padding: 0 2px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.gx-detail-file:hover { background: var(--gx-hover); }
.gx-detail-file:focus-visible { outline: 2px solid var(--gx-accent); outline-offset: -2px; }
.gx-detail-file .gx-file-name { font-size: calc(var(--gx-fs) * 0.7857); }

/* The hover card portals out of .gx-root, so it declares the shared token block
   above and carries its own fixed frame; pointer-events none keeps it from ever
   sitting between the reader and the row that owns the click. */
.gx-preview {
  display: flex;
  flex-direction: column;
  width: min(420px, calc(100vw - 16px));
  max-height: min(420px, calc(100vh - 16px));
  z-index: 40;
  border: 1px solid var(--gx-border);
  border-radius: 8px;
  /* The card floats over other rows, so it must be opaque: a skin may publish
     layer-2 as a translucent ground colour, so the raised surface is restated
     at alpha 1 instead of trusting the token's alpha. Canvas is the system
     surface colour, which keeps the card solid on a host that publishes no
     layer-2 at all. */
  background: var(--gx-panel-2);
  background: rgb(from var(--gx-panel-2) r g b / 1);
  color: var(--gx-text);
  box-shadow: 0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent);
  overflow: hidden;
  font-family: var(--gx-font);
  font-size: calc(var(--gx-fs) * 0.7857);
  line-height: 1.45;
}
.gx-preview-head {
  display: flex;
  align-items: center;
  gap: 7px;
  flex: none;
  height: calc(var(--gx-fs) * 1.8571);
  padding: 0 10px;
  border-bottom: 1px solid var(--gx-border-soft);
  background: var(--gx-panel);
}
.gx-preview-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.gx-preview-rev { margin-left: auto; flex: none; color: var(--gx-caption); font-family: var(--gx-mono); font-size: calc(var(--gx-fs-code) * 0.9091); }
.gx-preview-body { display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; padding: 8px 10px; overflow: hidden; }
.gx-preview-text {
  margin: 0;
  flex: 1 1 auto;
  min-height: 0;
  color: var(--gx-text-2);
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.9545);
  line-height: 1.5;
  white-space: pre;
  overflow: hidden;
}
.gx-preview-note { flex: none; margin-top: 6px; color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.7143); }
/* A capped card can clip the fortieth line; fading the last rows tells the
   reader the text continues without pretending the card is the full file. */
.gx-preview[data-clipped="true"] .gx-preview-text {
  -webkit-mask-image: linear-gradient(to bottom, #000 calc(100% - 22px), transparent);
  mask-image: linear-gradient(to bottom, #000 calc(100% - 22px), transparent);
}
.gx-preview-unavailable { display: flex; flex-direction: column; gap: 3px; color: var(--gx-text-2); }
.gx-preview-unavailable strong { color: var(--gx-text); font-size: calc(var(--gx-fs) * 0.8214); }

.gx-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  flex: 1;
  min-height: 120px;
  margin: 12px;
  padding: 18px;
  border: 1px dashed var(--gx-border);
  border-radius: 10px;
  color: var(--gx-text-2);
  text-align: center;
}
.gx-empty strong { color: var(--gx-text); font-size: calc(var(--gx-fs) * 0.9286); font-weight: 600; }
.gx-empty span { color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.7857); max-width: 46ch; }
.gx-empty .gx-btn { margin-top: 4px; border-color: var(--gx-border); }
.gx-empty-inline { min-height: 80px; margin: 8px; padding: 10px; }
.gx-skeleton { padding: 12px; color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.7857); }

/* Session header branch action. It renders outside .gx-root, so it cannot use
   the panel variables above: every value is an alias token with a readable
   fallback, which keeps light and dark themes on the shell's own colours. */
.gx-branch-action, .gx-branch-panel {
  /* Outside .gx-root: the trigger lives in the session header and the panel
     portals to body, so neither inherits the root's font axes. */
  --gx-fs: var(--dsh-content-font-size, 14px);
  --gx-fs-code: var(--dsh-code-font-size, 11px);
}
.gx-branch-action { position: relative; display: inline-flex; align-items: center; }
.gx-branch-trigger {
  align-items: center;
  display: inline-flex;
  gap: 4px;
  min-height: calc(var(--gx-fs) * 2);
  max-width: min(320px, 40vw);
  padding: 3px 2px;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  background: 0 0;
  color: var(--dsw-alias-label-tertiary, inherit);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.8571);
  line-height: calc(var(--gx-fs) * 1.2857);
  cursor: pointer;
}
.gx-branch-trigger:hover,
.gx-branch-trigger:focus-visible,
.gx-branch-trigger[aria-expanded="true"] { color: var(--dsw-alias-label-primary, inherit); }
.gx-branch-trigger:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary, currentColor); outline-offset: -2px; }
.gx-branch-icon, .gx-branch-chevron { flex: none; display: block; }
.gx-branch-chevron { transition: transform .12s; }
.gx-branch-trigger[aria-expanded="true"] .gx-branch-chevron { transform: rotate(180deg); }
.gx-branch-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* The worktree reading sits right after the name; the trigger's 4px gap is the
   separation, so the numbers keep their space even when the name ellipsizes.
   Zero sides are not rendered at all, which leaves +128 or \u221234 alone. */
.gx-branch-dirty {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  flex: none;
  font-size: calc(var(--gx-fs) * 0.7857);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.gx-branch-add { color: var(--dsw-alias-state-success-primary, inherit); }
.gx-branch-del { color: var(--dsw-alias-state-error-primary, inherit); }
.gx-branch-dot { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit)); }
/* Upstream drift sits between the name and the worktree reading: commit counts
   in parentheses, then the net line pair. The separator only appears when a
   line delta and a dirty worktree would otherwise form two bare number groups. */
.gx-branch-diverge,
.gx-branch-delta,
.gx-branch-sep {
  flex: none;
  font-size: calc(var(--gx-fs) * 0.7857);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
/* Inline, not a flex row: the space between \u21935 and \u219110 is a real text node,
   so copying the trigger keeps the pair readable. */
.gx-branch-diverge {
  display: inline;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
}
.gx-branch-delta {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
}
.gx-branch-sep {
  display: inline-flex;
  align-items: baseline;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
}

.gx-branch-panel {
  position: fixed;
  z-index: 1100;
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 320px;
  max-width: min(420px, 100vw - 32px);
  max-height: min(420px, calc(100vh - 24px));
  padding: 4px;
  box-sizing: border-box;
  overflow: hidden;
  border-radius: var(--dsw-radius-lg, 10px);
  /* A popup is opaque: a frosted fill only reads as glass while the surface
     behind it is opaque, and a skin may publish the sidebar's fill as a
     translucent ground colour so its picture shows through the shell. The
     sidebar's own colour is therefore restated at alpha 1 (keeping the skin's
     hue), with a top-light gradient on top so the pane still reads as a raised
     sheet rather than a flat tint. A browser without relative-colour syntax
     drops the second declaration and keeps the first. */
  background-color: var(--dsw-specific-sidebar-fill, var(--dsw-menu-surface-fill, #f8f9fa));
  background-color: rgb(from var(--dsw-specific-sidebar-fill, var(--dsw-menu-surface-fill, #f8f9fa)) r g b / 1);
  background-image: linear-gradient(
    180deg,
    color-mix(in srgb, var(--dsw-alias-label-primary, #000) 4%, transparent),
    transparent 42%
  );
  box-shadow:
    var(--dsw-elevation-prominent, 0 8px 24px color-mix(in srgb, var(--dsw-alias-label-primary, currentColor) 16%, transparent)),
    inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary, #fff) 6%, transparent);
  color: var(--dsw-alias-label-primary, inherit);
  font-size: calc(var(--gx-fs) * 0.9286);
  line-height: 1.45;
}
.gx-branch-list { display: flex; flex-direction: column; gap: 0; min-width: 0; min-height: 0; overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; }
/* The scope line names the worktree the switch lands in. The parent chain is
   the part that clips, so the repository or worktree name survives any width;
   the full path stays on the row's title. */
.gx-branch-scope {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: none;
  min-width: 0;
  padding: 4px 8px 5px;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
  font-size: calc(var(--gx-fs) * 0.7857);
  line-height: calc(var(--gx-fs) * 1.1429);
}
.gx-branch-scope-label { flex: none; }
.gx-branch-scope-path { display: flex; flex: 1; min-width: 0; font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace; }
.gx-branch-scope-parent { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gx-branch-scope-name { flex: none; max-width: 70%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-secondary, inherit); }
/* The search seat keeps the row's horizontal padding so the caret lines up with
   the names below; a single hairline separates it without adding a second
   surface inside the popover. */
.gx-branch-search {
  flex: none;
  width: 100%;
  height: calc(var(--gx-fs) * 2);
  padding: 4px 8px;
  box-sizing: border-box;
  border: 0;
  border-bottom: 1px solid var(--dsw-alias-border-l1, color-mix(in srgb, currentColor 10%, transparent));
  border-radius: 0;
  background: transparent;
  color: var(--dsw-alias-label-primary, inherit);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.9286);
  outline: none;
}
.gx-branch-search::placeholder { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit)); }
.gx-branch-search:focus-visible { border-bottom-color: var(--dsw-alias-link, var(--dsw-alias-state-business-primary, currentColor)); }
.gx-branch-row {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  min-width: 0;
  min-height: calc(var(--gx-fs) * 2.1429);
  padding: 5px 8px;
  box-sizing: border-box;
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
  color: var(--dsw-alias-label-primary, inherit);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.9286);
  text-align: left;
  cursor: pointer;
}
.gx-branch-row:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent)); }
/* The arrow-key cursor outlives the pointer leaving the row, so it reuses the
   hover wash instead of inventing a second selection colour. */
.gx-branch-row[data-active="true"]:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent)); }
.gx-branch-row:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary, currentColor); outline-offset: -2px; }
.gx-branch-row[data-current="true"] { color: var(--dsw-alias-brand-primary, inherit); }
.gx-branch-row:disabled { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit)); opacity: .55; cursor: default; }
/* A disabled row only greys out, which reads as a rendering glitch; the tag
   names the reason without needing the title tooltip. */
.gx-branch-taken {
  flex: none;
  padding: 0 6px;
  border: 1px dashed color-mix(in srgb, currentColor 45%, transparent);
  border-radius: 999px;
  color: inherit;
  font-size: calc(var(--gx-fs) * 0.7143);
  line-height: calc(var(--gx-fs) * 1.0714);
  white-space: nowrap;
}
.gx-branch-row-name {
  flex: 1;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
}
.gx-branch-match { color: var(--dsw-alias-label-primary, inherit); font-weight: 500; }

/* The Workspace switch reuses the branch popover's solid surface and metrics:
   the two sit in the same header and open the same way, so a second visual
   language would read as a different kind of control. */
.gx-workspace-panel {
  position: fixed;
  z-index: 1100;
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 320px;
  max-width: min(420px, 100vw - 32px);
  max-height: min(420px, calc(100vh - 24px));
  padding: 4px;
  box-sizing: border-box;
  overflow: hidden;
  border-radius: var(--dsw-radius-lg, 10px);
  background-color: var(--dsw-specific-sidebar-fill, var(--dsw-menu-surface-fill, #f8f9fa));
  background-color: rgb(from var(--dsw-specific-sidebar-fill, var(--dsw-menu-surface-fill, #f8f9fa)) r g b / 1);
  background-image: linear-gradient(
    180deg,
    color-mix(in srgb, var(--dsw-alias-label-primary, #000) 4%, transparent),
    transparent 42%
  );
  box-shadow:
    var(--dsw-elevation-prominent, 0 8px 24px color-mix(in srgb, var(--dsw-alias-label-primary, currentColor) 16%, transparent)),
    inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary, #fff) 6%, transparent);
  color: var(--dsw-alias-label-primary, inherit);
  font-size: calc(var(--gx-fs) * 0.9286);
  line-height: 1.45;
}
.gx-workspace-search {
  flex: none;
  width: 100%;
  height: calc(var(--gx-fs) * 2);
  padding: 4px 8px;
  box-sizing: border-box;
  border: 0;
  border-bottom: 1px solid var(--dsw-alias-border-l1, color-mix(in srgb, currentColor 10%, transparent));
  border-radius: 0;
  background: transparent;
  color: var(--dsw-alias-label-primary, inherit);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.9286);
  outline: none;
}
.gx-workspace-search::placeholder { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit)); }
.gx-workspace-search:focus-visible { border-bottom-color: var(--dsw-alias-link, var(--dsw-alias-state-business-primary, currentColor)); }
.gx-workspace-list { display: flex; flex-direction: column; gap: 0; min-width: 0; min-height: 0; overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; }
.gx-workspace-row {
  display: flex;
  flex-direction: column;
  gap: 1px;
  width: 100%;
  min-width: 0;
  padding: 5px 8px;
  box-sizing: border-box;
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
  color: var(--dsw-alias-label-primary, inherit);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.9286);
  text-align: left;
  cursor: pointer;
}
.gx-workspace-row:hover { background: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent)); }
/* The arrow-key cursor outlives the pointer leaving the row, so it reuses the
   hover wash instead of inventing a second selection colour. */
.gx-workspace-row[data-active="true"] { background: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent)); }
.gx-workspace-row:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary, currentColor); outline-offset: -2px; }
.gx-workspace-row[data-current="true"] .gx-workspace-row-title { color: var(--dsw-alias-brand-primary, inherit); }
.gx-workspace-row-title {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
}
.gx-workspace-row-path {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
  font-size: calc(var(--gx-fs-code) * 0.9091);
}
.gx-workspace-empty {
  padding: 8px;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
  font-size: calc(var(--gx-fs) * 0.8571);
}
.gx-workspace-failure {
  flex: none;
  padding: 4px 8px;
  color: var(--dsw-alias-state-error-primary, inherit);
  font-size: calc(var(--gx-fs) * 0.8571);
}
.gx-branch-tag {
  flex: none;
  padding: 0 6px;
  border: 1px solid color-mix(in srgb, currentColor 40%, transparent);
  border-radius: 999px;
  color: inherit;
  font-size: calc(var(--gx-fs) * 0.7143);
  line-height: calc(var(--gx-fs) * 1.0714);
  opacity: .85;
}
/* The automatic stash can leave changes parked when applying them back hit a
   conflict. This notice owns the top of the popover until it closes, and the
   git stderr summary wraps underneath instead of widening the panel. */
.gx-branch-warning {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: none;
  margin-bottom: 2px;
  padding: 5px 8px;
  border-radius: var(--dsw-radius-md, 8px);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, currentColor) 12%, transparent);
  color: var(--dsw-alias-state-warn-primary, currentColor);
  font-size: calc(var(--gx-fs) * 0.8571);
}
.gx-branch-warning-text { font-weight: 500; }
.gx-branch-warning-detail {
  word-break: break-word;
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
  font-size: var(--gx-fs-code);
}
.gx-branch-error {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  margin-bottom: 2px;
  padding: 5px 8px;
  border-radius: var(--dsw-radius-md, 8px);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary, currentColor) 12%, transparent);
  color: var(--dsw-alias-state-error-primary, currentColor);
  font-size: calc(var(--gx-fs) * 0.8571);
}
.gx-branch-error-text { flex: 1; min-width: 0; word-break: break-word; }
.gx-branch-retry {
  flex: none;
  padding: 1px 6px;
  border: 1px solid color-mix(in srgb, currentColor 45%, transparent);
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.7857);
  cursor: pointer;
}
.gx-branch-retry:hover { background: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 10%, transparent)); }
.gx-branch-hint { padding: 8px 9px; color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit)); font-size: calc(var(--gx-fs) * 0.8571); }
.gx-branch-nomatch { padding: 12px 9px; color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit)); font-size: calc(var(--gx-fs) * 0.8571); text-align: center; }


@media (max-width: 720px) {
  .gx-body { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(140px, 34%) minmax(0, 1fr); }
  /* Stacked columns have no horizontal split to resize, so the handle and any
     persisted width (this rule wins the cascade over the variable) both go
     inert. */
  .gx-pane-handle { display: none; }
  /* The collapsed rail follows the stack: a thin band above the reading
     column rather than a sliver beside it. */
  .gx-body[data-sidebar="collapsed"] { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }
  .gx-sidebar-rail { flex-direction: row; padding: 2px 6px; }
  /* The author column leaves the row and the header together: dropping it from
     one template only would shift every later label off its cells. */
  .gx-author, .gx-colhead-author { display: none; }
  .gx-row, .gx-colhead {
    grid-template-columns: var(--gx-col-graph, 16px) minmax(140px, 1fr) var(--gx-col-time, 84px) var(--gx-col-hash, 68px);
  }
}
`;function br(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${yr}"]`)!==null)return()=>{};let n=e.createElement("style");return n.dataset.dshStyle=yr,n.textContent=Oi,e.head.appendChild(n),()=>{n.remove()}}var vr="lionad.git",_i="@",on=60;function zi(e){let t=e.replace(/\s+/gu," ").trim();if(t.length<=on)return t;let n=t.slice(0,on),r=n.lastIndexOf(" ");return`${(r>on*.75?n.slice(0,r):n).trimEnd()}\u2026`}function Bi(e){if(!Number.isFinite(e))return"";let t=new Date(e*1e3);if(Number.isNaN(t.getTime()))return"";let n=r=>String(r).padStart(2,"0");return`${String(t.getFullYear())}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function wr(e){let n=[e.subject===""?`[git commit ${e.hash}]`:`[git commit ${e.hash}] ${e.subject}`],r=e.refs.filter(o=>o.trim()!=="").join(", ");return r!==""&&n.push(r),e.author!==""&&n.push(e.author),e.date!==""&&n.push(e.date),n.join(" \xB7 ")}function $i(e,t,n){return{hash:e.hash,subject:zi(e.subject),refs:n.filter(r=>r.trim()!==""),author:e.author,date:Bi(e.time),short:t}}function kr(e,t,n=[]){let r=$i(e,t,n);return{kind:"git.commit",id:e.hash,label:r.subject===""?t:`${t} ${r.subject}`,clipboardText:`[git commit ${t}]`,modelText:wr(r),ref:JSON.stringify(r)}}function Ki(e){let t;try{t=JSON.parse(e)}catch{return`[git commit ${e}]`}if(t===null||typeof t!="object")return`[git commit ${e}]`;let n=t;return typeof n.hash!="string"||n.hash===""?`[git commit ${e}]`:wr({hash:n.hash,subject:typeof n.subject=="string"?n.subject:"",refs:Array.isArray(n.refs)?n.refs.filter(r=>typeof r=="string"):[],author:typeof n.author=="string"?n.author:"",date:typeof n.date=="string"?n.date:"",short:typeof n.short=="string"?n.short:""})}function Vi(e){try{let t=JSON.parse(e);if(typeof t.short=="string"&&t.short!=="")return`[git commit ${t.short}]`}catch{}return`[git commit ${e}]`}function Cr(e,t){let n={source:vr,ref:t.ref,label:t.label,clipboardText:t.clipboardText,appearance:"session"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(n,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(n,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(t.clipboardText,r)?"text":"failed"}function Sr(e){return e.sessionId===void 0?{enabled:!1,reasonKey:"reference.disabled.noSession"}:e.hasComposer?e.sourceAvailable?e.phase!==void 0&&e.phase!=="plain"?{enabled:!1,reasonKey:"reference.disabled.busy"}:{enabled:!0}:{enabled:!1,reasonKey:"reference.disabled.noSource"}:{enabled:!1,reasonKey:"reference.disabled.noComposer"}}function Rr(e){if(e===null||typeof e!="object")return{};let t=e,n=t.views,r=n?.open,o=t.openView,i=t.viewFocus,s=i?.request,c=i?.take,m=t.openViewOrSwitch,d=t.currentSessionId;return{openView:typeof r=="function"?(f,h,a)=>r.call(n,f,h,a)===!0:typeof o=="function"?(f,h,a)=>o.call(t,h,a):void 0,requestFocus:typeof s=="function"?(f,h)=>{s.call(i,f,h)}:void 0,takeFocus:typeof c=="function"?f=>{c.call(i,f)}:void 0,openViewOrSwitch:typeof m=="function"?(f,h)=>m.call(t,f,h):void 0,currentSessionId:typeof d=="function"?()=>d.call(t):void 0}}function qi(e){if(e===null||typeof e!="object")return;let t=e;if(typeof t.id=="string"&&t.id!=="")return t.id;if(typeof t.sessionId=="string"&&t.sessionId!=="")return t.sessionId}function ji(e){let t;try{t=JSON.parse(e)}catch{return}if(t===null||typeof t!="object")return;let n=t.hash;if(typeof n!="string")return;let r=n.trim().toLowerCase();return/^[0-9a-f]{4,64}$/u.test(r)?r:void 0}function Ui(e,t,n){let r=ji(n);if(r===void 0||t===void 0||t==="")return!1;let o=e.currentSessionId?.();if(o!==void 0&&o!==t)return!1;let i=`commit:${r}`;return e.openView?.(t,Re,i)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(Re,i),e.openViewOrSwitch?.(Re)?.opened===!0?!0:(e.takeFocus?.(Re),!1)):e.openViewOrSwitch?.(Re,i)?.focused===!0}function Ji(e=()=>({})){return{trigger:_i,name:vr,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Vi,async serialize(t){return Ki(t)}},openReference(t,n){let r=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=qi(t)??o.currentSessionId?.();return Ui(o,i,r)}catch{return!1}}}}function Xi(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function Tr(e,t){let n=Ji(t),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],s=>{s.effect(()=>(r=s.inputTriggers.registerSource(n),o),"dsh-git-explorer: commit reference source")}),i}catch{}try{let s=e.get?.("inputTriggers");if(Xi(s))return r=s.registerSource(n),i}catch{}return i}var x=require("react");var ae=require("react");function Mr(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.files.filter(s=>s.path.toLowerCase().includes(n));i.length>0&&r.push({dir:o.dir,files:i})}return r}var ee=require("react/jsx-runtime");function je(e){return e.kind==="group"?`group:${e.dir}`:`file:${e.file.path}`}function Yi(e){let t=[];for(let n of e){t.push({kind:"group",dir:n.dir,count:n.files.length});for(let r of n.files)t.push({kind:"file",file:r})}return t}function Qi(e){if(e===null)return;let t=e.ownerDocument;if(e.contains(t.activeElement))return;let n=e.querySelector('button.gx-file[data-directory="false"]');n!==null&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function Zi(e,t){if(e===null||t<0)return;let n=e.querySelectorAll(".gx-file, .gx-group-head")[t];n!==void 0&&(n.tagName==="BUTTON"?n.focus({preventScroll:!0}):e.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function ea({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,ee.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,ee.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}function Er({groups:e,stats:t,t:n,onOpen:r,claimFocus:o,onFocusClaimed:i,memory:s,actions:c}){let m=(0,ae.useRef)(null),d=(0,ae.useRef)(null),[f,h]=(0,ae.useState)(()=>s?.query??""),a=(0,ae.useMemo)(()=>Mr(e,f),[e,f]),g=(0,ae.useMemo)(()=>Yi(a),[a]),b=(0,ae.useMemo)(()=>g.map(je),[g]),O=e.reduce((p,D)=>p+D.files.length,0),N=(0,ae.useMemo)(()=>a.reduce((p,D)=>p+D.files.length,0),[a]),M=f.trim()!=="",[S,I]=(0,ae.useState)(()=>s?.cursor),E=(0,ae.useMemo)(()=>S===void 0?-1:b.indexOf(S),[S,b]),te=(0,ae.useCallback)(p=>{s!==void 0&&(p===void 0?delete s.cursor:s.cursor=p),I(p)},[s]),se=(0,ae.useRef)(0);(0,ae.useEffect)(()=>{E>=0&&(se.current=E)},[E]);let U=(0,ae.useRef)(g);U.current=g;let K=(0,ae.useRef)(!1);(0,ae.useEffect)(()=>{if(!o||K.current)return;if(K.current=!0,i(),E>=0){Zi(d.current,E);return}Qi(m.current);let p=U.current.find(D=>D.kind==="file");p!==void 0&&te(je(p))},[o,E,i]);let C=(0,ae.useRef)(s?.scrollTop);(0,ae.useEffect)(()=>{let p=d.current,D=C.current;p===null||D===void 0||(C.current=void 0,p.scrollTop=D)},[]),(0,ae.useEffect)(()=>{if(S===void 0||E>=0||g.length===0)return;let p=g[Math.min(se.current,g.length-1)];p!==void 0&&te(je(p))},[E,S,g]);let W=(0,ae.useCallback)(p=>{let D=b[p];D!==void 0&&(te(D),d.current?.focus({preventScroll:!0}))},[b]);(0,ae.useEffect)(()=>{if(E<0)return;d.current?.querySelector('[data-cursor="true"]')?.scrollIntoView?.({block:"nearest"})},[E,S]);let le=(0,ae.useCallback)(p=>{let D=Ct({key:p.key,composing:p.nativeEvent.isComposing,alt:p.altKey,ctrl:p.ctrlKey,meta:p.metaKey,shift:p.shiftKey});if(D===null)return;if(p.preventDefault(),D==="activate"){let F=E<0?void 0:g[E];F?.kind==="file"&&!F.file.isDirectory&&r(F.file.path,1);return}let V=d.current?.clientHeight??480,xe=d.current?.querySelector(".gx-file, .gx-group-head")?.getBoundingClientRect().height??26,T=St(E<0?void 0:E,D,g.length,kt(V,xe));T!==void 0&&W(T)},[E,W,r,g]);return(0,ee.jsxs)("section",{ref:m,className:"gx-pane","data-testid":"git-changes",children:[(0,ee.jsxs)("header",{className:"gx-pane-head",children:[(0,ee.jsx)("span",{children:n("changes.title")}),(0,ee.jsx)("span",{className:"gx-count",children:M?`${String(N)} / ${String(O)}`:O}),(0,ee.jsx)("span",{className:"gx-spacer"}),(0,ee.jsx)("input",{className:"gx-filter",type:"search",value:f,spellCheck:!1,placeholder:n("changes.filter"),"aria-label":n("changes.filter"),"data-testid":"gx-changes-filter",onChange:p=>{let D=p.currentTarget.value;s!==void 0&&(D===""?delete s.query:s.query=D),h(D)}}),c===void 0?null:(0,ee.jsx)("span",{className:"gx-pane-actions",children:c})]}),(0,ee.jsx)("div",{className:"gx-scroll",ref:d,tabIndex:0,"data-testid":"git-changes-scroll","data-page-keys":"own",onKeyDown:le,onScroll:p=>{s!==void 0&&(s.scrollTop=p.currentTarget.scrollTop)},children:O===0?(0,ee.jsx)("div",{className:"gx-empty gx-empty-inline",children:(0,ee.jsx)("strong",{children:n("changes.empty")})}):g.length===0?(0,ee.jsx)("div",{className:"gx-empty gx-empty-inline","data-testid":"git-changes-no-match",children:(0,ee.jsx)("strong",{children:n("changes.noMatch")})}):g.map(p=>p.kind==="group"?(0,ee.jsxs)("div",{className:"gx-group-head","data-cursor":je(p)===S?"true":"false",children:[(0,ee.jsx)("span",{className:"gx-group-dir",children:p.dir===""?n("changes.root"):p.dir}),(0,ee.jsx)("span",{className:"gx-count",children:p.count})]},je(p)):(0,ee.jsxs)("button",{type:"button",className:"gx-file","data-status":p.file.status,"data-directory":p.file.isDirectory?"true":"false","data-renamed":p.file.origPath===void 0?"false":"true","data-cursor":je(p)===S?"true":"false","data-testid":"git-change-file",title:p.file.isDirectory?`${n(`status.${p.file.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${p.file.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{te(je(p)),d.current?.focus({preventScroll:!0}),p.file.isDirectory||r(p.file.path,1)},children:[(0,ee.jsx)("span",{className:"gx-badge","data-status":p.file.status,children:Ze(p.file.status)}),(0,ee.jsxs)("span",{className:"gx-file-name",children:[Fe(p.file.path),p.file.origPath===void 0?null:(0,ee.jsx)("span",{className:"gx-file-orig",children:Fe(p.file.origPath)})]}),(0,ee.jsx)("span",{className:"gx-file-stats",children:(0,ee.jsx)(ea,{stat:t.get(p.file.path)})})]},je(p)))})]})}var re=require("react"),Pr=require("react-dom");var k=require("react/jsx-runtime"),ta=200,na=40,ra=24,oa=7;function ia({additions:e,deletions:t}){return e===null&&t===null?(0,k.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("span",{className:"gx-add",children:`+${String(e??0)}`}),(0,k.jsx)("span",{className:"gx-del",children:`-${String(t??0)}`})]})}function aa(e,t,n){return e==="too-large"?n("preview.tooLarge"):e==="not-found"?n("preview.notFound"):t===""?n("preview.unavailable"):t}function sa({preview:e,t,textRef:n}){if(e.kind==="loading")return(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.loading")});if(e.kind==="unavailable")return(0,k.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,k.jsx)("strong",{children:t("preview.unavailable")}),(0,k.jsx)("span",{className:"gx-preview-note",children:e.message})]});let{page:r}=e;return r.kind==="binary"||r.kind==="submodule"?(0,k.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,k.jsx)("strong",{children:t("preview.unavailable")}),(0,k.jsx)("span",{className:"gx-preview-note",children:r.kind==="binary"?t("preview.binary"):`${t("preview.submodule")} \xB7 ${r.revision.slice(0,12)}`})]}):(0,k.jsxs)(k.Fragment,{children:[r.text===""?(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.empty")}):(0,k.jsx)("pre",{ref:n,className:"gx-preview-text",children:r.text}),r.source==="first-parent"?(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.deleted")}):null,r.eof?null:(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.truncated")})]})}function ca({preview:e,hash:t,t:n}){let r=(0,re.useRef)(null),o=(0,re.useRef)(null),[i,s]=(0,re.useState)(null),[c,m]=(0,re.useState)(!1);return(0,re.useLayoutEffect)(()=>{let d=r.current;if(d===null)return;let f=d.getBoundingClientRect();s(xr(e.anchor,{width:f.width,height:f.height},{width:window.innerWidth,height:window.innerHeight}));let h=o.current;m(h!==null&&h.scrollHeight>h.clientHeight+1)},[e]),typeof document>"u"?null:(0,Pr.createPortal)((0,k.jsxs)("div",{ref:r,className:"gx-preview","data-testid":"gx-preview-card","data-clipped":c?"true":"false",role:"tooltip",style:{position:"fixed",pointerEvents:"none",left:i?.left??0,top:i?.top??0,visibility:i===null?"hidden":"visible"},children:[(0,k.jsxs)("div",{className:"gx-preview-head",children:[(0,k.jsx)("span",{className:"gx-badge","data-status":e.file.status,title:n(`status.${e.file.status}`),children:Ze(e.file.status)}),(0,k.jsx)("span",{className:"gx-preview-name",title:e.file.path,children:Fe(e.file.path)}),(0,k.jsx)("span",{className:"gx-preview-rev",children:`${t.slice(0,oa)} \xB7 ${n("preview.revision")}`})]}),(0,k.jsx)("div",{className:"gx-preview-body",children:(0,k.jsx)(sa,{preview:e,t:n,textRef:o})})]}),document.body)}function Hr({sessionId:e,hash:t,remote:n,t:r,onSelect:o,onOpenFile:i,onCompareToHead:s,onReviewCommit:c,refs:m,inputActions:d,phase:f,sourceAvailable:h,onReference:a}){let[g,b]=(0,re.useState)({kind:"idle"}),[O,N]=(0,re.useState)(0),M=(0,re.useRef)(new Map),S=(0,re.useRef)(!1),[I,E]=(0,re.useState)({kind:"idle"}),te=(0,re.useRef)(gr(ra)),se=(0,re.useRef)(void 0),U=(0,re.useRef)(void 0),K=(0,re.useRef)(void 0),C=(0,re.useRef)(null),W=(0,re.useCallback)(()=>{se.current=void 0,U.current!==void 0&&(window.clearTimeout(U.current),U.current=void 0),K.current?.abort(),K.current=void 0,E(T=>T.kind==="idle"?T:{kind:"idle"})},[]),le=(0,re.useCallback)((T,F)=>{if(W(),t===void 0)return;let G=F.getBoundingClientRect(),X={left:G.left,top:G.top,right:G.right,bottom:G.bottom},q=fr(t,T.path);se.current=q,U.current=window.setTimeout(()=>{if(U.current=void 0,se.current!==q)return;let Te=te.current.get(q);if(Te!==void 0){E({kind:"ready",file:T,anchor:X,page:Te});return}if(e===void 0||n===void 0||typeof n.show!="function"){E({kind:"unavailable",file:T,anchor:X,message:r("preview.noService")});return}let H=new AbortController;K.current=H,E({kind:"loading",file:T,anchor:X}),Promise.resolve().then(()=>n.show({sessionId:e,hash:t,path:T.path,offset:1,limit:na},H.signal)).then(Y=>{if(H.signal.aborted||se.current!==q)return;let fe=Ae(Y);if(!fe.ok){E({kind:"unavailable",file:T,anchor:X,message:fe.message});return}let Pe=fe.result;if(!Pe.ok){E({kind:"unavailable",file:T,anchor:X,message:aa(Pe.error.code,Pe.error.message,r)});return}te.current.set(q,Pe.page),E({kind:"ready",file:T,anchor:X,page:Pe.page})}).catch(Y=>{H.signal.aborted||se.current!==q||E({kind:"unavailable",file:T,anchor:X,message:Ne(Y)})}).finally(()=>{K.current===H&&(K.current=void 0)})},ta)},[W,t,n,e,r]);(0,re.useEffect)(()=>{if(t===void 0){b({kind:"idle"});return}let T=M.current.get(t);if(T!==void 0){b({kind:"ready",detail:T});return}if(n===void 0||e===void 0){b({kind:"failed",message:r("state.noService.description")});return}let F=!0;return b({kind:"loading"}),Promise.resolve().then(()=>n.commit({sessionId:e,hash:t})).then(G=>{if(!F)return;let X=Ae(G);if(!X.ok){b({kind:"failed",message:X.message});return}let q=X.result;q.ok?(M.current.set(t,q.detail),b({kind:"ready",detail:q.detail})):b({kind:"failed",message:q.error.message===""?q.error.code:q.error.message})}).catch(G=>{F&&b({kind:"failed",message:Ne(G)})}),()=>{F=!1}},[t,n,e,O,r]),(0,re.useEffect)(()=>{if(I.kind==="idle")return;let T=F=>{F.key==="Escape"&&W()};return document.addEventListener("keydown",T),()=>document.removeEventListener("keydown",T)},[I.kind,W]),(0,re.useEffect)(()=>{let T=C.current;if(T===null)return;let F=()=>W();return T.addEventListener("scroll",F,{passive:!0}),()=>T.removeEventListener("scroll",F)},[W]),(0,re.useEffect)(()=>{W()},[t,O,e,n,W]),(0,re.useEffect)(()=>()=>{se.current=void 0,U.current!==void 0&&window.clearTimeout(U.current),K.current?.abort()},[]);let p=Tt(g.kind==="ready"?g.detail:{hash:t??"",parents:[],author:"",time:Math.floor(Date.now()/1e3),subject:""}),D=Sr({sessionId:e,hasComposer:d!==void 0&&typeof d.captureInsertion=="function",phase:f,sourceAvailable:h===!0}),V=D.enabled&&g.kind==="ready"&&a!==void 0,A=D.enabled?g.kind==="ready"?void 0:r("detail.empty"):r(D.reasonKey),xe=()=>{if(!(!V||S.current||g.kind!=="ready"||a===void 0)){S.current=!0;try{a(kr(g.detail,p.shortHash,m??[]))==="failed"&&window.console?.warn?.(`[dsh-git-explorer] ${r("reference.failed")}`)}finally{S.current=!1}}};return(0,k.jsxs)("section",{className:"gx-detail","data-testid":"git-detail",children:[(0,k.jsxs)("header",{className:"gx-detail-head",children:[(0,k.jsx)("span",{children:r("detail.title")}),t===void 0?null:(0,k.jsx)("span",{className:"gx-hash",children:p.shortHash}),(0,k.jsx)("span",{className:"gx-spacer",style:{flex:1}}),s===void 0||t===void 0?null:(0,k.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-compare-head",title:r("compare.hint"),onClick:()=>s(t),children:r("compare.action")}),c===void 0||t===void 0?null:(0,k.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-review-commit",title:r("review.hint"),onClick:()=>c(t),children:r("review.action")}),(0,k.jsx)("button",{type:"button",className:"gx-refbtn",disabled:!V,"aria-disabled":!V,title:A??r("reference.hint"),"data-testid":"gx-reference-commit",onClick:xe,children:r("reference.action")})]}),(0,k.jsx)("div",{className:"gx-detail-body",ref:C,children:g.kind==="idle"?(0,k.jsx)("div",{className:"gx-skeleton",children:r("detail.empty")}):g.kind==="loading"?(0,k.jsx)("div",{className:"gx-skeleton",children:r("history.detailLoading")}):g.kind==="failed"?(0,k.jsxs)("div",{className:"gx-empty gx-empty-inline",children:[(0,k.jsx)("strong",{children:r("detail.failed")}),(0,k.jsx)("span",{children:g.message}),(0,k.jsx)("button",{type:"button",className:"gx-btn",onClick:()=>N(T=>T+1),children:r("action.retry")})]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("div",{className:"gx-detail-subject",children:g.detail.subject}),(0,k.jsxs)("div",{className:"gx-detail-meta",children:[(0,k.jsx)("span",{className:"gx-author",children:g.detail.author}),(0,k.jsx)("span",{children:p.relative}),(0,k.jsx)("span",{title:new Date(g.detail.time*1e3).toLocaleString(),children:new Date(g.detail.time*1e3).toLocaleDateString()})]}),(0,k.jsxs)("div",{className:"gx-parents",children:[(0,k.jsx)("span",{className:"gx-parents-label",children:r("detail.parents")}),g.detail.parents.length===0?(0,k.jsx)("span",{className:"gx-parents-label",children:r("detail.noParents")}):g.detail.parents.map(T=>(0,k.jsx)("button",{type:"button",className:"gx-parent",title:T,onClick:()=>o(T),children:T.slice(0,7)},T))]}),g.detail.body===""?null:(0,k.jsx)("pre",{className:"gx-body-text",children:g.detail.body}),(0,k.jsxs)("div",{className:"gx-detail-files",children:[(0,k.jsx)("div",{className:"gx-detail-files-title",children:`${r("detail.files")} \xB7 ${String(g.detail.files.length)}`}),g.detail.files.length===0?(0,k.jsx)("div",{className:"gx-skeleton",children:r("detail.noFiles")}):tn(g.detail.files).map(T=>(0,k.jsxs)("div",{className:"gx-detail-group",children:[(0,k.jsx)("div",{className:"gx-detail-dir",children:T.dir===""?r("changes.root"):T.dir}),T.files.map(F=>(0,k.jsxs)("button",{type:"button",className:"gx-detail-file","data-testid":"gx-detail-file",title:F.path,onClick:()=>i?.(F.path),onMouseEnter:G=>le(F,G.currentTarget),onMouseLeave:W,children:[(0,k.jsx)("span",{className:"gx-badge","data-status":F.status,children:Ze(F.status)}),(0,k.jsxs)("span",{className:"gx-file-name",children:[Fe(F.path),F.origPath===void 0?null:(0,k.jsx)("span",{className:"gx-file-orig",children:Fe(F.origPath)})]}),(0,k.jsx)("span",{className:"gx-file-stats",children:(0,k.jsx)(ia,{additions:F.additions,deletions:F.deletions})})]},F.path))]},T.dir===""?".":T.dir))]})]})}),I.kind==="idle"?null:(0,k.jsx)(ca,{preview:I,hash:t??"",t:r})]})}var oe=require("react/jsx-runtime");function la(e,t){let n=0,r=0,o=0;for(let i of e)for(let s of i.files){let c=t.get(s.path);c!==void 0&&(n+=c.additions??0,r+=c.deletions??0,o+=1)}return{additions:n,deletions:r,counted:o}}function Lr({groups:e,stats:t,t:n,onOpen:r}){let o=e.reduce((s,c)=>s+c.files.length,0),i=la(e,t);return(0,oe.jsxs)("section",{className:"gx-detail","data-testid":"git-working-tree",children:[(0,oe.jsxs)("header",{className:"gx-detail-head",children:[(0,oe.jsx)("strong",{className:"gx-detail-subject",children:n("uncommitted.title")}),(0,oe.jsx)("span",{className:"gx-count",children:`${String(o)} ${n("uncommitted.files")}`}),(0,oe.jsx)("span",{className:"gx-spacer"}),i.counted===0?null:(0,oe.jsxs)("span",{className:"gx-detail-stats",children:[(0,oe.jsx)("span",{className:"gx-add",children:`+${String(i.additions)}`}),(0,oe.jsx)("span",{className:"gx-del",children:`-${String(i.deletions)}`})]})]}),(0,oe.jsx)("div",{className:"gx-detail-body","data-testid":"git-working-tree-body",children:e.map(s=>(0,oe.jsxs)("div",{className:"gx-detail-group",children:[(0,oe.jsxs)("div",{className:"gx-group-head",children:[(0,oe.jsx)("span",{className:"gx-group-dir",children:s.dir===""?n("changes.root"):s.dir}),(0,oe.jsx)("span",{className:"gx-count",children:s.files.length})]}),s.files.map(c=>(0,oe.jsxs)("button",{type:"button",className:"gx-file","data-status":c.status,"data-directory":c.isDirectory?"true":"false","data-testid":"git-change-file",title:c.isDirectory?`${n(`status.${c.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${c.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{c.isDirectory||r(c.path,1)},children:[(0,oe.jsx)("span",{className:"gx-badge","data-status":c.status,children:Ze(c.status)}),(0,oe.jsxs)("span",{className:"gx-file-name",children:[Fe(c.path),c.origPath===void 0?null:(0,oe.jsx)("span",{className:"gx-file-orig",children:Fe(c.origPath)})]}),(0,oe.jsx)("span",{className:"gx-file-stats",children:(0,oe.jsx)(da,{stat:t.get(c.path)})})]},c.path))]},s.dir))})]})}function da({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,oe.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,oe.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}var J=require("react");var ua=/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;function st(e){return ua.test(e)}function ma(e){let t=e.trim();return t===""?"nameRequired":t!==e||e==="HEAD"||e.startsWith("-")?"nameShape":e.startsWith("refs/")?"nameRefs":/\s/u.test(e)||e.includes("..")||e.includes("@{")?"nameShape":null}function Ar(e,t){return{kind:e,target:t,name:"",tagKind:"lightweight",message:"",phase:"editing",...e==="merge"?{noFastForward:!0}:{},...e==="reset"?{resetMode:"soft"}:{}}}function Nr(e,t){return e.phase==="submitting"?e:{...e,...t,issue:void 0,error:void 0,notice:void 0}}function pa(e,t,n,r){if(!st(e.target.hash))return{ok:!1,issue:"hashIncomplete"};if(e.kind==="checkout")return{ok:!0,request:{sessionId:t,operation:"checkout",hash:e.target.hash}};if(e.kind==="merge"||e.kind==="rebase")return fa(e,t,n);if(e.kind==="cherry-pick")return Ir(e,"cherry-pick",t);if(e.kind==="revert")return Ir(e,"revert",t);if(e.kind==="reset")return ha(e,t,n,r);let o=ma(e.name);return o!==null?{ok:!1,issue:o}:e.kind==="add-tag"?e.tagKind==="annotated"&&e.message.trim()===""?{ok:!1,issue:"messageRequired"}:{ok:!0,request:{sessionId:t,operation:"add-tag",hash:e.target.hash,name:e.name,kind:e.tagKind,...e.tagKind==="annotated"?{message:e.message}:{}}}:{ok:!0,request:{sessionId:t,operation:"create-branch",hash:e.target.hash,name:e.name,checkout:e.checkout===!0}}}function ha(e,t,n,r){let o=n!==void 0&&st(n)?{expectedHead:n}:{},i=e.resetMode??"soft",s=an(e,r);return s!==null?{ok:!1,issue:s}:i!=="hard"?{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,...o}}:{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,expectedBranch:r??"",...o}}}function an(e,t){return e.kind!=="reset"||(e.resetMode??"soft")!=="hard"?null:t==null||t===""||e.name===""?"branchConfirm":e.name!==t?"branchMismatch":null}function fa(e,t,n){let r=n!==void 0&&st(n)?{expectedHead:n}:{};return e.kind==="rebase"?{ok:!0,request:{sessionId:t,operation:"rebase",hash:e.target.hash,...r}}:{ok:!0,request:{sessionId:t,operation:"merge",hash:e.target.hash,noFastForward:e.noFastForward!==!1,...r}}}function Ir(e,t,n){let r=e.target.parents?.length??0;if(r<=1)return{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash}};let o=e.mainline;return o===void 0?{ok:!1,issue:"mainlineRequired"}:!Number.isInteger(o)||o<1||o>r?{ok:!1,issue:"mainlineRange"}:{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash,mainline:o}}}function Dr(e,t,n,r){if(e.phase!=="editing")return{state:e};let o=pa(e,t,n,r);return o.ok?{state:{...e,phase:"submitting",issue:void 0,error:void 0},request:o.request}:{state:{...e,issue:o.issue,error:void 0}}}function Pt(e,t){return{...e,phase:"editing",issue:void 0,error:t}}function Fr(e,t){return{...e,phase:"editing",issue:void 0,error:void 0,notice:t}}function Wr(e){if(!e.ok)return e.error.message===""?e.error.code:e.error.message}function Gr(e){if(!e.ok||e.outcome!=="partial")return;let t=e.conflictedPaths.join(", ");return t!==""?t:e.message===void 0?"":e.message}var ke="uncommitted",Ht={copyHash:"commit.copy.hash",copySubject:"commit.copy.subject"},we={checkout:"commit.action.checkout",addTag:"commit.action.addTag",createBranch:"commit.action.createBranch",cherryPick:"commit.action.cherryPick",revert:"commit.action.revert",merge:"commit.action.merge",rebase:"commit.action.rebase",reset:"commit.action.reset"};function sn(e){if(!(e===void 0||e.hash===ke))return e.parents!==void 0&&e.parents.length>1?{hash:e.hash,subject:e.subject,parents:e.parents}:{hash:e.hash,subject:e.subject}}function Or(e,t,n={}){if(e===void 0)return[];let r=[{id:Ht.copyHash,label:t("commit.menu.copyHash"),group:"copy"},{id:Ht.copySubject,label:t("commit.menu.copySubject"),group:"copy"}];if(n.canRun!==!0)return r;let o=[],i=!st(e.hash),s=i?t("commit.menu.disabled.hash"):void 0,c=(m,d,f="create")=>({id:m,label:d,group:f,...i?{disabled:!0,reason:s}:{}});return o.push(c(we.addTag,t("commit.menu.addTag"))),o.push(c(we.createBranch,t("commit.menu.createBranch"))),n.canCheckout===!0&&o.push(c(we.checkout,t("commit.menu.checkout"),"checkout")),n.canReplay===!0&&(o.push(c(we.cherryPick,t("commit.menu.cherryPick"),"replay")),o.push(c(we.revert,t("commit.menu.revert"),"replay"))),n.canIntegrate===!0&&(o.push(c(we.merge,t("commit.menu.merge"),"integrate")),o.push(c(we.rebase,t("commit.menu.rebase"),"integrate"))),n.canReset===!0&&o.push(c(we.reset,t("commit.menu.reset"),"reset")),o.push(...r),o}function _r(e){if(e===we.checkout)return"checkout";if(e===we.addTag)return"add-tag";if(e===we.createBranch)return"create-branch";if(e===we.cherryPick)return"cherry-pick";if(e===we.revert)return"revert";if(e===we.merge)return"merge";if(e===we.rebase)return"rebase";if(e===we.reset)return"reset"}function zr(e,t){if(t===Ht.copyHash)return e.hash;if(t===Ht.copySubject)return e.subject}function Br(e,t=40){if(e.length<=t)return e;let n=t-3,r=Math.ceil(n*.6),o=n-r;return`${e.slice(0,r)}...${e.slice(e.length-o)}`}var ct=require("react/jsx-runtime");function $r(e){return`var(--gx-lane-${String(Math.abs(e)%8)})`}function Kr({row:e,laneCount:t,height:n}){let r=Math.min(116,Math.max(36,t*12)),o=r/Math.max(1,t),i=m=>m*o+o/2,s=n/2,c=e.segments.map((m,d)=>{let f=i(m.from),h=i(m.to),a=m.kind==="pass"?`M ${String(f)} 0 L ${String(h)} ${String(n)}`:m.kind==="into"?`M ${String(f)} 0 C ${String(f)} ${String(n*.55)}, ${String(h)} ${String(n*.45)}, ${String(h)} ${String(s)}`:`M ${String(f)} ${String(s)} C ${String(f)} ${String(n*.55)}, ${String(h)} ${String(n*.45)}, ${String(h)} ${String(n)}`;return(0,ct.jsx)("path",{d:a,fill:"none",stroke:$r(m.color),strokeWidth:1.4,strokeLinecap:"round"},`${m.kind}-${String(m.from)}-${String(m.to)}-${String(d)}`)});return(0,ct.jsxs)("svg",{className:"gx-graph",width:r,height:n,viewBox:`0 0 ${String(r)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:[c,(0,ct.jsx)("circle",{cx:i(e.lane),cy:s,r:e.merge?4:3.2,fill:$r(e.color),stroke:"var(--gx-panel)",strokeWidth:1})]})}var cn="git-explorer.leftColumnWidth";function ln(e){return Math.min(560,Math.max(240,e))}function qr(e){if(e==null)return null;let t;try{t=e.getItem(cn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<240||n>560?null:n}function Lt(e,t){let n=Math.round(ln(t));if(e!=null)try{e.setItem(cn,String(n))}catch{}return n}function jr(e){if(e!=null)try{e.removeItem(cn)}catch{}}function lt(e,t){return Math.round(e)===Math.round(t)}var Vr=16;function Ur(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-Vr};case"ArrowRight":return{kind:"nudge",delta:Vr};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var dt=[{id:"time",min:56,max:160,fallback:84},{id:"author",min:56,max:200,fallback:96},{id:"hash",min:48,max:120,fallback:68}],un="git-explorer.historyColumns",Jr=16,We={time:84,author:96,hash:68};function Xr(e){return dt.find(n=>n.id===e)??{id:e,min:48,max:400,fallback:96}}function mn(e,t){let n=Xr(e);return Math.min(n.max,Math.max(n.min,t))}function dn(e,t){let n=e[t];if(typeof n!="number"||!Number.isFinite(n))return null;let r=Xr(t);return n<r.min||n>r.max?null:n}function ga(e){let t;try{t=JSON.parse(e)}catch{return null}return typeof t!="object"||t===null||Array.isArray(t)?null:t}function pn(e){if(e==null)return We;let t;try{t=e.getItem(un)}catch{return We}if(t===null)return We;let n=ga(t);return n===null?We:{time:dn(n,"time")??We.time,author:dn(n,"author")??We.author,hash:dn(n,"hash")??We.hash}}function xa(e,t){if(e==null)return;let n={};for(let r of dt){let o=t[r.id];o!==We[r.id]&&(n[r.id]=o)}try{Object.keys(n).length===0?e.removeItem(un):e.setItem(un,JSON.stringify(n))}catch{}}function It(e,t,n){let r=Math.round(mn(t,n)),o={...pn(e),[t]:r};return xa(e,o),o}function Yr(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-Jr};case"ArrowRight":return{kind:"nudge",delta:Jr};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}function Qr(e,t){return lt(e,t)}var P=require("react/jsx-runtime");var ya=12;function ba(e,t,n,r){if(e===void 0)return;if(e===ke)return n?0:void 0;let o=t.findIndex(i=>i.hash===e);return o<0?void 0:o+r}function hn(e){return Math.min(116,Math.max(36,e*12))}function va(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function Zr(e){return e.nativeEvent.isComposing?!1:e.key==="ContextMenu"?!e.altKey&&!e.ctrlKey&&!e.metaKey:e.key==="F10"&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey}function wa({commit:e,rowIndex:t,row:n,laneCount:r,rowHeight:o,top:i,selected:s,head:c,cursor:m,onSelect:d,onOpenMenu:f}){return(0,P.jsxs)("button",{type:"button",className:"gx-row",style:{top:i},"data-selected":s?"true":"false","data-head":c?"true":"false","data-cursor":m?"true":"false","data-row-index":String(t),"data-testid":"git-history-row",title:`${e.hash.slice(0,7)} ${e.subject}`,onClick:()=>d(e.hash),onContextMenu:h=>{f!==void 0&&(h.preventDefault(),h.stopPropagation(),f(h.clientX,h.clientY,h.currentTarget))},onKeyDown:h=>{if(f===void 0||!Zr(h))return;h.preventDefault(),h.stopPropagation();let a=h.currentTarget.getBoundingClientRect();f(a.left,a.bottom,h.currentTarget)},children:[n===void 0?(0,P.jsx)("span",{className:"gx-graph",style:{width:hn(r)}}):(0,P.jsx)(Kr,{row:n,laneCount:r,height:o}),(0,P.jsxs)("span",{className:"gx-subject",children:[(0,P.jsx)("span",{className:"gx-refs","data-testid":"git-history-refs",children:e.refs.map(h=>(0,P.jsxs)("span",{className:"gx-ref","data-kind":h.kind,children:[(0,P.jsx)("span",{className:"gx-ref-name",children:Br(h.name)}),(0,P.jsx)("span",{className:"gx-ref-tip",role:"tooltip",children:h.name})]},`${h.kind}:${h.name}`))}),(0,P.jsx)("span",{className:"gx-subject-text",children:e.subject})]}),(0,P.jsx)("span",{className:"gx-time",title:new Date(e.time*1e3).toLocaleString(),children:nn(e.time)}),(0,P.jsx)("span",{className:"gx-author",children:e.author}),(0,P.jsx)("span",{className:"gx-hash",children:e.hash.slice(0,7)})]})}function ka({summary:e,laneCount:t,rowHeight:n,top:r,selected:o,cursor:i,t:s,onSelect:c}){let m=hn(t),f=m/Math.max(1,t)/2,h=0,a=0,g=0;for(let b of e.groups)for(let O of b.files){let N=e.stats.get(O.path);N!==void 0&&(h+=N.additions??0,a+=N.deletions??0,g+=1)}return(0,P.jsxs)("button",{type:"button",className:"gx-row gx-uncommitted",style:{top:r},"data-selected":o?"true":"false","data-cursor":i?"true":"false","data-testid":"git-uncommitted-row",title:s("uncommitted.hint"),onClick:c,children:[(0,P.jsx)("svg",{className:"gx-graph",width:m,height:n,viewBox:`0 0 ${String(m)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:(0,P.jsx)("circle",{"data-testid":"git-uncommitted-node",cx:f,cy:n/2,r:3.6,fill:"none",stroke:"var(--gx-accent)",strokeWidth:1.6,"aria-hidden":"true"})}),(0,P.jsx)("span",{className:"gx-subject gx-uncommitted-label",children:(0,P.jsx)("span",{className:"gx-subject-text",children:`${s("uncommitted.label")} (${String(e.fileCount)})`})}),(0,P.jsx)("span",{className:"gx-time",children:g===0?null:(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)("span",{className:"gx-add",children:`+${String(h)}`})," ",(0,P.jsx)("span",{className:"gx-del",children:`-${String(a)}`})]})}),(0,P.jsx)("span",{className:"gx-author"}),(0,P.jsx)("span",{className:"gx-hash"})]})}var Ca=[{id:"graph",key:"history.col.graph"},{id:"subject",key:"history.col.subject"},{id:"time",key:"history.col.time"},{id:"author",key:"history.col.author"},{id:"hash",key:"history.col.hash"}];function Sa({widths:e,gutter:t,t:n,onPointerDown:r,onPointerMove:o,onPointerEnd:i,onKeyDown:s,onReset:c}){let m=d=>dt.find(f=>f.id===d);return(0,P.jsx)("div",{className:"gx-colhead","data-testid":"git-history-colhead",style:{paddingRight:t===0?void 0:t},children:Ca.map(d=>{let f=d.id==="graph"||d.id==="subject"?void 0:m(d.id);return(0,P.jsxs)("span",{className:`gx-colhead-cell gx-colhead-${d.id}`,children:[(0,P.jsx)("span",{className:"gx-colhead-label",children:n(d.key)}),f===void 0?null:(0,P.jsx)("span",{className:"gx-col-handle",role:"separator","aria-orientation":"vertical","aria-label":`${n("history.col.resize")}: ${n(d.key)}`,"aria-valuemin":f.min,"aria-valuemax":f.max,"aria-valuenow":e[f.id],title:n("history.col.resizeHint"),tabIndex:0,"data-testid":`gx-col-handle-${f.id}`,onPointerDown:h=>r(f.id,h),onPointerMove:o,onPointerUp:i,onPointerCancel:i,onLostPointerCapture:i,onKeyDown:h=>s(f.id,h),onDoubleClick:()=>c(f.id)})]},d.id)})})}function eo(e){let{commits:t,graph:n,selectedHash:r,headHash:o,total:i,hasMore:s,loadingMore:c,loadError:m,searching:d,search:f,t:h,onSelect:a,onLoadMore:g,onSearch:b,onSelectUncommitted:O,onCommitMenu:N,memory:M}=e,S=(0,J.useRef)(null),[I,E]=(0,J.useState)(0),[te,se]=(0,J.useState)(0),U=(0,J.useRef)(!1),[K]=(0,J.useState)(()=>e.columnStorage===void 0?va():e.columnStorage),[C,W]=(0,J.useState)(()=>pn(K)),[le,p]=(0,J.useState)(0),D=On(ur),V=(0,J.useRef)(null),[A,xe]=(0,J.useState)(void 0),T=e.workingTree,F=T!==void 0&&T.fileCount>0,G=F?1:0,X=t.length+G,q=r===void 0?-1:r===ke?F?0:-1:t.findIndex(y=>y.hash===r)+(F?1:0),Te=A===void 0?void 0:A<G?ke:t[A-G]?.hash,H=(0,J.useRef)(void 0),Y=(0,J.useCallback)(y=>{if(M!==void 0){let w=y===void 0?void 0:y<G?ke:t[y-G]?.hash;w===void 0?delete M.cursor:M.cursor=w}xe(y)},[M,t,G]),fe=(0,J.useRef)(M?.cursor),Pe=(0,J.useRef)(M?.scrollTop);(0,J.useEffect)(()=>{if(fe.current===void 0)return;if(A!==void 0){fe.current=void 0;return}let y=ba(fe.current,t,F,G);y!==void 0&&(fe.current=void 0,Y(y))},[t,A,F,G]),(0,J.useEffect)(()=>{let y=S.current,w=Pe.current;y===null||w===void 0||(Pe.current=void 0,y.scrollTop=w,E(y.scrollTop))},[]),(0,J.useEffect)(()=>{let y=S.current;if(y===null)return;let w=()=>{se(y.clientHeight),p(Math.max(0,y.offsetWidth-y.clientWidth))};if(w(),typeof ResizeObserver>"u")return;let de=new ResizeObserver(w);return de.observe(y),()=>de.disconnect()},[t.length]),(0,J.useEffect)(()=>{c||(U.current=!1)},[c]);let Ce=(0,J.useCallback)(()=>{!s||c||U.current||(U.current=!0,g())},[s,c,g]),He=y=>{let w=y.currentTarget;E(w.scrollTop),M!==void 0&&(M.scrollTop=w.scrollTop),w.scrollTop+w.clientHeight>=w.scrollHeight-160&&Ce()};(0,J.useEffect)(()=>{let y=Te;if(y===void 0)return;let w=y===ke?F?0:-1:t.findIndex(de=>de.hash===y)+G;w!==A&&w>=0?Y(w):w<0&&Y(void 0)},[t,A,Te,F,G]),(0,J.useEffect)(()=>{let y=H.current!==r;H.current=r,!(!y||A===void 0||r===void 0)&&q>=0&&q!==A&&Y(q)},[r,t,A,q]),(0,J.useEffect)(()=>{if(A===void 0)return;let y=S.current;if(y===null)return;let w=mr({scrollTop:y.scrollTop,viewport:y.clientHeight===0?480:y.clientHeight,rowHeight:D,index:A,rowCount:X});w!==y.scrollTop&&(y.scrollTop=w,E(w),M!==void 0&&(M.scrollTop=w))},[A,X,D,M]),(0,J.useEffect)(()=>{if(A===void 0)return;let y=A-G;y<0||!or(y,t.length,ya)||Ce()},[A,t.length,Ce,G]);let ue=(0,J.useCallback)(y=>{if(N!==void 0&&Zr(y)){let be=A??(q>=0?q:void 0);if(be===void 0||be<G)return;let ze=t[be-G];if(ze===void 0)return;let Le=sn(ze);if(Le===void 0)return;y.preventDefault(),Y(be);let Ie=S.current?.querySelector(`[data-testid="git-history-row"][data-row-index="${String(be)}"]`),Ye=Ie?.getBoundingClientRect();N(Le,{x:Ye?.left??0,y:Ye?.bottom??0},Ie??y.currentTarget);return}let w=Ct({key:y.key,composing:y.nativeEvent.isComposing,alt:y.altKey,ctrl:y.ctrlKey,meta:y.metaKey,shift:y.shiftKey});if(w===null)return;y.preventDefault();let de=A??(q>=0?q:void 0),me=St(de,w,X,kt(te===0?480:te,D));if(me===void 0)return;if(Y(me),me===0&&F){O?.();return}let ye=t[me-G];ye!==void 0&&a(ye.hash)},[t,A,F,te,N,a,O,X,D,G,q]),Je=Et(Array.from({length:X},(y,w)=>w),{scrollTop:I,height:te===0?480:te,rowHeight:D}),Oe=Math.max(1,hr(n)),tt=(0,J.useCallback)((y,w)=>{if(!(w.button!==0||V.current!==null)){w.preventDefault(),w.stopPropagation();try{w.currentTarget.setPointerCapture(w.pointerId)}catch{return}V.current={pointerId:w.pointerId,startX:w.clientX,baseWidth:C[y],restWidth:C[y],id:y},document.body.classList.add("gx-col-resizing")}},[C]),Xe=(0,J.useCallback)(y=>{let w=V.current;if(w===null||w.pointerId!==y.pointerId)return;let de=mn(w.id,w.baseWidth+y.clientX-w.startX);W(me=>({...me,[w.id]:de}))},[]),nt=(0,J.useCallback)(y=>{let w=V.current;if(w===null||w.pointerId!==y.pointerId)return;V.current=null,document.body.classList.remove("gx-col-resizing");try{y.currentTarget.releasePointerCapture(y.pointerId)}catch{}let de=w.baseWidth+y.clientX-w.startX;if(Qr(de,w.baseWidth)){W(me=>({...me,[w.id]:w.restWidth}));return}W(It(K,w.id,de))},[K]),_=(0,J.useCallback)(y=>{W(It(K,y,We[y]))},[K]),B=(0,J.useCallback)((y,w)=>{if(w.nativeEvent.isComposing)return;let de=Yr(w.key,w.altKey||w.ctrlKey||w.metaKey||w.shiftKey);if(de===null)return;if(w.preventDefault(),w.stopPropagation(),de.kind==="reset"){_(y);return}let me=dt.find(be=>be.id===y);if(me===void 0)return;let ye=de.kind==="nudge"?C[y]+de.delta:de.kind==="min"?me.min:me.max;W(It(K,y,ye))},[_,K,C]),ce=(0,J.useMemo)(()=>({"--gx-col-graph":`${String(hn(Oe))}px`,"--gx-col-time":`${String(C.time)}px`,"--gx-col-author":`${String(C.author)}px`,"--gx-col-hash":`${String(C.hash)}px`,"--gx-row-h":`${String(D)}px`}),[Oe,D,C]),Se=f.trim()!=="",rt=Se?h("history.noMatch"):e.emptyTitle??h("history.empty"),_e=Se?void 0:e.emptyDescription;return(0,P.jsxs)("section",{className:"gx-pane","data-testid":"git-history",style:ce,children:[(0,P.jsxs)("header",{className:"gx-pane-head",children:[(0,P.jsx)("span",{children:h("history.title")}),(0,P.jsx)("span",{className:"gx-count",children:`${String(t.length)} / ${String(i)}`}),(0,P.jsx)("span",{className:"gx-spacer"}),(0,P.jsx)("input",{className:"gx-filter",type:"search",value:f,spellCheck:!1,placeholder:h("history.search"),"aria-label":h("history.search"),"data-testid":"gx-history-search",onChange:y=>b(y.currentTarget.value)})]}),t.length===0&&!(F&&!Se)?(0,P.jsxs)("div",{className:"gx-empty",children:[(0,P.jsx)("strong",{children:rt}),_e===void 0?null:(0,P.jsx)("span",{children:_e}),e.onRetry===void 0?null:(0,P.jsx)("button",{type:"button",className:"gx-btn",onClick:e.onRetry,children:e.retryLabel??h("action.retry")})]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Sa,{widths:C,gutter:le,t:h,onPointerDown:tt,onPointerMove:Xe,onPointerEnd:nt,onKeyDown:B,onReset:_}),(0,P.jsx)("div",{className:"gx-scroll",ref:S,tabIndex:0,"data-testid":"git-history-scroll","data-page-keys":"own",onScroll:He,onKeyDown:ue,children:(0,P.jsx)("div",{className:"gx-vlist",style:{height:X*D},children:Je.rows.map(y=>{let w=y*D;if(y===0&&F&&T!==void 0)return(0,P.jsx)(ka,{summary:T,laneCount:Oe,rowHeight:D,top:w,selected:r===ke,cursor:A===0,t:h,onSelect:()=>{Y(0),O?.()}},"uncommitted");let de=y-G,me=t[de];return me===void 0?null:(0,P.jsx)(wa,{commit:me,rowIndex:y,row:n[de],laneCount:Oe,rowHeight:D,top:w,selected:me.hash===r,head:me.hash===o,cursor:y===A,onSelect:ye=>{Y(y),a(ye)},onOpenMenu:N===void 0?void 0:(ye,be,ze)=>{let Le=sn(me);Le!==void 0&&(Y(y),N(Le,{x:ye,y:be},ze))}},me.hash)})})})]}),(0,P.jsxs)("footer",{className:"gx-loadbar",children:[(0,P.jsx)("span",{children:`${h("history.loaded")} ${String(t.length)}`}),m===void 0?null:(0,P.jsx)("span",{className:"gx-del",children:m}),d?(0,P.jsx)("span",{className:"gx-search-status",children:h("history.searching")}):null,(0,P.jsx)("span",{className:"gx-spacer"}),s?(0,P.jsx)("button",{type:"button",className:"gx-linkbtn",disabled:c,onClick:Ce,children:h(c?"history.loading":"history.loadMore")}):(0,P.jsx)("span",{children:t.length===0?"":h("history.noMore")})]})]})}var Ge=require("react");var v=require("react/jsx-runtime"),Ra={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},Ta={position:"fixed",zIndex:61,width:"min(320px, calc(100vw - 16px))",padding:12,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 12px 32px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},Ue={display:"flex",flexDirection:"column",gap:4,marginTop:10},At={width:"100%",boxSizing:"border-box",padding:"5px 8px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit"},Ma={display:"flex",gap:8,marginTop:12,justifyContent:"flex-end"},to={padding:"4px 12px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit",cursor:"pointer"};function Ea(e){return e.slice(0,7)}function fn(e,t){return t(`commit.action.error.${e}`)}function Pa(e,t){return t(e==="add-tag"?"commit.action.addTag.title":e==="create-branch"?"commit.action.createBranch.title":e==="cherry-pick"?"commit.action.cherryPick.title":e==="revert"?"commit.action.revert.title":e==="merge"?"commit.action.merge.title":e==="rebase"?"commit.action.rebase.title":e==="reset"?"commit.action.reset.title":"commit.action.checkout.title")}function Ha(e,t,n){return e.kind==="checkout"?n(t?"commit.action.checkout.submitting":"commit.action.checkout.submit"):e.kind==="cherry-pick"?n(t?"commit.action.cherryPick.submitting":"commit.action.cherryPick.submit"):e.kind==="revert"?n(t?"commit.action.revert.submitting":"commit.action.revert.submit"):e.kind==="merge"?n(t?"commit.action.merge.submitting":"commit.action.merge.submit"):e.kind==="rebase"?n(t?"commit.action.rebase.submitting":"commit.action.rebase.submit"):e.kind==="reset"?n(t?"commit.action.reset.submitting":"commit.action.reset.submit"):e.kind==="create-branch"&&e.checkout===!0?n("commit.action.createBranch.submitCheckedOut"):n(t?"commit.action.submitting":"commit.action.submit")}function gn({value:e,checked:t,label:n,hint:r,disabled:o,onPick:i}){return(0,v.jsxs)("label",{style:{display:"flex",alignItems:"flex-start",gap:6,marginTop:6},children:[(0,v.jsx)("input",{type:"radio",name:"gx-commit-action-reset-mode",value:e,checked:t,disabled:o,onChange:()=>i(e),autoFocus:e==="soft","data-testid":`gx-commit-action-reset-${e}`}),(0,v.jsxs)("span",{children:[(0,v.jsx)("span",{style:{display:"block"},children:n}),(0,v.jsx)("span",{style:{display:"block",opacity:.7},children:r})]})]})}function no({value:e,checked:t,label:n,onPick:r}){return(0,v.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[(0,v.jsx)("input",{type:"radio",name:"gx-commit-action-tag-kind",value:e,checked:t,onChange:()=>r(e),"data-testid":`gx-commit-action-tag-kind-${e}`}),n]})}function ro({state:e,anchor:t,t:n,onEdit:r,onSubmit:o,onClose:i,returnFocus:s,branch:c}){let m=(0,Ge.useRef)(null),d=(0,Ge.useRef)(s);d.current=s;let[f,h]=(0,Ge.useState)({left:t.x,top:t.y}),a=e.phase==="submitting",g=(0,Ge.useRef)(i);g.current=i,(0,Ge.useEffect)(()=>{let C=m.current;if(C===null)return;let W=8,le=Math.min(Math.max(t.x,W),Math.max(W,window.innerWidth-C.offsetWidth-W)),p=Math.min(Math.max(t.y,W),Math.max(W,window.innerHeight-C.offsetHeight-W));h({left:le,top:p})},[t.x,t.y]),(0,Ge.useEffect)(()=>{let C=le=>{a||le.target instanceof Node&&m.current?.contains(le.target)!==!0&&g.current()},W=le=>{le.key!=="Escape"||le.isComposing||a||(le.preventDefault(),le.stopPropagation(),g.current())};return document.addEventListener("pointerdown",C),document.addEventListener("keydown",W,!0),()=>{document.removeEventListener("pointerdown",C),document.removeEventListener("keydown",W,!0)}},[a]),(0,Ge.useEffect)(()=>()=>{d.current()?.focus({preventScroll:!0})},[]);let b=Pa(e.kind,n),O=e.error??(e.issue===void 0?void 0:fn(e.issue,n)),N=e.kind==="create-branch"&&e.checkout===!0,M=e.kind==="cherry-pick"||e.kind==="revert"?e.target.parents?.length??0:0,S=M>1&&e.mainline===void 0,I=e.resetMode??"soft",E=an(e,c),te=e.kind==="reset"&&c==null,se=C=>{C.preventDefault(),a||o()},U=(0,v.jsx)("div",{ref:m,className:"gx-commit-action",role:"dialog","aria-label":b,"data-testid":"gx-commit-action",style:{...Ra,...Ta,...f},children:(0,v.jsxs)("form",{onSubmit:se,noValidate:!0,children:[(0,v.jsx)("strong",{style:{display:"block"},children:b}),(0,v.jsx)("span",{style:{display:"block",marginTop:2,opacity:.7,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},title:`${e.target.hash} ${e.target.subject}`,children:`${Ea(e.target.hash)} ${e.target.subject}`}),e.kind==="checkout"?(0,v.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.checkout.hint")}):e.kind==="cherry-pick"||e.kind==="revert"?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:e.kind==="cherry-pick"?n("commit.action.cherryPick.hint"):n("commit.action.revert.hint")}),M>1?(0,v.jsxs)("label",{style:Ue,children:[(0,v.jsx)("span",{children:n("commit.action.mainline")}),(0,v.jsxs)("select",{"data-testid":"gx-commit-action-mainline",style:At,value:e.mainline===void 0?"":String(e.mainline),disabled:a,autoFocus:!0,onChange:C=>{let W=C.currentTarget.value;W!==""&&r({mainline:Number(W)})},children:[(0,v.jsx)("option",{value:"",disabled:!0,children:n("commit.action.mainlinePlaceholder")}),Array.from({length:M},(C,W)=>W+1).map(C=>(0,v.jsx)("option",{value:C,children:C},C))]}),S?(0,v.jsx)("span",{"data-testid":"gx-commit-action-mainline-hint",style:{opacity:.7},children:fn("mainlineRequired",n)}):null]}):null]}):e.kind==="merge"?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.merge.hint")}),(0,v.jsxs)("label",{style:{...Ue,flexDirection:"row",alignItems:"center",gap:6},children:[(0,v.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-no-ff",checked:e.noFastForward!==!1,disabled:a,onChange:C=>r({noFastForward:C.currentTarget.checked}),autoFocus:!0}),(0,v.jsx)("span",{children:n("commit.action.merge.noFastForward")})]})]}):e.kind==="rebase"?(0,v.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.rebase.hint")}):e.kind==="reset"?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.hint")}),te?(0,v.jsx)("p",{"data-testid":"gx-commit-action-reset-detached",style:{margin:"6px 0 0",opacity:.85},children:n("commit.action.reset.detached")}):null,(0,v.jsxs)("fieldset",{style:{...Ue,border:0,padding:0},children:[(0,v.jsx)("legend",{style:{padding:0},children:n("commit.action.reset.mode")}),(0,v.jsx)(gn,{value:"soft",checked:I==="soft",label:n("commit.action.reset.soft"),hint:n("commit.action.reset.softHint"),disabled:a,onPick:C=>r({resetMode:C})}),(0,v.jsx)(gn,{value:"mixed",checked:I==="mixed",label:n("commit.action.reset.mixed"),hint:n("commit.action.reset.mixedHint"),disabled:a,onPick:C=>r({resetMode:C})}),(0,v.jsx)(gn,{value:"hard",checked:I==="hard",label:n("commit.action.reset.hard"),hint:n("commit.action.reset.hardHint"),disabled:a,onPick:C=>r({resetMode:C})})]}),I==="hard"?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.branchHint")}),(0,v.jsxs)("label",{style:Ue,children:[(0,v.jsx)("span",{children:n("commit.action.reset.branchLabel")}),(0,v.jsx)("input",{"data-testid":"gx-commit-action-name",style:At,value:e.name,placeholder:c??"",spellCheck:!1,autoComplete:"off",disabled:a,onChange:C=>r({name:C.currentTarget.value}),autoFocus:!0})]})]}):null,E===null||e.name===""?null:(0,v.jsx)("div",{"data-testid":"gx-commit-action-reset-warning",style:{marginTop:8,color:"var(--dsw-alias-label-warning, #a15c00)"},children:fn(E,n)})]}):(0,v.jsxs)("label",{style:Ue,children:[(0,v.jsx)("span",{children:n("commit.action.name")}),(0,v.jsx)("input",{"data-testid":"gx-commit-action-name",style:At,value:e.name,placeholder:e.kind==="add-tag"?n("commit.action.namePlaceholder.tag"):n("commit.action.namePlaceholder.branch"),spellCheck:!1,autoComplete:"off",disabled:a,onChange:C=>r({name:C.currentTarget.value}),onFocus:C=>C.currentTarget.select(),autoFocus:!0})]}),e.kind==="create-branch"?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("label",{style:{...Ue,flexDirection:"row",alignItems:"center",gap:6},children:[(0,v.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-checkout",checked:e.checkout===!0,disabled:a,onChange:C=>r({checkout:C.currentTarget.checked})}),(0,v.jsx)("span",{children:n("commit.action.createBranch.checkout")})]}),(0,v.jsx)("p",{style:{margin:"6px 0 0",opacity:.7},children:n(N?"commit.action.createBranch.checkoutHint":"commit.action.createBranch.hint")})]}):null,e.kind==="add-tag"?(0,v.jsxs)("fieldset",{style:{...Ue,border:0,padding:0},children:[(0,v.jsx)("legend",{style:{padding:0},children:n("commit.action.tagKind")}),(0,v.jsxs)("div",{style:{display:"flex",gap:16},children:[(0,v.jsx)(no,{value:"lightweight",checked:e.tagKind==="lightweight",label:n("commit.action.lightweight"),onPick:C=>r({tagKind:C})}),(0,v.jsx)(no,{value:"annotated",checked:e.tagKind==="annotated",label:n("commit.action.annotated"),onPick:C=>r({tagKind:C})})]})]}):null,e.kind==="add-tag"&&e.tagKind==="annotated"?(0,v.jsxs)("label",{style:Ue,children:[(0,v.jsx)("span",{children:n("commit.action.message")}),(0,v.jsx)("textarea",{"data-testid":"gx-commit-action-message",style:{...At,minHeight:56,resize:"vertical"},value:e.message,disabled:a,onChange:C=>r({message:C.currentTarget.value})})]}):null,O===void 0?null:(0,v.jsx)("div",{role:"alert","data-testid":"gx-commit-action-error",style:{marginTop:10,color:"var(--dsw-alias-label-error, crimson)"},children:O}),e.notice===void 0?null:(0,v.jsx)("div",{role:"status","data-testid":"gx-commit-action-notice",style:{marginTop:10,opacity:.85},children:e.notice}),(0,v.jsxs)("div",{style:Ma,children:[(0,v.jsx)("button",{type:"button",style:to,"data-testid":"gx-commit-action-cancel",disabled:a,onClick:i,children:n("commit.action.cancel")}),(0,v.jsx)("button",{type:"submit",style:to,"data-testid":"gx-commit-action-submit",disabled:a||E!==null||te||S,autoFocus:e.kind==="checkout"||e.kind==="rebase",children:Ha(e,a,n)})]})]})}),K=Ke().createPortal;return K===void 0||typeof document>"u"?U:K(U,document.body)}var Me=require("react");var ut=require("react/jsx-runtime");function La(e){return{id:e.id,label:e.label}}function io({entries:e,anchor:t,onSelect:n,onClose:r,returnFocus:o}){let i=Ke(),s=(0,Me.useRef)(o);s.current=o,(0,Me.useEffect)(()=>()=>{s.current()?.focus({preventScroll:!0})},[]);let c=(0,Me.useCallback)(m=>{n(m),r()},[n,r]);if(i.Menu!==void 0){let m=i.Menu;return(0,ut.jsx)(m,{open:!0,contextual:!0,portal:!0,autoFocus:!0,anchor:null,items:e.map(La),onSelect:c,onClose:r,anchorPoint:{x:t.x,y:t.y},getAnchorRect:()=>new DOMRect(t.x,t.y,0,0),returnFocus:()=>s.current(),listClassName:"gx-commit-menu-list"})}return(0,ut.jsx)(Na,{entries:e,anchor:t,onSelect:c,onClose:r})}var Ia={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},Aa={position:"fixed",zIndex:60,minWidth:208,maxWidth:"min(320px, calc(100vw - 16px))",padding:4,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},oo={display:"flex",alignItems:"center",width:"100%",minHeight:26,padding:"0 10px",border:0,borderRadius:5,background:"transparent",color:"inherit",font:"inherit",textAlign:"left",cursor:"pointer"};function Na({entries:e,anchor:t,onSelect:n,onClose:r}){let o=(0,Me.useRef)(null),[i,s]=(0,Me.useState)(null),[c,m]=(0,Me.useState)({left:t.x,top:t.y});(0,Me.useEffect)(()=>{let a=o.current;if(a===null)return;let g=8,b=a.offsetWidth,O=a.offsetHeight,N=Math.min(Math.max(t.x,g),Math.max(g,window.innerWidth-b-g)),M=Math.min(Math.max(t.y,g),Math.max(g,window.innerHeight-O-g));m({left:N,top:M})},[t.x,t.y]),(0,Me.useEffect)(()=>{let a=b=>{b.target instanceof Node&&o.current?.contains(b.target)!==!0&&r()},g=b=>{b.key!=="Escape"||b.isComposing||(b.preventDefault(),b.stopPropagation(),r())};return document.addEventListener("pointerdown",a),document.addEventListener("keydown",g,!0),()=>{document.removeEventListener("pointerdown",a),document.removeEventListener("keydown",g,!0)}},[r]),(0,Me.useEffect)(()=>{o.current?.querySelector('[role="menuitem"]')?.focus({preventScroll:!0})},[]);let d=a=>{let g=Array.from(o.current?.querySelectorAll('[role="menuitem"]')??[]);if(g.length===0)return;let b=g.findIndex(N=>N===document.activeElement),O;a.key==="ArrowDown"?O=b<0?0:(b+1)%g.length:a.key==="ArrowUp"?O=b<0?g.length-1:(b-1+g.length)%g.length:a.key==="Home"?O=0:a.key==="End"&&(O=g.length-1),O!==void 0&&(a.preventDefault(),a.stopPropagation(),g[O]?.focus({preventScroll:!0}))},f=(0,ut.jsx)("div",{ref:o,className:"gx-commit-menu",role:"menu","data-testid":"gx-commit-menu",style:{...Ia,...Aa,...c},onKeyDown:d,onContextMenu:a=>a.preventDefault(),children:e.map(a=>(0,ut.jsx)("button",{type:"button",role:"menuitem",className:"gx-commit-menu-item","data-testid":"gx-commit-menu-item","data-action":a.id,style:i===a.id?{...oo,background:"var(--gx-hover)"}:oo,onMouseEnter:()=>s(a.id),onMouseLeave:()=>s(g=>g===a.id?null:g),onClick:()=>n(a.id),children:a.label},a.id))}),h=Ke().createPortal;return h===void 0||typeof document>"u"?f:h(f,document.body)}function xn(e,t,n){let r=t.trim();return{sessionId:e,skip:Math.max(0,Math.trunc(n)),limit:100,...r===""?{}:{search:r}}}function ao(){let e=new Map;return{forSession(t){let n=t??"",r=e.get(n);if(r!==void 0)return r;let o={history:{},changes:{}};return e.set(n,o),o}}}function so(e,t){return`dsh-${e}.sidebar-collapsed.${t}`}function co(e,t,n){if(e==null)return!1;try{return e.getItem(so(t,n))==="1"}catch{return!1}}function yn(e,t,n,r){if(e==null)return;let o=so(t,n);try{r?e.setItem(o,"1"):e.removeItem(o)}catch{}}var bn="git-explorer.detailHeight";function lo(e){return Math.min(88,Math.max(6,e))}function et(e,t){let n=Math.max(180,t-120);return Math.min(n,Math.max(180,e))}function mt(e,t){let n=t>0?t:600;return lo(Math.round(e/n*1e3)/10)}function uo(e,t){let n=t>0?t:600;return e/100*n}function mo(e){if(e==null)return null;let t;try{t=e.getItem(bn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<6||n>88?null:n}function Nt(e,t){let n=Math.round(lo(t)*10)/10;if(e!=null)try{e.setItem(bn,String(n))}catch{}return n}function po(e){if(e!=null)try{e.removeItem(bn)}catch{}}function ho(e,t){if(t)return null;switch(e){case"ArrowUp":return{kind:"nudge",delta:16};case"ArrowDown":return{kind:"nudge",delta:-16};case"Home":return{kind:"max"};case"End":return{kind:"min"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var Q=require("react");function pt(e){return e.split(/[\\/]/u).filter(Boolean).at(-1)??e}function fo(e){let t=e.length;for(;t>0;){let n=e.charAt(t-1);if(n!=="/"&&n!=="\\")break;t-=1}return e.slice(0,t)}function go(e,t){let n=fo(e);if(n!==""){for(let r of t)if(fo(r.path)===n)return r.workspaceId}}function xo(e,t){let n=t.trim().toLowerCase();return n===""?e:e.filter(r=>r.title.toLowerCase().includes(n)||r.path.toLowerCase().includes(n))}var Ee=require("react/jsx-runtime"),yo=320,Da="min(420px, 100vw - 32px)",bo=5,Dt=8,Fa=Object.freeze([]);function Wa(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,gap:bo,margin:Dt}):Ga(t,n)}function Ga(e,t){let[n,r]=(0,Q.useState)(void 0);return(0,Q.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=t.current;if(o===null)return;let i=o.getBoundingClientRect(),s=typeof window>"u"?void 0:window,c=Math.min(yo,(s?.innerWidth??yo)-Dt*2),m=Math.max(Dt,Math.min(i.left,(s?.innerWidth??c)-c-Dt));r({position:"fixed",left:m,top:i.bottom+bo,width:c,maxWidth:Da})},[e,t]),n}function Oa(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}_a(t,n,o,i)}function _a(e,t,n,r){(0,Q.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[e,t,n,r])}function za(e,t,n){if(e===0)return-1;if(t<0)return 0;let r=t+n;return r<0?0:r>e-1?e-1:r}function vo(e){let{t,available:n,watch:r,list:o,startSession:i}=e;function s({root:c}){let[m,d]=(0,Q.useState)(!1),[f,h]=(0,Q.useState)(""),[a,g]=(0,Q.useState)(-1),[b,O]=(0,Q.useState)(null),N=(0,Q.useRef)(null),M=(0,Q.useRef)(null),S=(0,Q.useRef)(null),I=(0,Q.useRef)(null),E=(0,Q.useRef)(null),te=(0,Q.useRef)(!1),se=(0,Q.useId)(),U=Ke(),K=U.createPortal!==void 0,C=o===void 0?Fa:o(),W=i!==void 0&&(n===void 0||n()),[,le]=(0,Q.useState)(0);(0,Q.useEffect)(()=>{if(!(W||r===void 0))return r(()=>le(H=>H+1))},[W,r]);let p=(0,Q.useMemo)(()=>xo(C,f),[C,f]),D=go(c,C),V=(0,Q.useCallback)(()=>{d(!1),h(""),O(null)},[]),A=(0,Q.useCallback)(()=>{te.current=!0,V(),N.current?.focus({preventScroll:!0})},[V]),xe=(0,Q.useCallback)(()=>{te.current=!0,V()},[V]);(0,Q.useLayoutEffect)(()=>{m&&I.current?.focus({preventScroll:!0})},[m]),(0,Q.useLayoutEffect)(()=>{if(m||!te.current)return;te.current=!1;let H=document.activeElement;(H===null||H===document.body||H===N.current||M.current?.contains(H)===!0)&&N.current?.focus({preventScroll:!0})},[m]),(0,Q.useEffect)(()=>{if(p.length===0){g(-1);return}let H=p.findIndex(Y=>Y.workspaceId===D);g(H===-1?0:H)},[p,D]),(0,Q.useEffect)(()=>{E.current?.scrollIntoView?.({block:"nearest"})},[a,p]),(0,Q.useEffect)(()=>{if(!m)return;let H=Y=>{Y.key!=="Escape"||Y.isComposing||(Y.preventDefault(),A())};return document.addEventListener("keydown",H),()=>document.removeEventListener("keydown",H)},[m,A]);let T=Wa(U,m,N,S);Oa(U,M,S,K,m,xe);let F=()=>{if(m){V();return}d(!0)},G=H=>{if(H.workspaceId===D){A();return}if(i!==void 0){try{i(H.workspaceId)}catch{O(t("workspace.failed"));return}A()}},X=()=>{let H=a<0?void 0:p[a];H!==void 0&&G(H)},q=H=>{if(!(H.metaKey||H.ctrlKey||H.altKey)&&!H.nativeEvent.isComposing){if(H.key==="ArrowDown"||H.key==="ArrowUp"){H.preventDefault();let Y=H.key==="ArrowDown"?1:-1;g(fe=>za(p.length,fe,Y));return}H.key==="Enter"&&(H.preventDefault(),X())}},Te=(0,Ee.jsxs)("div",{className:"gx-workspace-panel","data-testid":"gx-workspace-panel",ref:S,style:T??void 0,role:"listbox",id:se,"aria-label":t("workspace.title"),children:[(0,Ee.jsx)("input",{className:"gx-workspace-search","data-testid":"gx-workspace-search",ref:I,type:"text",value:f,placeholder:t("workspace.search"),"aria-label":t("workspace.search"),"aria-controls":se,onChange:H=>h(H.target.value),onKeyDown:q}),b===null?null:(0,Ee.jsx)("div",{className:"gx-workspace-failure",role:"alert",children:b}),(0,Ee.jsx)("div",{className:"gx-workspace-list",children:p.length===0?(0,Ee.jsx)("div",{className:"gx-workspace-empty",role:"note",children:C.length===0?t("workspace.none"):t("workspace.empty")}):p.map((H,Y)=>{let fe=H.workspaceId===D;return(0,Ee.jsxs)("button",{type:"button",className:"gx-workspace-row","data-testid":`gx-workspace-row-${H.workspaceId}`,"data-current":fe?"true":void 0,"data-active":Y===a?"true":void 0,ref:Y===a?E:void 0,role:"option","aria-selected":fe,title:H.path,onClick:()=>G(H),children:[(0,Ee.jsx)("span",{className:"gx-workspace-row-title",children:H.title}),(0,Ee.jsx)("span",{className:"gx-workspace-row-path",children:H.path})]},H.workspaceId)})})]});return W?(0,Ee.jsxs)("div",{className:"gx-workspace-switch",ref:M,children:[(0,Ee.jsx)("button",{type:"button",className:"gx-repo gx-repo-switch","data-testid":"gx-workspace-switch",ref:N,title:c,"aria-haspopup":"listbox","aria-expanded":m,"aria-controls":m?se:void 0,onClick:F,children:pt(c)}),m?U.createPortal===void 0?Te:U.createPortal(Te,document.body):null]}):(0,Ee.jsx)("span",{className:"gx-repo",title:c,children:pt(c)})}return s}var L=require("react/jsx-runtime"),qa=250,Wt={canRun:!1,canCheckout:!1,canReplay:!1,canIntegrate:!1,canReset:!1};async function ja(e,t){if(e===void 0||typeof e.run!="function")return Wt;let n=e.run,r=async m=>{try{let d=await n.call(e,m),f=Ae(d);return f.ok?f.result.ok||f.result.error.code!=="not-implemented":void 0}catch{return}},[o,i,s,c]=await Promise.all([r({sessionId:t,operation:"checkout",hash:it}),r({sessionId:t,operation:"cherry-pick",hash:it}),r({sessionId:t,operation:"merge",hash:it,noFastForward:!0}),r({sessionId:t,operation:"reset",hash:it,mode:"soft"})]);return o===void 0&&i===void 0&&s===void 0&&c===void 0?Wt:{canRun:!0,canCheckout:o===!0,canReplay:i===!0,canIntegrate:s===!0,canReset:c===!0}}function Ua(e,t){return e===void 0?"idle":t?"loading":"no-service"}function Co(e,t){let n=dr(e);return n!==void 0&&t.select(n.hash),t.complete?.(),n!==void 0}function Ja(e,t){if(e===void 0)return()=>{};let n=e.getSnapshot().revision;return e.subscribe(()=>{let r=e.getSnapshot().revision;r!==n&&(n=r,t())})}var Xa={display:"flex",alignItems:"center",gap:8};function Ya(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var Qa=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;async function Za(e){let t=typeof navigator>"u"?void 0:navigator.clipboard;if(t!==void 0&&typeof t.writeText=="function")try{return await t.writeText(e),!0}catch{}if(typeof document>"u"||typeof document.execCommand!="function")return!1;let n=document.createElement("textarea");n.value=e,n.setAttribute("readonly",""),n.style.position="fixed",n.style.top="-1000px",n.style.opacity="0",document.body.append(n);try{return n.select(),document.execCommand("copy")}catch{return!1}finally{n.remove()}}function Ft({title:e,description:t,actionLabel:n,onAction:r}){return(0,L.jsxs)("div",{className:"gx-empty",role:"note","data-testid":"git-state",children:[(0,L.jsx)("strong",{children:e}),t===void 0?null:(0,L.jsx)("span",{children:t}),n===void 0||r===void 0?null:(0,L.jsx)("button",{type:"button",className:"gx-btn",onClick:r,children:n})]})}function So(e){let{workbench:t,version:n,t:r,remote:o,reference:i,referenceSourceAvailable:s,workspaces:c}=e,m=c===void 0?void 0:vo({t:r,...c}),d=ao();function f(h){let a=h.sessionId??t.currentSessionId(),g=(0,x.useRef)(a);g.current=a;let b=(0,x.useMemo)(()=>d.forSession(a),[d,a]),N=(h.useInput??(()=>{}))(l=>l.phase),M=(0,x.useMemo)(()=>o(),[o]),[S]=(0,x.useState)(Un),[I,E]=(0,x.useState)(()=>({kind:Ua(a,M!==void 0)})),[te,se]=(0,x.useState)(0),[U,K]=(0,x.useState)([]),[C,W]=(0,x.useState)(!1),[le,p]=(0,x.useState)(!1),[D,V]=(0,x.useState)(void 0),[A,xe]=(0,x.useState)(()=>b.history.selected),[T,F]=(0,x.useState)(null),[G,X]=(0,x.useState)(null),[q,Te]=(0,x.useState)(Wt),H=(0,x.useRef)(null),[Y,fe]=(0,x.useState)(()=>b.history.search??""),[Pe,Ce]=(0,x.useState)(!1),He=(0,x.useRef)(""),ue=(0,x.useRef)(0),Je=(0,x.useRef)(void 0),Oe=(0,x.useRef)(b.history.selected),tt=(0,x.useRef)(b.history.search!==void 0&&b.history.search!==""),Xe=(0,x.useRef)(void 0),[nt,_]=(0,x.useState)(!0),B=(0,x.useMemo)(()=>Ya(),[]),[ce,Se]=(0,x.useState)(()=>qr(B)),rt=(0,x.useRef)(null),_e=(0,x.useRef)(null),[y,w]=(0,x.useState)(!1),de=(0,x.useRef)(null),me=(0,x.useRef)(!1),[ye,be]=(0,x.useState)(()=>mo(B)),ze=(0,x.useRef)(null),Le=(0,x.useRef)(null),Ie=(0,x.useCallback)(l=>{b.history.selected=l,xe(l)},[b]),Ye=(0,x.useCallback)(l=>{Je.current=l,Ie(l),_(!1)},[Ie]),Do=(0,x.useCallback)(()=>{_(!1)},[]),Fo=(0,x.useCallback)((l,u,R)=>{Ie(l.hash),X(null),F({target:l,anchor:u,trigger:R,sessionId:a})},[Ie,a]),Wo=(0,x.useCallback)(()=>F(null),[]),Go=(0,x.useCallback)(()=>T!==null&&T.trigger.isConnected?T.trigger:H.current?.querySelector('[data-testid="git-history-scroll"]')??null,[T]),Oo=(0,x.useCallback)(l=>{let u=T;if(F(null),u===null)return;let R=zr(u.target,l);if(R!==void 0){Za(R);return}let ie=_r(l);ie!==void 0&&X({state:Ar(ie,u.target),anchor:u.anchor,trigger:u.trigger,sessionId:u.sessionId})},[T]),_o=(0,x.useCallback)(()=>G!==null&&G.trigger.isConnected?G.trigger:H.current?.querySelector('[data-testid="git-history-scroll"]')??null,[G]),zo=(0,x.useCallback)(l=>{X(u=>u===null?null:{...u,state:Nr(u.state,l)})},[]),Bo=(0,x.useCallback)(()=>X(null),[]),$o=(0,x.useCallback)(l=>{if(l.button!==0||_e.current!==null||Qa())return;let u=rt.current?.previousElementSibling;if(u instanceof HTMLElement){try{l.currentTarget.setPointerCapture(l.pointerId)}catch{return}_e.current={pointerId:l.pointerId,startX:l.clientX,baseWidth:u.getBoundingClientRect().width,restWidth:ce},document.body.classList.add("gx-pane-resizing")}},[ce]),Ko=(0,x.useCallback)(l=>{let u=_e.current;u===null||u.pointerId!==l.pointerId||Se(ln(u.baseWidth+l.clientX-u.startX))},[]),Ot=(0,x.useCallback)(l=>{let u=_e.current;if(u===null||u.pointerId!==l.pointerId)return;_e.current=null,document.body.classList.remove("gx-pane-resizing");try{l.currentTarget.releasePointerCapture(l.pointerId)}catch{}let R=u.baseWidth+l.clientX-u.startX;if(lt(R,u.baseWidth)){Se(u.restWidth);return}Se(Lt(B,R))},[B]),_t=(0,x.useCallback)(()=>{jr(B),Se(null)},[B]),Vo=(0,x.useCallback)(l=>{if(l.nativeEvent.isComposing)return;let u=Ur(l.key,l.altKey||l.ctrlKey||l.metaKey||l.shiftKey);if(u===null)return;if(l.preventDefault(),l.stopPropagation(),u.kind==="reset"){_t();return}if(u.kind==="min"||u.kind==="max"){let z=u.kind==="min"?240:560;Se(Lt(B,z));return}let R=rt.current?.previousElementSibling,ie=R instanceof HTMLElement?R.getBoundingClientRect().width:ce??240;Se(Lt(B,ie+u.delta))},[B,_t,ce]),wn=(0,x.useCallback)(()=>{let l=ze.current?.parentElement;return l instanceof HTMLElement?l.getBoundingClientRect().height:0},[]),ht=(0,x.useCallback)(()=>wn()||600,[wn]),kn=(0,x.useCallback)(()=>{let l=ht();return et(uo(ye===null?38:ye,l),l)},[ht,ye]),qo=(0,x.useCallback)(l=>{if(l.button!==0||Le.current!==null)return;let u=ze.current?.parentElement;if(!(u instanceof HTMLElement))return;let R=ze.current?.nextElementSibling;if(R instanceof HTMLElement){try{l.currentTarget.setPointerCapture(l.pointerId)}catch{return}Le.current={pointerId:l.pointerId,startY:l.clientY,baseHeight:R.getBoundingClientRect().height,columnHeight:u.getBoundingClientRect().height||600,restHeight:ye},document.body.classList.add("gx-row-resizing")}},[ye]),jo=(0,x.useCallback)(l=>{let u=Le.current;if(u===null||u.pointerId!==l.pointerId)return;let R=et(u.baseHeight-(l.clientY-u.startY),u.columnHeight);be(mt(R,u.columnHeight))},[]),zt=(0,x.useCallback)(l=>{let u=Le.current;if(u===null||u.pointerId!==l.pointerId)return;Le.current=null,document.body.classList.remove("gx-row-resizing");try{l.currentTarget.releasePointerCapture(l.pointerId)}catch{}let R=et(u.baseHeight-(l.clientY-u.startY),u.columnHeight);if(lt(R,u.baseHeight)){be(u.restHeight);return}be(Nt(B,mt(R,u.columnHeight)))},[B]),Bt=(0,x.useCallback)(()=>{po(B),be(null)},[B]),Uo=(0,x.useCallback)(l=>{if(l.nativeEvent.isComposing)return;let u=ho(l.key,l.altKey||l.ctrlKey||l.metaKey||l.shiftKey);if(u===null)return;if(l.preventDefault(),l.stopPropagation(),u.kind==="reset"){Bt();return}let R=ht();if(u.kind==="min"||u.kind==="max"){let z=u.kind==="min"?et(180,R):et(R,R);be(Nt(B,mt(z,R)));return}let ie=et(kn()+u.delta,R);be(Nt(B,mt(ie,R)))},[ht,kn,B,Bt]);(0,x.useEffect)(()=>()=>{_e.current!==null&&document.body.classList.remove("gx-pane-resizing"),Le.current!==null&&document.body.classList.remove("gx-row-resizing")},[]),(0,x.useEffect)(()=>{if(a===void 0||h.openView===void 0)return;let l=t.views;if(l?.bind!==void 0)return l.bind(a,h.openView)},[a,h.openView,t]),(0,x.useEffect)(()=>{if(a===void 0){E({kind:"idle"});return}if(M===void 0){E({kind:"no-service"});return}let l=!0;return E({kind:"loading"}),V(void 0),ue.current+=1,He.current="",tt.current?tt.current=!1:fe(""),Ce(!1),Promise.resolve().then(()=>M.snapshot({sessionId:a})).then(u=>{if(!l)return;let R=Ae(u);if(!R.ok){E({kind:"failed",message:R.message});return}let ie=R.result;if(!ie.ok){E({kind:"failed",message:ie.error.message===""?ie.error.code:ie.error.message});return}let z=ie.snapshot;E({kind:"ready",snapshot:z}),K(z.commits),W(z.commits.length<z.counts.commits);let ne=Je.current;Je.current=void 0;let ge=Oe.current;Oe.current=void 0,xe(ve=>{if(ne!==void 0)return ne;let qe=at(z.status).length>0;return ge!==void 0?ge===ke?qe?ge:z.commits[0]?.hash:ge:ve===ke?qe?ve:z.commits[0]?.hash:ve!==void 0&&z.commits.some(Z=>Z.hash===ve)?ve:z.commits[0]?.hash})}).catch(u=>{l&&E({kind:"failed",message:Ne(u)})}),()=>{l=!1}},[a,M,te]),(0,x.useEffect)(()=>{A!==void 0&&(b.history.selected=A)},[b,A]),(0,x.useEffect)(()=>{Y===""?delete b.history.search:b.history.search=Y},[b,Y]),(0,x.useEffect)(()=>{let l=h.viewRequest;if(l==null||l.view!==Re)return;let u=`${l.view}:${l.focus}`;Xe.current!==u&&(Xe.current=u,Co(l.focus,{select:Ye,complete:()=>h.completeViewRequest?.()}))},[h.viewRequest,h.completeViewRequest,Ye]),(0,x.useEffect)(()=>{let l=t.viewFocus;if(l===void 0||a===void 0)return;let u=()=>{let R=l.take(Re);R!==void 0&&Co(R,{select:Ye})};return u(),l.subscribe(u)},[t,a,Ye]);let Jo=(0,x.useMemo)(()=>pr(U),[U]),pe=I.kind==="ready"?I.snapshot:void 0,Qe=pe?.root??"";(0,x.useEffect)(()=>{if(pe!==void 0&&de.current!==Qe){if(de.current=Qe,me.current){yn(B,Re,Qe,y);return}w(co(B,Re,Qe))}},[pe,Qe,B,y]);let Cn=(0,x.useCallback)(()=>{me.current=!0;let l=!y;I.kind==="ready"&&yn(B,Re,Qe,l),w(l)},[I.kind,B,y,Qe]),ft=(0,x.useMemo)(()=>pe===void 0?[]:at(pe.status),[pe]),$t=(0,x.useMemo)(()=>{let l=new Map;for(let u of pe?.stats??[])l.set(u.path,{additions:u.additions,deletions:u.deletions});return l},[pe]),gt=(0,x.useMemo)(()=>{let l=new Map;for(let u of pe?.branches??[]){let R=l.get(u.hash);R===void 0?l.set(u.hash,[{kind:u.kind,name:u.name,head:u.head}]):R.push({kind:u.kind,name:u.name,head:u.head})}return l},[pe]);(0,x.useEffect)(()=>{if(a===void 0||M===void 0||I.kind!=="ready")return;let l=Y.trim();if(l===He.current)return;let u=a,R=ue.current+1;if(ue.current=R,V(void 0),p(!1),l===""){He.current="",Ce(!1);let z=I.snapshot.commits;K(z),W(z.length<I.snapshot.counts.commits),xe(ne=>ne===ke||ne!==void 0&&z.some(ge=>ge.hash===ne)?ne:z[0]?.hash);return}Ce(!0);let ie=setTimeout(()=>{He.current=l,Promise.resolve().then(()=>M.query(xn(a,l,0))).then(z=>{if(ue.current!==R||g.current!==u)return;let ne=Ae(z);if(!ne.ok){V(ne.message);return}let ge=ne.result;if(!ge.ok){V(ge.error.message===""?ge.error.code:ge.error.message);return}let ve=ge.page,qe=gt;K(ve.commits.map(Z=>({...Z,refs:qe.get(Z.hash)??[]}))),W(ve.hasMore),xe(Z=>Z===ke||Z!==void 0&&ve.commits.some(he=>he.hash===Z)?Z:ve.commits[0]?.hash)}).catch(z=>{ue.current===R&&V(Ne(z))}).finally(()=>{ue.current===R&&Ce(!1)})},qa);return()=>{clearTimeout(ie)}},[Y,a,M,I.kind,gt]);let Xo=(0,x.useCallback)(()=>{if(a===void 0||M===void 0||!C||le)return;let l=a,u=He.current,R=ue.current;p(!0),V(void 0),Promise.resolve().then(()=>M.query(xn(a,u,U.length))).then(ie=>{if(g.current!==l||ue.current!==R)return;let z=Ae(ie);if(!z.ok){V(z.message);return}let ne=z.result;if(!ne.ok){V(ne.error.message===""?ne.error.code:ne.error.message);return}let ge=ne.page;K(ve=>{let qe=new Set(ve.map(he=>he.hash)),Z=ge.commits.filter(he=>!qe.has(he.hash)).map(he=>({...he,refs:gt.get(he.hash)??[]}));return Z.length===0?ve:[...ve,...Z]}),W(ge.hasMore)}).catch(ie=>V(Ne(ie))).finally(()=>p(!1))},[a,M,C,le,U.length,gt]),Yo=(0,x.useMemo)(()=>{let l=t.views??{open:(u,R)=>t.openView?.(u,R)??!1};return Mt({views:l,sessionId:a??""})},[t,a]),Sn=(l,u=1)=>{a!==void 0&&Yo(l,u)},Qo=(0,x.useMemo)(()=>{let l={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:(u,R)=>t.openViewOrSwitch?.(u,R)??{opened:!1,focused:!1}}};return sr({seam:l,sessionId:a??""})},[t,a]),Zo=(l,u=1)=>{a!==void 0&&A!==void 0&&Qo(A,l,u)},Rn=(0,x.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let u={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return cr({seam:u,sessionId:a??""})},[t,a]),Tn=(0,x.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let u={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return lr({seam:u,sessionId:a??""})},[t,a]),ei=l=>{let u=h.inputActions;if(a===void 0||u===void 0)return"failed";let R=i?.(a),ie=Cr({captureSpan:()=>{let z=u.captureInsertion?.();return z===void 0?void 0:{start:z.start,end:z.end,draftRev:z.draftRev}},insertReference:(z,ne)=>R?.insertReference?.(z,ne)??!1,insertText:(z,ne)=>u.insertText?.(z,ne)??!1,canInsertReference:s?.()===!0},l);return ie!=="failed"?R?.focus?.():R?.notify?.("error",r("reference.failed")),ie},Ve=(0,x.useCallback)(()=>se(l=>l+1),[]),is=()=>se(l=>l+1);(0,x.useEffect)(()=>{if(a===void 0||M===void 0){Te(Wt);return}let l=!0;return ja(M,a).then(u=>{l&&Te(u)}),()=>{l=!1}},[a,M]);let ti=(0,x.useCallback)(()=>{let l=G;if(l===null||a===void 0)return;if(l.sessionId!==a){X(Z=>Z===null?null:{...Z,state:Pt(Z.state,r("commit.action.error.sessionChanged"))});return}let u=Dr(l.state,a,pe?.head?.hash??void 0,pe?.head?.branch??null);X({...l,state:u.state});let R=u.request;if(R===void 0)return;let ie=M;if(ie===void 0||typeof ie.run!="function"){X(Z=>Z===null?null:{...Z,state:Pt(Z.state,r("commit.action.error.noService"))});return}let z=ie.run,ne=Z=>{X(he=>he===null?null:{...he,state:Pt(he.state,Z)})},ge=Z=>{X(he=>he===null?null:{...he,state:Fr(he.state,Z)})},ve=Z=>{Ie(Z),Ve(),S?.bump(),S?.load(a)},qe=R.operation==="checkout"||R.operation==="cherry-pick"||R.operation==="revert"||R.operation==="merge"||R.operation==="rebase"||R.operation==="reset";Promise.resolve().then(()=>z.call(ie,R)).then(Z=>{let he=Ae(Z);if(!he.ok){ne(he.message);return}let Be=he.result;if(!Be.ok){ne(Wr(Be)??Be.error.code);return}if(Be.outcome==="noop"){ge(r("commit.action.noop"));return}let oi=qe?Be.headAfter??R.hash:R.hash;if(ve(oi),Be.outcome==="conflict"){let En=r("commit.action.conflict"),Pn=Be.conflictedPaths.join(", ");ge(Pn===""?En:`${En}: ${Pn}`);return}if(Be.outcome==="empty"){ge(r("commit.action.empty"));return}let Kt=Gr(Be);if(Kt===void 0){X(null);return}let Mn=r("commit.action.stashConflict");ne(Kt===""?Mn:`${Mn} ${Kt}`)}).catch(Z=>ne(Ne(Z)))},[G,a,M,r,Ve,S,Ie,pe]);(0,x.useEffect)(()=>Ja(S,Ve),[S,Ve]);let De=pe?.head,xt=ft.reduce((l,u)=>l+u.files.length,0),yt=(0,x.useMemo)(()=>xt===0?void 0:{groups:ft,stats:$t,fileCount:xt},[xt,ft,$t]),ni=(0,x.useMemo)(()=>{if(A===void 0)return;let l=U.find(u=>u.hash===A);return l===void 0?void 0:l.refs.map(u=>u.name)},[U,A]),ri=(0,x.useMemo)(()=>Or(T?.target,r,{canRun:q.canRun,canCheckout:q.canCheckout,canReplay:q.canReplay,canIntegrate:q.canIntegrate,canReset:q.canReset}),[T,r,q]);return(0,L.jsxs)("section",{ref:H,className:"gx-root","data-workbench-view":"git-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":I.kind,"data-session":a??"","data-testid":"git-explorer-view",children:[(0,L.jsxs)("header",{className:"gx-head",children:[(0,L.jsxs)("div",{className:"gx-head-main",children:[(0,L.jsx)("span",{className:"gx-head-icon","aria-hidden":"true",children:(0,L.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",children:[(0,L.jsx)("circle",{cx:"4.5",cy:"3.5",r:"1.7"}),(0,L.jsx)("circle",{cx:"4.5",cy:"12.5",r:"1.7"}),(0,L.jsx)("circle",{cx:"11.5",cy:"7",r:"1.7"}),(0,L.jsx)("path",{d:"M4.5 5.2v5.6M6.2 3.9h2.3a3 3 0 0 1 3 3v.1",strokeLinecap:"round"})]})}),pe===void 0?(0,L.jsx)("span",{className:"gx-repo",title:r("view.title"),children:r("view.title")}):m===void 0?(0,L.jsx)("span",{className:"gx-repo",title:pe.root,children:pt(pe.root)}):(0,L.jsx)(m,{root:pe.root}),De?.branch===null||De?.branch===void 0?null:(0,L.jsx)("span",{className:"gx-branch",children:De.branch}),De?.detached===!0?(0,L.jsx)("span",{className:"gx-chip",children:r("head.detached")}):null,De?.ahead!==void 0&&De.ahead>0?(0,L.jsx)("span",{className:"gx-chip",children:`${r("head.ahead")} ${String(De.ahead)}`}):null,De?.behind!==void 0&&De.behind>0?(0,L.jsx)("span",{className:"gx-chip",children:`${r("head.behind")} ${String(De.behind)}`}):null]}),(0,L.jsxs)("div",{className:"gx-head-meta",style:Xa,children:[pe===void 0?null:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)("span",{children:[r("head.changes")," ",(0,L.jsx)("b",{children:xt})]}),(0,L.jsxs)("span",{children:[r("head.commits")," ",(0,L.jsx)("b",{children:pe.counts.commits})]}),(0,L.jsxs)("span",{children:[r("head.branches")," ",(0,L.jsx)("b",{children:pe.counts.branches})]})]}),(0,L.jsx)("button",{type:"button",className:"gx-btn",title:r("head.refresh"),"aria-label":r("head.refresh"),disabled:I.kind==="loading",onClick:Ve,children:"\u21BB"})]})]}),a===void 0?(0,L.jsx)(Ft,{title:r("state.noSession.title"),description:r("state.noSession.description")}):I.kind==="no-service"?(0,L.jsx)(Ft,{title:r("state.noService.title"),description:r("state.noService.description")}):I.kind==="loading"?(0,L.jsx)("div",{className:"gx-skeleton","data-testid":"git-loading",children:r("state.loading")}):I.kind==="failed"?(0,L.jsx)(Ft,{title:r("state.failed.title"),description:I.message,actionLabel:r("action.retry"),onAction:Ve}):I.kind==="ready"&&!I.snapshot.isRepository?(0,L.jsx)(Ft,{title:r("state.notRepository.title"),description:r("state.notRepository.description"),actionLabel:r("action.retry"),onAction:Ve}):I.kind==="ready"?(0,L.jsxs)("div",{className:"gx-body","data-sidebar":y?"collapsed":"open",style:ce===null?void 0:{"--gx-left-col":`${ce}px`},children:[y?(0,L.jsx)("div",{className:"gx-sidebar-rail","data-testid":"gx-sidebar-rail",children:(0,L.jsx)("button",{type:"button",className:"gx-btn","data-testid":"gx-sidebar-expand",title:r("sidebar.expand"),"aria-label":r("sidebar.expand"),"aria-expanded":"false",onClick:Cn,children:"\xBB"})}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Er,{groups:ft,stats:$t,t:r,onOpen:Sn,claimFocus:nt,onFocusClaimed:Do,memory:b.changes,actions:(0,L.jsx)("button",{type:"button",className:"gx-btn","data-testid":"gx-sidebar-collapse",title:r("sidebar.collapse"),"aria-label":r("sidebar.collapse"),"aria-expanded":"true",onClick:Cn,children:"\xAB"})}),(0,L.jsx)("div",{ref:rt,className:"gx-pane-handle",role:"separator","aria-orientation":"vertical","aria-label":r("pane.resize"),"aria-valuemin":240,"aria-valuemax":560,"aria-valuenow":ce??void 0,title:r("pane.resizeHint"),tabIndex:0,"data-testid":"gx-pane-handle",onPointerDown:$o,onPointerMove:Ko,onPointerUp:Ot,onPointerCancel:Ot,onLostPointerCapture:Ot,onKeyDown:Vo,onDoubleClick:_t})]}),(0,L.jsxs)("div",{className:"gx-col",style:ye===null?void 0:{"--gx-detail-h":`${String(ye)}%`},children:[(0,L.jsx)(eo,{commits:U,graph:Jo,selectedHash:A,headHash:I.snapshot.head?.hash??null,total:I.snapshot.counts.commits,hasMore:C,loadingMore:le,loadError:D,searching:Pe,search:Y,t:r,onSelect:Ie,onLoadMore:Xo,onSearch:fe,workingTree:yt,onSelectUncommitted:()=>Ie(ke),onCommitMenu:Fo,memory:b.history,...I.snapshot.counts.commits===0?{emptyTitle:r("state.emptyRepository.title"),emptyDescription:r("state.emptyRepository.description"),onRetry:Ve,retryLabel:r("action.retry")}:{}}),(0,L.jsx)("div",{ref:ze,className:"gx-row-handle",role:"separator","aria-orientation":"horizontal","aria-label":r("detail.resize"),"aria-valuemin":6,"aria-valuemax":88,"aria-valuenow":ye??void 0,title:r("detail.resizeHint"),tabIndex:0,"data-testid":"gx-row-handle",onPointerDown:qo,onPointerMove:jo,onPointerUp:zt,onPointerCancel:zt,onLostPointerCapture:zt,onKeyDown:Uo,onDoubleClick:Bt}),A===ke&&yt!==void 0?(0,L.jsx)(Lr,{groups:yt.groups,stats:yt.stats,t:r,onOpen:Sn}):(0,L.jsx)(Hr,{sessionId:a,hash:A,remote:M,t:r,onSelect:Ie,onOpenFile:Zo,...Rn===void 0?{}:{onCompareToHead:Rn},...Tn===void 0?{}:{onReviewCommit:Tn},refs:ni,...h.inputActions===void 0?{}:{inputActions:h.inputActions},...N===void 0?{}:{phase:N},sourceAvailable:s?.()===!0,onReference:ei})]})]}):null,T===null?null:(0,L.jsx)(io,{entries:ri,anchor:T.anchor,onSelect:Oo,onClose:Wo,returnFocus:Go}),G===null?null:(0,L.jsx)(ro,{state:G.state,anchor:G.anchor,branch:pe?.head?.branch??null,t:r,onEdit:zo,onSubmit:ti,onClose:Bo,returnFocus:_o})]})}return f}var To=["slots","locale","workbench","remote"];function Ro(e){if(e===null||typeof e!="object")return!1;let t=e;return typeof t.snapshot=="function"&&typeof t.query=="function"&&typeof t.commit=="function"}function Mo(e){return()=>{try{let n=e.remote?.gitExplorer;if(Ro(n))return n}catch{}try{let n=e.get?.("remote.gitExplorer");if(Ro(n))return n}catch{}let t=Eo(e);return t===void 0?void 0:qn(t)}}function Eo(e){let n=e.get?.("connection")?.rpc;if(!(n===void 0||typeof n.call!="function"))return(r,o,i)=>n.call("/api",`${zn}/${r}`,o,i)}function Po(e){return t=>{let n=e.get?.("sessions"),r=e.get?.("conversation");if(n?.scope===void 0||r?.input?.for===void 0)return;let o;try{let m=n.scope(t);if(m===void 0)return;o=r.input.for(m)}catch{return}if(o==null)return;let i=o.insertReference,s=o.focus,c=o.notify;return{...typeof i=="function"?{insertReference:(m,d)=>i.call(o,m,d)}:{},...typeof s=="function"?{focus:()=>s.call(o)}:{},...typeof c=="function"?{notify:(m,d)=>c.call(o,m,d)}:{}}}}function Ho(e){let t=()=>{try{let o=e.get?.("workspaces")?.list?.getSnapshot().items;return Array.isArray(o)?o:[]}catch{return[]}},n=r=>{let o=e.get?.("uiWorkspace");typeof o?.startSession=="function"&&o.startSession(r)};return{available:()=>ns(e),watch:Lo(e),list:t,startSession:n}}function Lo(e){let t=e.inject;return typeof t!="function"?()=>()=>{}:n=>{try{let r=t.call(e,["workspaces","uiWorkspace"],()=>(n(),()=>{}));if(r===void 0||typeof r.dispose!="function")return()=>{};let o=r.dispose.bind(r);return()=>{o()}}catch{return()=>{}}}}function ns(e){try{return typeof e.get?.("workspaces")?.list?.getSnapshot!="function"?!1:typeof e.get?.("uiWorkspace")?.startSession=="function"}catch{return!1}}var Gt;function Io(e){let t=e.locale.bind(ot);Gt?.();let n=e.locale.register(ot,{zh:Hn,en:Ln});Gt=n;let r=br(typeof document>"u"?void 0:document),o=Gn(e),i=Mo(e),s=Po(e),c=Tr(e,()=>Rr(e.workbench)),m=nr({store:jn(i),t});e.slots.inject(Jt,()=>e.slots.register({name:Jt,id:_n,order:30,locale:ot},m));let d=e.workbench;if(d!=null){let f=Ho(e),h=So({workbench:d,version:d.version,t,remote:i,reference:s,referenceSourceAvailable:()=>c.available,workspaces:f});e.slots.inject(Ut,()=>e.slots.register({name:Ut,id:Re,order:110,label:()=>t("tab.label"),locale:ot},h))}return()=>{r(),o(),c.dispose(),n(),Gt===n&&(Gt=void 0)}}var Ao={groupChanges:at,formatCommitDetail:Tt,createJump:Mt,computeWindow:Et},No={name:"dsh-git-explorer",inject:To,apply:Io,__test:Ao},rs=No;

    // Hand the loader's `require` to the module's `boot` export when the
    // package needs platform modules beyond the static externals.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
