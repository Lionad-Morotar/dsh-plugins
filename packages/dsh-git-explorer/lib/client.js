window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var $t=Object.defineProperty;var Uo=Object.getOwnPropertyDescriptor;var Jo=Object.getOwnPropertyNames;var Xo=Object.prototype.hasOwnProperty;var Yo=(e,t)=>{for(var n in t)$t(e,n,{get:t[n],enumerable:!0})},Qo=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Jo(t))!Xo.call(e,o)&&o!==n&&$t(e,o,{get:()=>t[o],enumerable:!(r=Uo(t,o))||r.enumerable});return e};var Zo=e=>Qo($t({},"__esModule",{value:!0}),e);var qa={};Yo(qa,{__test:()=>To,apply:()=>So,boot:()=>Vn,clientPlugin:()=>Mo,createReferenceResolver:()=>ko,createRemoteResolver:()=>vo,createRpcCall:()=>wo,createWorkspaceSwitch:()=>Co,createWorkspaceWatch:()=>Ro,default:()=>Va,inject:()=>bo});module.exports=Zo(qa);var Sn={"tab.label":"Git","view.title":"Git","head.refresh":"\u5237\u65B0","head.changes":"\u53D8\u66F4","head.commits":"\u63D0\u4EA4","head.branches":"\u5206\u652F","head.detached":"\u6E38\u79BB HEAD","head.ahead":"\u9886\u5148","head.behind":"\u843D\u540E","workspace.title":"\u5207\u6362\u5DE5\u4F5C\u533A","workspace.search":"\u641C\u7D22\u5DE5\u4F5C\u533A","workspace.empty":"\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u533A","workspace.none":"\u8FD8\u6CA1\u6709\u6CE8\u518C\u5DE5\u4F5C\u533A","workspace.failed":"\u5207\u6362\u5DE5\u4F5C\u533A\u5931\u8D25","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0CGit \u9762\u677F\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"Git \u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5BBF\u4E3B\u6CA1\u6709\u6302\u8F7D gitExplorer \u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4 dsh-git-explorer \u7684 host \u534A\u5DF2\u52A0\u8F7D\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u4ED3\u5E93\u2026","state.failed.title":"\u8BFB\u53D6\u4ED3\u5E93\u5931\u8D25","state.notRepository.title":"\u5F53\u524D\u76EE\u5F55\u4E0D\u662F Git \u4ED3\u5E93","state.notRepository.description":"\u5728\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u521D\u59CB\u5316\u4ED3\u5E93\u540E\uFF0C\u70B9\u51FB\u91CD\u8BD5\u3002","state.emptyRepository.title":"\u7A7A\u4ED3\u5E93","state.emptyRepository.description":"\u4ED3\u5E93\u91CC\u8FD8\u6CA1\u6709\u63D0\u4EA4\uFF0C\u6682\u5B58\u6587\u4EF6\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","action.retry":"\u91CD\u8BD5","branch.title":"\u5207\u6362\u5206\u652F","branch.loading":"\u52A0\u8F7D\u4E2D","branch.empty":"\u8FD8\u6CA1\u6709\u672C\u5730\u5206\u652F","branch.unborn":"\u7A7A\u4ED3\u5E93","branch.current":"\u5F53\u524D","branch.worktree":"\u5DF2\u5728\u5176\u4ED6\u5DE5\u4F5C\u6811\u68C0\u51FA","branch.taken":"\u5176\u4ED6\u5DE5\u4F5C\u6811","branch.search":"\u641C\u7D22\u5206\u652F","branch.scope":"\u5207\u6362\u4F5C\u7528\u4E8E","branch.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","branch.worktreePrefix":"\u5DE5\u4F5C\u533A","branch.worktreeSep":"\uFF0C","branch.worktreeClean":"\u5DE5\u4F5C\u533A\u5E72\u51C0","branch.worktreeDirty":"\u5DE5\u4F5C\u533A\u6709\u672A\u63D0\u4EA4\u6539\u52A8","branch.worktreeFile":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeFiles":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeUntracked":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.worktreeUntrackedFiles":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.stashConflict":"\u6539\u52A8\u5DF2\u4FDD\u5B58\u5728 stash\uFF0C\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5DE6\u680F\u5BBD\u5EA6","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","detail.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u63D0\u4EA4\u8BE6\u60C5\u9AD8\u5EA6","detail.resizeHint":"\u62D6\u62FD\u6216 \u2191/\u2193 \u8C03\u6574\u9AD8\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","changes.title":"\u53D8\u66F4","changes.empty":"\u5DE5\u4F5C\u533A\u5E72\u51C0","changes.root":"\u6839\u76EE\u5F55","changes.jump":"\u5728\u6587\u4EF6\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00","changes.directory":"\u76EE\u5F55","changes.staged":"\u5DF2\u6682\u5B58","changes.filter":"\u8FC7\u6EE4\u6587\u4EF6","changes.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6","status.added":"\u65B0\u589E","status.modified":"\u4FEE\u6539","status.deleted":"\u5220\u9664","status.renamed":"\u91CD\u547D\u540D","status.copied":"\u590D\u5236","status.typechange":"\u7C7B\u578B\u53D8\u66F4","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u51B2\u7A81","history.title":"\u5386\u53F2","history.empty":"\u8FD8\u6CA1\u6709\u63D0\u4EA4","history.loading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u2026","history.loadMore":"\u52A0\u8F7D\u66F4\u591A","history.noMore":"\u5DF2\u5230\u672B\u5C3E","history.loaded":"\u5DF2\u52A0\u8F7D","history.total":"\u5171","history.detailLoading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u2026","history.search":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F","history.searching":"\u6B63\u5728\u641C\u7D22\u2026","history.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4EA4","history.col.graph":"\u56FE\u8868","history.col.subject":"\u63CF\u8FF0","history.col.time":"\u65E5\u671F","history.col.author":"\u4F5C\u8005","history.col.hash":"\u63D0\u4EA4","history.col.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5217\u5BBD","history.col.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5217\u5BBD\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","commit.menu.copyHash":"\u590D\u5236\u63D0\u4EA4\u54C8\u5E0C","commit.menu.copySubject":"\u590D\u5236\u63D0\u4EA4\u63CF\u8FF0","commit.menu.checkout":"\u68C0\u51FA\u6B64\u63D0\u4EA4","commit.menu.addTag":"\u65B0\u5EFA\u6807\u7B7E","commit.menu.createBranch":"\u65B0\u5EFA\u5206\u652F","commit.menu.cherryPick":"\u62E3\u9009\u6B64\u63D0\u4EA4","commit.menu.revert":"\u56DE\u9000\u6B64\u63D0\u4EA4","commit.menu.merge":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.menu.rebase":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.menu.reset":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.menu.disabled.hash":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.addTag.title":"\u65B0\u5EFA\u6807\u7B7E","commit.action.createBranch.title":"\u65B0\u5EFA\u5206\u652F","commit.action.createBranch.hint":"\u53EA\u521B\u5EFA\u5F15\u7528\uFF0C\u4E0D\u4F1A\u5207\u6362\u5F53\u524D\u5DE5\u4F5C\u533A","commit.action.createBranch.checkout":"\u540C\u65F6\u68C0\u51FA","commit.action.createBranch.checkoutHint":"\u521B\u5EFA\u5206\u652F\u540E\u7ACB\u5373\u5207\u6362\u8FC7\u53BB\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.createBranch.submitCheckedOut":"\u65B0\u5EFA\u5E76\u68C0\u51FA","commit.action.checkout.title":"\u68C0\u51FA\u63D0\u4EA4","commit.action.checkout.hint":"\u8FDB\u5165\u6E38\u79BB HEAD\uFF0C\u4E0D\u521B\u5EFA\u5206\u652F\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.checkout.submit":"\u68C0\u51FA","commit.action.checkout.submitting":"\u68C0\u51FA\u4E2D\u2026","commit.action.cherryPick.title":"\u62E3\u9009\u63D0\u4EA4","commit.action.cherryPick.hint":"\u628A\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u5E94\u7528\u4E3A\u5F53\u524D\u5206\u652F\u7684\u65B0\u63D0\u4EA4\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.cherryPick.submit":"\u62E3\u9009","commit.action.cherryPick.submitting":"\u62E3\u9009\u4E2D\u2026","commit.action.revert.title":"\u56DE\u9000\u63D0\u4EA4","commit.action.revert.hint":"\u751F\u6210\u4E00\u4E2A\u53CD\u5411\u63D0\u4EA4\u6765\u62B5\u6D88\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.revert.submit":"\u56DE\u9000","commit.action.revert.submitting":"\u56DE\u9000\u4E2D\u2026","commit.action.merge.title":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.action.merge.hint":"\u628A\u6B64\u63D0\u4EA4\u5408\u5165\u5F53\u524D\u5206\u652F\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.merge.noFastForward":"\u5373\u4F7F\u53EF\u4EE5\u5FEB\u8FDB\u4E5F\u751F\u6210\u5408\u5E76\u63D0\u4EA4\uFF08--no-ff\uFF09","commit.action.merge.submit":"\u5408\u5165","commit.action.merge.submitting":"\u5408\u5165\u4E2D\u2026","commit.action.rebase.title":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.action.rebase.hint":"\u4F1A\u6539\u5199\u5F53\u524D\u5206\u652F\u5386\u53F2\uFF1A\u672C\u5206\u652F\u7684\u63D0\u4EA4\u4F1A\u9010\u4E2A\u91CD\u653E\u5230\u6B64\u63D0\u4EA4\u4E4B\u4E0A\uFF0C\u54C8\u5E0C\u5168\u90E8\u6539\u53D8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.rebase.submit":"\u53D8\u57FA","commit.action.rebase.submitting":"\u53D8\u57FA\u4E2D\u2026","commit.action.reset.title":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.action.reset.hint":"\u628A\u5F53\u524D\u5206\u652F\u6307\u5411\u8FD9\u4E2A\u63D0\u4EA4\u3002\u4E0D\u81EA\u52A8\u6682\u5B58\uFF0C\u4E5F\u4E0D\u6E05\u7406\u5DE5\u4F5C\u533A\uFF1B\u6E38\u79BB HEAD \u4E0A\u4E0D\u53EF\u7528\u3002","commit.action.reset.mode":"\u6A21\u5F0F","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF1B\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u539F\u6837\u4FDD\u7559\uFF0C\u539F\u6765\u7684\u6539\u52A8\u4ECD\u7559\u5728\u6682\u5B58\u533A\u3002","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF0C\u7D22\u5F15\u91CD\u7F6E\u4E3A\u76EE\u6807\u7684\u6811\uFF1B\u5DE5\u4F5C\u533A\u6587\u4EF6\u4E0D\u52A8\uFF0C\u539F\u6539\u52A8\u53D8\u56DE\u672A\u6682\u5B58\u3002","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD\u3001\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u90FD\u6362\u6210\u76EE\u6807\u7684\u6811\uFF0C\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u88AB\u4E22\u5F03\uFF1B\u76EE\u6807\u6811\u91CC\u5DF2\u6210\u53D7\u8DDF\u8E2A\u6587\u4EF6\u7684\u540C\u540D\u672A\u8DDF\u8E2A\u6587\u4EF6\u4E5F\u4F1A\u88AB\u8986\u76D6\u3002","commit.action.reset.detached":"\u6E38\u79BB HEAD \u4E0A\u6CA1\u6709\u53EF\u79FB\u52A8\u7684\u5206\u652F\uFF0C\u8BF7\u5148\u68C0\u51FA\u672C\u5730\u5206\u652F\u3002","commit.action.reset.branchLabel":"\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u786E\u8BA4","commit.action.reset.branchHint":"Hard \u4F1A\u4E22\u5F03\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u7684\u6539\u52A8\uFF0C\u8BF7\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u540E\u624D\u4F1A\u6267\u884C\u3002","commit.action.reset.submit":"\u91CD\u7F6E","commit.action.reset.submitting":"\u91CD\u7F6E\u4E2D\u2026","commit.action.noop":"\u5F53\u524D\u5206\u652F\u5DF2\u7ECF\u5305\u542B\u8FD9\u4E2A\u63D0\u4EA4\uFF0CHEAD \u6CA1\u6709\u53D8\u5316","commit.action.mainline":"\u4E3B\u7EBF\u7236","commit.action.mainlinePlaceholder":"\u8BF7\u9009\u62E9\u4E3B\u7EBF\u7236","commit.action.conflict":"\u52A8\u4F5C\u505C\u5728\u51B2\u7A81\uFF0C\u5DE5\u4F5C\u533A\u4FDD\u7559\u4E86\u672A\u5408\u5E76\u6587\u4EF6\uFF0C\u8BF7\u89E3\u51B3\u540E\u81EA\u884C\u7EE7\u7EED\u6216\u4E2D\u6B62","commit.action.empty":"\u6CA1\u6709\u53EF\u63D0\u4EA4\u7684\u6539\u52A8\uFF0C\u8FD9\u4E2A\u63D0\u4EA4\u5DF2\u8DF3\u8FC7","commit.action.stashConflict":"\u52A8\u4F5C\u5DF2\u5B8C\u6210\uFF0C\u4F46\u6539\u52A8\u4ECD\u7559\u5728 stash\uFF1A\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","commit.action.name":"\u540D\u79F0","commit.action.namePlaceholder.tag":"\u4F8B\u5982 v1.0.0","commit.action.namePlaceholder.branch":"\u4F8B\u5982 feat/login","commit.action.tagKind":"\u7C7B\u578B","commit.action.lightweight":"\u8F7B\u91CF","commit.action.annotated":"\u9644\u6CE8","commit.action.message":"\u8BF4\u660E","commit.action.submit":"\u521B\u5EFA","commit.action.submitting":"\u521B\u5EFA\u4E2D\u2026","commit.action.cancel":"\u53D6\u6D88","commit.action.error.hashIncomplete":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.error.nameRequired":"\u8BF7\u586B\u5199\u540D\u79F0","commit.action.error.nameShape":"\u540D\u79F0\u4E0D\u80FD\u542B\u7A7A\u683C\u3001\u4E0D\u80FD\u4EE5 - \u5F00\u5934\uFF0C\u4E5F\u4E0D\u80FD\u662F\u54C8\u5E0C\u6216\u4FEE\u8BA2\u8868\u8FBE\u5F0F","commit.action.error.nameRefs":"\u540D\u79F0\u4E0D\u80FD\u4EE5 refs/ \u5F00\u5934","commit.action.error.messageRequired":"\u9644\u6CE8\u6807\u7B7E\u9700\u8981\u586B\u5199\u8BF4\u660E","commit.action.error.mainlineRequired":"\u5FC5\u987B\u5148\u9009\u62E9\u4E3B\u7EBF\u7236\u624D\u80FD\u91CD\u653E\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4","commit.action.error.mainlineRange":"\u4E3B\u7EBF\u7236\u5FC5\u987B\u662F\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4\u771F\u5B9E\u5B58\u5728\u7684\u7236","commit.action.error.branchConfirm":"Hard \u9700\u8981\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u624D\u80FD\u6267\u884C","commit.action.error.branchMismatch":"\u8F93\u5165\u7684\u540D\u79F0\u4E0E\u5F53\u524D\u5206\u652F\u4E0D\u4E00\u81F4","commit.action.error.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","commit.action.error.sessionChanged":"\u4F1A\u8BDD\u5DF2\u5207\u6362\uFF0C\u8FD9\u6B21\u64CD\u4F5C\u5DF2\u53D6\u6D88\uFF1B\u8BF7\u5728\u65B0\u4F1A\u8BDD\u91CC\u91CD\u65B0\u6253\u5F00\u83DC\u5355","uncommitted.title":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.label":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.hint":"\u67E5\u770B\u5DE5\u4F5C\u533A\u53D8\u66F4","uncommitted.files":"\u4E2A\u6587\u4EF6","detail.title":"\u63D0\u4EA4\u8BE6\u60C5","detail.parents":"\u7236\u63D0\u4EA4","detail.noParents":"\u6839\u63D0\u4EA4","detail.files":"\u53D8\u66F4\u6587\u4EF6","detail.noFiles":"\u6CA1\u6709\u6587\u4EF6\u53D8\u66F4","detail.body":"\u63D0\u4EA4\u8BF4\u660E","detail.failed":"\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u5931\u8D25","detail.empty":"\u9009\u62E9\u4E00\u4E2A\u63D0\u4EA4\u67E5\u770B\u8BE6\u60C5","compare.action":"\u4E0E HEAD \u5BF9\u6BD4","compare.hint":"\u5728\u8BC4\u5BA1\u89C6\u56FE\u91CC\u5BF9\u6BD4\u8FD9\u4E2A\u63D0\u4EA4\u4E0E HEAD","review.action":"\u8BC4\u5BA1","review.hint":"\u8BC4\u5BA1\u6B64\u63D0\u4EA4\u7684\u6539\u52A8","reference.action":"\u5F15\u7528","reference.hint":"\u628A\u8FD9\u4E2A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","reference.disabled.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","reference.disabled.noComposer":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","reference.disabled.busy":"\u8F93\u5165\u6846\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u8BD5","reference.disabled.noSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","reference.failed":"\u65E0\u6CD5\u628A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","preview.revision":"\u8BE5\u63D0\u4EA4\u65F6\u7684\u7248\u672C","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u8BE5\u63D0\u4EA4\u7684\u7248\u672C\u2026","preview.unavailable":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u6587\u4EF6\u9884\u89C8","preview.binary":"\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.submodule":"\u5B50\u6A21\u5757\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.tooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u9884\u89C8","preview.notFound":"\u8BE5\u63D0\u4EA4\u4E2D\u627E\u4E0D\u5230\u6B64\u6587\u4EF6","preview.deleted":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.truncated":"\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 40 \u884C","preview.empty":"\uFF08\u7A7A\u6587\u4EF6\uFF09"},Tn={"tab.label":"Git","view.title":"Git","head.refresh":"Refresh","head.changes":"Changes","head.commits":"Commits","head.branches":"Branches","head.detached":"detached HEAD","head.ahead":"ahead","head.behind":"behind","workspace.title":"Switch workspace","workspace.search":"Search workspaces","workspace.empty":"No matching workspace","workspace.none":"No workspace registered yet","workspace.failed":"Could not switch workspace","state.noSession.title":"Select a conversation first","state.noSession.description":"The Git panel opens here once a conversation is selected.","state.noService.title":"Git service unavailable","state.noService.description":"The host did not mount the gitExplorer service. Check that the dsh-git-explorer host half is loaded.","state.loading":"Reading repository\u2026","state.failed.title":"Could not read the repository","state.notRepository.title":"This directory is not a Git repository","state.notRepository.description":"Initialize a repository in the session working directory, then retry.","state.emptyRepository.title":"Empty repository","state.emptyRepository.description":"There are no commits yet. Staged files will show up here.","action.retry":"Retry","branch.title":"Switch branch","branch.loading":"Loading","branch.empty":"No local branches","branch.unborn":"Empty repository","branch.current":"current","branch.worktree":"Checked out in another worktree","branch.taken":"Other worktree","branch.search":"Search branches","branch.scope":"Switch applies to","branch.noMatch":"No matching branch","branch.worktreePrefix":"Working tree","branch.worktreeSep":", ","branch.worktreeClean":"Working tree clean","branch.worktreeDirty":"Uncommitted changes in the working tree","branch.worktreeFile":"file changed","branch.worktreeFiles":"files changed","branch.worktreeUntracked":"untracked file","branch.worktreeUntrackedFiles":"untracked files","branch.stashConflict":"Changes are kept in the stash; applying them back hit a conflict","pane.resize":"Drag or use arrow keys to resize the left column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","detail.resize":"Drag or use arrow keys to resize the commit detail","detail.resizeHint":"Drag or \u2191/\u2193 to resize; double-click or Delete to reset","changes.title":"Changes","changes.empty":"Working tree clean","changes.root":"root","changes.jump":"Open in file explorer","changes.directory":"Directory","changes.staged":"Staged","changes.filter":"Filter files","changes.noMatch":"No matching file","status.added":"Added","status.modified":"Modified","status.deleted":"Deleted","status.renamed":"Renamed","status.copied":"Copied","status.typechange":"Type changed","status.untracked":"Untracked","status.conflicted":"Conflicted","history.title":"History","history.empty":"No commits yet","history.loading":"Loading commits\u2026","history.loadMore":"Load more","history.noMore":"End of history","history.loaded":"Loaded","history.total":"of","history.detailLoading":"Loading commit\u2026","history.search":"Search commit messages","history.searching":"Searching\u2026","history.noMatch":"No matching commit","history.col.graph":"Graph","history.col.subject":"Subject","history.col.time":"Date","history.col.author":"Author","history.col.hash":"Commit","history.col.resize":"Drag or use arrow keys to resize the column","history.col.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","commit.menu.copyHash":"Copy commit hash","commit.menu.copySubject":"Copy commit subject","commit.menu.checkout":"Check out this commit","commit.menu.addTag":"New tag","commit.menu.createBranch":"New branch","commit.menu.cherryPick":"Cherry-pick this commit","commit.menu.revert":"Revert this commit","commit.menu.merge":"Merge into current branch","commit.menu.rebase":"Rebase current branch on this commit","commit.menu.reset":"Reset current branch to this commit","commit.menu.disabled.hash":"Incomplete commit hash","commit.action.addTag.title":"New tag","commit.action.createBranch.title":"New branch","commit.action.createBranch.hint":"Creates the ref only; the working tree stays where it is","commit.action.createBranch.checkout":"Check out too","commit.action.createBranch.checkoutHint":"Switches to the new branch right away; uncommitted changes are stashed and restored","commit.action.createBranch.submitCheckedOut":"Create and check out","commit.action.checkout.title":"Check out commit","commit.action.checkout.hint":"Detaches HEAD without creating a branch; uncommitted changes are stashed and restored","commit.action.checkout.submit":"Check out","commit.action.checkout.submitting":"Checking out\u2026","commit.action.cherryPick.title":"Cherry-pick commit","commit.action.cherryPick.hint":"Applies this commit's change as a new commit on the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.cherryPick.submit":"Cherry-pick","commit.action.cherryPick.submitting":"Cherry-picking\u2026","commit.action.revert.title":"Revert commit","commit.action.revert.hint":"Creates an inverse commit that cancels this commit's change. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.revert.submit":"Revert","commit.action.revert.submitting":"Reverting\u2026","commit.action.merge.title":"Merge into current branch","commit.action.merge.hint":"Merges this commit into the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.merge.noFastForward":"Create a merge commit even when a fast-forward is possible (--no-ff)","commit.action.merge.submit":"Merge","commit.action.merge.submitting":"Merging\u2026","commit.action.rebase.title":"Rebase current branch on this commit","commit.action.rebase.hint":"Rewrites the current branch's history: its commits are replayed on top of this one and every hash changes. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.rebase.submit":"Rebase","commit.action.rebase.submitting":"Rebasing\u2026","commit.action.reset.title":"Reset current branch to this commit","commit.action.reset.hint":"Points the current branch at this commit. Nothing is stashed and the worktree is not cleaned; unavailable on a detached HEAD.","commit.action.reset.mode":"Mode","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD moves to the target; the index and the worktree stay as they are, so the earlier changes remain staged.","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD moves and the index is reset to the target tree; worktree files stay untouched and the earlier changes become unstaged.","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD, the index and the worktree all become the target tree; uncommitted work is discarded, and an untracked file that the target tree tracks is overwritten.","commit.action.reset.detached":"A detached HEAD has no branch to move; check out a local branch first.","commit.action.reset.branchLabel":"Type the current branch name to confirm","commit.action.reset.branchHint":"Hard discards the index and worktree changes; it runs only after the current branch name is typed in.","commit.action.reset.submit":"Reset","commit.action.reset.submitting":"Resetting\u2026","commit.action.noop":"The current branch already contains this commit; HEAD did not move","commit.action.mainline":"Mainline parent","commit.action.mainlinePlaceholder":"Choose the mainline parent","commit.action.conflict":"Stopped on a conflict; the unmerged files stay in the working tree. Resolve them and continue or abort yourself","commit.action.empty":"Nothing to commit; this commit was skipped","commit.action.stashConflict":"The action ran, but the changes stayed in the stash: applying them back hit a conflict","commit.action.name":"Name","commit.action.namePlaceholder.tag":"e.g. v1.0.0","commit.action.namePlaceholder.branch":"e.g. feat/login","commit.action.tagKind":"Kind","commit.action.lightweight":"Lightweight","commit.action.annotated":"Annotated","commit.action.message":"Message","commit.action.submit":"Create","commit.action.submitting":"Creating\u2026","commit.action.cancel":"Cancel","commit.action.error.hashIncomplete":"The commit hash is incomplete","commit.action.error.nameRequired":"Enter a name","commit.action.error.nameShape":"A name cannot contain spaces, start with a dash, or be a hash or revision","commit.action.error.nameRefs":"A name cannot start with refs/","commit.action.error.messageRequired":"An annotated tag needs a message","commit.action.error.mainlineRequired":"Choose a mainline parent before replaying this merge commit","commit.action.error.mainlineRange":"The mainline parent must be a real parent of this merge commit","commit.action.error.branchConfirm":"A hard reset needs the current branch name typed in","commit.action.error.branchMismatch":"The typed name does not match the current branch","commit.action.error.noService":"This host does not support write actions","commit.action.error.sessionChanged":"The conversation changed, so this action was cancelled; reopen the menu in the new one","uncommitted.title":"Uncommitted Changes","uncommitted.label":"Uncommitted changes","uncommitted.hint":"View working tree changes","uncommitted.files":"files","detail.title":"Commit","detail.parents":"Parents","detail.noParents":"Root commit","detail.files":"Changed files","detail.noFiles":"No file changes","detail.body":"Message","detail.failed":"Could not load the commit","detail.empty":"Select a commit to see its detail","compare.action":"Compare to HEAD","compare.hint":"Compare this commit against HEAD in the review view","review.action":"Review","review.hint":"Review this commit's changes","reference.action":"Reference","reference.hint":"Insert this commit into the composer","reference.disabled.noSession":"No session to insert into","reference.disabled.noComposer":"This host has no composer to insert into","reference.disabled.busy":"The composer is sending; try again in a moment","reference.disabled.noSource":"The reference source is not registered, so the chip could not be sent","reference.failed":"Could not insert the commit into the composer","preview.revision":"version at this commit","preview.loading":"Reading this commit's version\u2026","preview.unavailable":"Preview unavailable","preview.noService":"This host does not provide file previews","preview.binary":"Binary file, no preview","preview.submodule":"Submodule, no preview","preview.tooLarge":"File too large to preview","preview.notFound":"File not found in this commit","preview.deleted":"This commit deleted the file; showing the first parent","preview.truncated":"Truncated to the first 40 lines","preview.empty":"(empty file)"};var Hn=require("react"),Ln=14,ei="--dsh-content-font-size",Mn=Ln;function ti(e,t){return Math.max(e,Math.round(e*t/Ln))}function ni(e,t){if(e===void 0)return t;let n=Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:t}function In(){return typeof document>"u"||document.body===null?Mn:ni(document.body.style.getPropertyValue(ei),Mn)}var Kt=In(),Vt=new Set;function En(){return Kt}function ri(e){return Vt.add(e),()=>{Vt.delete(e)}}function oi(e){if(e!==Kt){Kt=e;for(let t of[...Vt])t()}}function Pn(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function ii(e){if(e===null||typeof e!="object")return;let t=e.fontSizes;if(t===null||typeof t!="object")return;let n=t.text;return typeof n=="number"&&Number.isFinite(n)&&n>0?n:void 0}function ai(e){try{let t=e.get?.("theme");if(Pn(t))return t}catch{}try{let t=e.theme;if(Pn(t))return t}catch{}}function An(e){let t=e.inject;if(typeof t!="function")return()=>{};let n,r;try{let o=t.call(e,["theme"],i=>{let s=ai(i);if(s===void 0)return;let c=()=>{try{let h=ii(s.getTheme());oi(h??In())}catch{}};c();let d=i.on?.("theme/change",c);if(typeof d!="function")return;let u=d;return n=u,u});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{n?.(),r?.()}}function Nn(e){let t=(0,Hn.useSyncExternalStore)(ri,En,En);return ti(e,t)}var qt="conversation.view",Le="git-explorer";var jt="conversation.session.header.actions",Dn="git-branch";var tt="git-explorer",Fn="gitExplorer";var B=require("react");var Wn=Object.freeze([]);function Gn(e,t){let n=t.trim();if(n==="")return e.map(o=>({branch:o,ranges:Wn}));let r=[];return e.forEach((o,i)=>{let s=si(o.name,n);s!==void 0&&r.push({match:{branch:o,ranges:ci(s)},order:i,run:li(s)})}),r.sort((o,i)=>i.run-o.run||o.order-i.order),r.map(o=>o.match)}function Ut(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(n!==void 0&&Jt(n.branch))return t}return-1}function On(e,t,n){if(e.length===0)return-1;if(n===0)return t;if(t<0)return Ut(e);for(let r=t+n;r>=0&&r<e.length;r+=n){let o=e[r];if(o!==void 0&&Jt(o.branch))return r}return t}function _n(e,t){if(t<0)return;let n=e[t];if(!(n===void 0||!Jt(n.branch)))return n.branch}function Jt(e){return e.worktreePath===void 0}function si(e,t){let n=[],r=0;for(let o=0;o<t.length;o+=1){let i=t.charAt(o).toLowerCase(),s=-1;for(let c=r;c<e.length;c+=1)if(e.charAt(c).toLowerCase()===i){s=c;break}if(s===-1)return;n.push(s),r=s+1}return n}function ci(e){let t=e[0];if(t===void 0)return Wn;let n=[],r=t,o=t+1;for(let i=1;i<e.length;i+=1){let s=e[i];if(s!==void 0){if(s===o){o=s+1;continue}n.push([r,o]),r=s,o=s+1}}return n.push([r,o]),n}function li(e){let t=0,n=0,r=-2;for(let o of e)n=o===r+1?n+1:1,r=o,n>t&&(t=n);return t}function zn(e){let t=n=>(r,o)=>e(n,{args:{request:r}},o);return{snapshot:t("snapshot"),query:t("query"),commit:t("commit"),branches:t("branches"),switchBranch:t("switchBranch"),show:t("show"),run:t("run")}}var nt="0".repeat(40);function He(e){if(e===null||typeof e!="object")return{ok:!1,message:"malformed remote response"};let t=e;if(t.ok!==!0){let r=t.error;return{ok:!1,message:typeof r?.message=="string"&&r.message!==""?r.message:typeof r?.code=="string"?r.code:"request failed"}}let n=t.value;return n!==null&&typeof n=="object"&&typeof n.ok=="boolean"?{ok:!0,result:n}:{ok:!0,result:t}}function Ie(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e!==null&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message!=="")return t.message;if(typeof t.code=="string")return t.code}return"unknown error"}var xt="service-unavailable",di=Object.freeze({status:"idle",revision:0,sessionId:null}),Xt;function ui(e){let t=di,n=-1,r=0,o=new Set,i=u=>{t=u;for(let h of[...o])h()},s=u=>t.sessionId===u&&t.status==="ready"&&t.error===void 0&&t.list!==void 0&&n===t.revision;return{subscribe(u){return o.add(u),()=>{o.delete(u)}},getSnapshot:()=>t,load:async u=>{if(s(u))return;let h=e(),p=++r,a=t.revision,y=t.sessionId===u;i({status:"loading",...y&&t.list!==void 0?{list:t.list}:{},revision:a,sessionId:u});let b=()=>p!==r||t.revision!==a;if(typeof h?.branches!="function"){if(b())return;i({status:"error",error:xt,revision:a,sessionId:u});return}try{let O=await h.branches({sessionId:u});if(b())return;let N=He(O);if(!N.ok){i({status:"error",error:N.message,revision:a,sessionId:u});return}if(N.result.ok===!1){i({status:"error",error:N.result.error.message,revision:a,sessionId:u});return}n=a,i({status:"ready",list:N.result.list,revision:a,sessionId:u})}catch(O){if(b())return;i({status:"error",error:Ie(O),revision:a,sessionId:u})}},switchTo:async(u,h)=>{let p=()=>t.sessionId!==u,a=e();if(typeof a?.switchBranch!="function")return p()||i({...t,error:xt}),{switched:!1};try{let y=await a.switchBranch({sessionId:u,name:h}),b=He(y),O=b.ok?b.result.ok===!1?b.result.error.message:void 0:b.message;if(O!==void 0)return p()||i({...t,error:O}),{switched:!1};if(p())return{switched:!0};let N=b.ok&&b.result.ok===!0?b.result:void 0,R=N===void 0?h:N.branch,P=t.list;return i({status:P===void 0?t.status:"ready",...P===void 0?{}:{list:{...P,detached:!1,headHash:null,branches:P.branches.map(S=>({...S,current:S.name===R}))}},revision:t.revision+1,sessionId:u}),N===void 0||N.stash===void 0?{switched:!0}:{switched:!0,stash:N.stash}}catch(y){return p()||i({...t,error:Ie(y)}),{switched:!1}}},bump(){i({...t,revision:t.revision+1})}}}function mi(e){return Xt=ui(e),Xt}var Bn=mi;function $n(){return Xt}var _e=require("react"),pi=Object.freeze({}),bt=null,Yt;function Vn(e){bt=e}function ze(){if(Yt!=null)return Yt;if(bt===null)return pi;let e=Kn(bt,"@deepseek-ai/dsh-client-ui-primitives"),t=Kn(bt,"react-dom"),n=e?.IconBranchOutlineRegular,r=e?.IconChevronDownOutlineRegular,o=e?.useAnchoredPosition,i=e?.useDismissOnOutsidePointer,s=t?.createPortal,c=e?.Menu;return{...typeof n=="function"?{IconBranch:n}:{},...typeof r=="function"?{IconChevron:r}:{},...typeof o=="function"?{useAnchoredPosition:o}:{},...typeof i=="function"?{useDismissOnOutsidePointer:i}:{},...typeof s=="function"?{createPortal:s}:{},...typeof c=="function"?{Menu:c}:{}}}function Kn(e,t){try{let n=e(t);return n===null||typeof n!="object"&&typeof n!="function"?void 0:n}catch{return}}var qn={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1},jn=e=>(0,_e.createElement)("svg",{...qn,className:e.className},(0,_e.createElement)("circle",{key:"root",cx:4.5,cy:3.6,r:1.6}),(0,_e.createElement)("circle",{key:"tip",cx:11.5,cy:6.2,r:1.6}),(0,_e.createElement)("circle",{key:"base",cx:4.5,cy:12.4,r:1.6}),(0,_e.createElement)("path",{key:"trunk",d:"M4.5 5.2v5.6"}),(0,_e.createElement)("path",{key:"fork",d:"M11.5 7.8c0 2.4-2.6 2.4-5.4 3"})),Un=e=>(0,_e.createElement)("svg",{...qn,width:12,height:12,viewBox:"0 0 12 12",className:e.className},(0,_e.createElement)("path",{key:"chevron",d:"M3 4.75 6 7.75l3-3"}));var V=require("react/jsx-runtime"),Jn=320,hi="min(420px, 100vw - 32px)",Xn=5,vt=8;function fi(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,side:"bottom",align:"end",gap:Xn,margin:vt})??void 0:gi(t,n)}function gi(e,t){let[n,r]=(0,B.useState)(void 0);return(0,B.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let s=i.getBoundingClientRect(),c=Math.min(Jn,Math.max(160,window.innerWidth-vt*2)),d=Math.min(Math.max(s.right-c,vt),window.innerWidth-c-vt);r({left:d,top:s.bottom+Xn,width:c})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function yi(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}xi(t,n,o,i)}function xi(e,t,n,r){(0,B.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[n,r,e,t])}function bi(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[s,c]=o;s>r&&n.push((0,V.jsx)("span",{children:e.slice(r,s)},`plain-${i}`)),n.push((0,V.jsx)("span",{className:"gx-branch-match",children:e.slice(s,c)},`hit-${i}`)),r=c}),r<e.length&&n.push((0,V.jsx)("span",{children:e.slice(r)},"tail")),n}function vi(e){let t=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t<0?{parent:"",name:e}:{parent:e.slice(0,t+1),name:e.slice(t+1)}}function wi(e,t){if(!e.dirty)return{additions:0,deletions:0,dot:!1,description:t("branch.worktreeClean")};let n=[];e.additions>0&&n.push(`+${e.additions}`),e.deletions>0&&n.push(`\u2212${e.deletions}`);let r=[];if(e.trackedFiles>0){let i=e.trackedFiles===1?t("branch.worktreeFile"):t("branch.worktreeFiles");r.push(`${e.trackedFiles} ${i}`)}if(e.untrackedFiles>0){let i=e.untrackedFiles===1?t("branch.worktreeUntracked"):t("branch.worktreeUntrackedFiles");r.push(`${e.untrackedFiles} ${i}`)}let o=n.length===0?t("branch.worktreeDirty"):`${t("branch.worktreePrefix")} ${n.join(" ")}`;return{additions:e.additions,deletions:e.deletions,dot:n.length===0,description:[o,...r].join(t("branch.worktreeSep"))}}function Yn({store:e,t}){function n({sessionId:r}){let o=(0,B.useSyncExternalStore)(e.subscribe,e.getSnapshot),[i,s]=(0,B.useState)(!1),[c,d]=(0,B.useState)(""),[u,h]=(0,B.useState)(-1),[p,a]=(0,B.useState)(null),[y,b]=(0,B.useState)(null),O=(0,B.useRef)(r);O.current=r;let N=(0,B.useRef)(null),R=(0,B.useRef)(null),P=(0,B.useRef)(null),S=(0,B.useRef)(null),D=(0,B.useRef)(null),ie=(0,B.useRef)(!1),le=(0,B.useId)(),q=(0,B.useId)(),$=ze(),C=$.createPortal!==void 0,F=$.IconBranch??jn,x=$.IconChevron??Un,T=o.list,ee=T===void 0?void 0:vi(T.root),j=(0,B.useMemo)(()=>Gn(T?.branches??[],c),[T,c]),I=(0,B.useCallback)(()=>{s(!1),d(""),b(null)},[]),ye=(0,B.useCallback)(()=>{ie.current=!0,I(),R.current?.focus({preventScroll:!0})},[I]),E=(0,B.useCallback)(()=>{ie.current=!0,I()},[I]);(0,B.useEffect)(()=>{I(),a(null),r!==void 0&&e.load(r)},[e,r,I]),(0,B.useLayoutEffect)(()=>{i&&S.current?.focus({preventScroll:!0})},[i]),(0,B.useLayoutEffect)(()=>{if(i||!ie.current)return;ie.current=!1;let _=document.activeElement;(_===null||_===document.body||_===R.current||N.current?.contains(_)===!0)&&R.current?.focus({preventScroll:!0})},[i]),(0,B.useEffect)(()=>{h(Ut(j))},[j]),(0,B.useEffect)(()=>{D.current?.scrollIntoView?.({block:"nearest"})},[u,j]),(0,B.useEffect)(()=>{if(!i)return;let _=Q=>{Q.key!=="Escape"||Q.isComposing||(Q.preventDefault(),ye())};return document.addEventListener("keydown",_),()=>document.removeEventListener("keydown",_)},[i,ye]);let G=fi($,i,R,P);yi($,N,P,C,i,E);let W=()=>{if(i){I();return}s(!0),r!==void 0&&e.load(r)},J=()=>{r!==void 0&&e.load(r)},K=async _=>{if(p!==null||_.worktreePath!==void 0)return;if(_.current){ye();return}if(r===void 0)return;a(_.name);let Q=await e.switchTo(r,_.name);if(O.current===r&&(a(null),!!Q.switched)){if(e.load(r),Q.stash?.conflict===!0){b(Q.stash);return}ye()}},Se=()=>{let _=_n(j,u);_!==void 0&&K(_)},L=_=>{if(!(_.metaKey||_.ctrlKey||_.altKey)&&!_.nativeEvent.isComposing){if(_.key==="ArrowDown"||_.key==="ArrowUp"){_.preventDefault();let Q=_.key==="ArrowDown"?1:-1;h(de=>On(j,de,Q));return}_.key==="Enter"&&(_.preventDefault(),Se())}};if(r===void 0)return null;let X=T?.branches.find(_=>_.current)?.name,he=T===void 0?t("branch.loading"):T.detached?T.headHash??t("head.detached"):X??t("branch.unborn");if(!i&&T?.isRepository!==!0)return null;let Ee=`${t("head.detached")} ${T?.headHash??""}`.trim(),ke=T?.detached===!0?Ee:he,Pe=T?.isRepository===!0?T.worktree:void 0,me=Pe===void 0?void 0:wi(Pe,t),qe=t("branch.worktreeSep"),We=me===void 0?ke:me.description,Ye=me===void 0||Pe?.dirty!==!0?`${t("branch.title")}: ${ke}`:`${t("branch.title")}: ${ke}${qe}${me.description}`,je=o.error===xt?t("state.noService.title"):o.error,Qe=(0,V.jsxs)("div",{ref:P,id:q,className:"gx-branch-panel","data-testid":"gx-branch-panel",role:"dialog","aria-label":t("branch.title"),style:{width:Jn,maxWidth:hi,...G},children:[y?.conflict===!0?(0,V.jsxs)("div",{className:"gx-branch-warning","data-testid":"gx-branch-stash-warning",role:"alert",children:[(0,V.jsx)("span",{className:"gx-branch-warning-text",children:t("branch.stashConflict")}),y.message===void 0||y.message===""?null:(0,V.jsx)("span",{className:"gx-branch-warning-detail",children:y.message})]}):null,T===void 0||ee===void 0?null:(0,V.jsxs)("div",{className:"gx-branch-scope","data-testid":"gx-branch-scope",title:T.root,children:[(0,V.jsx)("span",{className:"gx-branch-scope-label",children:t("branch.scope")}),(0,V.jsxs)("span",{className:"gx-branch-scope-path",children:[(0,V.jsx)("span",{className:"gx-branch-scope-parent",children:ee.parent}),(0,V.jsx)("span",{className:"gx-branch-scope-name",children:ee.name})]})]}),(0,V.jsx)("input",{ref:S,type:"text",className:"gx-branch-search","data-testid":"gx-branch-search",value:c,placeholder:t("branch.search"),"aria-label":t("branch.search"),role:"combobox","aria-haspopup":"listbox","aria-expanded":"true","aria-autocomplete":"list","aria-controls":T===void 0?void 0:le,"aria-activedescendant":u>=0&&T!==void 0?`${le}-option-${u}`:void 0,autoComplete:"off",autoFocus:!0,spellCheck:!1,onChange:_=>d(_.target.value),onKeyDown:L}),je!==void 0?(0,V.jsxs)("div",{className:"gx-branch-error","data-testid":"gx-branch-error",role:"alert",children:[(0,V.jsx)("span",{className:"gx-branch-error-text",children:je}),(0,V.jsx)("button",{type:"button",className:"gx-branch-retry",onClick:J,children:t("action.retry")})]}):null,o.status==="loading"&&T===void 0?(0,V.jsx)("div",{className:"gx-branch-hint",children:t("branch.loading")}):null,T!==void 0?(0,V.jsxs)("div",{className:"gx-branch-list",id:le,role:"listbox","aria-label":t("branch.title"),children:[T.branches.length===0?(0,V.jsx)("div",{className:"gx-branch-hint",children:t("branch.empty")}):null,T.branches.length>0&&j.length===0?(0,V.jsx)("div",{className:"gx-branch-nomatch","data-testid":"gx-branch-no-match",children:t("branch.noMatch")}):null,j.map((_,Q)=>{let de=_.branch,Ce=Q===u;return(0,V.jsxs)("button",{ref:Ce?D:void 0,type:"button",role:"option",id:`${le}-option-${Q}`,"aria-selected":Ce,"data-active":Ce?"true":void 0,className:"gx-branch-row","data-testid":`gx-branch-row-${de.name}`,"data-current":de.current?"true":void 0,"aria-current":de.current?"true":void 0,title:de.worktreePath===void 0?de.name:`${de.name} ${t("branch.worktree")}: ${de.worktreePath}`,disabled:p!==null||de.worktreePath!==void 0,onClick:()=>{K(de)},children:[(0,V.jsx)("span",{className:"gx-branch-row-name",children:bi(de.name,_.ranges)}),de.worktreePath===void 0?null:(0,V.jsx)("span",{className:"gx-branch-taken","data-testid":"gx-branch-row-taken",children:t("branch.taken")}),de.current?(0,V.jsx)("span",{className:"gx-branch-tag",children:t("branch.current")}):null]},de.name)})]}):null]});return(0,V.jsxs)("div",{className:"gx-branch-action",ref:N,children:[(0,V.jsxs)("button",{ref:R,type:"button",className:"gx-branch-trigger","data-testid":"gx-branch-trigger","aria-label":Ye,"aria-haspopup":"dialog","aria-expanded":i,"aria-controls":i?q:void 0,title:We,onClick:W,children:[(0,V.jsx)(F,{className:"gx-branch-icon"}),(0,V.jsx)("span",{className:"gx-branch-name",title:ke,children:he}),me===void 0||Pe?.dirty!==!0?null:(0,V.jsxs)("span",{className:"gx-branch-dirty","data-testid":"gx-branch-dirty","aria-hidden":"true",title:me.dot?t("branch.worktreeDirty"):void 0,children:[me.additions>0?(0,V.jsxs)("span",{className:"gx-branch-add",children:["+",me.additions]}):null,me.deletions>0?(0,V.jsxs)("span",{className:"gx-branch-del",children:["\u2212",me.deletions]}):null,me.dot?(0,V.jsx)("span",{className:"gx-branch-dot",children:"\u2022"}):null]}),(0,V.jsx)(x,{className:"gx-branch-chevron"})]}),i?$.createPortal===void 0?Qe:$.createPortal(Qe,document.body):null]})}return n}function Qn(e){let t=Math.max(0,e.scrollTop),n=Math.max(0,e.viewport),r=Math.max(0,e.height),o=Math.max(0,e.top);return o<t?o:o+r>t+n?Math.max(0,o+r-n):t}function wt(e,t){let n=t>0?t:1;return Math.max(1,Math.floor(Math.max(0,e)/2/n))}function kt(e){if(e.composing||e.alt||e.ctrl||e.meta||e.shift)return null;switch(e.key){case"ArrowDown":return"down";case"ArrowUp":return"up";case"Home":return"first";case"End":return"last";case"PageDown":return"pageDown";case"PageUp":return"pageUp";case"Enter":return"activate";default:return null}}function Ct(e,t,n,r=10){if(n<=0)return;let o=n-1,i=Math.max(1,Math.floor(r));switch(t){case"down":return e===void 0?0:Math.min(e+1,o);case"up":return e===void 0?o:Math.max(e-1,0);case"first":return 0;case"last":return o;case"pageDown":return Math.min(e===void 0?i:e+i,o);case"pageUp":return Math.max(e===void 0?o-i:e-i,0);default:return e===void 0?0:Math.min(Math.max(e,0),o)}}function Zn(e,t,n){return e===void 0||t<=0?!1:e>=t-Math.max(1,Math.trunc(n))}var ki={added:"A",modified:"M",deleted:"D",renamed:"R",copied:"C",typechange:"T",untracked:"U",conflicted:"!"};function Je(e){return ki[e]}var er={modified:1,typechange:2,deleted:3,added:4,copied:5,renamed:6,untracked:7,conflicted:8};function Ci(e,t){return(er[e]??0)>=(er[t]??0)?e:t}function tr(e){if(e==="??")return"untracked";let t=e[0]??".",n=e[1]??".";return t==="U"||n==="U"?"conflicted":t==="R"||n==="R"?"renamed":t==="C"||n==="C"?"copied":t==="A"||n==="A"?"added":t==="D"||n==="D"?"deleted":t==="T"||n==="T"?"typechange":"modified"}function Qt(e,t){let n=0;for(let r=0;r<t;r+=1){let o=e.indexOf(" ",n);if(o<0)return"";n=o+1}return e.slice(n)}function Ri(e){let t=e.split("\0"),n=new Map,r=o=>{let i=n.get(o.path);if(i===void 0){n.set(o.path,o);return}n.set(o.path,{...i,status:Ci(i.status,o.status),staged:i.staged||o.staged,isDirectory:i.isDirectory||o.isDirectory,...i.origPath===void 0&&o.origPath===void 0?{}:{origPath:i.origPath??o.origPath}})};for(let o=0;o<t.length;o+=1){let i=t[o];if(i===void 0||i===""||i.startsWith("#"))continue;let s=i[0];if(s==="1"){let c=i.slice(2),d=c.slice(0,2),u=Qt(c,7);u!==""&&r({path:u,status:tr(d),staged:d[0]!==".",isDirectory:!1})}else if(s==="2"){let c=i.slice(2),d=c.slice(0,2),u=Qt(c,8),h=t[o+1]??"";u!==""&&h!==""&&(o+=1,r({path:u,status:tr(d),staged:d[0]!==".",isDirectory:!1,origPath:h}))}else if(s==="u"){let c=i.slice(2),d=Qt(c,9);d!==""&&r({path:d,status:"conflicted",staged:!1,isDirectory:!1})}else if(s==="?"){let c=i.slice(2);if(c==="")continue;let d=c.endsWith("/");r({path:d?c.slice(0,-1):c,status:"untracked",staged:!1,isDirectory:d})}}return[...n.values()]}function Si(e){let t=e.lastIndexOf("/");return t<0?"":e.slice(0,t)}function Zt(e){let t=new Map;for(let n of e){let r=Si(n.path),o=t.get(r);o===void 0?t.set(r,[n]):o.push(n)}return[...t.entries()].sort(([n],[r])=>n===""?-1:r===""?1:n.localeCompare(r)).map(([n,r])=>({dir:n,files:[...r].sort((o,i)=>o.path.localeCompare(i.path))}))}function rt(e){return Zt(Ri(e))}function en(e,t=Date.now()){let n=Math.max(0,Math.floor(t/1e3)-Math.trunc(e));if(n<60)return"now";let r=Math.floor(n/60);if(r<60)return`${r}m`;let o=Math.floor(r/60);if(o<24)return`${o}h`;let i=Math.floor(o/24);if(i<7)return`${i}d`;let s=Math.floor(i/7);if(s<5)return`${s}w`;let c=Math.floor(i/30);return c<12?`${c}mo`:`${Math.floor(i/365)}y`}function Rt(e,t=Date.now()){return{shortHash:e.hash.slice(0,7),author:e.author,subject:e.subject,relative:en(e.time,t)}}function St({views:e,sessionId:t}){return(n,r=1)=>{if(n==="")return;let o=n.replace(/^\.\//u,"").replace(/\\/gu,"/"),i=Number.isFinite(r)&&r>0?Math.floor(r):1;e.open(t,"fs-explorer",`path:${o}:${i}`)}}function nr({seam:e,sessionId:t}){return(n,r,o=1)=>{let i=typeof n=="string"?n.trim().toLowerCase():"";if(i===""||typeof r!="string")return;let s=r.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(s==="")return;let c=Number.isFinite(o)&&o>0?Math.floor(o):1,d=`git:${i}:${String(c)}:${s}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("fs-explorer",d);let u=e.openViewOrSwitch("fs-explorer",d);if(u.focused){e.viewFocus?.take?.("fs-explorer");return}if(u.opened)return;e.viewFocus?.take?.("fs-explorer")}e.views?.open(t,"fs-explorer",d)!==!0&&e.openView?.("fs-explorer",d)!==!0&&e.viewFocus?.request?.("fs-explorer",d)}}function rr({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(r==="")return;let o=`compare:${r}:HEAD`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("pr-explorer",o);let i=e.openViewOrSwitch("pr-explorer",o);if(i.focused){e.viewFocus?.take?.("pr-explorer");return}if(i.opened)return;e.viewFocus?.take?.("pr-explorer")}e.views?.open(t,"pr-explorer",o)!==!0&&e.openView?.("pr-explorer",o)!==!0&&e.viewFocus?.request?.("pr-explorer",o)}}function or({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(!/^[0-9a-f]{4,64}$/u.test(r))return;let o=`commit:${r}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("review-map",o);let i=e.openViewOrSwitch("review-map",o);if(i.focused){e.viewFocus?.take?.("review-map");return}if(i.opened)return;e.viewFocus?.take?.("review-map")}e.views?.open(t,"review-map",o)!==!0&&e.openView?.("review-map",o)!==!0&&e.viewFocus?.request?.("review-map",o)}}var Ti=/^commit:([0-9a-f]{4,64})$/iu;function ir(e){if(e===void 0)return;let t=Ti.exec(e);return t===null?void 0:{hash:(t[1]??"").toLowerCase()}}var ar=24;function Tt(e,t){let n=Math.max(1,t.rowHeight||1),r=Math.max(0,t.height||0),o=Math.max(0,Math.trunc(t.overscan??6)),i=Math.max(1,Math.ceil(r/n)),s=Math.max(0,e.length-i-o*2),c=Math.floor(Math.max(0,t.scrollTop)/n)-o,d=Math.min(Math.max(c,0),s),u=Math.min(e.length,d+i+o*2);return{rows:e.slice(d,u),startIndex:d,endIndex:u}}function sr(e){let t=Math.max(1,e.rowHeight||1),n=Math.max(0,Math.trunc(e.rowCount)-1),r=Math.min(Math.max(0,Math.trunc(e.index)),n);return Qn({scrollTop:e.scrollTop,viewport:e.viewport,top:r*t,height:t})}function cr(e){let t=[],n=[],r=[],o=0,i=[],s=()=>r.length===0?o++:(r.sort((h,p)=>h-p),r.shift()??o++),c=u=>{u!==null&&!r.includes(u)&&r.push(u)},d=()=>{let u=t.indexOf(null);return u>=0?u:(t.push(null),n.push(null),t.length-1)};for(let u of e){let h=[...t],p=[...n],a=h.indexOf(u.hash),y=a>=0;y||(a=d());let b=y?n[a]??null:null;b===null&&(b=s(),n[a]=b);for(let P=0;P<h.length;P+=1)P!==a&&h[P]===u.hash&&(c(n[P]??null),t[P]=null,n[P]=null);let O=u.parents[0];O===void 0?(c(n[a]??null),t[a]=null,n[a]=null):(t[a]=O,n[a]=b);let N=[];for(let P=1;P<u.parents.length;P+=1){let S=u.parents[P];if(S===void 0)continue;let D=t.indexOf(S);D<0&&(D=d(),t[D]=S),n[D]===null&&(n[D]=s()),N.push(D)}let R=[];for(let P=0;P<h.length;P+=1){let S=h[P];if(S===null)continue;let D=p[P]??b;S===u.hash?R.push({kind:"into",from:P,to:a,color:D}):R.push({kind:"pass",from:P,to:P,color:D})}O!==void 0&&R.push({kind:"out",from:a,to:a,color:n[a]??b});for(let P of N)R.push({kind:"out",from:a,to:P,color:n[P]??b});for(i.push({lane:a,color:b,merge:u.parents.length>=2,segments:R});t.length>0&&t[t.length-1]===null;)t.pop(),n.pop()}return i}function lr(e){let t=0;for(let n of e)t=Math.max(t,n.lane,n.segments.reduce((r,o)=>Math.max(r,o.from,o.to),0));return t+1}function Ne(e){let t=e.lastIndexOf("/");return t<0?e:e.slice(t+1)}function dr(e,t){return`${e.trim().toLowerCase()}\0${t}`}function ur(e){let t=Math.max(1,Math.trunc(e)),n=new Map;return{get(r){let o=n.get(r);if(o!==void 0)return n.delete(r),n.set(r,o),o},set(r,o){if(n.delete(r),n.set(r,o),n.size>t){let i=n.keys().next();i.done||n.delete(i.value)}},get size(){return n.size}}}function mr(e,t,n,r=10,o=8){let i=Math.max(o,n.width-t.width-o),s=e.right+r;s>i&&(s=e.left-t.width-r,s<o&&(s=Math.min(i,Math.max(o,e.left))));let c=Math.max(o,n.height-t.height-o),d=e.bottom+r,u=e.top-t.height-r,h;return d<=c?h=Math.max(o,d):u>=o?h=u:h=Math.min(c,Math.max(o,e.top)),{left:s,top:h}}var pr="dsh-git-explorer-styles",Mi=`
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
  /* The author column leaves the row and the header together: dropping it from
     one template only would shift every later label off its cells. */
  .gx-author, .gx-colhead-author { display: none; }
  .gx-row, .gx-colhead {
    grid-template-columns: var(--gx-col-graph, 16px) minmax(140px, 1fr) var(--gx-col-time, 84px) var(--gx-col-hash, 68px);
  }
}
`;function hr(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${pr}"]`)!==null)return()=>{};let n=e.createElement("style");return n.dataset.dshStyle=pr,n.textContent=Mi,e.head.appendChild(n),()=>{n.remove()}}var fr="lionad.git",Ei="@",tn=60;function Pi(e){let t=e.replace(/\s+/gu," ").trim();if(t.length<=tn)return t;let n=t.slice(0,tn),r=n.lastIndexOf(" ");return`${(r>tn*.75?n.slice(0,r):n).trimEnd()}\u2026`}function Hi(e){if(!Number.isFinite(e))return"";let t=new Date(e*1e3);if(Number.isNaN(t.getTime()))return"";let n=r=>String(r).padStart(2,"0");return`${String(t.getFullYear())}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function gr(e){let n=[e.subject===""?`[git commit ${e.hash}]`:`[git commit ${e.hash}] ${e.subject}`],r=e.refs.filter(o=>o.trim()!=="").join(", ");return r!==""&&n.push(r),e.author!==""&&n.push(e.author),e.date!==""&&n.push(e.date),n.join(" \xB7 ")}function Li(e,t,n){return{hash:e.hash,subject:Pi(e.subject),refs:n.filter(r=>r.trim()!==""),author:e.author,date:Hi(e.time),short:t}}function yr(e,t,n=[]){let r=Li(e,t,n);return{kind:"git.commit",id:e.hash,label:r.subject===""?t:`${t} ${r.subject}`,clipboardText:`[git commit ${t}]`,modelText:gr(r),ref:JSON.stringify(r)}}function Ii(e){let t;try{t=JSON.parse(e)}catch{return`[git commit ${e}]`}if(t===null||typeof t!="object")return`[git commit ${e}]`;let n=t;return typeof n.hash!="string"||n.hash===""?`[git commit ${e}]`:gr({hash:n.hash,subject:typeof n.subject=="string"?n.subject:"",refs:Array.isArray(n.refs)?n.refs.filter(r=>typeof r=="string"):[],author:typeof n.author=="string"?n.author:"",date:typeof n.date=="string"?n.date:"",short:typeof n.short=="string"?n.short:""})}function Ai(e){try{let t=JSON.parse(e);if(typeof t.short=="string"&&t.short!=="")return`[git commit ${t.short}]`}catch{}return`[git commit ${e}]`}function xr(e,t){let n={source:fr,ref:t.ref,label:t.label,clipboardText:t.clipboardText,appearance:"session"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(n,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(n,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(t.clipboardText,r)?"text":"failed"}function br(e){return e.sessionId===void 0?{enabled:!1,reasonKey:"reference.disabled.noSession"}:e.hasComposer?e.sourceAvailable?e.phase!==void 0&&e.phase!=="plain"?{enabled:!1,reasonKey:"reference.disabled.busy"}:{enabled:!0}:{enabled:!1,reasonKey:"reference.disabled.noSource"}:{enabled:!1,reasonKey:"reference.disabled.noComposer"}}function vr(e){if(e===null||typeof e!="object")return{};let t=e,n=t.views,r=n?.open,o=t.openView,i=t.viewFocus,s=i?.request,c=i?.take,d=t.openViewOrSwitch,u=t.currentSessionId;return{openView:typeof r=="function"?(h,p,a)=>r.call(n,h,p,a)===!0:typeof o=="function"?(h,p,a)=>o.call(t,p,a):void 0,requestFocus:typeof s=="function"?(h,p)=>{s.call(i,h,p)}:void 0,takeFocus:typeof c=="function"?h=>{c.call(i,h)}:void 0,openViewOrSwitch:typeof d=="function"?(h,p)=>d.call(t,h,p):void 0,currentSessionId:typeof u=="function"?()=>u.call(t):void 0}}function Ni(e){if(e===null||typeof e!="object")return;let t=e;if(typeof t.id=="string"&&t.id!=="")return t.id;if(typeof t.sessionId=="string"&&t.sessionId!=="")return t.sessionId}function Di(e){let t;try{t=JSON.parse(e)}catch{return}if(t===null||typeof t!="object")return;let n=t.hash;if(typeof n!="string")return;let r=n.trim().toLowerCase();return/^[0-9a-f]{4,64}$/u.test(r)?r:void 0}function Fi(e,t,n){let r=Di(n);if(r===void 0||t===void 0||t==="")return!1;let o=e.currentSessionId?.();if(o!==void 0&&o!==t)return!1;let i=`commit:${r}`;return e.openView?.(t,Le,i)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(Le,i),e.openViewOrSwitch?.(Le)?.opened===!0?!0:(e.takeFocus?.(Le),!1)):e.openViewOrSwitch?.(Le,i)?.focused===!0}function Wi(e=()=>({})){return{trigger:Ei,name:fr,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Ai,async serialize(t){return Ii(t)}},openReference(t,n){let r=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=Ni(t)??o.currentSessionId?.();return Fi(o,i,r)}catch{return!1}}}}function Gi(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function wr(e,t){let n=Wi(t),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],s=>{s.effect(()=>(r=s.inputTriggers.registerSource(n),o),"dsh-git-explorer: commit reference source")}),i}catch{}try{let s=e.get?.("inputTriggers");if(Gi(s))return r=s.registerSource(n),i}catch{}return i}var g=require("react");var ce=require("react");function kr(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.files.filter(s=>s.path.toLowerCase().includes(n));i.length>0&&r.push({dir:o.dir,files:i})}return r}var te=require("react/jsx-runtime");function Ke(e){return e.kind==="group"?`group:${e.dir}`:`file:${e.file.path}`}function Oi(e){let t=[];for(let n of e){t.push({kind:"group",dir:n.dir,count:n.files.length});for(let r of n.files)t.push({kind:"file",file:r})}return t}function _i(e){if(e===null)return;let t=e.ownerDocument;if(e.contains(t.activeElement))return;let n=e.querySelector('button.gx-file[data-directory="false"]');n!==null&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function zi(e,t){if(e===null||t<0)return;let n=e.querySelectorAll(".gx-file, .gx-group-head")[t];n!==void 0&&(n.tagName==="BUTTON"?n.focus({preventScroll:!0}):e.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function Bi({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,te.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,te.jsxs)(te.Fragment,{children:[(0,te.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,te.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}function Cr({groups:e,stats:t,t:n,onOpen:r,claimFocus:o,onFocusClaimed:i,memory:s}){let c=(0,ce.useRef)(null),d=(0,ce.useRef)(null),[u,h]=(0,ce.useState)(()=>s?.query??""),p=(0,ce.useMemo)(()=>kr(e,u),[e,u]),a=(0,ce.useMemo)(()=>Oi(p),[p]),y=(0,ce.useMemo)(()=>a.map(Ke),[a]),b=e.reduce((x,T)=>x+T.files.length,0),O=(0,ce.useMemo)(()=>p.reduce((x,T)=>x+T.files.length,0),[p]),N=u.trim()!=="",[R,P]=(0,ce.useState)(()=>s?.cursor),S=(0,ce.useMemo)(()=>R===void 0?-1:y.indexOf(R),[R,y]),D=(0,ce.useCallback)(x=>{s!==void 0&&(x===void 0?delete s.cursor:s.cursor=x),P(x)},[s]),ie=(0,ce.useRef)(0);(0,ce.useEffect)(()=>{S>=0&&(ie.current=S)},[S]);let le=(0,ce.useRef)(a);le.current=a;let q=(0,ce.useRef)(!1);(0,ce.useEffect)(()=>{if(!o||q.current)return;if(q.current=!0,i(),S>=0){zi(d.current,S);return}_i(c.current);let x=le.current.find(T=>T.kind==="file");x!==void 0&&D(Ke(x))},[o,S,i]);let $=(0,ce.useRef)(s?.scrollTop);(0,ce.useEffect)(()=>{let x=d.current,T=$.current;x===null||T===void 0||($.current=void 0,x.scrollTop=T)},[]),(0,ce.useEffect)(()=>{if(R===void 0||S>=0||a.length===0)return;let x=a[Math.min(ie.current,a.length-1)];x!==void 0&&D(Ke(x))},[S,R,a]);let C=(0,ce.useCallback)(x=>{let T=y[x];T!==void 0&&(D(T),d.current?.focus({preventScroll:!0}))},[y]);(0,ce.useEffect)(()=>{if(S<0)return;d.current?.querySelector('[data-cursor="true"]')?.scrollIntoView?.({block:"nearest"})},[S,R]);let F=(0,ce.useCallback)(x=>{let T=kt({key:x.key,composing:x.nativeEvent.isComposing,alt:x.altKey,ctrl:x.ctrlKey,meta:x.metaKey,shift:x.shiftKey});if(T===null)return;if(x.preventDefault(),T==="activate"){let E=S<0?void 0:a[S];E?.kind==="file"&&!E.file.isDirectory&&r(E.file.path,1);return}let ee=d.current?.clientHeight??480,I=d.current?.querySelector(".gx-file, .gx-group-head")?.getBoundingClientRect().height??26,ye=Ct(S<0?void 0:S,T,a.length,wt(ee,I));ye!==void 0&&C(ye)},[S,C,r,a]);return(0,te.jsxs)("section",{ref:c,className:"gx-pane","data-testid":"git-changes",children:[(0,te.jsxs)("header",{className:"gx-pane-head",children:[(0,te.jsx)("span",{children:n("changes.title")}),(0,te.jsx)("span",{className:"gx-count",children:N?`${String(O)} / ${String(b)}`:b}),(0,te.jsx)("span",{className:"gx-spacer"}),(0,te.jsx)("input",{className:"gx-filter",type:"search",value:u,spellCheck:!1,placeholder:n("changes.filter"),"aria-label":n("changes.filter"),"data-testid":"gx-changes-filter",onChange:x=>{let T=x.currentTarget.value;s!==void 0&&(T===""?delete s.query:s.query=T),h(T)}})]}),(0,te.jsx)("div",{className:"gx-scroll",ref:d,tabIndex:0,"data-testid":"git-changes-scroll","data-page-keys":"own",onKeyDown:F,onScroll:x=>{s!==void 0&&(s.scrollTop=x.currentTarget.scrollTop)},children:b===0?(0,te.jsx)("div",{className:"gx-empty gx-empty-inline",children:(0,te.jsx)("strong",{children:n("changes.empty")})}):a.length===0?(0,te.jsx)("div",{className:"gx-empty gx-empty-inline","data-testid":"git-changes-no-match",children:(0,te.jsx)("strong",{children:n("changes.noMatch")})}):a.map(x=>x.kind==="group"?(0,te.jsxs)("div",{className:"gx-group-head","data-cursor":Ke(x)===R?"true":"false",children:[(0,te.jsx)("span",{className:"gx-group-dir",children:x.dir===""?n("changes.root"):x.dir}),(0,te.jsx)("span",{className:"gx-count",children:x.count})]},Ke(x)):(0,te.jsxs)("button",{type:"button",className:"gx-file","data-status":x.file.status,"data-directory":x.file.isDirectory?"true":"false","data-renamed":x.file.origPath===void 0?"false":"true","data-cursor":Ke(x)===R?"true":"false","data-testid":"git-change-file",title:x.file.isDirectory?`${n(`status.${x.file.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${x.file.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{D(Ke(x)),d.current?.focus({preventScroll:!0}),x.file.isDirectory||r(x.file.path,1)},children:[(0,te.jsx)("span",{className:"gx-badge","data-status":x.file.status,children:Je(x.file.status)}),(0,te.jsxs)("span",{className:"gx-file-name",children:[Ne(x.file.path),x.file.origPath===void 0?null:(0,te.jsx)("span",{className:"gx-file-orig",children:Ne(x.file.origPath)})]}),(0,te.jsx)("span",{className:"gx-file-stats",children:(0,te.jsx)(Bi,{stat:t.get(x.file.path)})})]},Ke(x)))})]})}var re=require("react"),Rr=require("react-dom");var k=require("react/jsx-runtime"),$i=200,Ki=40,Vi=24,qi=7;function ji({additions:e,deletions:t}){return e===null&&t===null?(0,k.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("span",{className:"gx-add",children:`+${String(e??0)}`}),(0,k.jsx)("span",{className:"gx-del",children:`-${String(t??0)}`})]})}function Ui(e,t,n){return e==="too-large"?n("preview.tooLarge"):e==="not-found"?n("preview.notFound"):t===""?n("preview.unavailable"):t}function Ji({preview:e,t,textRef:n}){if(e.kind==="loading")return(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.loading")});if(e.kind==="unavailable")return(0,k.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,k.jsx)("strong",{children:t("preview.unavailable")}),(0,k.jsx)("span",{className:"gx-preview-note",children:e.message})]});let{page:r}=e;return r.kind==="binary"||r.kind==="submodule"?(0,k.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,k.jsx)("strong",{children:t("preview.unavailable")}),(0,k.jsx)("span",{className:"gx-preview-note",children:r.kind==="binary"?t("preview.binary"):`${t("preview.submodule")} \xB7 ${r.revision.slice(0,12)}`})]}):(0,k.jsxs)(k.Fragment,{children:[r.text===""?(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.empty")}):(0,k.jsx)("pre",{ref:n,className:"gx-preview-text",children:r.text}),r.source==="first-parent"?(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.deleted")}):null,r.eof?null:(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.truncated")})]})}function Xi({preview:e,hash:t,t:n}){let r=(0,re.useRef)(null),o=(0,re.useRef)(null),[i,s]=(0,re.useState)(null),[c,d]=(0,re.useState)(!1);return(0,re.useLayoutEffect)(()=>{let u=r.current;if(u===null)return;let h=u.getBoundingClientRect();s(mr(e.anchor,{width:h.width,height:h.height},{width:window.innerWidth,height:window.innerHeight}));let p=o.current;d(p!==null&&p.scrollHeight>p.clientHeight+1)},[e]),typeof document>"u"?null:(0,Rr.createPortal)((0,k.jsxs)("div",{ref:r,className:"gx-preview","data-testid":"gx-preview-card","data-clipped":c?"true":"false",role:"tooltip",style:{position:"fixed",pointerEvents:"none",left:i?.left??0,top:i?.top??0,visibility:i===null?"hidden":"visible"},children:[(0,k.jsxs)("div",{className:"gx-preview-head",children:[(0,k.jsx)("span",{className:"gx-badge","data-status":e.file.status,title:n(`status.${e.file.status}`),children:Je(e.file.status)}),(0,k.jsx)("span",{className:"gx-preview-name",title:e.file.path,children:Ne(e.file.path)}),(0,k.jsx)("span",{className:"gx-preview-rev",children:`${t.slice(0,qi)} \xB7 ${n("preview.revision")}`})]}),(0,k.jsx)("div",{className:"gx-preview-body",children:(0,k.jsx)(Ji,{preview:e,t:n,textRef:o})})]}),document.body)}function Sr({sessionId:e,hash:t,remote:n,t:r,onSelect:o,onOpenFile:i,onCompareToHead:s,onReviewCommit:c,refs:d,inputActions:u,phase:h,sourceAvailable:p,onReference:a}){let[y,b]=(0,re.useState)({kind:"idle"}),[O,N]=(0,re.useState)(0),R=(0,re.useRef)(new Map),P=(0,re.useRef)(!1),[S,D]=(0,re.useState)({kind:"idle"}),ie=(0,re.useRef)(ur(Vi)),le=(0,re.useRef)(void 0),q=(0,re.useRef)(void 0),$=(0,re.useRef)(void 0),C=(0,re.useRef)(null),F=(0,re.useCallback)(()=>{le.current=void 0,q.current!==void 0&&(window.clearTimeout(q.current),q.current=void 0),$.current?.abort(),$.current=void 0,D(E=>E.kind==="idle"?E:{kind:"idle"})},[]),x=(0,re.useCallback)((E,G)=>{if(F(),t===void 0)return;let W=G.getBoundingClientRect(),J={left:W.left,top:W.top,right:W.right,bottom:W.bottom},K=dr(t,E.path);le.current=K,q.current=window.setTimeout(()=>{if(q.current=void 0,le.current!==K)return;let Se=ie.current.get(K);if(Se!==void 0){D({kind:"ready",file:E,anchor:J,page:Se});return}if(e===void 0||n===void 0||typeof n.show!="function"){D({kind:"unavailable",file:E,anchor:J,message:r("preview.noService")});return}let L=new AbortController;$.current=L,D({kind:"loading",file:E,anchor:J}),Promise.resolve().then(()=>n.show({sessionId:e,hash:t,path:E.path,offset:1,limit:Ki},L.signal)).then(X=>{if(L.signal.aborted||le.current!==K)return;let he=He(X);if(!he.ok){D({kind:"unavailable",file:E,anchor:J,message:he.message});return}let Ee=he.result;if(!Ee.ok){D({kind:"unavailable",file:E,anchor:J,message:Ui(Ee.error.code,Ee.error.message,r)});return}ie.current.set(K,Ee.page),D({kind:"ready",file:E,anchor:J,page:Ee.page})}).catch(X=>{L.signal.aborted||le.current!==K||D({kind:"unavailable",file:E,anchor:J,message:Ie(X)})}).finally(()=>{$.current===L&&($.current=void 0)})},$i)},[F,t,n,e,r]);(0,re.useEffect)(()=>{if(t===void 0){b({kind:"idle"});return}let E=R.current.get(t);if(E!==void 0){b({kind:"ready",detail:E});return}if(n===void 0||e===void 0){b({kind:"failed",message:r("state.noService.description")});return}let G=!0;return b({kind:"loading"}),Promise.resolve().then(()=>n.commit({sessionId:e,hash:t})).then(W=>{if(!G)return;let J=He(W);if(!J.ok){b({kind:"failed",message:J.message});return}let K=J.result;K.ok?(R.current.set(t,K.detail),b({kind:"ready",detail:K.detail})):b({kind:"failed",message:K.error.message===""?K.error.code:K.error.message})}).catch(W=>{G&&b({kind:"failed",message:Ie(W)})}),()=>{G=!1}},[t,n,e,O,r]),(0,re.useEffect)(()=>{if(S.kind==="idle")return;let E=G=>{G.key==="Escape"&&F()};return document.addEventListener("keydown",E),()=>document.removeEventListener("keydown",E)},[S.kind,F]),(0,re.useEffect)(()=>{let E=C.current;if(E===null)return;let G=()=>F();return E.addEventListener("scroll",G,{passive:!0}),()=>E.removeEventListener("scroll",G)},[F]),(0,re.useEffect)(()=>{F()},[t,O,e,n,F]),(0,re.useEffect)(()=>()=>{le.current=void 0,q.current!==void 0&&window.clearTimeout(q.current),$.current?.abort()},[]);let T=Rt(y.kind==="ready"?y.detail:{hash:t??"",parents:[],author:"",time:Math.floor(Date.now()/1e3),subject:""}),ee=br({sessionId:e,hasComposer:u!==void 0&&typeof u.captureInsertion=="function",phase:h,sourceAvailable:p===!0}),j=ee.enabled&&y.kind==="ready"&&a!==void 0,I=ee.enabled?y.kind==="ready"?void 0:r("detail.empty"):r(ee.reasonKey),ye=()=>{if(!(!j||P.current||y.kind!=="ready"||a===void 0)){P.current=!0;try{a(yr(y.detail,T.shortHash,d??[]))==="failed"&&window.console?.warn?.(`[dsh-git-explorer] ${r("reference.failed")}`)}finally{P.current=!1}}};return(0,k.jsxs)("section",{className:"gx-detail","data-testid":"git-detail",children:[(0,k.jsxs)("header",{className:"gx-detail-head",children:[(0,k.jsx)("span",{children:r("detail.title")}),t===void 0?null:(0,k.jsx)("span",{className:"gx-hash",children:T.shortHash}),(0,k.jsx)("span",{className:"gx-spacer",style:{flex:1}}),s===void 0||t===void 0?null:(0,k.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-compare-head",title:r("compare.hint"),onClick:()=>s(t),children:r("compare.action")}),c===void 0||t===void 0?null:(0,k.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-review-commit",title:r("review.hint"),onClick:()=>c(t),children:r("review.action")}),(0,k.jsx)("button",{type:"button",className:"gx-refbtn",disabled:!j,"aria-disabled":!j,title:I??r("reference.hint"),"data-testid":"gx-reference-commit",onClick:ye,children:r("reference.action")})]}),(0,k.jsx)("div",{className:"gx-detail-body",ref:C,children:y.kind==="idle"?(0,k.jsx)("div",{className:"gx-skeleton",children:r("detail.empty")}):y.kind==="loading"?(0,k.jsx)("div",{className:"gx-skeleton",children:r("history.detailLoading")}):y.kind==="failed"?(0,k.jsxs)("div",{className:"gx-empty gx-empty-inline",children:[(0,k.jsx)("strong",{children:r("detail.failed")}),(0,k.jsx)("span",{children:y.message}),(0,k.jsx)("button",{type:"button",className:"gx-btn",onClick:()=>N(E=>E+1),children:r("action.retry")})]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("div",{className:"gx-detail-subject",children:y.detail.subject}),(0,k.jsxs)("div",{className:"gx-detail-meta",children:[(0,k.jsx)("span",{className:"gx-author",children:y.detail.author}),(0,k.jsx)("span",{children:T.relative}),(0,k.jsx)("span",{title:new Date(y.detail.time*1e3).toLocaleString(),children:new Date(y.detail.time*1e3).toLocaleDateString()})]}),(0,k.jsxs)("div",{className:"gx-parents",children:[(0,k.jsx)("span",{className:"gx-parents-label",children:r("detail.parents")}),y.detail.parents.length===0?(0,k.jsx)("span",{className:"gx-parents-label",children:r("detail.noParents")}):y.detail.parents.map(E=>(0,k.jsx)("button",{type:"button",className:"gx-parent",title:E,onClick:()=>o(E),children:E.slice(0,7)},E))]}),y.detail.body===""?null:(0,k.jsx)("pre",{className:"gx-body-text",children:y.detail.body}),(0,k.jsxs)("div",{className:"gx-detail-files",children:[(0,k.jsx)("div",{className:"gx-detail-files-title",children:`${r("detail.files")} \xB7 ${String(y.detail.files.length)}`}),y.detail.files.length===0?(0,k.jsx)("div",{className:"gx-skeleton",children:r("detail.noFiles")}):Zt(y.detail.files).map(E=>(0,k.jsxs)("div",{className:"gx-detail-group",children:[(0,k.jsx)("div",{className:"gx-detail-dir",children:E.dir===""?r("changes.root"):E.dir}),E.files.map(G=>(0,k.jsxs)("button",{type:"button",className:"gx-detail-file","data-testid":"gx-detail-file",title:G.path,onClick:()=>i?.(G.path),onMouseEnter:W=>x(G,W.currentTarget),onMouseLeave:F,children:[(0,k.jsx)("span",{className:"gx-badge","data-status":G.status,children:Je(G.status)}),(0,k.jsxs)("span",{className:"gx-file-name",children:[Ne(G.path),G.origPath===void 0?null:(0,k.jsx)("span",{className:"gx-file-orig",children:Ne(G.origPath)})]}),(0,k.jsx)("span",{className:"gx-file-stats",children:(0,k.jsx)(ji,{additions:G.additions,deletions:G.deletions})})]},G.path))]},E.dir===""?".":E.dir))]})]})}),S.kind==="idle"?null:(0,k.jsx)(Xi,{preview:S,hash:t??"",t:r})]})}var oe=require("react/jsx-runtime");function Yi(e,t){let n=0,r=0,o=0;for(let i of e)for(let s of i.files){let c=t.get(s.path);c!==void 0&&(n+=c.additions??0,r+=c.deletions??0,o+=1)}return{additions:n,deletions:r,counted:o}}function Tr({groups:e,stats:t,t:n,onOpen:r}){let o=e.reduce((s,c)=>s+c.files.length,0),i=Yi(e,t);return(0,oe.jsxs)("section",{className:"gx-detail","data-testid":"git-working-tree",children:[(0,oe.jsxs)("header",{className:"gx-detail-head",children:[(0,oe.jsx)("strong",{className:"gx-detail-subject",children:n("uncommitted.title")}),(0,oe.jsx)("span",{className:"gx-count",children:`${String(o)} ${n("uncommitted.files")}`}),(0,oe.jsx)("span",{className:"gx-spacer"}),i.counted===0?null:(0,oe.jsxs)("span",{className:"gx-detail-stats",children:[(0,oe.jsx)("span",{className:"gx-add",children:`+${String(i.additions)}`}),(0,oe.jsx)("span",{className:"gx-del",children:`-${String(i.deletions)}`})]})]}),(0,oe.jsx)("div",{className:"gx-detail-body","data-testid":"git-working-tree-body",children:e.map(s=>(0,oe.jsxs)("div",{className:"gx-detail-group",children:[(0,oe.jsxs)("div",{className:"gx-group-head",children:[(0,oe.jsx)("span",{className:"gx-group-dir",children:s.dir===""?n("changes.root"):s.dir}),(0,oe.jsx)("span",{className:"gx-count",children:s.files.length})]}),s.files.map(c=>(0,oe.jsxs)("button",{type:"button",className:"gx-file","data-status":c.status,"data-directory":c.isDirectory?"true":"false","data-testid":"git-change-file",title:c.isDirectory?`${n(`status.${c.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${c.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{c.isDirectory||r(c.path,1)},children:[(0,oe.jsx)("span",{className:"gx-badge","data-status":c.status,children:Je(c.status)}),(0,oe.jsxs)("span",{className:"gx-file-name",children:[Ne(c.path),c.origPath===void 0?null:(0,oe.jsx)("span",{className:"gx-file-orig",children:Ne(c.origPath)})]}),(0,oe.jsx)("span",{className:"gx-file-stats",children:(0,oe.jsx)(Qi,{stat:t.get(c.path)})})]},c.path))]},s.dir))})]})}function Qi({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,oe.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,oe.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}var U=require("react");var Zi=/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;function ot(e){return Zi.test(e)}function ea(e){let t=e.trim();return t===""?"nameRequired":t!==e||e==="HEAD"||e.startsWith("-")?"nameShape":e.startsWith("refs/")?"nameRefs":/\s/u.test(e)||e.includes("..")||e.includes("@{")?"nameShape":null}function Er(e,t){return{kind:e,target:t,name:"",tagKind:"lightweight",message:"",phase:"editing",...e==="merge"?{noFastForward:!0}:{},...e==="reset"?{resetMode:"soft"}:{}}}function Pr(e,t){return e.phase==="submitting"?e:{...e,...t,issue:void 0,error:void 0,notice:void 0}}function ta(e,t,n,r){if(!ot(e.target.hash))return{ok:!1,issue:"hashIncomplete"};if(e.kind==="checkout")return{ok:!0,request:{sessionId:t,operation:"checkout",hash:e.target.hash}};if(e.kind==="merge"||e.kind==="rebase")return ra(e,t,n);if(e.kind==="cherry-pick")return Mr(e,"cherry-pick",t);if(e.kind==="revert")return Mr(e,"revert",t);if(e.kind==="reset")return na(e,t,n,r);let o=ea(e.name);return o!==null?{ok:!1,issue:o}:e.kind==="add-tag"?e.tagKind==="annotated"&&e.message.trim()===""?{ok:!1,issue:"messageRequired"}:{ok:!0,request:{sessionId:t,operation:"add-tag",hash:e.target.hash,name:e.name,kind:e.tagKind,...e.tagKind==="annotated"?{message:e.message}:{}}}:{ok:!0,request:{sessionId:t,operation:"create-branch",hash:e.target.hash,name:e.name,checkout:e.checkout===!0}}}function na(e,t,n,r){let o=n!==void 0&&ot(n)?{expectedHead:n}:{},i=e.resetMode??"soft",s=nn(e,r);return s!==null?{ok:!1,issue:s}:i!=="hard"?{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,...o}}:{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,expectedBranch:r??"",...o}}}function nn(e,t){return e.kind!=="reset"||(e.resetMode??"soft")!=="hard"?null:t==null||t===""||e.name===""?"branchConfirm":e.name!==t?"branchMismatch":null}function ra(e,t,n){let r=n!==void 0&&ot(n)?{expectedHead:n}:{};return e.kind==="rebase"?{ok:!0,request:{sessionId:t,operation:"rebase",hash:e.target.hash,...r}}:{ok:!0,request:{sessionId:t,operation:"merge",hash:e.target.hash,noFastForward:e.noFastForward!==!1,...r}}}function Mr(e,t,n){let r=e.target.parents?.length??0;if(r<=1)return{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash}};let o=e.mainline;return o===void 0?{ok:!1,issue:"mainlineRequired"}:!Number.isInteger(o)||o<1||o>r?{ok:!1,issue:"mainlineRange"}:{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash,mainline:o}}}function Hr(e,t,n,r){if(e.phase!=="editing")return{state:e};let o=ta(e,t,n,r);return o.ok?{state:{...e,phase:"submitting",issue:void 0,error:void 0},request:o.request}:{state:{...e,issue:o.issue,error:void 0}}}function Mt(e,t){return{...e,phase:"editing",issue:void 0,error:t}}function Lr(e,t){return{...e,phase:"editing",issue:void 0,error:void 0,notice:t}}function Ir(e){if(!e.ok)return e.error.message===""?e.error.code:e.error.message}function Ar(e){if(!e.ok||e.outcome!=="partial")return;let t=e.conflictedPaths.join(", ");return t!==""?t:e.message===void 0?"":e.message}var we="uncommitted",Et={copyHash:"commit.copy.hash",copySubject:"commit.copy.subject"},ve={checkout:"commit.action.checkout",addTag:"commit.action.addTag",createBranch:"commit.action.createBranch",cherryPick:"commit.action.cherryPick",revert:"commit.action.revert",merge:"commit.action.merge",rebase:"commit.action.rebase",reset:"commit.action.reset"};function rn(e){if(!(e===void 0||e.hash===we))return e.parents!==void 0&&e.parents.length>1?{hash:e.hash,subject:e.subject,parents:e.parents}:{hash:e.hash,subject:e.subject}}function Nr(e,t,n={}){if(e===void 0)return[];let r=[{id:Et.copyHash,label:t("commit.menu.copyHash"),group:"copy"},{id:Et.copySubject,label:t("commit.menu.copySubject"),group:"copy"}];if(n.canRun!==!0)return r;let o=[],i=!ot(e.hash),s=i?t("commit.menu.disabled.hash"):void 0,c=(d,u,h="create")=>({id:d,label:u,group:h,...i?{disabled:!0,reason:s}:{}});return o.push(c(ve.addTag,t("commit.menu.addTag"))),o.push(c(ve.createBranch,t("commit.menu.createBranch"))),n.canCheckout===!0&&o.push(c(ve.checkout,t("commit.menu.checkout"),"checkout")),n.canReplay===!0&&(o.push(c(ve.cherryPick,t("commit.menu.cherryPick"),"replay")),o.push(c(ve.revert,t("commit.menu.revert"),"replay"))),n.canIntegrate===!0&&(o.push(c(ve.merge,t("commit.menu.merge"),"integrate")),o.push(c(ve.rebase,t("commit.menu.rebase"),"integrate"))),n.canReset===!0&&o.push(c(ve.reset,t("commit.menu.reset"),"reset")),o.push(...r),o}function Dr(e){if(e===ve.checkout)return"checkout";if(e===ve.addTag)return"add-tag";if(e===ve.createBranch)return"create-branch";if(e===ve.cherryPick)return"cherry-pick";if(e===ve.revert)return"revert";if(e===ve.merge)return"merge";if(e===ve.rebase)return"rebase";if(e===ve.reset)return"reset"}function Fr(e,t){if(t===Et.copyHash)return e.hash;if(t===Et.copySubject)return e.subject}function Wr(e,t=40){if(e.length<=t)return e;let n=t-3,r=Math.ceil(n*.6),o=n-r;return`${e.slice(0,r)}...${e.slice(e.length-o)}`}var it=require("react/jsx-runtime");function Gr(e){return`var(--gx-lane-${String(Math.abs(e)%8)})`}function Or({row:e,laneCount:t,height:n}){let r=Math.min(116,Math.max(36,t*12)),o=r/Math.max(1,t),i=d=>d*o+o/2,s=n/2,c=e.segments.map((d,u)=>{let h=i(d.from),p=i(d.to),a=d.kind==="pass"?`M ${String(h)} 0 L ${String(p)} ${String(n)}`:d.kind==="into"?`M ${String(h)} 0 C ${String(h)} ${String(n*.55)}, ${String(p)} ${String(n*.45)}, ${String(p)} ${String(s)}`:`M ${String(h)} ${String(s)} C ${String(h)} ${String(n*.55)}, ${String(p)} ${String(n*.45)}, ${String(p)} ${String(n)}`;return(0,it.jsx)("path",{d:a,fill:"none",stroke:Gr(d.color),strokeWidth:1.4,strokeLinecap:"round"},`${d.kind}-${String(d.from)}-${String(d.to)}-${String(u)}`)});return(0,it.jsxs)("svg",{className:"gx-graph",width:r,height:n,viewBox:`0 0 ${String(r)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:[c,(0,it.jsx)("circle",{cx:i(e.lane),cy:s,r:e.merge?4:3.2,fill:Gr(e.color),stroke:"var(--gx-panel)",strokeWidth:1})]})}var on="git-explorer.leftColumnWidth";function an(e){return Math.min(560,Math.max(240,e))}function zr(e){if(e==null)return null;let t;try{t=e.getItem(on)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<240||n>560?null:n}function Pt(e,t){let n=Math.round(an(t));if(e!=null)try{e.setItem(on,String(n))}catch{}return n}function Br(e){if(e!=null)try{e.removeItem(on)}catch{}}function at(e,t){return Math.round(e)===Math.round(t)}var _r=16;function $r(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-_r};case"ArrowRight":return{kind:"nudge",delta:_r};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var st=[{id:"time",min:56,max:160,fallback:84},{id:"author",min:56,max:200,fallback:96},{id:"hash",min:48,max:120,fallback:68}],cn="git-explorer.historyColumns",Kr=16,De={time:84,author:96,hash:68};function Vr(e){return st.find(n=>n.id===e)??{id:e,min:48,max:400,fallback:96}}function ln(e,t){let n=Vr(e);return Math.min(n.max,Math.max(n.min,t))}function sn(e,t){let n=e[t];if(typeof n!="number"||!Number.isFinite(n))return null;let r=Vr(t);return n<r.min||n>r.max?null:n}function oa(e){let t;try{t=JSON.parse(e)}catch{return null}return typeof t!="object"||t===null||Array.isArray(t)?null:t}function dn(e){if(e==null)return De;let t;try{t=e.getItem(cn)}catch{return De}if(t===null)return De;let n=oa(t);return n===null?De:{time:sn(n,"time")??De.time,author:sn(n,"author")??De.author,hash:sn(n,"hash")??De.hash}}function ia(e,t){if(e==null)return;let n={};for(let r of st){let o=t[r.id];o!==De[r.id]&&(n[r.id]=o)}try{Object.keys(n).length===0?e.removeItem(cn):e.setItem(cn,JSON.stringify(n))}catch{}}function Ht(e,t,n){let r=Math.round(ln(t,n)),o={...dn(e),[t]:r};return ia(e,o),o}function qr(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-Kr};case"ArrowRight":return{kind:"nudge",delta:Kr};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}function jr(e,t){return at(e,t)}var H=require("react/jsx-runtime");var aa=12;function sa(e,t,n,r){if(e===void 0)return;if(e===we)return n?0:void 0;let o=t.findIndex(i=>i.hash===e);return o<0?void 0:o+r}function un(e){return Math.min(116,Math.max(36,e*12))}function ca(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function Ur(e){return e.nativeEvent.isComposing?!1:e.key==="ContextMenu"?!e.altKey&&!e.ctrlKey&&!e.metaKey:e.key==="F10"&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey}function la({commit:e,rowIndex:t,row:n,laneCount:r,rowHeight:o,top:i,selected:s,head:c,cursor:d,onSelect:u,onOpenMenu:h}){return(0,H.jsxs)("button",{type:"button",className:"gx-row",style:{top:i},"data-selected":s?"true":"false","data-head":c?"true":"false","data-cursor":d?"true":"false","data-row-index":String(t),"data-testid":"git-history-row",title:`${e.hash.slice(0,7)} ${e.subject}`,onClick:()=>u(e.hash),onContextMenu:p=>{h!==void 0&&(p.preventDefault(),p.stopPropagation(),h(p.clientX,p.clientY,p.currentTarget))},onKeyDown:p=>{if(h===void 0||!Ur(p))return;p.preventDefault(),p.stopPropagation();let a=p.currentTarget.getBoundingClientRect();h(a.left,a.bottom,p.currentTarget)},children:[n===void 0?(0,H.jsx)("span",{className:"gx-graph",style:{width:un(r)}}):(0,H.jsx)(Or,{row:n,laneCount:r,height:o}),(0,H.jsxs)("span",{className:"gx-subject",children:[(0,H.jsx)("span",{className:"gx-refs","data-testid":"git-history-refs",children:e.refs.map(p=>(0,H.jsxs)("span",{className:"gx-ref","data-kind":p.kind,children:[(0,H.jsx)("span",{className:"gx-ref-name",children:Wr(p.name)}),(0,H.jsx)("span",{className:"gx-ref-tip",role:"tooltip",children:p.name})]},`${p.kind}:${p.name}`))}),(0,H.jsx)("span",{className:"gx-subject-text",children:e.subject})]}),(0,H.jsx)("span",{className:"gx-time",title:new Date(e.time*1e3).toLocaleString(),children:en(e.time)}),(0,H.jsx)("span",{className:"gx-author",children:e.author}),(0,H.jsx)("span",{className:"gx-hash",children:e.hash.slice(0,7)})]})}function da({summary:e,laneCount:t,rowHeight:n,top:r,selected:o,cursor:i,t:s,onSelect:c}){let d=un(t),h=d/Math.max(1,t)/2,p=0,a=0,y=0;for(let b of e.groups)for(let O of b.files){let N=e.stats.get(O.path);N!==void 0&&(p+=N.additions??0,a+=N.deletions??0,y+=1)}return(0,H.jsxs)("button",{type:"button",className:"gx-row gx-uncommitted",style:{top:r},"data-selected":o?"true":"false","data-cursor":i?"true":"false","data-testid":"git-uncommitted-row",title:s("uncommitted.hint"),onClick:c,children:[(0,H.jsx)("svg",{className:"gx-graph",width:d,height:n,viewBox:`0 0 ${String(d)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:(0,H.jsx)("circle",{"data-testid":"git-uncommitted-node",cx:h,cy:n/2,r:3.6,fill:"none",stroke:"var(--gx-accent)",strokeWidth:1.6,"aria-hidden":"true"})}),(0,H.jsx)("span",{className:"gx-subject gx-uncommitted-label",children:(0,H.jsx)("span",{className:"gx-subject-text",children:`${s("uncommitted.label")} (${String(e.fileCount)})`})}),(0,H.jsx)("span",{className:"gx-time",children:y===0?null:(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)("span",{className:"gx-add",children:`+${String(p)}`})," ",(0,H.jsx)("span",{className:"gx-del",children:`-${String(a)}`})]})}),(0,H.jsx)("span",{className:"gx-author"}),(0,H.jsx)("span",{className:"gx-hash"})]})}var ua=[{id:"graph",key:"history.col.graph"},{id:"subject",key:"history.col.subject"},{id:"time",key:"history.col.time"},{id:"author",key:"history.col.author"},{id:"hash",key:"history.col.hash"}];function ma({widths:e,gutter:t,t:n,onPointerDown:r,onPointerMove:o,onPointerEnd:i,onKeyDown:s,onReset:c}){let d=u=>st.find(h=>h.id===u);return(0,H.jsx)("div",{className:"gx-colhead","data-testid":"git-history-colhead",style:{paddingRight:t===0?void 0:t},children:ua.map(u=>{let h=u.id==="graph"||u.id==="subject"?void 0:d(u.id);return(0,H.jsxs)("span",{className:`gx-colhead-cell gx-colhead-${u.id}`,children:[(0,H.jsx)("span",{className:"gx-colhead-label",children:n(u.key)}),h===void 0?null:(0,H.jsx)("span",{className:"gx-col-handle",role:"separator","aria-orientation":"vertical","aria-label":`${n("history.col.resize")}: ${n(u.key)}`,"aria-valuemin":h.min,"aria-valuemax":h.max,"aria-valuenow":e[h.id],title:n("history.col.resizeHint"),tabIndex:0,"data-testid":`gx-col-handle-${h.id}`,onPointerDown:p=>r(h.id,p),onPointerMove:o,onPointerUp:i,onPointerCancel:i,onLostPointerCapture:i,onKeyDown:p=>s(h.id,p),onDoubleClick:()=>c(h.id)})]},u.id)})})}function Jr(e){let{commits:t,graph:n,selectedHash:r,headHash:o,total:i,hasMore:s,loadingMore:c,loadError:d,searching:u,search:h,t:p,onSelect:a,onLoadMore:y,onSearch:b,onSelectUncommitted:O,onCommitMenu:N,memory:R}=e,P=(0,U.useRef)(null),[S,D]=(0,U.useState)(0),[ie,le]=(0,U.useState)(0),q=(0,U.useRef)(!1),[$]=(0,U.useState)(()=>e.columnStorage===void 0?ca():e.columnStorage),[C,F]=(0,U.useState)(()=>dn($)),[x,T]=(0,U.useState)(0),ee=Nn(ar),j=(0,U.useRef)(null),[I,ye]=(0,U.useState)(void 0),E=e.workingTree,G=E!==void 0&&E.fileCount>0,W=G?1:0,J=t.length+W,K=r===void 0?-1:r===we?G?0:-1:t.findIndex(f=>f.hash===r)+(G?1:0),Se=I===void 0?void 0:I<W?we:t[I-W]?.hash,L=(0,U.useRef)(void 0),X=(0,U.useCallback)(f=>{if(R!==void 0){let v=f===void 0?void 0:f<W?we:t[f-W]?.hash;v===void 0?delete R.cursor:R.cursor=v}ye(f)},[R,t,W]),he=(0,U.useRef)(R?.cursor),Ee=(0,U.useRef)(R?.scrollTop);(0,U.useEffect)(()=>{if(he.current===void 0)return;if(I!==void 0){he.current=void 0;return}let f=sa(he.current,t,G,W);f!==void 0&&(he.current=void 0,X(f))},[t,I,G,W]),(0,U.useEffect)(()=>{let f=P.current,v=Ee.current;f===null||v===void 0||(Ee.current=void 0,f.scrollTop=v,D(f.scrollTop))},[]),(0,U.useEffect)(()=>{let f=P.current;if(f===null)return;let v=()=>{le(f.clientHeight),T(Math.max(0,f.offsetWidth-f.clientWidth))};if(v(),typeof ResizeObserver>"u")return;let ue=new ResizeObserver(v);return ue.observe(f),()=>ue.disconnect()},[t.length]),(0,U.useEffect)(()=>{c||(q.current=!1)},[c]);let ke=(0,U.useCallback)(()=>{!s||c||q.current||(q.current=!0,y())},[s,c,y]),Pe=f=>{let v=f.currentTarget;D(v.scrollTop),R!==void 0&&(R.scrollTop=v.scrollTop),v.scrollTop+v.clientHeight>=v.scrollHeight-160&&ke()};(0,U.useEffect)(()=>{let f=Se;if(f===void 0)return;let v=f===we?G?0:-1:t.findIndex(ue=>ue.hash===f)+W;v!==I&&v>=0?X(v):v<0&&X(void 0)},[t,I,Se,G,W]),(0,U.useEffect)(()=>{let f=L.current!==r;L.current=r,!(!f||I===void 0||r===void 0)&&K>=0&&K!==I&&X(K)},[r,t,I,K]),(0,U.useEffect)(()=>{if(I===void 0)return;let f=P.current;if(f===null)return;let v=sr({scrollTop:f.scrollTop,viewport:f.clientHeight===0?480:f.clientHeight,rowHeight:ee,index:I,rowCount:J});v!==f.scrollTop&&(f.scrollTop=v,D(v),R!==void 0&&(R.scrollTop=v))},[I,J,ee,R]),(0,U.useEffect)(()=>{if(I===void 0)return;let f=I-W;f<0||!Zn(f,t.length,aa)||ke()},[I,t.length,ke,W]);let me=(0,U.useCallback)(f=>{if(N!==void 0&&Ur(f)){let Re=I??(K>=0?K:void 0);if(Re===void 0||Re<W)return;let Ze=t[Re-W];if(Ze===void 0)return;let Ue=rn(Ze);if(Ue===void 0)return;f.preventDefault(),X(Re);let ut=P.current?.querySelector(`[data-testid="git-history-row"][data-row-index="${String(Re)}"]`),mt=ut?.getBoundingClientRect();N(Ue,{x:mt?.left??0,y:mt?.bottom??0},ut??f.currentTarget);return}let v=kt({key:f.key,composing:f.nativeEvent.isComposing,alt:f.altKey,ctrl:f.ctrlKey,meta:f.metaKey,shift:f.shiftKey});if(v===null)return;f.preventDefault();let ue=I??(K>=0?K:void 0),ae=Ct(ue,v,J,wt(ie===0?480:ie,ee));if(ae===void 0)return;if(X(ae),ae===0&&G){O?.();return}let xe=t[ae-W];xe!==void 0&&a(xe.hash)},[t,I,G,ie,N,a,O,J,ee,W,K]),qe=Tt(Array.from({length:J},(f,v)=>v),{scrollTop:S,height:ie===0?480:ie,rowHeight:ee}),We=Math.max(1,lr(n)),Ye=(0,U.useCallback)((f,v)=>{if(!(v.button!==0||j.current!==null)){v.preventDefault(),v.stopPropagation();try{v.currentTarget.setPointerCapture(v.pointerId)}catch{return}j.current={pointerId:v.pointerId,startX:v.clientX,baseWidth:C[f],restWidth:C[f],id:f},document.body.classList.add("gx-col-resizing")}},[C]),je=(0,U.useCallback)(f=>{let v=j.current;if(v===null||v.pointerId!==f.pointerId)return;let ue=ln(v.id,v.baseWidth+f.clientX-v.startX);F(ae=>({...ae,[v.id]:ue}))},[]),Qe=(0,U.useCallback)(f=>{let v=j.current;if(v===null||v.pointerId!==f.pointerId)return;j.current=null,document.body.classList.remove("gx-col-resizing");try{f.currentTarget.releasePointerCapture(f.pointerId)}catch{}let ue=v.baseWidth+f.clientX-v.startX;if(jr(ue,v.baseWidth)){F(ae=>({...ae,[v.id]:v.restWidth}));return}F(Ht($,v.id,ue))},[$]),_=(0,U.useCallback)(f=>{F(Ht($,f,De[f]))},[$]),Q=(0,U.useCallback)((f,v)=>{if(v.nativeEvent.isComposing)return;let ue=qr(v.key,v.altKey||v.ctrlKey||v.metaKey||v.shiftKey);if(ue===null)return;if(v.preventDefault(),v.stopPropagation(),ue.kind==="reset"){_(f);return}let ae=st.find(Re=>Re.id===f);if(ae===void 0)return;let xe=ue.kind==="nudge"?C[f]+ue.delta:ue.kind==="min"?ae.min:ae.max;F(Ht($,f,xe))},[_,$,C]),de=(0,U.useMemo)(()=>({"--gx-col-graph":`${String(un(We))}px`,"--gx-col-time":`${String(C.time)}px`,"--gx-col-author":`${String(C.author)}px`,"--gx-col-hash":`${String(C.hash)}px`,"--gx-row-h":`${String(ee)}px`}),[We,ee,C]),Ce=h.trim()!=="",et=Ce?p("history.noMatch"):e.emptyTitle??p("history.empty"),Ge=Ce?void 0:e.emptyDescription;return(0,H.jsxs)("section",{className:"gx-pane","data-testid":"git-history",style:de,children:[(0,H.jsxs)("header",{className:"gx-pane-head",children:[(0,H.jsx)("span",{children:p("history.title")}),(0,H.jsx)("span",{className:"gx-count",children:`${String(t.length)} / ${String(i)}`}),(0,H.jsx)("span",{className:"gx-spacer"}),(0,H.jsx)("input",{className:"gx-filter",type:"search",value:h,spellCheck:!1,placeholder:p("history.search"),"aria-label":p("history.search"),"data-testid":"gx-history-search",onChange:f=>b(f.currentTarget.value)})]}),t.length===0&&!(G&&!Ce)?(0,H.jsxs)("div",{className:"gx-empty",children:[(0,H.jsx)("strong",{children:et}),Ge===void 0?null:(0,H.jsx)("span",{children:Ge}),e.onRetry===void 0?null:(0,H.jsx)("button",{type:"button",className:"gx-btn",onClick:e.onRetry,children:e.retryLabel??p("action.retry")})]}):(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(ma,{widths:C,gutter:x,t:p,onPointerDown:Ye,onPointerMove:je,onPointerEnd:Qe,onKeyDown:Q,onReset:_}),(0,H.jsx)("div",{className:"gx-scroll",ref:P,tabIndex:0,"data-testid":"git-history-scroll","data-page-keys":"own",onScroll:Pe,onKeyDown:me,children:(0,H.jsx)("div",{className:"gx-vlist",style:{height:J*ee},children:qe.rows.map(f=>{let v=f*ee;if(f===0&&G&&E!==void 0)return(0,H.jsx)(da,{summary:E,laneCount:We,rowHeight:ee,top:v,selected:r===we,cursor:I===0,t:p,onSelect:()=>{X(0),O?.()}},"uncommitted");let ue=f-W,ae=t[ue];return ae===void 0?null:(0,H.jsx)(la,{commit:ae,rowIndex:f,row:n[ue],laneCount:We,rowHeight:ee,top:v,selected:ae.hash===r,head:ae.hash===o,cursor:f===I,onSelect:xe=>{X(f),a(xe)},onOpenMenu:N===void 0?void 0:(xe,Re,Ze)=>{let Ue=rn(ae);Ue!==void 0&&(X(f),N(Ue,{x:xe,y:Re},Ze))}},ae.hash)})})})]}),(0,H.jsxs)("footer",{className:"gx-loadbar",children:[(0,H.jsx)("span",{children:`${p("history.loaded")} ${String(t.length)}`}),d===void 0?null:(0,H.jsx)("span",{className:"gx-del",children:d}),u?(0,H.jsx)("span",{className:"gx-search-status",children:p("history.searching")}):null,(0,H.jsx)("span",{className:"gx-spacer"}),s?(0,H.jsx)("button",{type:"button",className:"gx-linkbtn",disabled:c,onClick:ke,children:p(c?"history.loading":"history.loadMore")}):(0,H.jsx)("span",{children:t.length===0?"":p("history.noMore")})]})]})}var Fe=require("react");var w=require("react/jsx-runtime"),pa={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},ha={position:"fixed",zIndex:61,width:"min(320px, calc(100vw - 16px))",padding:12,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 12px 32px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},Ve={display:"flex",flexDirection:"column",gap:4,marginTop:10},Lt={width:"100%",boxSizing:"border-box",padding:"5px 8px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit"},fa={display:"flex",gap:8,marginTop:12,justifyContent:"flex-end"},Xr={padding:"4px 12px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit",cursor:"pointer"};function ga(e){return e.slice(0,7)}function mn(e,t){return t(`commit.action.error.${e}`)}function ya(e,t){return t(e==="add-tag"?"commit.action.addTag.title":e==="create-branch"?"commit.action.createBranch.title":e==="cherry-pick"?"commit.action.cherryPick.title":e==="revert"?"commit.action.revert.title":e==="merge"?"commit.action.merge.title":e==="rebase"?"commit.action.rebase.title":e==="reset"?"commit.action.reset.title":"commit.action.checkout.title")}function xa(e,t,n){return e.kind==="checkout"?n(t?"commit.action.checkout.submitting":"commit.action.checkout.submit"):e.kind==="cherry-pick"?n(t?"commit.action.cherryPick.submitting":"commit.action.cherryPick.submit"):e.kind==="revert"?n(t?"commit.action.revert.submitting":"commit.action.revert.submit"):e.kind==="merge"?n(t?"commit.action.merge.submitting":"commit.action.merge.submit"):e.kind==="rebase"?n(t?"commit.action.rebase.submitting":"commit.action.rebase.submit"):e.kind==="reset"?n(t?"commit.action.reset.submitting":"commit.action.reset.submit"):e.kind==="create-branch"&&e.checkout===!0?n("commit.action.createBranch.submitCheckedOut"):n(t?"commit.action.submitting":"commit.action.submit")}function pn({value:e,checked:t,label:n,hint:r,disabled:o,onPick:i}){return(0,w.jsxs)("label",{style:{display:"flex",alignItems:"flex-start",gap:6,marginTop:6},children:[(0,w.jsx)("input",{type:"radio",name:"gx-commit-action-reset-mode",value:e,checked:t,disabled:o,onChange:()=>i(e),autoFocus:e==="soft","data-testid":`gx-commit-action-reset-${e}`}),(0,w.jsxs)("span",{children:[(0,w.jsx)("span",{style:{display:"block"},children:n}),(0,w.jsx)("span",{style:{display:"block",opacity:.7},children:r})]})]})}function Yr({value:e,checked:t,label:n,onPick:r}){return(0,w.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[(0,w.jsx)("input",{type:"radio",name:"gx-commit-action-tag-kind",value:e,checked:t,onChange:()=>r(e),"data-testid":`gx-commit-action-tag-kind-${e}`}),n]})}function Qr({state:e,anchor:t,t:n,onEdit:r,onSubmit:o,onClose:i,returnFocus:s,branch:c}){let d=(0,Fe.useRef)(null),u=(0,Fe.useRef)(s);u.current=s;let[h,p]=(0,Fe.useState)({left:t.x,top:t.y}),a=e.phase==="submitting",y=(0,Fe.useRef)(i);y.current=i,(0,Fe.useEffect)(()=>{let C=d.current;if(C===null)return;let F=8,x=Math.min(Math.max(t.x,F),Math.max(F,window.innerWidth-C.offsetWidth-F)),T=Math.min(Math.max(t.y,F),Math.max(F,window.innerHeight-C.offsetHeight-F));p({left:x,top:T})},[t.x,t.y]),(0,Fe.useEffect)(()=>{let C=x=>{a||x.target instanceof Node&&d.current?.contains(x.target)!==!0&&y.current()},F=x=>{x.key!=="Escape"||x.isComposing||a||(x.preventDefault(),x.stopPropagation(),y.current())};return document.addEventListener("pointerdown",C),document.addEventListener("keydown",F,!0),()=>{document.removeEventListener("pointerdown",C),document.removeEventListener("keydown",F,!0)}},[a]),(0,Fe.useEffect)(()=>()=>{u.current()?.focus({preventScroll:!0})},[]);let b=ya(e.kind,n),O=e.error??(e.issue===void 0?void 0:mn(e.issue,n)),N=e.kind==="create-branch"&&e.checkout===!0,R=e.kind==="cherry-pick"||e.kind==="revert"?e.target.parents?.length??0:0,P=R>1&&e.mainline===void 0,S=e.resetMode??"soft",D=nn(e,c),ie=e.kind==="reset"&&c==null,le=C=>{C.preventDefault(),a||o()},q=(0,w.jsx)("div",{ref:d,className:"gx-commit-action",role:"dialog","aria-label":b,"data-testid":"gx-commit-action",style:{...pa,...ha,...h},children:(0,w.jsxs)("form",{onSubmit:le,noValidate:!0,children:[(0,w.jsx)("strong",{style:{display:"block"},children:b}),(0,w.jsx)("span",{style:{display:"block",marginTop:2,opacity:.7,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},title:`${e.target.hash} ${e.target.subject}`,children:`${ga(e.target.hash)} ${e.target.subject}`}),e.kind==="checkout"?(0,w.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.checkout.hint")}):e.kind==="cherry-pick"||e.kind==="revert"?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:e.kind==="cherry-pick"?n("commit.action.cherryPick.hint"):n("commit.action.revert.hint")}),R>1?(0,w.jsxs)("label",{style:Ve,children:[(0,w.jsx)("span",{children:n("commit.action.mainline")}),(0,w.jsxs)("select",{"data-testid":"gx-commit-action-mainline",style:Lt,value:e.mainline===void 0?"":String(e.mainline),disabled:a,autoFocus:!0,onChange:C=>{let F=C.currentTarget.value;F!==""&&r({mainline:Number(F)})},children:[(0,w.jsx)("option",{value:"",disabled:!0,children:n("commit.action.mainlinePlaceholder")}),Array.from({length:R},(C,F)=>F+1).map(C=>(0,w.jsx)("option",{value:C,children:C},C))]}),P?(0,w.jsx)("span",{"data-testid":"gx-commit-action-mainline-hint",style:{opacity:.7},children:mn("mainlineRequired",n)}):null]}):null]}):e.kind==="merge"?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.merge.hint")}),(0,w.jsxs)("label",{style:{...Ve,flexDirection:"row",alignItems:"center",gap:6},children:[(0,w.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-no-ff",checked:e.noFastForward!==!1,disabled:a,onChange:C=>r({noFastForward:C.currentTarget.checked}),autoFocus:!0}),(0,w.jsx)("span",{children:n("commit.action.merge.noFastForward")})]})]}):e.kind==="rebase"?(0,w.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.rebase.hint")}):e.kind==="reset"?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.hint")}),ie?(0,w.jsx)("p",{"data-testid":"gx-commit-action-reset-detached",style:{margin:"6px 0 0",opacity:.85},children:n("commit.action.reset.detached")}):null,(0,w.jsxs)("fieldset",{style:{...Ve,border:0,padding:0},children:[(0,w.jsx)("legend",{style:{padding:0},children:n("commit.action.reset.mode")}),(0,w.jsx)(pn,{value:"soft",checked:S==="soft",label:n("commit.action.reset.soft"),hint:n("commit.action.reset.softHint"),disabled:a,onPick:C=>r({resetMode:C})}),(0,w.jsx)(pn,{value:"mixed",checked:S==="mixed",label:n("commit.action.reset.mixed"),hint:n("commit.action.reset.mixedHint"),disabled:a,onPick:C=>r({resetMode:C})}),(0,w.jsx)(pn,{value:"hard",checked:S==="hard",label:n("commit.action.reset.hard"),hint:n("commit.action.reset.hardHint"),disabled:a,onPick:C=>r({resetMode:C})})]}),S==="hard"?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.branchHint")}),(0,w.jsxs)("label",{style:Ve,children:[(0,w.jsx)("span",{children:n("commit.action.reset.branchLabel")}),(0,w.jsx)("input",{"data-testid":"gx-commit-action-name",style:Lt,value:e.name,placeholder:c??"",spellCheck:!1,autoComplete:"off",disabled:a,onChange:C=>r({name:C.currentTarget.value}),autoFocus:!0})]})]}):null,D===null||e.name===""?null:(0,w.jsx)("div",{"data-testid":"gx-commit-action-reset-warning",style:{marginTop:8,color:"var(--dsw-alias-label-warning, #a15c00)"},children:mn(D,n)})]}):(0,w.jsxs)("label",{style:Ve,children:[(0,w.jsx)("span",{children:n("commit.action.name")}),(0,w.jsx)("input",{"data-testid":"gx-commit-action-name",style:Lt,value:e.name,placeholder:e.kind==="add-tag"?n("commit.action.namePlaceholder.tag"):n("commit.action.namePlaceholder.branch"),spellCheck:!1,autoComplete:"off",disabled:a,onChange:C=>r({name:C.currentTarget.value}),onFocus:C=>C.currentTarget.select(),autoFocus:!0})]}),e.kind==="create-branch"?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)("label",{style:{...Ve,flexDirection:"row",alignItems:"center",gap:6},children:[(0,w.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-checkout",checked:e.checkout===!0,disabled:a,onChange:C=>r({checkout:C.currentTarget.checked})}),(0,w.jsx)("span",{children:n("commit.action.createBranch.checkout")})]}),(0,w.jsx)("p",{style:{margin:"6px 0 0",opacity:.7},children:n(N?"commit.action.createBranch.checkoutHint":"commit.action.createBranch.hint")})]}):null,e.kind==="add-tag"?(0,w.jsxs)("fieldset",{style:{...Ve,border:0,padding:0},children:[(0,w.jsx)("legend",{style:{padding:0},children:n("commit.action.tagKind")}),(0,w.jsxs)("div",{style:{display:"flex",gap:16},children:[(0,w.jsx)(Yr,{value:"lightweight",checked:e.tagKind==="lightweight",label:n("commit.action.lightweight"),onPick:C=>r({tagKind:C})}),(0,w.jsx)(Yr,{value:"annotated",checked:e.tagKind==="annotated",label:n("commit.action.annotated"),onPick:C=>r({tagKind:C})})]})]}):null,e.kind==="add-tag"&&e.tagKind==="annotated"?(0,w.jsxs)("label",{style:Ve,children:[(0,w.jsx)("span",{children:n("commit.action.message")}),(0,w.jsx)("textarea",{"data-testid":"gx-commit-action-message",style:{...Lt,minHeight:56,resize:"vertical"},value:e.message,disabled:a,onChange:C=>r({message:C.currentTarget.value})})]}):null,O===void 0?null:(0,w.jsx)("div",{role:"alert","data-testid":"gx-commit-action-error",style:{marginTop:10,color:"var(--dsw-alias-label-error, crimson)"},children:O}),e.notice===void 0?null:(0,w.jsx)("div",{role:"status","data-testid":"gx-commit-action-notice",style:{marginTop:10,opacity:.85},children:e.notice}),(0,w.jsxs)("div",{style:fa,children:[(0,w.jsx)("button",{type:"button",style:Xr,"data-testid":"gx-commit-action-cancel",disabled:a,onClick:i,children:n("commit.action.cancel")}),(0,w.jsx)("button",{type:"submit",style:Xr,"data-testid":"gx-commit-action-submit",disabled:a||D!==null||ie||P,autoFocus:e.kind==="checkout"||e.kind==="rebase",children:xa(e,a,n)})]})]})}),$=ze().createPortal;return $===void 0||typeof document>"u"?q:$(q,document.body)}var Te=require("react");var ct=require("react/jsx-runtime");function ba(e){return{id:e.id,label:e.label}}function eo({entries:e,anchor:t,onSelect:n,onClose:r,returnFocus:o}){let i=ze(),s=(0,Te.useRef)(o);s.current=o,(0,Te.useEffect)(()=>()=>{s.current()?.focus({preventScroll:!0})},[]);let c=(0,Te.useCallback)(d=>{n(d),r()},[n,r]);if(i.Menu!==void 0){let d=i.Menu;return(0,ct.jsx)(d,{open:!0,contextual:!0,portal:!0,autoFocus:!0,anchor:null,items:e.map(ba),onSelect:c,onClose:r,anchorPoint:{x:t.x,y:t.y},getAnchorRect:()=>new DOMRect(t.x,t.y,0,0),returnFocus:()=>s.current(),listClassName:"gx-commit-menu-list"})}return(0,ct.jsx)(ka,{entries:e,anchor:t,onSelect:c,onClose:r})}var va={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},wa={position:"fixed",zIndex:60,minWidth:208,maxWidth:"min(320px, calc(100vw - 16px))",padding:4,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},Zr={display:"flex",alignItems:"center",width:"100%",minHeight:26,padding:"0 10px",border:0,borderRadius:5,background:"transparent",color:"inherit",font:"inherit",textAlign:"left",cursor:"pointer"};function ka({entries:e,anchor:t,onSelect:n,onClose:r}){let o=(0,Te.useRef)(null),[i,s]=(0,Te.useState)(null),[c,d]=(0,Te.useState)({left:t.x,top:t.y});(0,Te.useEffect)(()=>{let a=o.current;if(a===null)return;let y=8,b=a.offsetWidth,O=a.offsetHeight,N=Math.min(Math.max(t.x,y),Math.max(y,window.innerWidth-b-y)),R=Math.min(Math.max(t.y,y),Math.max(y,window.innerHeight-O-y));d({left:N,top:R})},[t.x,t.y]),(0,Te.useEffect)(()=>{let a=b=>{b.target instanceof Node&&o.current?.contains(b.target)!==!0&&r()},y=b=>{b.key!=="Escape"||b.isComposing||(b.preventDefault(),b.stopPropagation(),r())};return document.addEventListener("pointerdown",a),document.addEventListener("keydown",y,!0),()=>{document.removeEventListener("pointerdown",a),document.removeEventListener("keydown",y,!0)}},[r]),(0,Te.useEffect)(()=>{o.current?.querySelector('[role="menuitem"]')?.focus({preventScroll:!0})},[]);let u=a=>{let y=Array.from(o.current?.querySelectorAll('[role="menuitem"]')??[]);if(y.length===0)return;let b=y.findIndex(N=>N===document.activeElement),O;a.key==="ArrowDown"?O=b<0?0:(b+1)%y.length:a.key==="ArrowUp"?O=b<0?y.length-1:(b-1+y.length)%y.length:a.key==="Home"?O=0:a.key==="End"&&(O=y.length-1),O!==void 0&&(a.preventDefault(),a.stopPropagation(),y[O]?.focus({preventScroll:!0}))},h=(0,ct.jsx)("div",{ref:o,className:"gx-commit-menu",role:"menu","data-testid":"gx-commit-menu",style:{...va,...wa,...c},onKeyDown:u,onContextMenu:a=>a.preventDefault(),children:e.map(a=>(0,ct.jsx)("button",{type:"button",role:"menuitem",className:"gx-commit-menu-item","data-testid":"gx-commit-menu-item","data-action":a.id,style:i===a.id?{...Zr,background:"var(--gx-hover)"}:Zr,onMouseEnter:()=>s(a.id),onMouseLeave:()=>s(y=>y===a.id?null:y),onClick:()=>n(a.id),children:a.label},a.id))}),p=ze().createPortal;return p===void 0||typeof document>"u"?h:p(h,document.body)}function hn(e,t,n){let r=t.trim();return{sessionId:e,skip:Math.max(0,Math.trunc(n)),limit:100,...r===""?{}:{search:r}}}function to(){let e=new Map;return{forSession(t){let n=t??"",r=e.get(n);if(r!==void 0)return r;let o={history:{},changes:{}};return e.set(n,o),o}}}var fn="git-explorer.detailHeight";function no(e){return Math.min(88,Math.max(6,e))}function Xe(e,t){let n=Math.max(180,t-120);return Math.min(n,Math.max(180,e))}function lt(e,t){let n=t>0?t:600;return no(Math.round(e/n*1e3)/10)}function ro(e,t){let n=t>0?t:600;return e/100*n}function oo(e){if(e==null)return null;let t;try{t=e.getItem(fn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<6||n>88?null:n}function It(e,t){let n=Math.round(no(t)*10)/10;if(e!=null)try{e.setItem(fn,String(n))}catch{}return n}function io(e){if(e!=null)try{e.removeItem(fn)}catch{}}function ao(e,t){if(t)return null;switch(e){case"ArrowUp":return{kind:"nudge",delta:16};case"ArrowDown":return{kind:"nudge",delta:-16};case"Home":return{kind:"max"};case"End":return{kind:"min"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var Y=require("react");function dt(e){return e.split(/[\\/]/u).filter(Boolean).at(-1)??e}function so(e){let t=e.length;for(;t>0;){let n=e.charAt(t-1);if(n!=="/"&&n!=="\\")break;t-=1}return e.slice(0,t)}function co(e,t){let n=so(e);if(n!==""){for(let r of t)if(so(r.path)===n)return r.workspaceId}}function lo(e,t){let n=t.trim().toLowerCase();return n===""?e:e.filter(r=>r.title.toLowerCase().includes(n)||r.path.toLowerCase().includes(n))}var Me=require("react/jsx-runtime"),uo=320,Ca="min(420px, 100vw - 32px)",mo=5,At=8,Ra=Object.freeze([]);function Sa(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,gap:mo,margin:At}):Ta(t,n)}function Ta(e,t){let[n,r]=(0,Y.useState)(void 0);return(0,Y.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=t.current;if(o===null)return;let i=o.getBoundingClientRect(),s=typeof window>"u"?void 0:window,c=Math.min(uo,(s?.innerWidth??uo)-At*2),d=Math.max(At,Math.min(i.left,(s?.innerWidth??c)-c-At));r({position:"fixed",left:d,top:i.bottom+mo,width:c,maxWidth:Ca})},[e,t]),n}function Ma(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}Ea(t,n,o,i)}function Ea(e,t,n,r){(0,Y.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[e,t,n,r])}function Pa(e,t,n){if(e===0)return-1;if(t<0)return 0;let r=t+n;return r<0?0:r>e-1?e-1:r}function po(e){let{t,available:n,watch:r,list:o,startSession:i}=e;function s({root:c}){let[d,u]=(0,Y.useState)(!1),[h,p]=(0,Y.useState)(""),[a,y]=(0,Y.useState)(-1),[b,O]=(0,Y.useState)(null),N=(0,Y.useRef)(null),R=(0,Y.useRef)(null),P=(0,Y.useRef)(null),S=(0,Y.useRef)(null),D=(0,Y.useRef)(null),ie=(0,Y.useRef)(!1),le=(0,Y.useId)(),q=ze(),$=q.createPortal!==void 0,C=o===void 0?Ra:o(),F=i!==void 0&&(n===void 0||n()),[,x]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{if(!(F||r===void 0))return r(()=>x(L=>L+1))},[F,r]);let T=(0,Y.useMemo)(()=>lo(C,h),[C,h]),ee=co(c,C),j=(0,Y.useCallback)(()=>{u(!1),p(""),O(null)},[]),I=(0,Y.useCallback)(()=>{ie.current=!0,j(),N.current?.focus({preventScroll:!0})},[j]),ye=(0,Y.useCallback)(()=>{ie.current=!0,j()},[j]);(0,Y.useLayoutEffect)(()=>{d&&S.current?.focus({preventScroll:!0})},[d]),(0,Y.useLayoutEffect)(()=>{if(d||!ie.current)return;ie.current=!1;let L=document.activeElement;(L===null||L===document.body||L===N.current||R.current?.contains(L)===!0)&&N.current?.focus({preventScroll:!0})},[d]),(0,Y.useEffect)(()=>{if(T.length===0){y(-1);return}let L=T.findIndex(X=>X.workspaceId===ee);y(L===-1?0:L)},[T,ee]),(0,Y.useEffect)(()=>{D.current?.scrollIntoView?.({block:"nearest"})},[a,T]),(0,Y.useEffect)(()=>{if(!d)return;let L=X=>{X.key!=="Escape"||X.isComposing||(X.preventDefault(),I())};return document.addEventListener("keydown",L),()=>document.removeEventListener("keydown",L)},[d,I]);let E=Sa(q,d,N,P);Ma(q,R,P,$,d,ye);let G=()=>{if(d){j();return}u(!0)},W=L=>{if(L.workspaceId===ee){I();return}if(i!==void 0){try{i(L.workspaceId)}catch{O(t("workspace.failed"));return}I()}},J=()=>{let L=a<0?void 0:T[a];L!==void 0&&W(L)},K=L=>{if(!(L.metaKey||L.ctrlKey||L.altKey)&&!L.nativeEvent.isComposing){if(L.key==="ArrowDown"||L.key==="ArrowUp"){L.preventDefault();let X=L.key==="ArrowDown"?1:-1;y(he=>Pa(T.length,he,X));return}L.key==="Enter"&&(L.preventDefault(),J())}},Se=(0,Me.jsxs)("div",{className:"gx-workspace-panel","data-testid":"gx-workspace-panel",ref:P,style:E??void 0,role:"listbox",id:le,"aria-label":t("workspace.title"),children:[(0,Me.jsx)("input",{className:"gx-workspace-search","data-testid":"gx-workspace-search",ref:S,type:"text",value:h,placeholder:t("workspace.search"),"aria-label":t("workspace.search"),"aria-controls":le,onChange:L=>p(L.target.value),onKeyDown:K}),b===null?null:(0,Me.jsx)("div",{className:"gx-workspace-failure",role:"alert",children:b}),(0,Me.jsx)("div",{className:"gx-workspace-list",children:T.length===0?(0,Me.jsx)("div",{className:"gx-workspace-empty",role:"note",children:C.length===0?t("workspace.none"):t("workspace.empty")}):T.map((L,X)=>{let he=L.workspaceId===ee;return(0,Me.jsxs)("button",{type:"button",className:"gx-workspace-row","data-testid":`gx-workspace-row-${L.workspaceId}`,"data-current":he?"true":void 0,"data-active":X===a?"true":void 0,ref:X===a?D:void 0,role:"option","aria-selected":he,title:L.path,onClick:()=>W(L),children:[(0,Me.jsx)("span",{className:"gx-workspace-row-title",children:L.title}),(0,Me.jsx)("span",{className:"gx-workspace-row-path",children:L.path})]},L.workspaceId)})})]});return F?(0,Me.jsxs)("div",{className:"gx-workspace-switch",ref:R,children:[(0,Me.jsx)("button",{type:"button",className:"gx-repo gx-repo-switch","data-testid":"gx-workspace-switch",ref:N,title:c,"aria-haspopup":"listbox","aria-expanded":d,"aria-controls":d?le:void 0,onClick:G,children:dt(c)}),d?q.createPortal===void 0?Se:q.createPortal(Se,document.body):null]}):(0,Me.jsx)("span",{className:"gx-repo",title:c,children:dt(c)})}return s}var A=require("react/jsx-runtime"),Na=250,Dt={canRun:!1,canCheckout:!1,canReplay:!1,canIntegrate:!1,canReset:!1};async function Da(e,t){if(e===void 0||typeof e.run!="function")return Dt;let n=e.run,r=async d=>{try{let u=await n.call(e,d),h=He(u);return h.ok?h.result.ok||h.result.error.code!=="not-implemented":void 0}catch{return}},[o,i,s,c]=await Promise.all([r({sessionId:t,operation:"checkout",hash:nt}),r({sessionId:t,operation:"cherry-pick",hash:nt}),r({sessionId:t,operation:"merge",hash:nt,noFastForward:!0}),r({sessionId:t,operation:"reset",hash:nt,mode:"soft"})]);return o===void 0&&i===void 0&&s===void 0&&c===void 0?Dt:{canRun:!0,canCheckout:o===!0,canReplay:i===!0,canIntegrate:s===!0,canReset:c===!0}}function Fa(e,t){return e===void 0?"idle":t?"loading":"no-service"}function go(e,t){let n=ir(e);return n!==void 0&&t.select(n.hash),t.complete?.(),n!==void 0}function Wa(e,t){if(e===void 0)return()=>{};let n=e.getSnapshot().revision;return e.subscribe(()=>{let r=e.getSnapshot().revision;r!==n&&(n=r,t())})}var Ga={display:"flex",alignItems:"center",gap:8};function Oa(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var _a=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;async function za(e){let t=typeof navigator>"u"?void 0:navigator.clipboard;if(t!==void 0&&typeof t.writeText=="function")try{return await t.writeText(e),!0}catch{}if(typeof document>"u"||typeof document.execCommand!="function")return!1;let n=document.createElement("textarea");n.value=e,n.setAttribute("readonly",""),n.style.position="fixed",n.style.top="-1000px",n.style.opacity="0",document.body.append(n);try{return n.select(),document.execCommand("copy")}catch{return!1}finally{n.remove()}}function Nt({title:e,description:t,actionLabel:n,onAction:r}){return(0,A.jsxs)("div",{className:"gx-empty",role:"note","data-testid":"git-state",children:[(0,A.jsx)("strong",{children:e}),t===void 0?null:(0,A.jsx)("span",{children:t}),n===void 0||r===void 0?null:(0,A.jsx)("button",{type:"button",className:"gx-btn",onClick:r,children:n})]})}function yo(e){let{workbench:t,version:n,t:r,remote:o,reference:i,referenceSourceAvailable:s,workspaces:c}=e,d=c===void 0?void 0:po({t:r,...c}),u=to();function h(p){let a=p.sessionId??t.currentSessionId(),y=(0,g.useRef)(a);y.current=a;let b=(0,g.useMemo)(()=>u.forSession(a),[u,a]),N=(p.useInput??(()=>{}))(l=>l.phase),R=(0,g.useMemo)(()=>o(),[o]),[P]=(0,g.useState)($n),[S,D]=(0,g.useState)(()=>({kind:Fa(a,R!==void 0)})),[ie,le]=(0,g.useState)(0),[q,$]=(0,g.useState)([]),[C,F]=(0,g.useState)(!1),[x,T]=(0,g.useState)(!1),[ee,j]=(0,g.useState)(void 0),[I,ye]=(0,g.useState)(()=>b.history.selected),[E,G]=(0,g.useState)(null),[W,J]=(0,g.useState)(null),[K,Se]=(0,g.useState)(Dt),L=(0,g.useRef)(null),[X,he]=(0,g.useState)(()=>b.history.search??""),[Ee,ke]=(0,g.useState)(!1),Pe=(0,g.useRef)(""),me=(0,g.useRef)(0),qe=(0,g.useRef)(void 0),We=(0,g.useRef)(b.history.selected),Ye=(0,g.useRef)(b.history.search!==void 0&&b.history.search!==""),je=(0,g.useRef)(void 0),[Qe,_]=(0,g.useState)(!0),Q=(0,g.useMemo)(()=>Oa(),[]),[de,Ce]=(0,g.useState)(()=>zr(Q)),et=(0,g.useRef)(null),Ge=(0,g.useRef)(null),[f,v]=(0,g.useState)(()=>oo(Q)),ue=(0,g.useRef)(null),ae=(0,g.useRef)(null),xe=(0,g.useCallback)(l=>{b.history.selected=l,ye(l)},[b]),Re=(0,g.useCallback)(l=>{qe.current=l,xe(l),_(!1)},[xe]),Ze=(0,g.useCallback)(()=>{_(!1)},[]),Ue=(0,g.useCallback)((l,m,M)=>{xe(l.hash),J(null),G({target:l,anchor:m,trigger:M,sessionId:a})},[xe,a]),ut=(0,g.useCallback)(()=>G(null),[]),mt=(0,g.useCallback)(()=>E!==null&&E.trigger.isConnected?E.trigger:L.current?.querySelector('[data-testid="git-history-scroll"]')??null,[E]),Eo=(0,g.useCallback)(l=>{let m=E;if(G(null),m===null)return;let M=Fr(m.target,l);if(M!==void 0){za(M);return}let se=Dr(l);se!==void 0&&J({state:Er(se,m.target),anchor:m.anchor,trigger:m.trigger,sessionId:m.sessionId})},[E]),Po=(0,g.useCallback)(()=>W!==null&&W.trigger.isConnected?W.trigger:L.current?.querySelector('[data-testid="git-history-scroll"]')??null,[W]),Ho=(0,g.useCallback)(l=>{J(m=>m===null?null:{...m,state:Pr(m.state,l)})},[]),Lo=(0,g.useCallback)(()=>J(null),[]),Io=(0,g.useCallback)(l=>{if(l.button!==0||Ge.current!==null||_a())return;let m=et.current?.previousElementSibling;if(m instanceof HTMLElement){try{l.currentTarget.setPointerCapture(l.pointerId)}catch{return}Ge.current={pointerId:l.pointerId,startX:l.clientX,baseWidth:m.getBoundingClientRect().width,restWidth:de},document.body.classList.add("gx-pane-resizing")}},[de]),Ao=(0,g.useCallback)(l=>{let m=Ge.current;m===null||m.pointerId!==l.pointerId||Ce(an(m.baseWidth+l.clientX-m.startX))},[]),Wt=(0,g.useCallback)(l=>{let m=Ge.current;if(m===null||m.pointerId!==l.pointerId)return;Ge.current=null,document.body.classList.remove("gx-pane-resizing");try{l.currentTarget.releasePointerCapture(l.pointerId)}catch{}let M=m.baseWidth+l.clientX-m.startX;if(at(M,m.baseWidth)){Ce(m.restWidth);return}Ce(Pt(Q,M))},[Q]),Gt=(0,g.useCallback)(()=>{Br(Q),Ce(null)},[Q]),No=(0,g.useCallback)(l=>{if(l.nativeEvent.isComposing)return;let m=$r(l.key,l.altKey||l.ctrlKey||l.metaKey||l.shiftKey);if(m===null)return;if(l.preventDefault(),l.stopPropagation(),m.kind==="reset"){Gt();return}if(m.kind==="min"||m.kind==="max"){let z=m.kind==="min"?240:560;Ce(Pt(Q,z));return}let M=et.current?.previousElementSibling,se=M instanceof HTMLElement?M.getBoundingClientRect().width:de??240;Ce(Pt(Q,se+m.delta))},[Q,Gt,de]),yn=(0,g.useCallback)(()=>{let l=ue.current?.parentElement;return l instanceof HTMLElement?l.getBoundingClientRect().height:0},[]),pt=(0,g.useCallback)(()=>yn()||600,[yn]),xn=(0,g.useCallback)(()=>{let l=pt();return Xe(ro(f===null?38:f,l),l)},[pt,f]),Do=(0,g.useCallback)(l=>{if(l.button!==0||ae.current!==null)return;let m=ue.current?.parentElement;if(!(m instanceof HTMLElement))return;let M=ue.current?.nextElementSibling;if(M instanceof HTMLElement){try{l.currentTarget.setPointerCapture(l.pointerId)}catch{return}ae.current={pointerId:l.pointerId,startY:l.clientY,baseHeight:M.getBoundingClientRect().height,columnHeight:m.getBoundingClientRect().height||600,restHeight:f},document.body.classList.add("gx-row-resizing")}},[f]),Fo=(0,g.useCallback)(l=>{let m=ae.current;if(m===null||m.pointerId!==l.pointerId)return;let M=Xe(m.baseHeight-(l.clientY-m.startY),m.columnHeight);v(lt(M,m.columnHeight))},[]),Ot=(0,g.useCallback)(l=>{let m=ae.current;if(m===null||m.pointerId!==l.pointerId)return;ae.current=null,document.body.classList.remove("gx-row-resizing");try{l.currentTarget.releasePointerCapture(l.pointerId)}catch{}let M=Xe(m.baseHeight-(l.clientY-m.startY),m.columnHeight);if(at(M,m.baseHeight)){v(m.restHeight);return}v(It(Q,lt(M,m.columnHeight)))},[Q]),_t=(0,g.useCallback)(()=>{io(Q),v(null)},[Q]),Wo=(0,g.useCallback)(l=>{if(l.nativeEvent.isComposing)return;let m=ao(l.key,l.altKey||l.ctrlKey||l.metaKey||l.shiftKey);if(m===null)return;if(l.preventDefault(),l.stopPropagation(),m.kind==="reset"){_t();return}let M=pt();if(m.kind==="min"||m.kind==="max"){let z=m.kind==="min"?Xe(180,M):Xe(M,M);v(It(Q,lt(z,M)));return}let se=Xe(xn()+m.delta,M);v(It(Q,lt(se,M)))},[pt,xn,Q,_t]);(0,g.useEffect)(()=>()=>{Ge.current!==null&&document.body.classList.remove("gx-pane-resizing"),ae.current!==null&&document.body.classList.remove("gx-row-resizing")},[]),(0,g.useEffect)(()=>{if(a===void 0||p.openView===void 0)return;let l=t.views;if(l?.bind!==void 0)return l.bind(a,p.openView)},[a,p.openView,t]),(0,g.useEffect)(()=>{if(a===void 0){D({kind:"idle"});return}if(R===void 0){D({kind:"no-service"});return}let l=!0;return D({kind:"loading"}),j(void 0),me.current+=1,Pe.current="",Ye.current?Ye.current=!1:he(""),ke(!1),Promise.resolve().then(()=>R.snapshot({sessionId:a})).then(m=>{if(!l)return;let M=He(m);if(!M.ok){D({kind:"failed",message:M.message});return}let se=M.result;if(!se.ok){D({kind:"failed",message:se.error.message===""?se.error.code:se.error.message});return}let z=se.snapshot;D({kind:"ready",snapshot:z}),$(z.commits),F(z.commits.length<z.counts.commits);let ne=qe.current;qe.current=void 0;let ge=We.current;We.current=void 0,ye(be=>{if(ne!==void 0)return ne;let $e=rt(z.status).length>0;return ge!==void 0?ge===we?$e?ge:z.commits[0]?.hash:ge:be===we?$e?be:z.commits[0]?.hash:be!==void 0&&z.commits.some(Z=>Z.hash===be)?be:z.commits[0]?.hash})}).catch(m=>{l&&D({kind:"failed",message:Ie(m)})}),()=>{l=!1}},[a,R,ie]),(0,g.useEffect)(()=>{I!==void 0&&(b.history.selected=I)},[b,I]),(0,g.useEffect)(()=>{X===""?delete b.history.search:b.history.search=X},[b,X]),(0,g.useEffect)(()=>{let l=p.viewRequest;if(l==null||l.view!==Le)return;let m=`${l.view}:${l.focus}`;je.current!==m&&(je.current=m,go(l.focus,{select:Re,complete:()=>p.completeViewRequest?.()}))},[p.viewRequest,p.completeViewRequest,Re]),(0,g.useEffect)(()=>{let l=t.viewFocus;if(l===void 0||a===void 0)return;let m=()=>{let M=l.take(Le);M!==void 0&&go(M,{select:Re})};return m(),l.subscribe(m)},[t,a,Re]);let Go=(0,g.useMemo)(()=>cr(q),[q]),fe=S.kind==="ready"?S.snapshot:void 0,ht=(0,g.useMemo)(()=>fe===void 0?[]:rt(fe.status),[fe]),zt=(0,g.useMemo)(()=>{let l=new Map;for(let m of fe?.stats??[])l.set(m.path,{additions:m.additions,deletions:m.deletions});return l},[fe]),ft=(0,g.useMemo)(()=>{let l=new Map;for(let m of fe?.branches??[]){let M=l.get(m.hash);M===void 0?l.set(m.hash,[{kind:m.kind,name:m.name,head:m.head}]):M.push({kind:m.kind,name:m.name,head:m.head})}return l},[fe]);(0,g.useEffect)(()=>{if(a===void 0||R===void 0||S.kind!=="ready")return;let l=X.trim();if(l===Pe.current)return;let m=a,M=me.current+1;if(me.current=M,j(void 0),T(!1),l===""){Pe.current="",ke(!1);let z=S.snapshot.commits;$(z),F(z.length<S.snapshot.counts.commits),ye(ne=>ne===we||ne!==void 0&&z.some(ge=>ge.hash===ne)?ne:z[0]?.hash);return}ke(!0);let se=setTimeout(()=>{Pe.current=l,Promise.resolve().then(()=>R.query(hn(a,l,0))).then(z=>{if(me.current!==M||y.current!==m)return;let ne=He(z);if(!ne.ok){j(ne.message);return}let ge=ne.result;if(!ge.ok){j(ge.error.message===""?ge.error.code:ge.error.message);return}let be=ge.page,$e=ft;$(be.commits.map(Z=>({...Z,refs:$e.get(Z.hash)??[]}))),F(be.hasMore),ye(Z=>Z===we||Z!==void 0&&be.commits.some(pe=>pe.hash===Z)?Z:be.commits[0]?.hash)}).catch(z=>{me.current===M&&j(Ie(z))}).finally(()=>{me.current===M&&ke(!1)})},Na);return()=>{clearTimeout(se)}},[X,a,R,S.kind,ft]);let Oo=(0,g.useCallback)(()=>{if(a===void 0||R===void 0||!C||x)return;let l=a,m=Pe.current,M=me.current;T(!0),j(void 0),Promise.resolve().then(()=>R.query(hn(a,m,q.length))).then(se=>{if(y.current!==l||me.current!==M)return;let z=He(se);if(!z.ok){j(z.message);return}let ne=z.result;if(!ne.ok){j(ne.error.message===""?ne.error.code:ne.error.message);return}let ge=ne.page;$(be=>{let $e=new Set(be.map(pe=>pe.hash)),Z=ge.commits.filter(pe=>!$e.has(pe.hash)).map(pe=>({...pe,refs:ft.get(pe.hash)??[]}));return Z.length===0?be:[...be,...Z]}),F(ge.hasMore)}).catch(se=>j(Ie(se))).finally(()=>T(!1))},[a,R,C,x,q.length,ft]),_o=(0,g.useMemo)(()=>{let l=t.views??{open:(m,M)=>t.openView?.(m,M)??!1};return St({views:l,sessionId:a??""})},[t,a]),bn=(l,m=1)=>{a!==void 0&&_o(l,m)},zo=(0,g.useMemo)(()=>{let l={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:(m,M)=>t.openViewOrSwitch?.(m,M)??{opened:!1,focused:!1}}};return nr({seam:l,sessionId:a??""})},[t,a]),Bo=(l,m=1)=>{a!==void 0&&I!==void 0&&zo(I,l,m)},vn=(0,g.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let m={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return rr({seam:m,sessionId:a??""})},[t,a]),wn=(0,g.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let m={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return or({seam:m,sessionId:a??""})},[t,a]),$o=l=>{let m=p.inputActions;if(a===void 0||m===void 0)return"failed";let M=i?.(a),se=xr({captureSpan:()=>{let z=m.captureInsertion?.();return z===void 0?void 0:{start:z.start,end:z.end,draftRev:z.draftRev}},insertReference:(z,ne)=>M?.insertReference?.(z,ne)??!1,insertText:(z,ne)=>m.insertText?.(z,ne)??!1,canInsertReference:s?.()===!0},l);return se!=="failed"?M?.focus?.():M?.notify?.("error",r("reference.failed")),se},Be=(0,g.useCallback)(()=>le(l=>l+1),[]),ja=()=>le(l=>l+1);(0,g.useEffect)(()=>{if(a===void 0||R===void 0){Se(Dt);return}let l=!0;return Da(R,a).then(m=>{l&&Se(m)}),()=>{l=!1}},[a,R]);let Ko=(0,g.useCallback)(()=>{let l=W;if(l===null||a===void 0)return;if(l.sessionId!==a){J(Z=>Z===null?null:{...Z,state:Mt(Z.state,r("commit.action.error.sessionChanged"))});return}let m=Hr(l.state,a,fe?.head?.hash??void 0,fe?.head?.branch??null);J({...l,state:m.state});let M=m.request;if(M===void 0)return;let se=R;if(se===void 0||typeof se.run!="function"){J(Z=>Z===null?null:{...Z,state:Mt(Z.state,r("commit.action.error.noService"))});return}let z=se.run,ne=Z=>{J(pe=>pe===null?null:{...pe,state:Mt(pe.state,Z)})},ge=Z=>{J(pe=>pe===null?null:{...pe,state:Lr(pe.state,Z)})},be=Z=>{xe(Z),Be(),P?.bump(),P?.load(a)},$e=M.operation==="checkout"||M.operation==="cherry-pick"||M.operation==="revert"||M.operation==="merge"||M.operation==="rebase"||M.operation==="reset";Promise.resolve().then(()=>z.call(se,M)).then(Z=>{let pe=He(Z);if(!pe.ok){ne(pe.message);return}let Oe=pe.result;if(!Oe.ok){ne(Ir(Oe)??Oe.error.code);return}if(Oe.outcome==="noop"){ge(r("commit.action.noop"));return}let jo=$e?Oe.headAfter??M.hash:M.hash;if(be(jo),Oe.outcome==="conflict"){let Cn=r("commit.action.conflict"),Rn=Oe.conflictedPaths.join(", ");ge(Rn===""?Cn:`${Cn}: ${Rn}`);return}if(Oe.outcome==="empty"){ge(r("commit.action.empty"));return}let Bt=Ar(Oe);if(Bt===void 0){J(null);return}let kn=r("commit.action.stashConflict");ne(Bt===""?kn:`${kn} ${Bt}`)}).catch(Z=>ne(Ie(Z)))},[W,a,R,r,Be,P,xe,fe]);(0,g.useEffect)(()=>Wa(P,Be),[P,Be]);let Ae=fe?.head,gt=ht.reduce((l,m)=>l+m.files.length,0),yt=(0,g.useMemo)(()=>gt===0?void 0:{groups:ht,stats:zt,fileCount:gt},[gt,ht,zt]),Vo=(0,g.useMemo)(()=>{if(I===void 0)return;let l=q.find(m=>m.hash===I);return l===void 0?void 0:l.refs.map(m=>m.name)},[q,I]),qo=(0,g.useMemo)(()=>Nr(E?.target,r,{canRun:K.canRun,canCheckout:K.canCheckout,canReplay:K.canReplay,canIntegrate:K.canIntegrate,canReset:K.canReset}),[E,r,K]);return(0,A.jsxs)("section",{ref:L,className:"gx-root","data-workbench-view":"git-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":S.kind,"data-session":a??"","data-testid":"git-explorer-view",children:[(0,A.jsxs)("header",{className:"gx-head",children:[(0,A.jsxs)("div",{className:"gx-head-main",children:[(0,A.jsx)("span",{className:"gx-head-icon","aria-hidden":"true",children:(0,A.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",children:[(0,A.jsx)("circle",{cx:"4.5",cy:"3.5",r:"1.7"}),(0,A.jsx)("circle",{cx:"4.5",cy:"12.5",r:"1.7"}),(0,A.jsx)("circle",{cx:"11.5",cy:"7",r:"1.7"}),(0,A.jsx)("path",{d:"M4.5 5.2v5.6M6.2 3.9h2.3a3 3 0 0 1 3 3v.1",strokeLinecap:"round"})]})}),fe===void 0?(0,A.jsx)("span",{className:"gx-repo",title:r("view.title"),children:r("view.title")}):d===void 0?(0,A.jsx)("span",{className:"gx-repo",title:fe.root,children:dt(fe.root)}):(0,A.jsx)(d,{root:fe.root}),Ae?.branch===null||Ae?.branch===void 0?null:(0,A.jsx)("span",{className:"gx-branch",children:Ae.branch}),Ae?.detached===!0?(0,A.jsx)("span",{className:"gx-chip",children:r("head.detached")}):null,Ae?.ahead!==void 0&&Ae.ahead>0?(0,A.jsx)("span",{className:"gx-chip",children:`${r("head.ahead")} ${String(Ae.ahead)}`}):null,Ae?.behind!==void 0&&Ae.behind>0?(0,A.jsx)("span",{className:"gx-chip",children:`${r("head.behind")} ${String(Ae.behind)}`}):null]}),(0,A.jsxs)("div",{className:"gx-head-meta",style:Ga,children:[fe===void 0?null:(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)("span",{children:[r("head.changes")," ",(0,A.jsx)("b",{children:gt})]}),(0,A.jsxs)("span",{children:[r("head.commits")," ",(0,A.jsx)("b",{children:fe.counts.commits})]}),(0,A.jsxs)("span",{children:[r("head.branches")," ",(0,A.jsx)("b",{children:fe.counts.branches})]})]}),(0,A.jsx)("button",{type:"button",className:"gx-btn",title:r("head.refresh"),"aria-label":r("head.refresh"),disabled:S.kind==="loading",onClick:Be,children:"\u21BB"})]})]}),a===void 0?(0,A.jsx)(Nt,{title:r("state.noSession.title"),description:r("state.noSession.description")}):S.kind==="no-service"?(0,A.jsx)(Nt,{title:r("state.noService.title"),description:r("state.noService.description")}):S.kind==="loading"?(0,A.jsx)("div",{className:"gx-skeleton","data-testid":"git-loading",children:r("state.loading")}):S.kind==="failed"?(0,A.jsx)(Nt,{title:r("state.failed.title"),description:S.message,actionLabel:r("action.retry"),onAction:Be}):S.kind==="ready"&&!S.snapshot.isRepository?(0,A.jsx)(Nt,{title:r("state.notRepository.title"),description:r("state.notRepository.description"),actionLabel:r("action.retry"),onAction:Be}):S.kind==="ready"?(0,A.jsxs)("div",{className:"gx-body",style:de===null?void 0:{"--gx-left-col":`${de}px`},children:[(0,A.jsx)(Cr,{groups:ht,stats:zt,t:r,onOpen:bn,claimFocus:Qe,onFocusClaimed:Ze,memory:b.changes}),(0,A.jsx)("div",{ref:et,className:"gx-pane-handle",role:"separator","aria-orientation":"vertical","aria-label":r("pane.resize"),"aria-valuemin":240,"aria-valuemax":560,"aria-valuenow":de??void 0,title:r("pane.resizeHint"),tabIndex:0,"data-testid":"gx-pane-handle",onPointerDown:Io,onPointerMove:Ao,onPointerUp:Wt,onPointerCancel:Wt,onLostPointerCapture:Wt,onKeyDown:No,onDoubleClick:Gt}),(0,A.jsxs)("div",{className:"gx-col",style:f===null?void 0:{"--gx-detail-h":`${String(f)}%`},children:[(0,A.jsx)(Jr,{commits:q,graph:Go,selectedHash:I,headHash:S.snapshot.head?.hash??null,total:S.snapshot.counts.commits,hasMore:C,loadingMore:x,loadError:ee,searching:Ee,search:X,t:r,onSelect:xe,onLoadMore:Oo,onSearch:he,workingTree:yt,onSelectUncommitted:()=>xe(we),onCommitMenu:Ue,memory:b.history,...S.snapshot.counts.commits===0?{emptyTitle:r("state.emptyRepository.title"),emptyDescription:r("state.emptyRepository.description"),onRetry:Be,retryLabel:r("action.retry")}:{}}),(0,A.jsx)("div",{ref:ue,className:"gx-row-handle",role:"separator","aria-orientation":"horizontal","aria-label":r("detail.resize"),"aria-valuemin":6,"aria-valuemax":88,"aria-valuenow":f??void 0,title:r("detail.resizeHint"),tabIndex:0,"data-testid":"gx-row-handle",onPointerDown:Do,onPointerMove:Fo,onPointerUp:Ot,onPointerCancel:Ot,onLostPointerCapture:Ot,onKeyDown:Wo,onDoubleClick:_t}),I===we&&yt!==void 0?(0,A.jsx)(Tr,{groups:yt.groups,stats:yt.stats,t:r,onOpen:bn}):(0,A.jsx)(Sr,{sessionId:a,hash:I,remote:R,t:r,onSelect:xe,onOpenFile:Bo,...vn===void 0?{}:{onCompareToHead:vn},...wn===void 0?{}:{onReviewCommit:wn},refs:Vo,...p.inputActions===void 0?{}:{inputActions:p.inputActions},...N===void 0?{}:{phase:N},sourceAvailable:s?.()===!0,onReference:$o})]})]}):null,E===null?null:(0,A.jsx)(eo,{entries:qo,anchor:E.anchor,onSelect:Eo,onClose:ut,returnFocus:mt}),W===null?null:(0,A.jsx)(Qr,{state:W.state,anchor:W.anchor,branch:fe?.head?.branch??null,t:r,onEdit:Ho,onSubmit:Ko,onClose:Lo,returnFocus:Po})]})}return h}var bo=["slots","locale","workbench","remote"];function xo(e){if(e===null||typeof e!="object")return!1;let t=e;return typeof t.snapshot=="function"&&typeof t.query=="function"&&typeof t.commit=="function"}function vo(e){return()=>{try{let n=e.remote?.gitExplorer;if(xo(n))return n}catch{}try{let n=e.get?.("remote.gitExplorer");if(xo(n))return n}catch{}let t=wo(e);return t===void 0?void 0:zn(t)}}function wo(e){let n=e.get?.("connection")?.rpc;if(!(n===void 0||typeof n.call!="function"))return(r,o,i)=>n.call("/api",`${Fn}/${r}`,o,i)}function ko(e){return t=>{let n=e.get?.("sessions"),r=e.get?.("conversation");if(n?.scope===void 0||r?.input?.for===void 0)return;let o;try{let d=n.scope(t);if(d===void 0)return;o=r.input.for(d)}catch{return}if(o==null)return;let i=o.insertReference,s=o.focus,c=o.notify;return{...typeof i=="function"?{insertReference:(d,u)=>i.call(o,d,u)}:{},...typeof s=="function"?{focus:()=>s.call(o)}:{},...typeof c=="function"?{notify:(d,u)=>c.call(o,d,u)}:{}}}}function Co(e){let t=()=>{try{let o=e.get?.("workspaces")?.list?.getSnapshot().items;return Array.isArray(o)?o:[]}catch{return[]}},n=r=>{let o=e.get?.("uiWorkspace");typeof o?.startSession=="function"&&o.startSession(r)};return{available:()=>Ka(e),watch:Ro(e),list:t,startSession:n}}function Ro(e){let t=e.inject;return typeof t!="function"?()=>()=>{}:n=>{try{let r=t.call(e,["workspaces","uiWorkspace"],()=>(n(),()=>{}));if(r===void 0||typeof r.dispose!="function")return()=>{};let o=r.dispose.bind(r);return()=>{o()}}catch{return()=>{}}}}function Ka(e){try{return typeof e.get?.("workspaces")?.list?.getSnapshot!="function"?!1:typeof e.get?.("uiWorkspace")?.startSession=="function"}catch{return!1}}var Ft;function So(e){let t=e.locale.bind(tt);Ft?.();let n=e.locale.register(tt,{zh:Sn,en:Tn});Ft=n;let r=hr(typeof document>"u"?void 0:document),o=An(e),i=vo(e),s=ko(e),c=wr(e,()=>vr(e.workbench)),d=Yn({store:Bn(i),t});e.slots.inject(jt,()=>e.slots.register({name:jt,id:Dn,order:30,locale:tt},d));let u=e.workbench;if(u!=null){let h=Co(e),p=yo({workbench:u,version:u.version,t,remote:i,reference:s,referenceSourceAvailable:()=>c.available,workspaces:h});e.slots.inject(qt,()=>e.slots.register({name:qt,id:Le,order:110,label:()=>t("tab.label"),locale:tt},p))}return()=>{r(),o(),c.dispose(),n(),Ft===n&&(Ft=void 0)}}var To={groupChanges:rt,formatCommitDetail:Rt,createJump:St,computeWindow:Tt},Mo={name:"dsh-git-explorer",inject:bo,apply:So,__test:To},Va=Mo;

    // Hand the loader's `require` to the module's `boot` export when the
    // package needs platform modules beyond the static externals.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
