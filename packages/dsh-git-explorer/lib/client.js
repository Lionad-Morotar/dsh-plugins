window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var jt=Object.defineProperty;var gi=Object.getOwnPropertyDescriptor;var yi=Object.getOwnPropertyNames;var bi=Object.prototype.hasOwnProperty;var xi=(e,t)=>{for(var n in t)jt(e,n,{get:t[n],enumerable:!0})},vi=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of yi(t))!bi.call(e,o)&&o!==n&&jt(e,o,{get:()=>t[o],enumerable:!(r=gi(t,o))||r.enumerable});return e};var wi=e=>vi(jt({},"__esModule",{value:!0}),e);var bs={};xi(bs,{__test:()=>Oo,apply:()=>Go,boot:()=>Zn,clientPlugin:()=>_o,createReferenceResolver:()=>Fo,createRemoteResolver:()=>No,createRpcCall:()=>Do,createWorkspaceSwitch:()=>Wo,createWorkspaceWatch:()=>Bo,default:()=>ys,inject:()=>Io});module.exports=wi(bs);var In={"tab.label":"Git","view.title":"Git","head.refresh":"\u5237\u65B0","head.changes":"\u53D8\u66F4","head.commits":"\u63D0\u4EA4","head.branches":"\u5206\u652F","head.detached":"\u6E38\u79BB HEAD","head.ahead":"\u9886\u5148","head.behind":"\u843D\u540E","workspace.title":"\u5207\u6362\u5DE5\u4F5C\u533A","workspace.search":"\u641C\u7D22\u5DE5\u4F5C\u533A","workspace.empty":"\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u533A","workspace.none":"\u8FD8\u6CA1\u6709\u6CE8\u518C\u5DE5\u4F5C\u533A","workspace.failed":"\u5207\u6362\u5DE5\u4F5C\u533A\u5931\u8D25","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0CGit \u9762\u677F\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"Git \u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5BBF\u4E3B\u6CA1\u6709\u6302\u8F7D gitExplorer \u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4 dsh-git-explorer \u7684 host \u534A\u5DF2\u52A0\u8F7D\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u4ED3\u5E93\u2026","state.failed.title":"\u8BFB\u53D6\u4ED3\u5E93\u5931\u8D25","state.notRepository.title":"\u5F53\u524D\u76EE\u5F55\u4E0D\u662F Git \u4ED3\u5E93","state.notRepository.description":"\u5728\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u521D\u59CB\u5316\u4ED3\u5E93\u540E\uFF0C\u70B9\u51FB\u91CD\u8BD5\u3002","state.emptyRepository.title":"\u7A7A\u4ED3\u5E93","state.emptyRepository.description":"\u4ED3\u5E93\u91CC\u8FD8\u6CA1\u6709\u63D0\u4EA4\uFF0C\u6682\u5B58\u6587\u4EF6\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","action.retry":"\u91CD\u8BD5","branch.title":"\u5207\u6362\u5206\u652F","branch.loading":"\u52A0\u8F7D\u4E2D","branch.empty":"\u8FD8\u6CA1\u6709\u672C\u5730\u5206\u652F","branch.unborn":"\u7A7A\u4ED3\u5E93","branch.current":"\u5F53\u524D","branch.worktree":"\u5DF2\u5728\u5176\u4ED6\u5DE5\u4F5C\u6811\u68C0\u51FA","branch.taken":"\u5176\u4ED6\u5DE5\u4F5C\u6811","branch.search":"\u641C\u7D22\u5206\u652F","branch.scope":"\u5207\u6362\u4F5C\u7528\u4E8E","branch.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","branch.worktreePrefix":"\u5DE5\u4F5C\u533A","branch.worktreeSep":"\uFF0C","branch.worktreeClean":"\u5DE5\u4F5C\u533A\u5E72\u51C0","branch.worktreeDirty":"\u5DE5\u4F5C\u533A\u6709\u672A\u63D0\u4EA4\u6539\u52A8","branch.worktreeFile":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeFiles":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeUntracked":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.worktreeUntrackedFiles":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.stashConflict":"\u6539\u52A8\u5DF2\u4FDD\u5B58\u5728 stash\uFF0C\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","branch.switchFailed":"\u5207\u6362\u5206\u652F\u5931\u8D25","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5DE6\u680F\u5BBD\u5EA6","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","detail.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u63D0\u4EA4\u8BE6\u60C5\u9AD8\u5EA6","detail.resizeHint":"\u62D6\u62FD\u6216 \u2191/\u2193 \u8C03\u6574\u9AD8\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","changes.title":"\u53D8\u66F4","changes.empty":"\u5DE5\u4F5C\u533A\u5E72\u51C0","changes.root":"\u6839\u76EE\u5F55","changes.jump":"\u5728\u6587\u4EF6\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00","changes.directory":"\u76EE\u5F55","changes.staged":"\u5DF2\u6682\u5B58","changes.filter":"\u8FC7\u6EE4\u6587\u4EF6","changes.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6","status.added":"\u65B0\u589E","status.modified":"\u4FEE\u6539","status.deleted":"\u5220\u9664","status.renamed":"\u91CD\u547D\u540D","status.copied":"\u590D\u5236","status.typechange":"\u7C7B\u578B\u53D8\u66F4","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u51B2\u7A81","history.title":"\u5386\u53F2","history.empty":"\u8FD8\u6CA1\u6709\u63D0\u4EA4","history.loading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u2026","history.loadMore":"\u52A0\u8F7D\u66F4\u591A","history.noMore":"\u5DF2\u5230\u672B\u5C3E","history.loaded":"\u5DF2\u52A0\u8F7D","history.total":"\u5171","history.detailLoading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u2026","history.search":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F","history.searching":"\u6B63\u5728\u641C\u7D22\u2026","history.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4EA4","history.col.graph":"\u56FE\u8868","history.col.subject":"\u63CF\u8FF0","history.col.time":"\u65E5\u671F","history.col.author":"\u4F5C\u8005","history.col.hash":"\u63D0\u4EA4","history.col.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5217\u5BBD","history.col.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5217\u5BBD\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","commit.menu.copyHash":"\u590D\u5236\u63D0\u4EA4\u54C8\u5E0C","commit.menu.copySubject":"\u590D\u5236\u63D0\u4EA4\u63CF\u8FF0","commit.menu.checkout":"\u68C0\u51FA\u6B64\u63D0\u4EA4","commit.menu.addTag":"\u65B0\u5EFA\u6807\u7B7E","commit.menu.createBranch":"\u65B0\u5EFA\u5206\u652F","commit.menu.cherryPick":"\u62E3\u9009\u6B64\u63D0\u4EA4","commit.menu.revert":"\u56DE\u9000\u6B64\u63D0\u4EA4","commit.menu.merge":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.menu.rebase":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.menu.reset":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.menu.disabled.hash":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","ref.menu.checkoutTag":"\u68C0\u51FA\u6B64\u6807\u7B7E","ref.menu.deleteTag":"\u5220\u9664\u6807\u7B7E\u2026","ref.menu.copyTag":"\u590D\u5236\u6807\u7B7E\u540D","ref.menu.checkoutBranch":"\u68C0\u51FA\u6B64\u5206\u652F","ref.menu.renameBranch":"\u91CD\u547D\u540D\u5206\u652F\u2026","ref.menu.deleteBranch":"\u5220\u9664\u5206\u652F\u2026","ref.menu.copyBranch":"\u590D\u5236\u5206\u652F\u540D","ref.menu.copyRemote":"\u590D\u5236\u8FDC\u7A0B\u5206\u652F\u540D","ref.menu.disabled.nextSlice":"\u5BBF\u4E3B\u80FD\u529B\u5C1A\u672A\u786E\u8BA4","ref.menu.disabled.currentBranch":"\u5DF2\u7ECF\u5728\u5F53\u524D\u5206\u652F","ref.menu.disabled.noHost":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","ref.menu.disabled.deleteCurrent":"\u4E0D\u80FD\u5220\u9664\u6B63\u5728\u68C0\u51FA\u7684\u5206\u652F","commit.action.addTag.title":"\u65B0\u5EFA\u6807\u7B7E","commit.action.createBranch.title":"\u65B0\u5EFA\u5206\u652F","commit.action.createBranch.hint":"\u53EA\u521B\u5EFA\u5F15\u7528\uFF0C\u4E0D\u4F1A\u5207\u6362\u5F53\u524D\u5DE5\u4F5C\u533A","commit.action.createBranch.checkout":"\u540C\u65F6\u68C0\u51FA","commit.action.createBranch.checkoutHint":"\u521B\u5EFA\u5206\u652F\u540E\u7ACB\u5373\u5207\u6362\u8FC7\u53BB\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.createBranch.submitCheckedOut":"\u65B0\u5EFA\u5E76\u68C0\u51FA","commit.action.checkout.title":"\u68C0\u51FA\u63D0\u4EA4","commit.action.checkout.hint":"\u8FDB\u5165\u6E38\u79BB HEAD\uFF0C\u4E0D\u521B\u5EFA\u5206\u652F\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.checkout.submit":"\u68C0\u51FA","commit.action.checkout.submitting":"\u68C0\u51FA\u4E2D\u2026","commit.action.cherryPick.title":"\u62E3\u9009\u63D0\u4EA4","commit.action.cherryPick.hint":"\u628A\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u5E94\u7528\u4E3A\u5F53\u524D\u5206\u652F\u7684\u65B0\u63D0\u4EA4\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.cherryPick.submit":"\u62E3\u9009","commit.action.cherryPick.submitting":"\u62E3\u9009\u4E2D\u2026","commit.action.revert.title":"\u56DE\u9000\u63D0\u4EA4","commit.action.revert.hint":"\u751F\u6210\u4E00\u4E2A\u53CD\u5411\u63D0\u4EA4\u6765\u62B5\u6D88\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.revert.submit":"\u56DE\u9000","commit.action.revert.submitting":"\u56DE\u9000\u4E2D\u2026","commit.action.merge.title":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.action.merge.hint":"\u628A\u6B64\u63D0\u4EA4\u5408\u5165\u5F53\u524D\u5206\u652F\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.merge.noFastForward":"\u5373\u4F7F\u53EF\u4EE5\u5FEB\u8FDB\u4E5F\u751F\u6210\u5408\u5E76\u63D0\u4EA4\uFF08--no-ff\uFF09","commit.action.merge.submit":"\u5408\u5165","commit.action.merge.submitting":"\u5408\u5165\u4E2D\u2026","commit.action.rebase.title":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.action.rebase.hint":"\u4F1A\u6539\u5199\u5F53\u524D\u5206\u652F\u5386\u53F2\uFF1A\u672C\u5206\u652F\u7684\u63D0\u4EA4\u4F1A\u9010\u4E2A\u91CD\u653E\u5230\u6B64\u63D0\u4EA4\u4E4B\u4E0A\uFF0C\u54C8\u5E0C\u5168\u90E8\u6539\u53D8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.rebase.submit":"\u53D8\u57FA","commit.action.rebase.submitting":"\u53D8\u57FA\u4E2D\u2026","commit.action.reset.title":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.action.reset.hint":"\u628A\u5F53\u524D\u5206\u652F\u6307\u5411\u8FD9\u4E2A\u63D0\u4EA4\u3002\u4E0D\u81EA\u52A8\u6682\u5B58\uFF0C\u4E5F\u4E0D\u6E05\u7406\u5DE5\u4F5C\u533A\uFF1B\u6E38\u79BB HEAD \u4E0A\u4E0D\u53EF\u7528\u3002","commit.action.reset.mode":"\u6A21\u5F0F","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF1B\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u539F\u6837\u4FDD\u7559\uFF0C\u539F\u6765\u7684\u6539\u52A8\u4ECD\u7559\u5728\u6682\u5B58\u533A\u3002","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF0C\u7D22\u5F15\u91CD\u7F6E\u4E3A\u76EE\u6807\u7684\u6811\uFF1B\u5DE5\u4F5C\u533A\u6587\u4EF6\u4E0D\u52A8\uFF0C\u539F\u6539\u52A8\u53D8\u56DE\u672A\u6682\u5B58\u3002","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD\u3001\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u90FD\u6362\u6210\u76EE\u6807\u7684\u6811\uFF0C\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u88AB\u4E22\u5F03\uFF1B\u76EE\u6807\u6811\u91CC\u5DF2\u6210\u53D7\u8DDF\u8E2A\u6587\u4EF6\u7684\u540C\u540D\u672A\u8DDF\u8E2A\u6587\u4EF6\u4E5F\u4F1A\u88AB\u8986\u76D6\u3002","commit.action.reset.detached":"\u6E38\u79BB HEAD \u4E0A\u6CA1\u6709\u53EF\u79FB\u52A8\u7684\u5206\u652F\uFF0C\u8BF7\u5148\u68C0\u51FA\u672C\u5730\u5206\u652F\u3002","commit.action.reset.branchLabel":"\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u786E\u8BA4","commit.action.reset.branchHint":"Hard \u4F1A\u4E22\u5F03\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u7684\u6539\u52A8\uFF0C\u8BF7\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u540E\u624D\u4F1A\u6267\u884C\u3002","commit.action.reset.submit":"\u91CD\u7F6E","commit.action.reset.submitting":"\u91CD\u7F6E\u4E2D\u2026","commit.action.noop":"\u5F53\u524D\u5206\u652F\u5DF2\u7ECF\u5305\u542B\u8FD9\u4E2A\u63D0\u4EA4\uFF0CHEAD \u6CA1\u6709\u53D8\u5316","commit.action.mainline":"\u4E3B\u7EBF\u7236","commit.action.mainlinePlaceholder":"\u8BF7\u9009\u62E9\u4E3B\u7EBF\u7236","commit.action.conflict":"\u52A8\u4F5C\u505C\u5728\u51B2\u7A81\uFF0C\u5DE5\u4F5C\u533A\u4FDD\u7559\u4E86\u672A\u5408\u5E76\u6587\u4EF6\uFF0C\u8BF7\u89E3\u51B3\u540E\u81EA\u884C\u7EE7\u7EED\u6216\u4E2D\u6B62","commit.action.empty":"\u6CA1\u6709\u53EF\u63D0\u4EA4\u7684\u6539\u52A8\uFF0C\u8FD9\u4E2A\u63D0\u4EA4\u5DF2\u8DF3\u8FC7","commit.action.stashConflict":"\u52A8\u4F5C\u5DF2\u5B8C\u6210\uFF0C\u4F46\u6539\u52A8\u4ECD\u7559\u5728 stash\uFF1A\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","commit.action.name":"\u540D\u79F0","commit.action.namePlaceholder.tag":"\u4F8B\u5982 v1.0.0","commit.action.namePlaceholder.branch":"\u4F8B\u5982 feat/login","commit.action.tagKind":"\u7C7B\u578B","commit.action.lightweight":"\u8F7B\u91CF","commit.action.annotated":"\u9644\u6CE8","commit.action.message":"\u8BF4\u660E","commit.action.submit":"\u521B\u5EFA","commit.action.submitting":"\u521B\u5EFA\u4E2D\u2026","commit.action.cancel":"\u53D6\u6D88","commit.action.error.hashIncomplete":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.error.nameRequired":"\u8BF7\u586B\u5199\u540D\u79F0","commit.action.error.nameShape":"\u540D\u79F0\u4E0D\u80FD\u542B\u7A7A\u683C\u3001\u4E0D\u80FD\u4EE5 - \u5F00\u5934\uFF0C\u4E5F\u4E0D\u80FD\u662F\u54C8\u5E0C\u6216\u4FEE\u8BA2\u8868\u8FBE\u5F0F","commit.action.error.nameRefs":"\u540D\u79F0\u4E0D\u80FD\u4EE5 refs/ \u5F00\u5934","commit.action.error.messageRequired":"\u9644\u6CE8\u6807\u7B7E\u9700\u8981\u586B\u5199\u8BF4\u660E","commit.action.error.mainlineRequired":"\u5FC5\u987B\u5148\u9009\u62E9\u4E3B\u7EBF\u7236\u624D\u80FD\u91CD\u653E\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4","commit.action.error.mainlineRange":"\u4E3B\u7EBF\u7236\u5FC5\u987B\u662F\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4\u771F\u5B9E\u5B58\u5728\u7684\u7236","commit.action.error.branchConfirm":"Hard \u9700\u8981\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u624D\u80FD\u6267\u884C","commit.action.error.branchMismatch":"\u8F93\u5165\u7684\u540D\u79F0\u4E0E\u5F53\u524D\u5206\u652F\u4E0D\u4E00\u81F4","commit.action.error.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","commit.action.error.sessionChanged":"\u4F1A\u8BDD\u5DF2\u5207\u6362\uFF0C\u8FD9\u6B21\u64CD\u4F5C\u5DF2\u53D6\u6D88\uFF1B\u8BF7\u5728\u65B0\u4F1A\u8BDD\u91CC\u91CD\u65B0\u6253\u5F00\u83DC\u5355","commit.action.error.branchCurrent":"\u4E0D\u80FD\u5220\u9664\u6B63\u5728\u68C0\u51FA\u7684\u5206\u652F","commit.action.error.refMissing":"\u627E\u4E0D\u5230\u8981\u64CD\u4F5C\u7684\u5F15\u7528\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5","ref.action.deleteTag.title":"\u5220\u9664\u6807\u7B7E","ref.action.deleteTag.hint":"\u5220\u9664\u540E\u8FD9\u4E2A\u6807\u7B7E\u540D\u5728\u672C\u4ED3\u5E93\u5C31\u4E0D\u5B58\u5728\u4E86\uFF1B\u5DF2\u7ECF\u63A8\u9001\u5230\u8FDC\u7AEF\u7684\u6807\u7B7E\u4E0D\u53D7\u5F71\u54CD\uFF0C\u9700\u8981\u53E6\u884C\u5220\u9664\u3002","ref.action.deleteTag.submit":"\u5220\u9664\u6807\u7B7E","ref.action.deleteTag.submitting":"\u5220\u9664\u4E2D\u2026","ref.action.renameBranch.title":"\u91CD\u547D\u540D\u5206\u652F","ref.action.renameBranch.hint":"\u53EA\u6539\u672C\u5730\u5206\u652F\u540D\uFF0C\u63D0\u4EA4\u4E0E\u5DE5\u4F5C\u533A\u90FD\u4E0D\u52A8\u3002","ref.action.renameBranch.label":"\u65B0\u540D\u79F0","ref.action.renameBranch.placeholder":"\u4F8B\u5982 feat/login","ref.action.renameBranch.submit":"\u91CD\u547D\u540D","ref.action.renameBranch.submitting":"\u91CD\u547D\u540D\u4E2D\u2026","ref.action.deleteBranch.title":"\u5220\u9664\u5206\u652F","ref.action.deleteBranch.hint":"\u53EA\u5220\u6389\u5206\u652F\u540D\u3002\u5206\u652F\u4E0A\u6709\u8FD8\u6CA1\u5E76\u5165\u5F53\u524D\u5206\u652F\u6216\u4E0A\u6E38\u7684\u63D0\u4EA4\u65F6\uFF0CGit \u4F1A\u62D2\u7EDD\u5220\u9664\uFF1B\u5DF2\u5E76\u5165\u7684\u63D0\u4EA4\u4ECD\u80FD\u4ECE\u522B\u7684\u5206\u652F\u627E\u56DE\u3002","ref.action.deleteBranch.submit":"\u5220\u9664\u5206\u652F","ref.action.deleteBranch.submitting":"\u5220\u9664\u4E2D\u2026","uncommitted.title":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.label":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.hint":"\u67E5\u770B\u5DE5\u4F5C\u533A\u53D8\u66F4","uncommitted.files":"\u4E2A\u6587\u4EF6","detail.title":"\u63D0\u4EA4\u8BE6\u60C5","detail.parents":"\u7236\u63D0\u4EA4","detail.noParents":"\u6839\u63D0\u4EA4","detail.files":"\u53D8\u66F4\u6587\u4EF6","detail.noFiles":"\u6CA1\u6709\u6587\u4EF6\u53D8\u66F4","detail.body":"\u63D0\u4EA4\u8BF4\u660E","detail.failed":"\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u5931\u8D25","detail.empty":"\u9009\u62E9\u4E00\u4E2A\u63D0\u4EA4\u67E5\u770B\u8BE6\u60C5","compare.action":"\u4E0E HEAD \u5BF9\u6BD4","compare.hint":"\u5728\u8BC4\u5BA1\u89C6\u56FE\u91CC\u5BF9\u6BD4\u8FD9\u4E2A\u63D0\u4EA4\u4E0E HEAD","review.action":"\u8BC4\u5BA1","review.hint":"\u8BC4\u5BA1\u6B64\u63D0\u4EA4\u7684\u6539\u52A8","reference.action":"\u5F15\u7528","reference.hint":"\u628A\u8FD9\u4E2A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","reference.disabled.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","reference.disabled.noComposer":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","reference.disabled.busy":"\u8F93\u5165\u6846\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u8BD5","reference.disabled.noSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","reference.failed":"\u65E0\u6CD5\u628A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","preview.revision":"\u8BE5\u63D0\u4EA4\u65F6\u7684\u7248\u672C","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u8BE5\u63D0\u4EA4\u7684\u7248\u672C\u2026","preview.unavailable":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u6587\u4EF6\u9884\u89C8","preview.binary":"\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.submodule":"\u5B50\u6A21\u5757\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.tooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u9884\u89C8","preview.notFound":"\u8BE5\u63D0\u4EA4\u4E2D\u627E\u4E0D\u5230\u6B64\u6587\u4EF6","preview.deleted":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.truncated":"\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 40 \u884C","preview.empty":"\uFF08\u7A7A\u6587\u4EF6\uFF09"},Nn={"tab.label":"Git","view.title":"Git","head.refresh":"Refresh","head.changes":"Changes","head.commits":"Commits","head.branches":"Branches","head.detached":"detached HEAD","head.ahead":"ahead","head.behind":"behind","workspace.title":"Switch workspace","workspace.search":"Search workspaces","workspace.empty":"No matching workspace","workspace.none":"No workspace registered yet","workspace.failed":"Could not switch workspace","state.noSession.title":"Select a conversation first","state.noSession.description":"The Git panel opens here once a conversation is selected.","state.noService.title":"Git service unavailable","state.noService.description":"The host did not mount the gitExplorer service. Check that the dsh-git-explorer host half is loaded.","state.loading":"Reading repository\u2026","state.failed.title":"Could not read the repository","state.notRepository.title":"This directory is not a Git repository","state.notRepository.description":"Initialize a repository in the session working directory, then retry.","state.emptyRepository.title":"Empty repository","state.emptyRepository.description":"There are no commits yet. Staged files will show up here.","action.retry":"Retry","branch.title":"Switch branch","branch.loading":"Loading","branch.empty":"No local branches","branch.unborn":"Empty repository","branch.current":"current","branch.worktree":"Checked out in another worktree","branch.taken":"Other worktree","branch.search":"Search branches","branch.scope":"Switch applies to","branch.noMatch":"No matching branch","branch.worktreePrefix":"Working tree","branch.worktreeSep":", ","branch.worktreeClean":"Working tree clean","branch.worktreeDirty":"Uncommitted changes in the working tree","branch.worktreeFile":"file changed","branch.worktreeFiles":"files changed","branch.worktreeUntracked":"untracked file","branch.worktreeUntrackedFiles":"untracked files","branch.stashConflict":"Changes are kept in the stash; applying them back hit a conflict","branch.switchFailed":"Could not switch branch","pane.resize":"Drag or use arrow keys to resize the left column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","detail.resize":"Drag or use arrow keys to resize the commit detail","detail.resizeHint":"Drag or \u2191/\u2193 to resize; double-click or Delete to reset","changes.title":"Changes","changes.empty":"Working tree clean","changes.root":"root","changes.jump":"Open in file explorer","changes.directory":"Directory","changes.staged":"Staged","changes.filter":"Filter files","changes.noMatch":"No matching file","status.added":"Added","status.modified":"Modified","status.deleted":"Deleted","status.renamed":"Renamed","status.copied":"Copied","status.typechange":"Type changed","status.untracked":"Untracked","status.conflicted":"Conflicted","history.title":"History","history.empty":"No commits yet","history.loading":"Loading commits\u2026","history.loadMore":"Load more","history.noMore":"End of history","history.loaded":"Loaded","history.total":"of","history.detailLoading":"Loading commit\u2026","history.search":"Search commit messages","history.searching":"Searching\u2026","history.noMatch":"No matching commit","history.col.graph":"Graph","history.col.subject":"Subject","history.col.time":"Date","history.col.author":"Author","history.col.hash":"Commit","history.col.resize":"Drag or use arrow keys to resize the column","history.col.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","commit.menu.copyHash":"Copy commit hash","commit.menu.copySubject":"Copy commit subject","commit.menu.checkout":"Check out this commit","commit.menu.addTag":"New tag","commit.menu.createBranch":"New branch","commit.menu.cherryPick":"Cherry-pick this commit","commit.menu.revert":"Revert this commit","commit.menu.merge":"Merge into current branch","commit.menu.rebase":"Rebase current branch on this commit","commit.menu.reset":"Reset current branch to this commit","commit.menu.disabled.hash":"Incomplete commit hash","ref.menu.checkoutTag":"Check out this tag","ref.menu.deleteTag":"Delete tag\u2026","ref.menu.copyTag":"Copy tag name","ref.menu.checkoutBranch":"Check out this branch","ref.menu.renameBranch":"Rename branch\u2026","ref.menu.deleteBranch":"Delete branch\u2026","ref.menu.copyBranch":"Copy branch name","ref.menu.copyRemote":"Copy remote branch name","ref.menu.disabled.nextSlice":"Host capability not confirmed yet","ref.menu.disabled.currentBranch":"Already on this branch","ref.menu.disabled.noHost":"This host does not support write actions","ref.menu.disabled.deleteCurrent":"Cannot delete the branch that is checked out","commit.action.addTag.title":"New tag","commit.action.createBranch.title":"New branch","commit.action.createBranch.hint":"Creates the ref only; the working tree stays where it is","commit.action.createBranch.checkout":"Check out too","commit.action.createBranch.checkoutHint":"Switches to the new branch right away; uncommitted changes are stashed and restored","commit.action.createBranch.submitCheckedOut":"Create and check out","commit.action.checkout.title":"Check out commit","commit.action.checkout.hint":"Detaches HEAD without creating a branch; uncommitted changes are stashed and restored","commit.action.checkout.submit":"Check out","commit.action.checkout.submitting":"Checking out\u2026","commit.action.cherryPick.title":"Cherry-pick commit","commit.action.cherryPick.hint":"Applies this commit's change as a new commit on the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.cherryPick.submit":"Cherry-pick","commit.action.cherryPick.submitting":"Cherry-picking\u2026","commit.action.revert.title":"Revert commit","commit.action.revert.hint":"Creates an inverse commit that cancels this commit's change. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.revert.submit":"Revert","commit.action.revert.submitting":"Reverting\u2026","commit.action.merge.title":"Merge into current branch","commit.action.merge.hint":"Merges this commit into the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.merge.noFastForward":"Create a merge commit even when a fast-forward is possible (--no-ff)","commit.action.merge.submit":"Merge","commit.action.merge.submitting":"Merging\u2026","commit.action.rebase.title":"Rebase current branch on this commit","commit.action.rebase.hint":"Rewrites the current branch's history: its commits are replayed on top of this one and every hash changes. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.rebase.submit":"Rebase","commit.action.rebase.submitting":"Rebasing\u2026","commit.action.reset.title":"Reset current branch to this commit","commit.action.reset.hint":"Points the current branch at this commit. Nothing is stashed and the worktree is not cleaned; unavailable on a detached HEAD.","commit.action.reset.mode":"Mode","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD moves to the target; the index and the worktree stay as they are, so the earlier changes remain staged.","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD moves and the index is reset to the target tree; worktree files stay untouched and the earlier changes become unstaged.","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD, the index and the worktree all become the target tree; uncommitted work is discarded, and an untracked file that the target tree tracks is overwritten.","commit.action.reset.detached":"A detached HEAD has no branch to move; check out a local branch first.","commit.action.reset.branchLabel":"Type the current branch name to confirm","commit.action.reset.branchHint":"Hard discards the index and worktree changes; it runs only after the current branch name is typed in.","commit.action.reset.submit":"Reset","commit.action.reset.submitting":"Resetting\u2026","commit.action.noop":"The current branch already contains this commit; HEAD did not move","commit.action.mainline":"Mainline parent","commit.action.mainlinePlaceholder":"Choose the mainline parent","commit.action.conflict":"Stopped on a conflict; the unmerged files stay in the working tree. Resolve them and continue or abort yourself","commit.action.empty":"Nothing to commit; this commit was skipped","commit.action.stashConflict":"The action ran, but the changes stayed in the stash: applying them back hit a conflict","commit.action.name":"Name","commit.action.namePlaceholder.tag":"e.g. v1.0.0","commit.action.namePlaceholder.branch":"e.g. feat/login","commit.action.tagKind":"Kind","commit.action.lightweight":"Lightweight","commit.action.annotated":"Annotated","commit.action.message":"Message","commit.action.submit":"Create","commit.action.submitting":"Creating\u2026","commit.action.cancel":"Cancel","commit.action.error.hashIncomplete":"The commit hash is incomplete","commit.action.error.nameRequired":"Enter a name","commit.action.error.nameShape":"A name cannot contain spaces, start with a dash, or be a hash or revision","commit.action.error.nameRefs":"A name cannot start with refs/","commit.action.error.messageRequired":"An annotated tag needs a message","commit.action.error.mainlineRequired":"Choose a mainline parent before replaying this merge commit","commit.action.error.mainlineRange":"The mainline parent must be a real parent of this merge commit","commit.action.error.branchConfirm":"A hard reset needs the current branch name typed in","commit.action.error.branchMismatch":"The typed name does not match the current branch","commit.action.error.noService":"This host does not support write actions","commit.action.error.sessionChanged":"The conversation changed, so this action was cancelled; reopen the menu in the new one","commit.action.error.branchCurrent":"Cannot delete the branch that is checked out","commit.action.error.refMissing":"That ref could not be found; refresh and try again","ref.action.deleteTag.title":"Delete tag","ref.action.deleteTag.hint":"The tag name disappears from this repository. Tags already pushed to a remote are not touched; delete those separately.","ref.action.deleteTag.submit":"Delete tag","ref.action.deleteTag.submitting":"Deleting\u2026","ref.action.renameBranch.title":"Rename branch","ref.action.renameBranch.hint":"Changes the local branch name only; commits and the working tree stay as they are.","ref.action.renameBranch.label":"New name","ref.action.renameBranch.placeholder":"e.g. feat/login","ref.action.renameBranch.submit":"Rename","ref.action.renameBranch.submitting":"Renaming\u2026","ref.action.deleteBranch.title":"Delete branch","ref.action.deleteBranch.hint":"Removes the branch name only. Git refuses a branch with commits that are not merged into the current branch or its upstream; merged commits stay reachable from elsewhere.","ref.action.deleteBranch.submit":"Delete branch","ref.action.deleteBranch.submitting":"Deleting\u2026","uncommitted.title":"Uncommitted Changes","uncommitted.label":"Uncommitted changes","uncommitted.hint":"View working tree changes","uncommitted.files":"files","detail.title":"Commit","detail.parents":"Parents","detail.noParents":"Root commit","detail.files":"Changed files","detail.noFiles":"No file changes","detail.body":"Message","detail.failed":"Could not load the commit","detail.empty":"Select a commit to see its detail","compare.action":"Compare to HEAD","compare.hint":"Compare this commit against HEAD in the review view","review.action":"Review","review.hint":"Review this commit's changes","reference.action":"Reference","reference.hint":"Insert this commit into the composer","reference.disabled.noSession":"No session to insert into","reference.disabled.noComposer":"This host has no composer to insert into","reference.disabled.busy":"The composer is sending; try again in a moment","reference.disabled.noSource":"The reference source is not registered, so the chip could not be sent","reference.failed":"Could not insert the commit into the composer","preview.revision":"version at this commit","preview.loading":"Reading this commit's version\u2026","preview.unavailable":"Preview unavailable","preview.noService":"This host does not provide file previews","preview.binary":"Binary file, no preview","preview.submodule":"Submodule, no preview","preview.tooLarge":"File too large to preview","preview.notFound":"File not found in this commit","preview.deleted":"This commit deleted the file; showing the first parent","preview.truncated":"Truncated to the first 40 lines","preview.empty":"(empty file)"};var Bn=require("react"),Gn=14,ki="--dsh-content-font-size",Dn=Gn;function Ci(e,t){return Math.max(e,Math.round(e*t/Gn))}function Ri(e,t){if(e===void 0)return t;let n=Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:t}function On(){return typeof document>"u"||document.body===null?Dn:Ri(document.body.style.getPropertyValue(ki),Dn)}var Ut=On(),Xt=new Set;function Fn(){return Ut}function Si(e){return Xt.add(e),()=>{Xt.delete(e)}}function Ti(e){if(e!==Ut){Ut=e;for(let t of[...Xt])t()}}function Wn(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function Mi(e){if(e===null||typeof e!="object")return;let t=e.fontSizes;if(t===null||typeof t!="object")return;let n=t.text;return typeof n=="number"&&Number.isFinite(n)&&n>0?n:void 0}function Ei(e){try{let t=e.get?.("theme");if(Wn(t))return t}catch{}try{let t=e.theme;if(Wn(t))return t}catch{}}function _n(e){let t=e.inject;if(typeof t!="function")return()=>{};let n,r;try{let o=t.call(e,["theme"],i=>{let s=Ei(i);if(s===void 0)return;let c=()=>{try{let h=Mi(s.getTheme());Ti(h??On())}catch{}};c();let u=i.on?.("theme/change",c);if(typeof u!="function")return;let m=u;return n=m,m});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{n?.(),r?.()}}function zn(e){let t=(0,Bn.useSyncExternalStore)(Si,Fn,Fn);return Ci(e,t)}var Jt="conversation.view",De="git-explorer";var Yt="conversation.session.header.actions",Kn="git-branch";var at="git-explorer",$n="gitExplorer";var q=require("react");var Vn=Object.freeze([]);function qn(e,t){let n=t.trim();if(n==="")return e.map(o=>({branch:o,ranges:Vn}));let r=[];return e.forEach((o,i)=>{let s=Ai(o.name,n);s!==void 0&&r.push({match:{branch:o,ranges:Pi(s)},order:i,run:Hi(s)})}),r.sort((o,i)=>i.run-o.run||o.order-i.order),r.map(o=>o.match)}function Qt(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(n!==void 0&&Zt(n.branch))return t}return-1}function jn(e,t,n){if(e.length===0)return-1;if(n===0)return t;if(t<0)return Qt(e);for(let r=t+n;r>=0&&r<e.length;r+=n){let o=e[r];if(o!==void 0&&Zt(o.branch))return r}return t}function Un(e,t){if(t<0)return;let n=e[t];if(!(n===void 0||!Zt(n.branch)))return n.branch}function Zt(e){return e.worktreePath===void 0}function Ai(e,t){let n=[],r=0;for(let o=0;o<t.length;o+=1){let i=t.charAt(o).toLowerCase(),s=-1;for(let c=r;c<e.length;c+=1)if(e.charAt(c).toLowerCase()===i){s=c;break}if(s===-1)return;n.push(s),r=s+1}return n}function Pi(e){let t=e[0];if(t===void 0)return Vn;let n=[],r=t,o=t+1;for(let i=1;i<e.length;i+=1){let s=e[i];if(s!==void 0){if(s===o){o=s+1;continue}n.push([r,o]),r=s,o=s+1}}return n.push([r,o]),n}function Hi(e){let t=0,n=0,r=-2;for(let o of e)n=o===r+1?n+1:1,r=o,n>t&&(t=n);return t}function Xn(e){let t=n=>(r,o)=>e(n,{args:{request:r}},o);return{snapshot:t("snapshot"),query:t("query"),commit:t("commit"),branches:t("branches"),switchBranch:t("switchBranch"),show:t("show"),run:t("run")}}var st="0".repeat(40);function He(e){if(e===null||typeof e!="object")return{ok:!1,message:"malformed remote response"};let t=e;if(t.ok!==!0){let r=t.error;return{ok:!1,message:typeof r?.message=="string"&&r.message!==""?r.message:typeof r?.code=="string"?r.code:"request failed"}}let n=t.value;return n!==null&&typeof n=="object"&&typeof n.ok=="boolean"?{ok:!0,result:n}:{ok:!0,result:t}}function Fe(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e!==null&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message!=="")return t.message;if(typeof t.code=="string")return t.code}return"unknown error"}var kt="service-unavailable",Li=Object.freeze({status:"idle",revision:0,sessionId:null}),en;function Ii(e){let t=Li,n=-1,r=0,o=new Set,i=m=>{t=m;for(let h of[...o])h()},s=m=>t.sessionId===m&&t.status==="ready"&&t.error===void 0&&t.list!==void 0&&n===t.revision;return{subscribe(m){return o.add(m),()=>{o.delete(m)}},getSnapshot:()=>t,load:async m=>{if(s(m))return;let h=e(),b=++r,a=t.revision,g=t.sessionId===m;i({status:"loading",...g&&t.list!==void 0?{list:t.list}:{},revision:a,sessionId:m});let v=()=>b!==r||t.revision!==a;if(typeof h?.branches!="function"){if(v())return;i({status:"error",error:kt,revision:a,sessionId:m});return}try{let W=await h.branches({sessionId:m});if(v())return;let I=He(W);if(!I.ok){i({status:"error",error:I.message,revision:a,sessionId:m});return}if(I.result.ok===!1){i({status:"error",error:I.result.error.message,revision:a,sessionId:m});return}n=a,i({status:"ready",list:I.result.list,revision:a,sessionId:m})}catch(W){if(v())return;i({status:"error",error:Fe(W),revision:a,sessionId:m})}},switchTo:async(m,h)=>{let b=()=>t.sessionId!==m,a=e();if(typeof a?.switchBranch!="function")return b()||i({...t,error:kt}),{switched:!1};try{let g=await a.switchBranch({sessionId:m,name:h}),v=He(g),W=v.ok?v.result.ok===!1?v.result.error.message:void 0:v.message;if(W!==void 0)return b()||i({...t,error:W}),{switched:!1};if(b())return{switched:!0};let I=v.ok&&v.result.ok===!0?v.result:void 0,A=I===void 0?h:I.branch,T=t.list;return i({status:T===void 0?t.status:"ready",...T===void 0?{}:{list:{...T,detached:!1,headHash:null,branches:T.branches.map(S=>({...S,current:S.name===A}))}},revision:t.revision+1,sessionId:m}),I===void 0||I.stash===void 0?{switched:!0}:{switched:!0,stash:I.stash}}catch(g){return b()||i({...t,error:Fe(g)}),{switched:!1}}},bump(){i({...t,revision:t.revision+1})}}}function Ni(e){return en=Ii(e),en}var Jn=Ni;function Yn(){return en}var Ve=require("react"),Di=Object.freeze({}),Ct=null,tn;function Zn(e){Ct=e}function qe(){if(tn!=null)return tn;if(Ct===null)return Di;let e=Qn(Ct,"@deepseek-ai/dsh-client-ui-primitives"),t=Qn(Ct,"react-dom"),n=e?.IconBranchOutlineRegular,r=e?.IconChevronDownOutlineRegular,o=e?.useAnchoredPosition,i=e?.useDismissOnOutsidePointer,s=t?.createPortal,c=e?.Menu;return{...typeof n=="function"?{IconBranch:n}:{},...typeof r=="function"?{IconChevron:r}:{},...typeof o=="function"?{useAnchoredPosition:o}:{},...typeof i=="function"?{useDismissOnOutsidePointer:i}:{},...typeof s=="function"?{createPortal:s}:{},...typeof c=="function"?{Menu:c}:{}}}function Qn(e,t){try{let n=e(t);return n===null||typeof n!="object"&&typeof n!="function"?void 0:n}catch{return}}var er={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1},tr=e=>(0,Ve.createElement)("svg",{...er,className:e.className},(0,Ve.createElement)("circle",{key:"root",cx:4.5,cy:3.6,r:1.6}),(0,Ve.createElement)("circle",{key:"tip",cx:11.5,cy:6.2,r:1.6}),(0,Ve.createElement)("circle",{key:"base",cx:4.5,cy:12.4,r:1.6}),(0,Ve.createElement)("path",{key:"trunk",d:"M4.5 5.2v5.6"}),(0,Ve.createElement)("path",{key:"fork",d:"M11.5 7.8c0 2.4-2.6 2.4-5.4 3"})),nr=e=>(0,Ve.createElement)("svg",{...er,width:12,height:12,viewBox:"0 0 12 12",className:e.className},(0,Ve.createElement)("path",{key:"chevron",d:"M3 4.75 6 7.75l3-3"}));var U=require("react/jsx-runtime"),rr=320,Fi="min(420px, 100vw - 32px)",or=5,Rt=8;function Wi(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,side:"bottom",align:"end",gap:or,margin:Rt})??void 0:Bi(t,n)}function Bi(e,t){let[n,r]=(0,q.useState)(void 0);return(0,q.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let s=i.getBoundingClientRect(),c=Math.min(rr,Math.max(160,window.innerWidth-Rt*2)),u=Math.min(Math.max(s.right-c,Rt),window.innerWidth-c-Rt);r({left:u,top:s.bottom+or,width:c})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function Gi(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}Oi(t,n,o,i)}function Oi(e,t,n,r){(0,q.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[n,r,e,t])}function _i(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[s,c]=o;s>r&&n.push((0,U.jsx)("span",{children:e.slice(r,s)},`plain-${i}`)),n.push((0,U.jsx)("span",{className:"gx-branch-match",children:e.slice(s,c)},`hit-${i}`)),r=c}),r<e.length&&n.push((0,U.jsx)("span",{children:e.slice(r)},"tail")),n}function zi(e){let t=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t<0?{parent:"",name:e}:{parent:e.slice(0,t+1),name:e.slice(t+1)}}function Ki(e,t){if(!e.dirty)return{additions:0,deletions:0,dot:!1,description:t("branch.worktreeClean")};let n=[];e.additions>0&&n.push(`+${e.additions}`),e.deletions>0&&n.push(`\u2212${e.deletions}`);let r=[];if(e.trackedFiles>0){let i=e.trackedFiles===1?t("branch.worktreeFile"):t("branch.worktreeFiles");r.push(`${e.trackedFiles} ${i}`)}if(e.untrackedFiles>0){let i=e.untrackedFiles===1?t("branch.worktreeUntracked"):t("branch.worktreeUntrackedFiles");r.push(`${e.untrackedFiles} ${i}`)}let o=n.length===0?t("branch.worktreeDirty"):`${t("branch.worktreePrefix")} ${n.join(" ")}`;return{additions:e.additions,deletions:e.deletions,dot:n.length===0,description:[o,...r].join(t("branch.worktreeSep"))}}function ir({store:e,t}){function n({sessionId:r}){let o=(0,q.useSyncExternalStore)(e.subscribe,e.getSnapshot),[i,s]=(0,q.useState)(!1),[c,u]=(0,q.useState)(""),[m,h]=(0,q.useState)(-1),[b,a]=(0,q.useState)(null),[g,v]=(0,q.useState)(null),W=(0,q.useRef)(r);W.current=r;let I=(0,q.useRef)(null),A=(0,q.useRef)(null),T=(0,q.useRef)(null),S=(0,q.useRef)(null),D=(0,q.useRef)(null),de=(0,q.useRef)(!1),Z=(0,q.useId)(),z=(0,q.useId)(),ee=qe(),ae=ee.createPortal!==void 0,K=ee.IconBranch??tr,w=ee.IconChevron??nr,f=o.list,J=f===void 0?void 0:zi(f.root),H=(0,q.useMemo)(()=>qn(f?.branches??[],c),[f,c]),$=(0,q.useCallback)(()=>{s(!1),u(""),v(null)},[]),B=(0,q.useCallback)(()=>{de.current=!0,$(),A.current?.focus({preventScroll:!0})},[$]),E=(0,q.useCallback)(()=>{de.current=!0,$()},[$]);(0,q.useEffect)(()=>{$(),a(null),r!==void 0&&e.load(r)},[e,r,$]),(0,q.useLayoutEffect)(()=>{i&&S.current?.focus({preventScroll:!0})},[i]),(0,q.useLayoutEffect)(()=>{if(i||!de.current)return;de.current=!1;let O=document.activeElement;(O===null||O===document.body||O===A.current||I.current?.contains(O)===!0)&&A.current?.focus({preventScroll:!0})},[i]),(0,q.useEffect)(()=>{h(Qt(H))},[H]),(0,q.useEffect)(()=>{D.current?.scrollIntoView?.({block:"nearest"})},[m,H]),(0,q.useEffect)(()=>{if(!i)return;let O=we=>{we.key!=="Escape"||we.isComposing||(we.preventDefault(),B())};return document.addEventListener("keydown",O),()=>document.removeEventListener("keydown",O)},[i,B]);let V=Wi(ee,i,A,T);Gi(ee,I,T,ae,i,E);let G=()=>{if(i){$();return}s(!0),r!==void 0&&e.load(r)},_=()=>{r!==void 0&&e.load(r)},j=async O=>{if(b!==null||O.worktreePath!==void 0)return;if(O.current){B();return}if(r===void 0)return;a(O.name);let we=await e.switchTo(r,O.name);if(W.current===r&&(a(null),!!we.switched)){if(e.load(r),we.stash?.conflict===!0){v(we.stash);return}B()}},te=()=>{let O=Un(H,m);O!==void 0&&j(O)},M=O=>{if(!(O.metaKey||O.ctrlKey||O.altKey)&&!O.nativeEvent.isComposing){if(O.key==="ArrowDown"||O.key==="ArrowUp"){O.preventDefault();let we=O.key==="ArrowDown"?1:-1;h(ge=>jn(H,ge,we));return}O.key==="Enter"&&(O.preventDefault(),te())}};if(r===void 0)return null;let me=f?.branches.find(O=>O.current)?.name,se=f===void 0?t("branch.loading"):f.detached?f.headHash??t("head.detached"):me??t("branch.unborn");if(!i&&f?.isRepository!==!0)return null;let ye=`${t("head.detached")} ${f?.headHash??""}`.trim(),We=f?.detached===!0?ye:se,Le=f?.isRepository===!0?f.worktree:void 0,ve=Le===void 0?void 0:Ki(Le,t),$e=t("branch.worktreeSep"),Pe=ve===void 0?We:ve.description,Be=ve===void 0||Le?.dirty!==!0?`${t("branch.title")}: ${We}`:`${t("branch.title")}: ${We}${$e}${ve.description}`,Ye=o.error===kt?t("state.noService.title"):o.error,Qe=(0,U.jsxs)("div",{ref:T,id:z,className:"gx-branch-panel","data-testid":"gx-branch-panel",role:"dialog","aria-label":t("branch.title"),style:{width:rr,maxWidth:Fi,...V},children:[g?.conflict===!0?(0,U.jsxs)("div",{className:"gx-branch-warning","data-testid":"gx-branch-stash-warning",role:"alert",children:[(0,U.jsx)("span",{className:"gx-branch-warning-text",children:t("branch.stashConflict")}),g.message===void 0||g.message===""?null:(0,U.jsx)("span",{className:"gx-branch-warning-detail",children:g.message})]}):null,f===void 0||J===void 0?null:(0,U.jsxs)("div",{className:"gx-branch-scope","data-testid":"gx-branch-scope",title:f.root,children:[(0,U.jsx)("span",{className:"gx-branch-scope-label",children:t("branch.scope")}),(0,U.jsxs)("span",{className:"gx-branch-scope-path",children:[(0,U.jsx)("span",{className:"gx-branch-scope-parent",children:J.parent}),(0,U.jsx)("span",{className:"gx-branch-scope-name",children:J.name})]})]}),(0,U.jsx)("input",{ref:S,type:"text",className:"gx-branch-search","data-testid":"gx-branch-search",value:c,placeholder:t("branch.search"),"aria-label":t("branch.search"),role:"combobox","aria-haspopup":"listbox","aria-expanded":"true","aria-autocomplete":"list","aria-controls":f===void 0?void 0:Z,"aria-activedescendant":m>=0&&f!==void 0?`${Z}-option-${m}`:void 0,autoComplete:"off",autoFocus:!0,spellCheck:!1,onChange:O=>u(O.target.value),onKeyDown:M}),Ye!==void 0?(0,U.jsxs)("div",{className:"gx-branch-error","data-testid":"gx-branch-error",role:"alert",children:[(0,U.jsx)("span",{className:"gx-branch-error-text",children:Ye}),(0,U.jsx)("button",{type:"button",className:"gx-branch-retry",onClick:_,children:t("action.retry")})]}):null,o.status==="loading"&&f===void 0?(0,U.jsx)("div",{className:"gx-branch-hint",children:t("branch.loading")}):null,f!==void 0?(0,U.jsxs)("div",{className:"gx-branch-list",id:Z,role:"listbox","aria-label":t("branch.title"),children:[f.branches.length===0?(0,U.jsx)("div",{className:"gx-branch-hint",children:t("branch.empty")}):null,f.branches.length>0&&H.length===0?(0,U.jsx)("div",{className:"gx-branch-nomatch","data-testid":"gx-branch-no-match",children:t("branch.noMatch")}):null,H.map((O,we)=>{let ge=O.branch,fe=we===m;return(0,U.jsxs)("button",{ref:fe?D:void 0,type:"button",role:"option",id:`${Z}-option-${we}`,"aria-selected":fe,"data-active":fe?"true":void 0,className:"gx-branch-row","data-testid":`gx-branch-row-${ge.name}`,"data-current":ge.current?"true":void 0,"aria-current":ge.current?"true":void 0,title:ge.worktreePath===void 0?ge.name:`${ge.name} ${t("branch.worktree")}: ${ge.worktreePath}`,disabled:b!==null||ge.worktreePath!==void 0,onClick:()=>{j(ge)},children:[(0,U.jsx)("span",{className:"gx-branch-row-name",children:_i(ge.name,O.ranges)}),ge.worktreePath===void 0?null:(0,U.jsx)("span",{className:"gx-branch-taken","data-testid":"gx-branch-row-taken",children:t("branch.taken")}),ge.current?(0,U.jsx)("span",{className:"gx-branch-tag",children:t("branch.current")}):null]},ge.name)})]}):null]});return(0,U.jsxs)("div",{className:"gx-branch-action",ref:I,children:[(0,U.jsxs)("button",{ref:A,type:"button",className:"gx-branch-trigger","data-testid":"gx-branch-trigger","aria-label":Be,"aria-haspopup":"dialog","aria-expanded":i,"aria-controls":i?z:void 0,title:Pe,onClick:G,children:[(0,U.jsx)(K,{className:"gx-branch-icon"}),(0,U.jsx)("span",{className:"gx-branch-name",title:We,children:se}),ve===void 0||Le?.dirty!==!0?null:(0,U.jsxs)("span",{className:"gx-branch-dirty","data-testid":"gx-branch-dirty","aria-hidden":"true",title:ve.dot?t("branch.worktreeDirty"):void 0,children:[ve.additions>0?(0,U.jsxs)("span",{className:"gx-branch-add",children:["+",ve.additions]}):null,ve.deletions>0?(0,U.jsxs)("span",{className:"gx-branch-del",children:["\u2212",ve.deletions]}):null,ve.dot?(0,U.jsx)("span",{className:"gx-branch-dot",children:"\u2022"}):null]}),(0,U.jsx)(w,{className:"gx-branch-chevron"})]}),i?ee.createPortal===void 0?Qe:ee.createPortal(Qe,document.body):null]})}return n}function ar(e){let t=Math.max(0,e.scrollTop),n=Math.max(0,e.viewport),r=Math.max(0,e.height),o=Math.max(0,e.top);return o<t?o:o+r>t+n?Math.max(0,o+r-n):t}function St(e,t){let n=t>0?t:1;return Math.max(1,Math.floor(Math.max(0,e)/2/n))}function Tt(e){if(e.composing||e.alt||e.ctrl||e.meta||e.shift)return null;switch(e.key){case"ArrowDown":return"down";case"ArrowUp":return"up";case"Home":return"first";case"End":return"last";case"PageDown":return"pageDown";case"PageUp":return"pageUp";case"Enter":return"activate";default:return null}}function Mt(e,t,n,r=10){if(n<=0)return;let o=n-1,i=Math.max(1,Math.floor(r));switch(t){case"down":return e===void 0?0:Math.min(e+1,o);case"up":return e===void 0?o:Math.max(e-1,0);case"first":return 0;case"last":return o;case"pageDown":return Math.min(e===void 0?i:e+i,o);case"pageUp":return Math.max(e===void 0?o-i:e-i,0);default:return e===void 0?0:Math.min(Math.max(e,0),o)}}function sr(e,t,n){return e===void 0||t<=0?!1:e>=t-Math.max(1,Math.trunc(n))}var $i={added:"A",modified:"M",deleted:"D",renamed:"R",copied:"C",typechange:"T",untracked:"U",conflicted:"!"};function tt(e){return $i[e]}var cr={modified:1,typechange:2,deleted:3,added:4,copied:5,renamed:6,untracked:7,conflicted:8};function Vi(e,t){return(cr[e]??0)>=(cr[t]??0)?e:t}function lr(e){if(e==="??")return"untracked";let t=e[0]??".",n=e[1]??".";return t==="U"||n==="U"?"conflicted":t==="R"||n==="R"?"renamed":t==="C"||n==="C"?"copied":t==="A"||n==="A"?"added":t==="D"||n==="D"?"deleted":t==="T"||n==="T"?"typechange":"modified"}function nn(e,t){let n=0;for(let r=0;r<t;r+=1){let o=e.indexOf(" ",n);if(o<0)return"";n=o+1}return e.slice(n)}function qi(e){let t=e.split("\0"),n=new Map,r=o=>{let i=n.get(o.path);if(i===void 0){n.set(o.path,o);return}n.set(o.path,{...i,status:Vi(i.status,o.status),staged:i.staged||o.staged,isDirectory:i.isDirectory||o.isDirectory,...i.origPath===void 0&&o.origPath===void 0?{}:{origPath:i.origPath??o.origPath}})};for(let o=0;o<t.length;o+=1){let i=t[o];if(i===void 0||i===""||i.startsWith("#"))continue;let s=i[0];if(s==="1"){let c=i.slice(2),u=c.slice(0,2),m=nn(c,7);m!==""&&r({path:m,status:lr(u),staged:u[0]!==".",isDirectory:!1})}else if(s==="2"){let c=i.slice(2),u=c.slice(0,2),m=nn(c,8),h=t[o+1]??"";m!==""&&h!==""&&(o+=1,r({path:m,status:lr(u),staged:u[0]!==".",isDirectory:!1,origPath:h}))}else if(s==="u"){let c=i.slice(2),u=nn(c,9);u!==""&&r({path:u,status:"conflicted",staged:!1,isDirectory:!1})}else if(s==="?"){let c=i.slice(2);if(c==="")continue;let u=c.endsWith("/");r({path:u?c.slice(0,-1):c,status:"untracked",staged:!1,isDirectory:u})}}return[...n.values()]}function ji(e){let t=e.lastIndexOf("/");return t<0?"":e.slice(0,t)}function rn(e){let t=new Map;for(let n of e){let r=ji(n.path),o=t.get(r);o===void 0?t.set(r,[n]):o.push(n)}return[...t.entries()].sort(([n],[r])=>n===""?-1:r===""?1:n.localeCompare(r)).map(([n,r])=>({dir:n,files:[...r].sort((o,i)=>o.path.localeCompare(i.path))}))}function ct(e){return rn(qi(e))}function on(e,t=Date.now()){let n=Math.max(0,Math.floor(t/1e3)-Math.trunc(e));if(n<60)return"now";let r=Math.floor(n/60);if(r<60)return`${r}m`;let o=Math.floor(r/60);if(o<24)return`${o}h`;let i=Math.floor(o/24);if(i<7)return`${i}d`;let s=Math.floor(i/7);if(s<5)return`${s}w`;let c=Math.floor(i/30);return c<12?`${c}mo`:`${Math.floor(i/365)}y`}function Et(e,t=Date.now()){return{shortHash:e.hash.slice(0,7),author:e.author,subject:e.subject,relative:on(e.time,t)}}function At({views:e,sessionId:t}){return(n,r=1)=>{if(n==="")return;let o=n.replace(/^\.\//u,"").replace(/\\/gu,"/"),i=Number.isFinite(r)&&r>0?Math.floor(r):1;e.open(t,"fs-explorer",`path:${o}:${i}`)}}function dr({seam:e,sessionId:t}){return(n,r,o=1)=>{let i=typeof n=="string"?n.trim().toLowerCase():"";if(i===""||typeof r!="string")return;let s=r.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(s==="")return;let c=Number.isFinite(o)&&o>0?Math.floor(o):1,u=`git:${i}:${String(c)}:${s}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("fs-explorer",u);let m=e.openViewOrSwitch("fs-explorer",u);if(m.focused){e.viewFocus?.take?.("fs-explorer");return}if(m.opened)return;e.viewFocus?.take?.("fs-explorer")}e.views?.open(t,"fs-explorer",u)!==!0&&e.openView?.("fs-explorer",u)!==!0&&e.viewFocus?.request?.("fs-explorer",u)}}function ur({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(r==="")return;let o=`compare:${r}:HEAD`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("pr-explorer",o);let i=e.openViewOrSwitch("pr-explorer",o);if(i.focused){e.viewFocus?.take?.("pr-explorer");return}if(i.opened)return;e.viewFocus?.take?.("pr-explorer")}e.views?.open(t,"pr-explorer",o)!==!0&&e.openView?.("pr-explorer",o)!==!0&&e.viewFocus?.request?.("pr-explorer",o)}}function mr({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(!/^[0-9a-f]{4,64}$/u.test(r))return;let o=`commit:${r}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("review-map",o);let i=e.openViewOrSwitch("review-map",o);if(i.focused){e.viewFocus?.take?.("review-map");return}if(i.opened)return;e.viewFocus?.take?.("review-map")}e.views?.open(t,"review-map",o)!==!0&&e.openView?.("review-map",o)!==!0&&e.viewFocus?.request?.("review-map",o)}}var Ui=/^commit:([0-9a-f]{4,64})$/iu;function fr(e){if(e===void 0)return;let t=Ui.exec(e);return t===null?void 0:{hash:(t[1]??"").toLowerCase()}}var hr=24;function Pt(e,t){let n=Math.max(1,t.rowHeight||1),r=Math.max(0,t.height||0),o=Math.max(0,Math.trunc(t.overscan??6)),i=Math.max(1,Math.ceil(r/n)),s=Math.max(0,e.length-i-o*2),c=Math.floor(Math.max(0,t.scrollTop)/n)-o,u=Math.min(Math.max(c,0),s),m=Math.min(e.length,u+i+o*2);return{rows:e.slice(u,m),startIndex:u,endIndex:m}}function pr(e){let t=Math.max(1,e.rowHeight||1),n=Math.max(0,Math.trunc(e.rowCount)-1),r=Math.min(Math.max(0,Math.trunc(e.index)),n);return ar({scrollTop:e.scrollTop,viewport:e.viewport,top:r*t,height:t})}function gr(e){let t=[],n=[],r=[],o=0,i=[],s=()=>r.length===0?o++:(r.sort((h,b)=>h-b),r.shift()??o++),c=m=>{m!==null&&!r.includes(m)&&r.push(m)},u=()=>{let m=t.indexOf(null);return m>=0?m:(t.push(null),n.push(null),t.length-1)};for(let m of e){let h=[...t],b=[...n],a=h.indexOf(m.hash),g=a>=0;g||(a=u());let v=g?n[a]??null:null;v===null&&(v=s(),n[a]=v);for(let T=0;T<h.length;T+=1)T!==a&&h[T]===m.hash&&(c(n[T]??null),t[T]=null,n[T]=null);let W=m.parents[0];W===void 0?(c(n[a]??null),t[a]=null,n[a]=null):(t[a]=W,n[a]=v);let I=[];for(let T=1;T<m.parents.length;T+=1){let S=m.parents[T];if(S===void 0)continue;let D=t.indexOf(S);D<0&&(D=u(),t[D]=S),n[D]===null&&(n[D]=s()),I.push(D)}let A=[];for(let T=0;T<h.length;T+=1){let S=h[T];if(S===null)continue;let D=b[T]??v;S===m.hash?A.push({kind:"into",from:T,to:a,color:D}):A.push({kind:"pass",from:T,to:T,color:D})}W!==void 0&&A.push({kind:"out",from:a,to:a,color:n[a]??v});for(let T of I)A.push({kind:"out",from:a,to:T,color:n[T]??v});for(i.push({lane:a,color:v,merge:m.parents.length>=2,segments:A});t.length>0&&t[t.length-1]===null;)t.pop(),n.pop()}return i}function yr(e){let t=0;for(let n of e)t=Math.max(t,n.lane,n.segments.reduce((r,o)=>Math.max(r,o.from,o.to),0));return t+1}function _e(e){let t=e.lastIndexOf("/");return t<0?e:e.slice(t+1)}function br(e,t){return`${e.trim().toLowerCase()}\0${t}`}function xr(e){let t=Math.max(1,Math.trunc(e)),n=new Map;return{get(r){let o=n.get(r);if(o!==void 0)return n.delete(r),n.set(r,o),o},set(r,o){if(n.delete(r),n.set(r,o),n.size>t){let i=n.keys().next();i.done||n.delete(i.value)}},get size(){return n.size}}}function vr(e,t,n,r=10,o=8){let i=Math.max(o,n.width-t.width-o),s=e.right+r;s>i&&(s=e.left-t.width-r,s<o&&(s=Math.min(i,Math.max(o,e.left))));let c=Math.max(o,n.height-t.height-o),u=e.bottom+r,m=e.top-t.height-r,h;return u<=c?h=Math.max(o,u):m>=o?h=m:h=Math.min(c,Math.max(o,e.top)),{left:s,top:h}}var wr="dsh-git-explorer-styles",Xi=`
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
`;function kr(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${wr}"]`)!==null)return()=>{};let n=e.createElement("style");return n.dataset.dshStyle=wr,n.textContent=Xi,e.head.appendChild(n),()=>{n.remove()}}var Cr="lionad.git",Ji="@",an=60;function Yi(e){let t=e.replace(/\s+/gu," ").trim();if(t.length<=an)return t;let n=t.slice(0,an),r=n.lastIndexOf(" ");return`${(r>an*.75?n.slice(0,r):n).trimEnd()}\u2026`}function Qi(e){if(!Number.isFinite(e))return"";let t=new Date(e*1e3);if(Number.isNaN(t.getTime()))return"";let n=r=>String(r).padStart(2,"0");return`${String(t.getFullYear())}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function Rr(e){let n=[e.subject===""?`[git commit ${e.hash}]`:`[git commit ${e.hash}] ${e.subject}`],r=e.refs.filter(o=>o.trim()!=="").join(", ");return r!==""&&n.push(r),e.author!==""&&n.push(e.author),e.date!==""&&n.push(e.date),n.join(" \xB7 ")}function Zi(e,t,n){return{hash:e.hash,subject:Yi(e.subject),refs:n.filter(r=>r.trim()!==""),author:e.author,date:Qi(e.time),short:t}}function Sr(e,t,n=[]){let r=Zi(e,t,n);return{kind:"git.commit",id:e.hash,label:r.subject===""?t:`${t} ${r.subject}`,clipboardText:`[git commit ${t}]`,modelText:Rr(r),ref:JSON.stringify(r)}}function ea(e){let t;try{t=JSON.parse(e)}catch{return`[git commit ${e}]`}if(t===null||typeof t!="object")return`[git commit ${e}]`;let n=t;return typeof n.hash!="string"||n.hash===""?`[git commit ${e}]`:Rr({hash:n.hash,subject:typeof n.subject=="string"?n.subject:"",refs:Array.isArray(n.refs)?n.refs.filter(r=>typeof r=="string"):[],author:typeof n.author=="string"?n.author:"",date:typeof n.date=="string"?n.date:"",short:typeof n.short=="string"?n.short:""})}function ta(e){try{let t=JSON.parse(e);if(typeof t.short=="string"&&t.short!=="")return`[git commit ${t.short}]`}catch{}return`[git commit ${e}]`}function Tr(e,t){let n={source:Cr,ref:t.ref,label:t.label,clipboardText:t.clipboardText,appearance:"session"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(n,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(n,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(t.clipboardText,r)?"text":"failed"}function Mr(e){return e.sessionId===void 0?{enabled:!1,reasonKey:"reference.disabled.noSession"}:e.hasComposer?e.sourceAvailable?e.phase!==void 0&&e.phase!=="plain"?{enabled:!1,reasonKey:"reference.disabled.busy"}:{enabled:!0}:{enabled:!1,reasonKey:"reference.disabled.noSource"}:{enabled:!1,reasonKey:"reference.disabled.noComposer"}}function Er(e){if(e===null||typeof e!="object")return{};let t=e,n=t.views,r=n?.open,o=t.openView,i=t.viewFocus,s=i?.request,c=i?.take,u=t.openViewOrSwitch,m=t.currentSessionId;return{openView:typeof r=="function"?(h,b,a)=>r.call(n,h,b,a)===!0:typeof o=="function"?(h,b,a)=>o.call(t,b,a):void 0,requestFocus:typeof s=="function"?(h,b)=>{s.call(i,h,b)}:void 0,takeFocus:typeof c=="function"?h=>{c.call(i,h)}:void 0,openViewOrSwitch:typeof u=="function"?(h,b)=>u.call(t,h,b):void 0,currentSessionId:typeof m=="function"?()=>m.call(t):void 0}}function na(e){if(e===null||typeof e!="object")return;let t=e;if(typeof t.id=="string"&&t.id!=="")return t.id;if(typeof t.sessionId=="string"&&t.sessionId!=="")return t.sessionId}function ra(e){let t;try{t=JSON.parse(e)}catch{return}if(t===null||typeof t!="object")return;let n=t.hash;if(typeof n!="string")return;let r=n.trim().toLowerCase();return/^[0-9a-f]{4,64}$/u.test(r)?r:void 0}function oa(e,t,n){let r=ra(n);if(r===void 0||t===void 0||t==="")return!1;let o=e.currentSessionId?.();if(o!==void 0&&o!==t)return!1;let i=`commit:${r}`;return e.openView?.(t,De,i)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(De,i),e.openViewOrSwitch?.(De)?.opened===!0?!0:(e.takeFocus?.(De),!1)):e.openViewOrSwitch?.(De,i)?.focused===!0}function ia(e=()=>({})){return{trigger:Ji,name:Cr,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:ta,async serialize(t){return ea(t)}},openReference(t,n){let r=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=na(t)??o.currentSessionId?.();return oa(o,i,r)}catch{return!1}}}}function aa(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function Ar(e,t){let n=ia(t),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],s=>{s.effect(()=>(r=s.inputTriggers.registerSource(n),o),"dsh-git-explorer: commit reference source")}),i}catch{}try{let s=e.get?.("inputTriggers");if(aa(s))return r=s.registerSource(n),i}catch{}return i}var p=require("react");var le=require("react");function Pr(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.files.filter(s=>s.path.toLowerCase().includes(n));i.length>0&&r.push({dir:o.dir,files:i})}return r}var ne=require("react/jsx-runtime");function Je(e){return e.kind==="group"?`group:${e.dir}`:`file:${e.file.path}`}function sa(e){let t=[];for(let n of e){t.push({kind:"group",dir:n.dir,count:n.files.length});for(let r of n.files)t.push({kind:"file",file:r})}return t}function ca(e){if(e===null)return;let t=e.ownerDocument;if(e.contains(t.activeElement))return;let n=e.querySelector('button.gx-file[data-directory="false"]');n!==null&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function la(e,t){if(e===null||t<0)return;let n=e.querySelectorAll(".gx-file, .gx-group-head")[t];n!==void 0&&(n.tagName==="BUTTON"?n.focus({preventScroll:!0}):e.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function da({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,ne.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,ne.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}function Hr({groups:e,stats:t,t:n,onOpen:r,claimFocus:o,onFocusClaimed:i,memory:s}){let c=(0,le.useRef)(null),u=(0,le.useRef)(null),[m,h]=(0,le.useState)(()=>s?.query??""),b=(0,le.useMemo)(()=>Pr(e,m),[e,m]),a=(0,le.useMemo)(()=>sa(b),[b]),g=(0,le.useMemo)(()=>a.map(Je),[a]),v=e.reduce((w,f)=>w+f.files.length,0),W=(0,le.useMemo)(()=>b.reduce((w,f)=>w+f.files.length,0),[b]),I=m.trim()!=="",[A,T]=(0,le.useState)(()=>s?.cursor),S=(0,le.useMemo)(()=>A===void 0?-1:g.indexOf(A),[A,g]),D=(0,le.useCallback)(w=>{s!==void 0&&(w===void 0?delete s.cursor:s.cursor=w),T(w)},[s]),de=(0,le.useRef)(0);(0,le.useEffect)(()=>{S>=0&&(de.current=S)},[S]);let Z=(0,le.useRef)(a);Z.current=a;let z=(0,le.useRef)(!1);(0,le.useEffect)(()=>{if(!o||z.current)return;if(z.current=!0,i(),S>=0){la(u.current,S);return}ca(c.current);let w=Z.current.find(f=>f.kind==="file");w!==void 0&&D(Je(w))},[o,S,i]);let ee=(0,le.useRef)(s?.scrollTop);(0,le.useEffect)(()=>{let w=u.current,f=ee.current;w===null||f===void 0||(ee.current=void 0,w.scrollTop=f)},[]),(0,le.useEffect)(()=>{if(A===void 0||S>=0||a.length===0)return;let w=a[Math.min(de.current,a.length-1)];w!==void 0&&D(Je(w))},[S,A,a]);let ae=(0,le.useCallback)(w=>{let f=g[w];f!==void 0&&(D(f),u.current?.focus({preventScroll:!0}))},[g]);(0,le.useEffect)(()=>{if(S<0)return;u.current?.querySelector('[data-cursor="true"]')?.scrollIntoView?.({block:"nearest"})},[S,A]);let K=(0,le.useCallback)(w=>{let f=Tt({key:w.key,composing:w.nativeEvent.isComposing,alt:w.altKey,ctrl:w.ctrlKey,meta:w.metaKey,shift:w.shiftKey});if(f===null)return;if(w.preventDefault(),f==="activate"){let E=S<0?void 0:a[S];E?.kind==="file"&&!E.file.isDirectory&&r(E.file.path,1);return}let J=u.current?.clientHeight??480,$=u.current?.querySelector(".gx-file, .gx-group-head")?.getBoundingClientRect().height??26,B=Mt(S<0?void 0:S,f,a.length,St(J,$));B!==void 0&&ae(B)},[S,ae,r,a]);return(0,ne.jsxs)("section",{ref:c,className:"gx-pane","data-testid":"git-changes",children:[(0,ne.jsxs)("header",{className:"gx-pane-head",children:[(0,ne.jsx)("span",{children:n("changes.title")}),(0,ne.jsx)("span",{className:"gx-count",children:I?`${String(W)} / ${String(v)}`:v}),(0,ne.jsx)("span",{className:"gx-spacer"}),(0,ne.jsx)("input",{className:"gx-filter",type:"search",value:m,spellCheck:!1,placeholder:n("changes.filter"),"aria-label":n("changes.filter"),"data-testid":"gx-changes-filter",onChange:w=>{let f=w.currentTarget.value;s!==void 0&&(f===""?delete s.query:s.query=f),h(f)}})]}),(0,ne.jsx)("div",{className:"gx-scroll",ref:u,tabIndex:0,"data-testid":"git-changes-scroll","data-page-keys":"own",onKeyDown:K,onScroll:w=>{s!==void 0&&(s.scrollTop=w.currentTarget.scrollTop)},children:v===0?(0,ne.jsx)("div",{className:"gx-empty gx-empty-inline",children:(0,ne.jsx)("strong",{children:n("changes.empty")})}):a.length===0?(0,ne.jsx)("div",{className:"gx-empty gx-empty-inline","data-testid":"git-changes-no-match",children:(0,ne.jsx)("strong",{children:n("changes.noMatch")})}):a.map(w=>w.kind==="group"?(0,ne.jsxs)("div",{className:"gx-group-head","data-cursor":Je(w)===A?"true":"false",children:[(0,ne.jsx)("span",{className:"gx-group-dir",children:w.dir===""?n("changes.root"):w.dir}),(0,ne.jsx)("span",{className:"gx-count",children:w.count})]},Je(w)):(0,ne.jsxs)("button",{type:"button",className:"gx-file","data-status":w.file.status,"data-directory":w.file.isDirectory?"true":"false","data-renamed":w.file.origPath===void 0?"false":"true","data-cursor":Je(w)===A?"true":"false","data-testid":"git-change-file",title:w.file.isDirectory?`${n(`status.${w.file.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${w.file.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{D(Je(w)),u.current?.focus({preventScroll:!0}),w.file.isDirectory||r(w.file.path,1)},children:[(0,ne.jsx)("span",{className:"gx-badge","data-status":w.file.status,children:tt(w.file.status)}),(0,ne.jsxs)("span",{className:"gx-file-name",children:[_e(w.file.path),w.file.origPath===void 0?null:(0,ne.jsx)("span",{className:"gx-file-orig",children:_e(w.file.origPath)})]}),(0,ne.jsx)("span",{className:"gx-file-stats",children:(0,ne.jsx)(da,{stat:t.get(w.file.path)})})]},Je(w)))})]})}var oe=require("react"),Lr=require("react-dom");var R=require("react/jsx-runtime"),ua=200,ma=40,fa=24,ha=7;function pa({additions:e,deletions:t}){return e===null&&t===null?(0,R.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("span",{className:"gx-add",children:`+${String(e??0)}`}),(0,R.jsx)("span",{className:"gx-del",children:`-${String(t??0)}`})]})}function ga(e,t,n){return e==="too-large"?n("preview.tooLarge"):e==="not-found"?n("preview.notFound"):t===""?n("preview.unavailable"):t}function ya({preview:e,t,textRef:n}){if(e.kind==="loading")return(0,R.jsx)("span",{className:"gx-preview-note",children:t("preview.loading")});if(e.kind==="unavailable")return(0,R.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,R.jsx)("strong",{children:t("preview.unavailable")}),(0,R.jsx)("span",{className:"gx-preview-note",children:e.message})]});let{page:r}=e;return r.kind==="binary"||r.kind==="submodule"?(0,R.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,R.jsx)("strong",{children:t("preview.unavailable")}),(0,R.jsx)("span",{className:"gx-preview-note",children:r.kind==="binary"?t("preview.binary"):`${t("preview.submodule")} \xB7 ${r.revision.slice(0,12)}`})]}):(0,R.jsxs)(R.Fragment,{children:[r.text===""?(0,R.jsx)("span",{className:"gx-preview-note",children:t("preview.empty")}):(0,R.jsx)("pre",{ref:n,className:"gx-preview-text",children:r.text}),r.source==="first-parent"?(0,R.jsx)("span",{className:"gx-preview-note",children:t("preview.deleted")}):null,r.eof?null:(0,R.jsx)("span",{className:"gx-preview-note",children:t("preview.truncated")})]})}function ba({preview:e,hash:t,t:n}){let r=(0,oe.useRef)(null),o=(0,oe.useRef)(null),[i,s]=(0,oe.useState)(null),[c,u]=(0,oe.useState)(!1);return(0,oe.useLayoutEffect)(()=>{let m=r.current;if(m===null)return;let h=m.getBoundingClientRect();s(vr(e.anchor,{width:h.width,height:h.height},{width:window.innerWidth,height:window.innerHeight}));let b=o.current;u(b!==null&&b.scrollHeight>b.clientHeight+1)},[e]),typeof document>"u"?null:(0,Lr.createPortal)((0,R.jsxs)("div",{ref:r,className:"gx-preview","data-testid":"gx-preview-card","data-clipped":c?"true":"false",role:"tooltip",style:{position:"fixed",pointerEvents:"none",left:i?.left??0,top:i?.top??0,visibility:i===null?"hidden":"visible"},children:[(0,R.jsxs)("div",{className:"gx-preview-head",children:[(0,R.jsx)("span",{className:"gx-badge","data-status":e.file.status,title:n(`status.${e.file.status}`),children:tt(e.file.status)}),(0,R.jsx)("span",{className:"gx-preview-name",title:e.file.path,children:_e(e.file.path)}),(0,R.jsx)("span",{className:"gx-preview-rev",children:`${t.slice(0,ha)} \xB7 ${n("preview.revision")}`})]}),(0,R.jsx)("div",{className:"gx-preview-body",children:(0,R.jsx)(ya,{preview:e,t:n,textRef:o})})]}),document.body)}function Ir({sessionId:e,hash:t,remote:n,t:r,onSelect:o,onOpenFile:i,onCompareToHead:s,onReviewCommit:c,refs:u,inputActions:m,phase:h,sourceAvailable:b,onReference:a}){let[g,v]=(0,oe.useState)({kind:"idle"}),[W,I]=(0,oe.useState)(0),A=(0,oe.useRef)(new Map),T=(0,oe.useRef)(!1),[S,D]=(0,oe.useState)({kind:"idle"}),de=(0,oe.useRef)(xr(fa)),Z=(0,oe.useRef)(void 0),z=(0,oe.useRef)(void 0),ee=(0,oe.useRef)(void 0),ae=(0,oe.useRef)(null),K=(0,oe.useCallback)(()=>{Z.current=void 0,z.current!==void 0&&(window.clearTimeout(z.current),z.current=void 0),ee.current?.abort(),ee.current=void 0,D(E=>E.kind==="idle"?E:{kind:"idle"})},[]),w=(0,oe.useCallback)((E,V)=>{if(K(),t===void 0)return;let G=V.getBoundingClientRect(),_={left:G.left,top:G.top,right:G.right,bottom:G.bottom},j=br(t,E.path);Z.current=j,z.current=window.setTimeout(()=>{if(z.current=void 0,Z.current!==j)return;let te=de.current.get(j);if(te!==void 0){D({kind:"ready",file:E,anchor:_,page:te});return}if(e===void 0||n===void 0||typeof n.show!="function"){D({kind:"unavailable",file:E,anchor:_,message:r("preview.noService")});return}let M=new AbortController;ee.current=M,D({kind:"loading",file:E,anchor:_}),Promise.resolve().then(()=>n.show({sessionId:e,hash:t,path:E.path,offset:1,limit:ma},M.signal)).then(me=>{if(M.signal.aborted||Z.current!==j)return;let se=He(me);if(!se.ok){D({kind:"unavailable",file:E,anchor:_,message:se.message});return}let ye=se.result;if(!ye.ok){D({kind:"unavailable",file:E,anchor:_,message:ga(ye.error.code,ye.error.message,r)});return}de.current.set(j,ye.page),D({kind:"ready",file:E,anchor:_,page:ye.page})}).catch(me=>{M.signal.aborted||Z.current!==j||D({kind:"unavailable",file:E,anchor:_,message:Fe(me)})}).finally(()=>{ee.current===M&&(ee.current=void 0)})},ua)},[K,t,n,e,r]);(0,oe.useEffect)(()=>{if(t===void 0){v({kind:"idle"});return}let E=A.current.get(t);if(E!==void 0){v({kind:"ready",detail:E});return}if(n===void 0||e===void 0){v({kind:"failed",message:r("state.noService.description")});return}let V=!0;return v({kind:"loading"}),Promise.resolve().then(()=>n.commit({sessionId:e,hash:t})).then(G=>{if(!V)return;let _=He(G);if(!_.ok){v({kind:"failed",message:_.message});return}let j=_.result;j.ok?(A.current.set(t,j.detail),v({kind:"ready",detail:j.detail})):v({kind:"failed",message:j.error.message===""?j.error.code:j.error.message})}).catch(G=>{V&&v({kind:"failed",message:Fe(G)})}),()=>{V=!1}},[t,n,e,W,r]),(0,oe.useEffect)(()=>{if(S.kind==="idle")return;let E=V=>{V.key==="Escape"&&K()};return document.addEventListener("keydown",E),()=>document.removeEventListener("keydown",E)},[S.kind,K]),(0,oe.useEffect)(()=>{let E=ae.current;if(E===null)return;let V=()=>K();return E.addEventListener("scroll",V,{passive:!0}),()=>E.removeEventListener("scroll",V)},[K]),(0,oe.useEffect)(()=>{K()},[t,W,e,n,K]),(0,oe.useEffect)(()=>()=>{Z.current=void 0,z.current!==void 0&&window.clearTimeout(z.current),ee.current?.abort()},[]);let f=Et(g.kind==="ready"?g.detail:{hash:t??"",parents:[],author:"",time:Math.floor(Date.now()/1e3),subject:""}),J=Mr({sessionId:e,hasComposer:m!==void 0&&typeof m.captureInsertion=="function",phase:h,sourceAvailable:b===!0}),H=J.enabled&&g.kind==="ready"&&a!==void 0,$=J.enabled?g.kind==="ready"?void 0:r("detail.empty"):r(J.reasonKey),B=()=>{if(!(!H||T.current||g.kind!=="ready"||a===void 0)){T.current=!0;try{a(Sr(g.detail,f.shortHash,u??[]))==="failed"&&window.console?.warn?.(`[dsh-git-explorer] ${r("reference.failed")}`)}finally{T.current=!1}}};return(0,R.jsxs)("section",{className:"gx-detail","data-testid":"git-detail",children:[(0,R.jsxs)("header",{className:"gx-detail-head",children:[(0,R.jsx)("span",{children:r("detail.title")}),t===void 0?null:(0,R.jsx)("span",{className:"gx-hash",children:f.shortHash}),(0,R.jsx)("span",{className:"gx-spacer",style:{flex:1}}),s===void 0||t===void 0?null:(0,R.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-compare-head",title:r("compare.hint"),onClick:()=>s(t),children:r("compare.action")}),c===void 0||t===void 0?null:(0,R.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-review-commit",title:r("review.hint"),onClick:()=>c(t),children:r("review.action")}),(0,R.jsx)("button",{type:"button",className:"gx-refbtn",disabled:!H,"aria-disabled":!H,title:$??r("reference.hint"),"data-testid":"gx-reference-commit",onClick:B,children:r("reference.action")})]}),(0,R.jsx)("div",{className:"gx-detail-body",ref:ae,children:g.kind==="idle"?(0,R.jsx)("div",{className:"gx-skeleton",children:r("detail.empty")}):g.kind==="loading"?(0,R.jsx)("div",{className:"gx-skeleton",children:r("history.detailLoading")}):g.kind==="failed"?(0,R.jsxs)("div",{className:"gx-empty gx-empty-inline",children:[(0,R.jsx)("strong",{children:r("detail.failed")}),(0,R.jsx)("span",{children:g.message}),(0,R.jsx)("button",{type:"button",className:"gx-btn",onClick:()=>I(E=>E+1),children:r("action.retry")})]}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("div",{className:"gx-detail-subject",children:g.detail.subject}),(0,R.jsxs)("div",{className:"gx-detail-meta",children:[(0,R.jsx)("span",{className:"gx-author",children:g.detail.author}),(0,R.jsx)("span",{children:f.relative}),(0,R.jsx)("span",{title:new Date(g.detail.time*1e3).toLocaleString(),children:new Date(g.detail.time*1e3).toLocaleDateString()})]}),(0,R.jsxs)("div",{className:"gx-parents",children:[(0,R.jsx)("span",{className:"gx-parents-label",children:r("detail.parents")}),g.detail.parents.length===0?(0,R.jsx)("span",{className:"gx-parents-label",children:r("detail.noParents")}):g.detail.parents.map(E=>(0,R.jsx)("button",{type:"button",className:"gx-parent",title:E,onClick:()=>o(E),children:E.slice(0,7)},E))]}),g.detail.body===""?null:(0,R.jsx)("pre",{className:"gx-body-text",children:g.detail.body}),(0,R.jsxs)("div",{className:"gx-detail-files",children:[(0,R.jsx)("div",{className:"gx-detail-files-title",children:`${r("detail.files")} \xB7 ${String(g.detail.files.length)}`}),g.detail.files.length===0?(0,R.jsx)("div",{className:"gx-skeleton",children:r("detail.noFiles")}):rn(g.detail.files).map(E=>(0,R.jsxs)("div",{className:"gx-detail-group",children:[(0,R.jsx)("div",{className:"gx-detail-dir",children:E.dir===""?r("changes.root"):E.dir}),E.files.map(V=>(0,R.jsxs)("button",{type:"button",className:"gx-detail-file","data-testid":"gx-detail-file",title:V.path,onClick:()=>i?.(V.path),onMouseEnter:G=>w(V,G.currentTarget),onMouseLeave:K,children:[(0,R.jsx)("span",{className:"gx-badge","data-status":V.status,children:tt(V.status)}),(0,R.jsxs)("span",{className:"gx-file-name",children:[_e(V.path),V.origPath===void 0?null:(0,R.jsx)("span",{className:"gx-file-orig",children:_e(V.origPath)})]}),(0,R.jsx)("span",{className:"gx-file-stats",children:(0,R.jsx)(pa,{additions:V.additions,deletions:V.deletions})})]},V.path))]},E.dir===""?".":E.dir))]})]})}),S.kind==="idle"?null:(0,R.jsx)(ba,{preview:S,hash:t??"",t:r})]})}var ie=require("react/jsx-runtime");function xa(e,t){let n=0,r=0,o=0;for(let i of e)for(let s of i.files){let c=t.get(s.path);c!==void 0&&(n+=c.additions??0,r+=c.deletions??0,o+=1)}return{additions:n,deletions:r,counted:o}}function Nr({groups:e,stats:t,t:n,onOpen:r}){let o=e.reduce((s,c)=>s+c.files.length,0),i=xa(e,t);return(0,ie.jsxs)("section",{className:"gx-detail","data-testid":"git-working-tree",children:[(0,ie.jsxs)("header",{className:"gx-detail-head",children:[(0,ie.jsx)("strong",{className:"gx-detail-subject",children:n("uncommitted.title")}),(0,ie.jsx)("span",{className:"gx-count",children:`${String(o)} ${n("uncommitted.files")}`}),(0,ie.jsx)("span",{className:"gx-spacer"}),i.counted===0?null:(0,ie.jsxs)("span",{className:"gx-detail-stats",children:[(0,ie.jsx)("span",{className:"gx-add",children:`+${String(i.additions)}`}),(0,ie.jsx)("span",{className:"gx-del",children:`-${String(i.deletions)}`})]})]}),(0,ie.jsx)("div",{className:"gx-detail-body","data-testid":"git-working-tree-body",children:e.map(s=>(0,ie.jsxs)("div",{className:"gx-detail-group",children:[(0,ie.jsxs)("div",{className:"gx-group-head",children:[(0,ie.jsx)("span",{className:"gx-group-dir",children:s.dir===""?n("changes.root"):s.dir}),(0,ie.jsx)("span",{className:"gx-count",children:s.files.length})]}),s.files.map(c=>(0,ie.jsxs)("button",{type:"button",className:"gx-file","data-status":c.status,"data-directory":c.isDirectory?"true":"false","data-testid":"git-change-file",title:c.isDirectory?`${n(`status.${c.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${c.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{c.isDirectory||r(c.path,1)},children:[(0,ie.jsx)("span",{className:"gx-badge","data-status":c.status,children:tt(c.status)}),(0,ie.jsxs)("span",{className:"gx-file-name",children:[_e(c.path),c.origPath===void 0?null:(0,ie.jsx)("span",{className:"gx-file-orig",children:_e(c.origPath)})]}),(0,ie.jsx)("span",{className:"gx-file-stats",children:(0,ie.jsx)(va,{stat:t.get(c.path)})})]},c.path))]},s.dir))})]})}function va({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,ie.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,ie.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}var X=require("react");function wa(e){return e==="delete-tag"||e==="rename-branch"||e==="delete-branch"}var ka=/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;function it(e){return ka.test(e)}function Fr(e){let t=e.trim();return t===""?"nameRequired":t!==e||e==="HEAD"||e.startsWith("-")?"nameShape":e.startsWith("refs/")?"nameRefs":/\s/u.test(e)||e.includes("..")||e.includes("@{")?"nameShape":null}function Wr(e,t){return{kind:e,target:t,name:"",tagKind:"lightweight",message:"",phase:"editing",...e==="merge"?{noFastForward:!0}:{},...e==="reset"?{resetMode:"soft"}:{}}}function Br(e,t,n){return{kind:e,target:n,ref:t,name:"",tagKind:"lightweight",message:"",phase:"editing"}}function Gr(e,t){return{kind:"checkout",target:t,ref:e,name:"",tagKind:"lightweight",message:"",phase:"editing"}}function Or(e,t){return e.phase==="submitting"?e:{...e,...t,issue:void 0,error:void 0,notice:void 0}}function Ca(e,t,n,r){if(!it(e.target.hash))return{ok:!1,issue:"hashIncomplete"};if(e.kind==="checkout")return e.ref!==void 0&&e.ref.kind==="tag"?{ok:!0,request:{sessionId:t,operation:"checkout-tag",name:e.ref.name}}:{ok:!0,request:{sessionId:t,operation:"checkout",hash:e.target.hash}};if(e.kind==="merge"||e.kind==="rebase")return Ta(e,t,n);if(e.kind==="cherry-pick")return Dr(e,"cherry-pick",t);if(e.kind==="revert")return Dr(e,"revert",t);if(e.kind==="reset")return Ra(e,t,n,r);if(wa(e.kind))return Sa(e,t,n,r);let o=Fr(e.name);return o!==null?{ok:!1,issue:o}:e.kind==="add-tag"?e.tagKind==="annotated"&&e.message.trim()===""?{ok:!1,issue:"messageRequired"}:{ok:!0,request:{sessionId:t,operation:"add-tag",hash:e.target.hash,name:e.name,kind:e.tagKind,...e.tagKind==="annotated"?{message:e.message}:{}}}:{ok:!0,request:{sessionId:t,operation:"create-branch",hash:e.target.hash,name:e.name,checkout:e.checkout===!0}}}function Ra(e,t,n,r){let o=n!==void 0&&it(n)?{expectedHead:n}:{},i=e.resetMode??"soft",s=sn(e,r);return s!==null?{ok:!1,issue:s}:i!=="hard"?{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,...o}}:{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,expectedBranch:r??"",...o}}}function sn(e,t){return e.kind!=="reset"||(e.resetMode??"soft")!=="hard"?null:t==null||t===""||e.name===""?"branchConfirm":e.name!==t?"branchMismatch":null}function Sa(e,t,n,r){let o=e.ref;if(o===void 0)return{ok:!1,issue:"refMissing"};let i=cn(e,r);if(i!==null)return{ok:!1,issue:i};let s=n!==void 0&&it(n)?{expectedHead:n}:{};if(e.kind==="delete-tag")return{ok:!0,request:{sessionId:t,operation:"delete-tag",hash:e.target.hash,name:o.name,...s}};if(e.kind==="delete-branch")return{ok:!0,request:{sessionId:t,operation:"delete-branch",hash:e.target.hash,name:o.name,...s}};let c=Fr(e.name);return c!==null?{ok:!1,issue:c}:{ok:!0,request:{sessionId:t,operation:"rename-branch",hash:e.target.hash,from:o.name,name:e.name,...s}}}function cn(e,t){if(e.kind!=="delete-branch")return null;let n=e.ref;return n===void 0?"refMissing":t==null||t===""?null:n.name===t?"branchCurrent":null}function Ta(e,t,n){let r=n!==void 0&&it(n)?{expectedHead:n}:{};return e.kind==="rebase"?{ok:!0,request:{sessionId:t,operation:"rebase",hash:e.target.hash,...r}}:{ok:!0,request:{sessionId:t,operation:"merge",hash:e.target.hash,noFastForward:e.noFastForward!==!1,...r}}}function Dr(e,t,n){let r=e.target.parents?.length??0;if(r<=1)return{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash}};let o=e.mainline;return o===void 0?{ok:!1,issue:"mainlineRequired"}:!Number.isInteger(o)||o<1||o>r?{ok:!1,issue:"mainlineRange"}:{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash,mainline:o}}}function _r(e,t,n,r){if(e.phase!=="editing")return{state:e};let o=Ca(e,t,n,r);return o.ok?{state:{...e,phase:"submitting",issue:void 0,error:void 0},request:o.request}:{state:{...e,issue:o.issue,error:void 0}}}function Ht(e,t){return{...e,phase:"editing",issue:void 0,error:t}}function zr(e,t){return{...e,phase:"editing",issue:void 0,error:void 0,notice:t}}function Kr(e){if(!e.ok)return e.error.message===""?e.error.code:e.error.message}function $r(e){if(!e.ok||e.outcome!=="partial")return;let t=e.conflictedPaths.join(", ");return t!==""?t:e.message===void 0?"":e.message}var Me="uncommitted",Lt={copyHash:"commit.copy.hash",copySubject:"commit.copy.subject"},Se={checkout:"commit.action.checkout",addTag:"commit.action.addTag",createBranch:"commit.action.createBranch",cherryPick:"commit.action.cherryPick",revert:"commit.action.revert",merge:"commit.action.merge",rebase:"commit.action.rebase",reset:"commit.action.reset"},Te={checkoutTag:"ref.checkoutTag",deleteTag:"ref.deleteTag",copyTag:"ref.copyTag",checkoutBranch:"ref.checkoutBranch",renameBranch:"ref.renameBranch",deleteBranch:"ref.deleteBranch",copyBranch:"ref.copyBranch",copyRemote:"ref.copyRemote"};function ln(e){if(!(e===void 0||e.hash===Me))return e.parents!==void 0&&e.parents.length>1?{hash:e.hash,subject:e.subject,parents:e.parents}:{hash:e.hash,subject:e.subject}}function Vr(e,t,n={}){if(e===void 0)return[];let r=[{id:Lt.copyHash,label:t("commit.menu.copyHash"),group:"copy"},{id:Lt.copySubject,label:t("commit.menu.copySubject"),group:"copy"}];if(n.canRun!==!0)return r;let o=[],i=!it(e.hash),s=i?t("commit.menu.disabled.hash"):void 0,c=(u,m,h="create")=>({id:u,label:m,group:h,...i?{disabled:!0,reason:s}:{}});return o.push(c(Se.addTag,t("commit.menu.addTag"))),o.push(c(Se.createBranch,t("commit.menu.createBranch"))),n.canCheckout===!0&&o.push(c(Se.checkout,t("commit.menu.checkout"),"checkout")),n.canReplay===!0&&(o.push(c(Se.cherryPick,t("commit.menu.cherryPick"),"replay")),o.push(c(Se.revert,t("commit.menu.revert"),"replay"))),n.canIntegrate===!0&&(o.push(c(Se.merge,t("commit.menu.merge"),"integrate")),o.push(c(Se.rebase,t("commit.menu.rebase"),"integrate"))),n.canReset===!0&&o.push(c(Se.reset,t("commit.menu.reset"),"reset")),o.push(...r),o}function qr(e){if(e===Se.checkout)return"checkout";if(e===Se.addTag)return"add-tag";if(e===Se.createBranch)return"create-branch";if(e===Se.cherryPick)return"cherry-pick";if(e===Se.revert)return"revert";if(e===Se.merge)return"merge";if(e===Se.rebase)return"rebase";if(e===Se.reset)return"reset"}function jr(e,t){if(t===Lt.copyHash)return e.hash;if(t===Lt.copySubject)return e.subject}function Ur(e){if(!(e===void 0||e.name===""))return{kind:e.kind,name:e.name,current:e.kind==="branch"&&e.head}}function Xr(e,t,n={}){if(e===void 0)return[];let r=()=>n.canRun===!0?{}:{disabled:!0,reason:n.canRun===!1?t("ref.menu.disabled.noHost"):t("ref.menu.disabled.nextSlice")};switch(e.kind){case"tag":return[{id:Te.checkoutTag,label:t("ref.menu.checkoutTag"),group:"ref",...r()},{id:Te.deleteTag,label:t("ref.menu.deleteTag"),group:"ref",...r()},{id:Te.copyTag,label:t("ref.menu.copyTag"),group:"copy"}];case"branch":return[{id:Te.checkoutBranch,label:t("ref.menu.checkoutBranch"),group:"ref",...e.current===!0?{disabled:!0,reason:t("ref.menu.disabled.currentBranch")}:r()},{id:Te.renameBranch,label:t("ref.menu.renameBranch"),group:"ref",...r()},{id:Te.deleteBranch,label:t("ref.menu.deleteBranch"),group:"ref",...e.current===!0?{disabled:!0,reason:t("ref.menu.disabled.deleteCurrent")}:r()},{id:Te.copyBranch,label:t("ref.menu.copyBranch"),group:"copy"}];case"remote":return[{id:Te.copyRemote,label:t("ref.menu.copyRemote"),group:"copy"}]}}function Ma(e){if(e===Te.deleteTag)return"delete-tag";if(e===Te.renameBranch)return"rename-branch";if(e===Te.deleteBranch)return"delete-branch"}function Ea(e,t){let n=Ma(e);if(n!==void 0&&t.kind!=="remote"&&n==="delete-tag"==(t.kind==="tag"))return{kind:n,ref:{kind:t.kind,name:t.name}}}function Jr(e,t){return e===Te.checkoutTag?t.kind==="tag"?{kind:"checkout-tag",ref:{kind:"tag",name:t.name}}:void 0:e===Te.checkoutBranch?t.kind==="branch"&&t.current!==!0?{kind:"checkout-branch",ref:{kind:"branch",name:t.name}}:void 0:Ea(e,t)}function Yr(e,t){switch(e.kind){case"tag":return t===Te.copyTag?e.name:void 0;case"branch":return t===Te.copyBranch?e.name:void 0;case"remote":return t===Te.copyRemote?e.name:void 0}}function Qr(e,t=40){if(e.length<=t)return e;let n=t-3,r=Math.ceil(n*.6),o=n-r;return`${e.slice(0,r)}...${e.slice(e.length-o)}`}var lt=require("react/jsx-runtime");function Zr(e){return`var(--gx-lane-${String(Math.abs(e)%8)})`}function eo({row:e,laneCount:t,height:n}){let r=Math.min(116,Math.max(36,t*12)),o=r/Math.max(1,t),i=u=>u*o+o/2,s=n/2,c=e.segments.map((u,m)=>{let h=i(u.from),b=i(u.to),a=u.kind==="pass"?`M ${String(h)} 0 L ${String(b)} ${String(n)}`:u.kind==="into"?`M ${String(h)} 0 C ${String(h)} ${String(n*.55)}, ${String(b)} ${String(n*.45)}, ${String(b)} ${String(s)}`:`M ${String(h)} ${String(s)} C ${String(h)} ${String(n*.55)}, ${String(b)} ${String(n*.45)}, ${String(b)} ${String(n)}`;return(0,lt.jsx)("path",{d:a,fill:"none",stroke:Zr(u.color),strokeWidth:1.4,strokeLinecap:"round"},`${u.kind}-${String(u.from)}-${String(u.to)}-${String(m)}`)});return(0,lt.jsxs)("svg",{className:"gx-graph",width:r,height:n,viewBox:`0 0 ${String(r)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:[c,(0,lt.jsx)("circle",{cx:i(e.lane),cy:s,r:e.merge?4:3.2,fill:Zr(e.color),stroke:"var(--gx-panel)",strokeWidth:1})]})}var dn="git-explorer.leftColumnWidth";function un(e){return Math.min(560,Math.max(240,e))}function no(e){if(e==null)return null;let t;try{t=e.getItem(dn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<240||n>560?null:n}function It(e,t){let n=Math.round(un(t));if(e!=null)try{e.setItem(dn,String(n))}catch{}return n}function ro(e){if(e!=null)try{e.removeItem(dn)}catch{}}function dt(e,t){return Math.round(e)===Math.round(t)}var to=16;function oo(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-to};case"ArrowRight":return{kind:"nudge",delta:to};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var ut=[{id:"time",min:56,max:160,fallback:84},{id:"author",min:56,max:200,fallback:96},{id:"hash",min:48,max:120,fallback:68}],fn="git-explorer.historyColumns",io=16,ze={time:84,author:96,hash:68};function ao(e){return ut.find(n=>n.id===e)??{id:e,min:48,max:400,fallback:96}}function hn(e,t){let n=ao(e);return Math.min(n.max,Math.max(n.min,t))}function mn(e,t){let n=e[t];if(typeof n!="number"||!Number.isFinite(n))return null;let r=ao(t);return n<r.min||n>r.max?null:n}function Aa(e){let t;try{t=JSON.parse(e)}catch{return null}return typeof t!="object"||t===null||Array.isArray(t)?null:t}function pn(e){if(e==null)return ze;let t;try{t=e.getItem(fn)}catch{return ze}if(t===null)return ze;let n=Aa(t);return n===null?ze:{time:mn(n,"time")??ze.time,author:mn(n,"author")??ze.author,hash:mn(n,"hash")??ze.hash}}function Pa(e,t){if(e==null)return;let n={};for(let r of ut){let o=t[r.id];o!==ze[r.id]&&(n[r.id]=o)}try{Object.keys(n).length===0?e.removeItem(fn):e.setItem(fn,JSON.stringify(n))}catch{}}function Nt(e,t,n){let r=Math.round(hn(t,n)),o={...pn(e),[t]:r};return Pa(e,o),o}function so(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-io};case"ArrowRight":return{kind:"nudge",delta:io};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}function co(e,t){return dt(e,t)}var P=require("react/jsx-runtime");var Ha=12;function La(e,t,n,r){if(e===void 0)return;if(e===Me)return n?0:void 0;let o=t.findIndex(i=>i.hash===e);return o<0?void 0:o+r}function gn(e){return Math.min(116,Math.max(36,e*12))}function Ia(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function lo(e){return e.nativeEvent.isComposing?!1:e.key==="ContextMenu"?!e.altKey&&!e.ctrlKey&&!e.metaKey:e.key==="F10"&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey}function Na(e,t){if(!(e.target instanceof Element))return;let n=e.target.closest("[data-ref-kind]");if(n===null)return;let r=n.dataset.refKind,o=n.dataset.refName;return t.find(i=>i.kind===r&&i.name===o)}function Da({commit:e,rowIndex:t,row:n,laneCount:r,rowHeight:o,top:i,selected:s,head:c,cursor:u,onSelect:m,onOpenMenu:h,onOpenRefMenu:b}){return(0,P.jsxs)("button",{type:"button",className:"gx-row",style:{top:i},"data-selected":s?"true":"false","data-head":c?"true":"false","data-cursor":u?"true":"false","data-row-index":String(t),"data-testid":"git-history-row",title:`${e.hash.slice(0,7)} ${e.subject}`,onClick:()=>m(e.hash),onContextMenu:a=>{let g=Na(a,e.refs),v=g===void 0?void 0:Ur(g);if(v!==void 0&&b!==void 0){a.preventDefault(),a.stopPropagation(),b(v,a.clientX,a.clientY,a.currentTarget);return}h!==void 0&&(a.preventDefault(),a.stopPropagation(),h(a.clientX,a.clientY,a.currentTarget))},onKeyDown:a=>{if(h===void 0||!lo(a))return;a.preventDefault(),a.stopPropagation();let g=a.currentTarget.getBoundingClientRect();h(g.left,g.bottom,a.currentTarget)},children:[n===void 0?(0,P.jsx)("span",{className:"gx-graph",style:{width:gn(r)}}):(0,P.jsx)(eo,{row:n,laneCount:r,height:o}),(0,P.jsxs)("span",{className:"gx-subject",children:[(0,P.jsx)("span",{className:"gx-refs","data-testid":"git-history-refs",children:e.refs.map(a=>(0,P.jsxs)("span",{className:"gx-ref","data-kind":a.kind,"data-ref-kind":a.kind,"data-ref-name":a.name,children:[(0,P.jsx)("span",{className:"gx-ref-name",children:Qr(a.name)}),(0,P.jsx)("span",{className:"gx-ref-tip",role:"tooltip",children:a.name})]},`${a.kind}:${a.name}`))}),(0,P.jsx)("span",{className:"gx-subject-text",children:e.subject})]}),(0,P.jsx)("span",{className:"gx-time",title:new Date(e.time*1e3).toLocaleString(),children:on(e.time)}),(0,P.jsx)("span",{className:"gx-author",children:e.author}),(0,P.jsx)("span",{className:"gx-hash",children:e.hash.slice(0,7)})]})}function Fa({summary:e,laneCount:t,rowHeight:n,top:r,selected:o,cursor:i,t:s,onSelect:c}){let u=gn(t),h=u/Math.max(1,t)/2,b=0,a=0,g=0;for(let v of e.groups)for(let W of v.files){let I=e.stats.get(W.path);I!==void 0&&(b+=I.additions??0,a+=I.deletions??0,g+=1)}return(0,P.jsxs)("button",{type:"button",className:"gx-row gx-uncommitted",style:{top:r},"data-selected":o?"true":"false","data-cursor":i?"true":"false","data-testid":"git-uncommitted-row",title:s("uncommitted.hint"),onClick:c,children:[(0,P.jsx)("svg",{className:"gx-graph",width:u,height:n,viewBox:`0 0 ${String(u)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:(0,P.jsx)("circle",{"data-testid":"git-uncommitted-node",cx:h,cy:n/2,r:3.6,fill:"none",stroke:"var(--gx-accent)",strokeWidth:1.6,"aria-hidden":"true"})}),(0,P.jsx)("span",{className:"gx-subject gx-uncommitted-label",children:(0,P.jsx)("span",{className:"gx-subject-text",children:`${s("uncommitted.label")} (${String(e.fileCount)})`})}),(0,P.jsx)("span",{className:"gx-time",children:g===0?null:(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)("span",{className:"gx-add",children:`+${String(b)}`})," ",(0,P.jsx)("span",{className:"gx-del",children:`-${String(a)}`})]})}),(0,P.jsx)("span",{className:"gx-author"}),(0,P.jsx)("span",{className:"gx-hash"})]})}var Wa=[{id:"graph",key:"history.col.graph"},{id:"subject",key:"history.col.subject"},{id:"time",key:"history.col.time"},{id:"author",key:"history.col.author"},{id:"hash",key:"history.col.hash"}];function Ba({widths:e,gutter:t,t:n,onPointerDown:r,onPointerMove:o,onPointerEnd:i,onKeyDown:s,onReset:c}){let u=m=>ut.find(h=>h.id===m);return(0,P.jsx)("div",{className:"gx-colhead","data-testid":"git-history-colhead",style:{paddingRight:t===0?void 0:t},children:Wa.map(m=>{let h=m.id==="graph"||m.id==="subject"?void 0:u(m.id);return(0,P.jsxs)("span",{className:`gx-colhead-cell gx-colhead-${m.id}`,children:[(0,P.jsx)("span",{className:"gx-colhead-label",children:n(m.key)}),h===void 0?null:(0,P.jsx)("span",{className:"gx-col-handle",role:"separator","aria-orientation":"vertical","aria-label":`${n("history.col.resize")}: ${n(m.key)}`,"aria-valuemin":h.min,"aria-valuemax":h.max,"aria-valuenow":e[h.id],title:n("history.col.resizeHint"),tabIndex:0,"data-testid":`gx-col-handle-${h.id}`,onPointerDown:b=>r(h.id,b),onPointerMove:o,onPointerUp:i,onPointerCancel:i,onLostPointerCapture:i,onKeyDown:b=>s(h.id,b),onDoubleClick:()=>c(h.id)})]},m.id)})})}function uo(e){let{commits:t,graph:n,selectedHash:r,headHash:o,total:i,hasMore:s,loadingMore:c,loadError:u,searching:m,search:h,t:b,onSelect:a,onLoadMore:g,onSearch:v,onSelectUncommitted:W,onCommitMenu:I,onRefMenu:A,memory:T}=e,S=(0,X.useRef)(null),[D,de]=(0,X.useState)(0),[Z,z]=(0,X.useState)(0),ee=(0,X.useRef)(!1),[ae]=(0,X.useState)(()=>e.columnStorage===void 0?Ia():e.columnStorage),[K,w]=(0,X.useState)(()=>pn(ae)),[f,J]=(0,X.useState)(0),H=zn(hr),$=(0,X.useRef)(null),[B,E]=(0,X.useState)(void 0),V=e.workingTree,G=V!==void 0&&V.fileCount>0,_=G?1:0,j=t.length+_,te=r===void 0?-1:r===Me?G?0:-1:t.findIndex(y=>y.hash===r)+(G?1:0),M=B===void 0?void 0:B<_?Me:t[B-_]?.hash,me=(0,X.useRef)(void 0),se=(0,X.useCallback)(y=>{if(T!==void 0){let k=y===void 0?void 0:y<_?Me:t[y-_]?.hash;k===void 0?delete T.cursor:T.cursor=k}E(y)},[T,t,_]),ye=(0,X.useRef)(T?.cursor),We=(0,X.useRef)(T?.scrollTop);(0,X.useEffect)(()=>{if(ye.current===void 0)return;if(B!==void 0){ye.current=void 0;return}let y=La(ye.current,t,G,_);y!==void 0&&(ye.current=void 0,se(y))},[t,B,G,_]),(0,X.useEffect)(()=>{let y=S.current,k=We.current;y===null||k===void 0||(We.current=void 0,y.scrollTop=k,de(y.scrollTop))},[]),(0,X.useEffect)(()=>{let y=S.current;if(y===null)return;let k=()=>{z(y.clientHeight),J(Math.max(0,y.offsetWidth-y.clientWidth))};if(k(),typeof ResizeObserver>"u")return;let re=new ResizeObserver(k);return re.observe(y),()=>re.disconnect()},[t.length]),(0,X.useEffect)(()=>{c||(ee.current=!1)},[c]);let Le=(0,X.useCallback)(()=>{!s||c||ee.current||(ee.current=!0,g())},[s,c,g]),ve=y=>{let k=y.currentTarget;de(k.scrollTop),T!==void 0&&(T.scrollTop=k.scrollTop),k.scrollTop+k.clientHeight>=k.scrollHeight-160&&Le()};(0,X.useEffect)(()=>{let y=M;if(y===void 0)return;let k=y===Me?G?0:-1:t.findIndex(re=>re.hash===y)+_;k!==B&&k>=0?se(k):k<0&&se(void 0)},[t,B,M,G,_]),(0,X.useEffect)(()=>{let y=me.current!==r;me.current=r,!(!y||B===void 0||r===void 0)&&te>=0&&te!==B&&se(te)},[r,t,B,te]),(0,X.useEffect)(()=>{if(B===void 0)return;let y=S.current;if(y===null)return;let k=pr({scrollTop:y.scrollTop,viewport:y.clientHeight===0?480:y.clientHeight,rowHeight:H,index:B,rowCount:j});k!==y.scrollTop&&(y.scrollTop=k,de(k),T!==void 0&&(T.scrollTop=k))},[B,j,H,T]),(0,X.useEffect)(()=>{if(B===void 0)return;let y=B-_;y<0||!sr(y,t.length,Ha)||Le()},[B,t.length,Le,_]);let $e=(0,X.useCallback)(y=>{if(I!==void 0&&lo(y)){let he=B??(te>=0?te:void 0);if(he===void 0||he<_)return;let Ze=t[he-_];if(Ze===void 0)return;let be=ln(Ze);if(be===void 0)return;y.preventDefault(),se(he);let et=S.current?.querySelector(`[data-testid="git-history-row"][data-row-index="${String(he)}"]`),gt=et?.getBoundingClientRect();I(be,{x:gt?.left??0,y:gt?.bottom??0},et??y.currentTarget);return}let k=Tt({key:y.key,composing:y.nativeEvent.isComposing,alt:y.altKey,ctrl:y.ctrlKey,meta:y.metaKey,shift:y.shiftKey});if(k===null)return;y.preventDefault();let re=B??(te>=0?te:void 0),ue=Mt(re,k,j,St(Z===0?480:Z,H));if(ue===void 0)return;if(se(ue),ue===0&&G){W?.();return}let ke=t[ue-_];ke!==void 0&&a(ke.hash)},[t,B,G,Z,I,a,W,j,H,_,te]),Pe=Pt(Array.from({length:j},(y,k)=>k),{scrollTop:D,height:Z===0?480:Z,rowHeight:H}),Be=Math.max(1,yr(n)),Ye=(0,X.useCallback)((y,k)=>{if(!(k.button!==0||$.current!==null)){k.preventDefault(),k.stopPropagation();try{k.currentTarget.setPointerCapture(k.pointerId)}catch{return}$.current={pointerId:k.pointerId,startX:k.clientX,baseWidth:K[y],restWidth:K[y],id:y},document.body.classList.add("gx-col-resizing")}},[K]),Qe=(0,X.useCallback)(y=>{let k=$.current;if(k===null||k.pointerId!==y.pointerId)return;let re=hn(k.id,k.baseWidth+y.clientX-k.startX);w(ue=>({...ue,[k.id]:re}))},[]),O=(0,X.useCallback)(y=>{let k=$.current;if(k===null||k.pointerId!==y.pointerId)return;$.current=null,document.body.classList.remove("gx-col-resizing");try{y.currentTarget.releasePointerCapture(y.pointerId)}catch{}let re=k.baseWidth+y.clientX-k.startX;if(co(re,k.baseWidth)){w(ue=>({...ue,[k.id]:k.restWidth}));return}w(Nt(ae,k.id,re))},[ae]),we=(0,X.useCallback)(y=>{w(Nt(ae,y,ze[y]))},[ae]),ge=(0,X.useCallback)((y,k)=>{if(k.nativeEvent.isComposing)return;let re=so(k.key,k.altKey||k.ctrlKey||k.metaKey||k.shiftKey);if(re===null)return;if(k.preventDefault(),k.stopPropagation(),re.kind==="reset"){we(y);return}let ue=ut.find(he=>he.id===y);if(ue===void 0)return;let ke=re.kind==="nudge"?K[y]+re.delta:re.kind==="min"?ue.min:ue.max;w(Nt(ae,y,ke))},[we,ae,K]),fe=(0,X.useMemo)(()=>({"--gx-col-graph":`${String(gn(Be))}px`,"--gx-col-time":`${String(K.time)}px`,"--gx-col-author":`${String(K.author)}px`,"--gx-col-hash":`${String(K.hash)}px`,"--gx-row-h":`${String(H)}px`}),[Be,H,K]),Ie=h.trim()!=="",Ue=Ie?b("history.noMatch"):e.emptyTitle??b("history.empty"),ot=Ie?void 0:e.emptyDescription;return(0,P.jsxs)("section",{className:"gx-pane","data-testid":"git-history",style:fe,children:[(0,P.jsxs)("header",{className:"gx-pane-head",children:[(0,P.jsx)("span",{children:b("history.title")}),(0,P.jsx)("span",{className:"gx-count",children:`${String(t.length)} / ${String(i)}`}),(0,P.jsx)("span",{className:"gx-spacer"}),(0,P.jsx)("input",{className:"gx-filter",type:"search",value:h,spellCheck:!1,placeholder:b("history.search"),"aria-label":b("history.search"),"data-testid":"gx-history-search",onChange:y=>v(y.currentTarget.value)})]}),t.length===0&&!(G&&!Ie)?(0,P.jsxs)("div",{className:"gx-empty",children:[(0,P.jsx)("strong",{children:Ue}),ot===void 0?null:(0,P.jsx)("span",{children:ot}),e.onRetry===void 0?null:(0,P.jsx)("button",{type:"button",className:"gx-btn",onClick:e.onRetry,children:e.retryLabel??b("action.retry")})]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Ba,{widths:K,gutter:f,t:b,onPointerDown:Ye,onPointerMove:Qe,onPointerEnd:O,onKeyDown:ge,onReset:we}),(0,P.jsx)("div",{className:"gx-scroll",ref:S,tabIndex:0,"data-testid":"git-history-scroll","data-page-keys":"own",onScroll:ve,onKeyDown:$e,children:(0,P.jsx)("div",{className:"gx-vlist",style:{height:j*H},children:Pe.rows.map(y=>{let k=y*H;if(y===0&&G&&V!==void 0)return(0,P.jsx)(Fa,{summary:V,laneCount:Be,rowHeight:H,top:k,selected:r===Me,cursor:B===0,t:b,onSelect:()=>{se(0),W?.()}},"uncommitted");let re=y-_,ue=t[re];return ue===void 0?null:(0,P.jsx)(Da,{commit:ue,rowIndex:y,row:n[re],laneCount:Be,rowHeight:H,top:k,selected:ue.hash===r,head:ue.hash===o,cursor:y===B,onSelect:ke=>{se(y),a(ke)},onOpenMenu:I===void 0?void 0:(ke,he,Ze)=>{let be=ln(ue);be!==void 0&&(se(y),I(be,{x:ke,y:he},Ze))},onOpenRefMenu:A===void 0?void 0:(ke,he,Ze,be)=>A(ke,{x:he,y:Ze},be)},ue.hash)})})})]}),(0,P.jsxs)("footer",{className:"gx-loadbar",children:[(0,P.jsx)("span",{children:`${b("history.loaded")} ${String(t.length)}`}),u===void 0?null:(0,P.jsx)("span",{className:"gx-del",children:u}),m?(0,P.jsx)("span",{className:"gx-search-status",children:b("history.searching")}):null,(0,P.jsx)("span",{className:"gx-spacer"}),s?(0,P.jsx)("button",{type:"button",className:"gx-linkbtn",disabled:c,onClick:Le,children:b(c?"history.loading":"history.loadMore")}):(0,P.jsx)("span",{children:t.length===0?"":b("history.noMore")})]})]})}var Ke=require("react");var x=require("react/jsx-runtime"),Ga={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},Oa={position:"fixed",zIndex:61,width:"min(320px, calc(100vw - 16px))",padding:12,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 12px 32px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},je={display:"flex",flexDirection:"column",gap:4,marginTop:10},mt={width:"100%",boxSizing:"border-box",padding:"5px 8px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit"},ft="var(--dsw-alias-label-error, crimson)",_a={display:"flex",gap:8,marginTop:12,justifyContent:"flex-end"},yn={padding:"4px 12px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit",cursor:"pointer"};function mo(e){return e.slice(0,7)}function Dt(e,t){return t(`commit.action.error.${e}`)}function za(e,t){return t(e==="add-tag"?"commit.action.addTag.title":e==="create-branch"?"commit.action.createBranch.title":e==="cherry-pick"?"commit.action.cherryPick.title":e==="revert"?"commit.action.revert.title":e==="merge"?"commit.action.merge.title":e==="rebase"?"commit.action.rebase.title":e==="reset"?"commit.action.reset.title":e==="delete-tag"?"ref.action.deleteTag.title":e==="rename-branch"?"ref.action.renameBranch.title":e==="delete-branch"?"ref.action.deleteBranch.title":"commit.action.checkout.title")}function Ka(e,t,n){return e.kind==="checkout"?n(t?"commit.action.checkout.submitting":"commit.action.checkout.submit"):e.kind==="cherry-pick"?n(t?"commit.action.cherryPick.submitting":"commit.action.cherryPick.submit"):e.kind==="revert"?n(t?"commit.action.revert.submitting":"commit.action.revert.submit"):e.kind==="merge"?n(t?"commit.action.merge.submitting":"commit.action.merge.submit"):e.kind==="rebase"?n(t?"commit.action.rebase.submitting":"commit.action.rebase.submit"):e.kind==="reset"?n(t?"commit.action.reset.submitting":"commit.action.reset.submit"):e.kind==="delete-tag"?n(t?"ref.action.deleteTag.submitting":"ref.action.deleteTag.submit"):e.kind==="rename-branch"?n(t?"ref.action.renameBranch.submitting":"ref.action.renameBranch.submit"):e.kind==="delete-branch"?n(t?"ref.action.deleteBranch.submitting":"ref.action.deleteBranch.submit"):e.kind==="create-branch"&&e.checkout===!0?n("commit.action.createBranch.submitCheckedOut"):n(t?"commit.action.submitting":"commit.action.submit")}function bn({value:e,checked:t,label:n,hint:r,disabled:o,onPick:i}){return(0,x.jsxs)("label",{style:{display:"flex",alignItems:"flex-start",gap:6,marginTop:6},children:[(0,x.jsx)("input",{type:"radio",name:"gx-commit-action-reset-mode",value:e,checked:t,disabled:o,onChange:()=>i(e),autoFocus:e==="soft","data-testid":`gx-commit-action-reset-${e}`}),(0,x.jsxs)("span",{children:[(0,x.jsx)("span",{style:{display:"block"},children:n}),(0,x.jsx)("span",{style:{display:"block",opacity:.7},children:r})]})]})}function fo({value:e,checked:t,label:n,onPick:r}){return(0,x.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[(0,x.jsx)("input",{type:"radio",name:"gx-commit-action-tag-kind",value:e,checked:t,onChange:()=>r(e),"data-testid":`gx-commit-action-tag-kind-${e}`}),n]})}function ho({state:e,anchor:t,t:n,onEdit:r,onSubmit:o,onClose:i,returnFocus:s,branch:c}){let u=(0,Ke.useRef)(null),m=(0,Ke.useRef)(s);m.current=s;let[h,b]=(0,Ke.useState)({left:t.x,top:t.y}),a=e.phase==="submitting",g=(0,Ke.useRef)(i);g.current=i,(0,Ke.useEffect)(()=>{let f=u.current;if(f===null)return;let J=8,H=Math.min(Math.max(t.x,J),Math.max(J,window.innerWidth-f.offsetWidth-J)),$=Math.min(Math.max(t.y,J),Math.max(J,window.innerHeight-f.offsetHeight-J));b({left:H,top:$})},[t.x,t.y]),(0,Ke.useEffect)(()=>{let f=H=>{a||H.target instanceof Node&&u.current?.contains(H.target)!==!0&&g.current()},J=H=>{H.key!=="Escape"||H.isComposing||a||(H.preventDefault(),H.stopPropagation(),g.current())};return document.addEventListener("pointerdown",f),document.addEventListener("keydown",J,!0),()=>{document.removeEventListener("pointerdown",f),document.removeEventListener("keydown",J,!0)}},[a]),(0,Ke.useEffect)(()=>()=>{m.current()?.focus({preventScroll:!0})},[]);let v=za(e.kind,n),W=e.error??(e.issue===void 0?void 0:Dt(e.issue,n)),I=e.kind==="create-branch"&&e.checkout===!0,A=e.kind==="cherry-pick"||e.kind==="revert"?e.target.parents?.length??0:0,T=A>1&&e.mainline===void 0,S=e.resetMode??"soft",D=sn(e,c),de=e.kind==="reset"&&c==null,Z=cn(e,c),z=e.ref,ee=e.kind==="delete-tag"||e.kind==="delete-branch",ae=f=>{f.preventDefault(),a||o()},K=(0,x.jsx)("div",{ref:u,className:"gx-commit-action",role:"dialog","aria-label":v,"data-testid":"gx-commit-action",style:{...Ga,...Oa,...h},children:(0,x.jsxs)("form",{onSubmit:ae,noValidate:!0,children:[(0,x.jsx)("strong",{style:{display:"block"},children:v}),(0,x.jsx)("span",{style:{display:"block",marginTop:2,opacity:.7,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},title:`${z===void 0?"":`${z.name} @ `}${e.target.hash} ${e.target.subject}`,children:z===void 0?`${mo(e.target.hash)} ${e.target.subject}`:`${z.name} @ ${mo(e.target.hash)}`}),e.kind==="checkout"?(0,x.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.checkout.hint")}):e.kind==="cherry-pick"||e.kind==="revert"?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:e.kind==="cherry-pick"?n("commit.action.cherryPick.hint"):n("commit.action.revert.hint")}),A>1?(0,x.jsxs)("label",{style:je,children:[(0,x.jsx)("span",{children:n("commit.action.mainline")}),(0,x.jsxs)("select",{"data-testid":"gx-commit-action-mainline",style:mt,value:e.mainline===void 0?"":String(e.mainline),disabled:a,autoFocus:!0,onChange:f=>{let J=f.currentTarget.value;J!==""&&r({mainline:Number(J)})},children:[(0,x.jsx)("option",{value:"",disabled:!0,children:n("commit.action.mainlinePlaceholder")}),Array.from({length:A},(f,J)=>J+1).map(f=>(0,x.jsx)("option",{value:f,children:f},f))]}),T?(0,x.jsx)("span",{"data-testid":"gx-commit-action-mainline-hint",style:{opacity:.7},children:Dt("mainlineRequired",n)}):null]}):null]}):e.kind==="merge"?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.merge.hint")}),(0,x.jsxs)("label",{style:{...je,flexDirection:"row",alignItems:"center",gap:6},children:[(0,x.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-no-ff",checked:e.noFastForward!==!1,disabled:a,onChange:f=>r({noFastForward:f.currentTarget.checked}),autoFocus:!0}),(0,x.jsx)("span",{children:n("commit.action.merge.noFastForward")})]})]}):e.kind==="rebase"?(0,x.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.rebase.hint")}):e.kind==="reset"?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.hint")}),de?(0,x.jsx)("p",{"data-testid":"gx-commit-action-reset-detached",style:{margin:"6px 0 0",opacity:.85},children:n("commit.action.reset.detached")}):null,(0,x.jsxs)("fieldset",{style:{...je,border:0,padding:0},children:[(0,x.jsx)("legend",{style:{padding:0},children:n("commit.action.reset.mode")}),(0,x.jsx)(bn,{value:"soft",checked:S==="soft",label:n("commit.action.reset.soft"),hint:n("commit.action.reset.softHint"),disabled:a,onPick:f=>r({resetMode:f})}),(0,x.jsx)(bn,{value:"mixed",checked:S==="mixed",label:n("commit.action.reset.mixed"),hint:n("commit.action.reset.mixedHint"),disabled:a,onPick:f=>r({resetMode:f})}),(0,x.jsx)(bn,{value:"hard",checked:S==="hard",label:n("commit.action.reset.hard"),hint:n("commit.action.reset.hardHint"),disabled:a,onPick:f=>r({resetMode:f})})]}),S==="hard"?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.branchHint")}),(0,x.jsxs)("label",{style:je,children:[(0,x.jsx)("span",{children:n("commit.action.reset.branchLabel")}),(0,x.jsx)("input",{"data-testid":"gx-commit-action-name",style:mt,value:e.name,placeholder:c??"",spellCheck:!1,autoComplete:"off",disabled:a,onChange:f=>r({name:f.currentTarget.value}),autoFocus:!0})]})]}):null,D===null||e.name===""?null:(0,x.jsx)("div",{"data-testid":"gx-commit-action-reset-warning",style:{marginTop:8,color:"var(--dsw-alias-label-warning, #a15c00)"},children:Dt(D,n)})]}):e.kind==="rename-branch"?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("ref.action.renameBranch.hint")}),(0,x.jsxs)("label",{style:je,children:[(0,x.jsx)("span",{children:n("ref.action.renameBranch.label")}),(0,x.jsx)("input",{"data-testid":"gx-commit-action-name",style:mt,value:e.name,placeholder:n("ref.action.renameBranch.placeholder"),spellCheck:!1,autoComplete:"off",disabled:a,onChange:f=>r({name:f.currentTarget.value}),onFocus:f=>f.currentTarget.select(),autoFocus:!0})]})]}):e.kind==="delete-tag"?(0,x.jsx)("p",{"data-testid":"gx-commit-action-danger",style:{margin:"8px 0 0",color:ft},children:n("ref.action.deleteTag.hint")}):e.kind==="delete-branch"?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("p",{"data-testid":"gx-commit-action-danger",style:{margin:"8px 0 0",color:ft},children:n("ref.action.deleteBranch.hint")}),Z===null?null:(0,x.jsx)("div",{"data-testid":"gx-commit-action-ref-warning",style:{marginTop:8,color:ft},children:Dt(Z,n)})]}):(0,x.jsxs)("label",{style:je,children:[(0,x.jsx)("span",{children:n("commit.action.name")}),(0,x.jsx)("input",{"data-testid":"gx-commit-action-name",style:mt,value:e.name,placeholder:e.kind==="add-tag"?n("commit.action.namePlaceholder.tag"):n("commit.action.namePlaceholder.branch"),spellCheck:!1,autoComplete:"off",disabled:a,onChange:f=>r({name:f.currentTarget.value}),onFocus:f=>f.currentTarget.select(),autoFocus:!0})]}),e.kind==="create-branch"?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)("label",{style:{...je,flexDirection:"row",alignItems:"center",gap:6},children:[(0,x.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-checkout",checked:e.checkout===!0,disabled:a,onChange:f=>r({checkout:f.currentTarget.checked})}),(0,x.jsx)("span",{children:n("commit.action.createBranch.checkout")})]}),(0,x.jsx)("p",{style:{margin:"6px 0 0",opacity:.7},children:n(I?"commit.action.createBranch.checkoutHint":"commit.action.createBranch.hint")})]}):null,e.kind==="add-tag"?(0,x.jsxs)("fieldset",{style:{...je,border:0,padding:0},children:[(0,x.jsx)("legend",{style:{padding:0},children:n("commit.action.tagKind")}),(0,x.jsxs)("div",{style:{display:"flex",gap:16},children:[(0,x.jsx)(fo,{value:"lightweight",checked:e.tagKind==="lightweight",label:n("commit.action.lightweight"),onPick:f=>r({tagKind:f})}),(0,x.jsx)(fo,{value:"annotated",checked:e.tagKind==="annotated",label:n("commit.action.annotated"),onPick:f=>r({tagKind:f})})]})]}):null,e.kind==="add-tag"&&e.tagKind==="annotated"?(0,x.jsxs)("label",{style:je,children:[(0,x.jsx)("span",{children:n("commit.action.message")}),(0,x.jsx)("textarea",{"data-testid":"gx-commit-action-message",style:{...mt,minHeight:56,resize:"vertical"},value:e.message,disabled:a,onChange:f=>r({message:f.currentTarget.value})})]}):null,W===void 0?null:(0,x.jsx)("div",{role:"alert","data-testid":"gx-commit-action-error",style:{marginTop:10,color:"var(--dsw-alias-label-error, crimson)"},children:W}),e.notice===void 0?null:(0,x.jsx)("div",{role:"status","data-testid":"gx-commit-action-notice",style:{marginTop:10,opacity:.85},children:e.notice}),(0,x.jsxs)("div",{style:_a,children:[(0,x.jsx)("button",{type:"button",style:yn,"data-testid":"gx-commit-action-cancel",disabled:a,onClick:i,children:n("commit.action.cancel")}),(0,x.jsx)("button",{type:"submit",style:ee?{...yn,borderColor:ft,color:ft}:yn,"data-testid":"gx-commit-action-submit",disabled:a||D!==null||de||T||Z!==null,autoFocus:e.kind==="checkout"||e.kind==="rebase",children:Ka(e,a,n)})]})]})}),w=qe().createPortal;return w===void 0||typeof document>"u"?K:w(K,document.body)}var Ee=require("react");var nt=require("react/jsx-runtime");function $a(e){return{id:e.id,label:e.label,...e.disabled===!0?{disabled:!0}:{}}}function vn({entries:e,anchor:t,onSelect:n,onClose:r,returnFocus:o}){let i=qe(),s=(0,Ee.useRef)(o);s.current=o,(0,Ee.useEffect)(()=>()=>{s.current()?.focus({preventScroll:!0})},[]);let c=(0,Ee.useCallback)(u=>{n(u),r()},[n,r]);if(i.Menu!==void 0){let u=i.Menu;return(0,nt.jsx)(u,{open:!0,contextual:!0,portal:!0,autoFocus:!0,anchor:null,items:e.map($a),onSelect:c,onClose:r,anchorPoint:{x:t.x,y:t.y},getAnchorRect:()=>new DOMRect(t.x,t.y,0,0),returnFocus:()=>s.current(),listClassName:"gx-commit-menu-list"})}return(0,nt.jsx)(Xa,{entries:e,anchor:t,onSelect:c,onClose:r})}var Va={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},qa={position:"fixed",zIndex:60,minWidth:208,maxWidth:"min(320px, calc(100vw - 16px))",padding:4,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},xn={display:"flex",alignItems:"center",width:"100%",minHeight:26,padding:"0 10px",border:0,borderRadius:5,background:"transparent",color:"inherit",font:"inherit",textAlign:"left",cursor:"pointer"},ja={...xn,opacity:.45,cursor:"default"},Ua={marginLeft:"auto",paddingLeft:12,color:"inherit",opacity:.9,fontSize:"0.92em",whiteSpace:"nowrap"};function Xa({entries:e,anchor:t,onSelect:n,onClose:r}){let o=(0,Ee.useRef)(null),[i,s]=(0,Ee.useState)(null),[c,u]=(0,Ee.useState)({left:t.x,top:t.y});(0,Ee.useEffect)(()=>{let a=o.current;if(a===null)return;let g=8,v=a.offsetWidth,W=a.offsetHeight,I=Math.min(Math.max(t.x,g),Math.max(g,window.innerWidth-v-g)),A=Math.min(Math.max(t.y,g),Math.max(g,window.innerHeight-W-g));u({left:I,top:A})},[t.x,t.y]),(0,Ee.useEffect)(()=>{let a=v=>{v.target instanceof Node&&o.current?.contains(v.target)!==!0&&r()},g=v=>{v.key!=="Escape"||v.isComposing||(v.preventDefault(),v.stopPropagation(),r())};return document.addEventListener("pointerdown",a),document.addEventListener("keydown",g,!0),()=>{document.removeEventListener("pointerdown",a),document.removeEventListener("keydown",g,!0)}},[r]),(0,Ee.useEffect)(()=>{o.current?.querySelector('[role="menuitem"]:not([disabled])')?.focus({preventScroll:!0})},[]);let m=a=>{let g=Array.from(o.current?.querySelectorAll('[role="menuitem"]:not([disabled])')??[]);if(g.length===0)return;let v=g.findIndex(I=>I===document.activeElement),W;a.key==="ArrowDown"?W=v<0?0:(v+1)%g.length:a.key==="ArrowUp"?W=v<0?g.length-1:(v-1+g.length)%g.length:a.key==="Home"?W=0:a.key==="End"&&(W=g.length-1),W!==void 0&&(a.preventDefault(),a.stopPropagation(),g[W]?.focus({preventScroll:!0}))},h=(0,nt.jsx)("div",{ref:o,className:"gx-commit-menu",role:"menu","data-testid":"gx-commit-menu",style:{...Va,...qa,...c},onKeyDown:m,onContextMenu:a=>a.preventDefault(),children:e.map(a=>(0,nt.jsxs)("button",{type:"button",role:"menuitem",className:"gx-commit-menu-item","data-testid":"gx-commit-menu-item","data-action":a.id,disabled:a.disabled===!0,title:a.reason,"aria-description":a.reason,style:a.disabled===!0?ja:i===a.id?{...xn,background:"var(--gx-hover)"}:xn,onMouseEnter:()=>s(a.id),onMouseLeave:()=>s(g=>g===a.id?null:g),onClick:()=>n(a.id),children:[a.label,a.disabled===!0&&a.reason!==void 0?(0,nt.jsx)("span",{style:Ua,children:a.reason}):null]},a.id))}),b=qe().createPortal;return b===void 0||typeof document>"u"?h:b(h,document.body)}function wn(e,t,n){let r=t.trim();return{sessionId:e,skip:Math.max(0,Math.trunc(n)),limit:100,...r===""?{}:{search:r}}}function po(){let e=new Map;return{forSession(t){let n=t??"",r=e.get(n);if(r!==void 0)return r;let o={history:{},changes:{}};return e.set(n,o),o}}}var kn="git-explorer.detailHeight";function go(e){return Math.min(88,Math.max(6,e))}function rt(e,t){let n=Math.max(180,t-120);return Math.min(n,Math.max(180,e))}function ht(e,t){let n=t>0?t:600;return go(Math.round(e/n*1e3)/10)}function yo(e,t){let n=t>0?t:600;return e/100*n}function bo(e){if(e==null)return null;let t;try{t=e.getItem(kn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<6||n>88?null:n}function Ft(e,t){let n=Math.round(go(t)*10)/10;if(e!=null)try{e.setItem(kn,String(n))}catch{}return n}function xo(e){if(e!=null)try{e.removeItem(kn)}catch{}}function vo(e,t){if(t)return null;switch(e){case"ArrowUp":return{kind:"nudge",delta:16};case"ArrowDown":return{kind:"nudge",delta:-16};case"Home":return{kind:"max"};case"End":return{kind:"min"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var Q=require("react");function pt(e){return e.split(/[\\/]/u).filter(Boolean).at(-1)??e}function wo(e){let t=e.length;for(;t>0;){let n=e.charAt(t-1);if(n!=="/"&&n!=="\\")break;t-=1}return e.slice(0,t)}function ko(e,t){let n=wo(e);if(n!==""){for(let r of t)if(wo(r.path)===n)return r.workspaceId}}function Co(e,t){let n=t.trim().toLowerCase();return n===""?e:e.filter(r=>r.title.toLowerCase().includes(n)||r.path.toLowerCase().includes(n))}var Ae=require("react/jsx-runtime"),Ro=320,Ja="min(420px, 100vw - 32px)",So=5,Wt=8,Ya=Object.freeze([]);function Qa(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,gap:So,margin:Wt}):Za(t,n)}function Za(e,t){let[n,r]=(0,Q.useState)(void 0);return(0,Q.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=t.current;if(o===null)return;let i=o.getBoundingClientRect(),s=typeof window>"u"?void 0:window,c=Math.min(Ro,(s?.innerWidth??Ro)-Wt*2),u=Math.max(Wt,Math.min(i.left,(s?.innerWidth??c)-c-Wt));r({position:"fixed",left:u,top:i.bottom+So,width:c,maxWidth:Ja})},[e,t]),n}function es(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}ts(t,n,o,i)}function ts(e,t,n,r){(0,Q.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[e,t,n,r])}function ns(e,t,n){if(e===0)return-1;if(t<0)return 0;let r=t+n;return r<0?0:r>e-1?e-1:r}function To(e){let{t,available:n,watch:r,list:o,startSession:i}=e;function s({root:c}){let[u,m]=(0,Q.useState)(!1),[h,b]=(0,Q.useState)(""),[a,g]=(0,Q.useState)(-1),[v,W]=(0,Q.useState)(null),I=(0,Q.useRef)(null),A=(0,Q.useRef)(null),T=(0,Q.useRef)(null),S=(0,Q.useRef)(null),D=(0,Q.useRef)(null),de=(0,Q.useRef)(!1),Z=(0,Q.useId)(),z=qe(),ee=z.createPortal!==void 0,ae=o===void 0?Ya:o(),K=i!==void 0&&(n===void 0||n()),[,w]=(0,Q.useState)(0);(0,Q.useEffect)(()=>{if(!(K||r===void 0))return r(()=>w(M=>M+1))},[K,r]);let f=(0,Q.useMemo)(()=>Co(ae,h),[ae,h]),J=ko(c,ae),H=(0,Q.useCallback)(()=>{m(!1),b(""),W(null)},[]),$=(0,Q.useCallback)(()=>{de.current=!0,H(),I.current?.focus({preventScroll:!0})},[H]),B=(0,Q.useCallback)(()=>{de.current=!0,H()},[H]);(0,Q.useLayoutEffect)(()=>{u&&S.current?.focus({preventScroll:!0})},[u]),(0,Q.useLayoutEffect)(()=>{if(u||!de.current)return;de.current=!1;let M=document.activeElement;(M===null||M===document.body||M===I.current||A.current?.contains(M)===!0)&&I.current?.focus({preventScroll:!0})},[u]),(0,Q.useEffect)(()=>{if(f.length===0){g(-1);return}let M=f.findIndex(me=>me.workspaceId===J);g(M===-1?0:M)},[f,J]),(0,Q.useEffect)(()=>{D.current?.scrollIntoView?.({block:"nearest"})},[a,f]),(0,Q.useEffect)(()=>{if(!u)return;let M=me=>{me.key!=="Escape"||me.isComposing||(me.preventDefault(),$())};return document.addEventListener("keydown",M),()=>document.removeEventListener("keydown",M)},[u,$]);let E=Qa(z,u,I,T);es(z,A,T,ee,u,B);let V=()=>{if(u){H();return}m(!0)},G=M=>{if(M.workspaceId===J){$();return}if(i!==void 0){try{i(M.workspaceId)}catch{W(t("workspace.failed"));return}$()}},_=()=>{let M=a<0?void 0:f[a];M!==void 0&&G(M)},j=M=>{if(!(M.metaKey||M.ctrlKey||M.altKey)&&!M.nativeEvent.isComposing){if(M.key==="ArrowDown"||M.key==="ArrowUp"){M.preventDefault();let me=M.key==="ArrowDown"?1:-1;g(se=>ns(f.length,se,me));return}M.key==="Enter"&&(M.preventDefault(),_())}},te=(0,Ae.jsxs)("div",{className:"gx-workspace-panel","data-testid":"gx-workspace-panel",ref:T,style:E??void 0,role:"listbox",id:Z,"aria-label":t("workspace.title"),children:[(0,Ae.jsx)("input",{className:"gx-workspace-search","data-testid":"gx-workspace-search",ref:S,type:"text",value:h,placeholder:t("workspace.search"),"aria-label":t("workspace.search"),"aria-controls":Z,onChange:M=>b(M.target.value),onKeyDown:j}),v===null?null:(0,Ae.jsx)("div",{className:"gx-workspace-failure",role:"alert",children:v}),(0,Ae.jsx)("div",{className:"gx-workspace-list",children:f.length===0?(0,Ae.jsx)("div",{className:"gx-workspace-empty",role:"note",children:ae.length===0?t("workspace.none"):t("workspace.empty")}):f.map((M,me)=>{let se=M.workspaceId===J;return(0,Ae.jsxs)("button",{type:"button",className:"gx-workspace-row","data-testid":`gx-workspace-row-${M.workspaceId}`,"data-current":se?"true":void 0,"data-active":me===a?"true":void 0,ref:me===a?D:void 0,role:"option","aria-selected":se,title:M.path,onClick:()=>G(M),children:[(0,Ae.jsx)("span",{className:"gx-workspace-row-title",children:M.title}),(0,Ae.jsx)("span",{className:"gx-workspace-row-path",children:M.path})]},M.workspaceId)})})]});return K?(0,Ae.jsxs)("div",{className:"gx-workspace-switch",ref:A,children:[(0,Ae.jsx)("button",{type:"button",className:"gx-repo gx-repo-switch","data-testid":"gx-workspace-switch",ref:I,title:c,"aria-haspopup":"listbox","aria-expanded":u,"aria-controls":u?Z:void 0,onClick:V,children:pt(c)}),u?z.createPortal===void 0?te:z.createPortal(te,document.body):null]}):(0,Ae.jsx)("span",{className:"gx-repo",title:c,children:pt(c)})}return s}var L=require("react/jsx-runtime"),ss=250,Gt={canRun:!1,canCheckout:!1,canReplay:!1,canIntegrate:!1,canReset:!1};async function cs(e,t){if(e===void 0||typeof e.run!="function")return Gt;let n=e.run,r=async u=>{try{let m=await n.call(e,u),h=He(m);return h.ok?h.result.ok||h.result.error.code!=="not-implemented":void 0}catch{return}},[o,i,s,c]=await Promise.all([r({sessionId:t,operation:"checkout",hash:st}),r({sessionId:t,operation:"cherry-pick",hash:st}),r({sessionId:t,operation:"merge",hash:st,noFastForward:!0}),r({sessionId:t,operation:"reset",hash:st,mode:"soft"})]);return o===void 0&&i===void 0&&s===void 0&&c===void 0?Gt:{canRun:!0,canCheckout:o===!0,canReplay:i===!0,canIntegrate:s===!0,canReset:c===!0}}function ls(e,t){return e===void 0?"idle":t?"loading":"no-service"}function Ao(e,t){let n=fr(e);return n!==void 0&&t.select(n.hash),t.complete?.(),n!==void 0}function ds(e,t){if(e===void 0)return()=>{};let n=e.getSnapshot().revision;return e.subscribe(()=>{let r=e.getSnapshot().revision;r!==n&&(n=r,t())})}var us={display:"flex",alignItems:"center",gap:8};function ms(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var fs=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;async function Po(e){let t=typeof navigator>"u"?void 0:navigator.clipboard;if(t!==void 0&&typeof t.writeText=="function")try{return await t.writeText(e),!0}catch{}if(typeof document>"u"||typeof document.execCommand!="function")return!1;let n=document.createElement("textarea");n.value=e,n.setAttribute("readonly",""),n.style.position="fixed",n.style.top="-1000px",n.style.opacity="0",document.body.append(n);try{return n.select(),document.execCommand("copy")}catch{return!1}finally{n.remove()}}function Bt({title:e,description:t,actionLabel:n,onAction:r}){return(0,L.jsxs)("div",{className:"gx-empty",role:"note","data-testid":"git-state",children:[(0,L.jsx)("strong",{children:e}),t===void 0?null:(0,L.jsx)("span",{children:t}),n===void 0||r===void 0?null:(0,L.jsx)("button",{type:"button",className:"gx-btn",onClick:r,children:n})]})}function Ho(e){let{workbench:t,version:n,t:r,remote:o,reference:i,referenceSourceAvailable:s,workspaces:c}=e,u=c===void 0?void 0:To({t:r,...c}),m=po();function h(b){let a=b.sessionId??t.currentSessionId(),g=(0,p.useRef)(a);g.current=a;let v=(0,p.useMemo)(()=>m.forSession(a),[m,a]),I=(b.useInput??(()=>{}))(l=>l.phase),A=(0,p.useMemo)(()=>o(),[o]),[T]=(0,p.useState)(Yn),[S,D]=(0,p.useState)(()=>({kind:ls(a,A!==void 0)})),[de,Z]=(0,p.useState)(0),[z,ee]=(0,p.useState)([]),[ae,K]=(0,p.useState)(!1),[w,f]=(0,p.useState)(!1),[J,H]=(0,p.useState)(void 0),[$,B]=(0,p.useState)(()=>v.history.selected),[E,V]=(0,p.useState)(null),[G,_]=(0,p.useState)(null),[j,te]=(0,p.useState)(null),[M,me]=(0,p.useState)(Gt),se=(0,p.useRef)(null),[ye,We]=(0,p.useState)(()=>v.history.search??""),[Le,ve]=(0,p.useState)(!1),$e=(0,p.useRef)(""),Pe=(0,p.useRef)(0),Be=(0,p.useRef)(void 0),Ye=(0,p.useRef)(v.history.selected),Qe=(0,p.useRef)(v.history.search!==void 0&&v.history.search!==""),O=(0,p.useRef)(void 0),[we,ge]=(0,p.useState)(!0),fe=(0,p.useMemo)(()=>ms(),[]),[Ie,Ue]=(0,p.useState)(()=>no(fe)),ot=(0,p.useRef)(null),y=(0,p.useRef)(null),[k,re]=(0,p.useState)(()=>bo(fe)),ue=(0,p.useRef)(null),ke=(0,p.useRef)(null),he=(0,p.useCallback)(()=>Z(l=>l+1),[]),Ze=()=>Z(l=>l+1),be=(0,p.useCallback)(l=>{v.history.selected=l,B(l)},[v]),et=(0,p.useCallback)(l=>{Be.current=l,be(l),ge(!1)},[be]),gt=(0,p.useCallback)(()=>{ge(!1)},[]),zo=(0,p.useCallback)((l,d,C)=>{be(l.hash),te(null),V({target:l,anchor:d,trigger:C,sessionId:a})},[be,a]),Ko=(0,p.useCallback)(()=>V(null),[]),$o=(0,p.useCallback)((l,d,C)=>{V(null),te(null),_({target:l,anchor:d,trigger:C,sessionId:a})},[a]),Vo=(0,p.useCallback)(()=>_(null),[]),qo=(0,p.useCallback)(()=>G!==null&&G.trigger.isConnected?G.trigger:se.current?.querySelector('[data-testid="git-history-scroll"]')??null,[G]),Rn=(0,p.useCallback)((l,d,C)=>{let F=T;if(F===void 0||a===void 0||C!==a)return;let N=i?.(a)?.notify;F.switchTo(a,l).then(Y=>{if(!Y.switched){N?.("error",F.getSnapshot().error??r("branch.switchFailed"));return}be(d),he(),F.load(a),Y.stash?.conflict===!0&&N?.("error",r("branch.stashConflict"))})},[T,a,i,be,he,r]),jo=(0,p.useCallback)(l=>{let d=G;if(_(null),d===null)return;let C=Yr(d.target,l);if(C!==void 0){Po(C);return}let F=Jr(l,d.target);if(F===void 0)return;let N=z.find(Y=>Y.refs.some(pe=>pe.kind===F.ref.kind&&pe.name===F.ref.name));if(N!==void 0){if(F.kind==="checkout-branch"){Rn(F.ref.name,N.hash,d.sessionId);return}te({state:F.kind==="checkout-tag"?Gr(F.ref,{hash:N.hash,subject:N.subject}):Br(F.kind,F.ref,{hash:N.hash,subject:N.subject}),anchor:d.anchor,trigger:d.trigger,sessionId:d.sessionId})}},[G,z,Rn]),Uo=(0,p.useCallback)(()=>E!==null&&E.trigger.isConnected?E.trigger:se.current?.querySelector('[data-testid="git-history-scroll"]')??null,[E]),Xo=(0,p.useCallback)(l=>{let d=E;if(V(null),d===null)return;let C=jr(d.target,l);if(C!==void 0){Po(C);return}let F=qr(l);F!==void 0&&te({state:Wr(F,d.target),anchor:d.anchor,trigger:d.trigger,sessionId:d.sessionId})},[E]),Jo=(0,p.useCallback)(()=>j!==null&&j.trigger.isConnected?j.trigger:se.current?.querySelector('[data-testid="git-history-scroll"]')??null,[j]),Yo=(0,p.useCallback)(l=>{te(d=>d===null?null:{...d,state:Or(d.state,l)})},[]),Qo=(0,p.useCallback)(()=>te(null),[]),Zo=(0,p.useCallback)(l=>{if(l.button!==0||y.current!==null||fs())return;let d=ot.current?.previousElementSibling;if(d instanceof HTMLElement){try{l.currentTarget.setPointerCapture(l.pointerId)}catch{return}y.current={pointerId:l.pointerId,startX:l.clientX,baseWidth:d.getBoundingClientRect().width,restWidth:Ie},document.body.classList.add("gx-pane-resizing")}},[Ie]),ei=(0,p.useCallback)(l=>{let d=y.current;d===null||d.pointerId!==l.pointerId||Ue(un(d.baseWidth+l.clientX-d.startX))},[]),_t=(0,p.useCallback)(l=>{let d=y.current;if(d===null||d.pointerId!==l.pointerId)return;y.current=null,document.body.classList.remove("gx-pane-resizing");try{l.currentTarget.releasePointerCapture(l.pointerId)}catch{}let C=d.baseWidth+l.clientX-d.startX;if(dt(C,d.baseWidth)){Ue(d.restWidth);return}Ue(It(fe,C))},[fe]),zt=(0,p.useCallback)(()=>{ro(fe),Ue(null)},[fe]),ti=(0,p.useCallback)(l=>{if(l.nativeEvent.isComposing)return;let d=oo(l.key,l.altKey||l.ctrlKey||l.metaKey||l.shiftKey);if(d===null)return;if(l.preventDefault(),l.stopPropagation(),d.kind==="reset"){zt();return}if(d.kind==="min"||d.kind==="max"){let N=d.kind==="min"?240:560;Ue(It(fe,N));return}let C=ot.current?.previousElementSibling,F=C instanceof HTMLElement?C.getBoundingClientRect().width:Ie??240;Ue(It(fe,F+d.delta))},[fe,zt,Ie]),Sn=(0,p.useCallback)(()=>{let l=ue.current?.parentElement;return l instanceof HTMLElement?l.getBoundingClientRect().height:0},[]),yt=(0,p.useCallback)(()=>Sn()||600,[Sn]),Tn=(0,p.useCallback)(()=>{let l=yt();return rt(yo(k===null?38:k,l),l)},[yt,k]),ni=(0,p.useCallback)(l=>{if(l.button!==0||ke.current!==null)return;let d=ue.current?.parentElement;if(!(d instanceof HTMLElement))return;let C=ue.current?.nextElementSibling;if(C instanceof HTMLElement){try{l.currentTarget.setPointerCapture(l.pointerId)}catch{return}ke.current={pointerId:l.pointerId,startY:l.clientY,baseHeight:C.getBoundingClientRect().height,columnHeight:d.getBoundingClientRect().height||600,restHeight:k},document.body.classList.add("gx-row-resizing")}},[k]),ri=(0,p.useCallback)(l=>{let d=ke.current;if(d===null||d.pointerId!==l.pointerId)return;let C=rt(d.baseHeight-(l.clientY-d.startY),d.columnHeight);re(ht(C,d.columnHeight))},[]),Kt=(0,p.useCallback)(l=>{let d=ke.current;if(d===null||d.pointerId!==l.pointerId)return;ke.current=null,document.body.classList.remove("gx-row-resizing");try{l.currentTarget.releasePointerCapture(l.pointerId)}catch{}let C=rt(d.baseHeight-(l.clientY-d.startY),d.columnHeight);if(dt(C,d.baseHeight)){re(d.restHeight);return}re(Ft(fe,ht(C,d.columnHeight)))},[fe]),$t=(0,p.useCallback)(()=>{xo(fe),re(null)},[fe]),oi=(0,p.useCallback)(l=>{if(l.nativeEvent.isComposing)return;let d=vo(l.key,l.altKey||l.ctrlKey||l.metaKey||l.shiftKey);if(d===null)return;if(l.preventDefault(),l.stopPropagation(),d.kind==="reset"){$t();return}let C=yt();if(d.kind==="min"||d.kind==="max"){let N=d.kind==="min"?rt(180,C):rt(C,C);re(Ft(fe,ht(N,C)));return}let F=rt(Tn()+d.delta,C);re(Ft(fe,ht(F,C)))},[yt,Tn,fe,$t]);(0,p.useEffect)(()=>()=>{y.current!==null&&document.body.classList.remove("gx-pane-resizing"),ke.current!==null&&document.body.classList.remove("gx-row-resizing")},[]),(0,p.useEffect)(()=>{if(a===void 0||b.openView===void 0)return;let l=t.views;if(l?.bind!==void 0)return l.bind(a,b.openView)},[a,b.openView,t]),(0,p.useEffect)(()=>{if(a===void 0){D({kind:"idle"});return}if(A===void 0){D({kind:"no-service"});return}let l=!0;return D({kind:"loading"}),H(void 0),Pe.current+=1,$e.current="",Qe.current?Qe.current=!1:We(""),ve(!1),Promise.resolve().then(()=>A.snapshot({sessionId:a})).then(d=>{if(!l)return;let C=He(d);if(!C.ok){D({kind:"failed",message:C.message});return}let F=C.result;if(!F.ok){D({kind:"failed",message:F.error.message===""?F.error.code:F.error.message});return}let N=F.snapshot;D({kind:"ready",snapshot:N}),ee(N.commits),K(N.commits.length<N.counts.commits);let Y=Be.current;Be.current=void 0;let pe=Ye.current;Ye.current=void 0,B(Ce=>{if(Y!==void 0)return Y;let Xe=ct(N.status).length>0;return pe!==void 0?pe===Me?Xe?pe:N.commits[0]?.hash:pe:Ce===Me?Xe?Ce:N.commits[0]?.hash:Ce!==void 0&&N.commits.some(Re=>Re.hash===Ce)?Ce:N.commits[0]?.hash})}).catch(d=>{l&&D({kind:"failed",message:Fe(d)})}),()=>{l=!1}},[a,A,de]),(0,p.useEffect)(()=>{$!==void 0&&(v.history.selected=$)},[v,$]),(0,p.useEffect)(()=>{ye===""?delete v.history.search:v.history.search=ye},[v,ye]),(0,p.useEffect)(()=>{let l=b.viewRequest;if(l==null||l.view!==De)return;let d=`${l.view}:${l.focus}`;O.current!==d&&(O.current=d,Ao(l.focus,{select:et,complete:()=>b.completeViewRequest?.()}))},[b.viewRequest,b.completeViewRequest,et]),(0,p.useEffect)(()=>{let l=t.viewFocus;if(l===void 0||a===void 0)return;let d=()=>{let C=l.take(De);C!==void 0&&Ao(C,{select:et})};return d(),l.subscribe(d)},[t,a,et]);let ii=(0,p.useMemo)(()=>gr(z),[z]),xe=S.kind==="ready"?S.snapshot:void 0,bt=(0,p.useMemo)(()=>xe===void 0?[]:ct(xe.status),[xe]),Vt=(0,p.useMemo)(()=>{let l=new Map;for(let d of xe?.stats??[])l.set(d.path,{additions:d.additions,deletions:d.deletions});return l},[xe]),xt=(0,p.useMemo)(()=>{let l=new Map;for(let d of xe?.branches??[]){let C=l.get(d.hash);C===void 0?l.set(d.hash,[{kind:d.kind,name:d.name,head:d.head}]):C.push({kind:d.kind,name:d.name,head:d.head})}return l},[xe]);(0,p.useEffect)(()=>{if(a===void 0||A===void 0||S.kind!=="ready")return;let l=ye.trim();if(l===$e.current)return;let d=a,C=Pe.current+1;if(Pe.current=C,H(void 0),f(!1),l===""){$e.current="",ve(!1);let N=S.snapshot.commits;ee(N),K(N.length<S.snapshot.counts.commits),B(Y=>Y===Me||Y!==void 0&&N.some(pe=>pe.hash===Y)?Y:N[0]?.hash);return}ve(!0);let F=setTimeout(()=>{$e.current=l,Promise.resolve().then(()=>A.query(wn(a,l,0))).then(N=>{if(Pe.current!==C||g.current!==d)return;let Y=He(N);if(!Y.ok){H(Y.message);return}let pe=Y.result;if(!pe.ok){H(pe.error.message===""?pe.error.code:pe.error.message);return}let Ce=pe.page,Xe=xt;ee(Ce.commits.map(Re=>({...Re,refs:Xe.get(Re.hash)??[]}))),K(Ce.hasMore),B(Re=>Re===Me||Re!==void 0&&Ce.commits.some(ce=>ce.hash===Re)?Re:Ce.commits[0]?.hash)}).catch(N=>{Pe.current===C&&H(Fe(N))}).finally(()=>{Pe.current===C&&ve(!1)})},ss);return()=>{clearTimeout(F)}},[ye,a,A,S.kind,xt]);let ai=(0,p.useCallback)(()=>{if(a===void 0||A===void 0||!ae||w)return;let l=a,d=$e.current,C=Pe.current;f(!0),H(void 0),Promise.resolve().then(()=>A.query(wn(a,d,z.length))).then(F=>{if(g.current!==l||Pe.current!==C)return;let N=He(F);if(!N.ok){H(N.message);return}let Y=N.result;if(!Y.ok){H(Y.error.message===""?Y.error.code:Y.error.message);return}let pe=Y.page;ee(Ce=>{let Xe=new Set(Ce.map(ce=>ce.hash)),Re=pe.commits.filter(ce=>!Xe.has(ce.hash)).map(ce=>({...ce,refs:xt.get(ce.hash)??[]}));return Re.length===0?Ce:[...Ce,...Re]}),K(pe.hasMore)}).catch(F=>H(Fe(F))).finally(()=>f(!1))},[a,A,ae,w,z.length,xt]),si=(0,p.useMemo)(()=>{let l=t.views??{open:(d,C)=>t.openView?.(d,C)??!1};return At({views:l,sessionId:a??""})},[t,a]),Mn=(l,d=1)=>{a!==void 0&&si(l,d)},ci=(0,p.useMemo)(()=>{let l={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:(d,C)=>t.openViewOrSwitch?.(d,C)??{opened:!1,focused:!1}}};return dr({seam:l,sessionId:a??""})},[t,a]),li=(l,d=1)=>{a!==void 0&&$!==void 0&&ci($,l,d)},En=(0,p.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let d={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return ur({seam:d,sessionId:a??""})},[t,a]),An=(0,p.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let d={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return mr({seam:d,sessionId:a??""})},[t,a]),di=l=>{let d=b.inputActions;if(a===void 0||d===void 0)return"failed";let C=i?.(a),F=Tr({captureSpan:()=>{let N=d.captureInsertion?.();return N===void 0?void 0:{start:N.start,end:N.end,draftRev:N.draftRev}},insertReference:(N,Y)=>C?.insertReference?.(N,Y)??!1,insertText:(N,Y)=>d.insertText?.(N,Y)??!1,canInsertReference:s?.()===!0},l);return F!=="failed"?C?.focus?.():C?.notify?.("error",r("reference.failed")),F};(0,p.useEffect)(()=>{if(a===void 0||A===void 0){me(Gt);return}let l=!0;return cs(A,a).then(d=>{l&&me(d)}),()=>{l=!1}},[a,A]);let ui=(0,p.useCallback)(()=>{let l=j;if(l===null||a===void 0)return;if(l.sessionId!==a){te(ce=>ce===null?null:{...ce,state:Ht(ce.state,r("commit.action.error.sessionChanged"))});return}let d=_r(l.state,a,xe?.head?.hash??void 0,xe?.head?.branch??null);te({...l,state:d.state});let C=d.request;if(C===void 0)return;let F=A;if(F===void 0||typeof F.run!="function"){te(ce=>ce===null?null:{...ce,state:Ht(ce.state,r("commit.action.error.noService"))});return}let N=F.run,Y=ce=>{te(Ne=>Ne===null?null:{...Ne,state:Ht(Ne.state,ce)})},pe=ce=>{te(Ne=>Ne===null?null:{...Ne,state:zr(Ne.state,ce)})},Ce=ce=>{be(ce),he(),T?.bump(),T?.load(a)},Xe=C.operation==="checkout"||C.operation==="checkout-tag"||C.operation==="cherry-pick"||C.operation==="revert"||C.operation==="merge"||C.operation==="rebase"||C.operation==="reset",Re=l.state.target.hash;Promise.resolve().then(()=>N.call(F,C)).then(ce=>{let Ne=He(ce);if(!Ne.ok){Y(Ne.message);return}let Oe=Ne.result;if(!Oe.ok){Y(Kr(Oe)??Oe.error.code),Oe.repository==="unknown"&&Ce(Re);return}if(Oe.outcome==="noop"){pe(r("commit.action.noop"));return}let pi=Xe?Oe.headAfter??Re:Re;if(Ce(pi),Oe.outcome==="conflict"){let Hn=r("commit.action.conflict"),Ln=Oe.conflictedPaths.join(", ");pe(Ln===""?Hn:`${Hn}: ${Ln}`);return}if(Oe.outcome==="empty"){pe(r("commit.action.empty"));return}let qt=$r(Oe);if(qt===void 0){te(null);return}let Pn=r("commit.action.stashConflict");Y(qt===""?Pn:`${Pn} ${qt}`)}).catch(ce=>Y(Fe(ce)))},[j,a,A,r,he,T,be,xe]);(0,p.useEffect)(()=>ds(T,he),[T,he]);let Ge=xe?.head,vt=bt.reduce((l,d)=>l+d.files.length,0),wt=(0,p.useMemo)(()=>vt===0?void 0:{groups:bt,stats:Vt,fileCount:vt},[vt,bt,Vt]),mi=(0,p.useMemo)(()=>{if($===void 0)return;let l=z.find(d=>d.hash===$);return l===void 0?void 0:l.refs.map(d=>d.name)},[z,$]),fi=(0,p.useMemo)(()=>Vr(E?.target,r,{canRun:M.canRun,canCheckout:M.canCheckout,canReplay:M.canReplay,canIntegrate:M.canIntegrate,canReset:M.canReset}),[E,r,M]),hi=(0,p.useMemo)(()=>Xr(G?.target,r,{canRun:M.canRun}),[G,r,M]);return(0,L.jsxs)("section",{ref:se,className:"gx-root","data-workbench-view":"git-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":S.kind,"data-session":a??"","data-testid":"git-explorer-view",children:[(0,L.jsxs)("header",{className:"gx-head",children:[(0,L.jsxs)("div",{className:"gx-head-main",children:[(0,L.jsx)("span",{className:"gx-head-icon","aria-hidden":"true",children:(0,L.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",children:[(0,L.jsx)("circle",{cx:"4.5",cy:"3.5",r:"1.7"}),(0,L.jsx)("circle",{cx:"4.5",cy:"12.5",r:"1.7"}),(0,L.jsx)("circle",{cx:"11.5",cy:"7",r:"1.7"}),(0,L.jsx)("path",{d:"M4.5 5.2v5.6M6.2 3.9h2.3a3 3 0 0 1 3 3v.1",strokeLinecap:"round"})]})}),xe===void 0?(0,L.jsx)("span",{className:"gx-repo",title:r("view.title"),children:r("view.title")}):u===void 0?(0,L.jsx)("span",{className:"gx-repo",title:xe.root,children:pt(xe.root)}):(0,L.jsx)(u,{root:xe.root}),Ge?.branch===null||Ge?.branch===void 0?null:(0,L.jsx)("span",{className:"gx-branch",children:Ge.branch}),Ge?.detached===!0?(0,L.jsx)("span",{className:"gx-chip",children:r("head.detached")}):null,Ge?.ahead!==void 0&&Ge.ahead>0?(0,L.jsx)("span",{className:"gx-chip",children:`${r("head.ahead")} ${String(Ge.ahead)}`}):null,Ge?.behind!==void 0&&Ge.behind>0?(0,L.jsx)("span",{className:"gx-chip",children:`${r("head.behind")} ${String(Ge.behind)}`}):null]}),(0,L.jsxs)("div",{className:"gx-head-meta",style:us,children:[xe===void 0?null:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)("span",{children:[r("head.changes")," ",(0,L.jsx)("b",{children:vt})]}),(0,L.jsxs)("span",{children:[r("head.commits")," ",(0,L.jsx)("b",{children:xe.counts.commits})]}),(0,L.jsxs)("span",{children:[r("head.branches")," ",(0,L.jsx)("b",{children:xe.counts.branches})]})]}),(0,L.jsx)("button",{type:"button",className:"gx-btn",title:r("head.refresh"),"aria-label":r("head.refresh"),disabled:S.kind==="loading",onClick:he,children:"\u21BB"})]})]}),a===void 0?(0,L.jsx)(Bt,{title:r("state.noSession.title"),description:r("state.noSession.description")}):S.kind==="no-service"?(0,L.jsx)(Bt,{title:r("state.noService.title"),description:r("state.noService.description")}):S.kind==="loading"?(0,L.jsx)("div",{className:"gx-skeleton","data-testid":"git-loading",children:r("state.loading")}):S.kind==="failed"?(0,L.jsx)(Bt,{title:r("state.failed.title"),description:S.message,actionLabel:r("action.retry"),onAction:he}):S.kind==="ready"&&!S.snapshot.isRepository?(0,L.jsx)(Bt,{title:r("state.notRepository.title"),description:r("state.notRepository.description"),actionLabel:r("action.retry"),onAction:he}):S.kind==="ready"?(0,L.jsxs)("div",{className:"gx-body",style:Ie===null?void 0:{"--gx-left-col":`${Ie}px`},children:[(0,L.jsx)(Hr,{groups:bt,stats:Vt,t:r,onOpen:Mn,claimFocus:we,onFocusClaimed:gt,memory:v.changes}),(0,L.jsx)("div",{ref:ot,className:"gx-pane-handle",role:"separator","aria-orientation":"vertical","aria-label":r("pane.resize"),"aria-valuemin":240,"aria-valuemax":560,"aria-valuenow":Ie??void 0,title:r("pane.resizeHint"),tabIndex:0,"data-testid":"gx-pane-handle",onPointerDown:Zo,onPointerMove:ei,onPointerUp:_t,onPointerCancel:_t,onLostPointerCapture:_t,onKeyDown:ti,onDoubleClick:zt}),(0,L.jsxs)("div",{className:"gx-col",style:k===null?void 0:{"--gx-detail-h":`${String(k)}%`},children:[(0,L.jsx)(uo,{commits:z,graph:ii,selectedHash:$,headHash:S.snapshot.head?.hash??null,total:S.snapshot.counts.commits,hasMore:ae,loadingMore:w,loadError:J,searching:Le,search:ye,t:r,onSelect:be,onLoadMore:ai,onSearch:We,workingTree:wt,onSelectUncommitted:()=>be(Me),onCommitMenu:zo,onRefMenu:$o,memory:v.history,...S.snapshot.counts.commits===0?{emptyTitle:r("state.emptyRepository.title"),emptyDescription:r("state.emptyRepository.description"),onRetry:he,retryLabel:r("action.retry")}:{}}),(0,L.jsx)("div",{ref:ue,className:"gx-row-handle",role:"separator","aria-orientation":"horizontal","aria-label":r("detail.resize"),"aria-valuemin":6,"aria-valuemax":88,"aria-valuenow":k??void 0,title:r("detail.resizeHint"),tabIndex:0,"data-testid":"gx-row-handle",onPointerDown:ni,onPointerMove:ri,onPointerUp:Kt,onPointerCancel:Kt,onLostPointerCapture:Kt,onKeyDown:oi,onDoubleClick:$t}),$===Me&&wt!==void 0?(0,L.jsx)(Nr,{groups:wt.groups,stats:wt.stats,t:r,onOpen:Mn}):(0,L.jsx)(Ir,{sessionId:a,hash:$,remote:A,t:r,onSelect:be,onOpenFile:li,...En===void 0?{}:{onCompareToHead:En},...An===void 0?{}:{onReviewCommit:An},refs:mi,...b.inputActions===void 0?{}:{inputActions:b.inputActions},...I===void 0?{}:{phase:I},sourceAvailable:s?.()===!0,onReference:di})]})]}):null,E===null?null:(0,L.jsx)(vn,{entries:fi,anchor:E.anchor,onSelect:Xo,onClose:Ko,returnFocus:Uo}),G===null?null:(0,L.jsx)(vn,{entries:hi,anchor:G.anchor,onSelect:jo,onClose:Vo,returnFocus:qo}),j===null?null:(0,L.jsx)(ho,{state:j.state,anchor:j.anchor,branch:xe?.head?.branch??null,t:r,onEdit:Yo,onSubmit:ui,onClose:Qo,returnFocus:Jo})]})}return h}var Io=["slots","locale","workbench","remote"];function Lo(e){if(e===null||typeof e!="object")return!1;let t=e;return typeof t.snapshot=="function"&&typeof t.query=="function"&&typeof t.commit=="function"}function No(e){return()=>{try{let n=e.remote?.gitExplorer;if(Lo(n))return n}catch{}try{let n=e.get?.("remote.gitExplorer");if(Lo(n))return n}catch{}let t=Do(e);return t===void 0?void 0:Xn(t)}}function Do(e){let n=e.get?.("connection")?.rpc;if(!(n===void 0||typeof n.call!="function"))return(r,o,i)=>n.call("/api",`${$n}/${r}`,o,i)}function Fo(e){return t=>{let n=e.get?.("sessions"),r=e.get?.("conversation");if(n?.scope===void 0||r?.input?.for===void 0)return;let o;try{let u=n.scope(t);if(u===void 0)return;o=r.input.for(u)}catch{return}if(o==null)return;let i=o.insertReference,s=o.focus,c=o.notify;return{...typeof i=="function"?{insertReference:(u,m)=>i.call(o,u,m)}:{},...typeof s=="function"?{focus:()=>s.call(o)}:{},...typeof c=="function"?{notify:(u,m)=>c.call(o,u,m)}:{}}}}function Wo(e){let t=()=>{try{let o=e.get?.("workspaces")?.list?.getSnapshot().items;return Array.isArray(o)?o:[]}catch{return[]}},n=r=>{let o=e.get?.("uiWorkspace");typeof o?.startSession=="function"&&o.startSession(r)};return{available:()=>gs(e),watch:Bo(e),list:t,startSession:n}}function Bo(e){let t=e.inject;return typeof t!="function"?()=>()=>{}:n=>{try{let r=t.call(e,["workspaces","uiWorkspace"],()=>(n(),()=>{}));if(r===void 0||typeof r.dispose!="function")return()=>{};let o=r.dispose.bind(r);return()=>{o()}}catch{return()=>{}}}}function gs(e){try{return typeof e.get?.("workspaces")?.list?.getSnapshot!="function"?!1:typeof e.get?.("uiWorkspace")?.startSession=="function"}catch{return!1}}var Ot;function Go(e){let t=e.locale.bind(at);Ot?.();let n=e.locale.register(at,{zh:In,en:Nn});Ot=n;let r=kr(typeof document>"u"?void 0:document),o=_n(e),i=No(e),s=Fo(e),c=Ar(e,()=>Er(e.workbench)),u=ir({store:Jn(i),t});e.slots.inject(Yt,()=>e.slots.register({name:Yt,id:Kn,order:30,locale:at},u));let m=e.workbench;if(m!=null){let h=Wo(e),b=Ho({workbench:m,version:m.version,t,remote:i,reference:s,referenceSourceAvailable:()=>c.available,workspaces:h});e.slots.inject(Jt,()=>e.slots.register({name:Jt,id:De,order:110,label:()=>t("tab.label"),locale:at},b))}return()=>{r(),o(),c.dispose(),n(),Ot===n&&(Ot=void 0)}}var Oo={groupChanges:ct,formatCommitDetail:Et,createJump:At,computeWindow:Pt},_o={name:"dsh-git-explorer",inject:Io,apply:Go,__test:Oo},ys=_o;

    // Hand the loader's `require` to the module's `boot` export when the
    // package needs platform modules beyond the static externals.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
