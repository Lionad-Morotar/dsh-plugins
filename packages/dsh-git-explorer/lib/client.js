window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var jt=Object.defineProperty;var mi=Object.getOwnPropertyDescriptor;var fi=Object.getOwnPropertyNames;var pi=Object.prototype.hasOwnProperty;var hi=(e,t)=>{for(var n in t)jt(e,n,{get:t[n],enumerable:!0})},gi=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of fi(t))!pi.call(e,o)&&o!==n&&jt(e,o,{get:()=>t[o],enumerable:!(r=mi(t,o))||r.enumerable});return e};var yi=e=>gi(jt({},"__esModule",{value:!0}),e);var fs={};hi(fs,{__test:()=>Bo,apply:()=>Wo,boot:()=>Qn,clientPlugin:()=>Go,createReferenceResolver:()=>No,createRemoteResolver:()=>Lo,createRpcCall:()=>Io,createWorkspaceSwitch:()=>Do,createWorkspaceWatch:()=>Fo,default:()=>ms,inject:()=>Ho});module.exports=yi(fs);var Ln={"tab.label":"Git","view.title":"Git","head.refresh":"\u5237\u65B0","head.changes":"\u53D8\u66F4","head.commits":"\u63D0\u4EA4","head.branches":"\u5206\u652F","head.detached":"\u6E38\u79BB HEAD","head.ahead":"\u9886\u5148","head.behind":"\u843D\u540E","workspace.title":"\u5207\u6362\u5DE5\u4F5C\u533A","workspace.search":"\u641C\u7D22\u5DE5\u4F5C\u533A","workspace.empty":"\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u533A","workspace.none":"\u8FD8\u6CA1\u6709\u6CE8\u518C\u5DE5\u4F5C\u533A","workspace.failed":"\u5207\u6362\u5DE5\u4F5C\u533A\u5931\u8D25","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0CGit \u9762\u677F\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"Git \u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5BBF\u4E3B\u6CA1\u6709\u6302\u8F7D gitExplorer \u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4 dsh-git-explorer \u7684 host \u534A\u5DF2\u52A0\u8F7D\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u4ED3\u5E93\u2026","state.failed.title":"\u8BFB\u53D6\u4ED3\u5E93\u5931\u8D25","state.notRepository.title":"\u5F53\u524D\u76EE\u5F55\u4E0D\u662F Git \u4ED3\u5E93","state.notRepository.description":"\u5728\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u521D\u59CB\u5316\u4ED3\u5E93\u540E\uFF0C\u70B9\u51FB\u91CD\u8BD5\u3002","state.emptyRepository.title":"\u7A7A\u4ED3\u5E93","state.emptyRepository.description":"\u4ED3\u5E93\u91CC\u8FD8\u6CA1\u6709\u63D0\u4EA4\uFF0C\u6682\u5B58\u6587\u4EF6\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","action.retry":"\u91CD\u8BD5","branch.title":"\u5207\u6362\u5206\u652F","branch.loading":"\u52A0\u8F7D\u4E2D","branch.empty":"\u8FD8\u6CA1\u6709\u672C\u5730\u5206\u652F","branch.unborn":"\u7A7A\u4ED3\u5E93","branch.current":"\u5F53\u524D","branch.worktree":"\u5DF2\u5728\u5176\u4ED6\u5DE5\u4F5C\u6811\u68C0\u51FA","branch.taken":"\u5176\u4ED6\u5DE5\u4F5C\u6811","branch.search":"\u641C\u7D22\u5206\u652F","branch.scope":"\u5207\u6362\u4F5C\u7528\u4E8E","branch.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","branch.worktreePrefix":"\u5DE5\u4F5C\u533A","branch.worktreeSep":"\uFF0C","branch.worktreeClean":"\u5DE5\u4F5C\u533A\u5E72\u51C0","branch.worktreeDirty":"\u5DE5\u4F5C\u533A\u6709\u672A\u63D0\u4EA4\u6539\u52A8","branch.worktreeFile":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeFiles":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeUntracked":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.worktreeUntrackedFiles":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.stashConflict":"\u6539\u52A8\u5DF2\u4FDD\u5B58\u5728 stash\uFF0C\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5DE6\u680F\u5BBD\u5EA6","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","detail.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u63D0\u4EA4\u8BE6\u60C5\u9AD8\u5EA6","detail.resizeHint":"\u62D6\u62FD\u6216 \u2191/\u2193 \u8C03\u6574\u9AD8\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","changes.title":"\u53D8\u66F4","changes.empty":"\u5DE5\u4F5C\u533A\u5E72\u51C0","changes.root":"\u6839\u76EE\u5F55","changes.jump":"\u5728\u6587\u4EF6\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00","changes.directory":"\u76EE\u5F55","changes.staged":"\u5DF2\u6682\u5B58","changes.filter":"\u8FC7\u6EE4\u6587\u4EF6","changes.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6","status.added":"\u65B0\u589E","status.modified":"\u4FEE\u6539","status.deleted":"\u5220\u9664","status.renamed":"\u91CD\u547D\u540D","status.copied":"\u590D\u5236","status.typechange":"\u7C7B\u578B\u53D8\u66F4","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u51B2\u7A81","history.title":"\u5386\u53F2","history.empty":"\u8FD8\u6CA1\u6709\u63D0\u4EA4","history.loading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u2026","history.loadMore":"\u52A0\u8F7D\u66F4\u591A","history.noMore":"\u5DF2\u5230\u672B\u5C3E","history.loaded":"\u5DF2\u52A0\u8F7D","history.total":"\u5171","history.detailLoading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u2026","history.search":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F","history.searching":"\u6B63\u5728\u641C\u7D22\u2026","history.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4EA4","history.col.graph":"\u56FE\u8868","history.col.subject":"\u63CF\u8FF0","history.col.time":"\u65E5\u671F","history.col.author":"\u4F5C\u8005","history.col.hash":"\u63D0\u4EA4","history.col.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5217\u5BBD","history.col.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5217\u5BBD\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","commit.menu.copyHash":"\u590D\u5236\u63D0\u4EA4\u54C8\u5E0C","commit.menu.copySubject":"\u590D\u5236\u63D0\u4EA4\u63CF\u8FF0","commit.menu.checkout":"\u68C0\u51FA\u6B64\u63D0\u4EA4","commit.menu.addTag":"\u65B0\u5EFA\u6807\u7B7E","commit.menu.createBranch":"\u65B0\u5EFA\u5206\u652F","commit.menu.cherryPick":"\u62E3\u9009\u6B64\u63D0\u4EA4","commit.menu.revert":"\u56DE\u9000\u6B64\u63D0\u4EA4","commit.menu.merge":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.menu.rebase":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.menu.reset":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.menu.disabled.hash":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","ref.menu.checkoutTag":"\u68C0\u51FA\u6B64\u6807\u7B7E","ref.menu.deleteTag":"\u5220\u9664\u6807\u7B7E\u2026","ref.menu.copyTag":"\u590D\u5236\u6807\u7B7E\u540D","ref.menu.checkoutBranch":"\u68C0\u51FA\u6B64\u5206\u652F","ref.menu.renameBranch":"\u91CD\u547D\u540D\u5206\u652F\u2026","ref.menu.deleteBranch":"\u5220\u9664\u5206\u652F\u2026","ref.menu.copyBranch":"\u590D\u5236\u5206\u652F\u540D","ref.menu.copyRemote":"\u590D\u5236\u8FDC\u7A0B\u5206\u652F\u540D","ref.menu.disabled.nextSlice":"\u540E\u7EED\u5207\u7247\u5F00\u653E","ref.menu.disabled.currentBranch":"\u5DF2\u7ECF\u5728\u5F53\u524D\u5206\u652F","ref.menu.disabled.noHost":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","ref.menu.disabled.deleteCurrent":"\u4E0D\u80FD\u5220\u9664\u6B63\u5728\u68C0\u51FA\u7684\u5206\u652F","commit.action.addTag.title":"\u65B0\u5EFA\u6807\u7B7E","commit.action.createBranch.title":"\u65B0\u5EFA\u5206\u652F","commit.action.createBranch.hint":"\u53EA\u521B\u5EFA\u5F15\u7528\uFF0C\u4E0D\u4F1A\u5207\u6362\u5F53\u524D\u5DE5\u4F5C\u533A","commit.action.createBranch.checkout":"\u540C\u65F6\u68C0\u51FA","commit.action.createBranch.checkoutHint":"\u521B\u5EFA\u5206\u652F\u540E\u7ACB\u5373\u5207\u6362\u8FC7\u53BB\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.createBranch.submitCheckedOut":"\u65B0\u5EFA\u5E76\u68C0\u51FA","commit.action.checkout.title":"\u68C0\u51FA\u63D0\u4EA4","commit.action.checkout.hint":"\u8FDB\u5165\u6E38\u79BB HEAD\uFF0C\u4E0D\u521B\u5EFA\u5206\u652F\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.checkout.submit":"\u68C0\u51FA","commit.action.checkout.submitting":"\u68C0\u51FA\u4E2D\u2026","commit.action.cherryPick.title":"\u62E3\u9009\u63D0\u4EA4","commit.action.cherryPick.hint":"\u628A\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u5E94\u7528\u4E3A\u5F53\u524D\u5206\u652F\u7684\u65B0\u63D0\u4EA4\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.cherryPick.submit":"\u62E3\u9009","commit.action.cherryPick.submitting":"\u62E3\u9009\u4E2D\u2026","commit.action.revert.title":"\u56DE\u9000\u63D0\u4EA4","commit.action.revert.hint":"\u751F\u6210\u4E00\u4E2A\u53CD\u5411\u63D0\u4EA4\u6765\u62B5\u6D88\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.revert.submit":"\u56DE\u9000","commit.action.revert.submitting":"\u56DE\u9000\u4E2D\u2026","commit.action.merge.title":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.action.merge.hint":"\u628A\u6B64\u63D0\u4EA4\u5408\u5165\u5F53\u524D\u5206\u652F\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.merge.noFastForward":"\u5373\u4F7F\u53EF\u4EE5\u5FEB\u8FDB\u4E5F\u751F\u6210\u5408\u5E76\u63D0\u4EA4\uFF08--no-ff\uFF09","commit.action.merge.submit":"\u5408\u5165","commit.action.merge.submitting":"\u5408\u5165\u4E2D\u2026","commit.action.rebase.title":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.action.rebase.hint":"\u4F1A\u6539\u5199\u5F53\u524D\u5206\u652F\u5386\u53F2\uFF1A\u672C\u5206\u652F\u7684\u63D0\u4EA4\u4F1A\u9010\u4E2A\u91CD\u653E\u5230\u6B64\u63D0\u4EA4\u4E4B\u4E0A\uFF0C\u54C8\u5E0C\u5168\u90E8\u6539\u53D8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.rebase.submit":"\u53D8\u57FA","commit.action.rebase.submitting":"\u53D8\u57FA\u4E2D\u2026","commit.action.reset.title":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.action.reset.hint":"\u628A\u5F53\u524D\u5206\u652F\u6307\u5411\u8FD9\u4E2A\u63D0\u4EA4\u3002\u4E0D\u81EA\u52A8\u6682\u5B58\uFF0C\u4E5F\u4E0D\u6E05\u7406\u5DE5\u4F5C\u533A\uFF1B\u6E38\u79BB HEAD \u4E0A\u4E0D\u53EF\u7528\u3002","commit.action.reset.mode":"\u6A21\u5F0F","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF1B\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u539F\u6837\u4FDD\u7559\uFF0C\u539F\u6765\u7684\u6539\u52A8\u4ECD\u7559\u5728\u6682\u5B58\u533A\u3002","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF0C\u7D22\u5F15\u91CD\u7F6E\u4E3A\u76EE\u6807\u7684\u6811\uFF1B\u5DE5\u4F5C\u533A\u6587\u4EF6\u4E0D\u52A8\uFF0C\u539F\u6539\u52A8\u53D8\u56DE\u672A\u6682\u5B58\u3002","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD\u3001\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u90FD\u6362\u6210\u76EE\u6807\u7684\u6811\uFF0C\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u88AB\u4E22\u5F03\uFF1B\u76EE\u6807\u6811\u91CC\u5DF2\u6210\u53D7\u8DDF\u8E2A\u6587\u4EF6\u7684\u540C\u540D\u672A\u8DDF\u8E2A\u6587\u4EF6\u4E5F\u4F1A\u88AB\u8986\u76D6\u3002","commit.action.reset.detached":"\u6E38\u79BB HEAD \u4E0A\u6CA1\u6709\u53EF\u79FB\u52A8\u7684\u5206\u652F\uFF0C\u8BF7\u5148\u68C0\u51FA\u672C\u5730\u5206\u652F\u3002","commit.action.reset.branchLabel":"\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u786E\u8BA4","commit.action.reset.branchHint":"Hard \u4F1A\u4E22\u5F03\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u7684\u6539\u52A8\uFF0C\u8BF7\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u540E\u624D\u4F1A\u6267\u884C\u3002","commit.action.reset.submit":"\u91CD\u7F6E","commit.action.reset.submitting":"\u91CD\u7F6E\u4E2D\u2026","commit.action.noop":"\u5F53\u524D\u5206\u652F\u5DF2\u7ECF\u5305\u542B\u8FD9\u4E2A\u63D0\u4EA4\uFF0CHEAD \u6CA1\u6709\u53D8\u5316","commit.action.mainline":"\u4E3B\u7EBF\u7236","commit.action.mainlinePlaceholder":"\u8BF7\u9009\u62E9\u4E3B\u7EBF\u7236","commit.action.conflict":"\u52A8\u4F5C\u505C\u5728\u51B2\u7A81\uFF0C\u5DE5\u4F5C\u533A\u4FDD\u7559\u4E86\u672A\u5408\u5E76\u6587\u4EF6\uFF0C\u8BF7\u89E3\u51B3\u540E\u81EA\u884C\u7EE7\u7EED\u6216\u4E2D\u6B62","commit.action.empty":"\u6CA1\u6709\u53EF\u63D0\u4EA4\u7684\u6539\u52A8\uFF0C\u8FD9\u4E2A\u63D0\u4EA4\u5DF2\u8DF3\u8FC7","commit.action.stashConflict":"\u52A8\u4F5C\u5DF2\u5B8C\u6210\uFF0C\u4F46\u6539\u52A8\u4ECD\u7559\u5728 stash\uFF1A\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","commit.action.name":"\u540D\u79F0","commit.action.namePlaceholder.tag":"\u4F8B\u5982 v1.0.0","commit.action.namePlaceholder.branch":"\u4F8B\u5982 feat/login","commit.action.tagKind":"\u7C7B\u578B","commit.action.lightweight":"\u8F7B\u91CF","commit.action.annotated":"\u9644\u6CE8","commit.action.message":"\u8BF4\u660E","commit.action.submit":"\u521B\u5EFA","commit.action.submitting":"\u521B\u5EFA\u4E2D\u2026","commit.action.cancel":"\u53D6\u6D88","commit.action.error.hashIncomplete":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.error.nameRequired":"\u8BF7\u586B\u5199\u540D\u79F0","commit.action.error.nameShape":"\u540D\u79F0\u4E0D\u80FD\u542B\u7A7A\u683C\u3001\u4E0D\u80FD\u4EE5 - \u5F00\u5934\uFF0C\u4E5F\u4E0D\u80FD\u662F\u54C8\u5E0C\u6216\u4FEE\u8BA2\u8868\u8FBE\u5F0F","commit.action.error.nameRefs":"\u540D\u79F0\u4E0D\u80FD\u4EE5 refs/ \u5F00\u5934","commit.action.error.messageRequired":"\u9644\u6CE8\u6807\u7B7E\u9700\u8981\u586B\u5199\u8BF4\u660E","commit.action.error.mainlineRequired":"\u5FC5\u987B\u5148\u9009\u62E9\u4E3B\u7EBF\u7236\u624D\u80FD\u91CD\u653E\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4","commit.action.error.mainlineRange":"\u4E3B\u7EBF\u7236\u5FC5\u987B\u662F\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4\u771F\u5B9E\u5B58\u5728\u7684\u7236","commit.action.error.branchConfirm":"Hard \u9700\u8981\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u624D\u80FD\u6267\u884C","commit.action.error.branchMismatch":"\u8F93\u5165\u7684\u540D\u79F0\u4E0E\u5F53\u524D\u5206\u652F\u4E0D\u4E00\u81F4","commit.action.error.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","commit.action.error.sessionChanged":"\u4F1A\u8BDD\u5DF2\u5207\u6362\uFF0C\u8FD9\u6B21\u64CD\u4F5C\u5DF2\u53D6\u6D88\uFF1B\u8BF7\u5728\u65B0\u4F1A\u8BDD\u91CC\u91CD\u65B0\u6253\u5F00\u83DC\u5355","commit.action.error.branchCurrent":"\u4E0D\u80FD\u5220\u9664\u6B63\u5728\u68C0\u51FA\u7684\u5206\u652F","commit.action.error.refMissing":"\u627E\u4E0D\u5230\u8981\u64CD\u4F5C\u7684\u5F15\u7528\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5","ref.action.deleteTag.title":"\u5220\u9664\u6807\u7B7E","ref.action.deleteTag.hint":"\u5220\u9664\u540E\u8FD9\u4E2A\u6807\u7B7E\u540D\u5728\u672C\u4ED3\u5E93\u5C31\u4E0D\u5B58\u5728\u4E86\uFF1B\u5DF2\u7ECF\u63A8\u9001\u5230\u8FDC\u7AEF\u7684\u6807\u7B7E\u4E0D\u53D7\u5F71\u54CD\uFF0C\u9700\u8981\u53E6\u884C\u5220\u9664\u3002","ref.action.deleteTag.submit":"\u5220\u9664\u6807\u7B7E","ref.action.deleteTag.submitting":"\u5220\u9664\u4E2D\u2026","ref.action.renameBranch.title":"\u91CD\u547D\u540D\u5206\u652F","ref.action.renameBranch.hint":"\u53EA\u6539\u672C\u5730\u5206\u652F\u540D\uFF0C\u63D0\u4EA4\u4E0E\u5DE5\u4F5C\u533A\u90FD\u4E0D\u52A8\u3002","ref.action.renameBranch.label":"\u65B0\u540D\u79F0","ref.action.renameBranch.placeholder":"\u4F8B\u5982 feat/login","ref.action.renameBranch.submit":"\u91CD\u547D\u540D","ref.action.renameBranch.submitting":"\u91CD\u547D\u540D\u4E2D\u2026","ref.action.deleteBranch.title":"\u5220\u9664\u5206\u652F","ref.action.deleteBranch.hint":"\u53EA\u5220\u6389\u5206\u652F\u540D\u3002\u5206\u652F\u4E0A\u6709\u8FD8\u6CA1\u5E76\u5165\u5F53\u524D\u5206\u652F\u6216\u4E0A\u6E38\u7684\u63D0\u4EA4\u65F6\uFF0CGit \u4F1A\u62D2\u7EDD\u5220\u9664\uFF1B\u5DF2\u5E76\u5165\u7684\u63D0\u4EA4\u4ECD\u80FD\u4ECE\u522B\u7684\u5206\u652F\u627E\u56DE\u3002","ref.action.deleteBranch.submit":"\u5220\u9664\u5206\u652F","ref.action.deleteBranch.submitting":"\u5220\u9664\u4E2D\u2026","uncommitted.title":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.label":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.hint":"\u67E5\u770B\u5DE5\u4F5C\u533A\u53D8\u66F4","uncommitted.files":"\u4E2A\u6587\u4EF6","detail.title":"\u63D0\u4EA4\u8BE6\u60C5","detail.parents":"\u7236\u63D0\u4EA4","detail.noParents":"\u6839\u63D0\u4EA4","detail.files":"\u53D8\u66F4\u6587\u4EF6","detail.noFiles":"\u6CA1\u6709\u6587\u4EF6\u53D8\u66F4","detail.body":"\u63D0\u4EA4\u8BF4\u660E","detail.failed":"\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u5931\u8D25","detail.empty":"\u9009\u62E9\u4E00\u4E2A\u63D0\u4EA4\u67E5\u770B\u8BE6\u60C5","compare.action":"\u4E0E HEAD \u5BF9\u6BD4","compare.hint":"\u5728\u8BC4\u5BA1\u89C6\u56FE\u91CC\u5BF9\u6BD4\u8FD9\u4E2A\u63D0\u4EA4\u4E0E HEAD","review.action":"\u8BC4\u5BA1","review.hint":"\u8BC4\u5BA1\u6B64\u63D0\u4EA4\u7684\u6539\u52A8","reference.action":"\u5F15\u7528","reference.hint":"\u628A\u8FD9\u4E2A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","reference.disabled.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","reference.disabled.noComposer":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","reference.disabled.busy":"\u8F93\u5165\u6846\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u8BD5","reference.disabled.noSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","reference.failed":"\u65E0\u6CD5\u628A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","preview.revision":"\u8BE5\u63D0\u4EA4\u65F6\u7684\u7248\u672C","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u8BE5\u63D0\u4EA4\u7684\u7248\u672C\u2026","preview.unavailable":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u6587\u4EF6\u9884\u89C8","preview.binary":"\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.submodule":"\u5B50\u6A21\u5757\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.tooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u9884\u89C8","preview.notFound":"\u8BE5\u63D0\u4EA4\u4E2D\u627E\u4E0D\u5230\u6B64\u6587\u4EF6","preview.deleted":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.truncated":"\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 40 \u884C","preview.empty":"\uFF08\u7A7A\u6587\u4EF6\uFF09"},In={"tab.label":"Git","view.title":"Git","head.refresh":"Refresh","head.changes":"Changes","head.commits":"Commits","head.branches":"Branches","head.detached":"detached HEAD","head.ahead":"ahead","head.behind":"behind","workspace.title":"Switch workspace","workspace.search":"Search workspaces","workspace.empty":"No matching workspace","workspace.none":"No workspace registered yet","workspace.failed":"Could not switch workspace","state.noSession.title":"Select a conversation first","state.noSession.description":"The Git panel opens here once a conversation is selected.","state.noService.title":"Git service unavailable","state.noService.description":"The host did not mount the gitExplorer service. Check that the dsh-git-explorer host half is loaded.","state.loading":"Reading repository\u2026","state.failed.title":"Could not read the repository","state.notRepository.title":"This directory is not a Git repository","state.notRepository.description":"Initialize a repository in the session working directory, then retry.","state.emptyRepository.title":"Empty repository","state.emptyRepository.description":"There are no commits yet. Staged files will show up here.","action.retry":"Retry","branch.title":"Switch branch","branch.loading":"Loading","branch.empty":"No local branches","branch.unborn":"Empty repository","branch.current":"current","branch.worktree":"Checked out in another worktree","branch.taken":"Other worktree","branch.search":"Search branches","branch.scope":"Switch applies to","branch.noMatch":"No matching branch","branch.worktreePrefix":"Working tree","branch.worktreeSep":", ","branch.worktreeClean":"Working tree clean","branch.worktreeDirty":"Uncommitted changes in the working tree","branch.worktreeFile":"file changed","branch.worktreeFiles":"files changed","branch.worktreeUntracked":"untracked file","branch.worktreeUntrackedFiles":"untracked files","branch.stashConflict":"Changes are kept in the stash; applying them back hit a conflict","pane.resize":"Drag or use arrow keys to resize the left column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","detail.resize":"Drag or use arrow keys to resize the commit detail","detail.resizeHint":"Drag or \u2191/\u2193 to resize; double-click or Delete to reset","changes.title":"Changes","changes.empty":"Working tree clean","changes.root":"root","changes.jump":"Open in file explorer","changes.directory":"Directory","changes.staged":"Staged","changes.filter":"Filter files","changes.noMatch":"No matching file","status.added":"Added","status.modified":"Modified","status.deleted":"Deleted","status.renamed":"Renamed","status.copied":"Copied","status.typechange":"Type changed","status.untracked":"Untracked","status.conflicted":"Conflicted","history.title":"History","history.empty":"No commits yet","history.loading":"Loading commits\u2026","history.loadMore":"Load more","history.noMore":"End of history","history.loaded":"Loaded","history.total":"of","history.detailLoading":"Loading commit\u2026","history.search":"Search commit messages","history.searching":"Searching\u2026","history.noMatch":"No matching commit","history.col.graph":"Graph","history.col.subject":"Subject","history.col.time":"Date","history.col.author":"Author","history.col.hash":"Commit","history.col.resize":"Drag or use arrow keys to resize the column","history.col.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","commit.menu.copyHash":"Copy commit hash","commit.menu.copySubject":"Copy commit subject","commit.menu.checkout":"Check out this commit","commit.menu.addTag":"New tag","commit.menu.createBranch":"New branch","commit.menu.cherryPick":"Cherry-pick this commit","commit.menu.revert":"Revert this commit","commit.menu.merge":"Merge into current branch","commit.menu.rebase":"Rebase current branch on this commit","commit.menu.reset":"Reset current branch to this commit","commit.menu.disabled.hash":"Incomplete commit hash","ref.menu.checkoutTag":"Check out this tag","ref.menu.deleteTag":"Delete tag\u2026","ref.menu.copyTag":"Copy tag name","ref.menu.checkoutBranch":"Check out this branch","ref.menu.renameBranch":"Rename branch\u2026","ref.menu.deleteBranch":"Delete branch\u2026","ref.menu.copyBranch":"Copy branch name","ref.menu.copyRemote":"Copy remote branch name","ref.menu.disabled.nextSlice":"Available in a later slice","ref.menu.disabled.currentBranch":"Already on this branch","ref.menu.disabled.noHost":"This host does not support write actions","ref.menu.disabled.deleteCurrent":"Cannot delete the branch that is checked out","commit.action.addTag.title":"New tag","commit.action.createBranch.title":"New branch","commit.action.createBranch.hint":"Creates the ref only; the working tree stays where it is","commit.action.createBranch.checkout":"Check out too","commit.action.createBranch.checkoutHint":"Switches to the new branch right away; uncommitted changes are stashed and restored","commit.action.createBranch.submitCheckedOut":"Create and check out","commit.action.checkout.title":"Check out commit","commit.action.checkout.hint":"Detaches HEAD without creating a branch; uncommitted changes are stashed and restored","commit.action.checkout.submit":"Check out","commit.action.checkout.submitting":"Checking out\u2026","commit.action.cherryPick.title":"Cherry-pick commit","commit.action.cherryPick.hint":"Applies this commit's change as a new commit on the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.cherryPick.submit":"Cherry-pick","commit.action.cherryPick.submitting":"Cherry-picking\u2026","commit.action.revert.title":"Revert commit","commit.action.revert.hint":"Creates an inverse commit that cancels this commit's change. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.revert.submit":"Revert","commit.action.revert.submitting":"Reverting\u2026","commit.action.merge.title":"Merge into current branch","commit.action.merge.hint":"Merges this commit into the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.merge.noFastForward":"Create a merge commit even when a fast-forward is possible (--no-ff)","commit.action.merge.submit":"Merge","commit.action.merge.submitting":"Merging\u2026","commit.action.rebase.title":"Rebase current branch on this commit","commit.action.rebase.hint":"Rewrites the current branch's history: its commits are replayed on top of this one and every hash changes. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.rebase.submit":"Rebase","commit.action.rebase.submitting":"Rebasing\u2026","commit.action.reset.title":"Reset current branch to this commit","commit.action.reset.hint":"Points the current branch at this commit. Nothing is stashed and the worktree is not cleaned; unavailable on a detached HEAD.","commit.action.reset.mode":"Mode","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD moves to the target; the index and the worktree stay as they are, so the earlier changes remain staged.","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD moves and the index is reset to the target tree; worktree files stay untouched and the earlier changes become unstaged.","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD, the index and the worktree all become the target tree; uncommitted work is discarded, and an untracked file that the target tree tracks is overwritten.","commit.action.reset.detached":"A detached HEAD has no branch to move; check out a local branch first.","commit.action.reset.branchLabel":"Type the current branch name to confirm","commit.action.reset.branchHint":"Hard discards the index and worktree changes; it runs only after the current branch name is typed in.","commit.action.reset.submit":"Reset","commit.action.reset.submitting":"Resetting\u2026","commit.action.noop":"The current branch already contains this commit; HEAD did not move","commit.action.mainline":"Mainline parent","commit.action.mainlinePlaceholder":"Choose the mainline parent","commit.action.conflict":"Stopped on a conflict; the unmerged files stay in the working tree. Resolve them and continue or abort yourself","commit.action.empty":"Nothing to commit; this commit was skipped","commit.action.stashConflict":"The action ran, but the changes stayed in the stash: applying them back hit a conflict","commit.action.name":"Name","commit.action.namePlaceholder.tag":"e.g. v1.0.0","commit.action.namePlaceholder.branch":"e.g. feat/login","commit.action.tagKind":"Kind","commit.action.lightweight":"Lightweight","commit.action.annotated":"Annotated","commit.action.message":"Message","commit.action.submit":"Create","commit.action.submitting":"Creating\u2026","commit.action.cancel":"Cancel","commit.action.error.hashIncomplete":"The commit hash is incomplete","commit.action.error.nameRequired":"Enter a name","commit.action.error.nameShape":"A name cannot contain spaces, start with a dash, or be a hash or revision","commit.action.error.nameRefs":"A name cannot start with refs/","commit.action.error.messageRequired":"An annotated tag needs a message","commit.action.error.mainlineRequired":"Choose a mainline parent before replaying this merge commit","commit.action.error.mainlineRange":"The mainline parent must be a real parent of this merge commit","commit.action.error.branchConfirm":"A hard reset needs the current branch name typed in","commit.action.error.branchMismatch":"The typed name does not match the current branch","commit.action.error.noService":"This host does not support write actions","commit.action.error.sessionChanged":"The conversation changed, so this action was cancelled; reopen the menu in the new one","commit.action.error.branchCurrent":"Cannot delete the branch that is checked out","commit.action.error.refMissing":"That ref could not be found; refresh and try again","ref.action.deleteTag.title":"Delete tag","ref.action.deleteTag.hint":"The tag name disappears from this repository. Tags already pushed to a remote are not touched; delete those separately.","ref.action.deleteTag.submit":"Delete tag","ref.action.deleteTag.submitting":"Deleting\u2026","ref.action.renameBranch.title":"Rename branch","ref.action.renameBranch.hint":"Changes the local branch name only; commits and the working tree stay as they are.","ref.action.renameBranch.label":"New name","ref.action.renameBranch.placeholder":"e.g. feat/login","ref.action.renameBranch.submit":"Rename","ref.action.renameBranch.submitting":"Renaming\u2026","ref.action.deleteBranch.title":"Delete branch","ref.action.deleteBranch.hint":"Removes the branch name only. Git refuses a branch with commits that are not merged into the current branch or its upstream; merged commits stay reachable from elsewhere.","ref.action.deleteBranch.submit":"Delete branch","ref.action.deleteBranch.submitting":"Deleting\u2026","uncommitted.title":"Uncommitted Changes","uncommitted.label":"Uncommitted changes","uncommitted.hint":"View working tree changes","uncommitted.files":"files","detail.title":"Commit","detail.parents":"Parents","detail.noParents":"Root commit","detail.files":"Changed files","detail.noFiles":"No file changes","detail.body":"Message","detail.failed":"Could not load the commit","detail.empty":"Select a commit to see its detail","compare.action":"Compare to HEAD","compare.hint":"Compare this commit against HEAD in the review view","review.action":"Review","review.hint":"Review this commit's changes","reference.action":"Reference","reference.hint":"Insert this commit into the composer","reference.disabled.noSession":"No session to insert into","reference.disabled.noComposer":"This host has no composer to insert into","reference.disabled.busy":"The composer is sending; try again in a moment","reference.disabled.noSource":"The reference source is not registered, so the chip could not be sent","reference.failed":"Could not insert the commit into the composer","preview.revision":"version at this commit","preview.loading":"Reading this commit's version\u2026","preview.unavailable":"Preview unavailable","preview.noService":"This host does not provide file previews","preview.binary":"Binary file, no preview","preview.submodule":"Submodule, no preview","preview.tooLarge":"File too large to preview","preview.notFound":"File not found in this commit","preview.deleted":"This commit deleted the file; showing the first parent","preview.truncated":"Truncated to the first 40 lines","preview.empty":"(empty file)"};var Wn=require("react"),Bn=14,bi="--dsh-content-font-size",Nn=Bn;function xi(e,t){return Math.max(e,Math.round(e*t/Bn))}function vi(e,t){if(e===void 0)return t;let n=Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:t}function Gn(){return typeof document>"u"||document.body===null?Nn:vi(document.body.style.getPropertyValue(bi),Nn)}var Ut=Gn(),Xt=new Set;function Dn(){return Ut}function wi(e){return Xt.add(e),()=>{Xt.delete(e)}}function ki(e){if(e!==Ut){Ut=e;for(let t of[...Xt])t()}}function Fn(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function Ci(e){if(e===null||typeof e!="object")return;let t=e.fontSizes;if(t===null||typeof t!="object")return;let n=t.text;return typeof n=="number"&&Number.isFinite(n)&&n>0?n:void 0}function Ri(e){try{let t=e.get?.("theme");if(Fn(t))return t}catch{}try{let t=e.theme;if(Fn(t))return t}catch{}}function On(e){let t=e.inject;if(typeof t!="function")return()=>{};let n,r;try{let o=t.call(e,["theme"],i=>{let s=Ri(i);if(s===void 0)return;let c=()=>{try{let p=Ci(s.getTheme());ki(p??Gn())}catch{}};c();let u=i.on?.("theme/change",c);if(typeof u!="function")return;let m=u;return n=m,m});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{n?.(),r?.()}}function _n(e){let t=(0,Wn.useSyncExternalStore)(wi,Dn,Dn);return xi(e,t)}var Jt="conversation.view",Ne="git-explorer";var Yt="conversation.session.header.actions",zn="git-branch";var it="git-explorer",Kn="gitExplorer";var V=require("react");var $n=Object.freeze([]);function Vn(e,t){let n=t.trim();if(n==="")return e.map(o=>({branch:o,ranges:$n}));let r=[];return e.forEach((o,i)=>{let s=Si(o.name,n);s!==void 0&&r.push({match:{branch:o,ranges:Ti(s)},order:i,run:Mi(s)})}),r.sort((o,i)=>i.run-o.run||o.order-i.order),r.map(o=>o.match)}function Qt(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(n!==void 0&&Zt(n.branch))return t}return-1}function qn(e,t,n){if(e.length===0)return-1;if(n===0)return t;if(t<0)return Qt(e);for(let r=t+n;r>=0&&r<e.length;r+=n){let o=e[r];if(o!==void 0&&Zt(o.branch))return r}return t}function jn(e,t){if(t<0)return;let n=e[t];if(!(n===void 0||!Zt(n.branch)))return n.branch}function Zt(e){return e.worktreePath===void 0}function Si(e,t){let n=[],r=0;for(let o=0;o<t.length;o+=1){let i=t.charAt(o).toLowerCase(),s=-1;for(let c=r;c<e.length;c+=1)if(e.charAt(c).toLowerCase()===i){s=c;break}if(s===-1)return;n.push(s),r=s+1}return n}function Ti(e){let t=e[0];if(t===void 0)return $n;let n=[],r=t,o=t+1;for(let i=1;i<e.length;i+=1){let s=e[i];if(s!==void 0){if(s===o){o=s+1;continue}n.push([r,o]),r=s,o=s+1}}return n.push([r,o]),n}function Mi(e){let t=0,n=0,r=-2;for(let o of e)n=o===r+1?n+1:1,r=o,n>t&&(t=n);return t}function Un(e){let t=n=>(r,o)=>e(n,{args:{request:r}},o);return{snapshot:t("snapshot"),query:t("query"),commit:t("commit"),branches:t("branches"),switchBranch:t("switchBranch"),show:t("show"),run:t("run")}}var at="0".repeat(40);function Ae(e){if(e===null||typeof e!="object")return{ok:!1,message:"malformed remote response"};let t=e;if(t.ok!==!0){let r=t.error;return{ok:!1,message:typeof r?.message=="string"&&r.message!==""?r.message:typeof r?.code=="string"?r.code:"request failed"}}let n=t.value;return n!==null&&typeof n=="object"&&typeof n.ok=="boolean"?{ok:!0,result:n}:{ok:!0,result:t}}function De(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e!==null&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message!=="")return t.message;if(typeof t.code=="string")return t.code}return"unknown error"}var kt="service-unavailable",Ei=Object.freeze({status:"idle",revision:0,sessionId:null}),en;function Pi(e){let t=Ei,n=-1,r=0,o=new Set,i=m=>{t=m;for(let p of[...o])p()},s=m=>t.sessionId===m&&t.status==="ready"&&t.error===void 0&&t.list!==void 0&&n===t.revision;return{subscribe(m){return o.add(m),()=>{o.delete(m)}},getSnapshot:()=>t,load:async m=>{if(s(m))return;let p=e(),b=++r,a=t.revision,g=t.sessionId===m;i({status:"loading",...g&&t.list!==void 0?{list:t.list}:{},revision:a,sessionId:m});let v=()=>b!==r||t.revision!==a;if(typeof p?.branches!="function"){if(v())return;i({status:"error",error:kt,revision:a,sessionId:m});return}try{let F=await p.branches({sessionId:m});if(v())return;let I=Ae(F);if(!I.ok){i({status:"error",error:I.message,revision:a,sessionId:m});return}if(I.result.ok===!1){i({status:"error",error:I.result.error.message,revision:a,sessionId:m});return}n=a,i({status:"ready",list:I.result.list,revision:a,sessionId:m})}catch(F){if(v())return;i({status:"error",error:De(F),revision:a,sessionId:m})}},switchTo:async(m,p)=>{let b=()=>t.sessionId!==m,a=e();if(typeof a?.switchBranch!="function")return b()||i({...t,error:kt}),{switched:!1};try{let g=await a.switchBranch({sessionId:m,name:p}),v=Ae(g),F=v.ok?v.result.ok===!1?v.result.error.message:void 0:v.message;if(F!==void 0)return b()||i({...t,error:F}),{switched:!1};if(b())return{switched:!0};let I=v.ok&&v.result.ok===!0?v.result:void 0,P=I===void 0?p:I.branch,T=t.list;return i({status:T===void 0?t.status:"ready",...T===void 0?{}:{list:{...T,detached:!1,headHash:null,branches:T.branches.map(R=>({...R,current:R.name===P}))}},revision:t.revision+1,sessionId:m}),I===void 0||I.stash===void 0?{switched:!0}:{switched:!0,stash:I.stash}}catch(g){return b()||i({...t,error:De(g)}),{switched:!1}}},bump(){i({...t,revision:t.revision+1})}}}function Ai(e){return en=Pi(e),en}var Xn=Ai;function Jn(){return en}var Ve=require("react"),Hi=Object.freeze({}),Ct=null,tn;function Qn(e){Ct=e}function qe(){if(tn!=null)return tn;if(Ct===null)return Hi;let e=Yn(Ct,"@deepseek-ai/dsh-client-ui-primitives"),t=Yn(Ct,"react-dom"),n=e?.IconBranchOutlineRegular,r=e?.IconChevronDownOutlineRegular,o=e?.useAnchoredPosition,i=e?.useDismissOnOutsidePointer,s=t?.createPortal,c=e?.Menu;return{...typeof n=="function"?{IconBranch:n}:{},...typeof r=="function"?{IconChevron:r}:{},...typeof o=="function"?{useAnchoredPosition:o}:{},...typeof i=="function"?{useDismissOnOutsidePointer:i}:{},...typeof s=="function"?{createPortal:s}:{},...typeof c=="function"?{Menu:c}:{}}}function Yn(e,t){try{let n=e(t);return n===null||typeof n!="object"&&typeof n!="function"?void 0:n}catch{return}}var Zn={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1},er=e=>(0,Ve.createElement)("svg",{...Zn,className:e.className},(0,Ve.createElement)("circle",{key:"root",cx:4.5,cy:3.6,r:1.6}),(0,Ve.createElement)("circle",{key:"tip",cx:11.5,cy:6.2,r:1.6}),(0,Ve.createElement)("circle",{key:"base",cx:4.5,cy:12.4,r:1.6}),(0,Ve.createElement)("path",{key:"trunk",d:"M4.5 5.2v5.6"}),(0,Ve.createElement)("path",{key:"fork",d:"M11.5 7.8c0 2.4-2.6 2.4-5.4 3"})),tr=e=>(0,Ve.createElement)("svg",{...Zn,width:12,height:12,viewBox:"0 0 12 12",className:e.className},(0,Ve.createElement)("path",{key:"chevron",d:"M3 4.75 6 7.75l3-3"}));var j=require("react/jsx-runtime"),nr=320,Li="min(420px, 100vw - 32px)",rr=5,Rt=8;function Ii(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,side:"bottom",align:"end",gap:rr,margin:Rt})??void 0:Ni(t,n)}function Ni(e,t){let[n,r]=(0,V.useState)(void 0);return(0,V.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let s=i.getBoundingClientRect(),c=Math.min(nr,Math.max(160,window.innerWidth-Rt*2)),u=Math.min(Math.max(s.right-c,Rt),window.innerWidth-c-Rt);r({left:u,top:s.bottom+rr,width:c})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function Di(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}Fi(t,n,o,i)}function Fi(e,t,n,r){(0,V.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[n,r,e,t])}function Wi(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[s,c]=o;s>r&&n.push((0,j.jsx)("span",{children:e.slice(r,s)},`plain-${i}`)),n.push((0,j.jsx)("span",{className:"gx-branch-match",children:e.slice(s,c)},`hit-${i}`)),r=c}),r<e.length&&n.push((0,j.jsx)("span",{children:e.slice(r)},"tail")),n}function Bi(e){let t=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t<0?{parent:"",name:e}:{parent:e.slice(0,t+1),name:e.slice(t+1)}}function Gi(e,t){if(!e.dirty)return{additions:0,deletions:0,dot:!1,description:t("branch.worktreeClean")};let n=[];e.additions>0&&n.push(`+${e.additions}`),e.deletions>0&&n.push(`\u2212${e.deletions}`);let r=[];if(e.trackedFiles>0){let i=e.trackedFiles===1?t("branch.worktreeFile"):t("branch.worktreeFiles");r.push(`${e.trackedFiles} ${i}`)}if(e.untrackedFiles>0){let i=e.untrackedFiles===1?t("branch.worktreeUntracked"):t("branch.worktreeUntrackedFiles");r.push(`${e.untrackedFiles} ${i}`)}let o=n.length===0?t("branch.worktreeDirty"):`${t("branch.worktreePrefix")} ${n.join(" ")}`;return{additions:e.additions,deletions:e.deletions,dot:n.length===0,description:[o,...r].join(t("branch.worktreeSep"))}}function or({store:e,t}){function n({sessionId:r}){let o=(0,V.useSyncExternalStore)(e.subscribe,e.getSnapshot),[i,s]=(0,V.useState)(!1),[c,u]=(0,V.useState)(""),[m,p]=(0,V.useState)(-1),[b,a]=(0,V.useState)(null),[g,v]=(0,V.useState)(null),F=(0,V.useRef)(r);F.current=r;let I=(0,V.useRef)(null),P=(0,V.useRef)(null),T=(0,V.useRef)(null),R=(0,V.useRef)(null),N=(0,V.useRef)(null),de=(0,V.useRef)(!1),Q=(0,V.useId)(),_=(0,V.useId)(),ee=qe(),se=ee.createPortal!==void 0,z=ee.IconBranch??er,w=ee.IconChevron??tr,f=o.list,X=f===void 0?void 0:Bi(f.root),H=(0,V.useMemo)(()=>Vn(f?.branches??[],c),[f,c]),K=(0,V.useCallback)(()=>{s(!1),u(""),v(null)},[]),W=(0,V.useCallback)(()=>{de.current=!0,K(),P.current?.focus({preventScroll:!0})},[K]),E=(0,V.useCallback)(()=>{de.current=!0,K()},[K]);(0,V.useEffect)(()=>{K(),a(null),r!==void 0&&e.load(r)},[e,r,K]),(0,V.useLayoutEffect)(()=>{i&&R.current?.focus({preventScroll:!0})},[i]),(0,V.useLayoutEffect)(()=>{if(i||!de.current)return;de.current=!1;let G=document.activeElement;(G===null||G===document.body||G===P.current||I.current?.contains(G)===!0)&&P.current?.focus({preventScroll:!0})},[i]),(0,V.useEffect)(()=>{p(Qt(H))},[H]),(0,V.useEffect)(()=>{N.current?.scrollIntoView?.({block:"nearest"})},[m,H]),(0,V.useEffect)(()=>{if(!i)return;let G=we=>{we.key!=="Escape"||we.isComposing||(we.preventDefault(),W())};return document.addEventListener("keydown",G),()=>document.removeEventListener("keydown",G)},[i,W]);let $=Ii(ee,i,P,T);Di(ee,I,T,se,i,E);let B=()=>{if(i){K();return}s(!0),r!==void 0&&e.load(r)},O=()=>{r!==void 0&&e.load(r)},q=async G=>{if(b!==null||G.worktreePath!==void 0)return;if(G.current){W();return}if(r===void 0)return;a(G.name);let we=await e.switchTo(r,G.name);if(F.current===r&&(a(null),!!we.switched)){if(e.load(r),we.stash?.conflict===!0){v(we.stash);return}W()}},te=()=>{let G=jn(H,m);G!==void 0&&q(G)},M=G=>{if(!(G.metaKey||G.ctrlKey||G.altKey)&&!G.nativeEvent.isComposing){if(G.key==="ArrowDown"||G.key==="ArrowUp"){G.preventDefault();let we=G.key==="ArrowDown"?1:-1;p(ge=>qn(H,ge,we));return}G.key==="Enter"&&(G.preventDefault(),te())}};if(r===void 0)return null;let me=f?.branches.find(G=>G.current)?.name,ce=f===void 0?t("branch.loading"):f.detached?f.headHash??t("head.detached"):me??t("branch.unborn");if(!i&&f?.isRepository!==!0)return null;let be=`${t("head.detached")} ${f?.headHash??""}`.trim(),Fe=f?.detached===!0?be:ce,He=f?.isRepository===!0?f.worktree:void 0,ve=He===void 0?void 0:Gi(He,t),ze=t("branch.worktreeSep"),Pe=ve===void 0?Fe:ve.description,We=ve===void 0||He?.dirty!==!0?`${t("branch.title")}: ${Fe}`:`${t("branch.title")}: ${Fe}${ze}${ve.description}`,Qe=o.error===kt?t("state.noService.title"):o.error,Ze=(0,j.jsxs)("div",{ref:T,id:_,className:"gx-branch-panel","data-testid":"gx-branch-panel",role:"dialog","aria-label":t("branch.title"),style:{width:nr,maxWidth:Li,...$},children:[g?.conflict===!0?(0,j.jsxs)("div",{className:"gx-branch-warning","data-testid":"gx-branch-stash-warning",role:"alert",children:[(0,j.jsx)("span",{className:"gx-branch-warning-text",children:t("branch.stashConflict")}),g.message===void 0||g.message===""?null:(0,j.jsx)("span",{className:"gx-branch-warning-detail",children:g.message})]}):null,f===void 0||X===void 0?null:(0,j.jsxs)("div",{className:"gx-branch-scope","data-testid":"gx-branch-scope",title:f.root,children:[(0,j.jsx)("span",{className:"gx-branch-scope-label",children:t("branch.scope")}),(0,j.jsxs)("span",{className:"gx-branch-scope-path",children:[(0,j.jsx)("span",{className:"gx-branch-scope-parent",children:X.parent}),(0,j.jsx)("span",{className:"gx-branch-scope-name",children:X.name})]})]}),(0,j.jsx)("input",{ref:R,type:"text",className:"gx-branch-search","data-testid":"gx-branch-search",value:c,placeholder:t("branch.search"),"aria-label":t("branch.search"),role:"combobox","aria-haspopup":"listbox","aria-expanded":"true","aria-autocomplete":"list","aria-controls":f===void 0?void 0:Q,"aria-activedescendant":m>=0&&f!==void 0?`${Q}-option-${m}`:void 0,autoComplete:"off",autoFocus:!0,spellCheck:!1,onChange:G=>u(G.target.value),onKeyDown:M}),Qe!==void 0?(0,j.jsxs)("div",{className:"gx-branch-error","data-testid":"gx-branch-error",role:"alert",children:[(0,j.jsx)("span",{className:"gx-branch-error-text",children:Qe}),(0,j.jsx)("button",{type:"button",className:"gx-branch-retry",onClick:O,children:t("action.retry")})]}):null,o.status==="loading"&&f===void 0?(0,j.jsx)("div",{className:"gx-branch-hint",children:t("branch.loading")}):null,f!==void 0?(0,j.jsxs)("div",{className:"gx-branch-list",id:Q,role:"listbox","aria-label":t("branch.title"),children:[f.branches.length===0?(0,j.jsx)("div",{className:"gx-branch-hint",children:t("branch.empty")}):null,f.branches.length>0&&H.length===0?(0,j.jsx)("div",{className:"gx-branch-nomatch","data-testid":"gx-branch-no-match",children:t("branch.noMatch")}):null,H.map((G,we)=>{let ge=G.branch,fe=we===m;return(0,j.jsxs)("button",{ref:fe?N:void 0,type:"button",role:"option",id:`${Q}-option-${we}`,"aria-selected":fe,"data-active":fe?"true":void 0,className:"gx-branch-row","data-testid":`gx-branch-row-${ge.name}`,"data-current":ge.current?"true":void 0,"aria-current":ge.current?"true":void 0,title:ge.worktreePath===void 0?ge.name:`${ge.name} ${t("branch.worktree")}: ${ge.worktreePath}`,disabled:b!==null||ge.worktreePath!==void 0,onClick:()=>{q(ge)},children:[(0,j.jsx)("span",{className:"gx-branch-row-name",children:Wi(ge.name,G.ranges)}),ge.worktreePath===void 0?null:(0,j.jsx)("span",{className:"gx-branch-taken","data-testid":"gx-branch-row-taken",children:t("branch.taken")}),ge.current?(0,j.jsx)("span",{className:"gx-branch-tag",children:t("branch.current")}):null]},ge.name)})]}):null]});return(0,j.jsxs)("div",{className:"gx-branch-action",ref:I,children:[(0,j.jsxs)("button",{ref:P,type:"button",className:"gx-branch-trigger","data-testid":"gx-branch-trigger","aria-label":We,"aria-haspopup":"dialog","aria-expanded":i,"aria-controls":i?_:void 0,title:Pe,onClick:B,children:[(0,j.jsx)(z,{className:"gx-branch-icon"}),(0,j.jsx)("span",{className:"gx-branch-name",title:Fe,children:ce}),ve===void 0||He?.dirty!==!0?null:(0,j.jsxs)("span",{className:"gx-branch-dirty","data-testid":"gx-branch-dirty","aria-hidden":"true",title:ve.dot?t("branch.worktreeDirty"):void 0,children:[ve.additions>0?(0,j.jsxs)("span",{className:"gx-branch-add",children:["+",ve.additions]}):null,ve.deletions>0?(0,j.jsxs)("span",{className:"gx-branch-del",children:["\u2212",ve.deletions]}):null,ve.dot?(0,j.jsx)("span",{className:"gx-branch-dot",children:"\u2022"}):null]}),(0,j.jsx)(w,{className:"gx-branch-chevron"})]}),i?ee.createPortal===void 0?Ze:ee.createPortal(Ze,document.body):null]})}return n}function ir(e){let t=Math.max(0,e.scrollTop),n=Math.max(0,e.viewport),r=Math.max(0,e.height),o=Math.max(0,e.top);return o<t?o:o+r>t+n?Math.max(0,o+r-n):t}function St(e,t){let n=t>0?t:1;return Math.max(1,Math.floor(Math.max(0,e)/2/n))}function Tt(e){if(e.composing||e.alt||e.ctrl||e.meta||e.shift)return null;switch(e.key){case"ArrowDown":return"down";case"ArrowUp":return"up";case"Home":return"first";case"End":return"last";case"PageDown":return"pageDown";case"PageUp":return"pageUp";case"Enter":return"activate";default:return null}}function Mt(e,t,n,r=10){if(n<=0)return;let o=n-1,i=Math.max(1,Math.floor(r));switch(t){case"down":return e===void 0?0:Math.min(e+1,o);case"up":return e===void 0?o:Math.max(e-1,0);case"first":return 0;case"last":return o;case"pageDown":return Math.min(e===void 0?i:e+i,o);case"pageUp":return Math.max(e===void 0?o-i:e-i,0);default:return e===void 0?0:Math.min(Math.max(e,0),o)}}function ar(e,t,n){return e===void 0||t<=0?!1:e>=t-Math.max(1,Math.trunc(n))}var Oi={added:"A",modified:"M",deleted:"D",renamed:"R",copied:"C",typechange:"T",untracked:"U",conflicted:"!"};function et(e){return Oi[e]}var sr={modified:1,typechange:2,deleted:3,added:4,copied:5,renamed:6,untracked:7,conflicted:8};function _i(e,t){return(sr[e]??0)>=(sr[t]??0)?e:t}function cr(e){if(e==="??")return"untracked";let t=e[0]??".",n=e[1]??".";return t==="U"||n==="U"?"conflicted":t==="R"||n==="R"?"renamed":t==="C"||n==="C"?"copied":t==="A"||n==="A"?"added":t==="D"||n==="D"?"deleted":t==="T"||n==="T"?"typechange":"modified"}function nn(e,t){let n=0;for(let r=0;r<t;r+=1){let o=e.indexOf(" ",n);if(o<0)return"";n=o+1}return e.slice(n)}function zi(e){let t=e.split("\0"),n=new Map,r=o=>{let i=n.get(o.path);if(i===void 0){n.set(o.path,o);return}n.set(o.path,{...i,status:_i(i.status,o.status),staged:i.staged||o.staged,isDirectory:i.isDirectory||o.isDirectory,...i.origPath===void 0&&o.origPath===void 0?{}:{origPath:i.origPath??o.origPath}})};for(let o=0;o<t.length;o+=1){let i=t[o];if(i===void 0||i===""||i.startsWith("#"))continue;let s=i[0];if(s==="1"){let c=i.slice(2),u=c.slice(0,2),m=nn(c,7);m!==""&&r({path:m,status:cr(u),staged:u[0]!==".",isDirectory:!1})}else if(s==="2"){let c=i.slice(2),u=c.slice(0,2),m=nn(c,8),p=t[o+1]??"";m!==""&&p!==""&&(o+=1,r({path:m,status:cr(u),staged:u[0]!==".",isDirectory:!1,origPath:p}))}else if(s==="u"){let c=i.slice(2),u=nn(c,9);u!==""&&r({path:u,status:"conflicted",staged:!1,isDirectory:!1})}else if(s==="?"){let c=i.slice(2);if(c==="")continue;let u=c.endsWith("/");r({path:u?c.slice(0,-1):c,status:"untracked",staged:!1,isDirectory:u})}}return[...n.values()]}function Ki(e){let t=e.lastIndexOf("/");return t<0?"":e.slice(0,t)}function rn(e){let t=new Map;for(let n of e){let r=Ki(n.path),o=t.get(r);o===void 0?t.set(r,[n]):o.push(n)}return[...t.entries()].sort(([n],[r])=>n===""?-1:r===""?1:n.localeCompare(r)).map(([n,r])=>({dir:n,files:[...r].sort((o,i)=>o.path.localeCompare(i.path))}))}function st(e){return rn(zi(e))}function on(e,t=Date.now()){let n=Math.max(0,Math.floor(t/1e3)-Math.trunc(e));if(n<60)return"now";let r=Math.floor(n/60);if(r<60)return`${r}m`;let o=Math.floor(r/60);if(o<24)return`${o}h`;let i=Math.floor(o/24);if(i<7)return`${i}d`;let s=Math.floor(i/7);if(s<5)return`${s}w`;let c=Math.floor(i/30);return c<12?`${c}mo`:`${Math.floor(i/365)}y`}function Et(e,t=Date.now()){return{shortHash:e.hash.slice(0,7),author:e.author,subject:e.subject,relative:on(e.time,t)}}function Pt({views:e,sessionId:t}){return(n,r=1)=>{if(n==="")return;let o=n.replace(/^\.\//u,"").replace(/\\/gu,"/"),i=Number.isFinite(r)&&r>0?Math.floor(r):1;e.open(t,"fs-explorer",`path:${o}:${i}`)}}function lr({seam:e,sessionId:t}){return(n,r,o=1)=>{let i=typeof n=="string"?n.trim().toLowerCase():"";if(i===""||typeof r!="string")return;let s=r.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(s==="")return;let c=Number.isFinite(o)&&o>0?Math.floor(o):1,u=`git:${i}:${String(c)}:${s}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("fs-explorer",u);let m=e.openViewOrSwitch("fs-explorer",u);if(m.focused){e.viewFocus?.take?.("fs-explorer");return}if(m.opened)return;e.viewFocus?.take?.("fs-explorer")}e.views?.open(t,"fs-explorer",u)!==!0&&e.openView?.("fs-explorer",u)!==!0&&e.viewFocus?.request?.("fs-explorer",u)}}function dr({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(r==="")return;let o=`compare:${r}:HEAD`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("pr-explorer",o);let i=e.openViewOrSwitch("pr-explorer",o);if(i.focused){e.viewFocus?.take?.("pr-explorer");return}if(i.opened)return;e.viewFocus?.take?.("pr-explorer")}e.views?.open(t,"pr-explorer",o)!==!0&&e.openView?.("pr-explorer",o)!==!0&&e.viewFocus?.request?.("pr-explorer",o)}}function ur({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(!/^[0-9a-f]{4,64}$/u.test(r))return;let o=`commit:${r}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("review-map",o);let i=e.openViewOrSwitch("review-map",o);if(i.focused){e.viewFocus?.take?.("review-map");return}if(i.opened)return;e.viewFocus?.take?.("review-map")}e.views?.open(t,"review-map",o)!==!0&&e.openView?.("review-map",o)!==!0&&e.viewFocus?.request?.("review-map",o)}}var $i=/^commit:([0-9a-f]{4,64})$/iu;function mr(e){if(e===void 0)return;let t=$i.exec(e);return t===null?void 0:{hash:(t[1]??"").toLowerCase()}}var fr=24;function At(e,t){let n=Math.max(1,t.rowHeight||1),r=Math.max(0,t.height||0),o=Math.max(0,Math.trunc(t.overscan??6)),i=Math.max(1,Math.ceil(r/n)),s=Math.max(0,e.length-i-o*2),c=Math.floor(Math.max(0,t.scrollTop)/n)-o,u=Math.min(Math.max(c,0),s),m=Math.min(e.length,u+i+o*2);return{rows:e.slice(u,m),startIndex:u,endIndex:m}}function pr(e){let t=Math.max(1,e.rowHeight||1),n=Math.max(0,Math.trunc(e.rowCount)-1),r=Math.min(Math.max(0,Math.trunc(e.index)),n);return ir({scrollTop:e.scrollTop,viewport:e.viewport,top:r*t,height:t})}function hr(e){let t=[],n=[],r=[],o=0,i=[],s=()=>r.length===0?o++:(r.sort((p,b)=>p-b),r.shift()??o++),c=m=>{m!==null&&!r.includes(m)&&r.push(m)},u=()=>{let m=t.indexOf(null);return m>=0?m:(t.push(null),n.push(null),t.length-1)};for(let m of e){let p=[...t],b=[...n],a=p.indexOf(m.hash),g=a>=0;g||(a=u());let v=g?n[a]??null:null;v===null&&(v=s(),n[a]=v);for(let T=0;T<p.length;T+=1)T!==a&&p[T]===m.hash&&(c(n[T]??null),t[T]=null,n[T]=null);let F=m.parents[0];F===void 0?(c(n[a]??null),t[a]=null,n[a]=null):(t[a]=F,n[a]=v);let I=[];for(let T=1;T<m.parents.length;T+=1){let R=m.parents[T];if(R===void 0)continue;let N=t.indexOf(R);N<0&&(N=u(),t[N]=R),n[N]===null&&(n[N]=s()),I.push(N)}let P=[];for(let T=0;T<p.length;T+=1){let R=p[T];if(R===null)continue;let N=b[T]??v;R===m.hash?P.push({kind:"into",from:T,to:a,color:N}):P.push({kind:"pass",from:T,to:T,color:N})}F!==void 0&&P.push({kind:"out",from:a,to:a,color:n[a]??v});for(let T of I)P.push({kind:"out",from:a,to:T,color:n[T]??v});for(i.push({lane:a,color:v,merge:m.parents.length>=2,segments:P});t.length>0&&t[t.length-1]===null;)t.pop(),n.pop()}return i}function gr(e){let t=0;for(let n of e)t=Math.max(t,n.lane,n.segments.reduce((r,o)=>Math.max(r,o.from,o.to),0));return t+1}function Ge(e){let t=e.lastIndexOf("/");return t<0?e:e.slice(t+1)}function yr(e,t){return`${e.trim().toLowerCase()}\0${t}`}function br(e){let t=Math.max(1,Math.trunc(e)),n=new Map;return{get(r){let o=n.get(r);if(o!==void 0)return n.delete(r),n.set(r,o),o},set(r,o){if(n.delete(r),n.set(r,o),n.size>t){let i=n.keys().next();i.done||n.delete(i.value)}},get size(){return n.size}}}function xr(e,t,n,r=10,o=8){let i=Math.max(o,n.width-t.width-o),s=e.right+r;s>i&&(s=e.left-t.width-r,s<o&&(s=Math.min(i,Math.max(o,e.left))));let c=Math.max(o,n.height-t.height-o),u=e.bottom+r,m=e.top-t.height-r,p;return u<=c?p=Math.max(o,u):m>=o?p=m:p=Math.min(c,Math.max(o,e.top)),{left:s,top:p}}var vr="dsh-git-explorer-styles",Vi=`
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
`;function wr(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${vr}"]`)!==null)return()=>{};let n=e.createElement("style");return n.dataset.dshStyle=vr,n.textContent=Vi,e.head.appendChild(n),()=>{n.remove()}}var kr="lionad.git",qi="@",an=60;function ji(e){let t=e.replace(/\s+/gu," ").trim();if(t.length<=an)return t;let n=t.slice(0,an),r=n.lastIndexOf(" ");return`${(r>an*.75?n.slice(0,r):n).trimEnd()}\u2026`}function Ui(e){if(!Number.isFinite(e))return"";let t=new Date(e*1e3);if(Number.isNaN(t.getTime()))return"";let n=r=>String(r).padStart(2,"0");return`${String(t.getFullYear())}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function Cr(e){let n=[e.subject===""?`[git commit ${e.hash}]`:`[git commit ${e.hash}] ${e.subject}`],r=e.refs.filter(o=>o.trim()!=="").join(", ");return r!==""&&n.push(r),e.author!==""&&n.push(e.author),e.date!==""&&n.push(e.date),n.join(" \xB7 ")}function Xi(e,t,n){return{hash:e.hash,subject:ji(e.subject),refs:n.filter(r=>r.trim()!==""),author:e.author,date:Ui(e.time),short:t}}function Rr(e,t,n=[]){let r=Xi(e,t,n);return{kind:"git.commit",id:e.hash,label:r.subject===""?t:`${t} ${r.subject}`,clipboardText:`[git commit ${t}]`,modelText:Cr(r),ref:JSON.stringify(r)}}function Ji(e){let t;try{t=JSON.parse(e)}catch{return`[git commit ${e}]`}if(t===null||typeof t!="object")return`[git commit ${e}]`;let n=t;return typeof n.hash!="string"||n.hash===""?`[git commit ${e}]`:Cr({hash:n.hash,subject:typeof n.subject=="string"?n.subject:"",refs:Array.isArray(n.refs)?n.refs.filter(r=>typeof r=="string"):[],author:typeof n.author=="string"?n.author:"",date:typeof n.date=="string"?n.date:"",short:typeof n.short=="string"?n.short:""})}function Yi(e){try{let t=JSON.parse(e);if(typeof t.short=="string"&&t.short!=="")return`[git commit ${t.short}]`}catch{}return`[git commit ${e}]`}function Sr(e,t){let n={source:kr,ref:t.ref,label:t.label,clipboardText:t.clipboardText,appearance:"session"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(n,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(n,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(t.clipboardText,r)?"text":"failed"}function Tr(e){return e.sessionId===void 0?{enabled:!1,reasonKey:"reference.disabled.noSession"}:e.hasComposer?e.sourceAvailable?e.phase!==void 0&&e.phase!=="plain"?{enabled:!1,reasonKey:"reference.disabled.busy"}:{enabled:!0}:{enabled:!1,reasonKey:"reference.disabled.noSource"}:{enabled:!1,reasonKey:"reference.disabled.noComposer"}}function Mr(e){if(e===null||typeof e!="object")return{};let t=e,n=t.views,r=n?.open,o=t.openView,i=t.viewFocus,s=i?.request,c=i?.take,u=t.openViewOrSwitch,m=t.currentSessionId;return{openView:typeof r=="function"?(p,b,a)=>r.call(n,p,b,a)===!0:typeof o=="function"?(p,b,a)=>o.call(t,b,a):void 0,requestFocus:typeof s=="function"?(p,b)=>{s.call(i,p,b)}:void 0,takeFocus:typeof c=="function"?p=>{c.call(i,p)}:void 0,openViewOrSwitch:typeof u=="function"?(p,b)=>u.call(t,p,b):void 0,currentSessionId:typeof m=="function"?()=>m.call(t):void 0}}function Qi(e){if(e===null||typeof e!="object")return;let t=e;if(typeof t.id=="string"&&t.id!=="")return t.id;if(typeof t.sessionId=="string"&&t.sessionId!=="")return t.sessionId}function Zi(e){let t;try{t=JSON.parse(e)}catch{return}if(t===null||typeof t!="object")return;let n=t.hash;if(typeof n!="string")return;let r=n.trim().toLowerCase();return/^[0-9a-f]{4,64}$/u.test(r)?r:void 0}function ea(e,t,n){let r=Zi(n);if(r===void 0||t===void 0||t==="")return!1;let o=e.currentSessionId?.();if(o!==void 0&&o!==t)return!1;let i=`commit:${r}`;return e.openView?.(t,Ne,i)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(Ne,i),e.openViewOrSwitch?.(Ne)?.opened===!0?!0:(e.takeFocus?.(Ne),!1)):e.openViewOrSwitch?.(Ne,i)?.focused===!0}function ta(e=()=>({})){return{trigger:qi,name:kr,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Yi,async serialize(t){return Ji(t)}},openReference(t,n){let r=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=Qi(t)??o.currentSessionId?.();return ea(o,i,r)}catch{return!1}}}}function na(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function Er(e,t){let n=ta(t),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],s=>{s.effect(()=>(r=s.inputTriggers.registerSource(n),o),"dsh-git-explorer: commit reference source")}),i}catch{}try{let s=e.get?.("inputTriggers");if(na(s))return r=s.registerSource(n),i}catch{}return i}var h=require("react");var le=require("react");function Pr(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.files.filter(s=>s.path.toLowerCase().includes(n));i.length>0&&r.push({dir:o.dir,files:i})}return r}var re=require("react/jsx-runtime");function Ye(e){return e.kind==="group"?`group:${e.dir}`:`file:${e.file.path}`}function ra(e){let t=[];for(let n of e){t.push({kind:"group",dir:n.dir,count:n.files.length});for(let r of n.files)t.push({kind:"file",file:r})}return t}function oa(e){if(e===null)return;let t=e.ownerDocument;if(e.contains(t.activeElement))return;let n=e.querySelector('button.gx-file[data-directory="false"]');n!==null&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function ia(e,t){if(e===null||t<0)return;let n=e.querySelectorAll(".gx-file, .gx-group-head")[t];n!==void 0&&(n.tagName==="BUTTON"?n.focus({preventScroll:!0}):e.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function aa({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,re.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,re.jsxs)(re.Fragment,{children:[(0,re.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,re.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}function Ar({groups:e,stats:t,t:n,onOpen:r,claimFocus:o,onFocusClaimed:i,memory:s}){let c=(0,le.useRef)(null),u=(0,le.useRef)(null),[m,p]=(0,le.useState)(()=>s?.query??""),b=(0,le.useMemo)(()=>Pr(e,m),[e,m]),a=(0,le.useMemo)(()=>ra(b),[b]),g=(0,le.useMemo)(()=>a.map(Ye),[a]),v=e.reduce((w,f)=>w+f.files.length,0),F=(0,le.useMemo)(()=>b.reduce((w,f)=>w+f.files.length,0),[b]),I=m.trim()!=="",[P,T]=(0,le.useState)(()=>s?.cursor),R=(0,le.useMemo)(()=>P===void 0?-1:g.indexOf(P),[P,g]),N=(0,le.useCallback)(w=>{s!==void 0&&(w===void 0?delete s.cursor:s.cursor=w),T(w)},[s]),de=(0,le.useRef)(0);(0,le.useEffect)(()=>{R>=0&&(de.current=R)},[R]);let Q=(0,le.useRef)(a);Q.current=a;let _=(0,le.useRef)(!1);(0,le.useEffect)(()=>{if(!o||_.current)return;if(_.current=!0,i(),R>=0){ia(u.current,R);return}oa(c.current);let w=Q.current.find(f=>f.kind==="file");w!==void 0&&N(Ye(w))},[o,R,i]);let ee=(0,le.useRef)(s?.scrollTop);(0,le.useEffect)(()=>{let w=u.current,f=ee.current;w===null||f===void 0||(ee.current=void 0,w.scrollTop=f)},[]),(0,le.useEffect)(()=>{if(P===void 0||R>=0||a.length===0)return;let w=a[Math.min(de.current,a.length-1)];w!==void 0&&N(Ye(w))},[R,P,a]);let se=(0,le.useCallback)(w=>{let f=g[w];f!==void 0&&(N(f),u.current?.focus({preventScroll:!0}))},[g]);(0,le.useEffect)(()=>{if(R<0)return;u.current?.querySelector('[data-cursor="true"]')?.scrollIntoView?.({block:"nearest"})},[R,P]);let z=(0,le.useCallback)(w=>{let f=Tt({key:w.key,composing:w.nativeEvent.isComposing,alt:w.altKey,ctrl:w.ctrlKey,meta:w.metaKey,shift:w.shiftKey});if(f===null)return;if(w.preventDefault(),f==="activate"){let E=R<0?void 0:a[R];E?.kind==="file"&&!E.file.isDirectory&&r(E.file.path,1);return}let X=u.current?.clientHeight??480,K=u.current?.querySelector(".gx-file, .gx-group-head")?.getBoundingClientRect().height??26,W=Mt(R<0?void 0:R,f,a.length,St(X,K));W!==void 0&&se(W)},[R,se,r,a]);return(0,re.jsxs)("section",{ref:c,className:"gx-pane","data-testid":"git-changes",children:[(0,re.jsxs)("header",{className:"gx-pane-head",children:[(0,re.jsx)("span",{children:n("changes.title")}),(0,re.jsx)("span",{className:"gx-count",children:I?`${String(F)} / ${String(v)}`:v}),(0,re.jsx)("span",{className:"gx-spacer"}),(0,re.jsx)("input",{className:"gx-filter",type:"search",value:m,spellCheck:!1,placeholder:n("changes.filter"),"aria-label":n("changes.filter"),"data-testid":"gx-changes-filter",onChange:w=>{let f=w.currentTarget.value;s!==void 0&&(f===""?delete s.query:s.query=f),p(f)}})]}),(0,re.jsx)("div",{className:"gx-scroll",ref:u,tabIndex:0,"data-testid":"git-changes-scroll","data-page-keys":"own",onKeyDown:z,onScroll:w=>{s!==void 0&&(s.scrollTop=w.currentTarget.scrollTop)},children:v===0?(0,re.jsx)("div",{className:"gx-empty gx-empty-inline",children:(0,re.jsx)("strong",{children:n("changes.empty")})}):a.length===0?(0,re.jsx)("div",{className:"gx-empty gx-empty-inline","data-testid":"git-changes-no-match",children:(0,re.jsx)("strong",{children:n("changes.noMatch")})}):a.map(w=>w.kind==="group"?(0,re.jsxs)("div",{className:"gx-group-head","data-cursor":Ye(w)===P?"true":"false",children:[(0,re.jsx)("span",{className:"gx-group-dir",children:w.dir===""?n("changes.root"):w.dir}),(0,re.jsx)("span",{className:"gx-count",children:w.count})]},Ye(w)):(0,re.jsxs)("button",{type:"button",className:"gx-file","data-status":w.file.status,"data-directory":w.file.isDirectory?"true":"false","data-renamed":w.file.origPath===void 0?"false":"true","data-cursor":Ye(w)===P?"true":"false","data-testid":"git-change-file",title:w.file.isDirectory?`${n(`status.${w.file.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${w.file.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{N(Ye(w)),u.current?.focus({preventScroll:!0}),w.file.isDirectory||r(w.file.path,1)},children:[(0,re.jsx)("span",{className:"gx-badge","data-status":w.file.status,children:et(w.file.status)}),(0,re.jsxs)("span",{className:"gx-file-name",children:[Ge(w.file.path),w.file.origPath===void 0?null:(0,re.jsx)("span",{className:"gx-file-orig",children:Ge(w.file.origPath)})]}),(0,re.jsx)("span",{className:"gx-file-stats",children:(0,re.jsx)(aa,{stat:t.get(w.file.path)})})]},Ye(w)))})]})}var ie=require("react"),Hr=require("react-dom");var C=require("react/jsx-runtime"),sa=200,ca=40,la=24,da=7;function ua({additions:e,deletions:t}){return e===null&&t===null?(0,C.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("span",{className:"gx-add",children:`+${String(e??0)}`}),(0,C.jsx)("span",{className:"gx-del",children:`-${String(t??0)}`})]})}function ma(e,t,n){return e==="too-large"?n("preview.tooLarge"):e==="not-found"?n("preview.notFound"):t===""?n("preview.unavailable"):t}function fa({preview:e,t,textRef:n}){if(e.kind==="loading")return(0,C.jsx)("span",{className:"gx-preview-note",children:t("preview.loading")});if(e.kind==="unavailable")return(0,C.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,C.jsx)("strong",{children:t("preview.unavailable")}),(0,C.jsx)("span",{className:"gx-preview-note",children:e.message})]});let{page:r}=e;return r.kind==="binary"||r.kind==="submodule"?(0,C.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,C.jsx)("strong",{children:t("preview.unavailable")}),(0,C.jsx)("span",{className:"gx-preview-note",children:r.kind==="binary"?t("preview.binary"):`${t("preview.submodule")} \xB7 ${r.revision.slice(0,12)}`})]}):(0,C.jsxs)(C.Fragment,{children:[r.text===""?(0,C.jsx)("span",{className:"gx-preview-note",children:t("preview.empty")}):(0,C.jsx)("pre",{ref:n,className:"gx-preview-text",children:r.text}),r.source==="first-parent"?(0,C.jsx)("span",{className:"gx-preview-note",children:t("preview.deleted")}):null,r.eof?null:(0,C.jsx)("span",{className:"gx-preview-note",children:t("preview.truncated")})]})}function pa({preview:e,hash:t,t:n}){let r=(0,ie.useRef)(null),o=(0,ie.useRef)(null),[i,s]=(0,ie.useState)(null),[c,u]=(0,ie.useState)(!1);return(0,ie.useLayoutEffect)(()=>{let m=r.current;if(m===null)return;let p=m.getBoundingClientRect();s(xr(e.anchor,{width:p.width,height:p.height},{width:window.innerWidth,height:window.innerHeight}));let b=o.current;u(b!==null&&b.scrollHeight>b.clientHeight+1)},[e]),typeof document>"u"?null:(0,Hr.createPortal)((0,C.jsxs)("div",{ref:r,className:"gx-preview","data-testid":"gx-preview-card","data-clipped":c?"true":"false",role:"tooltip",style:{position:"fixed",pointerEvents:"none",left:i?.left??0,top:i?.top??0,visibility:i===null?"hidden":"visible"},children:[(0,C.jsxs)("div",{className:"gx-preview-head",children:[(0,C.jsx)("span",{className:"gx-badge","data-status":e.file.status,title:n(`status.${e.file.status}`),children:et(e.file.status)}),(0,C.jsx)("span",{className:"gx-preview-name",title:e.file.path,children:Ge(e.file.path)}),(0,C.jsx)("span",{className:"gx-preview-rev",children:`${t.slice(0,da)} \xB7 ${n("preview.revision")}`})]}),(0,C.jsx)("div",{className:"gx-preview-body",children:(0,C.jsx)(fa,{preview:e,t:n,textRef:o})})]}),document.body)}function Lr({sessionId:e,hash:t,remote:n,t:r,onSelect:o,onOpenFile:i,onCompareToHead:s,onReviewCommit:c,refs:u,inputActions:m,phase:p,sourceAvailable:b,onReference:a}){let[g,v]=(0,ie.useState)({kind:"idle"}),[F,I]=(0,ie.useState)(0),P=(0,ie.useRef)(new Map),T=(0,ie.useRef)(!1),[R,N]=(0,ie.useState)({kind:"idle"}),de=(0,ie.useRef)(br(la)),Q=(0,ie.useRef)(void 0),_=(0,ie.useRef)(void 0),ee=(0,ie.useRef)(void 0),se=(0,ie.useRef)(null),z=(0,ie.useCallback)(()=>{Q.current=void 0,_.current!==void 0&&(window.clearTimeout(_.current),_.current=void 0),ee.current?.abort(),ee.current=void 0,N(E=>E.kind==="idle"?E:{kind:"idle"})},[]),w=(0,ie.useCallback)((E,$)=>{if(z(),t===void 0)return;let B=$.getBoundingClientRect(),O={left:B.left,top:B.top,right:B.right,bottom:B.bottom},q=yr(t,E.path);Q.current=q,_.current=window.setTimeout(()=>{if(_.current=void 0,Q.current!==q)return;let te=de.current.get(q);if(te!==void 0){N({kind:"ready",file:E,anchor:O,page:te});return}if(e===void 0||n===void 0||typeof n.show!="function"){N({kind:"unavailable",file:E,anchor:O,message:r("preview.noService")});return}let M=new AbortController;ee.current=M,N({kind:"loading",file:E,anchor:O}),Promise.resolve().then(()=>n.show({sessionId:e,hash:t,path:E.path,offset:1,limit:ca},M.signal)).then(me=>{if(M.signal.aborted||Q.current!==q)return;let ce=Ae(me);if(!ce.ok){N({kind:"unavailable",file:E,anchor:O,message:ce.message});return}let be=ce.result;if(!be.ok){N({kind:"unavailable",file:E,anchor:O,message:ma(be.error.code,be.error.message,r)});return}de.current.set(q,be.page),N({kind:"ready",file:E,anchor:O,page:be.page})}).catch(me=>{M.signal.aborted||Q.current!==q||N({kind:"unavailable",file:E,anchor:O,message:De(me)})}).finally(()=>{ee.current===M&&(ee.current=void 0)})},sa)},[z,t,n,e,r]);(0,ie.useEffect)(()=>{if(t===void 0){v({kind:"idle"});return}let E=P.current.get(t);if(E!==void 0){v({kind:"ready",detail:E});return}if(n===void 0||e===void 0){v({kind:"failed",message:r("state.noService.description")});return}let $=!0;return v({kind:"loading"}),Promise.resolve().then(()=>n.commit({sessionId:e,hash:t})).then(B=>{if(!$)return;let O=Ae(B);if(!O.ok){v({kind:"failed",message:O.message});return}let q=O.result;q.ok?(P.current.set(t,q.detail),v({kind:"ready",detail:q.detail})):v({kind:"failed",message:q.error.message===""?q.error.code:q.error.message})}).catch(B=>{$&&v({kind:"failed",message:De(B)})}),()=>{$=!1}},[t,n,e,F,r]),(0,ie.useEffect)(()=>{if(R.kind==="idle")return;let E=$=>{$.key==="Escape"&&z()};return document.addEventListener("keydown",E),()=>document.removeEventListener("keydown",E)},[R.kind,z]),(0,ie.useEffect)(()=>{let E=se.current;if(E===null)return;let $=()=>z();return E.addEventListener("scroll",$,{passive:!0}),()=>E.removeEventListener("scroll",$)},[z]),(0,ie.useEffect)(()=>{z()},[t,F,e,n,z]),(0,ie.useEffect)(()=>()=>{Q.current=void 0,_.current!==void 0&&window.clearTimeout(_.current),ee.current?.abort()},[]);let f=Et(g.kind==="ready"?g.detail:{hash:t??"",parents:[],author:"",time:Math.floor(Date.now()/1e3),subject:""}),X=Tr({sessionId:e,hasComposer:m!==void 0&&typeof m.captureInsertion=="function",phase:p,sourceAvailable:b===!0}),H=X.enabled&&g.kind==="ready"&&a!==void 0,K=X.enabled?g.kind==="ready"?void 0:r("detail.empty"):r(X.reasonKey),W=()=>{if(!(!H||T.current||g.kind!=="ready"||a===void 0)){T.current=!0;try{a(Rr(g.detail,f.shortHash,u??[]))==="failed"&&window.console?.warn?.(`[dsh-git-explorer] ${r("reference.failed")}`)}finally{T.current=!1}}};return(0,C.jsxs)("section",{className:"gx-detail","data-testid":"git-detail",children:[(0,C.jsxs)("header",{className:"gx-detail-head",children:[(0,C.jsx)("span",{children:r("detail.title")}),t===void 0?null:(0,C.jsx)("span",{className:"gx-hash",children:f.shortHash}),(0,C.jsx)("span",{className:"gx-spacer",style:{flex:1}}),s===void 0||t===void 0?null:(0,C.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-compare-head",title:r("compare.hint"),onClick:()=>s(t),children:r("compare.action")}),c===void 0||t===void 0?null:(0,C.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-review-commit",title:r("review.hint"),onClick:()=>c(t),children:r("review.action")}),(0,C.jsx)("button",{type:"button",className:"gx-refbtn",disabled:!H,"aria-disabled":!H,title:K??r("reference.hint"),"data-testid":"gx-reference-commit",onClick:W,children:r("reference.action")})]}),(0,C.jsx)("div",{className:"gx-detail-body",ref:se,children:g.kind==="idle"?(0,C.jsx)("div",{className:"gx-skeleton",children:r("detail.empty")}):g.kind==="loading"?(0,C.jsx)("div",{className:"gx-skeleton",children:r("history.detailLoading")}):g.kind==="failed"?(0,C.jsxs)("div",{className:"gx-empty gx-empty-inline",children:[(0,C.jsx)("strong",{children:r("detail.failed")}),(0,C.jsx)("span",{children:g.message}),(0,C.jsx)("button",{type:"button",className:"gx-btn",onClick:()=>I(E=>E+1),children:r("action.retry")})]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("div",{className:"gx-detail-subject",children:g.detail.subject}),(0,C.jsxs)("div",{className:"gx-detail-meta",children:[(0,C.jsx)("span",{className:"gx-author",children:g.detail.author}),(0,C.jsx)("span",{children:f.relative}),(0,C.jsx)("span",{title:new Date(g.detail.time*1e3).toLocaleString(),children:new Date(g.detail.time*1e3).toLocaleDateString()})]}),(0,C.jsxs)("div",{className:"gx-parents",children:[(0,C.jsx)("span",{className:"gx-parents-label",children:r("detail.parents")}),g.detail.parents.length===0?(0,C.jsx)("span",{className:"gx-parents-label",children:r("detail.noParents")}):g.detail.parents.map(E=>(0,C.jsx)("button",{type:"button",className:"gx-parent",title:E,onClick:()=>o(E),children:E.slice(0,7)},E))]}),g.detail.body===""?null:(0,C.jsx)("pre",{className:"gx-body-text",children:g.detail.body}),(0,C.jsxs)("div",{className:"gx-detail-files",children:[(0,C.jsx)("div",{className:"gx-detail-files-title",children:`${r("detail.files")} \xB7 ${String(g.detail.files.length)}`}),g.detail.files.length===0?(0,C.jsx)("div",{className:"gx-skeleton",children:r("detail.noFiles")}):rn(g.detail.files).map(E=>(0,C.jsxs)("div",{className:"gx-detail-group",children:[(0,C.jsx)("div",{className:"gx-detail-dir",children:E.dir===""?r("changes.root"):E.dir}),E.files.map($=>(0,C.jsxs)("button",{type:"button",className:"gx-detail-file","data-testid":"gx-detail-file",title:$.path,onClick:()=>i?.($.path),onMouseEnter:B=>w($,B.currentTarget),onMouseLeave:z,children:[(0,C.jsx)("span",{className:"gx-badge","data-status":$.status,children:et($.status)}),(0,C.jsxs)("span",{className:"gx-file-name",children:[Ge($.path),$.origPath===void 0?null:(0,C.jsx)("span",{className:"gx-file-orig",children:Ge($.origPath)})]}),(0,C.jsx)("span",{className:"gx-file-stats",children:(0,C.jsx)(ua,{additions:$.additions,deletions:$.deletions})})]},$.path))]},E.dir===""?".":E.dir))]})]})}),R.kind==="idle"?null:(0,C.jsx)(pa,{preview:R,hash:t??"",t:r})]})}var ae=require("react/jsx-runtime");function ha(e,t){let n=0,r=0,o=0;for(let i of e)for(let s of i.files){let c=t.get(s.path);c!==void 0&&(n+=c.additions??0,r+=c.deletions??0,o+=1)}return{additions:n,deletions:r,counted:o}}function Ir({groups:e,stats:t,t:n,onOpen:r}){let o=e.reduce((s,c)=>s+c.files.length,0),i=ha(e,t);return(0,ae.jsxs)("section",{className:"gx-detail","data-testid":"git-working-tree",children:[(0,ae.jsxs)("header",{className:"gx-detail-head",children:[(0,ae.jsx)("strong",{className:"gx-detail-subject",children:n("uncommitted.title")}),(0,ae.jsx)("span",{className:"gx-count",children:`${String(o)} ${n("uncommitted.files")}`}),(0,ae.jsx)("span",{className:"gx-spacer"}),i.counted===0?null:(0,ae.jsxs)("span",{className:"gx-detail-stats",children:[(0,ae.jsx)("span",{className:"gx-add",children:`+${String(i.additions)}`}),(0,ae.jsx)("span",{className:"gx-del",children:`-${String(i.deletions)}`})]})]}),(0,ae.jsx)("div",{className:"gx-detail-body","data-testid":"git-working-tree-body",children:e.map(s=>(0,ae.jsxs)("div",{className:"gx-detail-group",children:[(0,ae.jsxs)("div",{className:"gx-group-head",children:[(0,ae.jsx)("span",{className:"gx-group-dir",children:s.dir===""?n("changes.root"):s.dir}),(0,ae.jsx)("span",{className:"gx-count",children:s.files.length})]}),s.files.map(c=>(0,ae.jsxs)("button",{type:"button",className:"gx-file","data-status":c.status,"data-directory":c.isDirectory?"true":"false","data-testid":"git-change-file",title:c.isDirectory?`${n(`status.${c.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${c.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{c.isDirectory||r(c.path,1)},children:[(0,ae.jsx)("span",{className:"gx-badge","data-status":c.status,children:et(c.status)}),(0,ae.jsxs)("span",{className:"gx-file-name",children:[Ge(c.path),c.origPath===void 0?null:(0,ae.jsx)("span",{className:"gx-file-orig",children:Ge(c.origPath)})]}),(0,ae.jsx)("span",{className:"gx-file-stats",children:(0,ae.jsx)(ga,{stat:t.get(c.path)})})]},c.path))]},s.dir))})]})}function ga({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,ae.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,ae.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}var U=require("react");function ya(e){return e==="delete-tag"||e==="rename-branch"||e==="delete-branch"}var ba=/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;function ot(e){return ba.test(e)}function Dr(e){let t=e.trim();return t===""?"nameRequired":t!==e||e==="HEAD"||e.startsWith("-")?"nameShape":e.startsWith("refs/")?"nameRefs":/\s/u.test(e)||e.includes("..")||e.includes("@{")?"nameShape":null}function Fr(e,t){return{kind:e,target:t,name:"",tagKind:"lightweight",message:"",phase:"editing",...e==="merge"?{noFastForward:!0}:{},...e==="reset"?{resetMode:"soft"}:{}}}function Wr(e,t,n){return{kind:e,target:n,ref:t,name:"",tagKind:"lightweight",message:"",phase:"editing"}}function Br(e,t){return e.phase==="submitting"?e:{...e,...t,issue:void 0,error:void 0,notice:void 0}}function xa(e,t,n,r){if(!ot(e.target.hash))return{ok:!1,issue:"hashIncomplete"};if(e.kind==="checkout")return{ok:!0,request:{sessionId:t,operation:"checkout",hash:e.target.hash}};if(e.kind==="merge"||e.kind==="rebase")return ka(e,t,n);if(e.kind==="cherry-pick")return Nr(e,"cherry-pick",t);if(e.kind==="revert")return Nr(e,"revert",t);if(e.kind==="reset")return va(e,t,n,r);if(ya(e.kind))return wa(e,t,n,r);let o=Dr(e.name);return o!==null?{ok:!1,issue:o}:e.kind==="add-tag"?e.tagKind==="annotated"&&e.message.trim()===""?{ok:!1,issue:"messageRequired"}:{ok:!0,request:{sessionId:t,operation:"add-tag",hash:e.target.hash,name:e.name,kind:e.tagKind,...e.tagKind==="annotated"?{message:e.message}:{}}}:{ok:!0,request:{sessionId:t,operation:"create-branch",hash:e.target.hash,name:e.name,checkout:e.checkout===!0}}}function va(e,t,n,r){let o=n!==void 0&&ot(n)?{expectedHead:n}:{},i=e.resetMode??"soft",s=sn(e,r);return s!==null?{ok:!1,issue:s}:i!=="hard"?{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,...o}}:{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,expectedBranch:r??"",...o}}}function sn(e,t){return e.kind!=="reset"||(e.resetMode??"soft")!=="hard"?null:t==null||t===""||e.name===""?"branchConfirm":e.name!==t?"branchMismatch":null}function wa(e,t,n,r){let o=e.ref;if(o===void 0)return{ok:!1,issue:"refMissing"};let i=cn(e,r);if(i!==null)return{ok:!1,issue:i};let s=n!==void 0&&ot(n)?{expectedHead:n}:{};if(e.kind==="delete-tag")return{ok:!0,request:{sessionId:t,operation:"delete-tag",hash:e.target.hash,name:o.name,...s}};if(e.kind==="delete-branch")return{ok:!0,request:{sessionId:t,operation:"delete-branch",hash:e.target.hash,name:o.name,...s}};let c=Dr(e.name);return c!==null?{ok:!1,issue:c}:{ok:!0,request:{sessionId:t,operation:"rename-branch",hash:e.target.hash,from:o.name,name:e.name,...s}}}function cn(e,t){if(e.kind!=="delete-branch")return null;let n=e.ref;return n===void 0?"refMissing":t==null||t===""?null:n.name===t?"branchCurrent":null}function ka(e,t,n){let r=n!==void 0&&ot(n)?{expectedHead:n}:{};return e.kind==="rebase"?{ok:!0,request:{sessionId:t,operation:"rebase",hash:e.target.hash,...r}}:{ok:!0,request:{sessionId:t,operation:"merge",hash:e.target.hash,noFastForward:e.noFastForward!==!1,...r}}}function Nr(e,t,n){let r=e.target.parents?.length??0;if(r<=1)return{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash}};let o=e.mainline;return o===void 0?{ok:!1,issue:"mainlineRequired"}:!Number.isInteger(o)||o<1||o>r?{ok:!1,issue:"mainlineRange"}:{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash,mainline:o}}}function Gr(e,t,n,r){if(e.phase!=="editing")return{state:e};let o=xa(e,t,n,r);return o.ok?{state:{...e,phase:"submitting",issue:void 0,error:void 0},request:o.request}:{state:{...e,issue:o.issue,error:void 0}}}function Ht(e,t){return{...e,phase:"editing",issue:void 0,error:t}}function Or(e,t){return{...e,phase:"editing",issue:void 0,error:void 0,notice:t}}function _r(e){if(!e.ok)return e.error.message===""?e.error.code:e.error.message}function zr(e){if(!e.ok||e.outcome!=="partial")return;let t=e.conflictedPaths.join(", ");return t!==""?t:e.message===void 0?"":e.message}var Se="uncommitted",Lt={copyHash:"commit.copy.hash",copySubject:"commit.copy.subject"},Re={checkout:"commit.action.checkout",addTag:"commit.action.addTag",createBranch:"commit.action.createBranch",cherryPick:"commit.action.cherryPick",revert:"commit.action.revert",merge:"commit.action.merge",rebase:"commit.action.rebase",reset:"commit.action.reset"},Te={checkoutTag:"ref.checkoutTag",deleteTag:"ref.deleteTag",copyTag:"ref.copyTag",checkoutBranch:"ref.checkoutBranch",renameBranch:"ref.renameBranch",deleteBranch:"ref.deleteBranch",copyBranch:"ref.copyBranch",copyRemote:"ref.copyRemote"};function ln(e){if(!(e===void 0||e.hash===Se))return e.parents!==void 0&&e.parents.length>1?{hash:e.hash,subject:e.subject,parents:e.parents}:{hash:e.hash,subject:e.subject}}function Kr(e,t,n={}){if(e===void 0)return[];let r=[{id:Lt.copyHash,label:t("commit.menu.copyHash"),group:"copy"},{id:Lt.copySubject,label:t("commit.menu.copySubject"),group:"copy"}];if(n.canRun!==!0)return r;let o=[],i=!ot(e.hash),s=i?t("commit.menu.disabled.hash"):void 0,c=(u,m,p="create")=>({id:u,label:m,group:p,...i?{disabled:!0,reason:s}:{}});return o.push(c(Re.addTag,t("commit.menu.addTag"))),o.push(c(Re.createBranch,t("commit.menu.createBranch"))),n.canCheckout===!0&&o.push(c(Re.checkout,t("commit.menu.checkout"),"checkout")),n.canReplay===!0&&(o.push(c(Re.cherryPick,t("commit.menu.cherryPick"),"replay")),o.push(c(Re.revert,t("commit.menu.revert"),"replay"))),n.canIntegrate===!0&&(o.push(c(Re.merge,t("commit.menu.merge"),"integrate")),o.push(c(Re.rebase,t("commit.menu.rebase"),"integrate"))),n.canReset===!0&&o.push(c(Re.reset,t("commit.menu.reset"),"reset")),o.push(...r),o}function $r(e){if(e===Re.checkout)return"checkout";if(e===Re.addTag)return"add-tag";if(e===Re.createBranch)return"create-branch";if(e===Re.cherryPick)return"cherry-pick";if(e===Re.revert)return"revert";if(e===Re.merge)return"merge";if(e===Re.rebase)return"rebase";if(e===Re.reset)return"reset"}function Vr(e,t){if(t===Lt.copyHash)return e.hash;if(t===Lt.copySubject)return e.subject}function qr(e){if(!(e===void 0||e.name===""))return{kind:e.kind,name:e.name,current:e.kind==="branch"&&e.head}}function jr(e,t,n={}){if(e===void 0)return[];let r=()=>({disabled:!0,reason:t("ref.menu.disabled.nextSlice")}),o=()=>n.canRun===!0?{}:{disabled:!0,reason:n.canRun===!1?t("ref.menu.disabled.noHost"):t("ref.menu.disabled.nextSlice")};switch(e.kind){case"tag":return[{id:Te.checkoutTag,label:t("ref.menu.checkoutTag"),group:"ref",...r()},{id:Te.deleteTag,label:t("ref.menu.deleteTag"),group:"ref",...o()},{id:Te.copyTag,label:t("ref.menu.copyTag"),group:"copy"}];case"branch":return[{id:Te.checkoutBranch,label:t("ref.menu.checkoutBranch"),group:"ref",...e.current===!0?{disabled:!0,reason:t("ref.menu.disabled.currentBranch")}:r()},{id:Te.renameBranch,label:t("ref.menu.renameBranch"),group:"ref",...o()},{id:Te.deleteBranch,label:t("ref.menu.deleteBranch"),group:"ref",...e.current===!0?{disabled:!0,reason:t("ref.menu.disabled.deleteCurrent")}:o()},{id:Te.copyBranch,label:t("ref.menu.copyBranch"),group:"copy"}];case"remote":return[{id:Te.copyRemote,label:t("ref.menu.copyRemote"),group:"copy"}]}}function Ca(e){if(e===Te.deleteTag)return"delete-tag";if(e===Te.renameBranch)return"rename-branch";if(e===Te.deleteBranch)return"delete-branch"}function Ur(e,t){let n=Ca(e);if(n!==void 0&&t.kind!=="remote"&&n==="delete-tag"==(t.kind==="tag"))return{kind:n,ref:{kind:t.kind,name:t.name}}}function Xr(e,t){switch(e.kind){case"tag":return t===Te.copyTag?e.name:void 0;case"branch":return t===Te.copyBranch?e.name:void 0;case"remote":return t===Te.copyRemote?e.name:void 0}}function Jr(e,t=40){if(e.length<=t)return e;let n=t-3,r=Math.ceil(n*.6),o=n-r;return`${e.slice(0,r)}...${e.slice(e.length-o)}`}var ct=require("react/jsx-runtime");function Yr(e){return`var(--gx-lane-${String(Math.abs(e)%8)})`}function Qr({row:e,laneCount:t,height:n}){let r=Math.min(116,Math.max(36,t*12)),o=r/Math.max(1,t),i=u=>u*o+o/2,s=n/2,c=e.segments.map((u,m)=>{let p=i(u.from),b=i(u.to),a=u.kind==="pass"?`M ${String(p)} 0 L ${String(b)} ${String(n)}`:u.kind==="into"?`M ${String(p)} 0 C ${String(p)} ${String(n*.55)}, ${String(b)} ${String(n*.45)}, ${String(b)} ${String(s)}`:`M ${String(p)} ${String(s)} C ${String(p)} ${String(n*.55)}, ${String(b)} ${String(n*.45)}, ${String(b)} ${String(n)}`;return(0,ct.jsx)("path",{d:a,fill:"none",stroke:Yr(u.color),strokeWidth:1.4,strokeLinecap:"round"},`${u.kind}-${String(u.from)}-${String(u.to)}-${String(m)}`)});return(0,ct.jsxs)("svg",{className:"gx-graph",width:r,height:n,viewBox:`0 0 ${String(r)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:[c,(0,ct.jsx)("circle",{cx:i(e.lane),cy:s,r:e.merge?4:3.2,fill:Yr(e.color),stroke:"var(--gx-panel)",strokeWidth:1})]})}var dn="git-explorer.leftColumnWidth";function un(e){return Math.min(560,Math.max(240,e))}function eo(e){if(e==null)return null;let t;try{t=e.getItem(dn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<240||n>560?null:n}function It(e,t){let n=Math.round(un(t));if(e!=null)try{e.setItem(dn,String(n))}catch{}return n}function to(e){if(e!=null)try{e.removeItem(dn)}catch{}}function lt(e,t){return Math.round(e)===Math.round(t)}var Zr=16;function no(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-Zr};case"ArrowRight":return{kind:"nudge",delta:Zr};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var dt=[{id:"time",min:56,max:160,fallback:84},{id:"author",min:56,max:200,fallback:96},{id:"hash",min:48,max:120,fallback:68}],fn="git-explorer.historyColumns",ro=16,Oe={time:84,author:96,hash:68};function oo(e){return dt.find(n=>n.id===e)??{id:e,min:48,max:400,fallback:96}}function pn(e,t){let n=oo(e);return Math.min(n.max,Math.max(n.min,t))}function mn(e,t){let n=e[t];if(typeof n!="number"||!Number.isFinite(n))return null;let r=oo(t);return n<r.min||n>r.max?null:n}function Ra(e){let t;try{t=JSON.parse(e)}catch{return null}return typeof t!="object"||t===null||Array.isArray(t)?null:t}function hn(e){if(e==null)return Oe;let t;try{t=e.getItem(fn)}catch{return Oe}if(t===null)return Oe;let n=Ra(t);return n===null?Oe:{time:mn(n,"time")??Oe.time,author:mn(n,"author")??Oe.author,hash:mn(n,"hash")??Oe.hash}}function Sa(e,t){if(e==null)return;let n={};for(let r of dt){let o=t[r.id];o!==Oe[r.id]&&(n[r.id]=o)}try{Object.keys(n).length===0?e.removeItem(fn):e.setItem(fn,JSON.stringify(n))}catch{}}function Nt(e,t,n){let r=Math.round(pn(t,n)),o={...hn(e),[t]:r};return Sa(e,o),o}function io(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-ro};case"ArrowRight":return{kind:"nudge",delta:ro};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}function ao(e,t){return lt(e,t)}var A=require("react/jsx-runtime");var Ta=12;function Ma(e,t,n,r){if(e===void 0)return;if(e===Se)return n?0:void 0;let o=t.findIndex(i=>i.hash===e);return o<0?void 0:o+r}function gn(e){return Math.min(116,Math.max(36,e*12))}function Ea(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function so(e){return e.nativeEvent.isComposing?!1:e.key==="ContextMenu"?!e.altKey&&!e.ctrlKey&&!e.metaKey:e.key==="F10"&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey}function Pa(e,t){if(!(e.target instanceof Element))return;let n=e.target.closest("[data-ref-kind]");if(n===null)return;let r=n.dataset.refKind,o=n.dataset.refName;return t.find(i=>i.kind===r&&i.name===o)}function Aa({commit:e,rowIndex:t,row:n,laneCount:r,rowHeight:o,top:i,selected:s,head:c,cursor:u,onSelect:m,onOpenMenu:p,onOpenRefMenu:b}){return(0,A.jsxs)("button",{type:"button",className:"gx-row",style:{top:i},"data-selected":s?"true":"false","data-head":c?"true":"false","data-cursor":u?"true":"false","data-row-index":String(t),"data-testid":"git-history-row",title:`${e.hash.slice(0,7)} ${e.subject}`,onClick:()=>m(e.hash),onContextMenu:a=>{let g=Pa(a,e.refs),v=g===void 0?void 0:qr(g);if(v!==void 0&&b!==void 0){a.preventDefault(),a.stopPropagation(),b(v,a.clientX,a.clientY,a.currentTarget);return}p!==void 0&&(a.preventDefault(),a.stopPropagation(),p(a.clientX,a.clientY,a.currentTarget))},onKeyDown:a=>{if(p===void 0||!so(a))return;a.preventDefault(),a.stopPropagation();let g=a.currentTarget.getBoundingClientRect();p(g.left,g.bottom,a.currentTarget)},children:[n===void 0?(0,A.jsx)("span",{className:"gx-graph",style:{width:gn(r)}}):(0,A.jsx)(Qr,{row:n,laneCount:r,height:o}),(0,A.jsxs)("span",{className:"gx-subject",children:[(0,A.jsx)("span",{className:"gx-refs","data-testid":"git-history-refs",children:e.refs.map(a=>(0,A.jsxs)("span",{className:"gx-ref","data-kind":a.kind,"data-ref-kind":a.kind,"data-ref-name":a.name,children:[(0,A.jsx)("span",{className:"gx-ref-name",children:Jr(a.name)}),(0,A.jsx)("span",{className:"gx-ref-tip",role:"tooltip",children:a.name})]},`${a.kind}:${a.name}`))}),(0,A.jsx)("span",{className:"gx-subject-text",children:e.subject})]}),(0,A.jsx)("span",{className:"gx-time",title:new Date(e.time*1e3).toLocaleString(),children:on(e.time)}),(0,A.jsx)("span",{className:"gx-author",children:e.author}),(0,A.jsx)("span",{className:"gx-hash",children:e.hash.slice(0,7)})]})}function Ha({summary:e,laneCount:t,rowHeight:n,top:r,selected:o,cursor:i,t:s,onSelect:c}){let u=gn(t),p=u/Math.max(1,t)/2,b=0,a=0,g=0;for(let v of e.groups)for(let F of v.files){let I=e.stats.get(F.path);I!==void 0&&(b+=I.additions??0,a+=I.deletions??0,g+=1)}return(0,A.jsxs)("button",{type:"button",className:"gx-row gx-uncommitted",style:{top:r},"data-selected":o?"true":"false","data-cursor":i?"true":"false","data-testid":"git-uncommitted-row",title:s("uncommitted.hint"),onClick:c,children:[(0,A.jsx)("svg",{className:"gx-graph",width:u,height:n,viewBox:`0 0 ${String(u)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:(0,A.jsx)("circle",{"data-testid":"git-uncommitted-node",cx:p,cy:n/2,r:3.6,fill:"none",stroke:"var(--gx-accent)",strokeWidth:1.6,"aria-hidden":"true"})}),(0,A.jsx)("span",{className:"gx-subject gx-uncommitted-label",children:(0,A.jsx)("span",{className:"gx-subject-text",children:`${s("uncommitted.label")} (${String(e.fileCount)})`})}),(0,A.jsx)("span",{className:"gx-time",children:g===0?null:(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("span",{className:"gx-add",children:`+${String(b)}`})," ",(0,A.jsx)("span",{className:"gx-del",children:`-${String(a)}`})]})}),(0,A.jsx)("span",{className:"gx-author"}),(0,A.jsx)("span",{className:"gx-hash"})]})}var La=[{id:"graph",key:"history.col.graph"},{id:"subject",key:"history.col.subject"},{id:"time",key:"history.col.time"},{id:"author",key:"history.col.author"},{id:"hash",key:"history.col.hash"}];function Ia({widths:e,gutter:t,t:n,onPointerDown:r,onPointerMove:o,onPointerEnd:i,onKeyDown:s,onReset:c}){let u=m=>dt.find(p=>p.id===m);return(0,A.jsx)("div",{className:"gx-colhead","data-testid":"git-history-colhead",style:{paddingRight:t===0?void 0:t},children:La.map(m=>{let p=m.id==="graph"||m.id==="subject"?void 0:u(m.id);return(0,A.jsxs)("span",{className:`gx-colhead-cell gx-colhead-${m.id}`,children:[(0,A.jsx)("span",{className:"gx-colhead-label",children:n(m.key)}),p===void 0?null:(0,A.jsx)("span",{className:"gx-col-handle",role:"separator","aria-orientation":"vertical","aria-label":`${n("history.col.resize")}: ${n(m.key)}`,"aria-valuemin":p.min,"aria-valuemax":p.max,"aria-valuenow":e[p.id],title:n("history.col.resizeHint"),tabIndex:0,"data-testid":`gx-col-handle-${p.id}`,onPointerDown:b=>r(p.id,b),onPointerMove:o,onPointerUp:i,onPointerCancel:i,onLostPointerCapture:i,onKeyDown:b=>s(p.id,b),onDoubleClick:()=>c(p.id)})]},m.id)})})}function co(e){let{commits:t,graph:n,selectedHash:r,headHash:o,total:i,hasMore:s,loadingMore:c,loadError:u,searching:m,search:p,t:b,onSelect:a,onLoadMore:g,onSearch:v,onSelectUncommitted:F,onCommitMenu:I,onRefMenu:P,memory:T}=e,R=(0,U.useRef)(null),[N,de]=(0,U.useState)(0),[Q,_]=(0,U.useState)(0),ee=(0,U.useRef)(!1),[se]=(0,U.useState)(()=>e.columnStorage===void 0?Ea():e.columnStorage),[z,w]=(0,U.useState)(()=>hn(se)),[f,X]=(0,U.useState)(0),H=_n(fr),K=(0,U.useRef)(null),[W,E]=(0,U.useState)(void 0),$=e.workingTree,B=$!==void 0&&$.fileCount>0,O=B?1:0,q=t.length+O,te=r===void 0?-1:r===Se?B?0:-1:t.findIndex(y=>y.hash===r)+(B?1:0),M=W===void 0?void 0:W<O?Se:t[W-O]?.hash,me=(0,U.useRef)(void 0),ce=(0,U.useCallback)(y=>{if(T!==void 0){let k=y===void 0?void 0:y<O?Se:t[y-O]?.hash;k===void 0?delete T.cursor:T.cursor=k}E(y)},[T,t,O]),be=(0,U.useRef)(T?.cursor),Fe=(0,U.useRef)(T?.scrollTop);(0,U.useEffect)(()=>{if(be.current===void 0)return;if(W!==void 0){be.current=void 0;return}let y=Ma(be.current,t,B,O);y!==void 0&&(be.current=void 0,ce(y))},[t,W,B,O]),(0,U.useEffect)(()=>{let y=R.current,k=Fe.current;y===null||k===void 0||(Fe.current=void 0,y.scrollTop=k,de(y.scrollTop))},[]),(0,U.useEffect)(()=>{let y=R.current;if(y===null)return;let k=()=>{_(y.clientHeight),X(Math.max(0,y.offsetWidth-y.clientWidth))};if(k(),typeof ResizeObserver>"u")return;let oe=new ResizeObserver(k);return oe.observe(y),()=>oe.disconnect()},[t.length]),(0,U.useEffect)(()=>{c||(ee.current=!1)},[c]);let He=(0,U.useCallback)(()=>{!s||c||ee.current||(ee.current=!0,g())},[s,c,g]),ve=y=>{let k=y.currentTarget;de(k.scrollTop),T!==void 0&&(T.scrollTop=k.scrollTop),k.scrollTop+k.clientHeight>=k.scrollHeight-160&&He()};(0,U.useEffect)(()=>{let y=M;if(y===void 0)return;let k=y===Se?B?0:-1:t.findIndex(oe=>oe.hash===y)+O;k!==W&&k>=0?ce(k):k<0&&ce(void 0)},[t,W,M,B,O]),(0,U.useEffect)(()=>{let y=me.current!==r;me.current=r,!(!y||W===void 0||r===void 0)&&te>=0&&te!==W&&ce(te)},[r,t,W,te]),(0,U.useEffect)(()=>{if(W===void 0)return;let y=R.current;if(y===null)return;let k=pr({scrollTop:y.scrollTop,viewport:y.clientHeight===0?480:y.clientHeight,rowHeight:H,index:W,rowCount:q});k!==y.scrollTop&&(y.scrollTop=k,de(k),T!==void 0&&(T.scrollTop=k))},[W,q,H,T]),(0,U.useEffect)(()=>{if(W===void 0)return;let y=W-O;y<0||!ar(y,t.length,Ta)||He()},[W,t.length,He,O]);let ze=(0,U.useCallback)(y=>{if(I!==void 0&&so(y)){let he=W??(te>=0?te:void 0);if(he===void 0||he<O)return;let Ie=t[he-O];if(Ie===void 0)return;let Ke=ln(Ie);if(Ke===void 0)return;y.preventDefault(),ce(he);let ht=R.current?.querySelector(`[data-testid="git-history-row"][data-row-index="${String(he)}"]`),gt=ht?.getBoundingClientRect();I(Ke,{x:gt?.left??0,y:gt?.bottom??0},ht??y.currentTarget);return}let k=Tt({key:y.key,composing:y.nativeEvent.isComposing,alt:y.altKey,ctrl:y.ctrlKey,meta:y.metaKey,shift:y.shiftKey});if(k===null)return;y.preventDefault();let oe=W??(te>=0?te:void 0),ue=Mt(oe,k,q,St(Q===0?480:Q,H));if(ue===void 0)return;if(ce(ue),ue===0&&B){F?.();return}let ke=t[ue-O];ke!==void 0&&a(ke.hash)},[t,W,B,Q,I,a,F,q,H,O,te]),Pe=At(Array.from({length:q},(y,k)=>k),{scrollTop:N,height:Q===0?480:Q,rowHeight:H}),We=Math.max(1,gr(n)),Qe=(0,U.useCallback)((y,k)=>{if(!(k.button!==0||K.current!==null)){k.preventDefault(),k.stopPropagation();try{k.currentTarget.setPointerCapture(k.pointerId)}catch{return}K.current={pointerId:k.pointerId,startX:k.clientX,baseWidth:z[y],restWidth:z[y],id:y},document.body.classList.add("gx-col-resizing")}},[z]),Ze=(0,U.useCallback)(y=>{let k=K.current;if(k===null||k.pointerId!==y.pointerId)return;let oe=pn(k.id,k.baseWidth+y.clientX-k.startX);w(ue=>({...ue,[k.id]:oe}))},[]),G=(0,U.useCallback)(y=>{let k=K.current;if(k===null||k.pointerId!==y.pointerId)return;K.current=null,document.body.classList.remove("gx-col-resizing");try{y.currentTarget.releasePointerCapture(y.pointerId)}catch{}let oe=k.baseWidth+y.clientX-k.startX;if(ao(oe,k.baseWidth)){w(ue=>({...ue,[k.id]:k.restWidth}));return}w(Nt(se,k.id,oe))},[se]),we=(0,U.useCallback)(y=>{w(Nt(se,y,Oe[y]))},[se]),ge=(0,U.useCallback)((y,k)=>{if(k.nativeEvent.isComposing)return;let oe=io(k.key,k.altKey||k.ctrlKey||k.metaKey||k.shiftKey);if(oe===null)return;if(k.preventDefault(),k.stopPropagation(),oe.kind==="reset"){we(y);return}let ue=dt.find(he=>he.id===y);if(ue===void 0)return;let ke=oe.kind==="nudge"?z[y]+oe.delta:oe.kind==="min"?ue.min:ue.max;w(Nt(se,y,ke))},[we,se,z]),fe=(0,U.useMemo)(()=>({"--gx-col-graph":`${String(gn(We))}px`,"--gx-col-time":`${String(z.time)}px`,"--gx-col-author":`${String(z.author)}px`,"--gx-col-hash":`${String(z.hash)}px`,"--gx-row-h":`${String(H)}px`}),[We,H,z]),Le=p.trim()!=="",Ue=Le?b("history.noMatch"):e.emptyTitle??b("history.empty"),rt=Le?void 0:e.emptyDescription;return(0,A.jsxs)("section",{className:"gx-pane","data-testid":"git-history",style:fe,children:[(0,A.jsxs)("header",{className:"gx-pane-head",children:[(0,A.jsx)("span",{children:b("history.title")}),(0,A.jsx)("span",{className:"gx-count",children:`${String(t.length)} / ${String(i)}`}),(0,A.jsx)("span",{className:"gx-spacer"}),(0,A.jsx)("input",{className:"gx-filter",type:"search",value:p,spellCheck:!1,placeholder:b("history.search"),"aria-label":b("history.search"),"data-testid":"gx-history-search",onChange:y=>v(y.currentTarget.value)})]}),t.length===0&&!(B&&!Le)?(0,A.jsxs)("div",{className:"gx-empty",children:[(0,A.jsx)("strong",{children:Ue}),rt===void 0?null:(0,A.jsx)("span",{children:rt}),e.onRetry===void 0?null:(0,A.jsx)("button",{type:"button",className:"gx-btn",onClick:e.onRetry,children:e.retryLabel??b("action.retry")})]}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(Ia,{widths:z,gutter:f,t:b,onPointerDown:Qe,onPointerMove:Ze,onPointerEnd:G,onKeyDown:ge,onReset:we}),(0,A.jsx)("div",{className:"gx-scroll",ref:R,tabIndex:0,"data-testid":"git-history-scroll","data-page-keys":"own",onScroll:ve,onKeyDown:ze,children:(0,A.jsx)("div",{className:"gx-vlist",style:{height:q*H},children:Pe.rows.map(y=>{let k=y*H;if(y===0&&B&&$!==void 0)return(0,A.jsx)(Ha,{summary:$,laneCount:We,rowHeight:H,top:k,selected:r===Se,cursor:W===0,t:b,onSelect:()=>{ce(0),F?.()}},"uncommitted");let oe=y-O,ue=t[oe];return ue===void 0?null:(0,A.jsx)(Aa,{commit:ue,rowIndex:y,row:n[oe],laneCount:We,rowHeight:H,top:k,selected:ue.hash===r,head:ue.hash===o,cursor:y===W,onSelect:ke=>{ce(y),a(ke)},onOpenMenu:I===void 0?void 0:(ke,he,Ie)=>{let Ke=ln(ue);Ke!==void 0&&(ce(y),I(Ke,{x:ke,y:he},Ie))},onOpenRefMenu:P===void 0?void 0:(ke,he,Ie,Ke)=>P(ke,{x:he,y:Ie},Ke)},ue.hash)})})})]}),(0,A.jsxs)("footer",{className:"gx-loadbar",children:[(0,A.jsx)("span",{children:`${b("history.loaded")} ${String(t.length)}`}),u===void 0?null:(0,A.jsx)("span",{className:"gx-del",children:u}),m?(0,A.jsx)("span",{className:"gx-search-status",children:b("history.searching")}):null,(0,A.jsx)("span",{className:"gx-spacer"}),s?(0,A.jsx)("button",{type:"button",className:"gx-linkbtn",disabled:c,onClick:He,children:b(c?"history.loading":"history.loadMore")}):(0,A.jsx)("span",{children:t.length===0?"":b("history.noMore")})]})]})}var _e=require("react");var x=require("react/jsx-runtime"),Na={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},Da={position:"fixed",zIndex:61,width:"min(320px, calc(100vw - 16px))",padding:12,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 12px 32px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},je={display:"flex",flexDirection:"column",gap:4,marginTop:10},ut={width:"100%",boxSizing:"border-box",padding:"5px 8px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit"},mt="var(--dsw-alias-label-error, crimson)",Fa={display:"flex",gap:8,marginTop:12,justifyContent:"flex-end"},yn={padding:"4px 12px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit",cursor:"pointer"};function lo(e){return e.slice(0,7)}function Dt(e,t){return t(`commit.action.error.${e}`)}function Wa(e,t){return t(e==="add-tag"?"commit.action.addTag.title":e==="create-branch"?"commit.action.createBranch.title":e==="cherry-pick"?"commit.action.cherryPick.title":e==="revert"?"commit.action.revert.title":e==="merge"?"commit.action.merge.title":e==="rebase"?"commit.action.rebase.title":e==="reset"?"commit.action.reset.title":e==="delete-tag"?"ref.action.deleteTag.title":e==="rename-branch"?"ref.action.renameBranch.title":e==="delete-branch"?"ref.action.deleteBranch.title":"commit.action.checkout.title")}function Ba(e,t,n){return e.kind==="checkout"?n(t?"commit.action.checkout.submitting":"commit.action.checkout.submit"):e.kind==="cherry-pick"?n(t?"commit.action.cherryPick.submitting":"commit.action.cherryPick.submit"):e.kind==="revert"?n(t?"commit.action.revert.submitting":"commit.action.revert.submit"):e.kind==="merge"?n(t?"commit.action.merge.submitting":"commit.action.merge.submit"):e.kind==="rebase"?n(t?"commit.action.rebase.submitting":"commit.action.rebase.submit"):e.kind==="reset"?n(t?"commit.action.reset.submitting":"commit.action.reset.submit"):e.kind==="delete-tag"?n(t?"ref.action.deleteTag.submitting":"ref.action.deleteTag.submit"):e.kind==="rename-branch"?n(t?"ref.action.renameBranch.submitting":"ref.action.renameBranch.submit"):e.kind==="delete-branch"?n(t?"ref.action.deleteBranch.submitting":"ref.action.deleteBranch.submit"):e.kind==="create-branch"&&e.checkout===!0?n("commit.action.createBranch.submitCheckedOut"):n(t?"commit.action.submitting":"commit.action.submit")}function bn({value:e,checked:t,label:n,hint:r,disabled:o,onPick:i}){return(0,x.jsxs)("label",{style:{display:"flex",alignItems:"flex-start",gap:6,marginTop:6},children:[(0,x.jsx)("input",{type:"radio",name:"gx-commit-action-reset-mode",value:e,checked:t,disabled:o,onChange:()=>i(e),autoFocus:e==="soft","data-testid":`gx-commit-action-reset-${e}`}),(0,x.jsxs)("span",{children:[(0,x.jsx)("span",{style:{display:"block"},children:n}),(0,x.jsx)("span",{style:{display:"block",opacity:.7},children:r})]})]})}function uo({value:e,checked:t,label:n,onPick:r}){return(0,x.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[(0,x.jsx)("input",{type:"radio",name:"gx-commit-action-tag-kind",value:e,checked:t,onChange:()=>r(e),"data-testid":`gx-commit-action-tag-kind-${e}`}),n]})}function mo({state:e,anchor:t,t:n,onEdit:r,onSubmit:o,onClose:i,returnFocus:s,branch:c}){let u=(0,_e.useRef)(null),m=(0,_e.useRef)(s);m.current=s;let[p,b]=(0,_e.useState)({left:t.x,top:t.y}),a=e.phase==="submitting",g=(0,_e.useRef)(i);g.current=i,(0,_e.useEffect)(()=>{let f=u.current;if(f===null)return;let X=8,H=Math.min(Math.max(t.x,X),Math.max(X,window.innerWidth-f.offsetWidth-X)),K=Math.min(Math.max(t.y,X),Math.max(X,window.innerHeight-f.offsetHeight-X));b({left:H,top:K})},[t.x,t.y]),(0,_e.useEffect)(()=>{let f=H=>{a||H.target instanceof Node&&u.current?.contains(H.target)!==!0&&g.current()},X=H=>{H.key!=="Escape"||H.isComposing||a||(H.preventDefault(),H.stopPropagation(),g.current())};return document.addEventListener("pointerdown",f),document.addEventListener("keydown",X,!0),()=>{document.removeEventListener("pointerdown",f),document.removeEventListener("keydown",X,!0)}},[a]),(0,_e.useEffect)(()=>()=>{m.current()?.focus({preventScroll:!0})},[]);let v=Wa(e.kind,n),F=e.error??(e.issue===void 0?void 0:Dt(e.issue,n)),I=e.kind==="create-branch"&&e.checkout===!0,P=e.kind==="cherry-pick"||e.kind==="revert"?e.target.parents?.length??0:0,T=P>1&&e.mainline===void 0,R=e.resetMode??"soft",N=sn(e,c),de=e.kind==="reset"&&c==null,Q=cn(e,c),_=e.ref,ee=e.kind==="delete-tag"||e.kind==="delete-branch",se=f=>{f.preventDefault(),a||o()},z=(0,x.jsx)("div",{ref:u,className:"gx-commit-action",role:"dialog","aria-label":v,"data-testid":"gx-commit-action",style:{...Na,...Da,...p},children:(0,x.jsxs)("form",{onSubmit:se,noValidate:!0,children:[(0,x.jsx)("strong",{style:{display:"block"},children:v}),(0,x.jsx)("span",{style:{display:"block",marginTop:2,opacity:.7,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},title:`${_===void 0?"":`${_.name} @ `}${e.target.hash} ${e.target.subject}`,children:_===void 0?`${lo(e.target.hash)} ${e.target.subject}`:`${_.name} @ ${lo(e.target.hash)}`}),e.kind==="checkout"?(0,x.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.checkout.hint")}):e.kind==="cherry-pick"||e.kind==="revert"?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:e.kind==="cherry-pick"?n("commit.action.cherryPick.hint"):n("commit.action.revert.hint")}),P>1?(0,x.jsxs)("label",{style:je,children:[(0,x.jsx)("span",{children:n("commit.action.mainline")}),(0,x.jsxs)("select",{"data-testid":"gx-commit-action-mainline",style:ut,value:e.mainline===void 0?"":String(e.mainline),disabled:a,autoFocus:!0,onChange:f=>{let X=f.currentTarget.value;X!==""&&r({mainline:Number(X)})},children:[(0,x.jsx)("option",{value:"",disabled:!0,children:n("commit.action.mainlinePlaceholder")}),Array.from({length:P},(f,X)=>X+1).map(f=>(0,x.jsx)("option",{value:f,children:f},f))]}),T?(0,x.jsx)("span",{"data-testid":"gx-commit-action-mainline-hint",style:{opacity:.7},children:Dt("mainlineRequired",n)}):null]}):null]}):e.kind==="merge"?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.merge.hint")}),(0,x.jsxs)("label",{style:{...je,flexDirection:"row",alignItems:"center",gap:6},children:[(0,x.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-no-ff",checked:e.noFastForward!==!1,disabled:a,onChange:f=>r({noFastForward:f.currentTarget.checked}),autoFocus:!0}),(0,x.jsx)("span",{children:n("commit.action.merge.noFastForward")})]})]}):e.kind==="rebase"?(0,x.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.rebase.hint")}):e.kind==="reset"?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.hint")}),de?(0,x.jsx)("p",{"data-testid":"gx-commit-action-reset-detached",style:{margin:"6px 0 0",opacity:.85},children:n("commit.action.reset.detached")}):null,(0,x.jsxs)("fieldset",{style:{...je,border:0,padding:0},children:[(0,x.jsx)("legend",{style:{padding:0},children:n("commit.action.reset.mode")}),(0,x.jsx)(bn,{value:"soft",checked:R==="soft",label:n("commit.action.reset.soft"),hint:n("commit.action.reset.softHint"),disabled:a,onPick:f=>r({resetMode:f})}),(0,x.jsx)(bn,{value:"mixed",checked:R==="mixed",label:n("commit.action.reset.mixed"),hint:n("commit.action.reset.mixedHint"),disabled:a,onPick:f=>r({resetMode:f})}),(0,x.jsx)(bn,{value:"hard",checked:R==="hard",label:n("commit.action.reset.hard"),hint:n("commit.action.reset.hardHint"),disabled:a,onPick:f=>r({resetMode:f})})]}),R==="hard"?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.branchHint")}),(0,x.jsxs)("label",{style:je,children:[(0,x.jsx)("span",{children:n("commit.action.reset.branchLabel")}),(0,x.jsx)("input",{"data-testid":"gx-commit-action-name",style:ut,value:e.name,placeholder:c??"",spellCheck:!1,autoComplete:"off",disabled:a,onChange:f=>r({name:f.currentTarget.value}),autoFocus:!0})]})]}):null,N===null||e.name===""?null:(0,x.jsx)("div",{"data-testid":"gx-commit-action-reset-warning",style:{marginTop:8,color:"var(--dsw-alias-label-warning, #a15c00)"},children:Dt(N,n)})]}):e.kind==="rename-branch"?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("ref.action.renameBranch.hint")}),(0,x.jsxs)("label",{style:je,children:[(0,x.jsx)("span",{children:n("ref.action.renameBranch.label")}),(0,x.jsx)("input",{"data-testid":"gx-commit-action-name",style:ut,value:e.name,placeholder:n("ref.action.renameBranch.placeholder"),spellCheck:!1,autoComplete:"off",disabled:a,onChange:f=>r({name:f.currentTarget.value}),onFocus:f=>f.currentTarget.select(),autoFocus:!0})]})]}):e.kind==="delete-tag"?(0,x.jsx)("p",{"data-testid":"gx-commit-action-danger",style:{margin:"8px 0 0",color:mt},children:n("ref.action.deleteTag.hint")}):e.kind==="delete-branch"?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("p",{"data-testid":"gx-commit-action-danger",style:{margin:"8px 0 0",color:mt},children:n("ref.action.deleteBranch.hint")}),Q===null?null:(0,x.jsx)("div",{"data-testid":"gx-commit-action-ref-warning",style:{marginTop:8,color:mt},children:Dt(Q,n)})]}):(0,x.jsxs)("label",{style:je,children:[(0,x.jsx)("span",{children:n("commit.action.name")}),(0,x.jsx)("input",{"data-testid":"gx-commit-action-name",style:ut,value:e.name,placeholder:e.kind==="add-tag"?n("commit.action.namePlaceholder.tag"):n("commit.action.namePlaceholder.branch"),spellCheck:!1,autoComplete:"off",disabled:a,onChange:f=>r({name:f.currentTarget.value}),onFocus:f=>f.currentTarget.select(),autoFocus:!0})]}),e.kind==="create-branch"?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)("label",{style:{...je,flexDirection:"row",alignItems:"center",gap:6},children:[(0,x.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-checkout",checked:e.checkout===!0,disabled:a,onChange:f=>r({checkout:f.currentTarget.checked})}),(0,x.jsx)("span",{children:n("commit.action.createBranch.checkout")})]}),(0,x.jsx)("p",{style:{margin:"6px 0 0",opacity:.7},children:n(I?"commit.action.createBranch.checkoutHint":"commit.action.createBranch.hint")})]}):null,e.kind==="add-tag"?(0,x.jsxs)("fieldset",{style:{...je,border:0,padding:0},children:[(0,x.jsx)("legend",{style:{padding:0},children:n("commit.action.tagKind")}),(0,x.jsxs)("div",{style:{display:"flex",gap:16},children:[(0,x.jsx)(uo,{value:"lightweight",checked:e.tagKind==="lightweight",label:n("commit.action.lightweight"),onPick:f=>r({tagKind:f})}),(0,x.jsx)(uo,{value:"annotated",checked:e.tagKind==="annotated",label:n("commit.action.annotated"),onPick:f=>r({tagKind:f})})]})]}):null,e.kind==="add-tag"&&e.tagKind==="annotated"?(0,x.jsxs)("label",{style:je,children:[(0,x.jsx)("span",{children:n("commit.action.message")}),(0,x.jsx)("textarea",{"data-testid":"gx-commit-action-message",style:{...ut,minHeight:56,resize:"vertical"},value:e.message,disabled:a,onChange:f=>r({message:f.currentTarget.value})})]}):null,F===void 0?null:(0,x.jsx)("div",{role:"alert","data-testid":"gx-commit-action-error",style:{marginTop:10,color:"var(--dsw-alias-label-error, crimson)"},children:F}),e.notice===void 0?null:(0,x.jsx)("div",{role:"status","data-testid":"gx-commit-action-notice",style:{marginTop:10,opacity:.85},children:e.notice}),(0,x.jsxs)("div",{style:Fa,children:[(0,x.jsx)("button",{type:"button",style:yn,"data-testid":"gx-commit-action-cancel",disabled:a,onClick:i,children:n("commit.action.cancel")}),(0,x.jsx)("button",{type:"submit",style:ee?{...yn,borderColor:mt,color:mt}:yn,"data-testid":"gx-commit-action-submit",disabled:a||N!==null||de||T||Q!==null,autoFocus:e.kind==="checkout"||e.kind==="rebase",children:Ba(e,a,n)})]})]})}),w=qe().createPortal;return w===void 0||typeof document>"u"?z:w(z,document.body)}var Me=require("react");var tt=require("react/jsx-runtime");function Ga(e){return{id:e.id,label:e.label,...e.disabled===!0?{disabled:!0}:{}}}function vn({entries:e,anchor:t,onSelect:n,onClose:r,returnFocus:o}){let i=qe(),s=(0,Me.useRef)(o);s.current=o,(0,Me.useEffect)(()=>()=>{s.current()?.focus({preventScroll:!0})},[]);let c=(0,Me.useCallback)(u=>{n(u),r()},[n,r]);if(i.Menu!==void 0){let u=i.Menu;return(0,tt.jsx)(u,{open:!0,contextual:!0,portal:!0,autoFocus:!0,anchor:null,items:e.map(Ga),onSelect:c,onClose:r,anchorPoint:{x:t.x,y:t.y},getAnchorRect:()=>new DOMRect(t.x,t.y,0,0),returnFocus:()=>s.current(),listClassName:"gx-commit-menu-list"})}return(0,tt.jsx)($a,{entries:e,anchor:t,onSelect:c,onClose:r})}var Oa={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},_a={position:"fixed",zIndex:60,minWidth:208,maxWidth:"min(320px, calc(100vw - 16px))",padding:4,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},xn={display:"flex",alignItems:"center",width:"100%",minHeight:26,padding:"0 10px",border:0,borderRadius:5,background:"transparent",color:"inherit",font:"inherit",textAlign:"left",cursor:"pointer"},za={...xn,opacity:.45,cursor:"default"},Ka={marginLeft:"auto",paddingLeft:12,color:"inherit",opacity:.9,fontSize:"0.92em",whiteSpace:"nowrap"};function $a({entries:e,anchor:t,onSelect:n,onClose:r}){let o=(0,Me.useRef)(null),[i,s]=(0,Me.useState)(null),[c,u]=(0,Me.useState)({left:t.x,top:t.y});(0,Me.useEffect)(()=>{let a=o.current;if(a===null)return;let g=8,v=a.offsetWidth,F=a.offsetHeight,I=Math.min(Math.max(t.x,g),Math.max(g,window.innerWidth-v-g)),P=Math.min(Math.max(t.y,g),Math.max(g,window.innerHeight-F-g));u({left:I,top:P})},[t.x,t.y]),(0,Me.useEffect)(()=>{let a=v=>{v.target instanceof Node&&o.current?.contains(v.target)!==!0&&r()},g=v=>{v.key!=="Escape"||v.isComposing||(v.preventDefault(),v.stopPropagation(),r())};return document.addEventListener("pointerdown",a),document.addEventListener("keydown",g,!0),()=>{document.removeEventListener("pointerdown",a),document.removeEventListener("keydown",g,!0)}},[r]),(0,Me.useEffect)(()=>{o.current?.querySelector('[role="menuitem"]:not([disabled])')?.focus({preventScroll:!0})},[]);let m=a=>{let g=Array.from(o.current?.querySelectorAll('[role="menuitem"]:not([disabled])')??[]);if(g.length===0)return;let v=g.findIndex(I=>I===document.activeElement),F;a.key==="ArrowDown"?F=v<0?0:(v+1)%g.length:a.key==="ArrowUp"?F=v<0?g.length-1:(v-1+g.length)%g.length:a.key==="Home"?F=0:a.key==="End"&&(F=g.length-1),F!==void 0&&(a.preventDefault(),a.stopPropagation(),g[F]?.focus({preventScroll:!0}))},p=(0,tt.jsx)("div",{ref:o,className:"gx-commit-menu",role:"menu","data-testid":"gx-commit-menu",style:{...Oa,..._a,...c},onKeyDown:m,onContextMenu:a=>a.preventDefault(),children:e.map(a=>(0,tt.jsxs)("button",{type:"button",role:"menuitem",className:"gx-commit-menu-item","data-testid":"gx-commit-menu-item","data-action":a.id,disabled:a.disabled===!0,title:a.reason,"aria-description":a.reason,style:a.disabled===!0?za:i===a.id?{...xn,background:"var(--gx-hover)"}:xn,onMouseEnter:()=>s(a.id),onMouseLeave:()=>s(g=>g===a.id?null:g),onClick:()=>n(a.id),children:[a.label,a.disabled===!0&&a.reason!==void 0?(0,tt.jsx)("span",{style:Ka,children:a.reason}):null]},a.id))}),b=qe().createPortal;return b===void 0||typeof document>"u"?p:b(p,document.body)}function wn(e,t,n){let r=t.trim();return{sessionId:e,skip:Math.max(0,Math.trunc(n)),limit:100,...r===""?{}:{search:r}}}function fo(){let e=new Map;return{forSession(t){let n=t??"",r=e.get(n);if(r!==void 0)return r;let o={history:{},changes:{}};return e.set(n,o),o}}}var kn="git-explorer.detailHeight";function po(e){return Math.min(88,Math.max(6,e))}function nt(e,t){let n=Math.max(180,t-120);return Math.min(n,Math.max(180,e))}function ft(e,t){let n=t>0?t:600;return po(Math.round(e/n*1e3)/10)}function ho(e,t){let n=t>0?t:600;return e/100*n}function go(e){if(e==null)return null;let t;try{t=e.getItem(kn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<6||n>88?null:n}function Ft(e,t){let n=Math.round(po(t)*10)/10;if(e!=null)try{e.setItem(kn,String(n))}catch{}return n}function yo(e){if(e!=null)try{e.removeItem(kn)}catch{}}function bo(e,t){if(t)return null;switch(e){case"ArrowUp":return{kind:"nudge",delta:16};case"ArrowDown":return{kind:"nudge",delta:-16};case"Home":return{kind:"max"};case"End":return{kind:"min"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var Y=require("react");function pt(e){return e.split(/[\\/]/u).filter(Boolean).at(-1)??e}function xo(e){let t=e.length;for(;t>0;){let n=e.charAt(t-1);if(n!=="/"&&n!=="\\")break;t-=1}return e.slice(0,t)}function vo(e,t){let n=xo(e);if(n!==""){for(let r of t)if(xo(r.path)===n)return r.workspaceId}}function wo(e,t){let n=t.trim().toLowerCase();return n===""?e:e.filter(r=>r.title.toLowerCase().includes(n)||r.path.toLowerCase().includes(n))}var Ee=require("react/jsx-runtime"),ko=320,Va="min(420px, 100vw - 32px)",Co=5,Wt=8,qa=Object.freeze([]);function ja(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,gap:Co,margin:Wt}):Ua(t,n)}function Ua(e,t){let[n,r]=(0,Y.useState)(void 0);return(0,Y.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=t.current;if(o===null)return;let i=o.getBoundingClientRect(),s=typeof window>"u"?void 0:window,c=Math.min(ko,(s?.innerWidth??ko)-Wt*2),u=Math.max(Wt,Math.min(i.left,(s?.innerWidth??c)-c-Wt));r({position:"fixed",left:u,top:i.bottom+Co,width:c,maxWidth:Va})},[e,t]),n}function Xa(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}Ja(t,n,o,i)}function Ja(e,t,n,r){(0,Y.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[e,t,n,r])}function Ya(e,t,n){if(e===0)return-1;if(t<0)return 0;let r=t+n;return r<0?0:r>e-1?e-1:r}function Ro(e){let{t,available:n,watch:r,list:o,startSession:i}=e;function s({root:c}){let[u,m]=(0,Y.useState)(!1),[p,b]=(0,Y.useState)(""),[a,g]=(0,Y.useState)(-1),[v,F]=(0,Y.useState)(null),I=(0,Y.useRef)(null),P=(0,Y.useRef)(null),T=(0,Y.useRef)(null),R=(0,Y.useRef)(null),N=(0,Y.useRef)(null),de=(0,Y.useRef)(!1),Q=(0,Y.useId)(),_=qe(),ee=_.createPortal!==void 0,se=o===void 0?qa:o(),z=i!==void 0&&(n===void 0||n()),[,w]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{if(!(z||r===void 0))return r(()=>w(M=>M+1))},[z,r]);let f=(0,Y.useMemo)(()=>wo(se,p),[se,p]),X=vo(c,se),H=(0,Y.useCallback)(()=>{m(!1),b(""),F(null)},[]),K=(0,Y.useCallback)(()=>{de.current=!0,H(),I.current?.focus({preventScroll:!0})},[H]),W=(0,Y.useCallback)(()=>{de.current=!0,H()},[H]);(0,Y.useLayoutEffect)(()=>{u&&R.current?.focus({preventScroll:!0})},[u]),(0,Y.useLayoutEffect)(()=>{if(u||!de.current)return;de.current=!1;let M=document.activeElement;(M===null||M===document.body||M===I.current||P.current?.contains(M)===!0)&&I.current?.focus({preventScroll:!0})},[u]),(0,Y.useEffect)(()=>{if(f.length===0){g(-1);return}let M=f.findIndex(me=>me.workspaceId===X);g(M===-1?0:M)},[f,X]),(0,Y.useEffect)(()=>{N.current?.scrollIntoView?.({block:"nearest"})},[a,f]),(0,Y.useEffect)(()=>{if(!u)return;let M=me=>{me.key!=="Escape"||me.isComposing||(me.preventDefault(),K())};return document.addEventListener("keydown",M),()=>document.removeEventListener("keydown",M)},[u,K]);let E=ja(_,u,I,T);Xa(_,P,T,ee,u,W);let $=()=>{if(u){H();return}m(!0)},B=M=>{if(M.workspaceId===X){K();return}if(i!==void 0){try{i(M.workspaceId)}catch{F(t("workspace.failed"));return}K()}},O=()=>{let M=a<0?void 0:f[a];M!==void 0&&B(M)},q=M=>{if(!(M.metaKey||M.ctrlKey||M.altKey)&&!M.nativeEvent.isComposing){if(M.key==="ArrowDown"||M.key==="ArrowUp"){M.preventDefault();let me=M.key==="ArrowDown"?1:-1;g(ce=>Ya(f.length,ce,me));return}M.key==="Enter"&&(M.preventDefault(),O())}},te=(0,Ee.jsxs)("div",{className:"gx-workspace-panel","data-testid":"gx-workspace-panel",ref:T,style:E??void 0,role:"listbox",id:Q,"aria-label":t("workspace.title"),children:[(0,Ee.jsx)("input",{className:"gx-workspace-search","data-testid":"gx-workspace-search",ref:R,type:"text",value:p,placeholder:t("workspace.search"),"aria-label":t("workspace.search"),"aria-controls":Q,onChange:M=>b(M.target.value),onKeyDown:q}),v===null?null:(0,Ee.jsx)("div",{className:"gx-workspace-failure",role:"alert",children:v}),(0,Ee.jsx)("div",{className:"gx-workspace-list",children:f.length===0?(0,Ee.jsx)("div",{className:"gx-workspace-empty",role:"note",children:se.length===0?t("workspace.none"):t("workspace.empty")}):f.map((M,me)=>{let ce=M.workspaceId===X;return(0,Ee.jsxs)("button",{type:"button",className:"gx-workspace-row","data-testid":`gx-workspace-row-${M.workspaceId}`,"data-current":ce?"true":void 0,"data-active":me===a?"true":void 0,ref:me===a?N:void 0,role:"option","aria-selected":ce,title:M.path,onClick:()=>B(M),children:[(0,Ee.jsx)("span",{className:"gx-workspace-row-title",children:M.title}),(0,Ee.jsx)("span",{className:"gx-workspace-row-path",children:M.path})]},M.workspaceId)})})]});return z?(0,Ee.jsxs)("div",{className:"gx-workspace-switch",ref:P,children:[(0,Ee.jsx)("button",{type:"button",className:"gx-repo gx-repo-switch","data-testid":"gx-workspace-switch",ref:I,title:c,"aria-haspopup":"listbox","aria-expanded":u,"aria-controls":u?Q:void 0,onClick:$,children:pt(c)}),u?_.createPortal===void 0?te:_.createPortal(te,document.body):null]}):(0,Ee.jsx)("span",{className:"gx-repo",title:c,children:pt(c)})}return s}var L=require("react/jsx-runtime"),ns=250,Gt={canRun:!1,canCheckout:!1,canReplay:!1,canIntegrate:!1,canReset:!1};async function rs(e,t){if(e===void 0||typeof e.run!="function")return Gt;let n=e.run,r=async u=>{try{let m=await n.call(e,u),p=Ae(m);return p.ok?p.result.ok||p.result.error.code!=="not-implemented":void 0}catch{return}},[o,i,s,c]=await Promise.all([r({sessionId:t,operation:"checkout",hash:at}),r({sessionId:t,operation:"cherry-pick",hash:at}),r({sessionId:t,operation:"merge",hash:at,noFastForward:!0}),r({sessionId:t,operation:"reset",hash:at,mode:"soft"})]);return o===void 0&&i===void 0&&s===void 0&&c===void 0?Gt:{canRun:!0,canCheckout:o===!0,canReplay:i===!0,canIntegrate:s===!0,canReset:c===!0}}function os(e,t){return e===void 0?"idle":t?"loading":"no-service"}function Mo(e,t){let n=mr(e);return n!==void 0&&t.select(n.hash),t.complete?.(),n!==void 0}function is(e,t){if(e===void 0)return()=>{};let n=e.getSnapshot().revision;return e.subscribe(()=>{let r=e.getSnapshot().revision;r!==n&&(n=r,t())})}var as={display:"flex",alignItems:"center",gap:8};function ss(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var cs=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;async function Eo(e){let t=typeof navigator>"u"?void 0:navigator.clipboard;if(t!==void 0&&typeof t.writeText=="function")try{return await t.writeText(e),!0}catch{}if(typeof document>"u"||typeof document.execCommand!="function")return!1;let n=document.createElement("textarea");n.value=e,n.setAttribute("readonly",""),n.style.position="fixed",n.style.top="-1000px",n.style.opacity="0",document.body.append(n);try{return n.select(),document.execCommand("copy")}catch{return!1}finally{n.remove()}}function Bt({title:e,description:t,actionLabel:n,onAction:r}){return(0,L.jsxs)("div",{className:"gx-empty",role:"note","data-testid":"git-state",children:[(0,L.jsx)("strong",{children:e}),t===void 0?null:(0,L.jsx)("span",{children:t}),n===void 0||r===void 0?null:(0,L.jsx)("button",{type:"button",className:"gx-btn",onClick:r,children:n})]})}function Po(e){let{workbench:t,version:n,t:r,remote:o,reference:i,referenceSourceAvailable:s,workspaces:c}=e,u=c===void 0?void 0:Ro({t:r,...c}),m=fo();function p(b){let a=b.sessionId??t.currentSessionId(),g=(0,h.useRef)(a);g.current=a;let v=(0,h.useMemo)(()=>m.forSession(a),[m,a]),I=(b.useInput??(()=>{}))(l=>l.phase),P=(0,h.useMemo)(()=>o(),[o]),[T]=(0,h.useState)(Jn),[R,N]=(0,h.useState)(()=>({kind:os(a,P!==void 0)})),[de,Q]=(0,h.useState)(0),[_,ee]=(0,h.useState)([]),[se,z]=(0,h.useState)(!1),[w,f]=(0,h.useState)(!1),[X,H]=(0,h.useState)(void 0),[K,W]=(0,h.useState)(()=>v.history.selected),[E,$]=(0,h.useState)(null),[B,O]=(0,h.useState)(null),[q,te]=(0,h.useState)(null),[M,me]=(0,h.useState)(Gt),ce=(0,h.useRef)(null),[be,Fe]=(0,h.useState)(()=>v.history.search??""),[He,ve]=(0,h.useState)(!1),ze=(0,h.useRef)(""),Pe=(0,h.useRef)(0),We=(0,h.useRef)(void 0),Qe=(0,h.useRef)(v.history.selected),Ze=(0,h.useRef)(v.history.search!==void 0&&v.history.search!==""),G=(0,h.useRef)(void 0),[we,ge]=(0,h.useState)(!0),fe=(0,h.useMemo)(()=>ss(),[]),[Le,Ue]=(0,h.useState)(()=>eo(fe)),rt=(0,h.useRef)(null),y=(0,h.useRef)(null),[k,oe]=(0,h.useState)(()=>go(fe)),ue=(0,h.useRef)(null),ke=(0,h.useRef)(null),he=(0,h.useCallback)(l=>{v.history.selected=l,W(l)},[v]),Ie=(0,h.useCallback)(l=>{We.current=l,he(l),ge(!1)},[he]),Ke=(0,h.useCallback)(()=>{ge(!1)},[]),ht=(0,h.useCallback)((l,d,S)=>{he(l.hash),te(null),$({target:l,anchor:d,trigger:S,sessionId:a})},[he,a]),gt=(0,h.useCallback)(()=>$(null),[]),Oo=(0,h.useCallback)((l,d,S)=>{$(null),te(null),O({target:l,anchor:d,trigger:S,sessionId:a})},[a]),_o=(0,h.useCallback)(()=>O(null),[]),zo=(0,h.useCallback)(()=>B!==null&&B.trigger.isConnected?B.trigger:ce.current?.querySelector('[data-testid="git-history-scroll"]')??null,[B]),Ko=(0,h.useCallback)(l=>{let d=B;if(O(null),d===null)return;let S=Xr(d.target,l);if(S!==void 0){Eo(S);return}let J=Ur(l,d.target);if(J===void 0)return;let D=_.find(ne=>ne.refs.some(pe=>pe.kind===J.ref.kind&&pe.name===J.ref.name));D!==void 0&&te({state:Wr(J.kind,J.ref,{hash:D.hash,subject:D.subject}),anchor:d.anchor,trigger:d.trigger,sessionId:d.sessionId})},[B,_]),$o=(0,h.useCallback)(()=>E!==null&&E.trigger.isConnected?E.trigger:ce.current?.querySelector('[data-testid="git-history-scroll"]')??null,[E]),Vo=(0,h.useCallback)(l=>{let d=E;if($(null),d===null)return;let S=Vr(d.target,l);if(S!==void 0){Eo(S);return}let J=$r(l);J!==void 0&&te({state:Fr(J,d.target),anchor:d.anchor,trigger:d.trigger,sessionId:d.sessionId})},[E]),qo=(0,h.useCallback)(()=>q!==null&&q.trigger.isConnected?q.trigger:ce.current?.querySelector('[data-testid="git-history-scroll"]')??null,[q]),jo=(0,h.useCallback)(l=>{te(d=>d===null?null:{...d,state:Br(d.state,l)})},[]),Uo=(0,h.useCallback)(()=>te(null),[]),Xo=(0,h.useCallback)(l=>{if(l.button!==0||y.current!==null||cs())return;let d=rt.current?.previousElementSibling;if(d instanceof HTMLElement){try{l.currentTarget.setPointerCapture(l.pointerId)}catch{return}y.current={pointerId:l.pointerId,startX:l.clientX,baseWidth:d.getBoundingClientRect().width,restWidth:Le},document.body.classList.add("gx-pane-resizing")}},[Le]),Jo=(0,h.useCallback)(l=>{let d=y.current;d===null||d.pointerId!==l.pointerId||Ue(un(d.baseWidth+l.clientX-d.startX))},[]),_t=(0,h.useCallback)(l=>{let d=y.current;if(d===null||d.pointerId!==l.pointerId)return;y.current=null,document.body.classList.remove("gx-pane-resizing");try{l.currentTarget.releasePointerCapture(l.pointerId)}catch{}let S=d.baseWidth+l.clientX-d.startX;if(lt(S,d.baseWidth)){Ue(d.restWidth);return}Ue(It(fe,S))},[fe]),zt=(0,h.useCallback)(()=>{to(fe),Ue(null)},[fe]),Yo=(0,h.useCallback)(l=>{if(l.nativeEvent.isComposing)return;let d=no(l.key,l.altKey||l.ctrlKey||l.metaKey||l.shiftKey);if(d===null)return;if(l.preventDefault(),l.stopPropagation(),d.kind==="reset"){zt();return}if(d.kind==="min"||d.kind==="max"){let D=d.kind==="min"?240:560;Ue(It(fe,D));return}let S=rt.current?.previousElementSibling,J=S instanceof HTMLElement?S.getBoundingClientRect().width:Le??240;Ue(It(fe,J+d.delta))},[fe,zt,Le]),Rn=(0,h.useCallback)(()=>{let l=ue.current?.parentElement;return l instanceof HTMLElement?l.getBoundingClientRect().height:0},[]),yt=(0,h.useCallback)(()=>Rn()||600,[Rn]),Sn=(0,h.useCallback)(()=>{let l=yt();return nt(ho(k===null?38:k,l),l)},[yt,k]),Qo=(0,h.useCallback)(l=>{if(l.button!==0||ke.current!==null)return;let d=ue.current?.parentElement;if(!(d instanceof HTMLElement))return;let S=ue.current?.nextElementSibling;if(S instanceof HTMLElement){try{l.currentTarget.setPointerCapture(l.pointerId)}catch{return}ke.current={pointerId:l.pointerId,startY:l.clientY,baseHeight:S.getBoundingClientRect().height,columnHeight:d.getBoundingClientRect().height||600,restHeight:k},document.body.classList.add("gx-row-resizing")}},[k]),Zo=(0,h.useCallback)(l=>{let d=ke.current;if(d===null||d.pointerId!==l.pointerId)return;let S=nt(d.baseHeight-(l.clientY-d.startY),d.columnHeight);oe(ft(S,d.columnHeight))},[]),Kt=(0,h.useCallback)(l=>{let d=ke.current;if(d===null||d.pointerId!==l.pointerId)return;ke.current=null,document.body.classList.remove("gx-row-resizing");try{l.currentTarget.releasePointerCapture(l.pointerId)}catch{}let S=nt(d.baseHeight-(l.clientY-d.startY),d.columnHeight);if(lt(S,d.baseHeight)){oe(d.restHeight);return}oe(Ft(fe,ft(S,d.columnHeight)))},[fe]),$t=(0,h.useCallback)(()=>{yo(fe),oe(null)},[fe]),ei=(0,h.useCallback)(l=>{if(l.nativeEvent.isComposing)return;let d=bo(l.key,l.altKey||l.ctrlKey||l.metaKey||l.shiftKey);if(d===null)return;if(l.preventDefault(),l.stopPropagation(),d.kind==="reset"){$t();return}let S=yt();if(d.kind==="min"||d.kind==="max"){let D=d.kind==="min"?nt(180,S):nt(S,S);oe(Ft(fe,ft(D,S)));return}let J=nt(Sn()+d.delta,S);oe(Ft(fe,ft(J,S)))},[yt,Sn,fe,$t]);(0,h.useEffect)(()=>()=>{y.current!==null&&document.body.classList.remove("gx-pane-resizing"),ke.current!==null&&document.body.classList.remove("gx-row-resizing")},[]),(0,h.useEffect)(()=>{if(a===void 0||b.openView===void 0)return;let l=t.views;if(l?.bind!==void 0)return l.bind(a,b.openView)},[a,b.openView,t]),(0,h.useEffect)(()=>{if(a===void 0){N({kind:"idle"});return}if(P===void 0){N({kind:"no-service"});return}let l=!0;return N({kind:"loading"}),H(void 0),Pe.current+=1,ze.current="",Ze.current?Ze.current=!1:Fe(""),ve(!1),Promise.resolve().then(()=>P.snapshot({sessionId:a})).then(d=>{if(!l)return;let S=Ae(d);if(!S.ok){N({kind:"failed",message:S.message});return}let J=S.result;if(!J.ok){N({kind:"failed",message:J.error.message===""?J.error.code:J.error.message});return}let D=J.snapshot;N({kind:"ready",snapshot:D}),ee(D.commits),z(D.commits.length<D.counts.commits);let ne=We.current;We.current=void 0;let pe=Qe.current;Qe.current=void 0,W(Ce=>{if(ne!==void 0)return ne;let Je=st(D.status).length>0;return pe!==void 0?pe===Se?Je?pe:D.commits[0]?.hash:pe:Ce===Se?Je?Ce:D.commits[0]?.hash:Ce!==void 0&&D.commits.some(Z=>Z.hash===Ce)?Ce:D.commits[0]?.hash})}).catch(d=>{l&&N({kind:"failed",message:De(d)})}),()=>{l=!1}},[a,P,de]),(0,h.useEffect)(()=>{K!==void 0&&(v.history.selected=K)},[v,K]),(0,h.useEffect)(()=>{be===""?delete v.history.search:v.history.search=be},[v,be]),(0,h.useEffect)(()=>{let l=b.viewRequest;if(l==null||l.view!==Ne)return;let d=`${l.view}:${l.focus}`;G.current!==d&&(G.current=d,Mo(l.focus,{select:Ie,complete:()=>b.completeViewRequest?.()}))},[b.viewRequest,b.completeViewRequest,Ie]),(0,h.useEffect)(()=>{let l=t.viewFocus;if(l===void 0||a===void 0)return;let d=()=>{let S=l.take(Ne);S!==void 0&&Mo(S,{select:Ie})};return d(),l.subscribe(d)},[t,a,Ie]);let ti=(0,h.useMemo)(()=>hr(_),[_]),xe=R.kind==="ready"?R.snapshot:void 0,bt=(0,h.useMemo)(()=>xe===void 0?[]:st(xe.status),[xe]),Vt=(0,h.useMemo)(()=>{let l=new Map;for(let d of xe?.stats??[])l.set(d.path,{additions:d.additions,deletions:d.deletions});return l},[xe]),xt=(0,h.useMemo)(()=>{let l=new Map;for(let d of xe?.branches??[]){let S=l.get(d.hash);S===void 0?l.set(d.hash,[{kind:d.kind,name:d.name,head:d.head}]):S.push({kind:d.kind,name:d.name,head:d.head})}return l},[xe]);(0,h.useEffect)(()=>{if(a===void 0||P===void 0||R.kind!=="ready")return;let l=be.trim();if(l===ze.current)return;let d=a,S=Pe.current+1;if(Pe.current=S,H(void 0),f(!1),l===""){ze.current="",ve(!1);let D=R.snapshot.commits;ee(D),z(D.length<R.snapshot.counts.commits),W(ne=>ne===Se||ne!==void 0&&D.some(pe=>pe.hash===ne)?ne:D[0]?.hash);return}ve(!0);let J=setTimeout(()=>{ze.current=l,Promise.resolve().then(()=>P.query(wn(a,l,0))).then(D=>{if(Pe.current!==S||g.current!==d)return;let ne=Ae(D);if(!ne.ok){H(ne.message);return}let pe=ne.result;if(!pe.ok){H(pe.error.message===""?pe.error.code:pe.error.message);return}let Ce=pe.page,Je=xt;ee(Ce.commits.map(Z=>({...Z,refs:Je.get(Z.hash)??[]}))),z(Ce.hasMore),W(Z=>Z===Se||Z!==void 0&&Ce.commits.some(ye=>ye.hash===Z)?Z:Ce.commits[0]?.hash)}).catch(D=>{Pe.current===S&&H(De(D))}).finally(()=>{Pe.current===S&&ve(!1)})},ns);return()=>{clearTimeout(J)}},[be,a,P,R.kind,xt]);let ni=(0,h.useCallback)(()=>{if(a===void 0||P===void 0||!se||w)return;let l=a,d=ze.current,S=Pe.current;f(!0),H(void 0),Promise.resolve().then(()=>P.query(wn(a,d,_.length))).then(J=>{if(g.current!==l||Pe.current!==S)return;let D=Ae(J);if(!D.ok){H(D.message);return}let ne=D.result;if(!ne.ok){H(ne.error.message===""?ne.error.code:ne.error.message);return}let pe=ne.page;ee(Ce=>{let Je=new Set(Ce.map(ye=>ye.hash)),Z=pe.commits.filter(ye=>!Je.has(ye.hash)).map(ye=>({...ye,refs:xt.get(ye.hash)??[]}));return Z.length===0?Ce:[...Ce,...Z]}),z(pe.hasMore)}).catch(J=>H(De(J))).finally(()=>f(!1))},[a,P,se,w,_.length,xt]),ri=(0,h.useMemo)(()=>{let l=t.views??{open:(d,S)=>t.openView?.(d,S)??!1};return Pt({views:l,sessionId:a??""})},[t,a]),Tn=(l,d=1)=>{a!==void 0&&ri(l,d)},oi=(0,h.useMemo)(()=>{let l={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:(d,S)=>t.openViewOrSwitch?.(d,S)??{opened:!1,focused:!1}}};return lr({seam:l,sessionId:a??""})},[t,a]),ii=(l,d=1)=>{a!==void 0&&K!==void 0&&oi(K,l,d)},Mn=(0,h.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let d={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return dr({seam:d,sessionId:a??""})},[t,a]),En=(0,h.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let d={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return ur({seam:d,sessionId:a??""})},[t,a]),ai=l=>{let d=b.inputActions;if(a===void 0||d===void 0)return"failed";let S=i?.(a),J=Sr({captureSpan:()=>{let D=d.captureInsertion?.();return D===void 0?void 0:{start:D.start,end:D.end,draftRev:D.draftRev}},insertReference:(D,ne)=>S?.insertReference?.(D,ne)??!1,insertText:(D,ne)=>d.insertText?.(D,ne)??!1,canInsertReference:s?.()===!0},l);return J!=="failed"?S?.focus?.():S?.notify?.("error",r("reference.failed")),J},Xe=(0,h.useCallback)(()=>Q(l=>l+1),[]),ps=()=>Q(l=>l+1);(0,h.useEffect)(()=>{if(a===void 0||P===void 0){me(Gt);return}let l=!0;return rs(P,a).then(d=>{l&&me(d)}),()=>{l=!1}},[a,P]);let si=(0,h.useCallback)(()=>{let l=q;if(l===null||a===void 0)return;if(l.sessionId!==a){te(Z=>Z===null?null:{...Z,state:Ht(Z.state,r("commit.action.error.sessionChanged"))});return}let d=Gr(l.state,a,xe?.head?.hash??void 0,xe?.head?.branch??null);te({...l,state:d.state});let S=d.request;if(S===void 0)return;let J=P;if(J===void 0||typeof J.run!="function"){te(Z=>Z===null?null:{...Z,state:Ht(Z.state,r("commit.action.error.noService"))});return}let D=J.run,ne=Z=>{te(ye=>ye===null?null:{...ye,state:Ht(ye.state,Z)})},pe=Z=>{te(ye=>ye===null?null:{...ye,state:Or(ye.state,Z)})},Ce=Z=>{he(Z),Xe(),T?.bump(),T?.load(a)},Je=S.operation==="checkout"||S.operation==="cherry-pick"||S.operation==="revert"||S.operation==="merge"||S.operation==="rebase"||S.operation==="reset";Promise.resolve().then(()=>D.call(J,S)).then(Z=>{let ye=Ae(Z);if(!ye.ok){ne(ye.message);return}let $e=ye.result;if(!$e.ok){ne(_r($e)??$e.error.code);return}if($e.outcome==="noop"){pe(r("commit.action.noop"));return}let ui=Je?$e.headAfter??S.hash:S.hash;if(Ce(ui),$e.outcome==="conflict"){let An=r("commit.action.conflict"),Hn=$e.conflictedPaths.join(", ");pe(Hn===""?An:`${An}: ${Hn}`);return}if($e.outcome==="empty"){pe(r("commit.action.empty"));return}let qt=zr($e);if(qt===void 0){te(null);return}let Pn=r("commit.action.stashConflict");ne(qt===""?Pn:`${Pn} ${qt}`)}).catch(Z=>ne(De(Z)))},[q,a,P,r,Xe,T,he,xe]);(0,h.useEffect)(()=>is(T,Xe),[T,Xe]);let Be=xe?.head,vt=bt.reduce((l,d)=>l+d.files.length,0),wt=(0,h.useMemo)(()=>vt===0?void 0:{groups:bt,stats:Vt,fileCount:vt},[vt,bt,Vt]),ci=(0,h.useMemo)(()=>{if(K===void 0)return;let l=_.find(d=>d.hash===K);return l===void 0?void 0:l.refs.map(d=>d.name)},[_,K]),li=(0,h.useMemo)(()=>Kr(E?.target,r,{canRun:M.canRun,canCheckout:M.canCheckout,canReplay:M.canReplay,canIntegrate:M.canIntegrate,canReset:M.canReset}),[E,r,M]),di=(0,h.useMemo)(()=>jr(B?.target,r,{canRun:M.canRun}),[B,r,M]);return(0,L.jsxs)("section",{ref:ce,className:"gx-root","data-workbench-view":"git-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":R.kind,"data-session":a??"","data-testid":"git-explorer-view",children:[(0,L.jsxs)("header",{className:"gx-head",children:[(0,L.jsxs)("div",{className:"gx-head-main",children:[(0,L.jsx)("span",{className:"gx-head-icon","aria-hidden":"true",children:(0,L.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",children:[(0,L.jsx)("circle",{cx:"4.5",cy:"3.5",r:"1.7"}),(0,L.jsx)("circle",{cx:"4.5",cy:"12.5",r:"1.7"}),(0,L.jsx)("circle",{cx:"11.5",cy:"7",r:"1.7"}),(0,L.jsx)("path",{d:"M4.5 5.2v5.6M6.2 3.9h2.3a3 3 0 0 1 3 3v.1",strokeLinecap:"round"})]})}),xe===void 0?(0,L.jsx)("span",{className:"gx-repo",title:r("view.title"),children:r("view.title")}):u===void 0?(0,L.jsx)("span",{className:"gx-repo",title:xe.root,children:pt(xe.root)}):(0,L.jsx)(u,{root:xe.root}),Be?.branch===null||Be?.branch===void 0?null:(0,L.jsx)("span",{className:"gx-branch",children:Be.branch}),Be?.detached===!0?(0,L.jsx)("span",{className:"gx-chip",children:r("head.detached")}):null,Be?.ahead!==void 0&&Be.ahead>0?(0,L.jsx)("span",{className:"gx-chip",children:`${r("head.ahead")} ${String(Be.ahead)}`}):null,Be?.behind!==void 0&&Be.behind>0?(0,L.jsx)("span",{className:"gx-chip",children:`${r("head.behind")} ${String(Be.behind)}`}):null]}),(0,L.jsxs)("div",{className:"gx-head-meta",style:as,children:[xe===void 0?null:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)("span",{children:[r("head.changes")," ",(0,L.jsx)("b",{children:vt})]}),(0,L.jsxs)("span",{children:[r("head.commits")," ",(0,L.jsx)("b",{children:xe.counts.commits})]}),(0,L.jsxs)("span",{children:[r("head.branches")," ",(0,L.jsx)("b",{children:xe.counts.branches})]})]}),(0,L.jsx)("button",{type:"button",className:"gx-btn",title:r("head.refresh"),"aria-label":r("head.refresh"),disabled:R.kind==="loading",onClick:Xe,children:"\u21BB"})]})]}),a===void 0?(0,L.jsx)(Bt,{title:r("state.noSession.title"),description:r("state.noSession.description")}):R.kind==="no-service"?(0,L.jsx)(Bt,{title:r("state.noService.title"),description:r("state.noService.description")}):R.kind==="loading"?(0,L.jsx)("div",{className:"gx-skeleton","data-testid":"git-loading",children:r("state.loading")}):R.kind==="failed"?(0,L.jsx)(Bt,{title:r("state.failed.title"),description:R.message,actionLabel:r("action.retry"),onAction:Xe}):R.kind==="ready"&&!R.snapshot.isRepository?(0,L.jsx)(Bt,{title:r("state.notRepository.title"),description:r("state.notRepository.description"),actionLabel:r("action.retry"),onAction:Xe}):R.kind==="ready"?(0,L.jsxs)("div",{className:"gx-body",style:Le===null?void 0:{"--gx-left-col":`${Le}px`},children:[(0,L.jsx)(Ar,{groups:bt,stats:Vt,t:r,onOpen:Tn,claimFocus:we,onFocusClaimed:Ke,memory:v.changes}),(0,L.jsx)("div",{ref:rt,className:"gx-pane-handle",role:"separator","aria-orientation":"vertical","aria-label":r("pane.resize"),"aria-valuemin":240,"aria-valuemax":560,"aria-valuenow":Le??void 0,title:r("pane.resizeHint"),tabIndex:0,"data-testid":"gx-pane-handle",onPointerDown:Xo,onPointerMove:Jo,onPointerUp:_t,onPointerCancel:_t,onLostPointerCapture:_t,onKeyDown:Yo,onDoubleClick:zt}),(0,L.jsxs)("div",{className:"gx-col",style:k===null?void 0:{"--gx-detail-h":`${String(k)}%`},children:[(0,L.jsx)(co,{commits:_,graph:ti,selectedHash:K,headHash:R.snapshot.head?.hash??null,total:R.snapshot.counts.commits,hasMore:se,loadingMore:w,loadError:X,searching:He,search:be,t:r,onSelect:he,onLoadMore:ni,onSearch:Fe,workingTree:wt,onSelectUncommitted:()=>he(Se),onCommitMenu:ht,onRefMenu:Oo,memory:v.history,...R.snapshot.counts.commits===0?{emptyTitle:r("state.emptyRepository.title"),emptyDescription:r("state.emptyRepository.description"),onRetry:Xe,retryLabel:r("action.retry")}:{}}),(0,L.jsx)("div",{ref:ue,className:"gx-row-handle",role:"separator","aria-orientation":"horizontal","aria-label":r("detail.resize"),"aria-valuemin":6,"aria-valuemax":88,"aria-valuenow":k??void 0,title:r("detail.resizeHint"),tabIndex:0,"data-testid":"gx-row-handle",onPointerDown:Qo,onPointerMove:Zo,onPointerUp:Kt,onPointerCancel:Kt,onLostPointerCapture:Kt,onKeyDown:ei,onDoubleClick:$t}),K===Se&&wt!==void 0?(0,L.jsx)(Ir,{groups:wt.groups,stats:wt.stats,t:r,onOpen:Tn}):(0,L.jsx)(Lr,{sessionId:a,hash:K,remote:P,t:r,onSelect:he,onOpenFile:ii,...Mn===void 0?{}:{onCompareToHead:Mn},...En===void 0?{}:{onReviewCommit:En},refs:ci,...b.inputActions===void 0?{}:{inputActions:b.inputActions},...I===void 0?{}:{phase:I},sourceAvailable:s?.()===!0,onReference:ai})]})]}):null,E===null?null:(0,L.jsx)(vn,{entries:li,anchor:E.anchor,onSelect:Vo,onClose:gt,returnFocus:$o}),B===null?null:(0,L.jsx)(vn,{entries:di,anchor:B.anchor,onSelect:Ko,onClose:_o,returnFocus:zo}),q===null?null:(0,L.jsx)(mo,{state:q.state,anchor:q.anchor,branch:xe?.head?.branch??null,t:r,onEdit:jo,onSubmit:si,onClose:Uo,returnFocus:qo})]})}return p}var Ho=["slots","locale","workbench","remote"];function Ao(e){if(e===null||typeof e!="object")return!1;let t=e;return typeof t.snapshot=="function"&&typeof t.query=="function"&&typeof t.commit=="function"}function Lo(e){return()=>{try{let n=e.remote?.gitExplorer;if(Ao(n))return n}catch{}try{let n=e.get?.("remote.gitExplorer");if(Ao(n))return n}catch{}let t=Io(e);return t===void 0?void 0:Un(t)}}function Io(e){let n=e.get?.("connection")?.rpc;if(!(n===void 0||typeof n.call!="function"))return(r,o,i)=>n.call("/api",`${Kn}/${r}`,o,i)}function No(e){return t=>{let n=e.get?.("sessions"),r=e.get?.("conversation");if(n?.scope===void 0||r?.input?.for===void 0)return;let o;try{let u=n.scope(t);if(u===void 0)return;o=r.input.for(u)}catch{return}if(o==null)return;let i=o.insertReference,s=o.focus,c=o.notify;return{...typeof i=="function"?{insertReference:(u,m)=>i.call(o,u,m)}:{},...typeof s=="function"?{focus:()=>s.call(o)}:{},...typeof c=="function"?{notify:(u,m)=>c.call(o,u,m)}:{}}}}function Do(e){let t=()=>{try{let o=e.get?.("workspaces")?.list?.getSnapshot().items;return Array.isArray(o)?o:[]}catch{return[]}},n=r=>{let o=e.get?.("uiWorkspace");typeof o?.startSession=="function"&&o.startSession(r)};return{available:()=>us(e),watch:Fo(e),list:t,startSession:n}}function Fo(e){let t=e.inject;return typeof t!="function"?()=>()=>{}:n=>{try{let r=t.call(e,["workspaces","uiWorkspace"],()=>(n(),()=>{}));if(r===void 0||typeof r.dispose!="function")return()=>{};let o=r.dispose.bind(r);return()=>{o()}}catch{return()=>{}}}}function us(e){try{return typeof e.get?.("workspaces")?.list?.getSnapshot!="function"?!1:typeof e.get?.("uiWorkspace")?.startSession=="function"}catch{return!1}}var Ot;function Wo(e){let t=e.locale.bind(it);Ot?.();let n=e.locale.register(it,{zh:Ln,en:In});Ot=n;let r=wr(typeof document>"u"?void 0:document),o=On(e),i=Lo(e),s=No(e),c=Er(e,()=>Mr(e.workbench)),u=or({store:Xn(i),t});e.slots.inject(Yt,()=>e.slots.register({name:Yt,id:zn,order:30,locale:it},u));let m=e.workbench;if(m!=null){let p=Do(e),b=Po({workbench:m,version:m.version,t,remote:i,reference:s,referenceSourceAvailable:()=>c.available,workspaces:p});e.slots.inject(Jt,()=>e.slots.register({name:Jt,id:Ne,order:110,label:()=>t("tab.label"),locale:it},b))}return()=>{r(),o(),c.dispose(),n(),Ot===n&&(Ot=void 0)}}var Bo={groupChanges:st,formatCommitDetail:Et,createJump:Pt,computeWindow:At},Go={name:"dsh-git-explorer",inject:Ho,apply:Wo,__test:Bo},ms=Go;

    // Hand the loader's `require` to the module's `boot` export when the
    // package needs platform modules beyond the static externals.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
