window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var Zt=Object.defineProperty;var Gi=Object.getOwnPropertyDescriptor;var Wi=Object.getOwnPropertyNames;var Oi=Object.prototype.hasOwnProperty;var _i=(e,t)=>{for(var n in t)Zt(e,n,{get:t[n],enumerable:!0})},$i=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Wi(t))!Oi.call(e,o)&&o!==n&&Zt(e,o,{get:()=>t[o],enumerable:!(r=Gi(t,o))||r.enumerable});return e};var Ki=e=>$i(Zt({},"__esModule",{value:!0}),e);var vc={};_i(vc,{__test:()=>ui,apply:()=>di,boot:()=>mr,clientPlugin:()=>mi,createReferenceResolver:()=>si,createRemoteResolver:()=>ii,createRpcCall:()=>ai,createWorkspaceSwitch:()=>ci,createWorkspaceWatch:()=>li,default:()=>yc,inject:()=>oi});module.exports=Ki(vc);var Vn={"tab.label":"Git","view.title":"Git","head.refresh":"\u5237\u65B0","head.changes":"\u53D8\u66F4","head.commits":"\u63D0\u4EA4","head.branches":"\u5206\u652F","head.detached":"\u6E38\u79BB HEAD","head.ahead":"\u9886\u5148","head.behind":"\u843D\u540E","workspace.title":"\u5207\u6362\u5DE5\u4F5C\u533A","workspace.search":"\u641C\u7D22\u5DE5\u4F5C\u533A","workspace.empty":"\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u533A","workspace.none":"\u8FD8\u6CA1\u6709\u6CE8\u518C\u5DE5\u4F5C\u533A","workspace.failed":"\u5207\u6362\u5DE5\u4F5C\u533A\u5931\u8D25","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0CGit \u9762\u677F\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"Git \u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5BBF\u4E3B\u6CA1\u6709\u6302\u8F7D gitExplorer \u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4 dsh-git-explorer \u7684 host \u534A\u5DF2\u52A0\u8F7D\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u4ED3\u5E93\u2026","state.failed.title":"\u8BFB\u53D6\u4ED3\u5E93\u5931\u8D25","state.notRepository.title":"\u5F53\u524D\u76EE\u5F55\u4E0D\u662F Git \u4ED3\u5E93","state.notRepository.description":"\u5728\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u521D\u59CB\u5316\u4ED3\u5E93\u540E\uFF0C\u70B9\u51FB\u91CD\u8BD5\u3002","state.emptyRepository.title":"\u7A7A\u4ED3\u5E93","state.emptyRepository.description":"\u4ED3\u5E93\u91CC\u8FD8\u6CA1\u6709\u63D0\u4EA4\uFF0C\u6682\u5B58\u6587\u4EF6\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","action.retry":"\u91CD\u8BD5","branch.title":"\u5207\u6362\u5206\u652F","branch.loading":"\u52A0\u8F7D\u4E2D","branch.empty":"\u8FD8\u6CA1\u6709\u672C\u5730\u5206\u652F","branch.unborn":"\u7A7A\u4ED3\u5E93","branch.current":"\u5F53\u524D","branch.worktree":"\u5DF2\u5728\u5176\u4ED6\u5DE5\u4F5C\u6811\u68C0\u51FA","branch.taken":"\u5176\u4ED6\u5DE5\u4F5C\u6811","branch.search":"\u641C\u7D22\u5206\u652F","branch.scope":"\u5207\u6362\u4F5C\u7528\u4E8E","branch.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","branch.worktreePrefix":"\u5DE5\u4F5C\u533A","branch.worktreeSep":"\uFF0C","branch.worktreeClean":"\u5DE5\u4F5C\u533A\u5E72\u51C0","branch.worktreeDirty":"\u5DE5\u4F5C\u533A\u6709\u672A\u63D0\u4EA4\u6539\u52A8","branch.worktreeFile":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeFiles":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeUntracked":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.worktreeUntrackedFiles":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.divergePrefix":"\u76F8\u5BF9","branch.divergeBehind":"\u843D\u540E","branch.divergeAhead":"\u9886\u5148","branch.divergeCommit":"\u4E2A\u63D0\u4EA4","branch.divergeChanges":"\u6539\u52A8","branch.divergeLine":"\u884C","branch.divergeSync":"\u5DF2\u540C\u6B65","branch.stashConflict":"\u6539\u52A8\u5DF2\u4FDD\u5B58\u5728 stash\uFF0C\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","branch.switchFailed":"\u5207\u6362\u5206\u652F\u5931\u8D25","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5DE6\u680F\u5BBD\u5EA6","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","sidebar.collapse":"\u6536\u8D77\u53D8\u66F4\u680F","sidebar.expand":"\u5C55\u5F00\u53D8\u66F4\u680F","detail.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u63D0\u4EA4\u8BE6\u60C5\u9AD8\u5EA6","detail.resizeHint":"\u62D6\u62FD\u6216 \u2191/\u2193 \u8C03\u6574\u9AD8\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","changes.title":"\u53D8\u66F4","changes.empty":"\u5DE5\u4F5C\u533A\u5E72\u51C0","changes.root":"\u6839\u76EE\u5F55","changes.jump":"\u5728\u6587\u4EF6\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00","changes.directory":"\u76EE\u5F55","changes.staged":"\u5DF2\u6682\u5B58","changes.filter":"\u8FC7\u6EE4\u6587\u4EF6","changes.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6","status.added":"\u65B0\u589E","status.modified":"\u4FEE\u6539","status.deleted":"\u5220\u9664","status.renamed":"\u91CD\u547D\u540D","status.copied":"\u590D\u5236","status.typechange":"\u7C7B\u578B\u53D8\u66F4","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u51B2\u7A81","history.title":"\u5386\u53F2","history.empty":"\u8FD8\u6CA1\u6709\u63D0\u4EA4","history.loading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u2026","history.loadMore":"\u52A0\u8F7D\u66F4\u591A","history.noMore":"\u5DF2\u5230\u672B\u5C3E","history.loaded":"\u5DF2\u52A0\u8F7D","history.total":"\u5171","history.detailLoading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u2026","history.search":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F","history.searchHint":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F\uFF1B\u8F93\u5165 branch:<\u5206\u652F> \u53EF\u53EA\u9884\u89C8\u8BE5\u5206\u652F","history.scope.all":"\u6240\u6709\u5206\u652F","history.scope.title":"\u9884\u89C8\u8303\u56F4","history.scope.triggerAll":"\u9884\u89C8\u6240\u6709\u5206\u652F","history.scope.hint":"\u53EA\u5207\u6362\u5386\u53F2\u5217\u8868\uFF0C\u4E0D\u6539\u52A8\u5DE5\u4F5C\u533A","history.scope.local":"\u672C\u5730\u5206\u652F","history.scope.remote":"\u8FDC\u7AEF\u5206\u652F","history.scope.tags":"\u6807\u7B7E","history.scope.search":"\u7B5B\u9009\u5206\u652F\u6216\u6807\u7B7E","history.scope.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","history.scope.empty":"\u8FD8\u6CA1\u6709\u5206\u652F","history.scope.current":"\u5F53\u524D","history.searching":"\u6B63\u5728\u641C\u7D22\u2026","history.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4EA4","history.col.graph":"\u56FE\u8868","history.col.subject":"\u63CF\u8FF0","history.col.time":"\u65E5\u671F","history.col.author":"\u4F5C\u8005","history.col.hash":"\u63D0\u4EA4","history.col.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5217\u5BBD","history.col.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5217\u5BBD\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","commit.menu.copyHash":"\u590D\u5236\u63D0\u4EA4\u54C8\u5E0C","commit.menu.copySubject":"\u590D\u5236\u63D0\u4EA4\u63CF\u8FF0","commit.menu.checkout":"\u68C0\u51FA\u6B64\u63D0\u4EA4","commit.menu.addTag":"\u65B0\u5EFA\u6807\u7B7E","commit.menu.createBranch":"\u65B0\u5EFA\u5206\u652F","commit.menu.cherryPick":"\u62E3\u9009\u6B64\u63D0\u4EA4","commit.menu.revert":"\u56DE\u9000\u6B64\u63D0\u4EA4","commit.menu.merge":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.menu.rebase":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.menu.reset":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.menu.disabled.hash":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","ref.menu.checkoutTag":"\u68C0\u51FA\u6B64\u6807\u7B7E","ref.menu.deleteTag":"\u5220\u9664\u6807\u7B7E\u2026","ref.menu.copyTag":"\u590D\u5236\u6807\u7B7E\u540D","ref.menu.checkoutBranch":"\u68C0\u51FA\u6B64\u5206\u652F","ref.menu.renameBranch":"\u91CD\u547D\u540D\u5206\u652F\u2026","ref.menu.deleteBranch":"\u5220\u9664\u5206\u652F\u2026","ref.menu.copyBranch":"\u590D\u5236\u5206\u652F\u540D","ref.menu.copyRemote":"\u590D\u5236\u8FDC\u7A0B\u5206\u652F\u540D","ref.menu.disabled.nextSlice":"\u5BBF\u4E3B\u80FD\u529B\u5C1A\u672A\u786E\u8BA4","ref.menu.disabled.currentBranch":"\u5DF2\u7ECF\u5728\u5F53\u524D\u5206\u652F","ref.menu.disabled.noHost":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","ref.menu.disabled.deleteCurrent":"\u4E0D\u80FD\u5220\u9664\u6B63\u5728\u68C0\u51FA\u7684\u5206\u652F","commit.action.addTag.title":"\u65B0\u5EFA\u6807\u7B7E","commit.action.createBranch.title":"\u65B0\u5EFA\u5206\u652F","commit.action.createBranch.hint":"\u53EA\u521B\u5EFA\u5F15\u7528\uFF0C\u4E0D\u4F1A\u5207\u6362\u5F53\u524D\u5DE5\u4F5C\u533A","commit.action.createBranch.checkout":"\u540C\u65F6\u68C0\u51FA","commit.action.createBranch.checkoutHint":"\u521B\u5EFA\u5206\u652F\u540E\u7ACB\u5373\u5207\u6362\u8FC7\u53BB\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.createBranch.submitCheckedOut":"\u65B0\u5EFA\u5E76\u68C0\u51FA","commit.action.checkout.title":"\u68C0\u51FA\u63D0\u4EA4","commit.action.checkout.hint":"\u8FDB\u5165\u6E38\u79BB HEAD\uFF0C\u4E0D\u521B\u5EFA\u5206\u652F\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.checkout.submit":"\u68C0\u51FA","commit.action.checkout.submitting":"\u68C0\u51FA\u4E2D\u2026","commit.action.cherryPick.title":"\u62E3\u9009\u63D0\u4EA4","commit.action.cherryPick.hint":"\u628A\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u5E94\u7528\u4E3A\u5F53\u524D\u5206\u652F\u7684\u65B0\u63D0\u4EA4\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.cherryPick.submit":"\u62E3\u9009","commit.action.cherryPick.submitting":"\u62E3\u9009\u4E2D\u2026","commit.action.revert.title":"\u56DE\u9000\u63D0\u4EA4","commit.action.revert.hint":"\u751F\u6210\u4E00\u4E2A\u53CD\u5411\u63D0\u4EA4\u6765\u62B5\u6D88\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.revert.submit":"\u56DE\u9000","commit.action.revert.submitting":"\u56DE\u9000\u4E2D\u2026","commit.action.merge.title":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.action.merge.hint":"\u628A\u6B64\u63D0\u4EA4\u5408\u5165\u5F53\u524D\u5206\u652F\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.merge.noFastForward":"\u5373\u4F7F\u53EF\u4EE5\u5FEB\u8FDB\u4E5F\u751F\u6210\u5408\u5E76\u63D0\u4EA4\uFF08--no-ff\uFF09","commit.action.merge.submit":"\u5408\u5165","commit.action.merge.submitting":"\u5408\u5165\u4E2D\u2026","commit.action.rebase.title":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.action.rebase.hint":"\u4F1A\u6539\u5199\u5F53\u524D\u5206\u652F\u5386\u53F2\uFF1A\u672C\u5206\u652F\u7684\u63D0\u4EA4\u4F1A\u9010\u4E2A\u91CD\u653E\u5230\u6B64\u63D0\u4EA4\u4E4B\u4E0A\uFF0C\u54C8\u5E0C\u5168\u90E8\u6539\u53D8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.rebase.submit":"\u53D8\u57FA","commit.action.rebase.submitting":"\u53D8\u57FA\u4E2D\u2026","commit.action.reset.title":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.action.reset.hint":"\u628A\u5F53\u524D\u5206\u652F\u6307\u5411\u8FD9\u4E2A\u63D0\u4EA4\u3002\u4E0D\u81EA\u52A8\u6682\u5B58\uFF0C\u4E5F\u4E0D\u6E05\u7406\u5DE5\u4F5C\u533A\uFF1B\u6E38\u79BB HEAD \u4E0A\u4E0D\u53EF\u7528\u3002","commit.action.reset.mode":"\u6A21\u5F0F","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF1B\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u539F\u6837\u4FDD\u7559\uFF0C\u539F\u6765\u7684\u6539\u52A8\u4ECD\u7559\u5728\u6682\u5B58\u533A\u3002","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF0C\u7D22\u5F15\u91CD\u7F6E\u4E3A\u76EE\u6807\u7684\u6811\uFF1B\u5DE5\u4F5C\u533A\u6587\u4EF6\u4E0D\u52A8\uFF0C\u539F\u6539\u52A8\u53D8\u56DE\u672A\u6682\u5B58\u3002","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD\u3001\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u90FD\u6362\u6210\u76EE\u6807\u7684\u6811\uFF0C\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u88AB\u4E22\u5F03\uFF1B\u76EE\u6807\u6811\u91CC\u5DF2\u6210\u53D7\u8DDF\u8E2A\u6587\u4EF6\u7684\u540C\u540D\u672A\u8DDF\u8E2A\u6587\u4EF6\u4E5F\u4F1A\u88AB\u8986\u76D6\u3002","commit.action.reset.detached":"\u6E38\u79BB HEAD \u4E0A\u6CA1\u6709\u53EF\u79FB\u52A8\u7684\u5206\u652F\uFF0C\u8BF7\u5148\u68C0\u51FA\u672C\u5730\u5206\u652F\u3002","commit.action.reset.branchLabel":"\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u786E\u8BA4","commit.action.reset.branchHint":"Hard \u4F1A\u4E22\u5F03\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u7684\u6539\u52A8\uFF0C\u8BF7\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u540E\u624D\u4F1A\u6267\u884C\u3002","commit.action.reset.submit":"\u91CD\u7F6E","commit.action.reset.submitting":"\u91CD\u7F6E\u4E2D\u2026","commit.action.noop":"\u5F53\u524D\u5206\u652F\u5DF2\u7ECF\u5305\u542B\u8FD9\u4E2A\u63D0\u4EA4\uFF0CHEAD \u6CA1\u6709\u53D8\u5316","commit.action.mainline":"\u4E3B\u7EBF\u7236","commit.action.mainlinePlaceholder":"\u8BF7\u9009\u62E9\u4E3B\u7EBF\u7236","commit.action.conflict":"\u52A8\u4F5C\u505C\u5728\u51B2\u7A81\uFF0C\u5DE5\u4F5C\u533A\u4FDD\u7559\u4E86\u672A\u5408\u5E76\u6587\u4EF6\uFF0C\u8BF7\u89E3\u51B3\u540E\u81EA\u884C\u7EE7\u7EED\u6216\u4E2D\u6B62","commit.action.empty":"\u6CA1\u6709\u53EF\u63D0\u4EA4\u7684\u6539\u52A8\uFF0C\u8FD9\u4E2A\u63D0\u4EA4\u5DF2\u8DF3\u8FC7","commit.action.stashConflict":"\u52A8\u4F5C\u5DF2\u5B8C\u6210\uFF0C\u4F46\u6539\u52A8\u4ECD\u7559\u5728 stash\uFF1A\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","commit.action.name":"\u540D\u79F0","commit.action.namePlaceholder.tag":"\u4F8B\u5982 v1.0.0","commit.action.namePlaceholder.branch":"\u4F8B\u5982 feat/login","commit.action.tagKind":"\u7C7B\u578B","commit.action.lightweight":"\u8F7B\u91CF","commit.action.annotated":"\u9644\u6CE8","commit.action.message":"\u8BF4\u660E","commit.action.submit":"\u521B\u5EFA","commit.action.submitting":"\u521B\u5EFA\u4E2D\u2026","commit.action.cancel":"\u53D6\u6D88","commit.action.error.hashIncomplete":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.error.nameRequired":"\u8BF7\u586B\u5199\u540D\u79F0","commit.action.error.nameShape":"\u540D\u79F0\u4E0D\u80FD\u542B\u7A7A\u683C\u3001\u4E0D\u80FD\u4EE5 - \u5F00\u5934\uFF0C\u4E5F\u4E0D\u80FD\u662F\u54C8\u5E0C\u6216\u4FEE\u8BA2\u8868\u8FBE\u5F0F","commit.action.error.nameRefs":"\u540D\u79F0\u4E0D\u80FD\u4EE5 refs/ \u5F00\u5934","commit.action.error.messageRequired":"\u9644\u6CE8\u6807\u7B7E\u9700\u8981\u586B\u5199\u8BF4\u660E","commit.action.error.mainlineRequired":"\u5FC5\u987B\u5148\u9009\u62E9\u4E3B\u7EBF\u7236\u624D\u80FD\u91CD\u653E\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4","commit.action.error.mainlineRange":"\u4E3B\u7EBF\u7236\u5FC5\u987B\u662F\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4\u771F\u5B9E\u5B58\u5728\u7684\u7236","commit.action.error.branchConfirm":"Hard \u9700\u8981\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u624D\u80FD\u6267\u884C","commit.action.error.branchMismatch":"\u8F93\u5165\u7684\u540D\u79F0\u4E0E\u5F53\u524D\u5206\u652F\u4E0D\u4E00\u81F4","commit.action.error.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","commit.action.error.sessionChanged":"\u4F1A\u8BDD\u5DF2\u5207\u6362\uFF0C\u8FD9\u6B21\u64CD\u4F5C\u5DF2\u53D6\u6D88\uFF1B\u8BF7\u5728\u65B0\u4F1A\u8BDD\u91CC\u91CD\u65B0\u6253\u5F00\u83DC\u5355","commit.action.error.branchCurrent":"\u4E0D\u80FD\u5220\u9664\u6B63\u5728\u68C0\u51FA\u7684\u5206\u652F","commit.action.error.refMissing":"\u627E\u4E0D\u5230\u8981\u64CD\u4F5C\u7684\u5F15\u7528\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5","ref.action.deleteTag.title":"\u5220\u9664\u6807\u7B7E","ref.action.deleteTag.hint":"\u5220\u9664\u540E\u8FD9\u4E2A\u6807\u7B7E\u540D\u5728\u672C\u4ED3\u5E93\u5C31\u4E0D\u5B58\u5728\u4E86\uFF1B\u5DF2\u7ECF\u63A8\u9001\u5230\u8FDC\u7AEF\u7684\u6807\u7B7E\u4E0D\u53D7\u5F71\u54CD\uFF0C\u9700\u8981\u53E6\u884C\u5220\u9664\u3002","ref.action.deleteTag.submit":"\u5220\u9664\u6807\u7B7E","ref.action.deleteTag.submitting":"\u5220\u9664\u4E2D\u2026","ref.action.renameBranch.title":"\u91CD\u547D\u540D\u5206\u652F","ref.action.renameBranch.hint":"\u53EA\u6539\u672C\u5730\u5206\u652F\u540D\uFF0C\u63D0\u4EA4\u4E0E\u5DE5\u4F5C\u533A\u90FD\u4E0D\u52A8\u3002","ref.action.renameBranch.label":"\u65B0\u540D\u79F0","ref.action.renameBranch.placeholder":"\u4F8B\u5982 feat/login","ref.action.renameBranch.submit":"\u91CD\u547D\u540D","ref.action.renameBranch.submitting":"\u91CD\u547D\u540D\u4E2D\u2026","ref.action.deleteBranch.title":"\u5220\u9664\u5206\u652F","ref.action.deleteBranch.hint":"\u53EA\u5220\u6389\u5206\u652F\u540D\u3002\u5206\u652F\u4E0A\u6709\u8FD8\u6CA1\u5E76\u5165\u5F53\u524D\u5206\u652F\u6216\u4E0A\u6E38\u7684\u63D0\u4EA4\u65F6\uFF0CGit \u4F1A\u62D2\u7EDD\u5220\u9664\uFF1B\u5DF2\u5E76\u5165\u7684\u63D0\u4EA4\u4ECD\u80FD\u4ECE\u522B\u7684\u5206\u652F\u627E\u56DE\u3002","ref.action.deleteBranch.submit":"\u5220\u9664\u5206\u652F","ref.action.deleteBranch.submitting":"\u5220\u9664\u4E2D\u2026","uncommitted.title":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.label":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.hint":"\u67E5\u770B\u5DE5\u4F5C\u533A\u53D8\u66F4","uncommitted.files":"\u4E2A\u6587\u4EF6","detail.title":"\u63D0\u4EA4\u8BE6\u60C5","detail.parents":"\u7236\u63D0\u4EA4","detail.noParents":"\u6839\u63D0\u4EA4","detail.files":"\u53D8\u66F4\u6587\u4EF6","detail.noFiles":"\u6CA1\u6709\u6587\u4EF6\u53D8\u66F4","detail.body":"\u63D0\u4EA4\u8BF4\u660E","detail.failed":"\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u5931\u8D25","detail.empty":"\u9009\u62E9\u4E00\u4E2A\u63D0\u4EA4\u67E5\u770B\u8BE6\u60C5","compare.action":"\u4E0E HEAD \u5BF9\u6BD4","compare.hint":"\u5728\u8BC4\u5BA1\u89C6\u56FE\u91CC\u5BF9\u6BD4\u8FD9\u4E2A\u63D0\u4EA4\u4E0E HEAD","review.action":"\u8BC4\u5BA1","review.hint":"\u8BC4\u5BA1\u6B64\u63D0\u4EA4\u7684\u6539\u52A8","reference.action":"\u5F15\u7528","reference.hint":"\u628A\u8FD9\u4E2A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","reference.disabled.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","reference.disabled.noComposer":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","reference.disabled.busy":"\u8F93\u5165\u6846\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u8BD5","reference.disabled.noSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","reference.failed":"\u65E0\u6CD5\u628A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","preview.revision":"\u8BE5\u63D0\u4EA4\u65F6\u7684\u7248\u672C","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u8BE5\u63D0\u4EA4\u7684\u7248\u672C\u2026","preview.unavailable":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u6587\u4EF6\u9884\u89C8","preview.binary":"\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.submodule":"\u5B50\u6A21\u5757\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.tooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u9884\u89C8","preview.notFound":"\u8BE5\u63D0\u4EA4\u4E2D\u627E\u4E0D\u5230\u6B64\u6587\u4EF6","preview.deleted":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.truncated":"\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 40 \u884C","preview.empty":"\uFF08\u7A7A\u6587\u4EF6\uFF09"},qn={"tab.label":"Git","view.title":"Git","head.refresh":"Refresh","head.changes":"Changes","head.commits":"Commits","head.branches":"Branches","head.detached":"detached HEAD","head.ahead":"ahead","head.behind":"behind","workspace.title":"Switch workspace","workspace.search":"Search workspaces","workspace.empty":"No matching workspace","workspace.none":"No workspace registered yet","workspace.failed":"Could not switch workspace","state.noSession.title":"Select a conversation first","state.noSession.description":"The Git panel opens here once a conversation is selected.","state.noService.title":"Git service unavailable","state.noService.description":"The host did not mount the gitExplorer service. Check that the dsh-git-explorer host half is loaded.","state.loading":"Reading repository\u2026","state.failed.title":"Could not read the repository","state.notRepository.title":"This directory is not a Git repository","state.notRepository.description":"Initialize a repository in the session working directory, then retry.","state.emptyRepository.title":"Empty repository","state.emptyRepository.description":"There are no commits yet. Staged files will show up here.","action.retry":"Retry","branch.title":"Switch branch","branch.loading":"Loading","branch.empty":"No local branches","branch.unborn":"Empty repository","branch.current":"current","branch.worktree":"Checked out in another worktree","branch.taken":"Other worktree","branch.search":"Search branches","branch.scope":"Switch applies to","branch.noMatch":"No matching branch","branch.worktreePrefix":"Working tree","branch.worktreeSep":", ","branch.worktreeClean":"Working tree clean","branch.worktreeDirty":"Uncommitted changes in the working tree","branch.worktreeFile":"file changed","branch.worktreeFiles":"files changed","branch.worktreeUntracked":"untracked file","branch.worktreeUntrackedFiles":"untracked files","branch.divergePrefix":"vs","branch.divergeBehind":"behind","branch.divergeAhead":"ahead","branch.divergeCommit":"commits","branch.divergeChanges":"diff","branch.divergeLine":"lines","branch.divergeSync":"up to date","branch.stashConflict":"Changes are kept in the stash; applying them back hit a conflict","branch.switchFailed":"Could not switch branch","pane.resize":"Drag or use arrow keys to resize the left column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","sidebar.collapse":"Collapse the changes column","sidebar.expand":"Expand the changes column","detail.resize":"Drag or use arrow keys to resize the commit detail","detail.resizeHint":"Drag or \u2191/\u2193 to resize; double-click or Delete to reset","changes.title":"Changes","changes.empty":"Working tree clean","changes.root":"root","changes.jump":"Open in file explorer","changes.directory":"Directory","changes.staged":"Staged","changes.filter":"Filter files","changes.noMatch":"No matching file","status.added":"Added","status.modified":"Modified","status.deleted":"Deleted","status.renamed":"Renamed","status.copied":"Copied","status.typechange":"Type changed","status.untracked":"Untracked","status.conflicted":"Conflicted","history.title":"History","history.empty":"No commits yet","history.loading":"Loading commits\u2026","history.loadMore":"Load more","history.noMore":"End of history","history.loaded":"Loaded","history.total":"of","history.detailLoading":"Loading commit\u2026","history.search":"Search commit messages","history.searchHint":"Search commit messages; type branch:<name> to preview one branch","history.scope.all":"All branches","history.scope.title":"Preview scope","history.scope.triggerAll":"Preview every branch","history.scope.hint":"Switches this list only; the worktree is left alone","history.scope.local":"Local branches","history.scope.remote":"Remote branches","history.scope.tags":"Tags","history.scope.search":"Filter branches and tags","history.scope.noMatch":"No matching branch","history.scope.empty":"No branches yet","history.scope.current":"current","history.searching":"Searching\u2026","history.noMatch":"No matching commit","history.col.graph":"Graph","history.col.subject":"Subject","history.col.time":"Date","history.col.author":"Author","history.col.hash":"Commit","history.col.resize":"Drag or use arrow keys to resize the column","history.col.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","commit.menu.copyHash":"Copy commit hash","commit.menu.copySubject":"Copy commit subject","commit.menu.checkout":"Check out this commit","commit.menu.addTag":"New tag","commit.menu.createBranch":"New branch","commit.menu.cherryPick":"Cherry-pick this commit","commit.menu.revert":"Revert this commit","commit.menu.merge":"Merge into current branch","commit.menu.rebase":"Rebase current branch on this commit","commit.menu.reset":"Reset current branch to this commit","commit.menu.disabled.hash":"Incomplete commit hash","ref.menu.checkoutTag":"Check out this tag","ref.menu.deleteTag":"Delete tag\u2026","ref.menu.copyTag":"Copy tag name","ref.menu.checkoutBranch":"Check out this branch","ref.menu.renameBranch":"Rename branch\u2026","ref.menu.deleteBranch":"Delete branch\u2026","ref.menu.copyBranch":"Copy branch name","ref.menu.copyRemote":"Copy remote branch name","ref.menu.disabled.nextSlice":"Host capability not confirmed yet","ref.menu.disabled.currentBranch":"Already on this branch","ref.menu.disabled.noHost":"This host does not support write actions","ref.menu.disabled.deleteCurrent":"Cannot delete the branch that is checked out","commit.action.addTag.title":"New tag","commit.action.createBranch.title":"New branch","commit.action.createBranch.hint":"Creates the ref only; the working tree stays where it is","commit.action.createBranch.checkout":"Check out too","commit.action.createBranch.checkoutHint":"Switches to the new branch right away; uncommitted changes are stashed and restored","commit.action.createBranch.submitCheckedOut":"Create and check out","commit.action.checkout.title":"Check out commit","commit.action.checkout.hint":"Detaches HEAD without creating a branch; uncommitted changes are stashed and restored","commit.action.checkout.submit":"Check out","commit.action.checkout.submitting":"Checking out\u2026","commit.action.cherryPick.title":"Cherry-pick commit","commit.action.cherryPick.hint":"Applies this commit's change as a new commit on the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.cherryPick.submit":"Cherry-pick","commit.action.cherryPick.submitting":"Cherry-picking\u2026","commit.action.revert.title":"Revert commit","commit.action.revert.hint":"Creates an inverse commit that cancels this commit's change. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.revert.submit":"Revert","commit.action.revert.submitting":"Reverting\u2026","commit.action.merge.title":"Merge into current branch","commit.action.merge.hint":"Merges this commit into the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.merge.noFastForward":"Create a merge commit even when a fast-forward is possible (--no-ff)","commit.action.merge.submit":"Merge","commit.action.merge.submitting":"Merging\u2026","commit.action.rebase.title":"Rebase current branch on this commit","commit.action.rebase.hint":"Rewrites the current branch's history: its commits are replayed on top of this one and every hash changes. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.rebase.submit":"Rebase","commit.action.rebase.submitting":"Rebasing\u2026","commit.action.reset.title":"Reset current branch to this commit","commit.action.reset.hint":"Points the current branch at this commit. Nothing is stashed and the worktree is not cleaned; unavailable on a detached HEAD.","commit.action.reset.mode":"Mode","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD moves to the target; the index and the worktree stay as they are, so the earlier changes remain staged.","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD moves and the index is reset to the target tree; worktree files stay untouched and the earlier changes become unstaged.","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD, the index and the worktree all become the target tree; uncommitted work is discarded, and an untracked file that the target tree tracks is overwritten.","commit.action.reset.detached":"A detached HEAD has no branch to move; check out a local branch first.","commit.action.reset.branchLabel":"Type the current branch name to confirm","commit.action.reset.branchHint":"Hard discards the index and worktree changes; it runs only after the current branch name is typed in.","commit.action.reset.submit":"Reset","commit.action.reset.submitting":"Resetting\u2026","commit.action.noop":"The current branch already contains this commit; HEAD did not move","commit.action.mainline":"Mainline parent","commit.action.mainlinePlaceholder":"Choose the mainline parent","commit.action.conflict":"Stopped on a conflict; the unmerged files stay in the working tree. Resolve them and continue or abort yourself","commit.action.empty":"Nothing to commit; this commit was skipped","commit.action.stashConflict":"The action ran, but the changes stayed in the stash: applying them back hit a conflict","commit.action.name":"Name","commit.action.namePlaceholder.tag":"e.g. v1.0.0","commit.action.namePlaceholder.branch":"e.g. feat/login","commit.action.tagKind":"Kind","commit.action.lightweight":"Lightweight","commit.action.annotated":"Annotated","commit.action.message":"Message","commit.action.submit":"Create","commit.action.submitting":"Creating\u2026","commit.action.cancel":"Cancel","commit.action.error.hashIncomplete":"The commit hash is incomplete","commit.action.error.nameRequired":"Enter a name","commit.action.error.nameShape":"A name cannot contain spaces, start with a dash, or be a hash or revision","commit.action.error.nameRefs":"A name cannot start with refs/","commit.action.error.messageRequired":"An annotated tag needs a message","commit.action.error.mainlineRequired":"Choose a mainline parent before replaying this merge commit","commit.action.error.mainlineRange":"The mainline parent must be a real parent of this merge commit","commit.action.error.branchConfirm":"A hard reset needs the current branch name typed in","commit.action.error.branchMismatch":"The typed name does not match the current branch","commit.action.error.noService":"This host does not support write actions","commit.action.error.sessionChanged":"The conversation changed, so this action was cancelled; reopen the menu in the new one","commit.action.error.branchCurrent":"Cannot delete the branch that is checked out","commit.action.error.refMissing":"That ref could not be found; refresh and try again","ref.action.deleteTag.title":"Delete tag","ref.action.deleteTag.hint":"The tag name disappears from this repository. Tags already pushed to a remote are not touched; delete those separately.","ref.action.deleteTag.submit":"Delete tag","ref.action.deleteTag.submitting":"Deleting\u2026","ref.action.renameBranch.title":"Rename branch","ref.action.renameBranch.hint":"Changes the local branch name only; commits and the working tree stay as they are.","ref.action.renameBranch.label":"New name","ref.action.renameBranch.placeholder":"e.g. feat/login","ref.action.renameBranch.submit":"Rename","ref.action.renameBranch.submitting":"Renaming\u2026","ref.action.deleteBranch.title":"Delete branch","ref.action.deleteBranch.hint":"Removes the branch name only. Git refuses a branch with commits that are not merged into the current branch or its upstream; merged commits stay reachable from elsewhere.","ref.action.deleteBranch.submit":"Delete branch","ref.action.deleteBranch.submitting":"Deleting\u2026","uncommitted.title":"Uncommitted Changes","uncommitted.label":"Uncommitted changes","uncommitted.hint":"View working tree changes","uncommitted.files":"files","detail.title":"Commit","detail.parents":"Parents","detail.noParents":"Root commit","detail.files":"Changed files","detail.noFiles":"No file changes","detail.body":"Message","detail.failed":"Could not load the commit","detail.empty":"Select a commit to see its detail","compare.action":"Compare to HEAD","compare.hint":"Compare this commit against HEAD in the review view","review.action":"Review","review.hint":"Review this commit's changes","reference.action":"Reference","reference.hint":"Insert this commit into the composer","reference.disabled.noSession":"No session to insert into","reference.disabled.noComposer":"This host has no composer to insert into","reference.disabled.busy":"The composer is sending; try again in a moment","reference.disabled.noSource":"The reference source is not registered, so the chip could not be sent","reference.failed":"Could not insert the commit into the composer","preview.revision":"version at this commit","preview.loading":"Reading this commit's version\u2026","preview.unavailable":"Preview unavailable","preview.noService":"This host does not provide file previews","preview.binary":"Binary file, no preview","preview.submodule":"Submodule, no preview","preview.tooLarge":"File too large to preview","preview.notFound":"File not found in this commit","preview.deleted":"This commit deleted the file; showing the first parent","preview.truncated":"Truncated to the first 40 lines","preview.empty":"(empty file)"};var Jn=require("react"),Xn=14,Vi="--dsh-content-font-size",jn=Xn;function qi(e,t){return Math.max(e,Math.round(e*t/Xn))}function ji(e,t){if(e===void 0)return t;let n=Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:t}function Zn(){return typeof document>"u"||document.body===null?jn:ji(document.body.style.getPropertyValue(Vi),jn)}var Qt=Zn(),en=new Set;function Un(){return Qt}function Ui(e){return en.add(e),()=>{en.delete(e)}}function Yi(e){if(e!==Qt){Qt=e;for(let t of[...en])t()}}function Yn(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function Ji(e){if(e===null||typeof e!="object")return;let t=e.fontSizes;if(t===null||typeof t!="object")return;let n=t.text;return typeof n=="number"&&Number.isFinite(n)&&n>0?n:void 0}function Xi(e){try{let t=e.get?.("theme");if(Yn(t))return t}catch{}try{let t=e.theme;if(Yn(t))return t}catch{}}function Qn(e){let t=e.inject;if(typeof t!="function")return()=>{};let n,r;try{let o=t.call(e,["theme"],i=>{let s=Xi(i);if(s===void 0)return;let c=()=>{try{let h=Ji(s.getTheme());Yi(h??Zn())}catch{}};c();let u=i.on?.("theme/change",c);if(typeof u!="function")return;let d=u;return n=d,d});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{n?.(),r?.()}}function er(e){let t=(0,Jn.useSyncExternalStore)(Ui,Un,Un);return qi(e,t)}var tn="conversation.view",Me="git-explorer";var nn="conversation.session.header.actions",tr="git-branch";var lt="git-explorer",Zi=/^[A-Za-z0-9][A-Za-z0-9._/-]*$/u;function nr(e){return Zi.test(e)&&!e.includes("..")}var rr="gitExplorer";var j=require("react");var or=Object.freeze([]);function ir(e,t){let n=t.trim();if(n==="")return e.map(o=>({branch:o,ranges:or}));let r=[];return e.forEach((o,i)=>{let s=Qi(o.name,n);s!==void 0&&r.push({match:{branch:o,ranges:ea(s)},order:i,run:ta(s)})}),r.sort((o,i)=>i.run-o.run||o.order-i.order),r.map(o=>o.match)}function rn(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(n!==void 0&&on(n.branch))return t}return-1}function ar(e,t,n){if(e.length===0)return-1;if(n===0)return t;if(t<0)return rn(e);for(let r=t+n;r>=0&&r<e.length;r+=n){let o=e[r];if(o!==void 0&&on(o.branch))return r}return t}function sr(e,t){if(t<0)return;let n=e[t];if(!(n===void 0||!on(n.branch)))return n.branch}function on(e){return e.worktreePath===void 0}function Qi(e,t){let n=[],r=0;for(let o=0;o<t.length;o+=1){let i=t.charAt(o).toLowerCase(),s=-1;for(let c=r;c<e.length;c+=1)if(e.charAt(c).toLowerCase()===i){s=c;break}if(s===-1)return;n.push(s),r=s+1}return n}function ea(e){let t=e[0];if(t===void 0)return or;let n=[],r=t,o=t+1;for(let i=1;i<e.length;i+=1){let s=e[i];if(s!==void 0){if(s===o){o=s+1;continue}n.push([r,o]),r=s,o=s+1}}return n.push([r,o]),n}function ta(e){let t=0,n=0,r=-2;for(let o of e)n=o===r+1?n+1:1,r=o,n>t&&(t=n);return t}function cr(e){let t=n=>(r,o)=>e(n,{args:{request:r}},o);return{snapshot:t("snapshot"),query:t("query"),commit:t("commit"),branches:t("branches"),switchBranch:t("switchBranch"),show:t("show"),run:t("run")}}var dt="0".repeat(40);function Le(e){if(e===null||typeof e!="object")return{ok:!1,message:"malformed remote response"};let t=e;if(t.ok!==!0){let r=t.error;return{ok:!1,message:typeof r?.message=="string"&&r.message!==""?r.message:typeof r?.code=="string"?r.code:"request failed"}}let n=t.value;return n!==null&&typeof n=="object"&&typeof n.ok=="boolean"?{ok:!0,result:n}:{ok:!0,result:t}}function Fe(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e!==null&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message!=="")return t.message;if(typeof t.code=="string")return t.code}return"unknown error"}var Tt="service-unavailable",na=Object.freeze({status:"idle",revision:0,sessionId:null}),an;function ra(e){let t=na,n=-1,r=0,o=new Set,i=d=>{t=d;for(let h of[...o])h()},s=d=>t.sessionId===d&&t.status==="ready"&&t.error===void 0&&t.list!==void 0&&n===t.revision,c=async(d,h)=>{if(!h&&s(d))return;let p=e(),a=++r,m=t.revision,v=t.sessionId===d;i({status:"loading",...v&&t.list!==void 0?{list:t.list}:{},revision:m,sessionId:d});let G=()=>a!==r||t.revision!==m,z=v&&t.list!==void 0?{list:t.list}:{};if(typeof p?.branches!="function"){if(G())return;i({status:"error",error:Tt,revision:m,sessionId:d,...z});return}try{let P=await p.branches({sessionId:d});if(G())return;let w=Le(P);if(!w.ok){i({status:"error",error:w.message,revision:m,sessionId:d,...z});return}if(w.result.ok===!1){i({status:"error",error:w.result.error.message,revision:m,sessionId:d,...z});return}n=m,i({status:"ready",list:w.result.list,revision:m,sessionId:d})}catch(P){if(G())return;i({status:"error",error:Fe(P),revision:m,sessionId:d,...z})}};return{subscribe(d){return o.add(d),()=>{o.delete(d)}},getSnapshot:()=>t,load:d=>c(d,!1),refresh:d=>c(d,!0),switchTo:async(d,h)=>{let p=()=>t.sessionId!==d,a=e();if(typeof a?.switchBranch!="function")return p()||i({...t,error:Tt}),{switched:!1};try{let m=await a.switchBranch({sessionId:d,name:h}),v=Le(m),G=v.ok?v.result.ok===!1?v.result.error.message:void 0:v.message;if(G!==void 0)return p()||i({...t,error:G}),{switched:!1};if(p())return{switched:!0};let z=v.ok&&v.result.ok===!0?v.result:void 0,P=z===void 0?h:z.branch,w=t.list;return i({status:w===void 0?t.status:"ready",...w===void 0?{}:{list:{...w,detached:!1,headHash:null,branches:w.branches.map(N=>({...N,current:N.name===P}))}},revision:t.revision+1,sessionId:d}),z===void 0||z.stash===void 0?{switched:!0}:{switched:!0,stash:z.stash}}catch(m){return p()||i({...t,error:Fe(m)}),{switched:!1}}},bump(){i({...t,revision:t.revision+1})}}}function oa(e){return an=ra(e),an}var lr=oa;function dr(){return an}var Ue=require("react"),ia=Object.freeze({}),Mt=null,sn;function mr(e){Mt=e}function Ye(){if(sn!=null)return sn;if(Mt===null)return ia;let e=ur(Mt,"@deepseek-ai/dsh-client-ui-primitives"),t=ur(Mt,"react-dom"),n=e?.IconBranchOutlineRegular,r=e?.IconChevronDownOutlineRegular,o=e?.useAnchoredPosition,i=e?.useDismissOnOutsidePointer,s=t?.createPortal,c=e?.Menu;return{...typeof n=="function"?{IconBranch:n}:{},...typeof r=="function"?{IconChevron:r}:{},...typeof o=="function"?{useAnchoredPosition:o}:{},...typeof i=="function"?{useDismissOnOutsidePointer:i}:{},...typeof s=="function"?{createPortal:s}:{},...typeof c=="function"?{Menu:c}:{}}}function ur(e,t){try{let n=e(t);return n===null||typeof n!="object"&&typeof n!="function"?void 0:n}catch{return}}var fr={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1},pr=e=>(0,Ue.createElement)("svg",{...fr,className:e.className},(0,Ue.createElement)("circle",{key:"root",cx:4.5,cy:3.6,r:1.6}),(0,Ue.createElement)("circle",{key:"tip",cx:11.5,cy:6.2,r:1.6}),(0,Ue.createElement)("circle",{key:"base",cx:4.5,cy:12.4,r:1.6}),(0,Ue.createElement)("path",{key:"trunk",d:"M4.5 5.2v5.6"}),(0,Ue.createElement)("path",{key:"fork",d:"M11.5 7.8c0 2.4-2.6 2.4-5.4 3"})),hr=e=>(0,Ue.createElement)("svg",{...fr,width:12,height:12,viewBox:"0 0 12 12",className:e.className},(0,Ue.createElement)("path",{key:"chevron",d:"M3 4.75 6 7.75l3-3"}));var _=require("react/jsx-runtime"),gr=320,aa="min(420px, 100vw - 32px)",br=5,Et=8;function sa(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,side:"bottom",align:"end",gap:br,margin:Et})??void 0:ca(t,n)}function ca(e,t){let[n,r]=(0,j.useState)(void 0);return(0,j.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let s=i.getBoundingClientRect(),c=Math.min(gr,Math.max(160,window.innerWidth-Et*2)),u=Math.min(Math.max(s.right-c,Et),window.innerWidth-c-Et);r({left:u,top:s.bottom+br,width:c})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function la(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}da(t,n,o,i)}function da(e,t,n,r){(0,j.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[n,r,e,t])}function ua(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[s,c]=o;s>r&&n.push((0,_.jsx)("span",{children:e.slice(r,s)},`plain-${i}`)),n.push((0,_.jsx)("span",{className:"gx-branch-match",children:e.slice(s,c)},`hit-${i}`)),r=c}),r<e.length&&n.push((0,_.jsx)("span",{children:e.slice(r)},"tail")),n}function ma(e){let t=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t<0?{parent:"",name:e}:{parent:e.slice(0,t+1),name:e.slice(t+1)}}function fa(e,t){if(!e.dirty)return{additions:0,deletions:0,dot:!1,description:t("branch.worktreeClean")};let n=[];e.additions>0&&n.push(`+${e.additions}`),e.deletions>0&&n.push(`\u2212${e.deletions}`);let r=[];if(e.trackedFiles>0){let i=e.trackedFiles===1?t("branch.worktreeFile"):t("branch.worktreeFiles");r.push(`${e.trackedFiles} ${i}`)}if(e.untrackedFiles>0){let i=e.untrackedFiles===1?t("branch.worktreeUntracked"):t("branch.worktreeUntrackedFiles");r.push(`${e.untrackedFiles} ${i}`)}let o=n.length===0?t("branch.worktreeDirty"):`${t("branch.worktreePrefix")} ${n.join(" ")}`;return{additions:e.additions,deletions:e.deletions,dot:n.length===0,description:[o,...r].join(t("branch.worktreeSep"))}}function pa(e,t){let n=[];e.behind>0&&n.push(`${t("branch.divergeBehind")} ${e.behind} ${t("branch.divergeCommit")}`),e.ahead>0&&n.push(`${t("branch.divergeAhead")} ${e.ahead} ${t("branch.divergeCommit")}`);let r=e.changes;if(r!==void 0&&(r.additions>0||r.deletions>0)){let i=[];r.additions>0&&i.push(`+${r.additions}`),r.deletions>0&&i.push(`\u2212${r.deletions}`),n.push(`${t("branch.divergeChanges")} ${i.join(" ")} ${t("branch.divergeLine")}`)}let o=`${t("branch.divergePrefix")} ${e.upstream}`;return{behind:e.behind,ahead:e.ahead,...r===void 0?{}:{changes:r},description:n.length===0?`${o} ${t("branch.divergeSync")}`:`${o} ${n.join(t("branch.worktreeSep"))}`}}function xr({store:e,t}){function n({sessionId:r}){let o=(0,j.useSyncExternalStore)(e.subscribe,e.getSnapshot),[i,s]=(0,j.useState)(!1),[c,u]=(0,j.useState)(""),[d,h]=(0,j.useState)(-1),[p,a]=(0,j.useState)(null),[m,v]=(0,j.useState)(null),G=(0,j.useRef)(r);G.current=r;let z=(0,j.useRef)(null),P=(0,j.useRef)(null),w=(0,j.useRef)(null),N=(0,j.useRef)(null),T=(0,j.useRef)(null),Y=(0,j.useRef)(!1),Q=(0,j.useId)(),W=(0,j.useId)(),V=Ye(),fe=V.createPortal!==void 0,J=V.IconBranch??pr,F=V.IconChevron??hr,l=o.list,M=l===void 0?void 0:ma(l.root),D=(0,j.useMemo)(()=>ir(l?.branches??[],c),[l,c]),K=(0,j.useCallback)(()=>{s(!1),u(""),v(null)},[]),ne=(0,j.useCallback)(()=>{Y.current=!0,K(),P.current?.focus({preventScroll:!0})},[K]),S=(0,j.useCallback)(()=>{Y.current=!0,K()},[K]);(0,j.useEffect)(()=>{K(),a(null),r!==void 0&&e.load(r)},[e,r,K]),(0,j.useEffect)(()=>{if(r===void 0)return;let f=0,A=()=>{let Z=Date.now();Z-f<1e4||(f=Z,e.refresh(r))};return window.addEventListener("focus",A),()=>{window.removeEventListener("focus",A)}},[e,r]),(0,j.useLayoutEffect)(()=>{i&&N.current?.focus({preventScroll:!0})},[i]),(0,j.useLayoutEffect)(()=>{if(i||!Y.current)return;Y.current=!1;let f=document.activeElement;(f===null||f===document.body||f===P.current||z.current?.contains(f)===!0)&&P.current?.focus({preventScroll:!0})},[i]),(0,j.useEffect)(()=>{h(rn(D))},[D]),(0,j.useEffect)(()=>{T.current?.scrollIntoView?.({block:"nearest"})},[d,D]),(0,j.useEffect)(()=>{if(!i)return;let f=A=>{A.key!=="Escape"||A.isComposing||(A.preventDefault(),ne())};return document.addEventListener("keydown",f),()=>document.removeEventListener("keydown",f)},[i,ne]);let $=sa(V,i,P,w);la(V,z,w,fe,i,S);let X=()=>{if(i){K();return}s(!0),r!==void 0&&e.refresh(r)},x=()=>{r!==void 0&&e.load(r)},y=async f=>{if(p!==null||f.worktreePath!==void 0)return;if(f.current){ne();return}if(r===void 0)return;a(f.name);let A=await e.switchTo(r,f.name);if(G.current===r&&(a(null),!!A.switched)){if(e.load(r),A.stash?.conflict===!0){v(A.stash);return}ne()}},I=()=>{let f=sr(D,d);f!==void 0&&y(f)},k=f=>{if(!(f.metaKey||f.ctrlKey||f.altKey)&&!f.nativeEvent.isComposing){if(f.key==="ArrowDown"||f.key==="ArrowUp"){f.preventDefault();let A=f.key==="ArrowDown"?1:-1;h(Z=>ar(D,Z,A));return}f.key==="Enter"&&(f.preventDefault(),I())}};if(r===void 0)return null;let te=l?.branches.find(f=>f.current)?.name,se=l===void 0?t("branch.loading"):l.detached?l.headHash??t("head.detached"):te??t("branch.unborn");if(!i&&l?.isRepository!==!0)return null;let re=`${t("head.detached")} ${l?.headHash??""}`.trim(),Re=l?.detached===!0?re:se,xe=l?.isRepository===!0?l.worktree:void 0,ge=xe===void 0?void 0:fa(xe,t),le=l?.diverge===void 0?void 0:pa(l.diverge,t),De=t("branch.worktreeSep"),ct=ge===void 0&&le===void 0?Re:[le?.description,ge?.description].filter(f=>f!==void 0).join(De),ze=le===void 0?void 0:le.description,Xe=xe?.dirty===!0?ge?.description:void 0,Ee=[ze,Xe].filter(f=>f!==void 0),Qe=Ee.length===0?`${t("branch.title")}: ${Re}`:`${t("branch.title")}: ${Re}${De}${Ee.join(De)}`,et=ge!==void 0&&xe?.dirty===!0,Ve=le?.changes!==void 0&&(le.changes.additions>0||le.changes.deletions>0),tt=o.error===Tt?t("state.noService.title"):o.error,nt=(0,_.jsxs)("div",{ref:w,id:W,className:"gx-branch-panel","data-testid":"gx-branch-panel",role:"dialog","aria-label":t("branch.title"),style:{width:gr,maxWidth:aa,...$},children:[m?.conflict===!0?(0,_.jsxs)("div",{className:"gx-branch-warning","data-testid":"gx-branch-stash-warning",role:"alert",children:[(0,_.jsx)("span",{className:"gx-branch-warning-text",children:t("branch.stashConflict")}),m.message===void 0||m.message===""?null:(0,_.jsx)("span",{className:"gx-branch-warning-detail",children:m.message})]}):null,l===void 0||M===void 0?null:(0,_.jsxs)("div",{className:"gx-branch-scope","data-testid":"gx-branch-scope",title:l.root,children:[(0,_.jsx)("span",{className:"gx-branch-scope-label",children:t("branch.scope")}),(0,_.jsxs)("span",{className:"gx-branch-scope-path",children:[(0,_.jsx)("span",{className:"gx-branch-scope-parent",children:M.parent}),(0,_.jsx)("span",{className:"gx-branch-scope-name",children:M.name})]})]}),(0,_.jsx)("input",{ref:N,type:"text",className:"gx-branch-search","data-testid":"gx-branch-search",value:c,placeholder:t("branch.search"),"aria-label":t("branch.search"),role:"combobox","aria-haspopup":"listbox","aria-expanded":"true","aria-autocomplete":"list","aria-controls":l===void 0?void 0:Q,"aria-activedescendant":d>=0&&l!==void 0?`${Q}-option-${d}`:void 0,autoComplete:"off",autoFocus:!0,spellCheck:!1,onChange:f=>u(f.target.value),onKeyDown:k}),tt!==void 0?(0,_.jsxs)("div",{className:"gx-branch-error","data-testid":"gx-branch-error",role:"alert",children:[(0,_.jsx)("span",{className:"gx-branch-error-text",children:tt}),(0,_.jsx)("button",{type:"button",className:"gx-branch-retry",onClick:x,children:t("action.retry")})]}):null,o.status==="loading"&&l===void 0?(0,_.jsx)("div",{className:"gx-branch-hint",children:t("branch.loading")}):null,l!==void 0?(0,_.jsxs)("div",{className:"gx-branch-list",id:Q,role:"listbox","aria-label":t("branch.title"),children:[l.branches.length===0?(0,_.jsx)("div",{className:"gx-branch-hint",children:t("branch.empty")}):null,l.branches.length>0&&D.length===0?(0,_.jsx)("div",{className:"gx-branch-nomatch","data-testid":"gx-branch-no-match",children:t("branch.noMatch")}):null,D.map((f,A)=>{let Z=f.branch,ve=A===d;return(0,_.jsxs)("button",{ref:ve?T:void 0,type:"button",role:"option",id:`${Q}-option-${A}`,"aria-selected":ve,"data-active":ve?"true":void 0,className:"gx-branch-row","data-testid":`gx-branch-row-${Z.name}`,"data-current":Z.current?"true":void 0,"aria-current":Z.current?"true":void 0,title:Z.worktreePath===void 0?Z.name:`${Z.name} ${t("branch.worktree")}: ${Z.worktreePath}`,disabled:p!==null||Z.worktreePath!==void 0,onClick:()=>{y(Z)},children:[(0,_.jsx)("span",{className:"gx-branch-row-name",children:ua(Z.name,f.ranges)}),Z.worktreePath===void 0?null:(0,_.jsx)("span",{className:"gx-branch-taken","data-testid":"gx-branch-row-taken",children:t("branch.taken")}),Z.current?(0,_.jsx)("span",{className:"gx-branch-tag",children:t("branch.current")}):null]},Z.name)})]}):null]});return(0,_.jsxs)("div",{className:"gx-branch-action",ref:z,children:[(0,_.jsxs)("button",{ref:P,type:"button",className:"gx-branch-trigger","data-testid":"gx-branch-trigger","aria-label":Qe,"aria-haspopup":"dialog","aria-expanded":i,"aria-controls":i?W:void 0,title:ct,onClick:X,children:[(0,_.jsx)(J,{className:"gx-branch-icon"}),(0,_.jsx)("span",{className:"gx-branch-name",title:Re,children:se}),le===void 0||le.behind===0&&le.ahead===0?null:(0,_.jsxs)("span",{className:"gx-branch-diverge","data-testid":"gx-branch-diverge","aria-hidden":"true",title:le.description,children:[(0,_.jsx)("span",{className:"gx-branch-paren",children:"\uFF08"}),le.behind>0?(0,_.jsxs)("span",{className:"gx-branch-behind",children:["\u2193",le.behind]}):null,le.behind>0&&le.ahead>0?" ":null,le.ahead>0?(0,_.jsxs)("span",{className:"gx-branch-ahead",children:["\u2191",le.ahead]}):null,(0,_.jsx)("span",{className:"gx-branch-paren",children:"\uFF09"})]}),Ve&&le?.changes!==void 0?(0,_.jsxs)("span",{className:"gx-branch-delta","data-testid":"gx-branch-delta","aria-hidden":"true",title:le.description,children:[le.changes.additions>0?(0,_.jsxs)("span",{className:"gx-branch-add",children:["+",le.changes.additions]}):null,le.changes.deletions>0?(0,_.jsxs)("span",{className:"gx-branch-del",children:["\u2212",le.changes.deletions]}):null]}):null,Ve&&et?(0,_.jsx)("span",{className:"gx-branch-sep","aria-hidden":"true",children:"\xB7"}):null,et&&ge!==void 0?(0,_.jsxs)("span",{className:"gx-branch-dirty","data-testid":"gx-branch-dirty","aria-hidden":"true",title:ge.dot?t("branch.worktreeDirty"):void 0,children:[ge.additions>0?(0,_.jsxs)("span",{className:"gx-branch-add",children:["+",ge.additions]}):null,ge.deletions>0?(0,_.jsxs)("span",{className:"gx-branch-del",children:["\u2212",ge.deletions]}):null,ge.dot?(0,_.jsx)("span",{className:"gx-branch-dot",children:"\u2022"}):null]}):null,(0,_.jsx)(F,{className:"gx-branch-chevron"})]}),i?V.createPortal===void 0?nt:V.createPortal(nt,document.body):null]})}return n}function yr(e){let t=Math.max(0,e.scrollTop),n=Math.max(0,e.viewport),r=Math.max(0,e.height),o=Math.max(0,e.top);return o<t?o:o+r>t+n?Math.max(0,o+r-n):t}function At(e,t){let n=t>0?t:1;return Math.max(1,Math.floor(Math.max(0,e)/2/n))}function Pt(e){if(e.composing||e.alt||e.ctrl||e.meta||e.shift)return null;switch(e.key){case"ArrowDown":return"down";case"ArrowUp":return"up";case"Home":return"first";case"End":return"last";case"PageDown":return"pageDown";case"PageUp":return"pageUp";case"Enter":return"activate";default:return null}}function Nt(e,t,n,r=10){if(n<=0)return;let o=n-1,i=Math.max(1,Math.floor(r));switch(t){case"down":return e===void 0?0:Math.min(e+1,o);case"up":return e===void 0?o:Math.max(e-1,0);case"first":return 0;case"last":return o;case"pageDown":return Math.min(e===void 0?i:e+i,o);case"pageUp":return Math.max(e===void 0?o-i:e-i,0);default:return e===void 0?0:Math.min(Math.max(e,0),o)}}function vr(e,t,n){return e===void 0||t<=0?!1:e>=t-Math.max(1,Math.trunc(n))}var ha={added:"A",modified:"M",deleted:"D",renamed:"R",copied:"C",typechange:"T",untracked:"U",conflicted:"!"};function ot(e){return ha[e]}var wr={modified:1,typechange:2,deleted:3,added:4,copied:5,renamed:6,untracked:7,conflicted:8};function ga(e,t){return(wr[e]??0)>=(wr[t]??0)?e:t}function kr(e){if(e==="??")return"untracked";let t=e[0]??".",n=e[1]??".";return t==="U"||n==="U"?"conflicted":t==="R"||n==="R"?"renamed":t==="C"||n==="C"?"copied":t==="A"||n==="A"?"added":t==="D"||n==="D"?"deleted":t==="T"||n==="T"?"typechange":"modified"}function cn(e,t){let n=0;for(let r=0;r<t;r+=1){let o=e.indexOf(" ",n);if(o<0)return"";n=o+1}return e.slice(n)}function ba(e){let t=e.split("\0"),n=new Map,r=o=>{let i=n.get(o.path);if(i===void 0){n.set(o.path,o);return}n.set(o.path,{...i,status:ga(i.status,o.status),staged:i.staged||o.staged,isDirectory:i.isDirectory||o.isDirectory,...i.origPath===void 0&&o.origPath===void 0?{}:{origPath:i.origPath??o.origPath}})};for(let o=0;o<t.length;o+=1){let i=t[o];if(i===void 0||i===""||i.startsWith("#"))continue;let s=i[0];if(s==="1"){let c=i.slice(2),u=c.slice(0,2),d=cn(c,7);d!==""&&r({path:d,status:kr(u),staged:u[0]!==".",isDirectory:!1})}else if(s==="2"){let c=i.slice(2),u=c.slice(0,2),d=cn(c,8),h=t[o+1]??"";d!==""&&h!==""&&(o+=1,r({path:d,status:kr(u),staged:u[0]!==".",isDirectory:!1,origPath:h}))}else if(s==="u"){let c=i.slice(2),u=cn(c,9);u!==""&&r({path:u,status:"conflicted",staged:!1,isDirectory:!1})}else if(s==="?"){let c=i.slice(2);if(c==="")continue;let u=c.endsWith("/");r({path:u?c.slice(0,-1):c,status:"untracked",staged:!1,isDirectory:u})}}return[...n.values()]}function xa(e){let t=e.lastIndexOf("/");return t<0?"":e.slice(0,t)}function ln(e){let t=new Map;for(let n of e){let r=xa(n.path),o=t.get(r);o===void 0?t.set(r,[n]):o.push(n)}return[...t.entries()].sort(([n],[r])=>n===""?-1:r===""?1:n.localeCompare(r)).map(([n,r])=>({dir:n,files:[...r].sort((o,i)=>o.path.localeCompare(i.path))}))}function ut(e){return ln(ba(e))}function dn(e,t=Date.now()){let n=Math.max(0,Math.floor(t/1e3)-Math.trunc(e));if(n<60)return"now";let r=Math.floor(n/60);if(r<60)return`${r}m`;let o=Math.floor(r/60);if(o<24)return`${o}h`;let i=Math.floor(o/24);if(i<7)return`${i}d`;let s=Math.floor(i/7);if(s<5)return`${s}w`;let c=Math.floor(i/30);return c<12?`${c}mo`:`${Math.floor(i/365)}y`}function Ht(e,t=Date.now()){return{shortHash:e.hash.slice(0,7),author:e.author,subject:e.subject,relative:dn(e.time,t)}}function It({views:e,sessionId:t}){return(n,r=1)=>{if(n==="")return;let o=n.replace(/^\.\//u,"").replace(/\\/gu,"/"),i=Number.isFinite(r)&&r>0?Math.floor(r):1;e.open(t,"fs-explorer",`path:${o}:${i}`)}}function Lt(e,t,n,r){if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.(n,r);let o=e.openViewOrSwitch(n,r);if(o.focused)return e.viewFocus?.take?.(n),!0;if(o.opened)return!0;e.viewFocus?.take?.(n)}return e.views?.open(t,n,r)===!0||e.openView?.(n,r)===!0}function un(e){let t=typeof e=="string"?e.trim().toLowerCase():"";return t===""?void 0:t}function ya(e,t,n=1){let r=un(e);if(r===void 0||typeof t!="string")return;let o=t.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(o==="")return;let i=Number.isFinite(n)&&n>0?Math.floor(n):1;return{reviewFocus:`commit:${r}:${o}`,fsFocus:`git:${r}:${String(i)}:${o}`}}function Cr({seam:e,sessionId:t}){return(n,r,o=1)=>{let i=ya(n,r,o);i!==void 0&&(Lt(e,t,"review-map",i.reviewFocus)||Lt(e,t,"fs-explorer",i.fsFocus)||e.viewFocus?.request?.("fs-explorer",i.fsFocus))}}function Rr({seam:e,sessionId:t}){return n=>{let r=un(n);if(r===void 0)return;let o=`compare:${r}:HEAD`;Lt(e,t,"pr-explorer",o)||e.viewFocus?.request?.("pr-explorer",o)}}function Sr({seam:e,sessionId:t}){return n=>{let r=un(n);if(r===void 0||!/^[0-9a-f]{4,64}$/u.test(r))return;let o=`commit:${r}`;Lt(e,t,"review-map",o)||e.viewFocus?.request?.("review-map",o)}}var va=/^commit:([0-9a-f]{4,64})$/iu;function Tr(e){if(e===void 0)return;let t=va.exec(e);return t===null?void 0:{hash:(t[1]??"").toLowerCase()}}var Mr=24;function Ft(e,t){let n=Math.max(1,t.rowHeight||1),r=Math.max(0,t.height||0),o=Math.max(0,Math.trunc(t.overscan??6)),i=Math.max(1,Math.ceil(r/n)),s=Math.max(0,e.length-i-o*2),c=Math.floor(Math.max(0,t.scrollTop)/n)-o,u=Math.min(Math.max(c,0),s),d=Math.min(e.length,u+i+o*2);return{rows:e.slice(u,d),startIndex:u,endIndex:d}}function Er(e){let t=Math.max(1,e.rowHeight||1),n=Math.max(0,Math.trunc(e.rowCount)-1),r=Math.min(Math.max(0,Math.trunc(e.index)),n);return yr({scrollTop:e.scrollTop,viewport:e.viewport,top:r*t,height:t})}function Ar(e){let t=[],n=[],r=[],o=0,i=[],s=()=>r.length===0?o++:(r.sort((h,p)=>h-p),r.shift()??o++),c=d=>{d!==null&&!r.includes(d)&&r.push(d)},u=()=>{let d=t.indexOf(null);return d>=0?d:(t.push(null),n.push(null),t.length-1)};for(let d of e){let h=[...t],p=[...n],a=h.indexOf(d.hash),m=a>=0;m||(a=u());let v=m?n[a]??null:null;v===null&&(v=s(),n[a]=v);for(let w=0;w<h.length;w+=1)w!==a&&h[w]===d.hash&&(c(n[w]??null),t[w]=null,n[w]=null);let G=d.parents[0];G===void 0?(c(n[a]??null),t[a]=null,n[a]=null):(t[a]=G,n[a]=v);let z=[];for(let w=1;w<d.parents.length;w+=1){let N=d.parents[w];if(N===void 0)continue;let T=t.indexOf(N);T<0&&(T=u(),t[T]=N),n[T]===null&&(n[T]=s()),z.push(T)}let P=[];for(let w=0;w<h.length;w+=1){let N=h[w];if(N===null)continue;let T=p[w]??v;N===d.hash?P.push({kind:"into",from:w,to:a,color:T}):P.push({kind:"pass",from:w,to:w,color:T})}G!==void 0&&P.push({kind:"out",from:a,to:a,color:n[a]??v});for(let w of z)P.push({kind:"out",from:a,to:w,color:n[w]??v});for(i.push({lane:a,color:v,merge:d.parents.length>=2,segments:P});t.length>0&&t[t.length-1]===null;)t.pop(),n.pop()}return i}function Pr(e){let t=0;for(let n of e)t=Math.max(t,n.lane,n.segments.reduce((r,o)=>Math.max(r,o.from,o.to),0));return t+1}function _e(e){let t=e.lastIndexOf("/");return t<0?e:e.slice(t+1)}function Nr(e,t){return`${e.trim().toLowerCase()}\0${t}`}function Lr(e){let t=Math.max(1,Math.trunc(e)),n=new Map;return{get(r){let o=n.get(r);if(o!==void 0)return n.delete(r),n.set(r,o),o},set(r,o){if(n.delete(r),n.set(r,o),n.size>t){let i=n.keys().next();i.done||n.delete(i.value)}},get size(){return n.size}}}function Hr(e,t,n,r=10,o=8){let i=Math.max(o,n.width-t.width-o),s=e.right+r;s>i&&(s=e.left-t.width-r,s<o&&(s=Math.min(i,Math.max(o,e.left))));let c=Math.max(o,n.height-t.height-o),u=e.bottom+r,d=e.top-t.height-r,h;return u<=c?h=Math.max(o,u):d>=o?h=d:h=Math.min(c,Math.max(o,e.top)),{left:s,top:h}}var Ir="dsh-git-explorer-styles",wa=`
/* The token block is shared with the hover card because the card portals out of
   .gx-root and would otherwise lose the theme variables with it. */
.gx-root, .gx-preview, .gx-workspace-panel, .gx-scope-panel {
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
/* The shared resize adapter marks the active axis on body so every migrated
   separator keeps text selection and cursor feedback consistent. */
body.dsh-resize-dragging { -webkit-user-select: none; user-select: none; }
body.dsh-resize-dragging.dsh-resize-x { cursor: col-resize; }
body.dsh-resize-dragging.dsh-resize-y { cursor: row-resize; }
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
/* A header label is a word, not an elastic track. A CJK title's min-content
   width is a single character, so a header that runs short of room folds \u300C\u53D8\u66F4\u300D
   into two lines and shifts every row under it. Labels keep their width; the
   elastic part of a header is the spacer, and in the history header the filter
   bar, which has a floor of its own. */
.gx-pane-head > span { flex: none; white-space: nowrap; }
.gx-pane-head > span.gx-spacer { flex: 1 1 auto; }
/* The same rule for every other structural row in the panel: the header's
   counters, the footer's reading, the detail head and its meta line, the group
   count. A row that runs out of room must take the width from whatever can
   ellipsize, never fold a two-character label onto a second line. CJK text's
   min-content width is one character, so that fold is always available and
   always wrong here. The elastic members are excluded by name. */
.gx-head-meta > span,
.gx-loadbar > span:not(.gx-spacer),
.gx-detail-head > span:not(.gx-spacer),
.gx-detail-meta > span,
.gx-group-head .gx-count {
  flex: none;
  white-space: nowrap;
}
/* The load error is the one footer member that may be long: it ellipsizes
   instead of pushing the reading off the row. The child combinator keeps this
   specific enough to beat the blanket rule above. */
.gx-loadbar > span.gx-del { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
/* Buttons carry words, not tracks. */
.gx-btn, .gx-linkbtn, .gx-refbtn { white-space: nowrap; }
/* The scope and the search are one control: the bar draws the chrome and the
   two children only draw their own contents, so the pair reads as "this list,
   narrowed to this branch, containing these words" instead of two filters. */
.gx-filterbar {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: 0 1 auto;
  min-width: 0;
  max-width: 420px;
  height: calc(var(--gx-fs) * 1.4286);
  padding: 0 4px;
  box-sizing: border-box;
  border: 1px solid transparent;
  border-radius: 5px;
  background: color-mix(in srgb, currentColor 7%, transparent);
}
.gx-filterbar:hover { background: color-mix(in srgb, currentColor 11%, transparent); }
.gx-filterbar:focus-within { border-color: var(--gx-accent); background: transparent; }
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
/* Inside the history's filter bar the chrome belongs to the bar, so the field
   stops drawing its own box and becomes the elastic part: it is what grows with
   a wide header and gives way first on a narrow one. */
.gx-filterbar .gx-filter {
  flex: 1 1 auto;
  min-width: 72px;
  width: 172px;
  height: 100%;
  padding: 0 4px;
  border-radius: 4px;
  background: transparent;
}
.gx-filterbar .gx-filter:hover,
.gx-filterbar .gx-filter:focus { border-color: transparent; background: transparent; }
/* The preview-scope trigger reads as a prefix on the filter bar, not as a second
   toolbar: it borrows the bar's chrome and only paints its own text weight. */
.gx-scope { position: relative; display: inline-flex; align-items: center; flex: 0 1 auto; min-width: 0; }
.gx-scope-trigger {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  min-width: 0;
  max-width: 190px;
  height: 100%;
  padding: 0 2px;
  border: 0;
  border-radius: 4px;
  background: 0 0;
  color: var(--gx-text-3);
  font: inherit;
  font-weight: 400;
  cursor: pointer;
}
.gx-scope-trigger:hover,
.gx-scope-trigger:focus-visible,
.gx-scope-trigger[aria-expanded="true"] { color: var(--gx-text); }
.gx-scope-trigger:focus-visible { outline: 2px solid var(--gx-accent); outline-offset: -2px; }
/* A scoped list is a narrowed one: the name carries the accent the rows do. */
.gx-scope-trigger[data-scoped="true"] { color: var(--gx-accent); }
.gx-scope-glyph, .gx-scope-chevron { flex: none; display: block; }
.gx-scope-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* A hairline between the two halves: without it "develop \u641C\u7D22" reads as one
   run of text once the scope is set. */
.gx-filterbar .gx-scope::after {
  content: "";
  flex: none;
  align-self: center;
  width: 1px;
  height: calc(var(--gx-fs) * 0.8571);
  margin: 0 2px;
  background: currentColor;
  opacity: .18;
}
.gx-scope-panel {
  position: fixed;
  z-index: 1100;
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 320px;
  max-width: min(420px, 100vw - 32px);
  padding: 4px;
  box-sizing: border-box;
  overflow: hidden;
  border-radius: var(--dsw-radius-lg, 10px);
  /* A popup is opaque: a frosted fill only reads as glass while the surface
     behind it is opaque, and a skin may publish the layer-2 token with alpha. */
  background: var(--gx-panel-2);
  background: color-mix(in srgb, var(--gx-panel-2) 100%, transparent);
  border: 1px solid var(--gx-border);
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgb(0 0 0 / 24%));
  color: var(--gx-text);
  font-family: var(--gx-font);
  font-size: calc(var(--gx-fs) * 0.7857);
}
.gx-scope-search {
  flex: none;
  height: calc(var(--gx-fs) * 1.7143);
  padding: 0 8px;
  box-sizing: border-box;
  border: 1px solid transparent;
  border-radius: 6px;
  background: color-mix(in srgb, currentColor 7%, transparent);
  color: var(--gx-text);
  font: inherit;
  font-weight: 400;
}
.gx-scope-search:focus { border-color: var(--gx-accent); background: transparent; outline: none; }
.gx-scope-search::placeholder { color: var(--gx-caption); }
.gx-scope-list { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
.gx-scope-band { display: flex; flex-direction: column; gap: 1px; padding: 2px 0; }
.gx-scope-band-label {
  padding: 2px 8px;
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.7143);
  font-weight: 600;
  letter-spacing: .02em;
  text-transform: uppercase;
}
.gx-scope-row {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  padding: 4px 8px;
  border: 0;
  border-radius: 6px;
  background: 0 0;
  color: var(--gx-text-2);
  font: inherit;
  font-weight: 400;
  text-align: left;
  cursor: pointer;
}
.gx-scope-row[data-active="true"] { background: var(--gx-hover); color: var(--gx-text); }
.gx-scope-row[data-selected="true"] { color: var(--gx-accent); }
.gx-scope-row-name { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gx-scope-tag {
  flex: none;
  padding: 0 5px;
  border: 1px solid color-mix(in srgb, currentColor 30%, transparent);
  border-radius: 999px;
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.7143);
}
.gx-scope-check { flex: none; color: var(--gx-accent); }
.gx-scope-hint, .gx-scope-nomatch { padding: 8px; color: var(--gx-caption); font-weight: 400; }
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
  /* One hue per chip, set by the tone table below; the tag rows tint their fill
     from it too, so the text, the outline and the fill cannot disagree. */
  --gx-ref-tone: var(--gx-accent);
  border: 1px solid color-mix(in srgb, var(--gx-ref-tone) 35%, transparent);
  border-radius: 999px;
  color: var(--gx-ref-tone);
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
/* Fixed hues per family, so a row carrying main, feat/x and v1.2.3 reads by
   colour before any of the names is parsed. Both "other" rows fall back to the
   accent: a name no convention claims gets no hue of its own. */
.gx-ref[data-tone="trunk"] { --gx-ref-tone: var(--dsw-alias-brand-primary, currentColor); }
.gx-ref[data-tone="develop"] { --gx-ref-tone: var(--dsw-alias-state-business-primary, currentColor); }
.gx-ref[data-tone="feature"] { --gx-ref-tone: var(--dsw-alias-state-success-primary, currentColor); }
.gx-ref[data-tone="fix"] { --gx-ref-tone: var(--dsw-alias-state-error-primary, currentColor); }
.gx-ref[data-tone="release"] { --gx-ref-tone: var(--dsw-alias-state-warn-primary, currentColor); }
.gx-ref[data-tone="docs"] { --gx-ref-tone: var(--dsw-alias-label-tertiary, currentColor); }
.gx-ref[data-tone="chore"] { --gx-ref-tone: color-mix(in oklab, var(--dsw-alias-state-business-primary, currentColor) 55%, var(--dsw-alias-state-success-primary, currentColor)); }
.gx-ref[data-tone="other"] { --gx-ref-tone: var(--dsw-alias-brand-primary, currentColor); }
/* Tags stay filled capsules: a version is a claim about the name, and the fill
   is what separates it from the branches beside it once the hues multiply. */
.gx-ref[data-tone="tag-release"] { --gx-ref-tone: var(--dsw-alias-state-warn-primary, currentColor); background: color-mix(in srgb, var(--gx-ref-tone) 10%, transparent); }
.gx-ref[data-tone="tag-package"] { --gx-ref-tone: var(--dsw-alias-state-business-primary, currentColor); background: color-mix(in srgb, var(--gx-ref-tone) 10%, transparent); }
.gx-ref[data-tone="tag-prerelease"] { --gx-ref-tone: color-mix(in oklab, var(--dsw-alias-state-warn-primary, currentColor) 55%, var(--dsw-alias-state-error-primary, currentColor)); background: color-mix(in srgb, var(--gx-ref-tone) 10%, transparent); }
.gx-ref[data-tone="tag-other"] { --gx-ref-tone: var(--dsw-alias-label-tertiary, currentColor); background: color-mix(in srgb, var(--gx-ref-tone) 10%, transparent); }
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
`;function Fr(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${Ir}"]`)!==null)return()=>{};let n=e.createElement("style");return n.dataset.dshStyle=Ir,n.textContent=wa,e.head.appendChild(n),()=>{n.remove()}}var Dr="lionad.git",ka="@",mn=60;function Ca(e){let t=e.replace(/\s+/gu," ").trim();if(t.length<=mn)return t;let n=t.slice(0,mn),r=n.lastIndexOf(" ");return`${(r>mn*.75?n.slice(0,r):n).trimEnd()}\u2026`}function Ra(e){if(!Number.isFinite(e))return"";let t=new Date(e*1e3);if(Number.isNaN(t.getTime()))return"";let n=r=>String(r).padStart(2,"0");return`${String(t.getFullYear())}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function zr(e){let n=[e.subject===""?`[git commit ${e.hash}]`:`[git commit ${e.hash}] ${e.subject}`],r=e.refs.filter(o=>o.trim()!=="").join(", ");return r!==""&&n.push(r),e.author!==""&&n.push(e.author),e.date!==""&&n.push(e.date),n.join(" \xB7 ")}function Sa(e,t,n){return{hash:e.hash,subject:Ca(e.subject),refs:n.filter(r=>r.trim()!==""),author:e.author,date:Ra(e.time),short:t}}function Br(e,t,n=[]){let r=Sa(e,t,n);return{kind:"git.commit",id:e.hash,label:r.subject===""?t:`${t} ${r.subject}`,clipboardText:`[git commit ${t}]`,modelText:zr(r),ref:JSON.stringify(r)}}function Ta(e){let t;try{t=JSON.parse(e)}catch{return`[git commit ${e}]`}if(t===null||typeof t!="object")return`[git commit ${e}]`;let n=t;return typeof n.hash!="string"||n.hash===""?`[git commit ${e}]`:zr({hash:n.hash,subject:typeof n.subject=="string"?n.subject:"",refs:Array.isArray(n.refs)?n.refs.filter(r=>typeof r=="string"):[],author:typeof n.author=="string"?n.author:"",date:typeof n.date=="string"?n.date:"",short:typeof n.short=="string"?n.short:""})}function Ma(e){try{let t=JSON.parse(e);if(typeof t.short=="string"&&t.short!=="")return`[git commit ${t.short}]`}catch{}return`[git commit ${e}]`}function Gr(e,t){let n={source:Dr,ref:t.ref,label:t.label,clipboardText:t.clipboardText,appearance:"session"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(n,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(n,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(t.clipboardText,r)?"text":"failed"}function Wr(e){return e.sessionId===void 0?{enabled:!1,reasonKey:"reference.disabled.noSession"}:e.hasComposer?e.sourceAvailable?e.phase!==void 0&&e.phase!=="plain"?{enabled:!1,reasonKey:"reference.disabled.busy"}:{enabled:!0}:{enabled:!1,reasonKey:"reference.disabled.noSource"}:{enabled:!1,reasonKey:"reference.disabled.noComposer"}}function Or(e){if(e===null||typeof e!="object")return{};let t=e,n=t.views,r=n?.open,o=t.openView,i=t.viewFocus,s=i?.request,c=i?.take,u=t.openViewOrSwitch,d=t.currentSessionId;return{openView:typeof r=="function"?(h,p,a)=>r.call(n,h,p,a)===!0:typeof o=="function"?(h,p,a)=>o.call(t,p,a):void 0,requestFocus:typeof s=="function"?(h,p)=>{s.call(i,h,p)}:void 0,takeFocus:typeof c=="function"?h=>{c.call(i,h)}:void 0,openViewOrSwitch:typeof u=="function"?(h,p)=>u.call(t,h,p):void 0,currentSessionId:typeof d=="function"?()=>d.call(t):void 0}}function Ea(e){if(e===null||typeof e!="object")return;let t=e;if(typeof t.id=="string"&&t.id!=="")return t.id;if(typeof t.sessionId=="string"&&t.sessionId!=="")return t.sessionId}function Aa(e){let t;try{t=JSON.parse(e)}catch{return}if(t===null||typeof t!="object")return;let n=t.hash;if(typeof n!="string")return;let r=n.trim().toLowerCase();return/^[0-9a-f]{4,64}$/u.test(r)?r:void 0}function Pa(e,t,n){let r=Aa(n);if(r===void 0||t===void 0||t==="")return!1;let o=e.currentSessionId?.();if(o!==void 0&&o!==t)return!1;let i=`commit:${r}`;return e.openView?.(t,Me,i)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(Me,i),e.openViewOrSwitch?.(Me)?.opened===!0?!0:(e.takeFocus?.(Me),!1)):e.openViewOrSwitch?.(Me,i)?.focused===!0}function Na(e=()=>({})){return{trigger:ka,name:Dr,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Ma,async serialize(t){return Ta(t)}},openReference(t,n){let r=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=Ea(t)??o.currentSessionId?.();return Pa(o,i,r)}catch{return!1}}}}function La(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function _r(e,t){let n=Na(t),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],s=>{s.effect(()=>(r=s.inputTriggers.registerSource(n),o),"dsh-git-explorer: commit reference source")}),i}catch{}try{let s=e.get?.("inputTriggers");if(La(s))return r=s.registerSource(n),i}catch{}return i}var b=require("react");function $r(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0)return 0;let n=Math.abs(e);if(n===0)return 0;let r=n<=t?n/t/(1+n/t):1/(1+t/n),o=t*r;return(!Number.isFinite(o)||o>=t)&&(o=Ha(t)),e<0?-o:o}function Kr(e){switch(e){case"pane":return 16;case"column":return 8;case"height":return 12}}function Ha(e){let t=e*(1-Number.EPSILON);return t<e?t:e>Number.MIN_VALUE?e-Number.MIN_VALUE:0}var Ia={value:0,elastic:0,overdraft:0};function qr(e){let t=null;return{move(n){if(t!==null)return{...Ia};let r=Vr(n,e.bounds),o=n-r;return{value:r,overdraft:o,elastic:$r(o,e.limit??16)}},finish(n){return t!==null||(t=Fa(n,e.base)?{kind:"restore"}:{kind:"commit",value:Vr(n,e.bounds)}),t},cancel(){return t!==null||(t={kind:"cancel"}),t}}}function Fa(e,t){return Math.round(e)===Math.round(t)}function Vr(e,t){return Math.min(Math.max(e,t.min),t.max)}function jr(e,t,n){if(t)return null;switch(e){case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};case"ArrowLeft":return n==="x"?{kind:"nudge",delta:-16}:null;case"ArrowRight":return n==="x"?{kind:"nudge",delta:16}:null;case"ArrowUp":return n==="y"?{kind:"nudge",delta:-16}:null;case"ArrowDown":return n==="y"?{kind:"nudge",delta:16}:null;default:return null}}var fn="data-dsh-resize-handle",Da=`
[data-dsh-resize-handle]{--dsh-resize-elastic:0px;}
[data-dsh-resize-handle][data-dsh-resize-axis="x"]{transform:translate3d(var(--dsh-resize-elastic),0,0);}
[data-dsh-resize-handle][data-dsh-resize-axis="y"]{transform:translate3d(0,var(--dsh-resize-elastic),0);}
@media (prefers-reduced-motion: reduce){[data-dsh-resize-handle]{transform:none !important;}}
@media print{[data-dsh-resize-handle]{transform:none !important;}}
`,Dt=Symbol.for("dsh-resize.style-references");function Ur(e){let t=e.head.querySelector("style[data-dsh-resize-style]");t===null&&(t=e.createElement("style"),t.setAttribute("data-dsh-resize-style",""),t.textContent=Da,e.head.append(t));let n=t;n[Dt]=(n[Dt]??0)+1;let r=!1;return()=>{if(r)return;r=!0;let o=(n[Dt]??1)-1;n[Dt]=o,o===0&&n.remove()}}var Bt=new WeakMap,pn="--dsh-resize-elastic",za="(prefers-reduced-motion: reduce)",Ba=220;function mt(e){let t=e.pointerId;return typeof t=="number"?t:null}function Yr(e,t){return Math.min(Math.max(e,t.min),t.max)}function hn(e,t){return t==="x"?e.clientX:e.clientY}function zt(e,t,n=16){if(e!==null&&typeof e.requestAnimationFrame=="function"){let o=e.requestAnimationFrame(t);return{cancel:()=>{typeof e.cancelAnimationFrame=="function"&&e.cancelAnimationFrame(o)}}}let r=setTimeout(()=>t(Xr(e)),n);return{cancel:()=>clearTimeout(r)}}function Xr(e){return e!==null&&typeof e.performance?.now=="function"?e.performance.now():Date.now()}function Ga(e,t){let n=Bt.get(e);n===void 0&&(n={total:0,x:0,y:0},Bt.set(e,n)),n.total+=1,n[t]+=1,e.body?.classList.add("dsh-resize-dragging",`dsh-resize-${t}`)}function Jr(e,t){let n=Bt.get(e);if(n===void 0)return;n.total=Math.max(0,n.total-1),n[t]=Math.max(0,n[t]-1);let r=e.body;n.total===0&&r?.classList.remove("dsh-resize-dragging"),n[t]===0&&r?.classList.remove(`dsh-resize-${t}`),n.total===0&&Bt.delete(e)}function ft(e,t){let n=e.ownerDocument,r=n.defaultView,o=Ur(n),i=null,s=null,c=null,u=null,d=null,h=0,p=!1;e.setAttribute(fn,""),e.setAttribute("data-dsh-resize-axis",t.axis),e.setAttribute("role","separator"),e.setAttribute("aria-orientation",t.axis==="x"?"vertical":"horizontal"),e.setAttribute("aria-label",t.label),w();function a(){if(r===null||typeof r.matchMedia!="function")return!1;try{return r.matchMedia(za).matches}catch{return!1}}function m(x){let y=a()?0:x;if(h=y,t.onElastic!==void 0){t.onElastic(y);return}e.style.setProperty(pn,`${y}px`)}function v(){u?.cancel(),u=null,h=0,t.onElastic?.(0),e.style.setProperty(pn,"0px")}function G(){u?.cancel(),u=null,(h!==0||e.style.getPropertyValue(pn)!=="")&&m(0)}function z(){let x=h;if(x===0||a()){m(0);return}u?.cancel();let y=Xr(r),I,k=te=>{if(u!==I)return;let se=Math.min(1,Math.max(0,(te-y)/Ba));if(se>=1){u=null,m(0);return}m(x*(1-se)**3),I=zt(r,k),u=I};I=zt(r,k),u=I}function P(){let x=t.bounds();return{min:t.valuemin??x.min,max:t.valuemax??x.max}}function w(){let x=P();e.setAttribute("aria-valuemin",String(x.min)),e.setAttribute("aria-valuemax",String(x.max)),T(void 0,x)}function N(){p||d!==null||(d=zt(r,()=>{d=null,p||w()},0))}function T(x,y=P()){let I=x===void 0?i?.previewValue??t.value():x;e.setAttribute("aria-valuenow",String(Yr(I??t.measure(),y)))}function Y(x,y){return x.base+x.direction*(y-x.startPosition)}function Q(x,y){let I=Y(x,y),k=x.session.move(I);x.previewValue=k.value,T(k.value),t.preview(k.value),m(k.elastic*x.direction)}function W(){c?.cancel(),c=null,s=null}function V(){let x=i,y=s;s=null,!(x===null||y===null)&&Q(x,y)}function fe(x){if(typeof e.releasePointerCapture=="function")try{e.releasePointerCapture(x.pointerId)}catch{}}function J(x){let y=i;if(y===null||mt(x)!==y.pointerId)return;W();let I=hn(x,y.axis);Q(y,I);let k=y.session.finish(Y(y,I));i=null,Jr(n,y.axis),fe(y),k.kind==="commit"?(t.commit(k.value),T(k.value)):(t.restore(y.rest),T()),N(),z()}function F(x){let y=i;y!==null&&(W(),i=null,y.session.cancel(),Jr(n,y.axis),fe(y),t.restore(y.rest),T(),N(),x&&z())}function l(x){if(p||x.button!==0||i!==null||t.disabled?.()===!0)return;let y=mt(x);if(y===null||(x.preventDefault(),typeof e.setPointerCapture!="function"))return;try{e.setPointerCapture(y)}catch{return}G();let I=t.measure(),k=t.value(),te=t.bounds(),se=I===0?k??te.min:I;i={pointerId:y,startPosition:hn(x,t.axis),base:se,direction:t.direction??1,axis:t.axis,previewValue:null,rest:k,session:qr({base:se,rest:k,bounds:te,limit:t.limit??Kr("pane")})},Ga(n,t.axis)}function M(x){let y=i;if(y===null||mt(x)!==y.pointerId||(s=hn(x,y.axis),c!==null))return;let I;I=zt(r,()=>{c===I&&(c=null,V())}),c=I}function D(x){J(x)}function K(x){let y=i;y===null||mt(x)!==y.pointerId||F(!0)}function ne(x){let y=i;y===null||mt(x)!==y.pointerId||F(!0)}function S(x){p||i===null||x.key!=="Escape"||(x.preventDefault(),x.stopPropagation(),F(!0))}function $(x){if(p||x.isComposing||x.keyCode===229||i!==null)return;let y=x.altKey||x.ctrlKey||x.metaKey||x.shiftKey,I=jr(x.key,y,t.axis);if(I===null)return;if(x.preventDefault(),x.stopPropagation(),I.kind==="reset"){t.onReset?.(),T(),N();return}let k=t.bounds(),te=t.direction??1,se=I.kind==="min"?te===1?k.min:k.max:I.kind==="max"?te===1?k.max:k.min:Yr(t.measure()+I.delta*te,k);t.commit(se),T(se),N()}function X(){p||(t.onReset?.(),T(),N())}return e.addEventListener("pointerenter",w),e.addEventListener("focus",w),e.addEventListener("pointerdown",l),e.addEventListener("pointermove",M),e.addEventListener("pointerup",D),e.addEventListener("pointercancel",K),e.addEventListener("lostpointercapture",ne),e.addEventListener("keydown",$),e.addEventListener("dblclick",X),r?.addEventListener("keydown",S,!0),r?.addEventListener("resize",w),()=>{p||(p=!0,e.removeEventListener("pointerenter",w),e.removeEventListener("focus",w),e.removeEventListener("pointerdown",l),e.removeEventListener("pointermove",M),e.removeEventListener("pointerup",D),e.removeEventListener("pointercancel",K),e.removeEventListener("lostpointercapture",ne),e.removeEventListener("keydown",$),e.removeEventListener("dblclick",X),r?.removeEventListener("keydown",S,!0),r?.removeEventListener("resize",w),d?.cancel(),d=null,W(),i!==null&&F(!1),G(),v(),e.removeAttribute(fn),e.removeAttribute("data-dsh-resize-axis"),o())}}var me=require("react");function Zr(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.files.filter(s=>s.path.toLowerCase().includes(n));i.length>0&&r.push({dir:o.dir,files:i})}return r}var ie=require("react/jsx-runtime");function Ze(e){return e.kind==="group"?`group:${e.dir}`:`file:${e.file.path}`}function Wa(e){let t=[];for(let n of e){t.push({kind:"group",dir:n.dir,count:n.files.length});for(let r of n.files)t.push({kind:"file",file:r})}return t}function Oa(e){if(e===null)return;let t=e.ownerDocument;if(e.contains(t.activeElement))return;let n=e.querySelector('button.gx-file[data-directory="false"]');n!==null&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function _a(e,t){if(e===null||t<0)return;let n=e.querySelectorAll(".gx-file, .gx-group-head")[t];n!==void 0&&(n.tagName==="BUTTON"?n.focus({preventScroll:!0}):e.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function $a({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,ie.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,ie.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}function Qr({groups:e,stats:t,t:n,onOpen:r,claimFocus:o,onFocusClaimed:i,memory:s,actions:c}){let u=(0,me.useRef)(null),d=(0,me.useRef)(null),[h,p]=(0,me.useState)(()=>s?.query??""),a=(0,me.useMemo)(()=>Zr(e,h),[e,h]),m=(0,me.useMemo)(()=>Wa(a),[a]),v=(0,me.useMemo)(()=>m.map(Ze),[m]),G=e.reduce((l,M)=>l+M.files.length,0),z=(0,me.useMemo)(()=>a.reduce((l,M)=>l+M.files.length,0),[a]),P=h.trim()!=="",[w,N]=(0,me.useState)(()=>s?.cursor),T=(0,me.useMemo)(()=>w===void 0?-1:v.indexOf(w),[w,v]),Y=(0,me.useCallback)(l=>{s!==void 0&&(l===void 0?delete s.cursor:s.cursor=l),N(l)},[s]),Q=(0,me.useRef)(0);(0,me.useEffect)(()=>{T>=0&&(Q.current=T)},[T]);let W=(0,me.useRef)(m);W.current=m;let V=(0,me.useRef)(!1);(0,me.useEffect)(()=>{if(!o||V.current)return;if(V.current=!0,i(),T>=0){_a(d.current,T);return}Oa(u.current);let l=W.current.find(M=>M.kind==="file");l!==void 0&&Y(Ze(l))},[o,T,i]);let fe=(0,me.useRef)(s?.scrollTop);(0,me.useEffect)(()=>{let l=d.current,M=fe.current;l===null||M===void 0||(fe.current=void 0,l.scrollTop=M)},[]),(0,me.useEffect)(()=>{if(w===void 0||T>=0||m.length===0)return;let l=m[Math.min(Q.current,m.length-1)];l!==void 0&&Y(Ze(l))},[T,w,m]);let J=(0,me.useCallback)(l=>{let M=v[l];M!==void 0&&(Y(M),d.current?.focus({preventScroll:!0}))},[v]);(0,me.useEffect)(()=>{if(T<0)return;d.current?.querySelector('[data-cursor="true"]')?.scrollIntoView?.({block:"nearest"})},[T,w]);let F=(0,me.useCallback)(l=>{let M=Pt({key:l.key,composing:l.nativeEvent.isComposing,alt:l.altKey,ctrl:l.ctrlKey,meta:l.metaKey,shift:l.shiftKey});if(M===null)return;if(l.preventDefault(),M==="activate"){let $=T<0?void 0:m[T];$?.kind==="file"&&!$.file.isDirectory&&r($.file.path,1);return}let D=d.current?.clientHeight??480,ne=d.current?.querySelector(".gx-file, .gx-group-head")?.getBoundingClientRect().height??26,S=Nt(T<0?void 0:T,M,m.length,At(D,ne));S!==void 0&&J(S)},[T,J,r,m]);return(0,ie.jsxs)("section",{ref:u,className:"gx-pane","data-testid":"git-changes",children:[(0,ie.jsxs)("header",{className:"gx-pane-head",children:[(0,ie.jsx)("span",{children:n("changes.title")}),(0,ie.jsx)("span",{className:"gx-count",children:P?`${String(z)} / ${String(G)}`:G}),(0,ie.jsx)("span",{className:"gx-spacer"}),(0,ie.jsx)("input",{className:"gx-filter",type:"search",value:h,spellCheck:!1,placeholder:n("changes.filter"),"aria-label":n("changes.filter"),"data-testid":"gx-changes-filter",onChange:l=>{let M=l.currentTarget.value;s!==void 0&&(M===""?delete s.query:s.query=M),p(M)}}),c===void 0?null:(0,ie.jsx)("span",{className:"gx-pane-actions",children:c})]}),(0,ie.jsx)("div",{className:"gx-scroll",ref:d,tabIndex:0,"data-testid":"git-changes-scroll","data-page-keys":"bare",onKeyDown:F,onScroll:l=>{s!==void 0&&(s.scrollTop=l.currentTarget.scrollTop)},children:G===0?(0,ie.jsx)("div",{className:"gx-empty gx-empty-inline",children:(0,ie.jsx)("strong",{children:n("changes.empty")})}):m.length===0?(0,ie.jsx)("div",{className:"gx-empty gx-empty-inline","data-testid":"git-changes-no-match",children:(0,ie.jsx)("strong",{children:n("changes.noMatch")})}):m.map(l=>l.kind==="group"?(0,ie.jsxs)("div",{className:"gx-group-head","data-cursor":Ze(l)===w?"true":"false",children:[(0,ie.jsx)("span",{className:"gx-group-dir",children:l.dir===""?n("changes.root"):l.dir}),(0,ie.jsx)("span",{className:"gx-count",children:l.count})]},Ze(l)):(0,ie.jsxs)("button",{type:"button",className:"gx-file","data-status":l.file.status,"data-directory":l.file.isDirectory?"true":"false","data-renamed":l.file.origPath===void 0?"false":"true","data-cursor":Ze(l)===w?"true":"false","data-testid":"git-change-file",title:l.file.isDirectory?`${n(`status.${l.file.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${l.file.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{Y(Ze(l)),d.current?.focus({preventScroll:!0}),l.file.isDirectory||r(l.file.path,1)},children:[(0,ie.jsx)("span",{className:"gx-badge","data-status":l.file.status,children:ot(l.file.status)}),(0,ie.jsxs)("span",{className:"gx-file-name",children:[_e(l.file.path),l.file.origPath===void 0?null:(0,ie.jsx)("span",{className:"gx-file-orig",children:_e(l.file.origPath)})]}),(0,ie.jsx)("span",{className:"gx-file-stats",children:(0,ie.jsx)($a,{stat:t.get(l.file.path)})})]},Ze(l)))})]})}var de=require("react"),eo=require("react-dom");var E=require("react/jsx-runtime"),Ka=200,Va=40,qa=24,ja=7;function Ua({additions:e,deletions:t}){return e===null&&t===null?(0,E.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("span",{className:"gx-add",children:`+${String(e??0)}`}),(0,E.jsx)("span",{className:"gx-del",children:`-${String(t??0)}`})]})}function Ya(e,t,n){return e==="too-large"?n("preview.tooLarge"):e==="not-found"?n("preview.notFound"):t===""?n("preview.unavailable"):t}function Ja({preview:e,t,textRef:n}){if(e.kind==="loading")return(0,E.jsx)("span",{className:"gx-preview-note",children:t("preview.loading")});if(e.kind==="unavailable")return(0,E.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,E.jsx)("strong",{children:t("preview.unavailable")}),(0,E.jsx)("span",{className:"gx-preview-note",children:e.message})]});let{page:r}=e;return r.kind==="binary"||r.kind==="submodule"?(0,E.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,E.jsx)("strong",{children:t("preview.unavailable")}),(0,E.jsx)("span",{className:"gx-preview-note",children:r.kind==="binary"?t("preview.binary"):`${t("preview.submodule")} \xB7 ${r.revision.slice(0,12)}`})]}):(0,E.jsxs)(E.Fragment,{children:[r.text===""?(0,E.jsx)("span",{className:"gx-preview-note",children:t("preview.empty")}):(0,E.jsx)("pre",{ref:n,className:"gx-preview-text",children:r.text}),r.source==="first-parent"?(0,E.jsx)("span",{className:"gx-preview-note",children:t("preview.deleted")}):null,r.eof?null:(0,E.jsx)("span",{className:"gx-preview-note",children:t("preview.truncated")})]})}function Xa({preview:e,hash:t,t:n}){let r=(0,de.useRef)(null),o=(0,de.useRef)(null),[i,s]=(0,de.useState)(null),[c,u]=(0,de.useState)(!1);return(0,de.useLayoutEffect)(()=>{let d=r.current;if(d===null)return;let h=d.getBoundingClientRect();s(Hr(e.anchor,{width:h.width,height:h.height},{width:window.innerWidth,height:window.innerHeight}));let p=o.current;u(p!==null&&p.scrollHeight>p.clientHeight+1)},[e]),typeof document>"u"?null:(0,eo.createPortal)((0,E.jsxs)("div",{ref:r,className:"gx-preview","data-testid":"gx-preview-card","data-clipped":c?"true":"false",role:"tooltip",style:{position:"fixed",pointerEvents:"none",left:i?.left??0,top:i?.top??0,visibility:i===null?"hidden":"visible"},children:[(0,E.jsxs)("div",{className:"gx-preview-head",children:[(0,E.jsx)("span",{className:"gx-badge","data-status":e.file.status,title:n(`status.${e.file.status}`),children:ot(e.file.status)}),(0,E.jsx)("span",{className:"gx-preview-name",title:e.file.path,children:_e(e.file.path)}),(0,E.jsx)("span",{className:"gx-preview-rev",children:`${t.slice(0,ja)} \xB7 ${n("preview.revision")}`})]}),(0,E.jsx)("div",{className:"gx-preview-body",children:(0,E.jsx)(Ja,{preview:e,t:n,textRef:o})})]}),document.body)}function to({sessionId:e,hash:t,remote:n,t:r,onSelect:o,onOpenFile:i,onCompareToHead:s,onReviewCommit:c,refs:u,inputActions:d,phase:h,sourceAvailable:p,onReference:a}){let[m,v]=(0,de.useState)({kind:"idle"}),[G,z]=(0,de.useState)(0),P=(0,de.useRef)(new Map),w=(0,de.useRef)(!1),[N,T]=(0,de.useState)({kind:"idle"}),Y=(0,de.useRef)(Lr(qa)),Q=(0,de.useRef)(void 0),W=(0,de.useRef)(void 0),V=(0,de.useRef)(void 0),fe=(0,de.useRef)(null),J=(0,de.useCallback)(()=>{Q.current=void 0,W.current!==void 0&&(window.clearTimeout(W.current),W.current=void 0),V.current?.abort(),V.current=void 0,T(S=>S.kind==="idle"?S:{kind:"idle"})},[]),F=(0,de.useCallback)((S,$)=>{if(J(),t===void 0)return;let X=$.getBoundingClientRect(),x={left:X.left,top:X.top,right:X.right,bottom:X.bottom},y=Nr(t,S.path);Q.current=y,W.current=window.setTimeout(()=>{if(W.current=void 0,Q.current!==y)return;let I=Y.current.get(y);if(I!==void 0){T({kind:"ready",file:S,anchor:x,page:I});return}if(e===void 0||n===void 0||typeof n.show!="function"){T({kind:"unavailable",file:S,anchor:x,message:r("preview.noService")});return}let k=new AbortController;V.current=k,T({kind:"loading",file:S,anchor:x}),Promise.resolve().then(()=>n.show({sessionId:e,hash:t,path:S.path,offset:1,limit:Va},k.signal)).then(te=>{if(k.signal.aborted||Q.current!==y)return;let se=Le(te);if(!se.ok){T({kind:"unavailable",file:S,anchor:x,message:se.message});return}let re=se.result;if(!re.ok){T({kind:"unavailable",file:S,anchor:x,message:Ya(re.error.code,re.error.message,r)});return}Y.current.set(y,re.page),T({kind:"ready",file:S,anchor:x,page:re.page})}).catch(te=>{k.signal.aborted||Q.current!==y||T({kind:"unavailable",file:S,anchor:x,message:Fe(te)})}).finally(()=>{V.current===k&&(V.current=void 0)})},Ka)},[J,t,n,e,r]);(0,de.useEffect)(()=>{if(t===void 0){v({kind:"idle"});return}let S=P.current.get(t);if(S!==void 0){v({kind:"ready",detail:S});return}if(n===void 0||e===void 0){v({kind:"failed",message:r("state.noService.description")});return}let $=!0;return v({kind:"loading"}),Promise.resolve().then(()=>n.commit({sessionId:e,hash:t})).then(X=>{if(!$)return;let x=Le(X);if(!x.ok){v({kind:"failed",message:x.message});return}let y=x.result;y.ok?(P.current.set(t,y.detail),v({kind:"ready",detail:y.detail})):v({kind:"failed",message:y.error.message===""?y.error.code:y.error.message})}).catch(X=>{$&&v({kind:"failed",message:Fe(X)})}),()=>{$=!1}},[t,n,e,G,r]),(0,de.useEffect)(()=>{if(N.kind==="idle")return;let S=$=>{$.key==="Escape"&&J()};return document.addEventListener("keydown",S),()=>document.removeEventListener("keydown",S)},[N.kind,J]),(0,de.useEffect)(()=>{let S=fe.current;if(S===null)return;let $=()=>J();return S.addEventListener("scroll",$,{passive:!0}),()=>S.removeEventListener("scroll",$)},[J]),(0,de.useEffect)(()=>{J()},[t,G,e,n,J]),(0,de.useEffect)(()=>()=>{Q.current=void 0,W.current!==void 0&&window.clearTimeout(W.current),V.current?.abort()},[]);let l=Ht(m.kind==="ready"?m.detail:{hash:t??"",parents:[],author:"",time:Math.floor(Date.now()/1e3),subject:""}),M=Wr({sessionId:e,hasComposer:d!==void 0&&typeof d.captureInsertion=="function",phase:h,sourceAvailable:p===!0}),D=M.enabled&&m.kind==="ready"&&a!==void 0,K=M.enabled?m.kind==="ready"?void 0:r("detail.empty"):r(M.reasonKey),ne=()=>{if(!(!D||w.current||m.kind!=="ready"||a===void 0)){w.current=!0;try{a(Br(m.detail,l.shortHash,u??[]))==="failed"&&window.console?.warn?.(`[dsh-git-explorer] ${r("reference.failed")}`)}finally{w.current=!1}}};return(0,E.jsxs)("section",{className:"gx-detail","data-testid":"git-detail",children:[(0,E.jsxs)("header",{className:"gx-detail-head",children:[(0,E.jsx)("span",{children:r("detail.title")}),t===void 0?null:(0,E.jsx)("span",{className:"gx-hash",children:l.shortHash}),(0,E.jsx)("span",{className:"gx-spacer",style:{flex:1}}),s===void 0||t===void 0?null:(0,E.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-compare-head",title:r("compare.hint"),onClick:()=>s(t),children:r("compare.action")}),c===void 0||t===void 0?null:(0,E.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-review-commit",title:r("review.hint"),onClick:()=>c(t),children:r("review.action")}),(0,E.jsx)("button",{type:"button",className:"gx-refbtn",disabled:!D,"aria-disabled":!D,title:K??r("reference.hint"),"data-testid":"gx-reference-commit",onClick:ne,children:r("reference.action")})]}),(0,E.jsx)("div",{className:"gx-detail-body",ref:fe,children:m.kind==="idle"?(0,E.jsx)("div",{className:"gx-skeleton",children:r("detail.empty")}):m.kind==="loading"?(0,E.jsx)("div",{className:"gx-skeleton",children:r("history.detailLoading")}):m.kind==="failed"?(0,E.jsxs)("div",{className:"gx-empty gx-empty-inline",children:[(0,E.jsx)("strong",{children:r("detail.failed")}),(0,E.jsx)("span",{children:m.message}),(0,E.jsx)("button",{type:"button",className:"gx-btn",onClick:()=>z(S=>S+1),children:r("action.retry")})]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("div",{className:"gx-detail-subject",children:m.detail.subject}),(0,E.jsxs)("div",{className:"gx-detail-meta",children:[(0,E.jsx)("span",{className:"gx-author",children:m.detail.author}),(0,E.jsx)("span",{children:l.relative}),(0,E.jsx)("span",{title:new Date(m.detail.time*1e3).toLocaleString(),children:new Date(m.detail.time*1e3).toLocaleDateString()})]}),(0,E.jsxs)("div",{className:"gx-parents",children:[(0,E.jsx)("span",{className:"gx-parents-label",children:r("detail.parents")}),m.detail.parents.length===0?(0,E.jsx)("span",{className:"gx-parents-label",children:r("detail.noParents")}):m.detail.parents.map(S=>(0,E.jsx)("button",{type:"button",className:"gx-parent",title:S,onClick:()=>o(S),children:S.slice(0,7)},S))]}),m.detail.body===""?null:(0,E.jsx)("pre",{className:"gx-body-text",children:m.detail.body}),(0,E.jsxs)("div",{className:"gx-detail-files",children:[(0,E.jsx)("div",{className:"gx-detail-files-title",children:`${r("detail.files")} \xB7 ${String(m.detail.files.length)}`}),m.detail.files.length===0?(0,E.jsx)("div",{className:"gx-skeleton",children:r("detail.noFiles")}):ln(m.detail.files).map(S=>(0,E.jsxs)("div",{className:"gx-detail-group",children:[(0,E.jsx)("div",{className:"gx-detail-dir",children:S.dir===""?r("changes.root"):S.dir}),S.files.map($=>(0,E.jsxs)("button",{type:"button",className:"gx-detail-file","data-testid":"gx-detail-file",title:$.path,onClick:()=>i?.($.path),onMouseEnter:X=>F($,X.currentTarget),onMouseLeave:J,children:[(0,E.jsx)("span",{className:"gx-badge","data-status":$.status,children:ot($.status)}),(0,E.jsxs)("span",{className:"gx-file-name",children:[_e($.path),$.origPath===void 0?null:(0,E.jsx)("span",{className:"gx-file-orig",children:_e($.origPath)})]}),(0,E.jsx)("span",{className:"gx-file-stats",children:(0,E.jsx)(Ua,{additions:$.additions,deletions:$.deletions})})]},$.path))]},S.dir===""?".":S.dir))]})]})}),N.kind==="idle"?null:(0,E.jsx)(Xa,{preview:N,hash:t??"",t:r})]})}var ue=require("react/jsx-runtime");function Za(e,t){let n=0,r=0,o=0;for(let i of e)for(let s of i.files){let c=t.get(s.path);c!==void 0&&(n+=c.additions??0,r+=c.deletions??0,o+=1)}return{additions:n,deletions:r,counted:o}}function no({groups:e,stats:t,t:n,onOpen:r}){let o=e.reduce((s,c)=>s+c.files.length,0),i=Za(e,t);return(0,ue.jsxs)("section",{className:"gx-detail","data-testid":"git-working-tree",children:[(0,ue.jsxs)("header",{className:"gx-detail-head",children:[(0,ue.jsx)("strong",{className:"gx-detail-subject",children:n("uncommitted.title")}),(0,ue.jsx)("span",{className:"gx-count",children:`${String(o)} ${n("uncommitted.files")}`}),(0,ue.jsx)("span",{className:"gx-spacer"}),i.counted===0?null:(0,ue.jsxs)("span",{className:"gx-detail-stats",children:[(0,ue.jsx)("span",{className:"gx-add",children:`+${String(i.additions)}`}),(0,ue.jsx)("span",{className:"gx-del",children:`-${String(i.deletions)}`})]})]}),(0,ue.jsx)("div",{className:"gx-detail-body","data-testid":"git-working-tree-body",children:e.map(s=>(0,ue.jsxs)("div",{className:"gx-detail-group",children:[(0,ue.jsxs)("div",{className:"gx-group-head",children:[(0,ue.jsx)("span",{className:"gx-group-dir",children:s.dir===""?n("changes.root"):s.dir}),(0,ue.jsx)("span",{className:"gx-count",children:s.files.length})]}),s.files.map(c=>(0,ue.jsxs)("button",{type:"button",className:"gx-file","data-status":c.status,"data-directory":c.isDirectory?"true":"false","data-testid":"git-change-file",title:c.isDirectory?`${n(`status.${c.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${c.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{c.isDirectory||r(c.path,1)},children:[(0,ue.jsx)("span",{className:"gx-badge","data-status":c.status,children:ot(c.status)}),(0,ue.jsxs)("span",{className:"gx-file-name",children:[_e(c.path),c.origPath===void 0?null:(0,ue.jsx)("span",{className:"gx-file-orig",children:_e(c.origPath)})]}),(0,ue.jsx)("span",{className:"gx-file-stats",children:(0,ue.jsx)(Qa,{stat:t.get(c.path)})})]},c.path))]},s.dir))})]})}function Qa({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,ue.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,ue.jsxs)(ue.Fragment,{children:[(0,ue.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,ue.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}var U=require("react");function es(e){return e==="delete-tag"||e==="rename-branch"||e==="delete-branch"}var ts=/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;function st(e){return ts.test(e)}function oo(e){let t=e.trim();return t===""?"nameRequired":t!==e||e==="HEAD"||e.startsWith("-")?"nameShape":e.startsWith("refs/")?"nameRefs":/\s/u.test(e)||e.includes("..")||e.includes("@{")?"nameShape":null}function io(e,t){return{kind:e,target:t,name:"",tagKind:"lightweight",message:"",phase:"editing",...e==="merge"?{noFastForward:!1}:{},...e==="reset"?{resetMode:"soft"}:{}}}function ao(e,t,n){return{kind:e,target:n,ref:t,name:"",tagKind:"lightweight",message:"",phase:"editing"}}function so(e,t){return{kind:"checkout",target:t,ref:e,name:"",tagKind:"lightweight",message:"",phase:"editing"}}function co(e,t){return e.phase==="submitting"?e:{...e,...t,issue:void 0,error:void 0,notice:void 0}}function ns(e,t,n,r){if(!st(e.target.hash))return{ok:!1,issue:"hashIncomplete"};if(e.kind==="checkout")return e.ref!==void 0&&e.ref.kind==="tag"?{ok:!0,request:{sessionId:t,operation:"checkout-tag",name:e.ref.name}}:{ok:!0,request:{sessionId:t,operation:"checkout",hash:e.target.hash}};if(e.kind==="merge"||e.kind==="rebase")return is(e,t,n);if(e.kind==="cherry-pick")return ro(e,"cherry-pick",t);if(e.kind==="revert")return ro(e,"revert",t);if(e.kind==="reset")return rs(e,t,n,r);if(es(e.kind))return os(e,t,n,r);let o=oo(e.name);return o!==null?{ok:!1,issue:o}:e.kind==="add-tag"?e.tagKind==="annotated"&&e.message.trim()===""?{ok:!1,issue:"messageRequired"}:{ok:!0,request:{sessionId:t,operation:"add-tag",hash:e.target.hash,name:e.name,kind:e.tagKind,...e.tagKind==="annotated"?{message:e.message}:{}}}:{ok:!0,request:{sessionId:t,operation:"create-branch",hash:e.target.hash,name:e.name,checkout:e.checkout===!0}}}function rs(e,t,n,r){let o=n!==void 0&&st(n)?{expectedHead:n}:{},i=e.resetMode??"soft",s=gn(e,r);return s!==null?{ok:!1,issue:s}:i!=="hard"?{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,...o}}:{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,expectedBranch:r??"",...o}}}function gn(e,t){return e.kind!=="reset"||(e.resetMode??"soft")!=="hard"?null:t==null||t===""||e.name===""?"branchConfirm":e.name!==t?"branchMismatch":null}function os(e,t,n,r){let o=e.ref;if(o===void 0)return{ok:!1,issue:"refMissing"};let i=bn(e,r);if(i!==null)return{ok:!1,issue:i};let s=n!==void 0&&st(n)?{expectedHead:n}:{};if(e.kind==="delete-tag")return{ok:!0,request:{sessionId:t,operation:"delete-tag",hash:e.target.hash,name:o.name,...s}};if(e.kind==="delete-branch")return{ok:!0,request:{sessionId:t,operation:"delete-branch",hash:e.target.hash,name:o.name,...s}};let c=oo(e.name);return c!==null?{ok:!1,issue:c}:{ok:!0,request:{sessionId:t,operation:"rename-branch",hash:e.target.hash,from:o.name,name:e.name,...s}}}function bn(e,t){if(e.kind!=="delete-branch")return null;let n=e.ref;return n===void 0?"refMissing":t==null||t===""?null:n.name===t?"branchCurrent":null}function is(e,t,n){let r=n!==void 0&&st(n)?{expectedHead:n}:{};return e.kind==="rebase"?{ok:!0,request:{sessionId:t,operation:"rebase",hash:e.target.hash,...r}}:{ok:!0,request:{sessionId:t,operation:"merge",hash:e.target.hash,noFastForward:e.noFastForward===!0,...r}}}function ro(e,t,n){let r=e.target.parents?.length??0;if(r<=1)return{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash}};let o=e.mainline;return o===void 0?{ok:!1,issue:"mainlineRequired"}:!Number.isInteger(o)||o<1||o>r?{ok:!1,issue:"mainlineRange"}:{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash,mainline:o}}}function lo(e,t,n,r){if(e.phase!=="editing")return{state:e};let o=ns(e,t,n,r);return o.ok?{state:{...e,phase:"submitting",issue:void 0,error:void 0},request:o.request}:{state:{...e,issue:o.issue,error:void 0}}}function Gt(e,t){return{...e,phase:"editing",issue:void 0,error:t}}function uo(e,t){return{...e,phase:"editing",issue:void 0,error:void 0,notice:t}}function mo(e){if(!e.ok)return e.error.message===""?e.error.code:e.error.message}function fo(e){if(!e.ok||e.outcome!=="partial")return;let t=e.conflictedPaths.join(", ");return t!==""?t:e.message===void 0?"":e.message}var Te="uncommitted",Wt={copyHash:"commit.copy.hash",copySubject:"commit.copy.subject"},ke={checkout:"commit.action.checkout",addTag:"commit.action.addTag",createBranch:"commit.action.createBranch",cherryPick:"commit.action.cherryPick",revert:"commit.action.revert",merge:"commit.action.merge",rebase:"commit.action.rebase",reset:"commit.action.reset"},Ce={checkoutTag:"ref.checkoutTag",deleteTag:"ref.deleteTag",copyTag:"ref.copyTag",checkoutBranch:"ref.checkoutBranch",renameBranch:"ref.renameBranch",deleteBranch:"ref.deleteBranch",copyBranch:"ref.copyBranch",copyRemote:"ref.copyRemote"};function xn(e){if(!(e===void 0||e.hash===Te))return e.parents!==void 0&&e.parents.length>1?{hash:e.hash,subject:e.subject,parents:e.parents}:{hash:e.hash,subject:e.subject}}function po(e,t,n={}){if(e===void 0)return[];let r=[{id:Wt.copyHash,label:t("commit.menu.copyHash"),group:"copy"},{id:Wt.copySubject,label:t("commit.menu.copySubject"),group:"copy"}];if(n.canRun!==!0)return r;let o=[],i=!st(e.hash),s=i?t("commit.menu.disabled.hash"):void 0,c=(u,d,h="create")=>({id:u,label:d,group:h,...i?{disabled:!0,reason:s}:{}});return o.push(c(ke.addTag,t("commit.menu.addTag"))),o.push(c(ke.createBranch,t("commit.menu.createBranch"))),n.canCheckout===!0&&o.push(c(ke.checkout,t("commit.menu.checkout"),"checkout")),n.canReplay===!0&&(o.push(c(ke.cherryPick,t("commit.menu.cherryPick"),"replay")),o.push(c(ke.revert,t("commit.menu.revert"),"replay"))),n.canIntegrate===!0&&(o.push(c(ke.merge,t("commit.menu.merge"),"integrate")),o.push(c(ke.rebase,t("commit.menu.rebase"),"integrate"))),n.canReset===!0&&o.push(c(ke.reset,t("commit.menu.reset"),"reset")),o.push(...r),o}function ho(e){if(e===ke.checkout)return"checkout";if(e===ke.addTag)return"add-tag";if(e===ke.createBranch)return"create-branch";if(e===ke.cherryPick)return"cherry-pick";if(e===ke.revert)return"revert";if(e===ke.merge)return"merge";if(e===ke.rebase)return"rebase";if(e===ke.reset)return"reset"}function go(e,t){if(t===Wt.copyHash)return e.hash;if(t===Wt.copySubject)return e.subject}function bo(e){if(!(e===void 0||e.name===""))return{kind:e.kind,name:e.name,current:e.kind==="branch"&&e.head}}function xo(e,t,n={}){if(e===void 0)return[];let r=()=>n.canRun===!0?{}:{disabled:!0,reason:n.canRun===!1?t("ref.menu.disabled.noHost"):t("ref.menu.disabled.nextSlice")};switch(e.kind){case"tag":return[{id:Ce.checkoutTag,label:t("ref.menu.checkoutTag"),group:"ref",...r()},{id:Ce.deleteTag,label:t("ref.menu.deleteTag"),group:"ref",...r()},{id:Ce.copyTag,label:t("ref.menu.copyTag"),group:"copy"}];case"branch":return[{id:Ce.checkoutBranch,label:t("ref.menu.checkoutBranch"),group:"ref",...e.current===!0?{disabled:!0,reason:t("ref.menu.disabled.currentBranch")}:r()},{id:Ce.renameBranch,label:t("ref.menu.renameBranch"),group:"ref",...r()},{id:Ce.deleteBranch,label:t("ref.menu.deleteBranch"),group:"ref",...e.current===!0?{disabled:!0,reason:t("ref.menu.disabled.deleteCurrent")}:r()},{id:Ce.copyBranch,label:t("ref.menu.copyBranch"),group:"copy"}];case"remote":return[{id:Ce.copyRemote,label:t("ref.menu.copyRemote"),group:"copy"}]}}function as(e){if(e===Ce.deleteTag)return"delete-tag";if(e===Ce.renameBranch)return"rename-branch";if(e===Ce.deleteBranch)return"delete-branch"}function ss(e,t){let n=as(e);if(n!==void 0&&t.kind!=="remote"&&n==="delete-tag"==(t.kind==="tag"))return{kind:n,ref:{kind:t.kind,name:t.name}}}function yo(e,t){return e===Ce.checkoutTag?t.kind==="tag"?{kind:"checkout-tag",ref:{kind:"tag",name:t.name}}:void 0:e===Ce.checkoutBranch?t.kind==="branch"&&t.current!==!0?{kind:"checkout-branch",ref:{kind:"branch",name:t.name}}:void 0:ss(e,t)}function vo(e,t){switch(e.kind){case"tag":return t===Ce.copyTag?e.name:void 0;case"branch":return t===Ce.copyBranch?e.name:void 0;case"remote":return t===Ce.copyRemote?e.name:void 0}}function Ot(e,t=40){if(e.length<=t)return e;let n=t-3,r=Math.ceil(n*.6),o=n-r;return`${e.slice(0,r)}...${e.slice(e.length-o)}`}var cs={main:"trunk",master:"trunk",trunk:"trunk",prod:"trunk",production:"trunk",stable:"trunk",develop:"develop",development:"develop",dev:"develop",devel:"develop",next:"develop",staging:"develop",stage:"develop",preview:"develop",integration:"develop",nightly:"develop",feat:"feature",feature:"feature",features:"feature",fix:"fix",fixes:"fix",bugfix:"fix",bugfixes:"fix",hotfix:"fix",hotfixes:"fix",bug:"fix",bugs:"fix",release:"release",releases:"release",rel:"release",rc:"release",publish:"release",dist:"release",deploy:"release",docs:"docs",doc:"docs",documentation:"docs",readme:"docs",notes:"docs",chore:"chore",chores:"chore",build:"chore",ci:"chore",test:"chore",tests:"chore",testing:"chore",refactor:"chore",perf:"chore",style:"chore",lint:"chore",deps:"chore",dependabot:"chore",renovate:"chore"},wo=String.raw`(?:@[^/@\s]+/)?[^/@\s]+@`,ko=String.raw`(?:\+[0-9A-Za-z][0-9A-Za-z.-]*)?`,ls=new RegExp(String.raw`^(?:${wo})?v?\d+\.\d+\.\d+-[0-9A-Za-z][0-9A-Za-z.-]*${ko}$`,"u"),ds=new RegExp(String.raw`^v?\d+\.\d+(?:\.\d+)?${ko}$`,"u"),us=new RegExp(String.raw`^${wo}\d+\.\d+(?:\.\d+)?$`,"u");function ms(e){let t=e.indexOf("/");return t===-1?e:e.slice(t+1)}function fs(e){let t=e.indexOf("/"),n=(t===-1?e:e.slice(0,t)).toLowerCase();return cs[n]??"other"}function ps(e){return ls.test(e)?"tag-prerelease":ds.test(e)?"tag-release":us.test(e)?"tag-package":"tag-other"}function Co(e,t){return e==="tag"?ps(t):fs(e==="remote"?ms(t):t)}var ce=require("react"),So=require("react-dom");var ae=require("react/jsx-runtime"),hs=320;var _t=5,pt=8,Ro=200,gs=26;function yn(e,t){return e.name.localeCompare(t.name)}function bs(e,t){let n=e.map(s=>({ref:s.name,kind:s.kind,name:s.name,head:s.head})),r=n.filter(s=>s.kind==="branch").sort(yn),o=n.filter(s=>s.kind==="remote").sort(yn),i=n.filter(s=>s.kind==="tag").sort(yn);return[{label:"",rows:[{ref:void 0,kind:"all",name:t("history.scope.all"),head:!1}]},...r.length===0?[]:[{label:t("history.scope.local"),rows:r}],...o.length===0?[]:[{label:t("history.scope.remote"),rows:o}],...i.length===0?[]:[{label:t("history.scope.tags"),rows:i}]]}function xs(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.rows.filter(s=>s.ref===void 0||s.name.toLowerCase().includes(n));i.length>0&&r.push({label:o.label,rows:i})}return r}function ys(e){return e.flatMap(t=>[...t.rows])}function vs(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[s,c]=o;s>r&&n.push((0,ae.jsx)("span",{children:e.slice(r,s)},`plain-${String(i)}`)),n.push((0,ae.jsx)("span",{className:"gx-branch-match",children:e.slice(s,c)},`hit-${String(i)}`)),r=c}),r<e.length&&n.push((0,ae.jsx)("span",{children:e.slice(r)},"tail")),n}function ws(e,t){if(t==="")return[];let n=e.toLowerCase(),r=[],o=0;for(;;){let i=n.indexOf(t,o);if(i<0)break;r.push([i,i+t.length]),o=i+t.length}return r}function ks(){return(0,ae.jsxs)("svg",{className:"gx-scope-glyph",width:"11",height:"11",viewBox:"0 0 12 12","aria-hidden":"true",focusable:"false",children:[(0,ae.jsx)("circle",{cx:"3",cy:"2.5",r:"1.6",fill:"none",stroke:"currentColor",strokeWidth:"1.1"}),(0,ae.jsx)("circle",{cx:"3",cy:"9.5",r:"1.6",fill:"none",stroke:"currentColor",strokeWidth:"1.1"}),(0,ae.jsx)("circle",{cx:"9",cy:"4.5",r:"1.6",fill:"none",stroke:"currentColor",strokeWidth:"1.1"}),(0,ae.jsx)("path",{d:"M3 4.1v3.8",stroke:"currentColor",strokeWidth:"1.1",fill:"none"}),(0,ae.jsx)("path",{d:"M9 6.1c0 2-2.2 1.6-4.6 2.4",stroke:"currentColor",strokeWidth:"1.1",fill:"none"})]})}function Cs(){return(0,ae.jsx)("svg",{className:"gx-scope-chevron",width:"8",height:"8",viewBox:"0 0 8 8","aria-hidden":"true",focusable:"false",children:(0,ae.jsx)("path",{d:"M1.5 3l2.5 2.5L6.5 3",fill:"none",stroke:"currentColor",strokeWidth:"1.2"})})}function Rs(e,t){let[n,r]=(0,ce.useState)(void 0);return(0,ce.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let s=i.getBoundingClientRect(),c=Math.min(hs,Math.max(160,window.innerWidth-pt*2)),u=Math.min(Math.max(s.left,pt),window.innerWidth-c-pt),d=window.innerHeight-s.bottom-pt-_t,h=s.top-pt-_t;if(d<Ro&&h>d){r({left:u,bottom:window.innerHeight-s.top+_t,width:c,maxHeight:h});return}r({left:u,top:s.bottom+_t,width:c,maxHeight:Math.max(Ro,d)})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function To({current:e,refs:t,t:n,onPick:r}){let[o,i]=(0,ce.useState)(!1),[s,c]=(0,ce.useState)(""),[u,d]=(0,ce.useState)(0),h=(0,ce.useRef)(null),p=(0,ce.useRef)(null),a=(0,ce.useRef)(null),m=(0,ce.useRef)(null),v=(0,ce.useRef)(null),G=(0,ce.useId)(),z=(0,ce.useId)(),P=(0,ce.useMemo)(()=>xs(bs(t,n),s),[t,s,n]),w=(0,ce.useMemo)(()=>ys(P),[P]),N=Rs(o,p),T=(0,ce.useCallback)(()=>{i(!1),c("")},[]),Y=(0,ce.useCallback)(F=>{T(),r(F.ref),p.current?.focus({preventScroll:!0})},[T,r]);(0,ce.useEffect)(()=>{d(0)},[w]),(0,ce.useEffect)(()=>{o||c("")},[o]),(0,ce.useLayoutEffect)(()=>{o&&m.current?.focus({preventScroll:!0})},[o]),(0,ce.useEffect)(()=>{v.current?.scrollIntoView?.({block:"nearest"})},[u,w]),(0,ce.useEffect)(()=>{if(!o)return;let F=M=>{let D=M.target;D instanceof Node&&h.current?.contains(D)!==!0&&a.current?.contains(D)!==!0&&i(!1)},l=M=>{M.key!=="Escape"||M.isComposing||(M.preventDefault(),i(!1),p.current?.focus({preventScroll:!0}))};return document.addEventListener("pointerdown",F,!0),document.addEventListener("keydown",l),()=>{document.removeEventListener("pointerdown",F,!0),document.removeEventListener("keydown",l)}},[o]);let Q=F=>{if(!(F.metaKey||F.ctrlKey||F.altKey)&&!F.nativeEvent.isComposing){if(F.key==="ArrowDown"||F.key==="ArrowUp"){if(F.preventDefault(),w.length===0)return;let l=F.key==="ArrowDown"?1:-1;d(M=>(M+l+w.length)%w.length);return}if(F.key==="Enter"){let l=w[u];if(l===void 0)return;F.preventDefault(),Y(l)}}},W=e===void 0?n("history.scope.all"):Ot(e,gs),V=e===void 0?n("history.scope.triggerAll"):`${n("history.scope.title")}: ${e}`,fe=s.trim().toLowerCase(),J=(0,ae.jsxs)("div",{ref:a,id:z,className:"gx-scope-panel","data-testid":"gx-scope-panel",role:"dialog","aria-label":n("history.scope.title"),style:N,children:[(0,ae.jsx)("input",{ref:m,type:"text",className:"gx-scope-search","data-testid":"gx-scope-search",value:s,placeholder:n("history.scope.search"),"aria-label":n("history.scope.search"),autoComplete:"off",spellCheck:!1,onChange:F=>c(F.currentTarget.value),onKeyDown:Q}),(0,ae.jsxs)("div",{className:"gx-scope-list",id:G,role:"listbox","aria-label":n("history.scope.title"),children:[t.length===0?(0,ae.jsx)("div",{className:"gx-scope-hint",children:n("history.scope.empty")}):null,w.length===0?(0,ae.jsx)("div",{className:"gx-scope-nomatch","data-testid":"gx-scope-no-match",children:n("history.scope.noMatch")}):null,P.map(F=>(0,ae.jsxs)("div",{className:"gx-scope-band",role:"group","aria-label":F.label===""?void 0:F.label,children:[F.label===""?null:(0,ae.jsx)("div",{className:"gx-scope-band-label",children:F.label}),F.rows.map(l=>{let M=w.indexOf(l),D=M===u,K=l.ref===e;return(0,ae.jsxs)("button",{ref:D?v:void 0,type:"button",role:"option","aria-selected":K,"data-active":D?"true":void 0,"data-selected":K?"true":void 0,className:"gx-scope-row","data-testid":`gx-scope-row-${l.ref??"all"}`,title:l.ref??n("history.scope.hint"),onMouseEnter:()=>d(M),onClick:()=>Y(l),children:[(0,ae.jsx)("span",{className:"gx-scope-row-name",children:vs(l.name,l.ref===void 0?[]:ws(l.name,fe))}),l.head?(0,ae.jsx)("span",{className:"gx-scope-tag",children:n("history.scope.current")}):null,K?(0,ae.jsx)("span",{className:"gx-scope-check","aria-hidden":"true",children:"\u2713"}):null]},l.ref??"all")})]},F.label===""?"all":F.label))]})]});return(0,ae.jsxs)("div",{className:"gx-scope",ref:h,"data-testid":"gx-scope",children:[(0,ae.jsxs)("button",{ref:p,type:"button",className:"gx-scope-trigger","data-testid":"gx-scope-trigger","data-scoped":e===void 0?"false":"true","aria-haspopup":"dialog","aria-expanded":o,"aria-controls":o?z:void 0,"aria-label":V,title:V,onClick:()=>{o?T():i(!0)},children:[(0,ae.jsx)(ks,{}),(0,ae.jsx)("span",{className:"gx-scope-name","data-testid":"gx-scope-name",children:W}),(0,ae.jsx)(Cs,{})]}),o?Ss(J):null]})}function Ss(e){return typeof document>"u"?e:(0,So.createPortal)(e,document.body)}var ht=require("react/jsx-runtime");function Mo(e){return`var(--gx-lane-${String(Math.abs(e)%8)})`}function Eo({row:e,laneCount:t,height:n}){let r=Math.min(116,Math.max(36,t*12)),o=r/Math.max(1,t),i=u=>u*o+o/2,s=n/2,c=e.segments.map((u,d)=>{let h=i(u.from),p=i(u.to),a=u.kind==="pass"?`M ${String(h)} 0 L ${String(p)} ${String(n)}`:u.kind==="into"?`M ${String(h)} 0 C ${String(h)} ${String(n*.55)}, ${String(p)} ${String(n*.45)}, ${String(p)} ${String(s)}`:`M ${String(h)} ${String(s)} C ${String(h)} ${String(n*.55)}, ${String(p)} ${String(n*.45)}, ${String(p)} ${String(n)}`;return(0,ht.jsx)("path",{d:a,fill:"none",stroke:Mo(u.color),strokeWidth:1.4,strokeLinecap:"round"},`${u.kind}-${String(u.from)}-${String(u.to)}-${String(d)}`)});return(0,ht.jsxs)("svg",{className:"gx-graph",width:r,height:n,viewBox:`0 0 ${String(r)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:[c,(0,ht.jsx)("circle",{cx:i(e.lane),cy:s,r:e.merge?4:3.2,fill:Mo(e.color),stroke:"var(--gx-panel)",strokeWidth:1})]})}var vn="git-explorer.leftColumnWidth";function Ts(e){return Math.min(560,Math.max(240,e))}function Ao(e){if(e==null)return null;let t;try{t=e.getItem(vn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<240||n>560?null:n}function Po(e,t){let n=Math.round(Ts(t));if(e!=null)try{e.setItem(vn,String(n))}catch{}return n}function No(e){if(e!=null)try{e.removeItem(vn)}catch{}}var $t=[{id:"time",min:56,max:160,fallback:84},{id:"author",min:56,max:200,fallback:96},{id:"hash",min:48,max:120,fallback:68}],kn="git-explorer.historyColumns";var $e={time:84,author:96,hash:68};function Lo(e){return $t.find(n=>n.id===e)??{id:e,min:48,max:400,fallback:96}}function Ms(e,t){let n=Lo(e);return Math.min(n.max,Math.max(n.min,t))}function wn(e,t){let n=e[t];if(typeof n!="number"||!Number.isFinite(n))return null;let r=Lo(t);return n<r.min||n>r.max?null:n}function Es(e){let t;try{t=JSON.parse(e)}catch{return null}return typeof t!="object"||t===null||Array.isArray(t)?null:t}function Cn(e){if(e==null)return $e;let t;try{t=e.getItem(kn)}catch{return $e}if(t===null)return $e;let n=Es(t);return n===null?$e:{time:wn(n,"time")??$e.time,author:wn(n,"author")??$e.author,hash:wn(n,"hash")??$e.hash}}function As(e,t){if(e==null)return;let n={};for(let r of $t){let o=t[r.id];o!==$e[r.id]&&(n[r.id]=o)}try{Object.keys(n).length===0?e.removeItem(kn):e.setItem(kn,JSON.stringify(n))}catch{}}function Rn(e,t,n){let r=Math.round(Ms(t,n)),o={...Cn(e),[t]:r};return As(e,o),o}var L=require("react/jsx-runtime");var Ps=12;function Ns(e,t,n,r){if(e===void 0)return;if(e===Te)return n?0:void 0;let o=t.findIndex(i=>i.hash===e);return o<0?void 0:o+r}function Sn(e){return Math.min(116,Math.max(36,e*12))}function Ls(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function Ho(e){return e.nativeEvent.isComposing?!1:e.key==="ContextMenu"?!e.altKey&&!e.ctrlKey&&!e.metaKey:e.key==="F10"&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey}function Hs(e,t){if(!(e.target instanceof Element))return;let n=e.target.closest("[data-ref-kind]");if(n===null)return;let r=n.dataset.refKind,o=n.dataset.refName;return t.find(i=>i.kind===r&&i.name===o)}function Is({commit:e,rowIndex:t,row:n,laneCount:r,rowHeight:o,top:i,selected:s,head:c,cursor:u,onSelect:d,onOpenMenu:h,onOpenRefMenu:p}){return(0,L.jsxs)("button",{type:"button",className:"gx-row",style:{top:i},"data-selected":s?"true":"false","data-head":c?"true":"false","data-cursor":u?"true":"false","data-row-index":String(t),"data-testid":"git-history-row",title:`${e.hash.slice(0,7)} ${e.subject}`,onClick:()=>d(e.hash),onContextMenu:a=>{let m=Hs(a,e.refs),v=m===void 0?void 0:bo(m);if(v!==void 0&&p!==void 0){a.preventDefault(),a.stopPropagation(),p(v,a.clientX,a.clientY,a.currentTarget);return}h!==void 0&&(a.preventDefault(),a.stopPropagation(),h(a.clientX,a.clientY,a.currentTarget))},onKeyDown:a=>{if(h===void 0||!Ho(a))return;a.preventDefault(),a.stopPropagation();let m=a.currentTarget.getBoundingClientRect();h(m.left,m.bottom,a.currentTarget)},children:[n===void 0?(0,L.jsx)("span",{className:"gx-graph",style:{width:Sn(r)}}):(0,L.jsx)(Eo,{row:n,laneCount:r,height:o}),(0,L.jsxs)("span",{className:"gx-subject",children:[(0,L.jsx)("span",{className:"gx-refs","data-testid":"git-history-refs",children:e.refs.map(a=>(0,L.jsxs)("span",{className:"gx-ref","data-kind":a.kind,"data-ref-kind":a.kind,"data-ref-name":a.name,"data-tone":Co(a.kind,a.name),children:[(0,L.jsx)("span",{className:"gx-ref-name",children:Ot(a.name)}),(0,L.jsx)("span",{className:"gx-ref-tip",role:"tooltip",children:a.name})]},`${a.kind}:${a.name}`))}),(0,L.jsx)("span",{className:"gx-subject-text",children:e.subject})]}),(0,L.jsx)("span",{className:"gx-time",title:new Date(e.time*1e3).toLocaleString(),children:dn(e.time)}),(0,L.jsx)("span",{className:"gx-author",children:e.author}),(0,L.jsx)("span",{className:"gx-hash",children:e.hash.slice(0,7)})]})}function Fs({summary:e,laneCount:t,rowHeight:n,top:r,selected:o,cursor:i,t:s,onSelect:c}){let u=Sn(t),h=u/Math.max(1,t)/2,p=0,a=0,m=0;for(let v of e.groups)for(let G of v.files){let z=e.stats.get(G.path);z!==void 0&&(p+=z.additions??0,a+=z.deletions??0,m+=1)}return(0,L.jsxs)("button",{type:"button",className:"gx-row gx-uncommitted",style:{top:r},"data-selected":o?"true":"false","data-cursor":i?"true":"false","data-testid":"git-uncommitted-row",title:s("uncommitted.hint"),onClick:c,children:[(0,L.jsx)("svg",{className:"gx-graph",width:u,height:n,viewBox:`0 0 ${String(u)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:(0,L.jsx)("circle",{"data-testid":"git-uncommitted-node",cx:h,cy:n/2,r:3.6,fill:"none",stroke:"var(--gx-accent)",strokeWidth:1.6,"aria-hidden":"true"})}),(0,L.jsx)("span",{className:"gx-subject gx-uncommitted-label",children:(0,L.jsx)("span",{className:"gx-subject-text",children:`${s("uncommitted.label")} (${String(e.fileCount)})`})}),(0,L.jsx)("span",{className:"gx-time",children:m===0?null:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("span",{className:"gx-add",children:`+${String(p)}`})," ",(0,L.jsx)("span",{className:"gx-del",children:`-${String(a)}`})]})}),(0,L.jsx)("span",{className:"gx-author"}),(0,L.jsx)("span",{className:"gx-hash"})]})}var Ds=[{id:"graph",key:"history.col.graph"},{id:"subject",key:"history.col.subject"},{id:"time",key:"history.col.time"},{id:"author",key:"history.col.author"},{id:"hash",key:"history.col.hash"}];function zs({spec:e,width:t,label:n,hint:r,onPreview:o,onCommit:i,onReset:s}){let c=(0,U.useRef)(null),u=(0,U.useRef)({spec:e,width:t,label:n,hint:r,onPreview:o,onCommit:i,onReset:s});u.current={spec:e,width:t,label:n,hint:r,onPreview:o,onCommit:i,onReset:s};let d=(0,U.useRef)(void 0),h=(0,U.useRef)(null);if(h.current===null){let p=()=>u.current;h.current={axis:"x",direction:1,bounds:()=>({min:p().spec.min,max:p().spec.max}),measure:()=>(d.current=p().width,p().width),value:()=>p().width,preview:a=>{let m=p();m.onPreview(m.spec.id,a)},commit:a=>{let m=p();m.onCommit(m.spec.id,a),d.current=void 0},restore:a=>{let m=p();m.onPreview(m.spec.id,a??m.width),d.current=void 0},onReset:()=>{let a=p();a.onReset(a.spec.id),d.current=void 0},limit:8,get label(){return p().label},get valuemin(){return p().spec.min},get valuemax(){return p().spec.max}}}return(0,U.useEffect)(()=>{let p=c.current,a=h.current;if(!(p===null||a===null))return ft(p,a)},[]),(0,L.jsx)("span",{ref:c,className:"gx-col-handle",title:r,tabIndex:0,"data-testid":`gx-col-handle-${e.id}`})}function Bs({widths:e,gutter:t,t:n,onPreview:r,onCommit:o,onReset:i}){let s=c=>$t.find(u=>u.id===c);return(0,L.jsx)("div",{className:"gx-colhead","data-testid":"git-history-colhead",style:{paddingRight:t===0?void 0:t},children:Ds.map(c=>{let u=c.id==="graph"||c.id==="subject"?void 0:s(c.id);return(0,L.jsxs)("span",{className:`gx-colhead-cell gx-colhead-${c.id}`,children:[(0,L.jsx)("span",{className:"gx-colhead-label",children:n(c.key)}),u===void 0?null:(0,L.jsx)(zs,{spec:u,width:e[u.id],label:`${n("history.col.resize")}: ${n(c.key)}`,hint:n("history.col.resizeHint"),onPreview:r,onCommit:o,onReset:i})]},c.id)})})}function Io(e){let{commits:t,graph:n,selectedHash:r,headHash:o,total:i,hasMore:s,loadingMore:c,loadError:u,searching:d,search:h,scope:p,t:a,onSelect:m,onLoadMore:v,onSearch:G,onCommitScope:z,onSelectUncommitted:P,onCommitMenu:w,onRefMenu:N,memory:T}=e,Y=(0,U.useRef)(null),[Q,W]=(0,U.useState)(0),[V,fe]=(0,U.useState)(0),J=(0,U.useRef)(!1),[F]=(0,U.useState)(()=>e.columnStorage===void 0?Ls():e.columnStorage),[l,M]=(0,U.useState)(()=>Cn(F)),[D,K]=(0,U.useState)(0),ne=er(Mr),[S,$]=(0,U.useState)(void 0),X=e.workingTree,x=X!==void 0&&X.fileCount>0,y=x?1:0,I=t.length+y,k=r===void 0?-1:r===Te?x?0:-1:t.findIndex(f=>f.hash===r)+(x?1:0),te=S===void 0?void 0:S<y?Te:t[S-y]?.hash,se=(0,U.useRef)(void 0),re=(0,U.useCallback)(f=>{if(T!==void 0){let A=f===void 0?void 0:f<y?Te:t[f-y]?.hash;A===void 0?delete T.cursor:T.cursor=A}$(f)},[T,t,y]),Re=(0,U.useRef)(T?.cursor),xe=(0,U.useRef)(T?.scrollTop);(0,U.useEffect)(()=>{if(Re.current===void 0)return;if(S!==void 0){Re.current=void 0;return}let f=Ns(Re.current,t,x,y);f!==void 0&&(Re.current=void 0,re(f))},[t,S,x,y]),(0,U.useEffect)(()=>{let f=Y.current,A=xe.current;f===null||A===void 0||(xe.current=void 0,f.scrollTop=A,W(f.scrollTop))},[]),(0,U.useEffect)(()=>{let f=Y.current;if(f===null)return;let A=()=>{fe(f.clientHeight),K(Math.max(0,f.offsetWidth-f.clientWidth))};if(A(),typeof ResizeObserver>"u")return;let Z=new ResizeObserver(A);return Z.observe(f),()=>Z.disconnect()},[t.length]),(0,U.useEffect)(()=>{c||(J.current=!1)},[c]);let ge=(0,U.useCallback)(()=>{!s||c||J.current||(J.current=!0,v())},[s,c,v]),le=f=>{let A=f.currentTarget;W(A.scrollTop),T!==void 0&&(T.scrollTop=A.scrollTop),A.scrollTop+A.clientHeight>=A.scrollHeight-160&&ge()};(0,U.useEffect)(()=>{let f=te;if(f===void 0)return;let A=f===Te?x?0:-1:t.findIndex(Z=>Z.hash===f)+y;A!==S&&A>=0?re(A):A<0&&re(void 0)},[t,S,te,x,y]),(0,U.useEffect)(()=>{let f=se.current!==r;se.current=r,!(!f||S===void 0||r===void 0)&&k>=0&&k!==S&&re(k)},[r,t,S,k]),(0,U.useEffect)(()=>{if(S===void 0)return;let f=Y.current;if(f===null)return;let A=Er({scrollTop:f.scrollTop,viewport:f.clientHeight===0?480:f.clientHeight,rowHeight:ne,index:S,rowCount:I});A!==f.scrollTop&&(f.scrollTop=A,W(A),T!==void 0&&(T.scrollTop=A))},[S,I,ne,T]),(0,U.useEffect)(()=>{if(S===void 0)return;let f=S-y;f<0||!vr(f,t.length,Ps)||ge()},[S,t.length,ge,y]);let De=(0,U.useCallback)(f=>{if(w!==void 0&&Ho(f)){let Ne=S??(k>=0?k:void 0);if(Ne===void 0||Ne<y)return;let qe=t[Ne-y];if(qe===void 0)return;let Be=xn(qe);if(Be===void 0)return;f.preventDefault(),re(Ne);let at=Y.current?.querySelector(`[data-testid="git-history-row"][data-row-index="${String(Ne)}"]`),vt=at?.getBoundingClientRect();w(Be,{x:vt?.left??0,y:vt?.bottom??0},at??f.currentTarget);return}let A=Pt({key:f.key,composing:f.nativeEvent.isComposing,alt:f.altKey,ctrl:f.ctrlKey,meta:f.metaKey,shift:f.shiftKey});if(A===null)return;f.preventDefault();let Z=S??(k>=0?k:void 0),ve=Nt(Z,A,I,At(V===0?480:V,ne));if(ve===void 0)return;if(re(ve),ve===0&&x){P?.();return}let Se=t[ve-y];Se!==void 0&&m(Se.hash)},[t,S,x,V,w,m,P,I,ne,y,k]),ct=Ft(Array.from({length:I},(f,A)=>A),{scrollTop:Q,height:V===0?480:V,rowHeight:ne}),ze=Math.max(1,Pr(n)),Xe=(0,U.useCallback)((f,A)=>{M(Z=>({...Z,[f]:A}))},[]),Ee=(0,U.useCallback)((f,A)=>{M(Rn(F,f,A))},[F]),Qe=(0,U.useCallback)(f=>{M(Rn(F,f,$e[f]))},[F]),et=(0,U.useMemo)(()=>({"--gx-col-graph":`${String(Sn(ze))}px`,"--gx-col-time":`${String(l.time)}px`,"--gx-col-author":`${String(l.author)}px`,"--gx-col-hash":`${String(l.hash)}px`,"--gx-row-h":`${String(ne)}px`}),[ze,ne,l]),Ve=h.trim()!==""||p?.ref!==void 0,tt=Ve?a("history.noMatch"):e.emptyTitle??a("history.empty"),nt=Ve?void 0:e.emptyDescription;return(0,L.jsxs)("section",{className:"gx-pane","data-testid":"git-history",style:et,children:[(0,L.jsxs)("header",{className:"gx-pane-head",children:[(0,L.jsx)("span",{children:a("history.title")}),(0,L.jsx)("span",{className:"gx-count",children:`${String(t.length)} / ${String(i)}`}),(0,L.jsx)("span",{className:"gx-spacer"}),(0,L.jsxs)("div",{className:"gx-filterbar",children:[p===void 0?null:(0,L.jsx)(To,{current:p.ref,refs:p.refs,t:a,onPick:p.onPick}),(0,L.jsx)("input",{className:"gx-filter",type:"search",value:h,spellCheck:!1,placeholder:a("history.search"),"aria-label":a("history.search"),title:a("history.searchHint"),"data-testid":"gx-history-search",onChange:f=>G(f.currentTarget.value),onKeyDown:f=>{f.key!=="Enter"||f.nativeEvent.isComposing||z!==void 0&&(f.preventDefault(),z())}})]})]}),t.length===0&&!(x&&!Ve)?(0,L.jsxs)("div",{className:"gx-empty",children:[(0,L.jsx)("strong",{children:tt}),nt===void 0?null:(0,L.jsx)("span",{children:nt}),e.onRetry===void 0?null:(0,L.jsx)("button",{type:"button",className:"gx-btn",onClick:e.onRetry,children:e.retryLabel??a("action.retry")})]}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Bs,{widths:l,gutter:D,t:a,onPreview:Xe,onCommit:Ee,onReset:Qe}),(0,L.jsx)("div",{className:"gx-scroll",ref:Y,tabIndex:0,"data-testid":"git-history-scroll","data-page-keys":"bare",onScroll:le,onKeyDown:De,children:(0,L.jsx)("div",{className:"gx-vlist",style:{height:I*ne},children:ct.rows.map(f=>{let A=f*ne;if(f===0&&x&&X!==void 0)return(0,L.jsx)(Fs,{summary:X,laneCount:ze,rowHeight:ne,top:A,selected:r===Te,cursor:S===0,t:a,onSelect:()=>{re(0),P?.()}},"uncommitted");let Z=f-y,ve=t[Z];return ve===void 0?null:(0,L.jsx)(Is,{commit:ve,rowIndex:f,row:n[Z],laneCount:ze,rowHeight:ne,top:A,selected:ve.hash===r,head:ve.hash===o,cursor:f===S,onSelect:Se=>{re(f),m(Se)},onOpenMenu:w===void 0?void 0:(Se,Ne,qe)=>{let Be=xn(ve);Be!==void 0&&(re(f),w(Be,{x:Se,y:Ne},qe))},onOpenRefMenu:N===void 0?void 0:(Se,Ne,qe,Be)=>N(Se,{x:Ne,y:qe},Be)},ve.hash)})})})]}),(0,L.jsxs)("footer",{className:"gx-loadbar",children:[(0,L.jsx)("span",{children:`${a("history.loaded")} ${String(t.length)}`}),u===void 0?null:(0,L.jsx)("span",{className:"gx-del",children:u}),d?(0,L.jsx)("span",{className:"gx-search-status",children:a("history.searching")}):null,(0,L.jsx)("span",{className:"gx-spacer"}),s?(0,L.jsx)("button",{type:"button",className:"gx-linkbtn",disabled:c,onClick:ge,children:a(c?"history.loading":"history.loadMore")}):(0,L.jsx)("span",{children:t.length===0?"":a("history.noMore")})]})]})}var Ke=require("react");var R=require("react/jsx-runtime"),Gs={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},Ws={position:"fixed",zIndex:61,width:"min(320px, calc(100vw - 16px))",padding:12,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 12px 32px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},Je={display:"flex",flexDirection:"column",gap:4,marginTop:10},gt={width:"100%",boxSizing:"border-box",padding:"5px 8px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit"},bt="var(--dsw-alias-label-error, crimson)",Os={display:"flex",gap:8,marginTop:12,justifyContent:"flex-end"},Tn={padding:"4px 12px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit",cursor:"pointer"};function Fo(e){return e.slice(0,7)}function Kt(e,t){return t(`commit.action.error.${e}`)}function _s(e,t){return t(e==="add-tag"?"commit.action.addTag.title":e==="create-branch"?"commit.action.createBranch.title":e==="cherry-pick"?"commit.action.cherryPick.title":e==="revert"?"commit.action.revert.title":e==="merge"?"commit.action.merge.title":e==="rebase"?"commit.action.rebase.title":e==="reset"?"commit.action.reset.title":e==="delete-tag"?"ref.action.deleteTag.title":e==="rename-branch"?"ref.action.renameBranch.title":e==="delete-branch"?"ref.action.deleteBranch.title":"commit.action.checkout.title")}function $s(e,t,n){return e.kind==="checkout"?n(t?"commit.action.checkout.submitting":"commit.action.checkout.submit"):e.kind==="cherry-pick"?n(t?"commit.action.cherryPick.submitting":"commit.action.cherryPick.submit"):e.kind==="revert"?n(t?"commit.action.revert.submitting":"commit.action.revert.submit"):e.kind==="merge"?n(t?"commit.action.merge.submitting":"commit.action.merge.submit"):e.kind==="rebase"?n(t?"commit.action.rebase.submitting":"commit.action.rebase.submit"):e.kind==="reset"?n(t?"commit.action.reset.submitting":"commit.action.reset.submit"):e.kind==="delete-tag"?n(t?"ref.action.deleteTag.submitting":"ref.action.deleteTag.submit"):e.kind==="rename-branch"?n(t?"ref.action.renameBranch.submitting":"ref.action.renameBranch.submit"):e.kind==="delete-branch"?n(t?"ref.action.deleteBranch.submitting":"ref.action.deleteBranch.submit"):e.kind==="create-branch"&&e.checkout===!0?n("commit.action.createBranch.submitCheckedOut"):n(t?"commit.action.submitting":"commit.action.submit")}function Mn({value:e,checked:t,label:n,hint:r,disabled:o,onPick:i}){return(0,R.jsxs)("label",{style:{display:"flex",alignItems:"flex-start",gap:6,marginTop:6},children:[(0,R.jsx)("input",{type:"radio",name:"gx-commit-action-reset-mode",value:e,checked:t,disabled:o,onChange:()=>i(e),autoFocus:e==="soft","data-testid":`gx-commit-action-reset-${e}`}),(0,R.jsxs)("span",{children:[(0,R.jsx)("span",{style:{display:"block"},children:n}),(0,R.jsx)("span",{style:{display:"block",opacity:.7},children:r})]})]})}function Do({value:e,checked:t,label:n,onPick:r}){return(0,R.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[(0,R.jsx)("input",{type:"radio",name:"gx-commit-action-tag-kind",value:e,checked:t,onChange:()=>r(e),"data-testid":`gx-commit-action-tag-kind-${e}`}),n]})}function zo({state:e,anchor:t,t:n,onEdit:r,onSubmit:o,onClose:i,returnFocus:s,branch:c}){let u=(0,Ke.useRef)(null),d=(0,Ke.useRef)(s);d.current=s;let[h,p]=(0,Ke.useState)({left:t.x,top:t.y}),a=e.phase==="submitting",m=(0,Ke.useRef)(i);m.current=i,(0,Ke.useEffect)(()=>{let l=u.current;if(l===null)return;let M=8,D=Math.min(Math.max(t.x,M),Math.max(M,window.innerWidth-l.offsetWidth-M)),K=Math.min(Math.max(t.y,M),Math.max(M,window.innerHeight-l.offsetHeight-M));p({left:D,top:K})},[t.x,t.y]),(0,Ke.useEffect)(()=>{let l=D=>{a||D.target instanceof Node&&u.current?.contains(D.target)!==!0&&m.current()},M=D=>{D.key!=="Escape"||D.isComposing||a||(D.preventDefault(),D.stopPropagation(),m.current())};return document.addEventListener("pointerdown",l),document.addEventListener("keydown",M,!0),()=>{document.removeEventListener("pointerdown",l),document.removeEventListener("keydown",M,!0)}},[a]),(0,Ke.useEffect)(()=>()=>{d.current()?.focus({preventScroll:!0})},[]);let v=_s(e.kind,n),G=e.error??(e.issue===void 0?void 0:Kt(e.issue,n)),z=e.kind==="create-branch"&&e.checkout===!0,P=e.kind==="cherry-pick"||e.kind==="revert"?e.target.parents?.length??0:0,w=P>1&&e.mainline===void 0,N=e.resetMode??"soft",T=gn(e,c),Y=e.kind==="reset"&&c==null,Q=bn(e,c),W=e.ref,V=e.kind==="delete-tag"||e.kind==="delete-branch",fe=l=>{l.preventDefault(),a||o()},J=(0,R.jsx)("div",{ref:u,className:"gx-commit-action",role:"dialog","aria-label":v,"data-testid":"gx-commit-action",style:{...Gs,...Ws,...h},children:(0,R.jsxs)("form",{onSubmit:fe,noValidate:!0,children:[(0,R.jsx)("strong",{style:{display:"block"},children:v}),(0,R.jsx)("span",{style:{display:"block",marginTop:2,opacity:.7,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},title:`${W===void 0?"":`${W.name} @ `}${e.target.hash} ${e.target.subject}`,children:W===void 0?`${Fo(e.target.hash)} ${e.target.subject}`:`${W.name} @ ${Fo(e.target.hash)}`}),e.kind==="checkout"?(0,R.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.checkout.hint")}):e.kind==="cherry-pick"||e.kind==="revert"?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:e.kind==="cherry-pick"?n("commit.action.cherryPick.hint"):n("commit.action.revert.hint")}),P>1?(0,R.jsxs)("label",{style:Je,children:[(0,R.jsx)("span",{children:n("commit.action.mainline")}),(0,R.jsxs)("select",{"data-testid":"gx-commit-action-mainline",style:gt,value:e.mainline===void 0?"":String(e.mainline),disabled:a,autoFocus:!0,onChange:l=>{let M=l.currentTarget.value;M!==""&&r({mainline:Number(M)})},children:[(0,R.jsx)("option",{value:"",disabled:!0,children:n("commit.action.mainlinePlaceholder")}),Array.from({length:P},(l,M)=>M+1).map(l=>(0,R.jsx)("option",{value:l,children:l},l))]}),w?(0,R.jsx)("span",{"data-testid":"gx-commit-action-mainline-hint",style:{opacity:.7},children:Kt("mainlineRequired",n)}):null]}):null]}):e.kind==="merge"?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.merge.hint")}),(0,R.jsxs)("label",{style:{...Je,flexDirection:"row",alignItems:"center",gap:6},children:[(0,R.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-no-ff",checked:e.noFastForward===!0,disabled:a,onChange:l=>r({noFastForward:l.currentTarget.checked}),autoFocus:!0}),(0,R.jsx)("span",{children:n("commit.action.merge.noFastForward")})]})]}):e.kind==="rebase"?(0,R.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.rebase.hint")}):e.kind==="reset"?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.hint")}),Y?(0,R.jsx)("p",{"data-testid":"gx-commit-action-reset-detached",style:{margin:"6px 0 0",opacity:.85},children:n("commit.action.reset.detached")}):null,(0,R.jsxs)("fieldset",{style:{...Je,border:0,padding:0},children:[(0,R.jsx)("legend",{style:{padding:0},children:n("commit.action.reset.mode")}),(0,R.jsx)(Mn,{value:"soft",checked:N==="soft",label:n("commit.action.reset.soft"),hint:n("commit.action.reset.softHint"),disabled:a,onPick:l=>r({resetMode:l})}),(0,R.jsx)(Mn,{value:"mixed",checked:N==="mixed",label:n("commit.action.reset.mixed"),hint:n("commit.action.reset.mixedHint"),disabled:a,onPick:l=>r({resetMode:l})}),(0,R.jsx)(Mn,{value:"hard",checked:N==="hard",label:n("commit.action.reset.hard"),hint:n("commit.action.reset.hardHint"),disabled:a,onPick:l=>r({resetMode:l})})]}),N==="hard"?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.branchHint")}),(0,R.jsxs)("label",{style:Je,children:[(0,R.jsx)("span",{children:n("commit.action.reset.branchLabel")}),(0,R.jsx)("input",{"data-testid":"gx-commit-action-name",style:gt,value:e.name,placeholder:c??"",spellCheck:!1,autoComplete:"off",disabled:a,onChange:l=>r({name:l.currentTarget.value}),autoFocus:!0})]})]}):null,T===null||e.name===""?null:(0,R.jsx)("div",{"data-testid":"gx-commit-action-reset-warning",style:{marginTop:8,color:"var(--dsw-alias-label-warning, #a15c00)"},children:Kt(T,n)})]}):e.kind==="rename-branch"?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("ref.action.renameBranch.hint")}),(0,R.jsxs)("label",{style:Je,children:[(0,R.jsx)("span",{children:n("ref.action.renameBranch.label")}),(0,R.jsx)("input",{"data-testid":"gx-commit-action-name",style:gt,value:e.name,placeholder:n("ref.action.renameBranch.placeholder"),spellCheck:!1,autoComplete:"off",disabled:a,onChange:l=>r({name:l.currentTarget.value}),onFocus:l=>l.currentTarget.select(),autoFocus:!0})]})]}):e.kind==="delete-tag"?(0,R.jsx)("p",{"data-testid":"gx-commit-action-danger",style:{margin:"8px 0 0",color:bt},children:n("ref.action.deleteTag.hint")}):e.kind==="delete-branch"?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("p",{"data-testid":"gx-commit-action-danger",style:{margin:"8px 0 0",color:bt},children:n("ref.action.deleteBranch.hint")}),Q===null?null:(0,R.jsx)("div",{"data-testid":"gx-commit-action-ref-warning",style:{marginTop:8,color:bt},children:Kt(Q,n)})]}):(0,R.jsxs)("label",{style:Je,children:[(0,R.jsx)("span",{children:n("commit.action.name")}),(0,R.jsx)("input",{"data-testid":"gx-commit-action-name",style:gt,value:e.name,placeholder:e.kind==="add-tag"?n("commit.action.namePlaceholder.tag"):n("commit.action.namePlaceholder.branch"),spellCheck:!1,autoComplete:"off",disabled:a,onChange:l=>r({name:l.currentTarget.value}),onFocus:l=>l.currentTarget.select(),autoFocus:!0})]}),e.kind==="create-branch"?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)("label",{style:{...Je,flexDirection:"row",alignItems:"center",gap:6},children:[(0,R.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-checkout",checked:e.checkout===!0,disabled:a,onChange:l=>r({checkout:l.currentTarget.checked})}),(0,R.jsx)("span",{children:n("commit.action.createBranch.checkout")})]}),(0,R.jsx)("p",{style:{margin:"6px 0 0",opacity:.7},children:n(z?"commit.action.createBranch.checkoutHint":"commit.action.createBranch.hint")})]}):null,e.kind==="add-tag"?(0,R.jsxs)("fieldset",{style:{...Je,border:0,padding:0},children:[(0,R.jsx)("legend",{style:{padding:0},children:n("commit.action.tagKind")}),(0,R.jsxs)("div",{style:{display:"flex",gap:16},children:[(0,R.jsx)(Do,{value:"lightweight",checked:e.tagKind==="lightweight",label:n("commit.action.lightweight"),onPick:l=>r({tagKind:l})}),(0,R.jsx)(Do,{value:"annotated",checked:e.tagKind==="annotated",label:n("commit.action.annotated"),onPick:l=>r({tagKind:l})})]})]}):null,e.kind==="add-tag"&&e.tagKind==="annotated"?(0,R.jsxs)("label",{style:Je,children:[(0,R.jsx)("span",{children:n("commit.action.message")}),(0,R.jsx)("textarea",{"data-testid":"gx-commit-action-message",style:{...gt,minHeight:56,resize:"vertical"},value:e.message,disabled:a,onChange:l=>r({message:l.currentTarget.value})})]}):null,G===void 0?null:(0,R.jsx)("div",{role:"alert","data-testid":"gx-commit-action-error",style:{marginTop:10,color:"var(--dsw-alias-label-error, crimson)"},children:G}),e.notice===void 0?null:(0,R.jsx)("div",{role:"status","data-testid":"gx-commit-action-notice",style:{marginTop:10,opacity:.85},children:e.notice}),(0,R.jsxs)("div",{style:Os,children:[(0,R.jsx)("button",{type:"button",style:Tn,"data-testid":"gx-commit-action-cancel",disabled:a,onClick:i,children:n("commit.action.cancel")}),(0,R.jsx)("button",{type:"submit",style:V?{...Tn,borderColor:bt,color:bt}:Tn,"data-testid":"gx-commit-action-submit",disabled:a||T!==null||Y||w||Q!==null,autoFocus:e.kind==="checkout"||e.kind==="rebase",children:$s(e,a,n)})]})]})}),F=Ye().createPortal;return F===void 0||typeof document>"u"?J:F(J,document.body)}var Ae=require("react");var it=require("react/jsx-runtime");function Ks(e){return{id:e.id,label:e.label,...e.disabled===!0?{disabled:!0}:{}}}function An({entries:e,anchor:t,onSelect:n,onClose:r,returnFocus:o}){let i=Ye(),s=(0,Ae.useRef)(o);s.current=o,(0,Ae.useEffect)(()=>()=>{s.current()?.focus({preventScroll:!0})},[]);let c=(0,Ae.useCallback)(u=>{n(u),r()},[n,r]);if(i.Menu!==void 0){let u=i.Menu;return(0,it.jsx)(u,{open:!0,contextual:!0,portal:!0,autoFocus:!0,anchor:null,items:e.map(Ks),onSelect:c,onClose:r,anchorPoint:{x:t.x,y:t.y},getAnchorRect:()=>new DOMRect(t.x,t.y,0,0),returnFocus:()=>s.current(),listClassName:"gx-commit-menu-list"})}return(0,it.jsx)(Ys,{entries:e,anchor:t,onSelect:c,onClose:r})}var Vs={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},qs={position:"fixed",zIndex:60,minWidth:208,maxWidth:"min(320px, calc(100vw - 16px))",padding:4,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},En={display:"flex",alignItems:"center",width:"100%",minHeight:26,padding:"0 10px",border:0,borderRadius:5,background:"transparent",color:"inherit",font:"inherit",textAlign:"left",cursor:"pointer"},js={...En,opacity:.45,cursor:"default"},Us={marginLeft:"auto",paddingLeft:12,color:"inherit",opacity:.9,fontSize:"0.92em",whiteSpace:"nowrap"};function Ys({entries:e,anchor:t,onSelect:n,onClose:r}){let o=(0,Ae.useRef)(null),[i,s]=(0,Ae.useState)(null),[c,u]=(0,Ae.useState)({left:t.x,top:t.y});(0,Ae.useEffect)(()=>{let a=o.current;if(a===null)return;let m=8,v=a.offsetWidth,G=a.offsetHeight,z=Math.min(Math.max(t.x,m),Math.max(m,window.innerWidth-v-m)),P=Math.min(Math.max(t.y,m),Math.max(m,window.innerHeight-G-m));u({left:z,top:P})},[t.x,t.y]),(0,Ae.useEffect)(()=>{let a=v=>{v.target instanceof Node&&o.current?.contains(v.target)!==!0&&r()},m=v=>{v.key!=="Escape"||v.isComposing||(v.preventDefault(),v.stopPropagation(),r())};return document.addEventListener("pointerdown",a),document.addEventListener("keydown",m,!0),()=>{document.removeEventListener("pointerdown",a),document.removeEventListener("keydown",m,!0)}},[r]),(0,Ae.useEffect)(()=>{o.current?.querySelector('[role="menuitem"]:not([disabled])')?.focus({preventScroll:!0})},[]);let d=a=>{let m=Array.from(o.current?.querySelectorAll('[role="menuitem"]:not([disabled])')??[]);if(m.length===0)return;let v=m.findIndex(z=>z===document.activeElement),G;a.key==="ArrowDown"?G=v<0?0:(v+1)%m.length:a.key==="ArrowUp"?G=v<0?m.length-1:(v-1+m.length)%m.length:a.key==="Home"?G=0:a.key==="End"&&(G=m.length-1),G!==void 0&&(a.preventDefault(),a.stopPropagation(),m[G]?.focus({preventScroll:!0}))},h=(0,it.jsx)("div",{ref:o,className:"gx-commit-menu",role:"menu","data-testid":"gx-commit-menu",style:{...Vs,...qs,...c},onKeyDown:d,onContextMenu:a=>a.preventDefault(),children:e.map(a=>(0,it.jsxs)("button",{type:"button",role:"menuitem",className:"gx-commit-menu-item","data-testid":"gx-commit-menu-item","data-action":a.id,disabled:a.disabled===!0,title:a.reason,"aria-description":a.reason,style:a.disabled===!0?js:i===a.id?{...En,background:"var(--gx-hover)"}:En,onMouseEnter:()=>s(a.id),onMouseLeave:()=>s(m=>m===a.id?null:m),onClick:()=>n(a.id),children:[a.label,a.disabled===!0&&a.reason!==void 0?(0,it.jsx)("span",{style:Us,children:a.reason}):null]},a.id))}),p=Ye().createPortal;return p===void 0||typeof document>"u"?h:p(h,document.body)}function Pn(e,t){return`${e?.trim()??""}\0${t.trim()}`}function Nn(e,t,n,r){let o=n.trim(),i=t?.trim();return{sessionId:e,skip:Math.max(0,Math.trunc(r)),limit:100,...o===""?{}:{search:o},...i===void 0||i===""?{}:{ref:i}}}var Js=/(^|\s)(?:branch|ref):(\S+)/u;function xt(e){let t=Js.exec(e),n=t?.[2];if(t===null||n===void 0||!nr(n))return;let r=e.slice(0,t.index).trimEnd(),o=e.slice(t.index+t[0].length).trim();return{ref:n,search:[r,o].filter(i=>i!=="").join(" ")}}function Bo(e){return/\s$/u.test(e)&&xt(e)!==void 0}function Go(){let e=new Map;return{forSession(t){let n=t??"",r=e.get(n);if(r!==void 0)return r;let o={history:{},changes:{}};return e.set(n,o),o}}}function Wo(e,t){return`dsh-${e}.sidebar-collapsed.${t}`}function Oo(e,t,n){if(e==null)return!1;try{return e.getItem(Wo(t,n))==="1"}catch{return!1}}function Ln(e,t,n,r){if(e==null)return;let o=Wo(t,n);try{r?e.setItem(o,"1"):e.removeItem(o)}catch{}}var Hn="git-explorer.detailHeight";function _o(e){return Math.min(88,Math.max(6,e))}function Vt(e,t){let n=Math.max(180,t-120);return Math.min(n,Math.max(180,e))}function In(e,t){let n=t>0?t:600;return _o(Math.round(e/n*1e3)/10)}function $o(e,t){let n=t>0?t:600;return e/100*n}function Ko(e){if(e==null)return null;let t;try{t=e.getItem(Hn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<6||n>88?null:n}function Vo(e,t){let n=Math.round(_o(t)*10)/10;if(e!=null)try{e.setItem(Hn,String(n))}catch{}return n}function qo(e){if(e!=null)try{e.removeItem(Hn)}catch{}}var ee=require("react");function yt(e){return e.split(/[\\/]/u).filter(Boolean).at(-1)??e}function jo(e){let t=e.length;for(;t>0;){let n=e.charAt(t-1);if(n!=="/"&&n!=="\\")break;t-=1}return e.slice(0,t)}function Uo(e,t){let n=jo(e);if(n!==""){for(let r of t)if(jo(r.path)===n)return r.workspaceId}}function Yo(e,t){let n=t.trim().toLowerCase();return n===""?e:e.filter(r=>r.title.toLowerCase().includes(n)||r.path.toLowerCase().includes(n))}var Pe=require("react/jsx-runtime"),Jo=320,Xs="min(420px, 100vw - 32px)",Xo=5,qt=8,Zs=Object.freeze([]);function Qs(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,gap:Xo,margin:qt}):ec(t,n)}function ec(e,t){let[n,r]=(0,ee.useState)(void 0);return(0,ee.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=t.current;if(o===null)return;let i=o.getBoundingClientRect(),s=typeof window>"u"?void 0:window,c=Math.min(Jo,(s?.innerWidth??Jo)-qt*2),u=Math.max(qt,Math.min(i.left,(s?.innerWidth??c)-c-qt));r({position:"fixed",left:u,top:i.bottom+Xo,width:c,maxWidth:Xs})},[e,t]),n}function tc(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}nc(t,n,o,i)}function nc(e,t,n,r){(0,ee.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[e,t,n,r])}function rc(e,t,n){if(e===0)return-1;if(t<0)return 0;let r=t+n;return r<0?0:r>e-1?e-1:r}function Zo(e){let{t,available:n,watch:r,list:o,startSession:i}=e;function s({root:c}){let[u,d]=(0,ee.useState)(!1),[h,p]=(0,ee.useState)(""),[a,m]=(0,ee.useState)(-1),[v,G]=(0,ee.useState)(null),z=(0,ee.useRef)(null),P=(0,ee.useRef)(null),w=(0,ee.useRef)(null),N=(0,ee.useRef)(null),T=(0,ee.useRef)(null),Y=(0,ee.useRef)(!1),Q=(0,ee.useId)(),W=Ye(),V=W.createPortal!==void 0,fe=o===void 0?Zs:o(),J=i!==void 0&&(n===void 0||n()),[,F]=(0,ee.useState)(0);(0,ee.useEffect)(()=>{if(!(J||r===void 0))return r(()=>F(k=>k+1))},[J,r]);let l=(0,ee.useMemo)(()=>Yo(fe,h),[fe,h]),M=Uo(c,fe),D=(0,ee.useCallback)(()=>{d(!1),p(""),G(null)},[]),K=(0,ee.useCallback)(()=>{Y.current=!0,D(),z.current?.focus({preventScroll:!0})},[D]),ne=(0,ee.useCallback)(()=>{Y.current=!0,D()},[D]);(0,ee.useLayoutEffect)(()=>{u&&N.current?.focus({preventScroll:!0})},[u]),(0,ee.useLayoutEffect)(()=>{if(u||!Y.current)return;Y.current=!1;let k=document.activeElement;(k===null||k===document.body||k===z.current||P.current?.contains(k)===!0)&&z.current?.focus({preventScroll:!0})},[u]),(0,ee.useEffect)(()=>{if(l.length===0){m(-1);return}let k=l.findIndex(te=>te.workspaceId===M);m(k===-1?0:k)},[l,M]),(0,ee.useEffect)(()=>{T.current?.scrollIntoView?.({block:"nearest"})},[a,l]),(0,ee.useEffect)(()=>{if(!u)return;let k=te=>{te.key!=="Escape"||te.isComposing||(te.preventDefault(),K())};return document.addEventListener("keydown",k),()=>document.removeEventListener("keydown",k)},[u,K]);let S=Qs(W,u,z,w);tc(W,P,w,V,u,ne);let $=()=>{if(u){D();return}d(!0)},X=k=>{if(k.workspaceId===M){K();return}if(i!==void 0){try{i(k.workspaceId)}catch{G(t("workspace.failed"));return}K()}},x=()=>{let k=a<0?void 0:l[a];k!==void 0&&X(k)},y=k=>{if(!(k.metaKey||k.ctrlKey||k.altKey)&&!k.nativeEvent.isComposing){if(k.key==="ArrowDown"||k.key==="ArrowUp"){k.preventDefault();let te=k.key==="ArrowDown"?1:-1;m(se=>rc(l.length,se,te));return}k.key==="Enter"&&(k.preventDefault(),x())}},I=(0,Pe.jsxs)("div",{className:"gx-workspace-panel","data-testid":"gx-workspace-panel",ref:w,style:S??void 0,role:"listbox",id:Q,"aria-label":t("workspace.title"),children:[(0,Pe.jsx)("input",{className:"gx-workspace-search","data-testid":"gx-workspace-search",ref:N,type:"text",value:h,placeholder:t("workspace.search"),"aria-label":t("workspace.search"),"aria-controls":Q,onChange:k=>p(k.target.value),onKeyDown:y}),v===null?null:(0,Pe.jsx)("div",{className:"gx-workspace-failure",role:"alert",children:v}),(0,Pe.jsx)("div",{className:"gx-workspace-list",children:l.length===0?(0,Pe.jsx)("div",{className:"gx-workspace-empty",role:"note",children:fe.length===0?t("workspace.none"):t("workspace.empty")}):l.map((k,te)=>{let se=k.workspaceId===M;return(0,Pe.jsxs)("button",{type:"button",className:"gx-workspace-row","data-testid":`gx-workspace-row-${k.workspaceId}`,"data-current":se?"true":void 0,"data-active":te===a?"true":void 0,ref:te===a?T:void 0,role:"option","aria-selected":se,title:k.path,onClick:()=>X(k),children:[(0,Pe.jsx)("span",{className:"gx-workspace-row-title",children:k.title}),(0,Pe.jsx)("span",{className:"gx-workspace-row-path",children:k.path})]},k.workspaceId)})})]});return J?(0,Pe.jsxs)("div",{className:"gx-workspace-switch",ref:P,children:[(0,Pe.jsx)("button",{type:"button",className:"gx-repo gx-repo-switch","data-testid":"gx-workspace-switch",ref:z,title:c,"aria-haspopup":"listbox","aria-expanded":u,"aria-controls":u?Q:void 0,onClick:$,children:yt(c)}),u?W.createPortal===void 0?I:W.createPortal(I,document.body):null]}):(0,Pe.jsx)("span",{className:"gx-repo",title:c,children:yt(c)})}return s}var H=require("react/jsx-runtime"),sc=250,Dn=Pn(void 0,""),Ut={canRun:!1,canCheckout:!1,canReplay:!1,canIntegrate:!1,canReset:!1};async function cc(e,t){if(e===void 0||typeof e.run!="function")return Ut;let n=e.run,r=async u=>{try{let d=await n.call(e,u),h=Le(d);return h.ok?h.result.ok||h.result.error.code!=="not-implemented":void 0}catch{return}},[o,i,s,c]=await Promise.all([r({sessionId:t,operation:"checkout",hash:dt}),r({sessionId:t,operation:"cherry-pick",hash:dt}),r({sessionId:t,operation:"merge",hash:dt,noFastForward:!0}),r({sessionId:t,operation:"reset",hash:dt,mode:"soft"})]);return o===void 0&&i===void 0&&s===void 0&&c===void 0?Ut:{canRun:!0,canCheckout:o===!0,canReplay:i===!0,canIntegrate:s===!0,canReset:c===!0}}function lc(e,t){return e===void 0?"idle":t?"loading":"no-service"}function ei(e,t){let n=Tr(e);return n!==void 0&&t.select(n.hash),t.complete?.(),n!==void 0}function dc(e,t){if(e===void 0)return()=>{};let n=e.getSnapshot().revision;return e.subscribe(()=>{let r=e.getSnapshot().revision;r!==n&&(n=r,t())})}var uc={display:"flex",alignItems:"center",gap:8};function mc(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var fc=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;async function ti(e){let t=typeof navigator>"u"?void 0:navigator.clipboard;if(t!==void 0&&typeof t.writeText=="function")try{return await t.writeText(e),!0}catch{}if(typeof document>"u"||typeof document.execCommand!="function")return!1;let n=document.createElement("textarea");n.value=e,n.setAttribute("readonly",""),n.style.position="fixed",n.style.top="-1000px",n.style.opacity="0",document.body.append(n);try{return n.select(),document.execCommand("copy")}catch{return!1}finally{n.remove()}}function jt({title:e,description:t,actionLabel:n,onAction:r}){return(0,H.jsxs)("div",{className:"gx-empty",role:"note","data-testid":"git-state",children:[(0,H.jsx)("strong",{children:e}),t===void 0?null:(0,H.jsx)("span",{children:t}),n===void 0||r===void 0?null:(0,H.jsx)("button",{type:"button",className:"gx-btn",onClick:r,children:n})]})}function pc(e){let t=(0,b.useRef)(null),n=(0,b.useRef)(e);n.current=e;let r=(0,b.useRef)(void 0),o=(0,b.useRef)(null);if(o.current===null){let i=()=>n.current;o.current={axis:"x",direction:1,bounds:()=>({min:240,max:560}),measure:()=>{r.current=i().width;let s=t.current?.previousElementSibling,c=s instanceof HTMLElement?s.getBoundingClientRect().width:0;return c===0?i().width??240:c},value:()=>i().width,preview:s=>i().onWidth(s),commit:s=>{let c=i();c.onWidth(Po(c.storage,s)),r.current=void 0},restore:s=>{i().onWidth(s),r.current=void 0},onReset:()=>{let s=i();No(s.storage),s.onWidth(null),r.current=void 0},disabled:fc,get label(){return i().t("pane.resize")},valuemin:240,valuemax:560}}return(0,b.useEffect)(()=>{let i=t.current,s=o.current;if(!(i===null||s===null))return ft(i,s)},[]),(0,H.jsx)("div",{ref:t,className:"gx-pane-handle",title:e.t("pane.resizeHint"),tabIndex:0,"data-testid":"gx-pane-handle"})}function hc(e){let t=(0,b.useRef)(null),n=(0,b.useRef)(e);n.current=e;let r=(0,b.useRef)(void 0),o=(0,b.useRef)(void 0),i=(0,b.useRef)(null);if(i.current===null){let s=()=>n.current,c=()=>t.current?.parentElement?.getBoundingClientRect().height||600,u=()=>{let d=c(),h=t.current?.nextElementSibling;return(h instanceof HTMLElement?h.getBoundingClientRect().height:0)||Vt($o(s().height??38,d),d)};i.current={axis:"y",direction:-1,bounds:()=>{let d=c();return{min:Vt(180,d),max:Vt(d,d)}},measure:()=>(r.current=s().height,o.current=c(),u()),value:()=>u(),preview:d=>s().onHeight(In(d,o.current??c())),commit:d=>{let h=s(),p=In(d,o.current??c());h.onHeight(Vo(h.storage,p)),r.current=void 0,o.current=void 0},restore:()=>{s().onHeight(r.current===void 0?s().height:r.current),r.current=void 0,o.current=void 0},onReset:()=>{let d=s();qo(d.storage),d.onHeight(null),r.current=void 0,o.current=void 0},limit:12,get label(){return s().t("detail.resize")}}}return(0,b.useEffect)(()=>{let s=t.current,c=i.current;if(!(s===null||c===null))return ft(s,c)},[]),(0,H.jsx)("div",{ref:t,className:"gx-row-handle",title:e.t("detail.resizeHint"),tabIndex:0,"data-testid":"gx-row-handle"})}function ni(e){let{workbench:t,version:n,t:r,remote:o,reference:i,referenceSourceAvailable:s,workspaces:c}=e,u=c===void 0?void 0:Zo({t:r,...c}),d=Go();function h(p){let a=p.sessionId??t.currentSessionId(),m=(0,b.useRef)(a);m.current=a;let v=(0,b.useMemo)(()=>d.forSession(a),[d,a]),z=(p.useInput??(()=>{}))(g=>g.phase),P=(0,b.useMemo)(()=>o(),[o]),[w]=(0,b.useState)(dr),[N,T]=(0,b.useState)(()=>({kind:lc(a,P!==void 0)})),[Y,Q]=(0,b.useState)(0),[W,V]=(0,b.useState)([]),[fe,J]=(0,b.useState)(!1),[F,l]=(0,b.useState)(!1),[M,D]=(0,b.useState)(void 0),[K,ne]=(0,b.useState)(()=>v.history.selected),[S,$]=(0,b.useState)(null),[X,x]=(0,b.useState)(null),[y,I]=(0,b.useState)(null),[k,te]=(0,b.useState)(Ut),se=(0,b.useRef)(null),[re,Re]=(0,b.useState)(()=>v.history.search??""),[xe,ge]=(0,b.useState)(()=>v.history.scope),[le,De]=(0,b.useState)(!1),[ct,ze]=(0,b.useState)(void 0),Xe=(0,b.useRef)(Dn),Ee=(0,b.useRef)(0),Qe=(0,b.useRef)(void 0),et=(0,b.useRef)(v.history.selected),Ve=(0,b.useRef)(v.history.search!==void 0&&v.history.search!==""),tt=(0,b.useRef)(void 0),[nt,f]=(0,b.useState)(!0),A=(0,b.useMemo)(()=>mc(),[]),[Z,ve]=(0,b.useState)(()=>Ao(A)),[Se,Ne]=(0,b.useState)(!1),qe=(0,b.useRef)(null),Be=(0,b.useRef)(!1),[at,vt]=(0,b.useState)(()=>Ko(A)),Ge=(0,b.useCallback)(()=>Q(g=>g+1),[]),wc=()=>Q(g=>g+1),He=(0,b.useCallback)(g=>{v.history.selected=g,ne(g)},[v]),wt=(0,b.useCallback)(g=>{Qe.current=g,He(g),f(!1),ge(void 0)},[He]),fi=(0,b.useCallback)(()=>{f(!1)},[]),pi=(0,b.useCallback)((g,C,B)=>{He(g.hash),I(null),$({target:g,anchor:C,trigger:B,sessionId:a})},[He,a]),hi=(0,b.useCallback)(()=>$(null),[]),gi=(0,b.useCallback)((g,C,B)=>{$(null),I(null),x({target:g,anchor:C,trigger:B,sessionId:a})},[a]),bi=(0,b.useCallback)(()=>x(null),[]),xi=(0,b.useCallback)(()=>X!==null&&X.trigger.isConnected?X.trigger:se.current?.querySelector('[data-testid="git-history-scroll"]')??null,[X]),zn=(0,b.useCallback)((g,C,B)=>{let q=w;if(q===void 0||a===void 0||B!==a)return;let O=i?.(a)?.notify;q.switchTo(a,g).then(oe=>{if(!oe.switched){O?.("error",q.getSnapshot().error??r("branch.switchFailed"));return}He(C),Ge(),q.load(a),oe.stash?.conflict===!0&&O?.("error",r("branch.stashConflict"))})},[w,a,i,He,Ge,r]),yi=(0,b.useCallback)(g=>{let C=X;if(x(null),C===null)return;let B=vo(C.target,g);if(B!==void 0){ti(B);return}let q=yo(g,C.target);if(q===void 0)return;let O=W.find(oe=>oe.refs.some(pe=>pe.kind===q.ref.kind&&pe.name===q.ref.name));if(O!==void 0){if(q.kind==="checkout-branch"){zn(q.ref.name,O.hash,C.sessionId);return}I({state:q.kind==="checkout-tag"?so(q.ref,{hash:O.hash,subject:O.subject}):ao(q.kind,q.ref,{hash:O.hash,subject:O.subject}),anchor:C.anchor,trigger:C.trigger,sessionId:C.sessionId})}},[X,W,zn]),vi=(0,b.useCallback)(()=>S!==null&&S.trigger.isConnected?S.trigger:se.current?.querySelector('[data-testid="git-history-scroll"]')??null,[S]),wi=(0,b.useCallback)(g=>{let C=S;if($(null),C===null)return;let B=go(C.target,g);if(B!==void 0){ti(B);return}let q=ho(g);q!==void 0&&I({state:io(q,C.target),anchor:C.anchor,trigger:C.trigger,sessionId:C.sessionId})},[S]),ki=(0,b.useCallback)(()=>y!==null&&y.trigger.isConnected?y.trigger:se.current?.querySelector('[data-testid="git-history-scroll"]')??null,[y]),Ci=(0,b.useCallback)(g=>{I(C=>C===null?null:{...C,state:co(C.state,g)})},[]),Ri=(0,b.useCallback)(()=>I(null),[]);(0,b.useEffect)(()=>{if(a===void 0||p.openView===void 0)return;let g=t.views;if(g?.bind!==void 0)return g.bind(a,p.openView)},[a,p.openView,t]),(0,b.useEffect)(()=>{if(a===void 0){T({kind:"idle"});return}if(P===void 0){T({kind:"no-service"});return}let g=!0;return T({kind:"loading"}),D(void 0),Ee.current+=1,Xe.current=Dn,Ve.current?Ve.current=!1:Re(""),De(!1),ze(void 0),Promise.resolve().then(()=>P.snapshot({sessionId:a})).then(C=>{if(!g)return;let B=Le(C);if(!B.ok){T({kind:"failed",message:B.message});return}let q=B.result;if(!q.ok){T({kind:"failed",message:q.error.message===""?q.error.code:q.error.message});return}let O=q.snapshot;T({kind:"ready",snapshot:O}),V(O.commits),J(O.commits.length<O.counts.commits);let oe=Qe.current;Qe.current=void 0;let pe=et.current;et.current=void 0,ne(we=>{if(oe!==void 0)return oe;let je=ut(O.status).length>0;return pe!==void 0?pe===Te?je?pe:O.commits[0]?.hash:pe:we===Te?je?we:O.commits[0]?.hash:we!==void 0&&O.commits.some(be=>be.hash===we)?we:O.commits[0]?.hash})}).catch(C=>{g&&T({kind:"failed",message:Fe(C)})}),()=>{g=!1}},[a,P,Y]),(0,b.useEffect)(()=>{K!==void 0&&(v.history.selected=K)},[v,K]),(0,b.useEffect)(()=>{re===""?delete v.history.search:v.history.search=re},[v,re]),(0,b.useEffect)(()=>{xe===void 0?delete v.history.scope:v.history.scope=xe},[v,xe]),(0,b.useEffect)(()=>{let g=p.viewRequest;if(g==null||g.view!==Me)return;let C=`${g.view}:${g.focus}`;tt.current!==C&&(tt.current=C,ei(g.focus,{select:wt,complete:()=>p.completeViewRequest?.()}))},[p.viewRequest,p.completeViewRequest,wt]),(0,b.useEffect)(()=>{let g=t.viewFocus;if(g===void 0||a===void 0)return;let C=()=>{let B=g.take(Me);B!==void 0&&ei(B,{select:wt})};return C(),g.subscribe(C)},[t,a,wt]);let Si=(0,b.useMemo)(()=>Ar(W),[W]),he=N.kind==="ready"?N.snapshot:void 0,rt=he?.root??"";(0,b.useEffect)(()=>{if(he!==void 0&&qe.current!==rt){if(qe.current=rt,Be.current){Ln(A,Me,rt,Se);return}Ne(Oo(A,Me,rt))}},[he,rt,A,Se]);let Bn=(0,b.useCallback)(()=>{Be.current=!0;let g=!Se;N.kind==="ready"&&Ln(A,Me,rt,g),Ne(g)},[N.kind,A,Se,rt]),kt=(0,b.useMemo)(()=>he===void 0?[]:ut(he.status),[he]),Jt=(0,b.useMemo)(()=>{let g=new Map;for(let C of he?.stats??[])g.set(C.path,{additions:C.additions,deletions:C.deletions});return g},[he]),Ct=(0,b.useMemo)(()=>{let g=new Map;for(let C of he?.branches??[]){let B=g.get(C.hash);B===void 0?g.set(C.hash,[{kind:C.kind,name:C.name,head:C.head}]):B.push({kind:C.kind,name:C.name,head:C.head})}return g},[he]);(0,b.useEffect)(()=>{if(a===void 0||P===void 0||N.kind!=="ready")return;let g=Pn(xe,re);if(g===Xe.current)return;let C=a,B=Ee.current+1;if(Ee.current=B,D(void 0),l(!1),xe===void 0&&re.trim()===""){Xe.current=Dn,De(!1),ze(void 0);let O=N.snapshot.commits;V(O),J(O.length<N.snapshot.counts.commits),ne(oe=>oe===Te||oe!==void 0&&O.some(pe=>pe.hash===oe)?oe:O[0]?.hash);return}De(!0);let q=setTimeout(()=>{Xe.current=g,Promise.resolve().then(()=>P.query(Nn(a,xe,re,0))).then(O=>{if(Ee.current!==B||m.current!==C)return;let oe=Le(O);if(!oe.ok){D(oe.message);return}let pe=oe.result;if(!pe.ok){D(pe.error.message===""?pe.error.code:pe.error.message);return}let we=pe.page,je=Ct;V(we.commits.map(be=>({...be,refs:je.get(be.hash)??[]}))),J(we.hasMore),ze(we.total),ne(be=>be===Te||be!==void 0&&we.commits.some(ye=>ye.hash===be)?be:we.commits[0]?.hash)}).catch(O=>{Ee.current===B&&D(Fe(O))}).finally(()=>{Ee.current===B&&De(!1)})},sc);return()=>{clearTimeout(q)}},[re,xe,a,P,N.kind,Ct]);let Ti=(0,b.useCallback)(g=>{ge(g),Re(C=>xt(C)?.search??C)},[]),Mi=(0,b.useCallback)(g=>{if(Bo(g)){let C=xt(g);if(C!==void 0){ge(C.ref),Re(C.search);return}}Re(g)},[]),Ei=(0,b.useCallback)(()=>{let g=xt(re);g!==void 0&&(ge(g.ref),Re(g.search))},[re]),Ai=(0,b.useCallback)(()=>{if(a===void 0||P===void 0||!fe||F)return;let g=a,C=Ee.current;l(!0),D(void 0),Promise.resolve().then(()=>P.query(Nn(a,xe,re,W.length))).then(B=>{if(m.current!==g||Ee.current!==C)return;let q=Le(B);if(!q.ok){D(q.message);return}let O=q.result;if(!O.ok){D(O.error.message===""?O.error.code:O.error.message);return}let oe=O.page;V(pe=>{let we=new Set(pe.map(be=>be.hash)),je=oe.commits.filter(be=>!we.has(be.hash)).map(be=>({...be,refs:Ct.get(be.hash)??[]}));return je.length===0?pe:[...pe,...je]}),J(oe.hasMore)}).catch(B=>D(Fe(B))).finally(()=>l(!1))},[a,P,fe,F,W.length,Ct]),Pi=(0,b.useMemo)(()=>{let g=t.views??{open:(C,B)=>t.openView?.(C,B)??!1};return It({views:g,sessionId:a??""})},[t,a]),Gn=(g,C=1)=>{a!==void 0&&Pi(g,C)},Ni=(0,b.useMemo)(()=>{let g={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:(C,B)=>t.openViewOrSwitch?.(C,B)??{opened:!1,focused:!1}}};return Cr({seam:g,sessionId:a??""})},[t,a]),Li=(g,C=1)=>{a!==void 0&&K!==void 0&&Ni(K,g,C)},Wn=(0,b.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let C={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return Rr({seam:C,sessionId:a??""})},[t,a]),On=(0,b.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let C={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return Sr({seam:C,sessionId:a??""})},[t,a]),Hi=g=>{let C=p.inputActions;if(a===void 0||C===void 0)return"failed";let B=i?.(a),q=Gr({captureSpan:()=>{let O=C.captureInsertion?.();return O===void 0?void 0:{start:O.start,end:O.end,draftRev:O.draftRev}},insertReference:(O,oe)=>B?.insertReference?.(O,oe)??!1,insertText:(O,oe)=>C.insertText?.(O,oe)??!1,canInsertReference:s?.()===!0},g);return q!=="failed"?B?.focus?.():B?.notify?.("error",r("reference.failed")),q};(0,b.useEffect)(()=>{if(a===void 0||P===void 0){te(Ut);return}let g=!0;return cc(P,a).then(C=>{g&&te(C)}),()=>{g=!1}},[a,P]);let Ii=(0,b.useCallback)(()=>{let g=y;if(g===null||a===void 0)return;if(g.sessionId!==a){I(ye=>ye===null?null:{...ye,state:Gt(ye.state,r("commit.action.error.sessionChanged"))});return}let C=lo(g.state,a,he?.head?.hash??void 0,he?.head?.branch??null);I({...g,state:C.state});let B=C.request;if(B===void 0)return;let q=P;if(q===void 0||typeof q.run!="function"){I(ye=>ye===null?null:{...ye,state:Gt(ye.state,r("commit.action.error.noService"))});return}let O=q.run,oe=ye=>{I(Ie=>Ie===null?null:{...Ie,state:Gt(Ie.state,ye)})},pe=ye=>{I(Ie=>Ie===null?null:{...Ie,state:uo(Ie.state,ye)})},we=ye=>{He(ye),Ge(),w?.bump(),w?.load(a)},je=B.operation==="checkout"||B.operation==="checkout-tag"||B.operation==="cherry-pick"||B.operation==="revert"||B.operation==="merge"||B.operation==="rebase"||B.operation==="reset",be=g.state.target.hash;Promise.resolve().then(()=>O.call(q,B)).then(ye=>{let Ie=Le(ye);if(!Ie.ok){oe(Ie.message);return}let Oe=Ie.result;if(!Oe.ok){oe(mo(Oe)??Oe.error.code),Oe.repository==="unknown"&&we(be);return}if(Oe.outcome==="noop"){pe(r("commit.action.noop"));return}let Bi=je?Oe.headAfter??be:be;if(we(Bi),Oe.outcome==="conflict"){let $n=r("commit.action.conflict"),Kn=Oe.conflictedPaths.join(", ");pe(Kn===""?$n:`${$n}: ${Kn}`);return}if(Oe.outcome==="empty"){pe(r("commit.action.empty"));return}let Xt=fo(Oe);if(Xt===void 0){I(null);return}let _n=r("commit.action.stashConflict");oe(Xt===""?_n:`${_n} ${Xt}`)}).catch(ye=>oe(Fe(ye)))},[y,a,P,r,Ge,w,He,he]);(0,b.useEffect)(()=>dc(w,Ge),[w,Ge]);let We=he?.head,Rt=kt.reduce((g,C)=>g+C.files.length,0),St=(0,b.useMemo)(()=>Rt===0?void 0:{groups:kt,stats:Jt,fileCount:Rt},[Rt,kt,Jt]),Fi=(0,b.useMemo)(()=>{if(K===void 0)return;let g=W.find(C=>C.hash===K);return g===void 0?void 0:g.refs.map(C=>C.name)},[W,K]),Di=(0,b.useMemo)(()=>po(S?.target,r,{canRun:k.canRun,canCheckout:k.canCheckout,canReplay:k.canReplay,canIntegrate:k.canIntegrate,canReset:k.canReset}),[S,r,k]),zi=(0,b.useMemo)(()=>xo(X?.target,r,{canRun:k.canRun}),[X,r,k]);return(0,H.jsxs)("section",{ref:se,className:"gx-root","data-workbench-view":"git-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":N.kind,"data-session":a??"","data-testid":"git-explorer-view",children:[(0,H.jsxs)("header",{className:"gx-head",children:[(0,H.jsxs)("div",{className:"gx-head-main",children:[(0,H.jsx)("span",{className:"gx-head-icon","aria-hidden":"true",children:(0,H.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",children:[(0,H.jsx)("circle",{cx:"4.5",cy:"3.5",r:"1.7"}),(0,H.jsx)("circle",{cx:"4.5",cy:"12.5",r:"1.7"}),(0,H.jsx)("circle",{cx:"11.5",cy:"7",r:"1.7"}),(0,H.jsx)("path",{d:"M4.5 5.2v5.6M6.2 3.9h2.3a3 3 0 0 1 3 3v.1",strokeLinecap:"round"})]})}),he===void 0?(0,H.jsx)("span",{className:"gx-repo",title:r("view.title"),children:r("view.title")}):u===void 0?(0,H.jsx)("span",{className:"gx-repo",title:he.root,children:yt(he.root)}):(0,H.jsx)(u,{root:he.root}),We?.branch===null||We?.branch===void 0?null:(0,H.jsx)("span",{className:"gx-branch",children:We.branch}),We?.detached===!0?(0,H.jsx)("span",{className:"gx-chip",children:r("head.detached")}):null,We?.ahead!==void 0&&We.ahead>0?(0,H.jsx)("span",{className:"gx-chip",children:`${r("head.ahead")} ${String(We.ahead)}`}):null,We?.behind!==void 0&&We.behind>0?(0,H.jsx)("span",{className:"gx-chip",children:`${r("head.behind")} ${String(We.behind)}`}):null]}),(0,H.jsxs)("div",{className:"gx-head-meta",style:uc,children:[he===void 0?null:(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)("span",{children:[r("head.changes")," ",(0,H.jsx)("b",{children:Rt})]}),(0,H.jsxs)("span",{children:[r("head.commits")," ",(0,H.jsx)("b",{children:he.counts.commits})]}),(0,H.jsxs)("span",{children:[r("head.branches")," ",(0,H.jsx)("b",{children:he.counts.branches})]})]}),(0,H.jsx)("button",{type:"button",className:"gx-btn",title:r("head.refresh"),"aria-label":r("head.refresh"),disabled:N.kind==="loading",onClick:Ge,children:"\u21BB"})]})]}),a===void 0?(0,H.jsx)(jt,{title:r("state.noSession.title"),description:r("state.noSession.description")}):N.kind==="no-service"?(0,H.jsx)(jt,{title:r("state.noService.title"),description:r("state.noService.description")}):N.kind==="loading"?(0,H.jsx)("div",{className:"gx-skeleton","data-testid":"git-loading",children:r("state.loading")}):N.kind==="failed"?(0,H.jsx)(jt,{title:r("state.failed.title"),description:N.message,actionLabel:r("action.retry"),onAction:Ge}):N.kind==="ready"&&!N.snapshot.isRepository?(0,H.jsx)(jt,{title:r("state.notRepository.title"),description:r("state.notRepository.description"),actionLabel:r("action.retry"),onAction:Ge}):N.kind==="ready"?(0,H.jsxs)("div",{className:"gx-body","data-sidebar":Se?"collapsed":"open",style:Z===null?void 0:{"--gx-left-col":`${Z}px`},children:[Se?(0,H.jsx)("div",{className:"gx-sidebar-rail","data-testid":"gx-sidebar-rail",children:(0,H.jsx)("button",{type:"button",className:"gx-btn","data-testid":"gx-sidebar-expand",title:r("sidebar.expand"),"aria-label":r("sidebar.expand"),"aria-expanded":"false",onClick:Bn,children:"\xBB"})}):(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(Qr,{groups:kt,stats:Jt,t:r,onOpen:Gn,claimFocus:nt,onFocusClaimed:fi,memory:v.changes,actions:(0,H.jsx)("button",{type:"button",className:"gx-btn","data-testid":"gx-sidebar-collapse",title:r("sidebar.collapse"),"aria-label":r("sidebar.collapse"),"aria-expanded":"true",onClick:Bn,children:"\xAB"})}),(0,H.jsx)(pc,{width:Z,storage:A,t:r,onWidth:ve})]}),(0,H.jsxs)("div",{className:"gx-col",style:at===null?void 0:{"--gx-detail-h":`${String(at)}%`},children:[(0,H.jsx)(Io,{commits:W,graph:Si,selectedHash:K,headHash:N.snapshot.head?.hash??null,total:xe===void 0?N.snapshot.counts.commits:ct??W.length,hasMore:fe,loadingMore:F,loadError:M,searching:le,search:re,scope:{ref:xe,refs:N.snapshot.branches,onPick:Ti},t:r,onSelect:He,onLoadMore:Ai,onSearch:Mi,onCommitScope:Ei,workingTree:xe===void 0?St:void 0,onSelectUncommitted:()=>He(Te),onCommitMenu:pi,onRefMenu:gi,memory:v.history,...N.snapshot.counts.commits===0?{emptyTitle:r("state.emptyRepository.title"),emptyDescription:r("state.emptyRepository.description"),onRetry:Ge,retryLabel:r("action.retry")}:{}}),(0,H.jsx)(hc,{height:at,storage:A,t:r,onHeight:vt}),K===Te&&St!==void 0?(0,H.jsx)(no,{groups:St.groups,stats:St.stats,t:r,onOpen:Gn}):(0,H.jsx)(to,{sessionId:a,hash:K,remote:P,t:r,onSelect:He,onOpenFile:Li,...Wn===void 0?{}:{onCompareToHead:Wn},...On===void 0?{}:{onReviewCommit:On},refs:Fi,...p.inputActions===void 0?{}:{inputActions:p.inputActions},...z===void 0?{}:{phase:z},sourceAvailable:s?.()===!0,onReference:Hi})]})]}):null,S===null?null:(0,H.jsx)(An,{entries:Di,anchor:S.anchor,onSelect:wi,onClose:hi,returnFocus:vi}),X===null?null:(0,H.jsx)(An,{entries:zi,anchor:X.anchor,onSelect:yi,onClose:bi,returnFocus:xi}),y===null?null:(0,H.jsx)(zo,{state:y.state,anchor:y.anchor,branch:he?.head?.branch??null,t:r,onEdit:Ci,onSubmit:Ii,onClose:Ri,returnFocus:ki})]})}return h}var oi=["slots","locale","workbench","remote"];function ri(e){if(e===null||typeof e!="object")return!1;let t=e;return typeof t.snapshot=="function"&&typeof t.query=="function"&&typeof t.commit=="function"}function ii(e){return()=>{try{let n=e.remote?.gitExplorer;if(ri(n))return n}catch{}try{let n=e.get?.("remote.gitExplorer");if(ri(n))return n}catch{}let t=ai(e);return t===void 0?void 0:cr(t)}}function ai(e){let n=e.get?.("connection")?.rpc;if(!(n===void 0||typeof n.call!="function"))return(r,o,i)=>n.call("/api",`${rr}/${r}`,o,i)}function si(e){return t=>{let n=e.get?.("sessions"),r=e.get?.("conversation");if(n?.scope===void 0||r?.input?.for===void 0)return;let o;try{let u=n.scope(t);if(u===void 0)return;o=r.input.for(u)}catch{return}if(o==null)return;let i=o.insertReference,s=o.focus,c=o.notify;return{...typeof i=="function"?{insertReference:(u,d)=>i.call(o,u,d)}:{},...typeof s=="function"?{focus:()=>s.call(o)}:{},...typeof c=="function"?{notify:(u,d)=>c.call(o,u,d)}:{}}}}function ci(e){let t=()=>{try{let o=e.get?.("workspaces")?.list?.getSnapshot().items;return Array.isArray(o)?o:[]}catch{return[]}},n=r=>{let o=e.get?.("uiWorkspace");typeof o?.startSession=="function"&&o.startSession(r)};return{available:()=>xc(e),watch:li(e),list:t,startSession:n}}function li(e){let t=e.inject;return typeof t!="function"?()=>()=>{}:n=>{try{let r=t.call(e,["workspaces","uiWorkspace"],()=>(n(),()=>{}));if(r===void 0||typeof r.dispose!="function")return()=>{};let o=r.dispose.bind(r);return()=>{o()}}catch{return()=>{}}}}function xc(e){try{return typeof e.get?.("workspaces")?.list?.getSnapshot!="function"?!1:typeof e.get?.("uiWorkspace")?.startSession=="function"}catch{return!1}}var Yt;function di(e){let t=e.locale.bind(lt);Yt?.();let n=e.locale.register(lt,{zh:Vn,en:qn});Yt=n;let r=Fr(typeof document>"u"?void 0:document),o=Qn(e),i=ii(e),s=si(e),c=_r(e,()=>Or(e.workbench)),u=xr({store:lr(i),t});e.slots.inject(nn,()=>e.slots.register({name:nn,id:tr,order:30,locale:lt},u));let d=e.workbench;if(d!=null){let h=ci(e),p=ni({workbench:d,version:d.version,t,remote:i,reference:s,referenceSourceAvailable:()=>c.available,workspaces:h});e.slots.inject(tn,()=>e.slots.register({name:tn,id:Me,order:110,label:()=>t("tab.label"),locale:lt},p))}return()=>{r(),o(),c.dispose(),n(),Yt===n&&(Yt=void 0)}}var ui={groupChanges:ut,formatCommitDetail:Ht,createJump:It,computeWindow:Ft},mi={name:"dsh-git-explorer",inject:oi,apply:di,__test:ui},yc=mi;

    // Hand the loader's `require` to the module's `boot` export when the
    // package needs platform modules beyond the static externals.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
