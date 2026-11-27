window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var dn=Object.defineProperty;var Na=Object.getOwnPropertyDescriptor;var La=Object.getOwnPropertyNames;var Ia=Object.prototype.hasOwnProperty;var Ha=(e,t)=>{for(var n in t)dn(e,n,{get:t[n],enumerable:!0})},Fa=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of La(t))!Ia.call(e,o)&&o!==n&&dn(e,o,{get:()=>t[o],enumerable:!(r=Na(t,o))||r.enumerable});return e};var Da=e=>Fa(dn({},"__esModule",{value:!0}),e);var hl={};Ha(hl,{__test:()=>$i,apply:()=>_i,boot:()=>ml,clientPlugin:()=>Ki,createCompareStrings:()=>Fi,createReferenceResolver:()=>zi,createRemoteResolver:()=>Gi,createRpcCall:()=>Bi,createWorkspaceSwitch:()=>Oi,createWorkspaceWatch:()=>Wi,default:()=>fl,inject:()=>Di});module.exports=Da(hl);var mr={"compare.tabTitle":"\u5206\u652F\u5BF9\u6BD4","compare.repoFallback":"\u672A\u77E5\u4ED3\u5E93","compare.baseLabel":"base","compare.headLabel":"head","compare.swap":"\u4EA4\u6362","compare.refresh":"\u91CD\u65B0\u8BFB\u53D6","compare.tabCommits":"\u63D0\u4EA4","compare.tabFiles":"\u6587\u4EF6","compare.collapseSidebar":"\u6536\u8D77\u6E05\u5355","compare.expandSidebar":"\u5C55\u5F00\u6E05\u5355","compare.ahead":"\u9886\u5148 {count}","compare.behind":"\u843D\u540E {count}","compare.filesCount":"{count} \u6587\u4EF6","compare.commitsTruncated":"\u63D0\u4EA4\u5217\u8868\u5DF2\u622A\u65AD","compare.markBinary":"\u4E8C\u8FDB\u5236","compare.markUnknown":"\u672A\u77E5","compare.statusAdded":"\u65B0\u589E","compare.statusModified":"\u4FEE\u6539","compare.statusDeleted":"\u5220\u9664","compare.statusRenamed":"\u91CD\u547D\u540D","compare.statusCopied":"\u590D\u5236","compare.statusTypeChanged":"\u7C7B\u578B\u53D8\u66F4","compare.statusUnknown":"\u672A\u77E5","compare.loading":"\u52A0\u8F7D\u4E2D","compare.empty":"\u9009\u62E9\u4F1A\u8BDD\u540E\u52A0\u8F7D\u5BF9\u6BD4","compare.emptyHint":"\u5BF9\u6BD4\u89C6\u56FE\u4F1A\u5728\u8FD9\u91CC\u6309\u533A\u95F4\u94FA\u5F00\u4E24\u4E2A\u7AEF\u70B9\u4E4B\u95F4\u7684\u6539\u52A8\u3002","compare.noDifference":"\u4E24\u4E2A ref \u4E4B\u95F4\u6CA1\u6709\u5DEE\u5F02","compare.detailEmpty":"\u9009\u62E9\u5DE6\u4FA7\u4E00\u884C\u67E5\u770B\u8BE6\u60C5","compare.detailTruncated":"\u5DF2\u622A\u65AD","compare.detailBinary":"\u4E8C\u8FDB\u5236\u6587\u4EF6 {size}","compare.detailUnknownSize":"\u672A\u77E5\u5927\u5C0F","compare.commitHash":"\u63D0\u4EA4","compare.commitAuthor":"\u4F5C\u8005","compare.commitDate":"\u65E5\u671F","compare.commitSubject":"\u6807\u9898","compare.commitRefs":"\u5F15\u7528","compare.commitFiles":"\u6539\u52A8 {count} \u4E2A\u6587\u4EF6","compare.commitRoot":"\u521D\u59CB\u63D0\u4EA4\u6CA1\u6709\u7236\u63D0\u4EA4\uFF0C\u65E0\u6CD5\u663E\u793A\u5DEE\u5F02","compare.commitEmpty":"\u8FD9\u4E2A\u63D0\u4EA4\u6CA1\u6709\u6539\u52A8","compare.openInFiles":"\u5728\u6587\u4EF6\u9762\u677F\u6253\u5F00","compare.openInGit":"\u5728 Git \u9762\u677F\u6253\u5F00","compare.exit":"\u8FD4\u56DE\u5386\u53F2","compare.errorNotARepo":"\u8FD9\u4E2A\u76EE\u5F55\u4E0D\u662F git \u4ED3\u5E93","compare.errorInvalidRef":"\u8BE5 ref \u4E0D\u5B58\u5728","compare.errorNoMergeBase":"\u4E24\u4E2A ref \u6CA1\u6709\u5171\u540C\u7956\u5148","compare.errorNoSession":"\u4F1A\u8BDD\u6CA1\u6709\u5DE5\u4F5C\u533A","compare.errorTooLarge":"\u5185\u5BB9\u592A\u5927\uFF0C\u65E0\u6CD5\u5B8C\u6574\u8BFB\u53D6","compare.errorUnreadable":"\u8BFB\u53D6\u5931\u8D25","compare.errorBadRequest":"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u533A\u95F4","compare.errorUnknown":"\u8BFB\u53D6\u5BF9\u6BD4\u65F6\u51FA\u9519"},pr={"compare.tabTitle":"Branch Compare","compare.repoFallback":"Unknown repository","compare.baseLabel":"base","compare.headLabel":"head","compare.swap":"Swap","compare.refresh":"Refresh","compare.tabCommits":"Commits","compare.tabFiles":"Files","compare.collapseSidebar":"Collapse the list","compare.expandSidebar":"Expand the list","compare.ahead":"{count} ahead","compare.behind":"{count} behind","compare.filesCount":"{count} files","compare.commitsTruncated":"The commit list was truncated","compare.markBinary":"binary","compare.markUnknown":"unknown","compare.statusAdded":"added","compare.statusModified":"modified","compare.statusDeleted":"deleted","compare.statusRenamed":"renamed","compare.statusCopied":"copied","compare.statusTypeChanged":"type changed","compare.statusUnknown":"unknown","compare.loading":"Loading","compare.empty":"Select a session to load the comparison","compare.emptyHint":"The comparison view lays the changes between the two ends out here.","compare.noDifference":"These two refs have no difference","compare.detailEmpty":"Pick a row on the left to see its detail","compare.detailTruncated":"Truncated","compare.detailBinary":"Binary file, {size}","compare.detailUnknownSize":"size unknown","compare.commitHash":"Commit","compare.commitAuthor":"Author","compare.commitDate":"Date","compare.commitSubject":"Subject","compare.commitRefs":"Refs","compare.commitFiles":"{count} changed files","compare.commitRoot":"This is the root commit; there is no parent to diff against","compare.commitEmpty":"This commit changed no files","compare.openInFiles":"Open in the file panel","compare.openInGit":"Open in the Git panel","compare.exit":"Back to history","compare.errorNotARepo":"This directory is not a git repository","compare.errorInvalidRef":"That ref does not exist","compare.errorNoMergeBase":"These two refs share no commit","compare.errorNoSession":"This session has no workspace","compare.errorTooLarge":"The content is too large to read in full","compare.errorUnreadable":"The read failed","compare.errorBadRequest":"That range cannot be read","compare.errorUnknown":"Something went wrong reading the comparison"};var fr={"tab.label":"Git","view.title":"Git","mode.label":"\u9762\u677F\u6A21\u5F0F","mode.history":"\u5386\u53F2","mode.compare":"\u5BF9\u6BD4","mode.loadFailed":"\u5BF9\u6BD4\u9762\u52A0\u8F7D\u5931\u8D25","head.refresh":"\u5237\u65B0","head.changes":"\u53D8\u66F4","head.commits":"\u63D0\u4EA4","head.branches":"\u5206\u652F","head.detached":"\u6E38\u79BB HEAD","head.ahead":"\u9886\u5148","head.behind":"\u843D\u540E","workspace.title":"\u5207\u6362\u5DE5\u4F5C\u533A","workspace.search":"\u641C\u7D22\u5DE5\u4F5C\u533A","workspace.empty":"\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u533A","workspace.none":"\u8FD8\u6CA1\u6709\u6CE8\u518C\u5DE5\u4F5C\u533A","workspace.failed":"\u5207\u6362\u5DE5\u4F5C\u533A\u5931\u8D25","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0CGit \u9762\u677F\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"Git \u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5BBF\u4E3B\u6CA1\u6709\u6302\u8F7D gitExplorer \u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4 dsh-git-explorer \u7684 host \u534A\u5DF2\u52A0\u8F7D\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u4ED3\u5E93\u2026","state.failed.title":"\u8BFB\u53D6\u4ED3\u5E93\u5931\u8D25","state.notRepository.title":"\u5F53\u524D\u76EE\u5F55\u4E0D\u662F Git \u4ED3\u5E93","state.notRepository.description":"\u5728\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u521D\u59CB\u5316\u4ED3\u5E93\u540E\uFF0C\u70B9\u51FB\u91CD\u8BD5\u3002","state.emptyRepository.title":"\u7A7A\u4ED3\u5E93","state.emptyRepository.description":"\u4ED3\u5E93\u91CC\u8FD8\u6CA1\u6709\u63D0\u4EA4\uFF0C\u6682\u5B58\u6587\u4EF6\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","action.retry":"\u91CD\u8BD5","branch.title":"\u5207\u6362\u5206\u652F","branch.loading":"\u52A0\u8F7D\u4E2D","branch.empty":"\u8FD8\u6CA1\u6709\u672C\u5730\u5206\u652F","branch.unborn":"\u7A7A\u4ED3\u5E93","branch.current":"\u5F53\u524D","branch.worktree":"\u5DF2\u5728\u5176\u4ED6\u5DE5\u4F5C\u6811\u68C0\u51FA","branch.taken":"\u5176\u4ED6\u5DE5\u4F5C\u6811","branch.search":"\u641C\u7D22\u5206\u652F","branch.scope":"\u5207\u6362\u4F5C\u7528\u4E8E","branch.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","branch.worktreePrefix":"\u5DE5\u4F5C\u533A","branch.worktreeSep":"\uFF0C","branch.worktreeClean":"\u5DE5\u4F5C\u533A\u5E72\u51C0","branch.worktreeDirty":"\u5DE5\u4F5C\u533A\u6709\u672A\u63D0\u4EA4\u6539\u52A8","branch.worktreeFile":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeFiles":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeUntracked":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.worktreeUntrackedFiles":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.divergePrefix":"\u76F8\u5BF9","branch.divergeBehind":"\u843D\u540E","branch.divergeAhead":"\u9886\u5148","branch.divergeCommit":"\u4E2A\u63D0\u4EA4","branch.divergeChanges":"\u6539\u52A8","branch.divergeLine":"\u884C","branch.divergeSync":"\u5DF2\u540C\u6B65","branch.stashConflict":"\u6539\u52A8\u5DF2\u4FDD\u5B58\u5728 stash\uFF0C\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","branch.switchFailed":"\u5207\u6362\u5206\u652F\u5931\u8D25","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5DE6\u680F\u5BBD\u5EA6","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","sidebar.collapse":"\u6536\u8D77\u53D8\u66F4\u680F","sidebar.expand":"\u5C55\u5F00\u53D8\u66F4\u680F","detail.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u63D0\u4EA4\u8BE6\u60C5\u9AD8\u5EA6","detail.resizeHint":"\u62D6\u62FD\u6216 \u2191/\u2193 \u8C03\u6574\u9AD8\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","changes.title":"\u53D8\u66F4","changes.empty":"\u5DE5\u4F5C\u533A\u5E72\u51C0","changes.root":"\u6839\u76EE\u5F55","changes.jump":"\u5728\u6587\u4EF6\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00","changes.directory":"\u76EE\u5F55","changes.staged":"\u5DF2\u6682\u5B58","changes.filter":"\u8FC7\u6EE4\u6587\u4EF6","changes.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6","file.menu.open":"\u6253\u5F00\u5DE5\u4F5C\u533A\u6587\u4EF6","file.menu.copyPath":"\u590D\u5236\u8DEF\u5F84","file.menu.reference":"\u5F15\u7528\u5230\u8F93\u5165\u6846","file.menu.reference.noComposer":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","file.notice.copyFailed":"\u590D\u5236\u5931\u8D25","file.notice.referenceFailed":"\u65E0\u6CD5\u5199\u5165\u8F93\u5165\u6846","status.added":"\u65B0\u589E","status.modified":"\u4FEE\u6539","status.deleted":"\u5220\u9664","status.renamed":"\u91CD\u547D\u540D","status.copied":"\u590D\u5236","status.typechange":"\u7C7B\u578B\u53D8\u66F4","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u51B2\u7A81","history.title":"\u5386\u53F2","history.empty":"\u8FD8\u6CA1\u6709\u63D0\u4EA4","history.loading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u2026","history.loadMore":"\u52A0\u8F7D\u66F4\u591A","history.noMore":"\u5DF2\u5230\u672B\u5C3E","history.loaded":"\u5DF2\u52A0\u8F7D","history.total":"\u5171","history.detailLoading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u2026","history.search":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F","history.searchHint":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F\uFF1B\u8F93\u5165 branch:<\u5206\u652F> \u53EF\u53EA\u9884\u89C8\u8BE5\u5206\u652F","history.scope.all":"\u6240\u6709\u5206\u652F","history.scope.title":"\u9884\u89C8\u8303\u56F4","history.scope.triggerAll":"\u9884\u89C8\u6240\u6709\u5206\u652F","history.scope.hint":"\u53EA\u5207\u6362\u5386\u53F2\u5217\u8868\uFF0C\u4E0D\u6539\u52A8\u5DE5\u4F5C\u533A","history.scope.local":"\u672C\u5730\u5206\u652F","history.scope.remote":"\u8FDC\u7AEF\u5206\u652F","history.scope.tags":"\u6807\u7B7E","history.scope.search":"\u7B5B\u9009\u5206\u652F\u6216\u6807\u7B7E","history.scope.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","history.scope.empty":"\u8FD8\u6CA1\u6709\u5206\u652F","history.scope.current":"\u5F53\u524D","history.searching":"\u6B63\u5728\u641C\u7D22\u2026","history.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4EA4","history.col.graph":"\u56FE\u8868","history.col.subject":"\u63CF\u8FF0","history.col.time":"\u65E5\u671F","history.col.author":"\u4F5C\u8005","history.col.hash":"\u63D0\u4EA4","history.col.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5217\u5BBD","history.col.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5217\u5BBD\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","commit.menu.copyHash":"\u590D\u5236\u63D0\u4EA4\u54C8\u5E0C","commit.menu.copySubject":"\u590D\u5236\u63D0\u4EA4\u63CF\u8FF0","commit.menu.checkout":"\u68C0\u51FA\u6B64\u63D0\u4EA4","commit.menu.addTag":"\u65B0\u5EFA\u6807\u7B7E","commit.menu.createBranch":"\u65B0\u5EFA\u5206\u652F","commit.menu.cherryPick":"\u62E3\u9009\u6B64\u63D0\u4EA4","commit.menu.revert":"\u56DE\u9000\u6B64\u63D0\u4EA4","commit.menu.merge":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.menu.rebase":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.menu.reset":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.menu.disabled.hash":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","ref.menu.checkoutTag":"\u68C0\u51FA\u6B64\u6807\u7B7E","ref.menu.deleteTag":"\u5220\u9664\u6807\u7B7E\u2026","ref.menu.copyTag":"\u590D\u5236\u6807\u7B7E\u540D","ref.menu.checkoutBranch":"\u68C0\u51FA\u6B64\u5206\u652F","ref.menu.renameBranch":"\u91CD\u547D\u540D\u5206\u652F\u2026","ref.menu.deleteBranch":"\u5220\u9664\u5206\u652F\u2026","ref.menu.copyBranch":"\u590D\u5236\u5206\u652F\u540D","ref.menu.copyRemote":"\u590D\u5236\u8FDC\u7A0B\u5206\u652F\u540D","ref.menu.disabled.nextSlice":"\u5BBF\u4E3B\u80FD\u529B\u5C1A\u672A\u786E\u8BA4","ref.menu.disabled.currentBranch":"\u5DF2\u7ECF\u5728\u5F53\u524D\u5206\u652F","ref.menu.disabled.noHost":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","ref.menu.disabled.deleteCurrent":"\u4E0D\u80FD\u5220\u9664\u6B63\u5728\u68C0\u51FA\u7684\u5206\u652F","commit.action.addTag.title":"\u65B0\u5EFA\u6807\u7B7E","commit.action.createBranch.title":"\u65B0\u5EFA\u5206\u652F","commit.action.createBranch.hint":"\u53EA\u521B\u5EFA\u5F15\u7528\uFF0C\u4E0D\u4F1A\u5207\u6362\u5F53\u524D\u5DE5\u4F5C\u533A","commit.action.createBranch.checkout":"\u540C\u65F6\u68C0\u51FA","commit.action.createBranch.checkoutHint":"\u521B\u5EFA\u5206\u652F\u540E\u7ACB\u5373\u5207\u6362\u8FC7\u53BB\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.createBranch.submitCheckedOut":"\u65B0\u5EFA\u5E76\u68C0\u51FA","commit.action.checkout.title":"\u68C0\u51FA\u63D0\u4EA4","commit.action.checkout.hint":"\u8FDB\u5165\u6E38\u79BB HEAD\uFF0C\u4E0D\u521B\u5EFA\u5206\u652F\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.checkout.submit":"\u68C0\u51FA","commit.action.checkout.submitting":"\u68C0\u51FA\u4E2D\u2026","commit.action.cherryPick.title":"\u62E3\u9009\u63D0\u4EA4","commit.action.cherryPick.hint":"\u628A\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u5E94\u7528\u4E3A\u5F53\u524D\u5206\u652F\u7684\u65B0\u63D0\u4EA4\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.cherryPick.submit":"\u62E3\u9009","commit.action.cherryPick.submitting":"\u62E3\u9009\u4E2D\u2026","commit.action.revert.title":"\u56DE\u9000\u63D0\u4EA4","commit.action.revert.hint":"\u751F\u6210\u4E00\u4E2A\u53CD\u5411\u63D0\u4EA4\u6765\u62B5\u6D88\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.revert.submit":"\u56DE\u9000","commit.action.revert.submitting":"\u56DE\u9000\u4E2D\u2026","commit.action.merge.title":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.action.merge.hint":"\u628A\u6B64\u63D0\u4EA4\u5408\u5165\u5F53\u524D\u5206\u652F\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.merge.noFastForward":"\u5373\u4F7F\u53EF\u4EE5\u5FEB\u8FDB\u4E5F\u751F\u6210\u5408\u5E76\u63D0\u4EA4\uFF08--no-ff\uFF09","commit.action.merge.submit":"\u5408\u5165","commit.action.merge.submitting":"\u5408\u5165\u4E2D\u2026","commit.action.rebase.title":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.action.rebase.hint":"\u4F1A\u6539\u5199\u5F53\u524D\u5206\u652F\u5386\u53F2\uFF1A\u672C\u5206\u652F\u7684\u63D0\u4EA4\u4F1A\u9010\u4E2A\u91CD\u653E\u5230\u6B64\u63D0\u4EA4\u4E4B\u4E0A\uFF0C\u54C8\u5E0C\u5168\u90E8\u6539\u53D8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.rebase.submit":"\u53D8\u57FA","commit.action.rebase.submitting":"\u53D8\u57FA\u4E2D\u2026","commit.action.reset.title":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.action.reset.hint":"\u628A\u5F53\u524D\u5206\u652F\u6307\u5411\u8FD9\u4E2A\u63D0\u4EA4\u3002\u4E0D\u81EA\u52A8\u6682\u5B58\uFF0C\u4E5F\u4E0D\u6E05\u7406\u5DE5\u4F5C\u533A\uFF1B\u6E38\u79BB HEAD \u4E0A\u4E0D\u53EF\u7528\u3002","commit.action.reset.mode":"\u6A21\u5F0F","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF1B\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u539F\u6837\u4FDD\u7559\uFF0C\u539F\u6765\u7684\u6539\u52A8\u4ECD\u7559\u5728\u6682\u5B58\u533A\u3002","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF0C\u7D22\u5F15\u91CD\u7F6E\u4E3A\u76EE\u6807\u7684\u6811\uFF1B\u5DE5\u4F5C\u533A\u6587\u4EF6\u4E0D\u52A8\uFF0C\u539F\u6539\u52A8\u53D8\u56DE\u672A\u6682\u5B58\u3002","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD\u3001\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u90FD\u6362\u6210\u76EE\u6807\u7684\u6811\uFF0C\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u88AB\u4E22\u5F03\uFF1B\u76EE\u6807\u6811\u91CC\u5DF2\u6210\u53D7\u8DDF\u8E2A\u6587\u4EF6\u7684\u540C\u540D\u672A\u8DDF\u8E2A\u6587\u4EF6\u4E5F\u4F1A\u88AB\u8986\u76D6\u3002","commit.action.reset.detached":"\u6E38\u79BB HEAD \u4E0A\u6CA1\u6709\u53EF\u79FB\u52A8\u7684\u5206\u652F\uFF0C\u8BF7\u5148\u68C0\u51FA\u672C\u5730\u5206\u652F\u3002","commit.action.reset.branchLabel":"\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u786E\u8BA4","commit.action.reset.branchHint":"Hard \u4F1A\u4E22\u5F03\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u7684\u6539\u52A8\uFF0C\u8BF7\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u540E\u624D\u4F1A\u6267\u884C\u3002","commit.action.reset.submit":"\u91CD\u7F6E","commit.action.reset.submitting":"\u91CD\u7F6E\u4E2D\u2026","commit.action.noop":"\u5F53\u524D\u5206\u652F\u5DF2\u7ECF\u5305\u542B\u8FD9\u4E2A\u63D0\u4EA4\uFF0CHEAD \u6CA1\u6709\u53D8\u5316","commit.action.mainline":"\u4E3B\u7EBF\u7236","commit.action.mainlinePlaceholder":"\u8BF7\u9009\u62E9\u4E3B\u7EBF\u7236","commit.action.conflict":"\u52A8\u4F5C\u505C\u5728\u51B2\u7A81\uFF0C\u5DE5\u4F5C\u533A\u4FDD\u7559\u4E86\u672A\u5408\u5E76\u6587\u4EF6\uFF0C\u8BF7\u89E3\u51B3\u540E\u81EA\u884C\u7EE7\u7EED\u6216\u4E2D\u6B62","commit.action.empty":"\u6CA1\u6709\u53EF\u63D0\u4EA4\u7684\u6539\u52A8\uFF0C\u8FD9\u4E2A\u63D0\u4EA4\u5DF2\u8DF3\u8FC7","commit.action.stashConflict":"\u52A8\u4F5C\u5DF2\u5B8C\u6210\uFF0C\u4F46\u6539\u52A8\u4ECD\u7559\u5728 stash\uFF1A\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","commit.action.name":"\u540D\u79F0","commit.action.namePlaceholder.tag":"\u4F8B\u5982 v1.0.0","commit.action.namePlaceholder.branch":"\u4F8B\u5982 feat/login","commit.action.tagKind":"\u7C7B\u578B","commit.action.lightweight":"\u8F7B\u91CF","commit.action.annotated":"\u9644\u6CE8","commit.action.message":"\u8BF4\u660E","commit.action.submit":"\u521B\u5EFA","commit.action.submitting":"\u521B\u5EFA\u4E2D\u2026","commit.action.cancel":"\u53D6\u6D88","commit.action.error.hashIncomplete":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.error.nameRequired":"\u8BF7\u586B\u5199\u540D\u79F0","commit.action.error.nameShape":"\u540D\u79F0\u4E0D\u80FD\u542B\u7A7A\u683C\u3001\u4E0D\u80FD\u4EE5 - \u5F00\u5934\uFF0C\u4E5F\u4E0D\u80FD\u662F\u54C8\u5E0C\u6216\u4FEE\u8BA2\u8868\u8FBE\u5F0F","commit.action.error.nameRefs":"\u540D\u79F0\u4E0D\u80FD\u4EE5 refs/ \u5F00\u5934","commit.action.error.messageRequired":"\u9644\u6CE8\u6807\u7B7E\u9700\u8981\u586B\u5199\u8BF4\u660E","commit.action.error.mainlineRequired":"\u5FC5\u987B\u5148\u9009\u62E9\u4E3B\u7EBF\u7236\u624D\u80FD\u91CD\u653E\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4","commit.action.error.mainlineRange":"\u4E3B\u7EBF\u7236\u5FC5\u987B\u662F\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4\u771F\u5B9E\u5B58\u5728\u7684\u7236","commit.action.error.branchConfirm":"Hard \u9700\u8981\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u624D\u80FD\u6267\u884C","commit.action.error.branchMismatch":"\u8F93\u5165\u7684\u540D\u79F0\u4E0E\u5F53\u524D\u5206\u652F\u4E0D\u4E00\u81F4","commit.action.error.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","commit.action.error.sessionChanged":"\u4F1A\u8BDD\u5DF2\u5207\u6362\uFF0C\u8FD9\u6B21\u64CD\u4F5C\u5DF2\u53D6\u6D88\uFF1B\u8BF7\u5728\u65B0\u4F1A\u8BDD\u91CC\u91CD\u65B0\u6253\u5F00\u83DC\u5355","commit.action.error.branchCurrent":"\u4E0D\u80FD\u5220\u9664\u6B63\u5728\u68C0\u51FA\u7684\u5206\u652F","commit.action.error.refMissing":"\u627E\u4E0D\u5230\u8981\u64CD\u4F5C\u7684\u5F15\u7528\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5","ref.action.deleteTag.title":"\u5220\u9664\u6807\u7B7E","ref.action.deleteTag.hint":"\u5220\u9664\u540E\u8FD9\u4E2A\u6807\u7B7E\u540D\u5728\u672C\u4ED3\u5E93\u5C31\u4E0D\u5B58\u5728\u4E86\uFF1B\u5DF2\u7ECF\u63A8\u9001\u5230\u8FDC\u7AEF\u7684\u6807\u7B7E\u4E0D\u53D7\u5F71\u54CD\uFF0C\u9700\u8981\u53E6\u884C\u5220\u9664\u3002","ref.action.deleteTag.submit":"\u5220\u9664\u6807\u7B7E","ref.action.deleteTag.submitting":"\u5220\u9664\u4E2D\u2026","ref.action.renameBranch.title":"\u91CD\u547D\u540D\u5206\u652F","ref.action.renameBranch.hint":"\u53EA\u6539\u672C\u5730\u5206\u652F\u540D\uFF0C\u63D0\u4EA4\u4E0E\u5DE5\u4F5C\u533A\u90FD\u4E0D\u52A8\u3002","ref.action.renameBranch.label":"\u65B0\u540D\u79F0","ref.action.renameBranch.placeholder":"\u4F8B\u5982 feat/login","ref.action.renameBranch.submit":"\u91CD\u547D\u540D","ref.action.renameBranch.submitting":"\u91CD\u547D\u540D\u4E2D\u2026","ref.action.deleteBranch.title":"\u5220\u9664\u5206\u652F","ref.action.deleteBranch.hint":"\u53EA\u5220\u6389\u5206\u652F\u540D\u3002\u5206\u652F\u4E0A\u6709\u8FD8\u6CA1\u5E76\u5165\u5F53\u524D\u5206\u652F\u6216\u4E0A\u6E38\u7684\u63D0\u4EA4\u65F6\uFF0CGit \u4F1A\u62D2\u7EDD\u5220\u9664\uFF1B\u5DF2\u5E76\u5165\u7684\u63D0\u4EA4\u4ECD\u80FD\u4ECE\u522B\u7684\u5206\u652F\u627E\u56DE\u3002","ref.action.deleteBranch.submit":"\u5220\u9664\u5206\u652F","ref.action.deleteBranch.submitting":"\u5220\u9664\u4E2D\u2026","uncommitted.title":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.label":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.hint":"\u67E5\u770B\u5DE5\u4F5C\u533A\u53D8\u66F4","uncommitted.files":"\u4E2A\u6587\u4EF6","detail.title":"\u63D0\u4EA4\u8BE6\u60C5","detail.parents":"\u7236\u63D0\u4EA4","detail.noParents":"\u6839\u63D0\u4EA4","detail.files":"\u53D8\u66F4\u6587\u4EF6","detail.noFiles":"\u6CA1\u6709\u6587\u4EF6\u53D8\u66F4","detail.body":"\u63D0\u4EA4\u8BF4\u660E","detail.failed":"\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u5931\u8D25","detail.empty":"\u9009\u62E9\u4E00\u4E2A\u63D0\u4EA4\u67E5\u770B\u8BE6\u60C5","compare.action":"\u4E0E HEAD \u5BF9\u6BD4","compare.hint":"\u5728\u672C\u9762\u677F\u91CC\u5BF9\u6BD4\u8FD9\u4E2A\u63D0\u4EA4\u4E0E HEAD","review.action":"\u8BC4\u5BA1","review.hint":"\u8BC4\u5BA1\u6B64\u63D0\u4EA4\u7684\u6539\u52A8","reference.action":"\u5F15\u7528","reference.hint":"\u628A\u8FD9\u4E2A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","reference.disabled.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","reference.disabled.noComposer":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","reference.disabled.busy":"\u8F93\u5165\u6846\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u8BD5","reference.disabled.noSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","reference.failed":"\u65E0\u6CD5\u628A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","preview.revision":"\u8BE5\u63D0\u4EA4\u65F6\u7684\u7248\u672C","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u8BE5\u63D0\u4EA4\u7684\u7248\u672C\u2026","preview.unavailable":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u6587\u4EF6\u9884\u89C8","preview.binary":"\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.submodule":"\u5B50\u6A21\u5757\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.tooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u9884\u89C8","preview.notFound":"\u8BE5\u63D0\u4EA4\u4E2D\u627E\u4E0D\u5230\u6B64\u6587\u4EF6","preview.deleted":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.truncated":"\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 40 \u884C","preview.empty":"\uFF08\u7A7A\u6587\u4EF6\uFF09",...mr},hr={"tab.label":"Git","view.title":"Git","mode.label":"Panel mode","mode.history":"History","mode.compare":"Compare","mode.loadFailed":"The comparison surface failed to load","head.refresh":"Refresh","head.changes":"Changes","head.commits":"Commits","head.branches":"Branches","head.detached":"detached HEAD","head.ahead":"ahead","head.behind":"behind","workspace.title":"Switch workspace","workspace.search":"Search workspaces","workspace.empty":"No matching workspace","workspace.none":"No workspace registered yet","workspace.failed":"Could not switch workspace","state.noSession.title":"Select a conversation first","state.noSession.description":"The Git panel opens here once a conversation is selected.","state.noService.title":"Git service unavailable","state.noService.description":"The host did not mount the gitExplorer service. Check that the dsh-git-explorer host half is loaded.","state.loading":"Reading repository\u2026","state.failed.title":"Could not read the repository","state.notRepository.title":"This directory is not a Git repository","state.notRepository.description":"Initialize a repository in the session working directory, then retry.","state.emptyRepository.title":"Empty repository","state.emptyRepository.description":"There are no commits yet. Staged files will show up here.","action.retry":"Retry","branch.title":"Switch branch","branch.loading":"Loading","branch.empty":"No local branches","branch.unborn":"Empty repository","branch.current":"current","branch.worktree":"Checked out in another worktree","branch.taken":"Other worktree","branch.search":"Search branches","branch.scope":"Switch applies to","branch.noMatch":"No matching branch","branch.worktreePrefix":"Working tree","branch.worktreeSep":", ","branch.worktreeClean":"Working tree clean","branch.worktreeDirty":"Uncommitted changes in the working tree","branch.worktreeFile":"file changed","branch.worktreeFiles":"files changed","branch.worktreeUntracked":"untracked file","branch.worktreeUntrackedFiles":"untracked files","branch.divergePrefix":"vs","branch.divergeBehind":"behind","branch.divergeAhead":"ahead","branch.divergeCommit":"commits","branch.divergeChanges":"diff","branch.divergeLine":"lines","branch.divergeSync":"up to date","branch.stashConflict":"Changes are kept in the stash; applying them back hit a conflict","branch.switchFailed":"Could not switch branch","pane.resize":"Drag or use arrow keys to resize the left column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","sidebar.collapse":"Collapse the changes column","sidebar.expand":"Expand the changes column","detail.resize":"Drag or use arrow keys to resize the commit detail","detail.resizeHint":"Drag or \u2191/\u2193 to resize; double-click or Delete to reset","changes.title":"Changes","changes.empty":"Working tree clean","changes.root":"root","changes.jump":"Open in file explorer","changes.directory":"Directory","changes.staged":"Staged","changes.filter":"Filter files","changes.noMatch":"No matching file","file.menu.open":"Open workspace file","file.menu.copyPath":"Copy path","file.menu.reference":"Reference in composer","file.menu.reference.noComposer":"This host has no composer to insert into","file.notice.copyFailed":"Copy failed","file.notice.referenceFailed":"Could not insert into the composer","status.added":"Added","status.modified":"Modified","status.deleted":"Deleted","status.renamed":"Renamed","status.copied":"Copied","status.typechange":"Type changed","status.untracked":"Untracked","status.conflicted":"Conflicted","history.title":"History","history.empty":"No commits yet","history.loading":"Loading commits\u2026","history.loadMore":"Load more","history.noMore":"End of history","history.loaded":"Loaded","history.total":"of","history.detailLoading":"Loading commit\u2026","history.search":"Search commit messages","history.searchHint":"Search commit messages; type branch:<name> to preview one branch","history.scope.all":"All branches","history.scope.title":"Preview scope","history.scope.triggerAll":"Preview every branch","history.scope.hint":"Switches this list only; the worktree is left alone","history.scope.local":"Local branches","history.scope.remote":"Remote branches","history.scope.tags":"Tags","history.scope.search":"Filter branches and tags","history.scope.noMatch":"No matching branch","history.scope.empty":"No branches yet","history.scope.current":"current","history.searching":"Searching\u2026","history.noMatch":"No matching commit","history.col.graph":"Graph","history.col.subject":"Subject","history.col.time":"Date","history.col.author":"Author","history.col.hash":"Commit","history.col.resize":"Drag or use arrow keys to resize the column","history.col.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","commit.menu.copyHash":"Copy commit hash","commit.menu.copySubject":"Copy commit subject","commit.menu.checkout":"Check out this commit","commit.menu.addTag":"New tag","commit.menu.createBranch":"New branch","commit.menu.cherryPick":"Cherry-pick this commit","commit.menu.revert":"Revert this commit","commit.menu.merge":"Merge into current branch","commit.menu.rebase":"Rebase current branch on this commit","commit.menu.reset":"Reset current branch to this commit","commit.menu.disabled.hash":"Incomplete commit hash","ref.menu.checkoutTag":"Check out this tag","ref.menu.deleteTag":"Delete tag\u2026","ref.menu.copyTag":"Copy tag name","ref.menu.checkoutBranch":"Check out this branch","ref.menu.renameBranch":"Rename branch\u2026","ref.menu.deleteBranch":"Delete branch\u2026","ref.menu.copyBranch":"Copy branch name","ref.menu.copyRemote":"Copy remote branch name","ref.menu.disabled.nextSlice":"Host capability not confirmed yet","ref.menu.disabled.currentBranch":"Already on this branch","ref.menu.disabled.noHost":"This host does not support write actions","ref.menu.disabled.deleteCurrent":"Cannot delete the branch that is checked out","commit.action.addTag.title":"New tag","commit.action.createBranch.title":"New branch","commit.action.createBranch.hint":"Creates the ref only; the working tree stays where it is","commit.action.createBranch.checkout":"Check out too","commit.action.createBranch.checkoutHint":"Switches to the new branch right away; uncommitted changes are stashed and restored","commit.action.createBranch.submitCheckedOut":"Create and check out","commit.action.checkout.title":"Check out commit","commit.action.checkout.hint":"Detaches HEAD without creating a branch; uncommitted changes are stashed and restored","commit.action.checkout.submit":"Check out","commit.action.checkout.submitting":"Checking out\u2026","commit.action.cherryPick.title":"Cherry-pick commit","commit.action.cherryPick.hint":"Applies this commit's change as a new commit on the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.cherryPick.submit":"Cherry-pick","commit.action.cherryPick.submitting":"Cherry-picking\u2026","commit.action.revert.title":"Revert commit","commit.action.revert.hint":"Creates an inverse commit that cancels this commit's change. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.revert.submit":"Revert","commit.action.revert.submitting":"Reverting\u2026","commit.action.merge.title":"Merge into current branch","commit.action.merge.hint":"Merges this commit into the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.merge.noFastForward":"Create a merge commit even when a fast-forward is possible (--no-ff)","commit.action.merge.submit":"Merge","commit.action.merge.submitting":"Merging\u2026","commit.action.rebase.title":"Rebase current branch on this commit","commit.action.rebase.hint":"Rewrites the current branch's history: its commits are replayed on top of this one and every hash changes. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.rebase.submit":"Rebase","commit.action.rebase.submitting":"Rebasing\u2026","commit.action.reset.title":"Reset current branch to this commit","commit.action.reset.hint":"Points the current branch at this commit. Nothing is stashed and the worktree is not cleaned; unavailable on a detached HEAD.","commit.action.reset.mode":"Mode","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD moves to the target; the index and the worktree stay as they are, so the earlier changes remain staged.","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD moves and the index is reset to the target tree; worktree files stay untouched and the earlier changes become unstaged.","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD, the index and the worktree all become the target tree; uncommitted work is discarded, and an untracked file that the target tree tracks is overwritten.","commit.action.reset.detached":"A detached HEAD has no branch to move; check out a local branch first.","commit.action.reset.branchLabel":"Type the current branch name to confirm","commit.action.reset.branchHint":"Hard discards the index and worktree changes; it runs only after the current branch name is typed in.","commit.action.reset.submit":"Reset","commit.action.reset.submitting":"Resetting\u2026","commit.action.noop":"The current branch already contains this commit; HEAD did not move","commit.action.mainline":"Mainline parent","commit.action.mainlinePlaceholder":"Choose the mainline parent","commit.action.conflict":"Stopped on a conflict; the unmerged files stay in the working tree. Resolve them and continue or abort yourself","commit.action.empty":"Nothing to commit; this commit was skipped","commit.action.stashConflict":"The action ran, but the changes stayed in the stash: applying them back hit a conflict","commit.action.name":"Name","commit.action.namePlaceholder.tag":"e.g. v1.0.0","commit.action.namePlaceholder.branch":"e.g. feat/login","commit.action.tagKind":"Kind","commit.action.lightweight":"Lightweight","commit.action.annotated":"Annotated","commit.action.message":"Message","commit.action.submit":"Create","commit.action.submitting":"Creating\u2026","commit.action.cancel":"Cancel","commit.action.error.hashIncomplete":"The commit hash is incomplete","commit.action.error.nameRequired":"Enter a name","commit.action.error.nameShape":"A name cannot contain spaces, start with a dash, or be a hash or revision","commit.action.error.nameRefs":"A name cannot start with refs/","commit.action.error.messageRequired":"An annotated tag needs a message","commit.action.error.mainlineRequired":"Choose a mainline parent before replaying this merge commit","commit.action.error.mainlineRange":"The mainline parent must be a real parent of this merge commit","commit.action.error.branchConfirm":"A hard reset needs the current branch name typed in","commit.action.error.branchMismatch":"The typed name does not match the current branch","commit.action.error.noService":"This host does not support write actions","commit.action.error.sessionChanged":"The conversation changed, so this action was cancelled; reopen the menu in the new one","commit.action.error.branchCurrent":"Cannot delete the branch that is checked out","commit.action.error.refMissing":"That ref could not be found; refresh and try again","ref.action.deleteTag.title":"Delete tag","ref.action.deleteTag.hint":"The tag name disappears from this repository. Tags already pushed to a remote are not touched; delete those separately.","ref.action.deleteTag.submit":"Delete tag","ref.action.deleteTag.submitting":"Deleting\u2026","ref.action.renameBranch.title":"Rename branch","ref.action.renameBranch.hint":"Changes the local branch name only; commits and the working tree stay as they are.","ref.action.renameBranch.label":"New name","ref.action.renameBranch.placeholder":"e.g. feat/login","ref.action.renameBranch.submit":"Rename","ref.action.renameBranch.submitting":"Renaming\u2026","ref.action.deleteBranch.title":"Delete branch","ref.action.deleteBranch.hint":"Removes the branch name only. Git refuses a branch with commits that are not merged into the current branch or its upstream; merged commits stay reachable from elsewhere.","ref.action.deleteBranch.submit":"Delete branch","ref.action.deleteBranch.submitting":"Deleting\u2026","uncommitted.title":"Uncommitted Changes","uncommitted.label":"Uncommitted changes","uncommitted.hint":"View working tree changes","uncommitted.files":"files","detail.title":"Commit","detail.parents":"Parents","detail.noParents":"Root commit","detail.files":"Changed files","detail.noFiles":"No file changes","detail.body":"Message","detail.failed":"Could not load the commit","detail.empty":"Select a commit to see its detail","compare.action":"Compare to HEAD","compare.hint":"Compare this commit against HEAD in this panel","review.action":"Review","review.hint":"Review this commit's changes","reference.action":"Reference","reference.hint":"Insert this commit into the composer","reference.disabled.noSession":"No session to insert into","reference.disabled.noComposer":"This host has no composer to insert into","reference.disabled.busy":"The composer is sending; try again in a moment","reference.disabled.noSource":"The reference source is not registered, so the chip could not be sent","reference.failed":"Could not insert the commit into the composer","preview.revision":"version at this commit","preview.loading":"Reading this commit's version\u2026","preview.unavailable":"Preview unavailable","preview.noService":"This host does not provide file previews","preview.binary":"Binary file, no preview","preview.submodule":"Submodule, no preview","preview.tooLarge":"File too large to preview","preview.notFound":"File not found in this commit","preview.deleted":"This commit deleted the file; showing the first parent","preview.truncated":"Truncated to the first 40 lines","preview.empty":"(empty file)",...pr};var xr=require("react"),vr=14,Ga="--dsh-content-font-size",gr=vr;function Ba(e,t){return Math.max(e,Math.round(e*t/vr))}function za(e,t){if(e===void 0)return t;let n=Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:t}function wr(){return typeof document>"u"||document.body===null?gr:za(document.body.style.getPropertyValue(Ga),gr)}var un=wr(),mn=new Set;function br(){return un}function Oa(e){return mn.add(e),()=>{mn.delete(e)}}function Wa(e){if(e!==un){un=e;for(let t of[...mn])t()}}function yr(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function _a(e){if(e===null||typeof e!="object")return;let t=e.fontSizes;if(t===null||typeof t!="object")return;let n=t.text;return typeof n=="number"&&Number.isFinite(n)&&n>0?n:void 0}function $a(e){try{let t=e.get?.("theme");if(yr(t))return t}catch{}try{let t=e.theme;if(yr(t))return t}catch{}}function kr(e){let t=e.inject;if(typeof t!="function")return()=>{};let n,r;try{let o=t.call(e,["theme"],i=>{let a=$a(i);if(a===void 0)return;let s=()=>{try{let b=_a(a.getTheme());Wa(b??wr())}catch{}};s();let c=i.on?.("theme/change",s);if(typeof c!="function")return;let l=c;return n=l,l});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{n?.(),r?.()}}function Cr(e){let t=(0,xr.useSyncExternalStore)(Oa,br,br);return Ba(e,t)}var pn="conversation.view",Ae="git-explorer";var fn="conversation.session.header.actions",Rr="git-branch";var ht="git-explorer",Ka=/^[A-Za-z0-9][A-Za-z0-9._/-]*$/u;function Sr(e){return Ka.test(e)&&!e.includes("..")}var Tr="gitExplorer";var U=require("react");var Mr=Object.freeze([]);function Er(e,t){let n=t.trim();if(n==="")return e.map(o=>({branch:o,ranges:Mr}));let r=[];return e.forEach((o,i)=>{let a=qa(o.name,n);a!==void 0&&r.push({match:{branch:o,ranges:Va(a)},order:i,run:ja(a)})}),r.sort((o,i)=>i.run-o.run||o.order-i.order),r.map(o=>o.match)}function hn(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(n!==void 0&&gn(n.branch))return t}return-1}function Ar(e,t,n){if(e.length===0)return-1;if(n===0)return t;if(t<0)return hn(e);for(let r=t+n;r>=0&&r<e.length;r+=n){let o=e[r];if(o!==void 0&&gn(o.branch))return r}return t}function Pr(e,t){if(t<0)return;let n=e[t];if(!(n===void 0||!gn(n.branch)))return n.branch}function gn(e){return e.worktreePath===void 0}function qa(e,t){let n=[],r=0;for(let o=0;o<t.length;o+=1){let i=t.charAt(o).toLowerCase(),a=-1;for(let s=r;s<e.length;s+=1)if(e.charAt(s).toLowerCase()===i){a=s;break}if(a===-1)return;n.push(a),r=a+1}return n}function Va(e){let t=e[0];if(t===void 0)return Mr;let n=[],r=t,o=t+1;for(let i=1;i<e.length;i+=1){let a=e[i];if(a!==void 0){if(a===o){o=a+1;continue}n.push([r,o]),r=a,o=a+1}}return n.push([r,o]),n}function ja(e){let t=0,n=0,r=-2;for(let o of e)n=o===r+1?n+1:1,r=o,n>t&&(t=n);return t}function Nr(e){let t=n=>(r,o)=>e(n,{args:{request:r}},o);return{snapshot:t("snapshot"),query:t("query"),commit:t("commit"),branches:t("branches"),switchBranch:t("switchBranch"),show:t("show"),run:t("run"),refs:t("refs"),compare:t("compare"),compareDiff:t("compareDiff")}}var gt="0".repeat(40);function Pe(e){if(e===null||typeof e!="object")return{ok:!1,message:"malformed remote response"};let t=e;if(t.ok!==!0){let r=t.error;return{ok:!1,message:typeof r?.message=="string"&&r.message!==""?r.message:typeof r?.code=="string"?r.code:"request failed"}}let n=t.value;return n!==null&&typeof n=="object"&&typeof n.ok=="boolean"?{ok:!0,result:n}:{ok:!0,result:t}}function Ge(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e!==null&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message!=="")return t.message;if(typeof t.code=="string")return t.code}return"unknown error"}var Ht="service-unavailable",Ua=Object.freeze({status:"idle",revision:0,sessionId:null}),bn;function Ya(e){let t=Ua,n=-1,r=0,o=new Set,i=l=>{t=l;for(let b of[...o])b()},a=l=>t.sessionId===l&&t.status==="ready"&&t.error===void 0&&t.list!==void 0&&n===t.revision,s=async(l,b)=>{if(!b&&a(l))return;let v=e(),d=++r,u=t.revision,x=t.sessionId===l;i({status:"loading",...x&&t.list!==void 0?{list:t.list}:{},revision:u,sessionId:l});let R=()=>d!==r||t.revision!==u,I=x&&t.list!==void 0?{list:t.list}:{};if(typeof v?.branches!="function"){if(R())return;i({status:"error",error:Ht,revision:u,sessionId:l,...I});return}try{let G=await v.branches({sessionId:l});if(R())return;let w=Pe(G);if(!w.ok){i({status:"error",error:w.message,revision:u,sessionId:l,...I});return}if(w.result.ok===!1){i({status:"error",error:w.result.error.message,revision:u,sessionId:l,...I});return}n=u,i({status:"ready",list:w.result.list,revision:u,sessionId:l})}catch(G){if(R())return;i({status:"error",error:Ge(G),revision:u,sessionId:l,...I})}};return{subscribe(l){return o.add(l),()=>{o.delete(l)}},getSnapshot:()=>t,load:l=>s(l,!1),refresh:l=>s(l,!0),switchTo:async(l,b)=>{let v=()=>t.sessionId!==l,d=e();if(typeof d?.switchBranch!="function")return v()||i({...t,error:Ht}),{switched:!1};try{let u=await d.switchBranch({sessionId:l,name:b}),x=Pe(u),R=x.ok?x.result.ok===!1?x.result.error.message:void 0:x.message;if(R!==void 0)return v()||i({...t,error:R}),{switched:!1};if(v())return{switched:!0};let I=x.ok&&x.result.ok===!0?x.result:void 0,G=I===void 0?b:I.branch,w=t.list;return i({status:w===void 0?t.status:"ready",...w===void 0?{}:{list:{...w,detached:!1,headHash:null,branches:w.branches.map(D=>({...D,current:D.name===G}))}},revision:t.revision+1,sessionId:l}),I===void 0||I.stash===void 0?{switched:!0}:{switched:!0,stash:I.stash}}catch(u){return v()||i({...t,error:Ge(u)}),{switched:!1}}},bump(){i({...t,revision:t.revision+1})}}}function Ja(e){return bn=Ya(e),bn}var Lr=Ja;function Ir(){return bn}var Qe=require("react"),Xa=Object.freeze({}),Ft=null,yn;function Fr(e){Ft=e}function et(){if(yn!=null)return yn;if(Ft===null)return Xa;let e=Hr(Ft,"@deepseek-ai/dsh-client-ui-primitives"),t=Hr(Ft,"react-dom"),n=e?.IconBranchOutlineRegular,r=e?.IconChevronDownOutlineRegular,o=e?.useAnchoredPosition,i=e?.useDismissOnOutsidePointer,a=t?.createPortal,s=e?.Menu;return{...typeof n=="function"?{IconBranch:n}:{},...typeof r=="function"?{IconChevron:r}:{},...typeof o=="function"?{useAnchoredPosition:o}:{},...typeof i=="function"?{useDismissOnOutsidePointer:i}:{},...typeof a=="function"?{createPortal:a}:{},...typeof s=="function"?{Menu:s}:{}}}function Hr(e,t){try{let n=e(t);return n===null||typeof n!="object"&&typeof n!="function"?void 0:n}catch{return}}var Dr={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1},Gr=e=>(0,Qe.createElement)("svg",{...Dr,className:e.className},(0,Qe.createElement)("circle",{key:"root",cx:4.5,cy:3.6,r:1.6}),(0,Qe.createElement)("circle",{key:"tip",cx:11.5,cy:6.2,r:1.6}),(0,Qe.createElement)("circle",{key:"base",cx:4.5,cy:12.4,r:1.6}),(0,Qe.createElement)("path",{key:"trunk",d:"M4.5 5.2v5.6"}),(0,Qe.createElement)("path",{key:"fork",d:"M11.5 7.8c0 2.4-2.6 2.4-5.4 3"})),Br=e=>(0,Qe.createElement)("svg",{...Dr,width:12,height:12,viewBox:"0 0 12 12",className:e.className},(0,Qe.createElement)("path",{key:"chevron",d:"M3 4.75 6 7.75l3-3"}));var W=require("react/jsx-runtime"),zr=320,Za="min(420px, 100vw - 32px)",Or=5,Dt=8;function Qa(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,side:"bottom",align:"end",gap:Or,margin:Dt})??void 0:es(t,n)}function es(e,t){let[n,r]=(0,U.useState)(void 0);return(0,U.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let a=i.getBoundingClientRect(),s=Math.min(zr,Math.max(160,window.innerWidth-Dt*2)),c=Math.min(Math.max(a.right-s,Dt),window.innerWidth-s-Dt);r({left:c,top:a.bottom+Or,width:s})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function ts(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}ns(t,n,o,i)}function ns(e,t,n,r){(0,U.useEffect)(()=>{if(!n)return;let o=i=>{let a=i.target;a instanceof Node&&e.current?.contains(a)!==!0&&t.current?.contains(a)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[n,r,e,t])}function rs(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[a,s]=o;a>r&&n.push((0,W.jsx)("span",{children:e.slice(r,a)},`plain-${i}`)),n.push((0,W.jsx)("span",{className:"gx-branch-match",children:e.slice(a,s)},`hit-${i}`)),r=s}),r<e.length&&n.push((0,W.jsx)("span",{children:e.slice(r)},"tail")),n}function os(e){let t=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t<0?{parent:"",name:e}:{parent:e.slice(0,t+1),name:e.slice(t+1)}}function is(e,t){if(!e.dirty)return{additions:0,deletions:0,dot:!1,description:t("branch.worktreeClean")};let n=[];e.additions>0&&n.push(`+${e.additions}`),e.deletions>0&&n.push(`\u2212${e.deletions}`);let r=[];if(e.trackedFiles>0){let i=e.trackedFiles===1?t("branch.worktreeFile"):t("branch.worktreeFiles");r.push(`${e.trackedFiles} ${i}`)}if(e.untrackedFiles>0){let i=e.untrackedFiles===1?t("branch.worktreeUntracked"):t("branch.worktreeUntrackedFiles");r.push(`${e.untrackedFiles} ${i}`)}let o=n.length===0?t("branch.worktreeDirty"):`${t("branch.worktreePrefix")} ${n.join(" ")}`;return{additions:e.additions,deletions:e.deletions,dot:n.length===0,description:[o,...r].join(t("branch.worktreeSep"))}}function as(e,t){let n=[];e.behind>0&&n.push(`${t("branch.divergeBehind")} ${e.behind} ${t("branch.divergeCommit")}`),e.ahead>0&&n.push(`${t("branch.divergeAhead")} ${e.ahead} ${t("branch.divergeCommit")}`);let r=e.changes;if(r!==void 0&&(r.additions>0||r.deletions>0)){let i=[];r.additions>0&&i.push(`+${r.additions}`),r.deletions>0&&i.push(`\u2212${r.deletions}`),n.push(`${t("branch.divergeChanges")} ${i.join(" ")} ${t("branch.divergeLine")}`)}let o=`${t("branch.divergePrefix")} ${e.upstream}`;return{behind:e.behind,ahead:e.ahead,...r===void 0?{}:{changes:r},description:n.length===0?`${o} ${t("branch.divergeSync")}`:`${o} ${n.join(t("branch.worktreeSep"))}`}}function Wr({store:e,t}){function n({sessionId:r}){let o=(0,U.useSyncExternalStore)(e.subscribe,e.getSnapshot),[i,a]=(0,U.useState)(!1),[s,c]=(0,U.useState)(""),[l,b]=(0,U.useState)(-1),[v,d]=(0,U.useState)(null),[u,x]=(0,U.useState)(null),R=(0,U.useRef)(r);R.current=r;let I=(0,U.useRef)(null),G=(0,U.useRef)(null),w=(0,U.useRef)(null),D=(0,U.useRef)(null),M=(0,U.useRef)(null),B=(0,U.useRef)(!1),Q=(0,U.useId)(),j=(0,U.useId)(),_=et(),ue=_.createPortal!==void 0,ee=_.IconBranch??Gr,z=_.IconChevron??Br,h=o.list,g=h===void 0?void 0:os(h.root),E=(0,U.useMemo)(()=>Er(h?.branches??[],s),[h,s]),V=(0,U.useCallback)(()=>{a(!1),c(""),x(null)},[]),Y=(0,U.useCallback)(()=>{B.current=!0,V(),G.current?.focus({preventScroll:!0})},[V]),A=(0,U.useCallback)(()=>{B.current=!0,V()},[V]);(0,U.useEffect)(()=>{V(),d(null),r!==void 0&&e.load(r)},[e,r,V]),(0,U.useEffect)(()=>{if(r===void 0)return;let m=0,F=()=>{let te=Date.now();te-m<1e4||(m=te,e.refresh(r))};return window.addEventListener("focus",F),()=>{window.removeEventListener("focus",F)}},[e,r]),(0,U.useLayoutEffect)(()=>{i&&D.current?.focus({preventScroll:!0})},[i]),(0,U.useLayoutEffect)(()=>{if(i||!B.current)return;B.current=!1;let m=document.activeElement;(m===null||m===document.body||m===G.current||I.current?.contains(m)===!0)&&G.current?.focus({preventScroll:!0})},[i]),(0,U.useEffect)(()=>{b(hn(E))},[E]),(0,U.useEffect)(()=>{M.current?.scrollIntoView?.({block:"nearest"})},[l,E]),(0,U.useEffect)(()=>{if(!i)return;let m=F=>{F.key!=="Escape"||F.isComposing||(F.preventDefault(),Y())};return document.addEventListener("keydown",m),()=>document.removeEventListener("keydown",m)},[i,Y]);let K=Qa(_,i,G,w);ts(_,I,w,ue,i,A);let X=()=>{if(i){V();return}a(!0),r!==void 0&&e.refresh(r)},y=()=>{r!==void 0&&e.load(r)},C=async m=>{if(v!==null||m.worktreePath!==void 0)return;if(m.current){Y();return}if(r===void 0)return;d(m.name);let F=await e.switchTo(r,m.name);if(R.current===r&&(d(null),!!F.switched)){if(e.load(r),F.stash?.conflict===!0){x(F.stash);return}Y()}},q=()=>{let m=Pr(E,l);m!==void 0&&C(m)},S=m=>{if(!(m.metaKey||m.ctrlKey||m.altKey)&&!m.nativeEvent.isComposing){if(m.key==="ArrowDown"||m.key==="ArrowUp"){m.preventDefault();let F=m.key==="ArrowDown"?1:-1;b(te=>Ar(E,te,F));return}m.key==="Enter"&&(m.preventDefault(),q())}};if(r===void 0)return null;let re=h?.branches.find(m=>m.current)?.name,me=h===void 0?t("branch.loading"):h.detached?h.headHash??t("head.detached"):re??t("branch.unborn");if(!i&&h?.isRepository!==!0)return null;let se=`${t("head.detached")} ${h?.headHash??""}`.trim(),Me=h?.detached===!0?se:me,ve=h?.isRepository===!0?h.worktree:void 0,ge=ve===void 0?void 0:is(ve,t),Z=h?.diverge===void 0?void 0:as(h.diverge,t),Be=t("branch.worktreeSep"),lt=ge===void 0&&Z===void 0?Me:[Z?.description,ge?.description].filter(m=>m!==void 0).join(Be),ze=Z===void 0?void 0:Z.description,Ne=ve?.dirty===!0?ge?.description:void 0,we=[ze,Ne].filter(m=>m!==void 0),Fe=we.length===0?`${t("branch.title")}: ${Me}`:`${t("branch.title")}: ${Me}${Be}${we.join(Be)}`,rt=ge!==void 0&&ve?.dirty===!0,De=Z?.changes!==void 0&&(Z.changes.additions>0||Z.changes.deletions>0),ke=o.error===Ht?t("state.noService.title"):o.error,Oe=(0,W.jsxs)("div",{ref:w,id:j,className:"gx-branch-panel","data-testid":"gx-branch-panel",role:"dialog","aria-label":t("branch.title"),style:{width:zr,maxWidth:Za,...K},children:[u?.conflict===!0?(0,W.jsxs)("div",{className:"gx-branch-warning","data-testid":"gx-branch-stash-warning",role:"alert",children:[(0,W.jsx)("span",{className:"gx-branch-warning-text",children:t("branch.stashConflict")}),u.message===void 0||u.message===""?null:(0,W.jsx)("span",{className:"gx-branch-warning-detail",children:u.message})]}):null,h===void 0||g===void 0?null:(0,W.jsxs)("div",{className:"gx-branch-scope","data-testid":"gx-branch-scope",title:h.root,children:[(0,W.jsx)("span",{className:"gx-branch-scope-label",children:t("branch.scope")}),(0,W.jsxs)("span",{className:"gx-branch-scope-path",children:[(0,W.jsx)("span",{className:"gx-branch-scope-parent",children:g.parent}),(0,W.jsx)("span",{className:"gx-branch-scope-name",children:g.name})]})]}),(0,W.jsx)("input",{ref:D,type:"text",className:"gx-branch-search","data-testid":"gx-branch-search",value:s,placeholder:t("branch.search"),"aria-label":t("branch.search"),role:"combobox","aria-haspopup":"listbox","aria-expanded":"true","aria-autocomplete":"list","aria-controls":h===void 0?void 0:Q,"aria-activedescendant":l>=0&&h!==void 0?`${Q}-option-${l}`:void 0,autoComplete:"off",autoFocus:!0,spellCheck:!1,onChange:m=>c(m.target.value),onKeyDown:S}),ke!==void 0?(0,W.jsxs)("div",{className:"gx-branch-error","data-testid":"gx-branch-error",role:"alert",children:[(0,W.jsx)("span",{className:"gx-branch-error-text",children:ke}),(0,W.jsx)("button",{type:"button",className:"gx-branch-retry",onClick:y,children:t("action.retry")})]}):null,o.status==="loading"&&h===void 0?(0,W.jsx)("div",{className:"gx-branch-hint",children:t("branch.loading")}):null,h!==void 0?(0,W.jsxs)("div",{className:"gx-branch-list",id:Q,role:"listbox","aria-label":t("branch.title"),children:[h.branches.length===0?(0,W.jsx)("div",{className:"gx-branch-hint",children:t("branch.empty")}):null,h.branches.length>0&&E.length===0?(0,W.jsx)("div",{className:"gx-branch-nomatch","data-testid":"gx-branch-no-match",children:t("branch.noMatch")}):null,E.map((m,F)=>{let te=m.branch,ye=F===l;return(0,W.jsxs)("button",{ref:ye?M:void 0,type:"button",role:"option",id:`${Q}-option-${F}`,"aria-selected":ye,"data-active":ye?"true":void 0,className:"gx-branch-row","data-testid":`gx-branch-row-${te.name}`,"data-current":te.current?"true":void 0,"aria-current":te.current?"true":void 0,title:te.worktreePath===void 0?te.name:`${te.name} ${t("branch.worktree")}: ${te.worktreePath}`,disabled:v!==null||te.worktreePath!==void 0,onClick:()=>{C(te)},children:[(0,W.jsx)("span",{className:"gx-branch-row-name",children:rs(te.name,m.ranges)}),te.worktreePath===void 0?null:(0,W.jsx)("span",{className:"gx-branch-taken","data-testid":"gx-branch-row-taken",children:t("branch.taken")}),te.current?(0,W.jsx)("span",{className:"gx-branch-tag",children:t("branch.current")}):null]},te.name)})]}):null]});return(0,W.jsxs)("div",{className:"gx-branch-action",ref:I,children:[(0,W.jsxs)("button",{ref:G,type:"button",className:"gx-branch-trigger","data-testid":"gx-branch-trigger","aria-label":Fe,"aria-haspopup":"dialog","aria-expanded":i,"aria-controls":i?j:void 0,title:lt,onClick:X,children:[(0,W.jsx)(ee,{className:"gx-branch-icon"}),(0,W.jsx)("span",{className:"gx-branch-name",title:Me,children:me}),Z===void 0||Z.behind===0&&Z.ahead===0?null:(0,W.jsxs)("span",{className:"gx-branch-diverge","data-testid":"gx-branch-diverge","aria-hidden":"true",title:Z.description,children:[(0,W.jsx)("span",{className:"gx-branch-paren",children:"\uFF08"}),Z.behind>0?(0,W.jsxs)("span",{className:"gx-branch-behind",children:["\u2193",Z.behind]}):null,Z.behind>0&&Z.ahead>0?" ":null,Z.ahead>0?(0,W.jsxs)("span",{className:"gx-branch-ahead",children:["\u2191",Z.ahead]}):null,(0,W.jsx)("span",{className:"gx-branch-paren",children:"\uFF09"})]}),De&&Z?.changes!==void 0?(0,W.jsxs)("span",{className:"gx-branch-delta","data-testid":"gx-branch-delta","aria-hidden":"true",title:Z.description,children:[Z.changes.additions>0?(0,W.jsxs)("span",{className:"gx-branch-add",children:["+",Z.changes.additions]}):null,Z.changes.deletions>0?(0,W.jsxs)("span",{className:"gx-branch-del",children:["\u2212",Z.changes.deletions]}):null]}):null,De&&rt?(0,W.jsx)("span",{className:"gx-branch-sep","aria-hidden":"true",children:"\xB7"}):null,rt&&ge!==void 0?(0,W.jsxs)("span",{className:"gx-branch-dirty","data-testid":"gx-branch-dirty","aria-hidden":"true",title:ge.dot?t("branch.worktreeDirty"):void 0,children:[ge.additions>0?(0,W.jsxs)("span",{className:"gx-branch-add",children:["+",ge.additions]}):null,ge.deletions>0?(0,W.jsxs)("span",{className:"gx-branch-del",children:["\u2212",ge.deletions]}):null,ge.dot?(0,W.jsx)("span",{className:"gx-branch-dot",children:"\u2022"}):null]}):null,(0,W.jsx)(z,{className:"gx-branch-chevron"})]}),i?_.createPortal===void 0?Oe:_.createPortal(Oe,document.body):null]})}return n}function _r(e){let t=Math.max(0,e.scrollTop),n=Math.max(0,e.viewport),r=Math.max(0,e.height),o=Math.max(0,e.top);return o<t?o:o+r>t+n?Math.max(0,o+r-n):t}function Gt(e,t){let n=t>0?t:1;return Math.max(1,Math.floor(Math.max(0,e)/2/n))}function Bt(e){if(e.composing||e.alt||e.ctrl||e.meta||e.shift)return null;switch(e.key){case"ArrowDown":return"down";case"ArrowUp":return"up";case"Home":return"first";case"End":return"last";case"PageDown":return"pageDown";case"PageUp":return"pageUp";case"Enter":return"activate";default:return null}}function zt(e,t,n,r=10){if(n<=0)return;let o=n-1,i=Math.max(1,Math.floor(r));switch(t){case"down":return e===void 0?0:Math.min(e+1,o);case"up":return e===void 0?o:Math.max(e-1,0);case"first":return 0;case"last":return o;case"pageDown":return Math.min(e===void 0?i:e+i,o);case"pageUp":return Math.max(e===void 0?o-i:e-i,0);default:return e===void 0?0:Math.min(Math.max(e,0),o)}}function $r(e,t,n){return e===void 0||t<=0?!1:e>=t-Math.max(1,Math.trunc(n))}var ss={added:"A",modified:"M",deleted:"D",renamed:"R",copied:"C",typechange:"T",untracked:"U",conflicted:"!"};function at(e){return ss[e]}var Kr={modified:1,typechange:2,deleted:3,added:4,copied:5,renamed:6,untracked:7,conflicted:8};function cs(e,t){return(Kr[e]??0)>=(Kr[t]??0)?e:t}function qr(e){if(e==="??")return"untracked";let t=e[0]??".",n=e[1]??".";return t==="U"||n==="U"?"conflicted":t==="R"||n==="R"?"renamed":t==="C"||n==="C"?"copied":t==="A"||n==="A"?"added":t==="D"||n==="D"?"deleted":t==="T"||n==="T"?"typechange":"modified"}function xn(e,t){let n=0;for(let r=0;r<t;r+=1){let o=e.indexOf(" ",n);if(o<0)return"";n=o+1}return e.slice(n)}function ls(e){let t=e.split("\0"),n=new Map,r=o=>{let i=n.get(o.path);if(i===void 0){n.set(o.path,o);return}n.set(o.path,{...i,status:cs(i.status,o.status),staged:i.staged||o.staged,isDirectory:i.isDirectory||o.isDirectory,...i.origPath===void 0&&o.origPath===void 0?{}:{origPath:i.origPath??o.origPath}})};for(let o=0;o<t.length;o+=1){let i=t[o];if(i===void 0||i===""||i.startsWith("#"))continue;let a=i[0];if(a==="1"){let s=i.slice(2),c=s.slice(0,2),l=xn(s,7);l!==""&&r({path:l,status:qr(c),staged:c[0]!==".",isDirectory:!1})}else if(a==="2"){let s=i.slice(2),c=s.slice(0,2),l=xn(s,8),b=t[o+1]??"";l!==""&&b!==""&&(o+=1,r({path:l,status:qr(c),staged:c[0]!==".",isDirectory:!1,origPath:b}))}else if(a==="u"){let s=i.slice(2),c=xn(s,9);c!==""&&r({path:c,status:"conflicted",staged:!1,isDirectory:!1})}else if(a==="?"){let s=i.slice(2);if(s==="")continue;let c=s.endsWith("/");r({path:c?s.slice(0,-1):s,status:"untracked",staged:!1,isDirectory:c})}}return[...n.values()]}function ds(e){let t=e.lastIndexOf("/");return t<0?"":e.slice(0,t)}function wn(e){let t=new Map;for(let n of e){let r=ds(n.path),o=t.get(r);o===void 0?t.set(r,[n]):o.push(n)}return[...t.entries()].sort(([n],[r])=>n===""?-1:r===""?1:n.localeCompare(r)).map(([n,r])=>({dir:n,files:[...r].sort((o,i)=>o.path.localeCompare(i.path))}))}function bt(e){return wn(ls(e))}function kn(e,t=Date.now()){let n=Math.max(0,Math.floor(t/1e3)-Math.trunc(e));if(n<60)return"now";let r=Math.floor(n/60);if(r<60)return`${r}m`;let o=Math.floor(r/60);if(o<24)return`${o}h`;let i=Math.floor(o/24);if(i<7)return`${i}d`;let a=Math.floor(i/7);if(a<5)return`${a}w`;let s=Math.floor(i/30);return s<12?`${s}mo`:`${Math.floor(i/365)}y`}function Ot(e,t=Date.now()){return{shortHash:e.hash.slice(0,7),author:e.author,subject:e.subject,relative:kn(e.time,t)}}function Wt({views:e,sessionId:t}){return(n,r=1)=>{if(n==="")return;let o=n.replace(/^\.\//u,"").replace(/\\/gu,"/"),i=Number.isFinite(r)&&r>0?Math.floor(r):1;e.open(t,"fs-explorer",`path:${o}:${i}`)}}function vn(e,t,n,r){if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.(n,r);let o=e.openViewOrSwitch(n,r);if(o.focused)return e.viewFocus?.take?.(n),!0;if(o.opened)return!0;e.viewFocus?.take?.(n)}return e.views?.open(t,n,r)===!0||e.openView?.(n,r)===!0}function Vr(e){let t=typeof e=="string"?e.trim().toLowerCase():"";return t===""?void 0:t}function us(e,t,n=1){let r=Vr(e);if(r===void 0||typeof t!="string")return;let o=t.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(o==="")return;let i=Number.isFinite(n)&&n>0?Math.floor(n):1;return{reviewFocus:`commit:${r}:${o}`,fsFocus:`git:${r}:${String(i)}:${o}`}}function jr({seam:e,sessionId:t}){return(n,r,o=1)=>{let i=us(n,r,o);i!==void 0&&(vn(e,t,"review-map",i.reviewFocus)||vn(e,t,"fs-explorer",i.fsFocus)||e.viewFocus?.request?.("fs-explorer",i.fsFocus))}}function Ur({seam:e,sessionId:t}){return n=>{let r=Vr(n);if(r===void 0||!/^[0-9a-f]{4,64}$/u.test(r))return;let o=`commit:${r}`;vn(e,t,"review-map",o)||e.viewFocus?.request?.("review-map",o)}}var ms=/^commit:([0-9a-f]{4,64})$/iu;function Yr(e){if(e===void 0)return;let t=ms.exec(e);return t===null?void 0:{hash:(t[1]??"").toLowerCase()}}var Jr=24;function _t(e,t){let n=Math.max(1,t.rowHeight||1),r=Math.max(0,t.height||0),o=Math.max(0,Math.trunc(t.overscan??6)),i=Math.max(1,Math.ceil(r/n)),a=Math.max(0,e.length-i-o*2),s=Math.floor(Math.max(0,t.scrollTop)/n)-o,c=Math.min(Math.max(s,0),a),l=Math.min(e.length,c+i+o*2);return{rows:e.slice(c,l),startIndex:c,endIndex:l}}function Xr(e){let t=Math.max(1,e.rowHeight||1),n=Math.max(0,Math.trunc(e.rowCount)-1),r=Math.min(Math.max(0,Math.trunc(e.index)),n);return _r({scrollTop:e.scrollTop,viewport:e.viewport,top:r*t,height:t})}function Zr(e){let t=[],n=[],r=[],o=0,i=[],a=()=>r.length===0?o++:(r.sort((b,v)=>b-v),r.shift()??o++),s=l=>{l!==null&&!r.includes(l)&&r.push(l)},c=()=>{let l=t.indexOf(null);return l>=0?l:(t.push(null),n.push(null),t.length-1)};for(let l of e){let b=[...t],v=[...n],d=b.indexOf(l.hash),u=d>=0;u||(d=c());let x=u?n[d]??null:null;x===null&&(x=a(),n[d]=x);for(let w=0;w<b.length;w+=1)w!==d&&b[w]===l.hash&&(s(n[w]??null),t[w]=null,n[w]=null);let R=l.parents[0];R===void 0?(s(n[d]??null),t[d]=null,n[d]=null):(t[d]=R,n[d]=x);let I=[];for(let w=1;w<l.parents.length;w+=1){let D=l.parents[w];if(D===void 0)continue;let M=t.indexOf(D);M<0&&(M=c(),t[M]=D),n[M]===null&&(n[M]=a()),I.push(M)}let G=[];for(let w=0;w<b.length;w+=1){let D=b[w];if(D===null)continue;let M=v[w]??x;D===l.hash?G.push({kind:"into",from:w,to:d,color:M}):G.push({kind:"pass",from:w,to:w,color:M})}R!==void 0&&G.push({kind:"out",from:d,to:d,color:n[d]??x});for(let w of I)G.push({kind:"out",from:d,to:w,color:n[w]??x});for(i.push({lane:d,color:x,merge:l.parents.length>=2,segments:G});t.length>0&&t[t.length-1]===null;)t.pop(),n.pop()}return i}function Qr(e){let t=0;for(let n of e)t=Math.max(t,n.lane,n.segments.reduce((r,o)=>Math.max(r,o.from,o.to),0));return t+1}function Ue(e){let t=e.lastIndexOf("/");return t<0?e:e.slice(t+1)}function eo(e,t){return`${e.trim().toLowerCase()}\0${t}`}function to(e){let t=Math.max(1,Math.trunc(e)),n=new Map;return{get(r){let o=n.get(r);if(o!==void 0)return n.delete(r),n.set(r,o),o},set(r,o){if(n.delete(r),n.set(r,o),n.size>t){let i=n.keys().next();i.done||n.delete(i.value)}},get size(){return n.size}}}function no(e,t,n,r=10,o=8){let i=Math.max(o,n.width-t.width-o),a=e.right+r;a>i&&(a=e.left-t.width-r,a<o&&(a=Math.min(i,Math.max(o,e.left))));let s=Math.max(o,n.height-t.height-o),c=e.bottom+r,l=e.top-t.height-r,b;return c<=s?b=Math.max(o,c):l>=o?b=l:b=Math.min(s,Math.max(o,e.top)),{left:a,top:b}}var ro="dsh-git-explorer-styles",ps=`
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
/* A menu row can fail without a form to show it in (clipboard refused, composer
   gone); one floating sentence names the failure without moving the layout. */
.gx-notice {
  position: fixed;
  left: 50%;
  bottom: calc(var(--dsh-composer-height, 140px) + 20px);
  transform: translateX(-50%);
  z-index: 70;
  margin: 0;
  padding: 6px 10px;
  border: 1px solid var(--gx-border);
  border-radius: 8px;
  background: rgb(from var(--gx-panel-2) r g b / 1);
  color: var(--gx-text);
  box-shadow: 0 8px 20px color-mix(in srgb, var(--gx-text) 18%, transparent);
  font-size: calc(var(--gx-fs) * 0.7857);
  pointer-events: none;
}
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


/* Mode switch: two buttons in the header's meta row, the selected one carrying
   the same emphasis the history tabs use. */
.gx-mode { display: flex; gap: 2px; }
.gx-mode .gx-btn[aria-selected="true"] {
  color: var(--gx-text);
  background: var(--dsw-alias-bg-layer-3, color-mix(in srgb, currentColor 8%, transparent));
  border-color: var(--dsw-alias-border-l3, color-mix(in srgb, currentColor 18%, transparent));
}

/* The comparison surface owns its own skin, so this container only hands it a
   definite box: the surface's stylesheet sizes itself to a full-height parent. */
.gx-compare {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.gx-compare-note {
  margin: 24px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--gx-text-2);
  font-size: var(--gx-fs);
}
.gx-compare-reason { color: var(--dsw-alias-label-caption, var(--gx-text-3)); font-family: var(--gx-mono); font-size: var(--gx-fs-code); }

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
  /* Compare mode stacks on this same breakpoint, but its rule lives in the
     chunk's sheet: that sheet's scoped selectors outrank a bare class rule here
     regardless of order, so the stacking has to be declared where it can win. */
  /* The author column leaves the row and the header together: dropping it from
     one template only would shift every later label off its cells. */
  .gx-author, .gx-colhead-author { display: none; }
  .gx-row, .gx-colhead {
    grid-template-columns: var(--gx-col-graph, 16px) minmax(140px, 1fr) var(--gx-col-time, 84px) var(--gx-col-hash, 68px);
  }
}
`;function oo(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${ro}"]`)!==null)return()=>{};let n=e.createElement("style");return n.dataset.dshStyle=ro,n.textContent=ps,e.head.appendChild(n),()=>{n.remove()}}var io="lionad.git",fs="@",Cn=60;function hs(e){let t=e.replace(/\s+/gu," ").trim();if(t.length<=Cn)return t;let n=t.slice(0,Cn),r=n.lastIndexOf(" ");return`${(r>Cn*.75?n.slice(0,r):n).trimEnd()}\u2026`}function gs(e){if(!Number.isFinite(e))return"";let t=new Date(e*1e3);if(Number.isNaN(t.getTime()))return"";let n=r=>String(r).padStart(2,"0");return`${String(t.getFullYear())}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function ao(e){let n=[e.subject===""?`[git commit ${e.hash}]`:`[git commit ${e.hash}] ${e.subject}`],r=e.refs.filter(o=>o.trim()!=="").join(", ");return r!==""&&n.push(r),e.author!==""&&n.push(e.author),e.date!==""&&n.push(e.date),n.join(" \xB7 ")}function bs(e,t,n){return{hash:e.hash,subject:hs(e.subject),refs:n.filter(r=>r.trim()!==""),author:e.author,date:gs(e.time),short:t}}function so(e,t,n=[]){let r=bs(e,t,n);return{kind:"git.commit",id:e.hash,label:r.subject===""?t:`${t} ${r.subject}`,clipboardText:`[git commit ${t}]`,modelText:ao(r),ref:JSON.stringify(r)}}function ys(e){let t;try{t=JSON.parse(e)}catch{return`[git commit ${e}]`}if(t===null||typeof t!="object")return`[git commit ${e}]`;let n=t;return typeof n.hash!="string"||n.hash===""?`[git commit ${e}]`:ao({hash:n.hash,subject:typeof n.subject=="string"?n.subject:"",refs:Array.isArray(n.refs)?n.refs.filter(r=>typeof r=="string"):[],author:typeof n.author=="string"?n.author:"",date:typeof n.date=="string"?n.date:"",short:typeof n.short=="string"?n.short:""})}function xs(e){try{let t=JSON.parse(e);if(typeof t.short=="string"&&t.short!=="")return`[git commit ${t.short}]`}catch{}return`[git commit ${e}]`}function co(e,t){let n={source:io,ref:t.ref,label:t.label,clipboardText:t.clipboardText,appearance:"session"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(n,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(n,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(t.clipboardText,r)?"text":"failed"}function lo(e){return e.sessionId===void 0?{enabled:!1,reasonKey:"reference.disabled.noSession"}:e.hasComposer?e.sourceAvailable?e.phase!==void 0&&e.phase!=="plain"?{enabled:!1,reasonKey:"reference.disabled.busy"}:{enabled:!0}:{enabled:!1,reasonKey:"reference.disabled.noSource"}:{enabled:!1,reasonKey:"reference.disabled.noComposer"}}function uo(e){if(e===null||typeof e!="object")return{};let t=e,n=t.views,r=n?.open,o=t.openView,i=t.viewFocus,a=i?.request,s=i?.take,c=t.openViewOrSwitch,l=t.currentSessionId;return{openView:typeof r=="function"?(b,v,d)=>r.call(n,b,v,d)===!0:typeof o=="function"?(b,v,d)=>o.call(t,v,d):void 0,requestFocus:typeof a=="function"?(b,v)=>{a.call(i,b,v)}:void 0,takeFocus:typeof s=="function"?b=>{s.call(i,b)}:void 0,openViewOrSwitch:typeof c=="function"?(b,v)=>c.call(t,b,v):void 0,currentSessionId:typeof l=="function"?()=>l.call(t):void 0}}function vs(e){if(e===null||typeof e!="object")return;let t=e;if(typeof t.id=="string"&&t.id!=="")return t.id;if(typeof t.sessionId=="string"&&t.sessionId!=="")return t.sessionId}function ws(e){let t;try{t=JSON.parse(e)}catch{return}if(t===null||typeof t!="object")return;let n=t.hash;if(typeof n!="string")return;let r=n.trim().toLowerCase();return/^[0-9a-f]{4,64}$/u.test(r)?r:void 0}function ks(e,t,n){let r=ws(n);if(r===void 0||t===void 0||t==="")return!1;let o=e.currentSessionId?.();if(o!==void 0&&o!==t)return!1;let i=`commit:${r}`;return e.openView?.(t,Ae,i)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(Ae,i),e.openViewOrSwitch?.(Ae)?.opened===!0?!0:(e.takeFocus?.(Ae),!1)):e.openViewOrSwitch?.(Ae,i)?.focused===!0}function Cs(e=()=>({})){return{trigger:fs,name:io,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:xs,async serialize(t){return ys(t)}},openReference(t,n){let r=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=vs(t)??o.currentSessionId?.();return ks(o,i,r)}catch{return!1}}}}function Rs(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function mo(e,t){let n=Cs(t),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],a=>{a.effect(()=>(r=a.inputTriggers.registerSource(n),o),"dsh-git-explorer: commit reference source")}),i}catch{}try{let a=e.get?.("inputTriggers");if(Rs(a))return r=a.registerSource(n),i}catch{}return i}var f=require("react");function po(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0)return 0;let n=Math.abs(e);if(n===0)return 0;let r=n<=t?n/t/(1+n/t):1/(1+t/n),o=t*r;return(!Number.isFinite(o)||o>=t)&&(o=Ss(t)),e<0?-o:o}function fo(e){switch(e){case"pane":return 16;case"column":return 8;case"height":return 12}}function Ss(e){let t=e*(1-Number.EPSILON);return t<e?t:e>Number.MIN_VALUE?e-Number.MIN_VALUE:0}var Ts={value:0,elastic:0,overdraft:0};function go(e){let t=null;return{move(n){if(t!==null)return{...Ts};let r=ho(n,e.bounds),o=n-r;return{value:r,overdraft:o,elastic:po(o,e.limit??16)}},finish(n){return t!==null||(t=Ms(n,e.base)?{kind:"restore"}:{kind:"commit",value:ho(n,e.bounds)}),t},cancel(){return t!==null||(t={kind:"cancel"}),t}}}function Ms(e,t){return Math.round(e)===Math.round(t)}function ho(e,t){return Math.min(Math.max(e,t.min),t.max)}function bo(e,t,n){if(t)return null;switch(e){case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};case"ArrowLeft":return n==="x"?{kind:"nudge",delta:-16}:null;case"ArrowRight":return n==="x"?{kind:"nudge",delta:16}:null;case"ArrowUp":return n==="y"?{kind:"nudge",delta:-16}:null;case"ArrowDown":return n==="y"?{kind:"nudge",delta:16}:null;default:return null}}var Rn="data-dsh-resize-handle",Es=`
[data-dsh-resize-handle]{--dsh-resize-elastic:0px;}
[data-dsh-resize-handle][data-dsh-resize-axis="x"]{transform:translate3d(var(--dsh-resize-elastic),0,0);}
[data-dsh-resize-handle][data-dsh-resize-axis="y"]{transform:translate3d(0,var(--dsh-resize-elastic),0);}
@media (prefers-reduced-motion: reduce){[data-dsh-resize-handle]{transform:none !important;}}
@media print{[data-dsh-resize-handle]{transform:none !important;}}
`,$t=Symbol.for("dsh-resize.style-references");function yo(e){let t=e.head.querySelector("style[data-dsh-resize-style]");t===null&&(t=e.createElement("style"),t.setAttribute("data-dsh-resize-style",""),t.textContent=Es,e.head.append(t));let n=t;n[$t]=(n[$t]??0)+1;let r=!1;return()=>{if(r)return;r=!0;let o=(n[$t]??1)-1;n[$t]=o,o===0&&n.remove()}}var qt=new WeakMap,Sn="--dsh-resize-elastic",As="(prefers-reduced-motion: reduce)",Ps=220;function yt(e){let t=e.pointerId;return typeof t=="number"?t:null}function xo(e,t){return Math.min(Math.max(e,t.min),t.max)}function Tn(e,t){return t==="x"?e.clientX:e.clientY}function Kt(e,t,n=16){if(e!==null&&typeof e.requestAnimationFrame=="function"){let o=e.requestAnimationFrame(t);return{cancel:()=>{typeof e.cancelAnimationFrame=="function"&&e.cancelAnimationFrame(o)}}}let r=setTimeout(()=>t(wo(e)),n);return{cancel:()=>clearTimeout(r)}}function wo(e){return e!==null&&typeof e.performance?.now=="function"?e.performance.now():Date.now()}function Ns(e,t){let n=qt.get(e);n===void 0&&(n={total:0,x:0,y:0},qt.set(e,n)),n.total+=1,n[t]+=1,e.body?.classList.add("dsh-resize-dragging",`dsh-resize-${t}`)}function vo(e,t){let n=qt.get(e);if(n===void 0)return;n.total=Math.max(0,n.total-1),n[t]=Math.max(0,n[t]-1);let r=e.body;n.total===0&&r?.classList.remove("dsh-resize-dragging"),n[t]===0&&r?.classList.remove(`dsh-resize-${t}`),n.total===0&&qt.delete(e)}function xt(e,t){let n=e.ownerDocument,r=n.defaultView,o=yo(n),i=null,a=null,s=null,c=null,l=null,b=0,v=!1;e.setAttribute(Rn,""),e.setAttribute("data-dsh-resize-axis",t.axis),e.setAttribute("role","separator"),e.setAttribute("aria-orientation",t.axis==="x"?"vertical":"horizontal"),e.setAttribute("aria-label",t.label),w();function d(){if(r===null||typeof r.matchMedia!="function")return!1;try{return r.matchMedia(As).matches}catch{return!1}}function u(y){let C=d()?0:y;if(b=C,t.onElastic!==void 0){t.onElastic(C);return}e.style.setProperty(Sn,`${C}px`)}function x(){c?.cancel(),c=null,b=0,t.onElastic?.(0),e.style.setProperty(Sn,"0px")}function R(){c?.cancel(),c=null,(b!==0||e.style.getPropertyValue(Sn)!=="")&&u(0)}function I(){let y=b;if(y===0||d()){u(0);return}c?.cancel();let C=wo(r),q,S=re=>{if(c!==q)return;let me=Math.min(1,Math.max(0,(re-C)/Ps));if(me>=1){c=null,u(0);return}u(y*(1-me)**3),q=Kt(r,S),c=q};q=Kt(r,S),c=q}function G(){let y=t.bounds();return{min:t.valuemin??y.min,max:t.valuemax??y.max}}function w(){let y=G();e.setAttribute("aria-valuemin",String(y.min)),e.setAttribute("aria-valuemax",String(y.max)),M(void 0,y)}function D(){v||l!==null||(l=Kt(r,()=>{l=null,v||w()},0))}function M(y,C=G()){let q=y===void 0?i?.previewValue??t.value():y;e.setAttribute("aria-valuenow",String(xo(q??t.measure(),C)))}function B(y,C){return y.base+y.direction*(C-y.startPosition)}function Q(y,C){let q=B(y,C),S=y.session.move(q);y.previewValue=S.value,M(S.value),t.preview(S.value),u(S.elastic*y.direction)}function j(){s?.cancel(),s=null,a=null}function _(){let y=i,C=a;a=null,!(y===null||C===null)&&Q(y,C)}function ue(y){if(typeof e.releasePointerCapture=="function")try{e.releasePointerCapture(y.pointerId)}catch{}}function ee(y){let C=i;if(C===null||yt(y)!==C.pointerId)return;j();let q=Tn(y,C.axis);Q(C,q);let S=C.session.finish(B(C,q));i=null,vo(n,C.axis),ue(C),S.kind==="commit"?(t.commit(S.value),M(S.value)):(t.restore(C.rest),M()),D(),I()}function z(y){let C=i;C!==null&&(j(),i=null,C.session.cancel(),vo(n,C.axis),ue(C),t.restore(C.rest),M(),D(),y&&I())}function h(y){if(v||y.button!==0||i!==null||t.disabled?.()===!0)return;let C=yt(y);if(C===null||(y.preventDefault(),typeof e.setPointerCapture!="function"))return;try{e.setPointerCapture(C)}catch{return}R();let q=t.measure(),S=t.value(),re=t.bounds(),me=q===0?S??re.min:q;i={pointerId:C,startPosition:Tn(y,t.axis),base:me,direction:t.direction??1,axis:t.axis,previewValue:null,rest:S,session:go({base:me,rest:S,bounds:re,limit:t.limit??fo("pane")})},Ns(n,t.axis)}function g(y){let C=i;if(C===null||yt(y)!==C.pointerId||(a=Tn(y,C.axis),s!==null))return;let q;q=Kt(r,()=>{s===q&&(s=null,_())}),s=q}function E(y){ee(y)}function V(y){let C=i;C===null||yt(y)!==C.pointerId||z(!0)}function Y(y){let C=i;C===null||yt(y)!==C.pointerId||z(!0)}function A(y){v||i===null||y.key!=="Escape"||(y.preventDefault(),y.stopPropagation(),z(!0))}function K(y){if(v||y.isComposing||y.keyCode===229||i!==null)return;let C=y.altKey||y.ctrlKey||y.metaKey||y.shiftKey,q=bo(y.key,C,t.axis);if(q===null)return;if(y.preventDefault(),y.stopPropagation(),q.kind==="reset"){t.onReset?.(),M(),D();return}let S=t.bounds(),re=t.direction??1,me=q.kind==="min"?re===1?S.min:S.max:q.kind==="max"?re===1?S.max:S.min:xo(t.measure()+q.delta*re,S);t.commit(me),M(me),D()}function X(){v||(t.onReset?.(),M(),D())}return e.addEventListener("pointerenter",w),e.addEventListener("focus",w),e.addEventListener("pointerdown",h),e.addEventListener("pointermove",g),e.addEventListener("pointerup",E),e.addEventListener("pointercancel",V),e.addEventListener("lostpointercapture",Y),e.addEventListener("keydown",K),e.addEventListener("dblclick",X),r?.addEventListener("keydown",A,!0),r?.addEventListener("resize",w),()=>{v||(v=!0,e.removeEventListener("pointerenter",w),e.removeEventListener("focus",w),e.removeEventListener("pointerdown",h),e.removeEventListener("pointermove",g),e.removeEventListener("pointerup",E),e.removeEventListener("pointercancel",V),e.removeEventListener("lostpointercapture",Y),e.removeEventListener("keydown",K),e.removeEventListener("dblclick",X),r?.removeEventListener("keydown",A,!0),r?.removeEventListener("resize",w),l?.cancel(),l=null,j(),i!==null&&z(!1),R(),x(),e.removeAttribute(Rn),e.removeAttribute("data-dsh-resize-axis"),o())}}var pe=require("react");function ko(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.files.filter(a=>a.path.toLowerCase().includes(n));i.length>0&&r.push({dir:o.dir,files:i})}return r}var st={open:"file.open",copyPath:"file.copy.path",reference:"file.reference"};function Co(e,t,n={}){if(e===void 0||e.path==="")return[];let r=[];return e.surface==="workspace"&&!e.isDirectory&&r.push({id:st.open,label:t("file.menu.open"),group:"open"}),r.push({id:st.copyPath,label:t("file.menu.copyPath"),group:"read"}),e.isDirectory||r.push({id:st.reference,label:t("file.menu.reference"),group:"read",...n.hasComposer===!0?{}:{disabled:!0,reason:t("file.menu.reference.noComposer")}}),r}function Ro(e){return e.path}function So(e){return`@${e.path}`}function vt(e){return e.defaultPrevented===!0||e.nativeEvent?.isComposing===!0||e.altKey||e.ctrlKey||e.metaKey?!1:e.key==="ContextMenu"?!e.shiftKey:e.key==="F10"&&e.shiftKey}var ie=require("react/jsx-runtime");function nt(e){return e.kind==="group"?`group:${e.dir}`:`file:${e.file.path}`}function Ls(e){let t=[];for(let n of e){t.push({kind:"group",dir:n.dir,count:n.files.length});for(let r of n.files)t.push({kind:"file",file:r})}return t}function Is(e){if(e===null)return;let t=e.ownerDocument;if(e.contains(t.activeElement))return;let n=e.querySelector('button.gx-file[data-directory="false"]');n!==null&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function Hs(e,t){if(e===null||t<0)return;let n=e.querySelectorAll(".gx-file, .gx-group-head")[t];n!==void 0&&(n.tagName==="BUTTON"?n.focus({preventScroll:!0}):e.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function Fs({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,ie.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,ie.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}function To({groups:e,stats:t,t:n,onOpen:r,onFileMenu:o,claimFocus:i,onFocusClaimed:a,memory:s,actions:c}){let l=(0,pe.useRef)(null),b=(0,pe.useRef)(null),[v,d]=(0,pe.useState)(()=>s?.query??""),u=(0,pe.useMemo)(()=>ko(e,v),[e,v]),x=(0,pe.useMemo)(()=>Ls(u),[u]),R=(0,pe.useMemo)(()=>x.map(nt),[x]),I=e.reduce((g,E)=>g+E.files.length,0),G=(0,pe.useMemo)(()=>u.reduce((g,E)=>g+E.files.length,0),[u]),w=v.trim()!=="",[D,M]=(0,pe.useState)(()=>s?.cursor),B=(0,pe.useMemo)(()=>D===void 0?-1:R.indexOf(D),[D,R]),Q=(0,pe.useCallback)(g=>{s!==void 0&&(g===void 0?delete s.cursor:s.cursor=g),M(g)},[s]),j=(0,pe.useRef)(0);(0,pe.useEffect)(()=>{B>=0&&(j.current=B)},[B]);let _=(0,pe.useRef)(x);_.current=x;let ue=(0,pe.useRef)(!1);(0,pe.useEffect)(()=>{if(!i||ue.current)return;if(ue.current=!0,a(),B>=0){Hs(b.current,B);return}Is(l.current);let g=_.current.find(E=>E.kind==="file");g!==void 0&&Q(nt(g))},[i,B,a]);let ee=(0,pe.useRef)(s?.scrollTop);(0,pe.useEffect)(()=>{let g=b.current,E=ee.current;g===null||E===void 0||(ee.current=void 0,g.scrollTop=E)},[]),(0,pe.useEffect)(()=>{if(D===void 0||B>=0||x.length===0)return;let g=x[Math.min(j.current,x.length-1)];g!==void 0&&Q(nt(g))},[B,D,x]);let z=(0,pe.useCallback)(g=>{let E=R[g];E!==void 0&&(Q(E),b.current?.focus({preventScroll:!0}))},[R]);(0,pe.useEffect)(()=>{if(B<0)return;b.current?.querySelector('[data-cursor="true"]')?.scrollIntoView?.({block:"nearest"})},[B,D]);let h=(0,pe.useCallback)(g=>{if(o!==void 0&&vt(g)){let X=B<0?void 0:x[B],y=b.current?.querySelector('.gx-file[data-cursor="true"]');if(X?.kind!=="file"||y===null||y===void 0)return;g.preventDefault();let C=y.getBoundingClientRect();o({path:X.file.path,isDirectory:X.file.isDirectory,surface:"workspace"},{x:C.left,y:C.bottom},y);return}let E=Bt({key:g.key,composing:g.nativeEvent.isComposing,alt:g.altKey,ctrl:g.ctrlKey,meta:g.metaKey,shift:g.shiftKey});if(E===null)return;if(g.preventDefault(),E==="activate"){let X=B<0?void 0:x[B];X?.kind==="file"&&!X.file.isDirectory&&r(X.file.path,1);return}let V=b.current?.clientHeight??480,A=b.current?.querySelector(".gx-file, .gx-group-head")?.getBoundingClientRect().height??26,K=zt(B<0?void 0:B,E,x.length,Gt(V,A));K!==void 0&&z(K)},[B,z,o,r,x]);return(0,ie.jsxs)("section",{ref:l,className:"gx-pane","data-testid":"git-changes",children:[(0,ie.jsxs)("header",{className:"gx-pane-head",children:[(0,ie.jsx)("span",{children:n("changes.title")}),(0,ie.jsx)("span",{className:"gx-count",children:w?`${String(G)} / ${String(I)}`:I}),(0,ie.jsx)("span",{className:"gx-spacer"}),(0,ie.jsx)("input",{className:"gx-filter",type:"search",value:v,spellCheck:!1,placeholder:n("changes.filter"),"aria-label":n("changes.filter"),"data-testid":"gx-changes-filter",onChange:g=>{let E=g.currentTarget.value;s!==void 0&&(E===""?delete s.query:s.query=E),d(E)}}),c===void 0?null:(0,ie.jsx)("span",{className:"gx-pane-actions",children:c})]}),(0,ie.jsx)("div",{className:"gx-scroll",ref:b,tabIndex:0,"data-testid":"git-changes-scroll","data-page-keys":"bare",onKeyDown:h,onScroll:g=>{s!==void 0&&(s.scrollTop=g.currentTarget.scrollTop)},children:I===0?(0,ie.jsx)("div",{className:"gx-empty gx-empty-inline",children:(0,ie.jsx)("strong",{children:n("changes.empty")})}):x.length===0?(0,ie.jsx)("div",{className:"gx-empty gx-empty-inline","data-testid":"git-changes-no-match",children:(0,ie.jsx)("strong",{children:n("changes.noMatch")})}):x.map(g=>g.kind==="group"?(0,ie.jsxs)("div",{className:"gx-group-head","data-cursor":nt(g)===D?"true":"false",children:[(0,ie.jsx)("span",{className:"gx-group-dir",children:g.dir===""?n("changes.root"):g.dir}),(0,ie.jsx)("span",{className:"gx-count",children:g.count})]},nt(g)):(0,ie.jsxs)("button",{type:"button",className:"gx-file","data-status":g.file.status,"data-directory":g.file.isDirectory?"true":"false","data-renamed":g.file.origPath===void 0?"false":"true","data-cursor":nt(g)===D?"true":"false","data-testid":"git-change-file",title:g.file.isDirectory?`${n(`status.${g.file.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${g.file.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{Q(nt(g)),b.current?.focus({preventScroll:!0}),g.file.isDirectory||r(g.file.path,1)},onContextMenu:E=>{o!==void 0&&(E.preventDefault(),E.stopPropagation(),o({path:g.file.path,isDirectory:g.file.isDirectory,surface:"workspace"},{x:E.clientX,y:E.clientY},E.currentTarget))},onKeyDown:E=>{if(o===void 0||!vt(E))return;E.preventDefault(),E.stopPropagation();let V=E.currentTarget.getBoundingClientRect();o({path:g.file.path,isDirectory:g.file.isDirectory,surface:"workspace"},{x:V.left,y:V.bottom},E.currentTarget)},children:[(0,ie.jsx)("span",{className:"gx-badge","data-status":g.file.status,children:at(g.file.status)}),(0,ie.jsxs)("span",{className:"gx-file-name",children:[Ue(g.file.path),g.file.origPath===void 0?null:(0,ie.jsx)("span",{className:"gx-file-orig",children:Ue(g.file.origPath)})]}),(0,ie.jsx)("span",{className:"gx-file-stats",children:(0,ie.jsx)(Fs,{stat:t.get(g.file.path)})})]},nt(g)))})]})}var le=require("react"),Mo=require("react-dom");var N=require("react/jsx-runtime"),Ds=200,Gs=40,Bs=24,zs=7;function Os({additions:e,deletions:t}){return e===null&&t===null?(0,N.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)("span",{className:"gx-add",children:`+${String(e??0)}`}),(0,N.jsx)("span",{className:"gx-del",children:`-${String(t??0)}`})]})}function Ws(e,t,n){return e==="too-large"?n("preview.tooLarge"):e==="not-found"?n("preview.notFound"):t===""?n("preview.unavailable"):t}function _s({preview:e,t,textRef:n}){if(e.kind==="loading")return(0,N.jsx)("span",{className:"gx-preview-note",children:t("preview.loading")});if(e.kind==="unavailable")return(0,N.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,N.jsx)("strong",{children:t("preview.unavailable")}),(0,N.jsx)("span",{className:"gx-preview-note",children:e.message})]});let{page:r}=e;return r.kind==="binary"||r.kind==="submodule"?(0,N.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,N.jsx)("strong",{children:t("preview.unavailable")}),(0,N.jsx)("span",{className:"gx-preview-note",children:r.kind==="binary"?t("preview.binary"):`${t("preview.submodule")} \xB7 ${r.revision.slice(0,12)}`})]}):(0,N.jsxs)(N.Fragment,{children:[r.text===""?(0,N.jsx)("span",{className:"gx-preview-note",children:t("preview.empty")}):(0,N.jsx)("pre",{ref:n,className:"gx-preview-text",children:r.text}),r.source==="first-parent"?(0,N.jsx)("span",{className:"gx-preview-note",children:t("preview.deleted")}):null,r.eof?null:(0,N.jsx)("span",{className:"gx-preview-note",children:t("preview.truncated")})]})}function $s({preview:e,hash:t,t:n}){let r=(0,le.useRef)(null),o=(0,le.useRef)(null),[i,a]=(0,le.useState)(null),[s,c]=(0,le.useState)(!1);return(0,le.useLayoutEffect)(()=>{let l=r.current;if(l===null)return;let b=l.getBoundingClientRect();a(no(e.anchor,{width:b.width,height:b.height},{width:window.innerWidth,height:window.innerHeight}));let v=o.current;c(v!==null&&v.scrollHeight>v.clientHeight+1)},[e]),typeof document>"u"?null:(0,Mo.createPortal)((0,N.jsxs)("div",{ref:r,className:"gx-preview","data-testid":"gx-preview-card","data-clipped":s?"true":"false",role:"tooltip",style:{position:"fixed",pointerEvents:"none",left:i?.left??0,top:i?.top??0,visibility:i===null?"hidden":"visible"},children:[(0,N.jsxs)("div",{className:"gx-preview-head",children:[(0,N.jsx)("span",{className:"gx-badge","data-status":e.file.status,title:n(`status.${e.file.status}`),children:at(e.file.status)}),(0,N.jsx)("span",{className:"gx-preview-name",title:e.file.path,children:Ue(e.file.path)}),(0,N.jsx)("span",{className:"gx-preview-rev",children:`${t.slice(0,zs)} \xB7 ${n("preview.revision")}`})]}),(0,N.jsx)("div",{className:"gx-preview-body",children:(0,N.jsx)(_s,{preview:e,t:n,textRef:o})})]}),document.body)}function Eo({sessionId:e,hash:t,remote:n,t:r,onSelect:o,onOpenFile:i,onCompareToHead:a,onReviewCommit:s,refs:c,inputActions:l,phase:b,sourceAvailable:v,onReference:d}){let[u,x]=(0,le.useState)({kind:"idle"}),[R,I]=(0,le.useState)(0),G=(0,le.useRef)(new Map),w=(0,le.useRef)(!1),[D,M]=(0,le.useState)({kind:"idle"}),B=(0,le.useRef)(to(Bs)),Q=(0,le.useRef)(void 0),j=(0,le.useRef)(void 0),_=(0,le.useRef)(void 0),ue=(0,le.useRef)(null),ee=(0,le.useCallback)(()=>{Q.current=void 0,j.current!==void 0&&(window.clearTimeout(j.current),j.current=void 0),_.current?.abort(),_.current=void 0,M(A=>A.kind==="idle"?A:{kind:"idle"})},[]),z=(0,le.useCallback)((A,K)=>{if(ee(),t===void 0)return;let X=K.getBoundingClientRect(),y={left:X.left,top:X.top,right:X.right,bottom:X.bottom},C=eo(t,A.path);Q.current=C,j.current=window.setTimeout(()=>{if(j.current=void 0,Q.current!==C)return;let q=B.current.get(C);if(q!==void 0){M({kind:"ready",file:A,anchor:y,page:q});return}if(e===void 0||n===void 0||typeof n.show!="function"){M({kind:"unavailable",file:A,anchor:y,message:r("preview.noService")});return}let S=new AbortController;_.current=S,M({kind:"loading",file:A,anchor:y}),Promise.resolve().then(()=>n.show({sessionId:e,hash:t,path:A.path,offset:1,limit:Gs},S.signal)).then(re=>{if(S.signal.aborted||Q.current!==C)return;let me=Pe(re);if(!me.ok){M({kind:"unavailable",file:A,anchor:y,message:me.message});return}let se=me.result;if(!se.ok){M({kind:"unavailable",file:A,anchor:y,message:Ws(se.error.code,se.error.message,r)});return}B.current.set(C,se.page),M({kind:"ready",file:A,anchor:y,page:se.page})}).catch(re=>{S.signal.aborted||Q.current!==C||M({kind:"unavailable",file:A,anchor:y,message:Ge(re)})}).finally(()=>{_.current===S&&(_.current=void 0)})},Ds)},[ee,t,n,e,r]);(0,le.useEffect)(()=>{if(t===void 0){x({kind:"idle"});return}let A=G.current.get(t);if(A!==void 0){x({kind:"ready",detail:A});return}if(n===void 0||e===void 0){x({kind:"failed",message:r("state.noService.description")});return}let K=!0;return x({kind:"loading"}),Promise.resolve().then(()=>n.commit({sessionId:e,hash:t})).then(X=>{if(!K)return;let y=Pe(X);if(!y.ok){x({kind:"failed",message:y.message});return}let C=y.result;C.ok?(G.current.set(t,C.detail),x({kind:"ready",detail:C.detail})):x({kind:"failed",message:C.error.message===""?C.error.code:C.error.message})}).catch(X=>{K&&x({kind:"failed",message:Ge(X)})}),()=>{K=!1}},[t,n,e,R,r]),(0,le.useEffect)(()=>{if(D.kind==="idle")return;let A=K=>{K.key==="Escape"&&ee()};return document.addEventListener("keydown",A),()=>document.removeEventListener("keydown",A)},[D.kind,ee]),(0,le.useEffect)(()=>{let A=ue.current;if(A===null)return;let K=()=>ee();return A.addEventListener("scroll",K,{passive:!0}),()=>A.removeEventListener("scroll",K)},[ee]),(0,le.useEffect)(()=>{ee()},[t,R,e,n,ee]),(0,le.useEffect)(()=>()=>{Q.current=void 0,j.current!==void 0&&window.clearTimeout(j.current),_.current?.abort()},[]);let h=Ot(u.kind==="ready"?u.detail:{hash:t??"",parents:[],author:"",time:Math.floor(Date.now()/1e3),subject:""}),g=lo({sessionId:e,hasComposer:l!==void 0&&typeof l.captureInsertion=="function",phase:b,sourceAvailable:v===!0}),E=g.enabled&&u.kind==="ready"&&d!==void 0,V=g.enabled?u.kind==="ready"?void 0:r("detail.empty"):r(g.reasonKey),Y=()=>{if(!(!E||w.current||u.kind!=="ready"||d===void 0)){w.current=!0;try{d(so(u.detail,h.shortHash,c??[]))==="failed"&&window.console?.warn?.(`[dsh-git-explorer] ${r("reference.failed")}`)}finally{w.current=!1}}};return(0,N.jsxs)("section",{className:"gx-detail","data-testid":"git-detail",children:[(0,N.jsxs)("header",{className:"gx-detail-head",children:[(0,N.jsx)("span",{children:r("detail.title")}),t===void 0?null:(0,N.jsx)("span",{className:"gx-hash",children:h.shortHash}),(0,N.jsx)("span",{className:"gx-spacer",style:{flex:1}}),a===void 0||t===void 0?null:(0,N.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-compare-head",title:r("compare.hint"),onClick:()=>a(t),children:r("compare.action")}),s===void 0||t===void 0?null:(0,N.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-review-commit",title:r("review.hint"),onClick:()=>s(t),children:r("review.action")}),(0,N.jsx)("button",{type:"button",className:"gx-refbtn",disabled:!E,"aria-disabled":!E,title:V??r("reference.hint"),"data-testid":"gx-reference-commit",onClick:Y,children:r("reference.action")})]}),(0,N.jsx)("div",{className:"gx-detail-body",ref:ue,children:u.kind==="idle"?(0,N.jsx)("div",{className:"gx-skeleton",children:r("detail.empty")}):u.kind==="loading"?(0,N.jsx)("div",{className:"gx-skeleton",children:r("history.detailLoading")}):u.kind==="failed"?(0,N.jsxs)("div",{className:"gx-empty gx-empty-inline",children:[(0,N.jsx)("strong",{children:r("detail.failed")}),(0,N.jsx)("span",{children:u.message}),(0,N.jsx)("button",{type:"button",className:"gx-btn",onClick:()=>I(A=>A+1),children:r("action.retry")})]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)("div",{className:"gx-detail-subject",children:u.detail.subject}),(0,N.jsxs)("div",{className:"gx-detail-meta",children:[(0,N.jsx)("span",{className:"gx-author",children:u.detail.author}),(0,N.jsx)("span",{children:h.relative}),(0,N.jsx)("span",{title:new Date(u.detail.time*1e3).toLocaleString(),children:new Date(u.detail.time*1e3).toLocaleDateString()})]}),(0,N.jsxs)("div",{className:"gx-parents",children:[(0,N.jsx)("span",{className:"gx-parents-label",children:r("detail.parents")}),u.detail.parents.length===0?(0,N.jsx)("span",{className:"gx-parents-label",children:r("detail.noParents")}):u.detail.parents.map(A=>(0,N.jsx)("button",{type:"button",className:"gx-parent",title:A,onClick:()=>o(A),children:A.slice(0,7)},A))]}),u.detail.body===""?null:(0,N.jsx)("pre",{className:"gx-body-text",children:u.detail.body}),(0,N.jsxs)("div",{className:"gx-detail-files",children:[(0,N.jsx)("div",{className:"gx-detail-files-title",children:`${r("detail.files")} \xB7 ${String(u.detail.files.length)}`}),u.detail.files.length===0?(0,N.jsx)("div",{className:"gx-skeleton",children:r("detail.noFiles")}):wn(u.detail.files).map(A=>(0,N.jsxs)("div",{className:"gx-detail-group",children:[(0,N.jsx)("div",{className:"gx-detail-dir",children:A.dir===""?r("changes.root"):A.dir}),A.files.map(K=>(0,N.jsxs)("button",{type:"button",className:"gx-detail-file","data-testid":"gx-detail-file",title:K.path,onClick:()=>i?.(K.path),onMouseEnter:X=>z(K,X.currentTarget),onMouseLeave:ee,children:[(0,N.jsx)("span",{className:"gx-badge","data-status":K.status,children:at(K.status)}),(0,N.jsxs)("span",{className:"gx-file-name",children:[Ue(K.path),K.origPath===void 0?null:(0,N.jsx)("span",{className:"gx-file-orig",children:Ue(K.origPath)})]}),(0,N.jsx)("span",{className:"gx-file-stats",children:(0,N.jsx)(Os,{additions:K.additions,deletions:K.deletions})})]},K.path))]},A.dir===""?".":A.dir))]})]})}),D.kind==="idle"?null:(0,N.jsx)($s,{preview:D,hash:t??"",t:r})]})}var de=require("react/jsx-runtime");function Ks(e,t){let n=0,r=0,o=0;for(let i of e)for(let a of i.files){let s=t.get(a.path);s!==void 0&&(n+=s.additions??0,r+=s.deletions??0,o+=1)}return{additions:n,deletions:r,counted:o}}function Ao({groups:e,stats:t,t:n,onOpen:r,onFileMenu:o}){let i=e.reduce((s,c)=>s+c.files.length,0),a=Ks(e,t);return(0,de.jsxs)("section",{className:"gx-detail","data-testid":"git-working-tree",children:[(0,de.jsxs)("header",{className:"gx-detail-head",children:[(0,de.jsx)("strong",{className:"gx-detail-subject",children:n("uncommitted.title")}),(0,de.jsx)("span",{className:"gx-count",children:`${String(i)} ${n("uncommitted.files")}`}),(0,de.jsx)("span",{className:"gx-spacer"}),a.counted===0?null:(0,de.jsxs)("span",{className:"gx-detail-stats",children:[(0,de.jsx)("span",{className:"gx-add",children:`+${String(a.additions)}`}),(0,de.jsx)("span",{className:"gx-del",children:`-${String(a.deletions)}`})]})]}),(0,de.jsx)("div",{className:"gx-detail-body","data-testid":"git-working-tree-body",children:e.map(s=>(0,de.jsxs)("div",{className:"gx-detail-group",children:[(0,de.jsxs)("div",{className:"gx-group-head",children:[(0,de.jsx)("span",{className:"gx-group-dir",children:s.dir===""?n("changes.root"):s.dir}),(0,de.jsx)("span",{className:"gx-count",children:s.files.length})]}),s.files.map(c=>(0,de.jsxs)("button",{type:"button",className:"gx-file","data-status":c.status,"data-directory":c.isDirectory?"true":"false","data-testid":"git-change-file",title:c.isDirectory?`${n(`status.${c.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${c.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{c.isDirectory||r(c.path,1)},onContextMenu:l=>{o!==void 0&&(l.preventDefault(),l.stopPropagation(),o({path:c.path,isDirectory:c.isDirectory,surface:"workspace"},{x:l.clientX,y:l.clientY},l.currentTarget))},onKeyDown:l=>{if(o===void 0||!vt(l))return;l.preventDefault(),l.stopPropagation();let b=l.currentTarget.getBoundingClientRect();o({path:c.path,isDirectory:c.isDirectory,surface:"workspace"},{x:b.left,y:b.bottom},l.currentTarget)},children:[(0,de.jsx)("span",{className:"gx-badge","data-status":c.status,children:at(c.status)}),(0,de.jsxs)("span",{className:"gx-file-name",children:[Ue(c.path),c.origPath===void 0?null:(0,de.jsx)("span",{className:"gx-file-orig",children:Ue(c.origPath)})]}),(0,de.jsx)("span",{className:"gx-file-stats",children:(0,de.jsx)(qs,{stat:t.get(c.path)})})]},c.path))]},s.dir))})]})}function qs({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,de.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,de.jsxs)(de.Fragment,{children:[(0,de.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,de.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}var J=require("react");function Vs(e){return e==="delete-tag"||e==="rename-branch"||e==="delete-branch"}var js=/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;function pt(e){return js.test(e)}function No(e){let t=e.trim();return t===""?"nameRequired":t!==e||e==="HEAD"||e.startsWith("-")?"nameShape":e.startsWith("refs/")?"nameRefs":/\s/u.test(e)||e.includes("..")||e.includes("@{")?"nameShape":null}function Lo(e,t){return{kind:e,target:t,name:"",tagKind:"lightweight",message:"",phase:"editing",...e==="merge"?{noFastForward:!1}:{},...e==="reset"?{resetMode:"soft"}:{}}}function Io(e,t,n){return{kind:e,target:n,ref:t,name:"",tagKind:"lightweight",message:"",phase:"editing"}}function Ho(e,t){return{kind:"checkout",target:t,ref:e,name:"",tagKind:"lightweight",message:"",phase:"editing"}}function Fo(e,t){return e.phase==="submitting"?e:{...e,...t,issue:void 0,error:void 0,notice:void 0}}function Us(e,t,n,r){if(!pt(e.target.hash))return{ok:!1,issue:"hashIncomplete"};if(e.kind==="checkout")return e.ref!==void 0&&e.ref.kind==="tag"?{ok:!0,request:{sessionId:t,operation:"checkout-tag",name:e.ref.name}}:{ok:!0,request:{sessionId:t,operation:"checkout",hash:e.target.hash}};if(e.kind==="merge"||e.kind==="rebase")return Xs(e,t,n);if(e.kind==="cherry-pick")return Po(e,"cherry-pick",t);if(e.kind==="revert")return Po(e,"revert",t);if(e.kind==="reset")return Ys(e,t,n,r);if(Vs(e.kind))return Js(e,t,n,r);let o=No(e.name);return o!==null?{ok:!1,issue:o}:e.kind==="add-tag"?e.tagKind==="annotated"&&e.message.trim()===""?{ok:!1,issue:"messageRequired"}:{ok:!0,request:{sessionId:t,operation:"add-tag",hash:e.target.hash,name:e.name,kind:e.tagKind,...e.tagKind==="annotated"?{message:e.message}:{}}}:{ok:!0,request:{sessionId:t,operation:"create-branch",hash:e.target.hash,name:e.name,checkout:e.checkout===!0}}}function Ys(e,t,n,r){let o=n!==void 0&&pt(n)?{expectedHead:n}:{},i=e.resetMode??"soft",a=Mn(e,r);return a!==null?{ok:!1,issue:a}:i!=="hard"?{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,...o}}:{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,expectedBranch:r??"",...o}}}function Mn(e,t){return e.kind!=="reset"||(e.resetMode??"soft")!=="hard"?null:t==null||t===""||e.name===""?"branchConfirm":e.name!==t?"branchMismatch":null}function Js(e,t,n,r){let o=e.ref;if(o===void 0)return{ok:!1,issue:"refMissing"};let i=En(e,r);if(i!==null)return{ok:!1,issue:i};let a=n!==void 0&&pt(n)?{expectedHead:n}:{};if(e.kind==="delete-tag")return{ok:!0,request:{sessionId:t,operation:"delete-tag",hash:e.target.hash,name:o.name,...a}};if(e.kind==="delete-branch")return{ok:!0,request:{sessionId:t,operation:"delete-branch",hash:e.target.hash,name:o.name,...a}};let s=No(e.name);return s!==null?{ok:!1,issue:s}:{ok:!0,request:{sessionId:t,operation:"rename-branch",hash:e.target.hash,from:o.name,name:e.name,...a}}}function En(e,t){if(e.kind!=="delete-branch")return null;let n=e.ref;return n===void 0?"refMissing":t==null||t===""?null:n.name===t?"branchCurrent":null}function Xs(e,t,n){let r=n!==void 0&&pt(n)?{expectedHead:n}:{};return e.kind==="rebase"?{ok:!0,request:{sessionId:t,operation:"rebase",hash:e.target.hash,...r}}:{ok:!0,request:{sessionId:t,operation:"merge",hash:e.target.hash,noFastForward:e.noFastForward===!0,...r}}}function Po(e,t,n){let r=e.target.parents?.length??0;if(r<=1)return{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash}};let o=e.mainline;return o===void 0?{ok:!1,issue:"mainlineRequired"}:!Number.isInteger(o)||o<1||o>r?{ok:!1,issue:"mainlineRange"}:{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash,mainline:o}}}function Do(e,t,n,r){if(e.phase!=="editing")return{state:e};let o=Us(e,t,n,r);return o.ok?{state:{...e,phase:"submitting",issue:void 0,error:void 0},request:o.request}:{state:{...e,issue:o.issue,error:void 0}}}function Vt(e,t){return{...e,phase:"editing",issue:void 0,error:t}}function Go(e,t){return{...e,phase:"editing",issue:void 0,error:void 0,notice:t}}function Bo(e){if(!e.ok)return e.error.message===""?e.error.code:e.error.message}function zo(e){if(!e.ok||e.outcome!=="partial")return;let t=e.conflictedPaths.join(", ");return t!==""?t:e.message===void 0?"":e.message}var Ee="uncommitted",jt={copyHash:"commit.copy.hash",copySubject:"commit.copy.subject"},Se={checkout:"commit.action.checkout",addTag:"commit.action.addTag",createBranch:"commit.action.createBranch",cherryPick:"commit.action.cherryPick",revert:"commit.action.revert",merge:"commit.action.merge",rebase:"commit.action.rebase",reset:"commit.action.reset"},Te={checkoutTag:"ref.checkoutTag",deleteTag:"ref.deleteTag",copyTag:"ref.copyTag",checkoutBranch:"ref.checkoutBranch",renameBranch:"ref.renameBranch",deleteBranch:"ref.deleteBranch",copyBranch:"ref.copyBranch",copyRemote:"ref.copyRemote"};function An(e){if(!(e===void 0||e.hash===Ee))return e.parents!==void 0&&e.parents.length>1?{hash:e.hash,subject:e.subject,parents:e.parents}:{hash:e.hash,subject:e.subject}}function Oo(e,t,n={}){if(e===void 0)return[];let r=[{id:jt.copyHash,label:t("commit.menu.copyHash"),group:"copy"},{id:jt.copySubject,label:t("commit.menu.copySubject"),group:"copy"}];if(n.canRun!==!0)return r;let o=[],i=!pt(e.hash),a=i?t("commit.menu.disabled.hash"):void 0,s=(c,l,b="create")=>({id:c,label:l,group:b,...i?{disabled:!0,reason:a}:{}});return o.push(s(Se.addTag,t("commit.menu.addTag"))),o.push(s(Se.createBranch,t("commit.menu.createBranch"))),n.canCheckout===!0&&o.push(s(Se.checkout,t("commit.menu.checkout"),"checkout")),n.canReplay===!0&&(o.push(s(Se.cherryPick,t("commit.menu.cherryPick"),"replay")),o.push(s(Se.revert,t("commit.menu.revert"),"replay"))),n.canIntegrate===!0&&(o.push(s(Se.merge,t("commit.menu.merge"),"integrate")),o.push(s(Se.rebase,t("commit.menu.rebase"),"integrate"))),n.canReset===!0&&o.push(s(Se.reset,t("commit.menu.reset"),"reset")),o.push(...r),o}function Wo(e){if(e===Se.checkout)return"checkout";if(e===Se.addTag)return"add-tag";if(e===Se.createBranch)return"create-branch";if(e===Se.cherryPick)return"cherry-pick";if(e===Se.revert)return"revert";if(e===Se.merge)return"merge";if(e===Se.rebase)return"rebase";if(e===Se.reset)return"reset"}function _o(e,t){if(t===jt.copyHash)return e.hash;if(t===jt.copySubject)return e.subject}function $o(e){if(!(e===void 0||e.name===""))return{kind:e.kind,name:e.name,current:e.kind==="branch"&&e.head}}function Ko(e,t,n={}){if(e===void 0)return[];let r=()=>n.canRun===!0?{}:{disabled:!0,reason:n.canRun===!1?t("ref.menu.disabled.noHost"):t("ref.menu.disabled.nextSlice")};switch(e.kind){case"tag":return[{id:Te.checkoutTag,label:t("ref.menu.checkoutTag"),group:"ref",...r()},{id:Te.deleteTag,label:t("ref.menu.deleteTag"),group:"ref",...r()},{id:Te.copyTag,label:t("ref.menu.copyTag"),group:"copy"}];case"branch":return[{id:Te.checkoutBranch,label:t("ref.menu.checkoutBranch"),group:"ref",...e.current===!0?{disabled:!0,reason:t("ref.menu.disabled.currentBranch")}:r()},{id:Te.renameBranch,label:t("ref.menu.renameBranch"),group:"ref",...r()},{id:Te.deleteBranch,label:t("ref.menu.deleteBranch"),group:"ref",...e.current===!0?{disabled:!0,reason:t("ref.menu.disabled.deleteCurrent")}:r()},{id:Te.copyBranch,label:t("ref.menu.copyBranch"),group:"copy"}];case"remote":return[{id:Te.copyRemote,label:t("ref.menu.copyRemote"),group:"copy"}]}}function Zs(e){if(e===Te.deleteTag)return"delete-tag";if(e===Te.renameBranch)return"rename-branch";if(e===Te.deleteBranch)return"delete-branch"}function Qs(e,t){let n=Zs(e);if(n!==void 0&&t.kind!=="remote"&&n==="delete-tag"==(t.kind==="tag"))return{kind:n,ref:{kind:t.kind,name:t.name}}}function qo(e,t){return e===Te.checkoutTag?t.kind==="tag"?{kind:"checkout-tag",ref:{kind:"tag",name:t.name}}:void 0:e===Te.checkoutBranch?t.kind==="branch"&&t.current!==!0?{kind:"checkout-branch",ref:{kind:"branch",name:t.name}}:void 0:Qs(e,t)}function Vo(e,t){switch(e.kind){case"tag":return t===Te.copyTag?e.name:void 0;case"branch":return t===Te.copyBranch?e.name:void 0;case"remote":return t===Te.copyRemote?e.name:void 0}}function Ut(e,t=40){if(e.length<=t)return e;let n=t-3,r=Math.ceil(n*.6),o=n-r;return`${e.slice(0,r)}...${e.slice(e.length-o)}`}var ec={main:"trunk",master:"trunk",trunk:"trunk",prod:"trunk",production:"trunk",stable:"trunk",develop:"develop",development:"develop",dev:"develop",devel:"develop",next:"develop",staging:"develop",stage:"develop",preview:"develop",integration:"develop",nightly:"develop",feat:"feature",feature:"feature",features:"feature",fix:"fix",fixes:"fix",bugfix:"fix",bugfixes:"fix",hotfix:"fix",hotfixes:"fix",bug:"fix",bugs:"fix",release:"release",releases:"release",rel:"release",rc:"release",publish:"release",dist:"release",deploy:"release",docs:"docs",doc:"docs",documentation:"docs",readme:"docs",notes:"docs",chore:"chore",chores:"chore",build:"chore",ci:"chore",test:"chore",tests:"chore",testing:"chore",refactor:"chore",perf:"chore",style:"chore",lint:"chore",deps:"chore",dependabot:"chore",renovate:"chore"},jo=String.raw`(?:@[^/@\s]+/)?[^/@\s]+@`,Uo=String.raw`(?:\+[0-9A-Za-z][0-9A-Za-z.-]*)?`,tc=new RegExp(String.raw`^(?:${jo})?v?\d+\.\d+\.\d+-[0-9A-Za-z][0-9A-Za-z.-]*${Uo}$`,"u"),nc=new RegExp(String.raw`^v?\d+\.\d+(?:\.\d+)?${Uo}$`,"u"),rc=new RegExp(String.raw`^${jo}\d+\.\d+(?:\.\d+)?$`,"u");function oc(e){let t=e.indexOf("/");return t===-1?e:e.slice(t+1)}function ic(e){let t=e.indexOf("/"),n=(t===-1?e:e.slice(0,t)).toLowerCase();return ec[n]??"other"}function ac(e){return tc.test(e)?"tag-prerelease":nc.test(e)?"tag-release":rc.test(e)?"tag-package":"tag-other"}function Yo(e,t){return e==="tag"?ac(t):ic(e==="remote"?oc(t):t)}var ce=require("react"),Xo=require("react-dom");var ae=require("react/jsx-runtime"),sc=320;var Yt=5,wt=8,Jo=200,cc=26;function Pn(e,t){return e.name.localeCompare(t.name)}function lc(e,t){let n=e.map(a=>({ref:a.name,kind:a.kind,name:a.name,head:a.head})),r=n.filter(a=>a.kind==="branch").sort(Pn),o=n.filter(a=>a.kind==="remote").sort(Pn),i=n.filter(a=>a.kind==="tag").sort(Pn);return[{label:"",rows:[{ref:void 0,kind:"all",name:t("history.scope.all"),head:!1}]},...r.length===0?[]:[{label:t("history.scope.local"),rows:r}],...o.length===0?[]:[{label:t("history.scope.remote"),rows:o}],...i.length===0?[]:[{label:t("history.scope.tags"),rows:i}]]}function dc(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.rows.filter(a=>a.ref===void 0||a.name.toLowerCase().includes(n));i.length>0&&r.push({label:o.label,rows:i})}return r}function uc(e){return e.flatMap(t=>[...t.rows])}function mc(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[a,s]=o;a>r&&n.push((0,ae.jsx)("span",{children:e.slice(r,a)},`plain-${String(i)}`)),n.push((0,ae.jsx)("span",{className:"gx-branch-match",children:e.slice(a,s)},`hit-${String(i)}`)),r=s}),r<e.length&&n.push((0,ae.jsx)("span",{children:e.slice(r)},"tail")),n}function pc(e,t){if(t==="")return[];let n=e.toLowerCase(),r=[],o=0;for(;;){let i=n.indexOf(t,o);if(i<0)break;r.push([i,i+t.length]),o=i+t.length}return r}function fc(){return(0,ae.jsxs)("svg",{className:"gx-scope-glyph",width:"11",height:"11",viewBox:"0 0 12 12","aria-hidden":"true",focusable:"false",children:[(0,ae.jsx)("circle",{cx:"3",cy:"2.5",r:"1.6",fill:"none",stroke:"currentColor",strokeWidth:"1.1"}),(0,ae.jsx)("circle",{cx:"3",cy:"9.5",r:"1.6",fill:"none",stroke:"currentColor",strokeWidth:"1.1"}),(0,ae.jsx)("circle",{cx:"9",cy:"4.5",r:"1.6",fill:"none",stroke:"currentColor",strokeWidth:"1.1"}),(0,ae.jsx)("path",{d:"M3 4.1v3.8",stroke:"currentColor",strokeWidth:"1.1",fill:"none"}),(0,ae.jsx)("path",{d:"M9 6.1c0 2-2.2 1.6-4.6 2.4",stroke:"currentColor",strokeWidth:"1.1",fill:"none"})]})}function hc(){return(0,ae.jsx)("svg",{className:"gx-scope-chevron",width:"8",height:"8",viewBox:"0 0 8 8","aria-hidden":"true",focusable:"false",children:(0,ae.jsx)("path",{d:"M1.5 3l2.5 2.5L6.5 3",fill:"none",stroke:"currentColor",strokeWidth:"1.2"})})}function gc(e,t){let[n,r]=(0,ce.useState)(void 0);return(0,ce.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let a=i.getBoundingClientRect(),s=Math.min(sc,Math.max(160,window.innerWidth-wt*2)),c=Math.min(Math.max(a.left,wt),window.innerWidth-s-wt),l=window.innerHeight-a.bottom-wt-Yt,b=a.top-wt-Yt;if(l<Jo&&b>l){r({left:c,bottom:window.innerHeight-a.top+Yt,width:s,maxHeight:b});return}r({left:c,top:a.bottom+Yt,width:s,maxHeight:Math.max(Jo,l)})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function Zo({current:e,refs:t,t:n,onPick:r}){let[o,i]=(0,ce.useState)(!1),[a,s]=(0,ce.useState)(""),[c,l]=(0,ce.useState)(0),b=(0,ce.useRef)(null),v=(0,ce.useRef)(null),d=(0,ce.useRef)(null),u=(0,ce.useRef)(null),x=(0,ce.useRef)(null),R=(0,ce.useId)(),I=(0,ce.useId)(),G=(0,ce.useMemo)(()=>dc(lc(t,n),a),[t,a,n]),w=(0,ce.useMemo)(()=>uc(G),[G]),D=gc(o,v),M=(0,ce.useCallback)(()=>{i(!1),s("")},[]),B=(0,ce.useCallback)(z=>{M(),r(z.ref),v.current?.focus({preventScroll:!0})},[M,r]);(0,ce.useEffect)(()=>{l(0)},[w]),(0,ce.useEffect)(()=>{o||s("")},[o]),(0,ce.useLayoutEffect)(()=>{o&&u.current?.focus({preventScroll:!0})},[o]),(0,ce.useEffect)(()=>{x.current?.scrollIntoView?.({block:"nearest"})},[c,w]),(0,ce.useEffect)(()=>{if(!o)return;let z=g=>{let E=g.target;E instanceof Node&&b.current?.contains(E)!==!0&&d.current?.contains(E)!==!0&&i(!1)},h=g=>{g.key!=="Escape"||g.isComposing||(g.preventDefault(),i(!1),v.current?.focus({preventScroll:!0}))};return document.addEventListener("pointerdown",z,!0),document.addEventListener("keydown",h),()=>{document.removeEventListener("pointerdown",z,!0),document.removeEventListener("keydown",h)}},[o]);let Q=z=>{if(!(z.metaKey||z.ctrlKey||z.altKey)&&!z.nativeEvent.isComposing){if(z.key==="ArrowDown"||z.key==="ArrowUp"){if(z.preventDefault(),w.length===0)return;let h=z.key==="ArrowDown"?1:-1;l(g=>(g+h+w.length)%w.length);return}if(z.key==="Enter"){let h=w[c];if(h===void 0)return;z.preventDefault(),B(h)}}},j=e===void 0?n("history.scope.all"):Ut(e,cc),_=e===void 0?n("history.scope.triggerAll"):`${n("history.scope.title")}: ${e}`,ue=a.trim().toLowerCase(),ee=(0,ae.jsxs)("div",{ref:d,id:I,className:"gx-scope-panel","data-testid":"gx-scope-panel",role:"dialog","aria-label":n("history.scope.title"),style:D,children:[(0,ae.jsx)("input",{ref:u,type:"text",className:"gx-scope-search","data-testid":"gx-scope-search",value:a,placeholder:n("history.scope.search"),"aria-label":n("history.scope.search"),autoComplete:"off",spellCheck:!1,onChange:z=>s(z.currentTarget.value),onKeyDown:Q}),(0,ae.jsxs)("div",{className:"gx-scope-list",id:R,role:"listbox","aria-label":n("history.scope.title"),children:[t.length===0?(0,ae.jsx)("div",{className:"gx-scope-hint",children:n("history.scope.empty")}):null,w.length===0?(0,ae.jsx)("div",{className:"gx-scope-nomatch","data-testid":"gx-scope-no-match",children:n("history.scope.noMatch")}):null,G.map(z=>(0,ae.jsxs)("div",{className:"gx-scope-band",role:"group","aria-label":z.label===""?void 0:z.label,children:[z.label===""?null:(0,ae.jsx)("div",{className:"gx-scope-band-label",children:z.label}),z.rows.map(h=>{let g=w.indexOf(h),E=g===c,V=h.ref===e;return(0,ae.jsxs)("button",{ref:E?x:void 0,type:"button",role:"option","aria-selected":V,"data-active":E?"true":void 0,"data-selected":V?"true":void 0,className:"gx-scope-row","data-testid":`gx-scope-row-${h.ref??"all"}`,title:h.ref??n("history.scope.hint"),onMouseEnter:()=>l(g),onClick:()=>B(h),children:[(0,ae.jsx)("span",{className:"gx-scope-row-name",children:mc(h.name,h.ref===void 0?[]:pc(h.name,ue))}),h.head?(0,ae.jsx)("span",{className:"gx-scope-tag",children:n("history.scope.current")}):null,V?(0,ae.jsx)("span",{className:"gx-scope-check","aria-hidden":"true",children:"\u2713"}):null]},h.ref??"all")})]},z.label===""?"all":z.label))]})]});return(0,ae.jsxs)("div",{className:"gx-scope",ref:b,"data-testid":"gx-scope",children:[(0,ae.jsxs)("button",{ref:v,type:"button",className:"gx-scope-trigger","data-testid":"gx-scope-trigger","data-scoped":e===void 0?"false":"true","aria-haspopup":"dialog","aria-expanded":o,"aria-controls":o?I:void 0,"aria-label":_,title:_,onClick:()=>{o?M():i(!0)},children:[(0,ae.jsx)(fc,{}),(0,ae.jsx)("span",{className:"gx-scope-name","data-testid":"gx-scope-name",children:j}),(0,ae.jsx)(hc,{})]}),o?bc(ee):null]})}function bc(e){return typeof document>"u"?e:(0,Xo.createPortal)(e,document.body)}var kt=require("react/jsx-runtime");function Qo(e){return`var(--gx-lane-${String(Math.abs(e)%8)})`}function ei({row:e,laneCount:t,height:n}){let r=Math.min(116,Math.max(36,t*12)),o=r/Math.max(1,t),i=c=>c*o+o/2,a=n/2,s=e.segments.map((c,l)=>{let b=i(c.from),v=i(c.to),d=c.kind==="pass"?`M ${String(b)} 0 L ${String(v)} ${String(n)}`:c.kind==="into"?`M ${String(b)} 0 C ${String(b)} ${String(n*.55)}, ${String(v)} ${String(n*.45)}, ${String(v)} ${String(a)}`:`M ${String(b)} ${String(a)} C ${String(b)} ${String(n*.55)}, ${String(v)} ${String(n*.45)}, ${String(v)} ${String(n)}`;return(0,kt.jsx)("path",{d,fill:"none",stroke:Qo(c.color),strokeWidth:1.4,strokeLinecap:"round"},`${c.kind}-${String(c.from)}-${String(c.to)}-${String(l)}`)});return(0,kt.jsxs)("svg",{className:"gx-graph",width:r,height:n,viewBox:`0 0 ${String(r)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:[s,(0,kt.jsx)("circle",{cx:i(e.lane),cy:a,r:e.merge?4:3.2,fill:Qo(e.color),stroke:"var(--gx-panel)",strokeWidth:1})]})}var Nn="git-explorer.leftColumnWidth";function yc(e){return Math.min(560,Math.max(240,e))}function ti(e){if(e==null)return null;let t;try{t=e.getItem(Nn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<240||n>560?null:n}function ni(e,t){let n=Math.round(yc(t));if(e!=null)try{e.setItem(Nn,String(n))}catch{}return n}function ri(e){if(e!=null)try{e.removeItem(Nn)}catch{}}var Jt=[{id:"time",min:56,max:160,fallback:84},{id:"author",min:56,max:200,fallback:96},{id:"hash",min:48,max:120,fallback:68}],In="git-explorer.historyColumns";var Ye={time:84,author:96,hash:68};function oi(e){return Jt.find(n=>n.id===e)??{id:e,min:48,max:400,fallback:96}}function xc(e,t){let n=oi(e);return Math.min(n.max,Math.max(n.min,t))}function Ln(e,t){let n=e[t];if(typeof n!="number"||!Number.isFinite(n))return null;let r=oi(t);return n<r.min||n>r.max?null:n}function vc(e){let t;try{t=JSON.parse(e)}catch{return null}return typeof t!="object"||t===null||Array.isArray(t)?null:t}function Hn(e){if(e==null)return Ye;let t;try{t=e.getItem(In)}catch{return Ye}if(t===null)return Ye;let n=vc(t);return n===null?Ye:{time:Ln(n,"time")??Ye.time,author:Ln(n,"author")??Ye.author,hash:Ln(n,"hash")??Ye.hash}}function wc(e,t){if(e==null)return;let n={};for(let r of Jt){let o=t[r.id];o!==Ye[r.id]&&(n[r.id]=o)}try{Object.keys(n).length===0?e.removeItem(In):e.setItem(In,JSON.stringify(n))}catch{}}function Fn(e,t,n){let r=Math.round(xc(t,n)),o={...Hn(e),[t]:r};return wc(e,o),o}var H=require("react/jsx-runtime");var kc=12;function Cc(e,t,n,r){if(e===void 0)return;if(e===Ee)return n?0:void 0;let o=t.findIndex(i=>i.hash===e);return o<0?void 0:o+r}function Dn(e){return Math.min(116,Math.max(36,e*12))}function Rc(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function ii(e){return e.nativeEvent.isComposing?!1:e.key==="ContextMenu"?!e.altKey&&!e.ctrlKey&&!e.metaKey:e.key==="F10"&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey}function Sc(e,t){if(!(e.target instanceof Element))return;let n=e.target.closest("[data-ref-kind]");if(n===null)return;let r=n.dataset.refKind,o=n.dataset.refName;return t.find(i=>i.kind===r&&i.name===o)}function Tc({commit:e,rowIndex:t,row:n,laneCount:r,rowHeight:o,top:i,selected:a,head:s,cursor:c,onSelect:l,onOpenMenu:b,onOpenRefMenu:v}){return(0,H.jsxs)("button",{type:"button",className:"gx-row",style:{top:i},"data-selected":a?"true":"false","data-head":s?"true":"false","data-cursor":c?"true":"false","data-row-index":String(t),"data-testid":"git-history-row",title:`${e.hash.slice(0,7)} ${e.subject}`,onClick:()=>l(e.hash),onContextMenu:d=>{let u=Sc(d,e.refs),x=u===void 0?void 0:$o(u);if(x!==void 0&&v!==void 0){d.preventDefault(),d.stopPropagation(),v(x,d.clientX,d.clientY,d.currentTarget);return}b!==void 0&&(d.preventDefault(),d.stopPropagation(),b(d.clientX,d.clientY,d.currentTarget))},onKeyDown:d=>{if(b===void 0||!ii(d))return;d.preventDefault(),d.stopPropagation();let u=d.currentTarget.getBoundingClientRect();b(u.left,u.bottom,d.currentTarget)},children:[n===void 0?(0,H.jsx)("span",{className:"gx-graph",style:{width:Dn(r)}}):(0,H.jsx)(ei,{row:n,laneCount:r,height:o}),(0,H.jsxs)("span",{className:"gx-subject",children:[(0,H.jsx)("span",{className:"gx-refs","data-testid":"git-history-refs",children:e.refs.map(d=>(0,H.jsxs)("span",{className:"gx-ref","data-kind":d.kind,"data-ref-kind":d.kind,"data-ref-name":d.name,"data-tone":Yo(d.kind,d.name),children:[(0,H.jsx)("span",{className:"gx-ref-name",children:Ut(d.name)}),(0,H.jsx)("span",{className:"gx-ref-tip",role:"tooltip",children:d.name})]},`${d.kind}:${d.name}`))}),(0,H.jsx)("span",{className:"gx-subject-text",children:e.subject})]}),(0,H.jsx)("span",{className:"gx-time",title:new Date(e.time*1e3).toLocaleString(),children:kn(e.time)}),(0,H.jsx)("span",{className:"gx-author",children:e.author}),(0,H.jsx)("span",{className:"gx-hash",children:e.hash.slice(0,7)})]})}function Mc({summary:e,laneCount:t,rowHeight:n,top:r,selected:o,cursor:i,t:a,onSelect:s}){let c=Dn(t),b=c/Math.max(1,t)/2,v=0,d=0,u=0;for(let x of e.groups)for(let R of x.files){let I=e.stats.get(R.path);I!==void 0&&(v+=I.additions??0,d+=I.deletions??0,u+=1)}return(0,H.jsxs)("button",{type:"button",className:"gx-row gx-uncommitted",style:{top:r},"data-selected":o?"true":"false","data-cursor":i?"true":"false","data-testid":"git-uncommitted-row",title:a("uncommitted.hint"),onClick:s,children:[(0,H.jsx)("svg",{className:"gx-graph",width:c,height:n,viewBox:`0 0 ${String(c)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:(0,H.jsx)("circle",{"data-testid":"git-uncommitted-node",cx:b,cy:n/2,r:3.6,fill:"none",stroke:"var(--gx-accent)",strokeWidth:1.6,"aria-hidden":"true"})}),(0,H.jsx)("span",{className:"gx-subject gx-uncommitted-label",children:(0,H.jsx)("span",{className:"gx-subject-text",children:`${a("uncommitted.label")} (${String(e.fileCount)})`})}),(0,H.jsx)("span",{className:"gx-time",children:u===0?null:(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)("span",{className:"gx-add",children:`+${String(v)}`})," ",(0,H.jsx)("span",{className:"gx-del",children:`-${String(d)}`})]})}),(0,H.jsx)("span",{className:"gx-author"}),(0,H.jsx)("span",{className:"gx-hash"})]})}var Ec=[{id:"graph",key:"history.col.graph"},{id:"subject",key:"history.col.subject"},{id:"time",key:"history.col.time"},{id:"author",key:"history.col.author"},{id:"hash",key:"history.col.hash"}];function Ac({spec:e,width:t,label:n,hint:r,onPreview:o,onCommit:i,onReset:a}){let s=(0,J.useRef)(null),c=(0,J.useRef)({spec:e,width:t,label:n,hint:r,onPreview:o,onCommit:i,onReset:a});c.current={spec:e,width:t,label:n,hint:r,onPreview:o,onCommit:i,onReset:a};let l=(0,J.useRef)(void 0),b=(0,J.useRef)(null);if(b.current===null){let v=()=>c.current;b.current={axis:"x",direction:1,bounds:()=>({min:v().spec.min,max:v().spec.max}),measure:()=>(l.current=v().width,v().width),value:()=>v().width,preview:d=>{let u=v();u.onPreview(u.spec.id,d)},commit:d=>{let u=v();u.onCommit(u.spec.id,d),l.current=void 0},restore:d=>{let u=v();u.onPreview(u.spec.id,d??u.width),l.current=void 0},onReset:()=>{let d=v();d.onReset(d.spec.id),l.current=void 0},limit:8,get label(){return v().label},get valuemin(){return v().spec.min},get valuemax(){return v().spec.max}}}return(0,J.useEffect)(()=>{let v=s.current,d=b.current;if(!(v===null||d===null))return xt(v,d)},[]),(0,H.jsx)("span",{ref:s,className:"gx-col-handle",title:r,tabIndex:0,"data-testid":`gx-col-handle-${e.id}`})}function Pc({widths:e,gutter:t,t:n,onPreview:r,onCommit:o,onReset:i}){let a=s=>Jt.find(c=>c.id===s);return(0,H.jsx)("div",{className:"gx-colhead","data-testid":"git-history-colhead",style:{paddingRight:t===0?void 0:t},children:Ec.map(s=>{let c=s.id==="graph"||s.id==="subject"?void 0:a(s.id);return(0,H.jsxs)("span",{className:`gx-colhead-cell gx-colhead-${s.id}`,children:[(0,H.jsx)("span",{className:"gx-colhead-label",children:n(s.key)}),c===void 0?null:(0,H.jsx)(Ac,{spec:c,width:e[c.id],label:`${n("history.col.resize")}: ${n(s.key)}`,hint:n("history.col.resizeHint"),onPreview:r,onCommit:o,onReset:i})]},s.id)})})}function ai(e){let{commits:t,graph:n,selectedHash:r,headHash:o,total:i,hasMore:a,loadingMore:s,loadError:c,searching:l,search:b,scope:v,t:d,onSelect:u,onLoadMore:x,onSearch:R,onCommitScope:I,onSelectUncommitted:G,onCommitMenu:w,onRefMenu:D,memory:M}=e,B=(0,J.useRef)(null),[Q,j]=(0,J.useState)(0),[_,ue]=(0,J.useState)(0),ee=(0,J.useRef)(!1),[z]=(0,J.useState)(()=>e.columnStorage===void 0?Rc():e.columnStorage),[h,g]=(0,J.useState)(()=>Hn(z)),[E,V]=(0,J.useState)(0),Y=Cr(Jr),[A,K]=(0,J.useState)(void 0),X=e.workingTree,y=X!==void 0&&X.fileCount>0,C=y?1:0,q=t.length+C,S=r===void 0?-1:r===Ee?y?0:-1:t.findIndex(m=>m.hash===r)+(y?1:0),re=A===void 0?void 0:A<C?Ee:t[A-C]?.hash,me=(0,J.useRef)(void 0),se=(0,J.useCallback)(m=>{if(M!==void 0){let F=m===void 0?void 0:m<C?Ee:t[m-C]?.hash;F===void 0?delete M.cursor:M.cursor=F}K(m)},[M,t,C]),Me=(0,J.useRef)(M?.cursor),ve=(0,J.useRef)(M?.scrollTop);(0,J.useEffect)(()=>{if(Me.current===void 0)return;if(A!==void 0){Me.current=void 0;return}let m=Cc(Me.current,t,y,C);m!==void 0&&(Me.current=void 0,se(m))},[t,A,y,C]),(0,J.useEffect)(()=>{let m=B.current,F=ve.current;m===null||F===void 0||(ve.current=void 0,m.scrollTop=F,j(m.scrollTop))},[]),(0,J.useEffect)(()=>{let m=B.current;if(m===null)return;let F=()=>{ue(m.clientHeight),V(Math.max(0,m.offsetWidth-m.clientWidth))};if(F(),typeof ResizeObserver>"u")return;let te=new ResizeObserver(F);return te.observe(m),()=>te.disconnect()},[t.length]),(0,J.useEffect)(()=>{s||(ee.current=!1)},[s]);let ge=(0,J.useCallback)(()=>{!a||s||ee.current||(ee.current=!0,x())},[a,s,x]),Z=m=>{let F=m.currentTarget;j(F.scrollTop),M!==void 0&&(M.scrollTop=F.scrollTop),F.scrollTop+F.clientHeight>=F.scrollHeight-160&&ge()};(0,J.useEffect)(()=>{let m=re;if(m===void 0)return;let F=m===Ee?y?0:-1:t.findIndex(te=>te.hash===m)+C;F!==A&&F>=0?se(F):F<0&&se(void 0)},[t,A,re,y,C]),(0,J.useEffect)(()=>{let m=me.current!==r;me.current=r,!(!m||A===void 0||r===void 0)&&S>=0&&S!==A&&se(S)},[r,t,A,S]),(0,J.useEffect)(()=>{if(A===void 0)return;let m=B.current;if(m===null)return;let F=Xr({scrollTop:m.scrollTop,viewport:m.clientHeight===0?480:m.clientHeight,rowHeight:Y,index:A,rowCount:q});F!==m.scrollTop&&(m.scrollTop=F,j(F),M!==void 0&&(M.scrollTop=F))},[A,q,Y,M]),(0,J.useEffect)(()=>{if(A===void 0)return;let m=A-C;m<0||!$r(m,t.length,kc)||ge()},[A,t.length,ge,C]);let Be=(0,J.useCallback)(m=>{if(w!==void 0&&ii(m)){let Le=A??(S>=0?S:void 0);if(Le===void 0||Le<C)return;let We=t[Le-C];if(We===void 0)return;let Ce=An(We);if(Ce===void 0)return;m.preventDefault(),se(Le);let dt=B.current?.querySelector(`[data-testid="git-history-row"][data-row-index="${String(Le)}"]`),ft=dt?.getBoundingClientRect();w(Ce,{x:ft?.left??0,y:ft?.bottom??0},dt??m.currentTarget);return}let F=Bt({key:m.key,composing:m.nativeEvent.isComposing,alt:m.altKey,ctrl:m.ctrlKey,meta:m.metaKey,shift:m.shiftKey});if(F===null)return;m.preventDefault();let te=A??(S>=0?S:void 0),ye=zt(te,F,q,Gt(_===0?480:_,Y));if(ye===void 0)return;if(se(ye),ye===0&&y){G?.();return}let Ke=t[ye-C];Ke!==void 0&&u(Ke.hash)},[t,A,y,_,w,u,G,q,Y,C,S]),lt=_t(Array.from({length:q},(m,F)=>F),{scrollTop:Q,height:_===0?480:_,rowHeight:Y}),ze=Math.max(1,Qr(n)),Ne=(0,J.useCallback)((m,F)=>{g(te=>({...te,[m]:F}))},[]),we=(0,J.useCallback)((m,F)=>{g(Fn(z,m,F))},[z]),Fe=(0,J.useCallback)(m=>{g(Fn(z,m,Ye[m]))},[z]),rt=(0,J.useMemo)(()=>({"--gx-col-graph":`${String(Dn(ze))}px`,"--gx-col-time":`${String(h.time)}px`,"--gx-col-author":`${String(h.author)}px`,"--gx-col-hash":`${String(h.hash)}px`,"--gx-row-h":`${String(Y)}px`}),[ze,Y,h]),De=b.trim()!==""||v?.ref!==void 0,ke=De?d("history.noMatch"):e.emptyTitle??d("history.empty"),Oe=De?void 0:e.emptyDescription;return(0,H.jsxs)("section",{className:"gx-pane","data-testid":"git-history",style:rt,children:[(0,H.jsxs)("header",{className:"gx-pane-head",children:[(0,H.jsx)("span",{children:d("history.title")}),(0,H.jsx)("span",{className:"gx-count",children:`${String(t.length)} / ${String(i)}`}),(0,H.jsx)("span",{className:"gx-spacer"}),(0,H.jsxs)("div",{className:"gx-filterbar",children:[v===void 0?null:(0,H.jsx)(Zo,{current:v.ref,refs:v.refs,t:d,onPick:v.onPick}),(0,H.jsx)("input",{className:"gx-filter",type:"search",value:b,spellCheck:!1,placeholder:d("history.search"),"aria-label":d("history.search"),title:d("history.searchHint"),"data-testid":"gx-history-search",onChange:m=>R(m.currentTarget.value),onKeyDown:m=>{m.key!=="Enter"||m.nativeEvent.isComposing||I!==void 0&&(m.preventDefault(),I())}})]})]}),t.length===0&&!(y&&!De)?(0,H.jsxs)("div",{className:"gx-empty",children:[(0,H.jsx)("strong",{children:ke}),Oe===void 0?null:(0,H.jsx)("span",{children:Oe}),e.onRetry===void 0?null:(0,H.jsx)("button",{type:"button",className:"gx-btn",onClick:e.onRetry,children:e.retryLabel??d("action.retry")})]}):(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(Pc,{widths:h,gutter:E,t:d,onPreview:Ne,onCommit:we,onReset:Fe}),(0,H.jsx)("div",{className:"gx-scroll",ref:B,tabIndex:0,"data-testid":"git-history-scroll","data-page-keys":"bare",onScroll:Z,onKeyDown:Be,children:(0,H.jsx)("div",{className:"gx-vlist",style:{height:q*Y},children:lt.rows.map(m=>{let F=m*Y;if(m===0&&y&&X!==void 0)return(0,H.jsx)(Mc,{summary:X,laneCount:ze,rowHeight:Y,top:F,selected:r===Ee,cursor:A===0,t:d,onSelect:()=>{se(0),G?.()}},"uncommitted");let te=m-C,ye=t[te];return ye===void 0?null:(0,H.jsx)(Tc,{commit:ye,rowIndex:m,row:n[te],laneCount:ze,rowHeight:Y,top:F,selected:ye.hash===r,head:ye.hash===o,cursor:m===A,onSelect:Ke=>{se(m),u(Ke)},onOpenMenu:w===void 0?void 0:(Ke,Le,We)=>{let Ce=An(ye);Ce!==void 0&&(se(m),w(Ce,{x:Ke,y:Le},We))},onOpenRefMenu:D===void 0?void 0:(Ke,Le,We,Ce)=>D(Ke,{x:Le,y:We},Ce)},ye.hash)})})})]}),(0,H.jsxs)("footer",{className:"gx-loadbar",children:[(0,H.jsx)("span",{children:`${d("history.loaded")} ${String(t.length)}`}),c===void 0?null:(0,H.jsx)("span",{className:"gx-del",children:c}),l?(0,H.jsx)("span",{className:"gx-search-status",children:d("history.searching")}):null,(0,H.jsx)("span",{className:"gx-spacer"}),a?(0,H.jsx)("button",{type:"button",className:"gx-linkbtn",disabled:s,onClick:ge,children:d(s?"history.loading":"history.loadMore")}):(0,H.jsx)("span",{children:t.length===0?"":d("history.noMore")})]})]})}var Je=require("react");var T=require("react/jsx-runtime"),Nc={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},Lc={position:"fixed",zIndex:61,width:"min(320px, calc(100vw - 16px))",padding:12,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 12px 32px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},tt={display:"flex",flexDirection:"column",gap:4,marginTop:10},Ct={width:"100%",boxSizing:"border-box",padding:"5px 8px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit"},Rt="var(--dsw-alias-label-error, crimson)",Ic={display:"flex",gap:8,marginTop:12,justifyContent:"flex-end"},Gn={padding:"4px 12px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit",cursor:"pointer"};function si(e){return e.slice(0,7)}function Xt(e,t){return t(`commit.action.error.${e}`)}function Hc(e,t){return t(e==="add-tag"?"commit.action.addTag.title":e==="create-branch"?"commit.action.createBranch.title":e==="cherry-pick"?"commit.action.cherryPick.title":e==="revert"?"commit.action.revert.title":e==="merge"?"commit.action.merge.title":e==="rebase"?"commit.action.rebase.title":e==="reset"?"commit.action.reset.title":e==="delete-tag"?"ref.action.deleteTag.title":e==="rename-branch"?"ref.action.renameBranch.title":e==="delete-branch"?"ref.action.deleteBranch.title":"commit.action.checkout.title")}function Fc(e,t,n){return e.kind==="checkout"?n(t?"commit.action.checkout.submitting":"commit.action.checkout.submit"):e.kind==="cherry-pick"?n(t?"commit.action.cherryPick.submitting":"commit.action.cherryPick.submit"):e.kind==="revert"?n(t?"commit.action.revert.submitting":"commit.action.revert.submit"):e.kind==="merge"?n(t?"commit.action.merge.submitting":"commit.action.merge.submit"):e.kind==="rebase"?n(t?"commit.action.rebase.submitting":"commit.action.rebase.submit"):e.kind==="reset"?n(t?"commit.action.reset.submitting":"commit.action.reset.submit"):e.kind==="delete-tag"?n(t?"ref.action.deleteTag.submitting":"ref.action.deleteTag.submit"):e.kind==="rename-branch"?n(t?"ref.action.renameBranch.submitting":"ref.action.renameBranch.submit"):e.kind==="delete-branch"?n(t?"ref.action.deleteBranch.submitting":"ref.action.deleteBranch.submit"):e.kind==="create-branch"&&e.checkout===!0?n("commit.action.createBranch.submitCheckedOut"):n(t?"commit.action.submitting":"commit.action.submit")}function Bn({value:e,checked:t,label:n,hint:r,disabled:o,onPick:i}){return(0,T.jsxs)("label",{style:{display:"flex",alignItems:"flex-start",gap:6,marginTop:6},children:[(0,T.jsx)("input",{type:"radio",name:"gx-commit-action-reset-mode",value:e,checked:t,disabled:o,onChange:()=>i(e),autoFocus:e==="soft","data-testid":`gx-commit-action-reset-${e}`}),(0,T.jsxs)("span",{children:[(0,T.jsx)("span",{style:{display:"block"},children:n}),(0,T.jsx)("span",{style:{display:"block",opacity:.7},children:r})]})]})}function ci({value:e,checked:t,label:n,onPick:r}){return(0,T.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[(0,T.jsx)("input",{type:"radio",name:"gx-commit-action-tag-kind",value:e,checked:t,onChange:()=>r(e),"data-testid":`gx-commit-action-tag-kind-${e}`}),n]})}function li({state:e,anchor:t,t:n,onEdit:r,onSubmit:o,onClose:i,returnFocus:a,branch:s}){let c=(0,Je.useRef)(null),l=(0,Je.useRef)(a);l.current=a;let[b,v]=(0,Je.useState)({left:t.x,top:t.y}),d=e.phase==="submitting",u=(0,Je.useRef)(i);u.current=i,(0,Je.useEffect)(()=>{let h=c.current;if(h===null)return;let g=8,E=Math.min(Math.max(t.x,g),Math.max(g,window.innerWidth-h.offsetWidth-g)),V=Math.min(Math.max(t.y,g),Math.max(g,window.innerHeight-h.offsetHeight-g));v({left:E,top:V})},[t.x,t.y]),(0,Je.useEffect)(()=>{let h=E=>{d||E.target instanceof Node&&c.current?.contains(E.target)!==!0&&u.current()},g=E=>{E.key!=="Escape"||E.isComposing||d||(E.preventDefault(),E.stopPropagation(),u.current())};return document.addEventListener("pointerdown",h),document.addEventListener("keydown",g,!0),()=>{document.removeEventListener("pointerdown",h),document.removeEventListener("keydown",g,!0)}},[d]),(0,Je.useEffect)(()=>()=>{l.current()?.focus({preventScroll:!0})},[]);let x=Hc(e.kind,n),R=e.error??(e.issue===void 0?void 0:Xt(e.issue,n)),I=e.kind==="create-branch"&&e.checkout===!0,G=e.kind==="cherry-pick"||e.kind==="revert"?e.target.parents?.length??0:0,w=G>1&&e.mainline===void 0,D=e.resetMode??"soft",M=Mn(e,s),B=e.kind==="reset"&&s==null,Q=En(e,s),j=e.ref,_=e.kind==="delete-tag"||e.kind==="delete-branch",ue=h=>{h.preventDefault(),d||o()},ee=(0,T.jsx)("div",{ref:c,className:"gx-commit-action",role:"dialog","aria-label":x,"data-testid":"gx-commit-action",style:{...Nc,...Lc,...b},children:(0,T.jsxs)("form",{onSubmit:ue,noValidate:!0,children:[(0,T.jsx)("strong",{style:{display:"block"},children:x}),(0,T.jsx)("span",{style:{display:"block",marginTop:2,opacity:.7,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},title:`${j===void 0?"":`${j.name} @ `}${e.target.hash} ${e.target.subject}`,children:j===void 0?`${si(e.target.hash)} ${e.target.subject}`:`${j.name} @ ${si(e.target.hash)}`}),e.kind==="checkout"?(0,T.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.checkout.hint")}):e.kind==="cherry-pick"||e.kind==="revert"?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:e.kind==="cherry-pick"?n("commit.action.cherryPick.hint"):n("commit.action.revert.hint")}),G>1?(0,T.jsxs)("label",{style:tt,children:[(0,T.jsx)("span",{children:n("commit.action.mainline")}),(0,T.jsxs)("select",{"data-testid":"gx-commit-action-mainline",style:Ct,value:e.mainline===void 0?"":String(e.mainline),disabled:d,autoFocus:!0,onChange:h=>{let g=h.currentTarget.value;g!==""&&r({mainline:Number(g)})},children:[(0,T.jsx)("option",{value:"",disabled:!0,children:n("commit.action.mainlinePlaceholder")}),Array.from({length:G},(h,g)=>g+1).map(h=>(0,T.jsx)("option",{value:h,children:h},h))]}),w?(0,T.jsx)("span",{"data-testid":"gx-commit-action-mainline-hint",style:{opacity:.7},children:Xt("mainlineRequired",n)}):null]}):null]}):e.kind==="merge"?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.merge.hint")}),(0,T.jsxs)("label",{style:{...tt,flexDirection:"row",alignItems:"center",gap:6},children:[(0,T.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-no-ff",checked:e.noFastForward===!0,disabled:d,onChange:h=>r({noFastForward:h.currentTarget.checked}),autoFocus:!0}),(0,T.jsx)("span",{children:n("commit.action.merge.noFastForward")})]})]}):e.kind==="rebase"?(0,T.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.rebase.hint")}):e.kind==="reset"?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.hint")}),B?(0,T.jsx)("p",{"data-testid":"gx-commit-action-reset-detached",style:{margin:"6px 0 0",opacity:.85},children:n("commit.action.reset.detached")}):null,(0,T.jsxs)("fieldset",{style:{...tt,border:0,padding:0},children:[(0,T.jsx)("legend",{style:{padding:0},children:n("commit.action.reset.mode")}),(0,T.jsx)(Bn,{value:"soft",checked:D==="soft",label:n("commit.action.reset.soft"),hint:n("commit.action.reset.softHint"),disabled:d,onPick:h=>r({resetMode:h})}),(0,T.jsx)(Bn,{value:"mixed",checked:D==="mixed",label:n("commit.action.reset.mixed"),hint:n("commit.action.reset.mixedHint"),disabled:d,onPick:h=>r({resetMode:h})}),(0,T.jsx)(Bn,{value:"hard",checked:D==="hard",label:n("commit.action.reset.hard"),hint:n("commit.action.reset.hardHint"),disabled:d,onPick:h=>r({resetMode:h})})]}),D==="hard"?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.branchHint")}),(0,T.jsxs)("label",{style:tt,children:[(0,T.jsx)("span",{children:n("commit.action.reset.branchLabel")}),(0,T.jsx)("input",{"data-testid":"gx-commit-action-name",style:Ct,value:e.name,placeholder:s??"",spellCheck:!1,autoComplete:"off",disabled:d,onChange:h=>r({name:h.currentTarget.value}),autoFocus:!0})]})]}):null,M===null||e.name===""?null:(0,T.jsx)("div",{"data-testid":"gx-commit-action-reset-warning",style:{marginTop:8,color:"var(--dsw-alias-label-warning, #a15c00)"},children:Xt(M,n)})]}):e.kind==="rename-branch"?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("ref.action.renameBranch.hint")}),(0,T.jsxs)("label",{style:tt,children:[(0,T.jsx)("span",{children:n("ref.action.renameBranch.label")}),(0,T.jsx)("input",{"data-testid":"gx-commit-action-name",style:Ct,value:e.name,placeholder:n("ref.action.renameBranch.placeholder"),spellCheck:!1,autoComplete:"off",disabled:d,onChange:h=>r({name:h.currentTarget.value}),onFocus:h=>h.currentTarget.select(),autoFocus:!0})]})]}):e.kind==="delete-tag"?(0,T.jsx)("p",{"data-testid":"gx-commit-action-danger",style:{margin:"8px 0 0",color:Rt},children:n("ref.action.deleteTag.hint")}):e.kind==="delete-branch"?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("p",{"data-testid":"gx-commit-action-danger",style:{margin:"8px 0 0",color:Rt},children:n("ref.action.deleteBranch.hint")}),Q===null?null:(0,T.jsx)("div",{"data-testid":"gx-commit-action-ref-warning",style:{marginTop:8,color:Rt},children:Xt(Q,n)})]}):(0,T.jsxs)("label",{style:tt,children:[(0,T.jsx)("span",{children:n("commit.action.name")}),(0,T.jsx)("input",{"data-testid":"gx-commit-action-name",style:Ct,value:e.name,placeholder:e.kind==="add-tag"?n("commit.action.namePlaceholder.tag"):n("commit.action.namePlaceholder.branch"),spellCheck:!1,autoComplete:"off",disabled:d,onChange:h=>r({name:h.currentTarget.value}),onFocus:h=>h.currentTarget.select(),autoFocus:!0})]}),e.kind==="create-branch"?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)("label",{style:{...tt,flexDirection:"row",alignItems:"center",gap:6},children:[(0,T.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-checkout",checked:e.checkout===!0,disabled:d,onChange:h=>r({checkout:h.currentTarget.checked})}),(0,T.jsx)("span",{children:n("commit.action.createBranch.checkout")})]}),(0,T.jsx)("p",{style:{margin:"6px 0 0",opacity:.7},children:n(I?"commit.action.createBranch.checkoutHint":"commit.action.createBranch.hint")})]}):null,e.kind==="add-tag"?(0,T.jsxs)("fieldset",{style:{...tt,border:0,padding:0},children:[(0,T.jsx)("legend",{style:{padding:0},children:n("commit.action.tagKind")}),(0,T.jsxs)("div",{style:{display:"flex",gap:16},children:[(0,T.jsx)(ci,{value:"lightweight",checked:e.tagKind==="lightweight",label:n("commit.action.lightweight"),onPick:h=>r({tagKind:h})}),(0,T.jsx)(ci,{value:"annotated",checked:e.tagKind==="annotated",label:n("commit.action.annotated"),onPick:h=>r({tagKind:h})})]})]}):null,e.kind==="add-tag"&&e.tagKind==="annotated"?(0,T.jsxs)("label",{style:tt,children:[(0,T.jsx)("span",{children:n("commit.action.message")}),(0,T.jsx)("textarea",{"data-testid":"gx-commit-action-message",style:{...Ct,minHeight:56,resize:"vertical"},value:e.message,disabled:d,onChange:h=>r({message:h.currentTarget.value})})]}):null,R===void 0?null:(0,T.jsx)("div",{role:"alert","data-testid":"gx-commit-action-error",style:{marginTop:10,color:"var(--dsw-alias-label-error, crimson)"},children:R}),e.notice===void 0?null:(0,T.jsx)("div",{role:"status","data-testid":"gx-commit-action-notice",style:{marginTop:10,opacity:.85},children:e.notice}),(0,T.jsxs)("div",{style:Ic,children:[(0,T.jsx)("button",{type:"button",style:Gn,"data-testid":"gx-commit-action-cancel",disabled:d,onClick:i,children:n("commit.action.cancel")}),(0,T.jsx)("button",{type:"submit",style:_?{...Gn,borderColor:Rt,color:Rt}:Gn,"data-testid":"gx-commit-action-submit",disabled:d||M!==null||B||w||Q!==null,autoFocus:e.kind==="checkout"||e.kind==="rebase",children:Fc(e,d,n)})]})]})}),z=et().createPortal;return z===void 0||typeof document>"u"?ee:z(ee,document.body)}var Ie=require("react");var ct=require("react/jsx-runtime"),Dc="gx-commit-menu";function Gc(e){return{id:e.id,label:e.label,...e.disabled===!0?{disabled:!0}:{}}}function Zt({entries:e,anchor:t,onSelect:n,onClose:r,returnFocus:o,testId:i}){let a=et(),s=(0,Ie.useRef)(o);s.current=o,(0,Ie.useEffect)(()=>()=>{s.current()?.focus({preventScroll:!0})},[]);let c=(0,Ie.useCallback)(l=>{n(l),r()},[n,r]);if(a.Menu!==void 0){let l=a.Menu;return(0,ct.jsx)(l,{open:!0,contextual:!0,portal:!0,autoFocus:!0,anchor:null,items:e.map(Gc),onSelect:c,onClose:r,anchorPoint:{x:t.x,y:t.y},getAnchorRect:()=>new DOMRect(t.x,t.y,0,0),returnFocus:()=>s.current(),listClassName:"gx-commit-menu-list"})}return(0,ct.jsx)(_c,{entries:e,anchor:t,onSelect:c,onClose:r,...i===void 0?{}:{testId:i}})}var Bc={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},zc={position:"fixed",zIndex:60,minWidth:208,maxWidth:"min(320px, calc(100vw - 16px))",padding:4,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},zn={display:"flex",alignItems:"center",width:"100%",minHeight:26,padding:"0 10px",border:0,borderRadius:5,background:"transparent",color:"inherit",font:"inherit",textAlign:"left",cursor:"pointer"},Oc={...zn,opacity:.45,cursor:"default"},Wc={marginLeft:"auto",paddingLeft:12,color:"inherit",opacity:.9,fontSize:"0.92em",whiteSpace:"nowrap"};function _c({entries:e,anchor:t,onSelect:n,onClose:r,testId:o}){let i=(0,Ie.useRef)(null),a=o??Dc,[s,c]=(0,Ie.useState)(null),[l,b]=(0,Ie.useState)({left:t.x,top:t.y});(0,Ie.useEffect)(()=>{let x=i.current;if(x===null)return;let R=8,I=x.offsetWidth,G=x.offsetHeight,w=Math.min(Math.max(t.x,R),Math.max(R,window.innerWidth-I-R)),D=Math.min(Math.max(t.y,R),Math.max(R,window.innerHeight-G-R));b({left:w,top:D})},[t.x,t.y]),(0,Ie.useEffect)(()=>{let x=I=>{I.target instanceof Node&&i.current?.contains(I.target)!==!0&&r()},R=I=>{I.key!=="Escape"||I.isComposing||(I.preventDefault(),I.stopPropagation(),r())};return document.addEventListener("pointerdown",x),document.addEventListener("keydown",R,!0),()=>{document.removeEventListener("pointerdown",x),document.removeEventListener("keydown",R,!0)}},[r]),(0,Ie.useEffect)(()=>{i.current?.querySelector('[role="menuitem"]:not([disabled])')?.focus({preventScroll:!0})},[]);let v=x=>{let R=Array.from(i.current?.querySelectorAll('[role="menuitem"]:not([disabled])')??[]);if(R.length===0)return;let I=R.findIndex(w=>w===document.activeElement),G;x.key==="ArrowDown"?G=I<0?0:(I+1)%R.length:x.key==="ArrowUp"?G=I<0?R.length-1:(I-1+R.length)%R.length:x.key==="Home"?G=0:x.key==="End"&&(G=R.length-1),G!==void 0&&(x.preventDefault(),x.stopPropagation(),R[G]?.focus({preventScroll:!0}))},d=(0,ct.jsx)("div",{ref:i,className:"gx-commit-menu",role:"menu","data-testid":a,style:{...Bc,...zc,...l},onKeyDown:v,onContextMenu:x=>x.preventDefault(),children:e.map(x=>(0,ct.jsxs)("button",{type:"button",role:"menuitem",className:"gx-commit-menu-item","data-testid":`${a}-item`,"data-action":x.id,disabled:x.disabled===!0,title:x.reason,"aria-description":x.reason,style:x.disabled===!0?Oc:s===x.id?{...zn,background:"var(--gx-hover)"}:zn,onMouseEnter:()=>c(x.id),onMouseLeave:()=>c(R=>R===x.id?null:R),onClick:()=>n(x.id),children:[x.label,x.disabled===!0&&x.reason!==void 0?(0,ct.jsx)("span",{style:Wc,children:x.reason}):null]},x.id))}),u=et().createPortal;return u===void 0||typeof document>"u"?d:u(d,document.body)}function On(e,t){return`${e?.trim()??""}\0${t.trim()}`}function Wn(e,t,n,r){let o=n.trim(),i=t?.trim();return{sessionId:e,skip:Math.max(0,Math.trunc(r)),limit:100,...o===""?{}:{search:o},...i===void 0||i===""?{}:{ref:i}}}var $c=/(^|\s)(?:branch|ref):(\S+)/u;function St(e){let t=$c.exec(e),n=t?.[2];if(t===null||n===void 0||!Sr(n))return;let r=e.slice(0,t.index).trimEnd(),o=e.slice(t.index+t[0].length).trim();return{ref:n,search:[r,o].filter(i=>i!=="").join(" ")}}function di(e){return/\s$/u.test(e)&&St(e)!==void 0}function ui(){let e=new Map;return{forSession(t){let n=t??"",r=e.get(n);if(r!==void 0)return r;let o={history:{},changes:{}};return e.set(n,o),o}}}var mi={chunk:"client.compare.js"},_n="dsh-git-explorer",pi=Object.freeze({chunk:mi.chunk,id:`${_n}/${mi.chunk}`}),fi=null,Tt=null;function hi(e){fi=e}function Qt(){if(Tt!==null)return Tt;let e=fi;if(e===null)return Promise.reject(new Error(`${_n}: the loader require was not handed over`));let t=e.async(`./${pi.chunk}`).then(n=>{let r=n;if(r===null||typeof r.createCompareSurface!="function")throw new Error(`${_n}: chunk ${pi.id} is missing createCompareSurface`);return r});return Tt=t,t.catch(()=>{Tt===t&&(Tt=null)}),t}var $n={ok:!1,error:{code:"unreadable",message:"the git service is unavailable"}};async function Kn(e){let t;try{t=await e()}catch(r){return{ok:!1,error:{code:"unreadable",message:Kc(r)}}}let n=Pe(t);return n.ok?n.result:{ok:!1,error:{code:"unreadable",message:n.message}}}function Kc(e){return e instanceof Error&&e.message!==""?e.message:"the git service is unavailable"}function gi(e){return{async loadRefs(t){let n=e(),r=n?.refs;if(n===void 0||r===void 0)return $n;let o={sessionId:t};return Kn(()=>r.call(n,o))},async loadCompare(t,n,r){let o=e(),i=o?.compare;if(o===void 0||i===void 0)return $n;let a={sessionId:t,base:n,head:r};return Kn(()=>i.call(o,a))},async loadDiff(t,n,r,o){let i=e(),a=i?.compareDiff;if(i===void 0||a===void 0)return $n;let s={sessionId:t,base:n,head:r,path:o};return Kn(()=>a.call(i,s))}}}var bi="compare:";function qn(e){if(e===void 0||!e.startsWith(bi))return;let t=e.slice(bi.length),n=t.indexOf(":");if(n<0)return;let r=t.slice(0,n),o=t.slice(n+1);if(!(r===""||o===""||o.includes(":")))return{base:r,head:o}}function yi(e,t){return`dsh-${e}.sidebar-collapsed.${t}`}function xi(e,t,n){if(e==null)return!1;try{return e.getItem(yi(t,n))==="1"}catch{return!1}}function Vn(e,t,n,r){if(e==null)return;let o=yi(t,n);try{r?e.setItem(o,"1"):e.removeItem(o)}catch{}}var jn="git-explorer.detailHeight";function vi(e){return Math.min(88,Math.max(6,e))}function en(e,t){let n=Math.max(180,t-120);return Math.min(n,Math.max(180,e))}function Un(e,t){let n=t>0?t:600;return vi(Math.round(e/n*1e3)/10)}function wi(e,t){let n=t>0?t:600;return e/100*n}function ki(e){if(e==null)return null;let t;try{t=e.getItem(jn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<6||n>88?null:n}function Ci(e,t){let n=Math.round(vi(t)*10)/10;if(e!=null)try{e.setItem(jn,String(n))}catch{}return n}function Ri(e){if(e!=null)try{e.removeItem(jn)}catch{}}var ne=require("react");function Mt(e){return e.split(/[\\/]/u).filter(Boolean).at(-1)??e}function Si(e){let t=e.length;for(;t>0;){let n=e.charAt(t-1);if(n!=="/"&&n!=="\\")break;t-=1}return e.slice(0,t)}function Ti(e,t){let n=Si(e);if(n!==""){for(let r of t)if(Si(r.path)===n)return r.workspaceId}}function Mi(e,t){let n=t.trim().toLowerCase();return n===""?e:e.filter(r=>r.title.toLowerCase().includes(n)||r.path.toLowerCase().includes(n))}var He=require("react/jsx-runtime"),Ei=320,qc="min(420px, 100vw - 32px)",Ai=5,tn=8,Vc=Object.freeze([]);function jc(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,gap:Ai,margin:tn}):Uc(t,n)}function Uc(e,t){let[n,r]=(0,ne.useState)(void 0);return(0,ne.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=t.current;if(o===null)return;let i=o.getBoundingClientRect(),a=typeof window>"u"?void 0:window,s=Math.min(Ei,(a?.innerWidth??Ei)-tn*2),c=Math.max(tn,Math.min(i.left,(a?.innerWidth??s)-s-tn));r({position:"fixed",left:c,top:i.bottom+Ai,width:s,maxWidth:qc})},[e,t]),n}function Yc(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}Jc(t,n,o,i)}function Jc(e,t,n,r){(0,ne.useEffect)(()=>{if(!n)return;let o=i=>{let a=i.target;a instanceof Node&&e.current?.contains(a)!==!0&&t.current?.contains(a)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[e,t,n,r])}function Xc(e,t,n){if(e===0)return-1;if(t<0)return 0;let r=t+n;return r<0?0:r>e-1?e-1:r}function Pi(e){let{t,available:n,watch:r,list:o,startSession:i}=e;function a({root:s}){let[c,l]=(0,ne.useState)(!1),[b,v]=(0,ne.useState)(""),[d,u]=(0,ne.useState)(-1),[x,R]=(0,ne.useState)(null),I=(0,ne.useRef)(null),G=(0,ne.useRef)(null),w=(0,ne.useRef)(null),D=(0,ne.useRef)(null),M=(0,ne.useRef)(null),B=(0,ne.useRef)(!1),Q=(0,ne.useId)(),j=et(),_=j.createPortal!==void 0,ue=o===void 0?Vc:o(),ee=i!==void 0&&(n===void 0||n()),[,z]=(0,ne.useState)(0);(0,ne.useEffect)(()=>{if(!(ee||r===void 0))return r(()=>z(S=>S+1))},[ee,r]);let h=(0,ne.useMemo)(()=>Mi(ue,b),[ue,b]),g=Ti(s,ue),E=(0,ne.useCallback)(()=>{l(!1),v(""),R(null)},[]),V=(0,ne.useCallback)(()=>{B.current=!0,E(),I.current?.focus({preventScroll:!0})},[E]),Y=(0,ne.useCallback)(()=>{B.current=!0,E()},[E]);(0,ne.useLayoutEffect)(()=>{c&&D.current?.focus({preventScroll:!0})},[c]),(0,ne.useLayoutEffect)(()=>{if(c||!B.current)return;B.current=!1;let S=document.activeElement;(S===null||S===document.body||S===I.current||G.current?.contains(S)===!0)&&I.current?.focus({preventScroll:!0})},[c]),(0,ne.useEffect)(()=>{if(h.length===0){u(-1);return}let S=h.findIndex(re=>re.workspaceId===g);u(S===-1?0:S)},[h,g]),(0,ne.useEffect)(()=>{M.current?.scrollIntoView?.({block:"nearest"})},[d,h]),(0,ne.useEffect)(()=>{if(!c)return;let S=re=>{re.key!=="Escape"||re.isComposing||(re.preventDefault(),V())};return document.addEventListener("keydown",S),()=>document.removeEventListener("keydown",S)},[c,V]);let A=jc(j,c,I,w);Yc(j,G,w,_,c,Y);let K=()=>{if(c){E();return}l(!0)},X=S=>{if(S.workspaceId===g){V();return}if(i!==void 0){try{i(S.workspaceId)}catch{R(t("workspace.failed"));return}V()}},y=()=>{let S=d<0?void 0:h[d];S!==void 0&&X(S)},C=S=>{if(!(S.metaKey||S.ctrlKey||S.altKey)&&!S.nativeEvent.isComposing){if(S.key==="ArrowDown"||S.key==="ArrowUp"){S.preventDefault();let re=S.key==="ArrowDown"?1:-1;u(me=>Xc(h.length,me,re));return}S.key==="Enter"&&(S.preventDefault(),y())}},q=(0,He.jsxs)("div",{className:"gx-workspace-panel","data-testid":"gx-workspace-panel",ref:w,style:A??void 0,role:"listbox",id:Q,"aria-label":t("workspace.title"),children:[(0,He.jsx)("input",{className:"gx-workspace-search","data-testid":"gx-workspace-search",ref:D,type:"text",value:b,placeholder:t("workspace.search"),"aria-label":t("workspace.search"),"aria-controls":Q,onChange:S=>v(S.target.value),onKeyDown:C}),x===null?null:(0,He.jsx)("div",{className:"gx-workspace-failure",role:"alert",children:x}),(0,He.jsx)("div",{className:"gx-workspace-list",children:h.length===0?(0,He.jsx)("div",{className:"gx-workspace-empty",role:"note",children:ue.length===0?t("workspace.none"):t("workspace.empty")}):h.map((S,re)=>{let me=S.workspaceId===g;return(0,He.jsxs)("button",{type:"button",className:"gx-workspace-row","data-testid":`gx-workspace-row-${S.workspaceId}`,"data-current":me?"true":void 0,"data-active":re===d?"true":void 0,ref:re===d?M:void 0,role:"option","aria-selected":me,title:S.path,onClick:()=>X(S),children:[(0,He.jsx)("span",{className:"gx-workspace-row-title",children:S.title}),(0,He.jsx)("span",{className:"gx-workspace-row-path",children:S.path})]},S.workspaceId)})})]});return ee?(0,He.jsxs)("div",{className:"gx-workspace-switch",ref:G,children:[(0,He.jsx)("button",{type:"button",className:"gx-repo gx-repo-switch","data-testid":"gx-workspace-switch",ref:I,title:s,"aria-haspopup":"listbox","aria-expanded":c,"aria-controls":c?Q:void 0,onClick:K,children:Mt(s)}),c?j.createPortal===void 0?q:j.createPortal(q,document.body):null]}):(0,He.jsx)("span",{className:"gx-repo",title:s,children:Mt(s)})}return a}var P=require("react/jsx-runtime"),tl=250,Jn=On(void 0,""),rn={canRun:!1,canCheckout:!1,canReplay:!1,canIntegrate:!1,canReset:!1};async function nl(e,t){if(e===void 0||typeof e.run!="function")return rn;let n=e.run,r=async c=>{try{let l=await n.call(e,c),b=Pe(l);return b.ok?b.result.ok||b.result.error.code!=="not-implemented":void 0}catch{return}},[o,i,a,s]=await Promise.all([r({sessionId:t,operation:"checkout",hash:gt}),r({sessionId:t,operation:"cherry-pick",hash:gt}),r({sessionId:t,operation:"merge",hash:gt,noFastForward:!0}),r({sessionId:t,operation:"reset",hash:gt,mode:"soft"})]);return o===void 0&&i===void 0&&a===void 0&&s===void 0?rn:{canRun:!0,canCheckout:o===!0,canReplay:i===!0,canIntegrate:a===!0,canReset:s===!0}}function rl(e,t){return e===void 0?"idle":t?"loading":"no-service"}function Li(e,t){let n=Yr(e);return n!==void 0&&t.select(n.hash),t.complete?.(),n!==void 0}function ol(e,t){if(e===void 0)return()=>{};let n=e.getSnapshot().revision;return e.subscribe(()=>{let r=e.getSnapshot().revision;r!==n&&(n=r,t())})}var il={display:"flex",alignItems:"center",gap:8};function al(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var sl=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;async function Xn(e){let t=typeof navigator>"u"?void 0:navigator.clipboard;if(t!==void 0&&typeof t.writeText=="function")try{return await t.writeText(e),!0}catch{}if(typeof document>"u"||typeof document.execCommand!="function")return!1;let n=document.createElement("textarea");n.value=e,n.setAttribute("readonly",""),n.style.position="fixed",n.style.top="-1000px",n.style.opacity="0",document.body.append(n);try{return n.select(),document.execCommand("copy")}catch{return!1}finally{n.remove()}}function nn({title:e,description:t,actionLabel:n,onAction:r}){return(0,P.jsxs)("div",{className:"gx-empty",role:"note","data-testid":"git-state",children:[(0,P.jsx)("strong",{children:e}),t===void 0?null:(0,P.jsx)("span",{children:t}),n===void 0||r===void 0?null:(0,P.jsx)("button",{type:"button",className:"gx-btn",onClick:r,children:n})]})}function cl(e){let t=(0,f.useRef)(null),n=(0,f.useRef)(e);n.current=e;let r=(0,f.useRef)(void 0),o=(0,f.useRef)(null);if(o.current===null){let i=()=>n.current;o.current={axis:"x",direction:1,bounds:()=>({min:240,max:560}),measure:()=>{r.current=i().width;let a=t.current?.previousElementSibling,s=a instanceof HTMLElement?a.getBoundingClientRect().width:0;return s===0?i().width??240:s},value:()=>i().width,preview:a=>i().onWidth(a),commit:a=>{let s=i();s.onWidth(ni(s.storage,a)),r.current=void 0},restore:a=>{i().onWidth(a),r.current=void 0},onReset:()=>{let a=i();ri(a.storage),a.onWidth(null),r.current=void 0},disabled:sl,get label(){return i().t("pane.resize")},valuemin:240,valuemax:560}}return(0,f.useEffect)(()=>{let i=t.current,a=o.current;if(!(i===null||a===null))return xt(i,a)},[]),(0,P.jsx)("div",{ref:t,className:"gx-pane-handle",title:e.t("pane.resizeHint"),tabIndex:0,"data-testid":"gx-pane-handle"})}function ll(e){let t=(0,f.useRef)(null),n=(0,f.useRef)(e);n.current=e;let r=(0,f.useRef)(void 0),o=(0,f.useRef)(void 0),i=(0,f.useRef)(null);if(i.current===null){let a=()=>n.current,s=()=>t.current?.parentElement?.getBoundingClientRect().height||600,c=()=>{let l=s(),b=t.current?.nextElementSibling;return(b instanceof HTMLElement?b.getBoundingClientRect().height:0)||en(wi(a().height??38,l),l)};i.current={axis:"y",direction:-1,bounds:()=>{let l=s();return{min:en(180,l),max:en(l,l)}},measure:()=>(r.current=a().height,o.current=s(),c()),value:()=>c(),preview:l=>a().onHeight(Un(l,o.current??s())),commit:l=>{let b=a(),v=Un(l,o.current??s());b.onHeight(Ci(b.storage,v)),r.current=void 0,o.current=void 0},restore:()=>{a().onHeight(r.current===void 0?a().height:r.current),r.current=void 0,o.current=void 0},onReset:()=>{let l=a();Ri(l.storage),l.onHeight(null),r.current=void 0,o.current=void 0},limit:12,get label(){return a().t("detail.resize")}}}return(0,f.useEffect)(()=>{let a=t.current,s=i.current;if(!(a===null||s===null))return xt(a,s)},[]),(0,P.jsx)("div",{ref:t,className:"gx-row-handle",title:e.t("detail.resizeHint"),tabIndex:0,"data-testid":"gx-row-handle"})}function Ii(e){let{workbench:t,version:n,t:r,remote:o,reference:i,referenceSourceAvailable:a,workspaces:s,compare:c}=e,l=s===void 0?void 0:Pi({t:r,...s}),b=ui();function v(d){let u=d.sessionId??t.currentSessionId(),x=(0,f.useRef)(u);x.current=u;let R=(0,f.useMemo)(()=>b.forSession(u),[b,u]),G=(d.useInput??(()=>{}))(p=>p.phase),w=(0,f.useMemo)(()=>o(),[o]),[D]=(0,f.useState)(Ir),[M,B]=(0,f.useState)(()=>({kind:rl(u,w!==void 0)})),[Q,j]=(0,f.useState)(0),[_,ue]=(0,f.useState)([]),[ee,z]=(0,f.useState)(!1),[h,g]=(0,f.useState)(!1),[E,V]=(0,f.useState)(void 0),[Y,A]=(0,f.useState)(()=>R.history.selected),[K,X]=(0,f.useState)(()=>R.mode??"history"),[y,C]=(0,f.useState)(null),[q,S]=(0,f.useState)(0),[re,me]=(0,f.useState)(void 0),[se,Me]=(0,f.useState)(null),[ve,ge]=(0,f.useState)(null),[Z,Be]=(0,f.useState)(null),[lt,ze]=(0,f.useState)(void 0),[Ne,we]=(0,f.useState)(null),[Fe,rt]=(0,f.useState)(rn),De=(0,f.useRef)(null),[ke,Oe]=(0,f.useState)(()=>R.history.search??""),[m,F]=(0,f.useState)(()=>R.history.scope),[te,ye]=(0,f.useState)(!1),[Ke,Le]=(0,f.useState)(void 0),We=(0,f.useRef)(Jn),Ce=(0,f.useRef)(0),dt=(0,f.useRef)(void 0),ft=(0,f.useRef)(R.history.selected),Zn=(0,f.useRef)(R.history.search!==void 0&&R.history.search!==""),Qn=(0,f.useRef)(void 0),[qi,er]=(0,f.useState)(!0),Xe=(0,f.useMemo)(()=>al(),[]),[an,Vi]=(0,f.useState)(()=>ti(Xe)),[ut,tr]=(0,f.useState)(!1),nr=(0,f.useRef)(null),rr=(0,f.useRef)(!1),[sn,ji]=(0,f.useState)(()=>ki(Xe)),Ui=(0,f.useMemo)(()=>R.compare??={},[R]),Yi=(0,f.useMemo)(()=>gi(o),[o]),qe=(0,f.useCallback)(()=>j(p=>p+1),[]),gl=()=>j(p=>p+1),_e=(0,f.useCallback)(p=>{R.history.selected=p,A(p)},[R]),ot=(0,f.useCallback)(p=>{c!==void 0&&(me(p),X("compare"))},[c]),or=(0,f.useCallback)(()=>X("history"),[]),mt=(0,f.useCallback)(p=>{dt.current=p,_e(p),er(!1),F(void 0)},[_e]),Ji=(0,f.useCallback)(()=>{er(!1)},[]),Xi=(0,f.useCallback)((p,k,L)=>{_e(p.hash),we(null),Be(null),Me({target:p,anchor:k,trigger:L,sessionId:u})},[_e,u]),Zi=(0,f.useCallback)(()=>Me(null),[]),Qi=(0,f.useCallback)((p,k,L)=>{Me(null),we(null),Be(null),ge({target:p,anchor:k,trigger:L,sessionId:u})},[u]),ea=(0,f.useCallback)(()=>ge(null),[]),Et=(0,f.useCallback)((p,k,L)=>{Me(null),ge(null),we(null),Be({target:p,anchor:k,trigger:L}),ze(void 0)},[]),ta=(0,f.useCallback)((p,k,L)=>{Et({path:p,isDirectory:!1,surface:"compare"},k,L)},[Et]),na=(0,f.useCallback)(()=>Be(null),[]),ra=(0,f.useCallback)(()=>Z!==null&&Z.trigger.isConnected?Z.trigger:De.current?.querySelector('[data-testid="git-changes-scroll"], [data-testid="git-compare"] .gx-scroll')??null,[Z]),oa=(0,f.useCallback)(()=>ve!==null&&ve.trigger.isConnected?ve.trigger:De.current?.querySelector('[data-testid="git-history-scroll"]')??null,[ve]),ir=(0,f.useCallback)((p,k,L)=>{let $=D;if($===void 0||u===void 0||L!==u)return;let O=i?.(u)?.notify;$.switchTo(u,p).then(oe=>{if(!oe.switched){O?.("error",$.getSnapshot().error??r("branch.switchFailed"));return}_e(k),qe(),$.load(u),oe.stash?.conflict===!0&&O?.("error",r("branch.stashConflict"))})},[D,u,i,_e,qe,r]),ia=(0,f.useCallback)(p=>{let k=ve;if(ge(null),k===null)return;let L=Vo(k.target,p);if(L!==void 0){Xn(L);return}let $=qo(p,k.target);if($===void 0)return;let O=_.find(oe=>oe.refs.some(fe=>fe.kind===$.ref.kind&&fe.name===$.ref.name));if(O!==void 0){if($.kind==="checkout-branch"){ir($.ref.name,O.hash,k.sessionId);return}we({state:$.kind==="checkout-tag"?Ho($.ref,{hash:O.hash,subject:O.subject}):Io($.kind,$.ref,{hash:O.hash,subject:O.subject}),anchor:k.anchor,trigger:k.trigger,sessionId:k.sessionId})}},[ve,_,ir]),aa=(0,f.useCallback)(()=>se!==null&&se.trigger.isConnected?se.trigger:De.current?.querySelector('[data-testid="git-history-scroll"]')??null,[se]),sa=(0,f.useCallback)(p=>{let k=se;if(Me(null),k===null)return;let L=_o(k.target,p);if(L!==void 0){Xn(L);return}let $=Wo(p);$!==void 0&&we({state:Lo($,k.target),anchor:k.anchor,trigger:k.trigger,sessionId:k.sessionId})},[se]),ca=(0,f.useCallback)(()=>Ne!==null&&Ne.trigger.isConnected?Ne.trigger:De.current?.querySelector('[data-testid="git-history-scroll"]')??null,[Ne]),la=(0,f.useCallback)(p=>{we(k=>k===null?null:{...k,state:Fo(k.state,p)})},[]),da=(0,f.useCallback)(()=>we(null),[]);(0,f.useEffect)(()=>{if(u===void 0||d.openView===void 0)return;let p=t.views;if(p?.bind!==void 0)return p.bind(u,d.openView)},[u,d.openView,t]),(0,f.useEffect)(()=>{if(u===void 0){B({kind:"idle"});return}if(w===void 0){B({kind:"no-service"});return}let p=!0;return B({kind:"loading"}),V(void 0),Ce.current+=1,We.current=Jn,Zn.current?Zn.current=!1:Oe(""),ye(!1),Le(void 0),Promise.resolve().then(()=>w.snapshot({sessionId:u})).then(k=>{if(!p)return;let L=Pe(k);if(!L.ok){B({kind:"failed",message:L.message});return}let $=L.result;if(!$.ok){B({kind:"failed",message:$.error.message===""?$.error.code:$.error.message});return}let O=$.snapshot;B({kind:"ready",snapshot:O}),ue(O.commits),z(O.commits.length<O.counts.commits);let oe=dt.current;dt.current=void 0;let fe=ft.current;ft.current=void 0,A(Re=>{if(oe!==void 0)return oe;let Ze=bt(O.status).length>0;return fe!==void 0?fe===Ee?Ze?fe:O.commits[0]?.hash:fe:Re===Ee?Ze?Re:O.commits[0]?.hash:Re!==void 0&&O.commits.some(be=>be.hash===Re)?Re:O.commits[0]?.hash})}).catch(k=>{p&&B({kind:"failed",message:Ge(k)})}),()=>{p=!1}},[u,w,Q]),(0,f.useEffect)(()=>{Y!==void 0&&(R.history.selected=Y)},[R,Y]),(0,f.useEffect)(()=>{ke===""?delete R.history.search:R.history.search=ke},[R,ke]),(0,f.useEffect)(()=>{m===void 0?delete R.history.scope:R.history.scope=m},[R,m]),(0,f.useEffect)(()=>{let p=d.viewRequest;if(p==null||p.view!==Ae)return;let k=`${p.view}:${p.focus}`;if(Qn.current===k)return;Qn.current=k;let L=qn(p.focus);if(L!==void 0){ot(L),d.completeViewRequest?.();return}Li(p.focus,{select:mt,complete:()=>d.completeViewRequest?.()})},[d.viewRequest,d.completeViewRequest,mt,ot]),(0,f.useEffect)(()=>{let p=t.viewFocus;if(p===void 0||u===void 0)return;let k=()=>{let L=p.take(Ae);if(L===void 0)return;let $=qn(L);if($!==void 0){ot($);return}Li(L,{select:mt})};return k(),p.subscribe(k)},[t,u,mt,ot]),(0,f.useEffect)(()=>{if(K!=="compare"||c===void 0||y!==null&&y.kind==="ready")return;let p=!0;return C({kind:"loading"}),(c.load??Qt)().then(L=>{p&&C({kind:"ready",Surface:L.createCompareSurface()})},L=>{p&&C({kind:"failed",message:Ge(L)})}),()=>{p=!1}},[K,q,c]);let ua=(0,f.useCallback)(()=>S(p=>p+1),[]);(0,f.useEffect)(()=>{R.mode=K},[R,K]);let ma=(0,f.useMemo)(()=>Zr(_),[_]),he=M.kind==="ready"?M.snapshot:void 0,it=he?.root??"";(0,f.useEffect)(()=>{if(he!==void 0&&nr.current!==it){if(nr.current=it,rr.current){Vn(Xe,Ae,it,ut);return}tr(xi(Xe,Ae,it))}},[he,it,Xe,ut]);let ar=(0,f.useCallback)(()=>{rr.current=!0;let p=!ut;M.kind==="ready"&&Vn(Xe,Ae,it,p),tr(p)},[M.kind,Xe,ut,it]),At=(0,f.useMemo)(()=>he===void 0?[]:bt(he.status),[he]),cn=(0,f.useMemo)(()=>{let p=new Map;for(let k of he?.stats??[])p.set(k.path,{additions:k.additions,deletions:k.deletions});return p},[he]),Pt=(0,f.useMemo)(()=>{let p=new Map;for(let k of he?.branches??[]){let L=p.get(k.hash);L===void 0?p.set(k.hash,[{kind:k.kind,name:k.name,head:k.head}]):L.push({kind:k.kind,name:k.name,head:k.head})}return p},[he]);(0,f.useEffect)(()=>{if(u===void 0||w===void 0||M.kind!=="ready")return;let p=On(m,ke);if(p===We.current)return;let k=u,L=Ce.current+1;if(Ce.current=L,V(void 0),g(!1),m===void 0&&ke.trim()===""){We.current=Jn,ye(!1),Le(void 0);let O=M.snapshot.commits;ue(O),z(O.length<M.snapshot.counts.commits),A(oe=>oe===Ee||oe!==void 0&&O.some(fe=>fe.hash===oe)?oe:O[0]?.hash);return}ye(!0);let $=setTimeout(()=>{We.current=p,Promise.resolve().then(()=>w.query(Wn(u,m,ke,0))).then(O=>{if(Ce.current!==L||x.current!==k)return;let oe=Pe(O);if(!oe.ok){V(oe.message);return}let fe=oe.result;if(!fe.ok){V(fe.error.message===""?fe.error.code:fe.error.message);return}let Re=fe.page,Ze=Pt;ue(Re.commits.map(be=>({...be,refs:Ze.get(be.hash)??[]}))),z(Re.hasMore),Le(Re.total),A(be=>be===Ee||be!==void 0&&Re.commits.some(xe=>xe.hash===be)?be:Re.commits[0]?.hash)}).catch(O=>{Ce.current===L&&V(Ge(O))}).finally(()=>{Ce.current===L&&ye(!1)})},tl);return()=>{clearTimeout($)}},[ke,m,u,w,M.kind,Pt]);let pa=(0,f.useCallback)(p=>{F(p),Oe(k=>St(k)?.search??k)},[]),fa=(0,f.useCallback)(p=>{if(di(p)){let k=St(p);if(k!==void 0){F(k.ref),Oe(k.search);return}}Oe(p)},[]),ha=(0,f.useCallback)(()=>{let p=St(ke);p!==void 0&&(F(p.ref),Oe(p.search))},[ke]),ga=(0,f.useCallback)(()=>{if(u===void 0||w===void 0||!ee||h)return;let p=u,k=Ce.current;g(!0),V(void 0),Promise.resolve().then(()=>w.query(Wn(u,m,ke,_.length))).then(L=>{if(x.current!==p||Ce.current!==k)return;let $=Pe(L);if(!$.ok){V($.message);return}let O=$.result;if(!O.ok){V(O.error.message===""?O.error.code:O.error.message);return}let oe=O.page;ue(fe=>{let Re=new Set(fe.map(be=>be.hash)),Ze=oe.commits.filter(be=>!Re.has(be.hash)).map(be=>({...be,refs:Pt.get(be.hash)??[]}));return Ze.length===0?fe:[...fe,...Ze]}),z(oe.hasMore)}).catch(L=>V(Ge(L))).finally(()=>g(!1))},[u,w,ee,h,_.length,Pt]),ba=(0,f.useMemo)(()=>{let p=t.views??{open:(k,L)=>t.openView?.(k,L)??!1};return Wt({views:p,sessionId:u??""})},[t,u]),Nt=(p,k=1)=>{u!==void 0&&ba(p,k)},ya=p=>{let k=Z;if(Be(null),k===null)return;if(p===st.open){k.target.surface==="workspace"&&!k.target.isDirectory&&Nt(k.target.path,1);return}if(p===st.copyPath){Xn(Ro(k.target)).then(O=>{ze(O?void 0:r("file.notice.copyFailed"))});return}if(p!==st.reference)return;let L=d.inputActions,$=L?.captureInsertion?.();if($===void 0||L?.insertText===void 0){ze(r("file.notice.referenceFailed"));return}ze(L.insertText(So(k.target),$)?void 0:r("file.notice.referenceFailed"))},xa=(0,f.useMemo)(()=>{let p={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:(k,L)=>t.openViewOrSwitch?.(k,L)??{opened:!1,focused:!1}}};return jr({seam:p,sessionId:u??""})},[t,u]),va=(p,k=1)=>{u!==void 0&&Y!==void 0&&xa(Y,p,k)},wa=(0,f.useCallback)(p=>{X("history"),mt(p)},[mt]),ka=(0,f.useCallback)(()=>me(void 0),[]),Ca=(0,f.useCallback)(p=>{ot({base:p,head:"HEAD"})},[ot]),sr=(0,f.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let k={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return Ur({seam:k,sessionId:u??""})},[t,u]),Ra=p=>{let k=d.inputActions;if(u===void 0||k===void 0)return"failed";let L=i?.(u),$=co({captureSpan:()=>{let O=k.captureInsertion?.();return O===void 0?void 0:{start:O.start,end:O.end,draftRev:O.draftRev}},insertReference:(O,oe)=>L?.insertReference?.(O,oe)??!1,insertText:(O,oe)=>k.insertText?.(O,oe)??!1,canInsertReference:a?.()===!0},p);return $!=="failed"?L?.focus?.():L?.notify?.("error",r("reference.failed")),$};(0,f.useEffect)(()=>{if(u===void 0||w===void 0){rt(rn);return}let p=!0;return nl(w,u).then(k=>{p&&rt(k)}),()=>{p=!1}},[u,w]);let Sa=(0,f.useCallback)(()=>{let p=Ne;if(p===null||u===void 0)return;if(p.sessionId!==u){we(xe=>xe===null?null:{...xe,state:Vt(xe.state,r("commit.action.error.sessionChanged"))});return}let k=Do(p.state,u,he?.head?.hash??void 0,he?.head?.branch??null);we({...p,state:k.state});let L=k.request;if(L===void 0)return;let $=w;if($===void 0||typeof $.run!="function"){we(xe=>xe===null?null:{...xe,state:Vt(xe.state,r("commit.action.error.noService"))});return}let O=$.run,oe=xe=>{we($e=>$e===null?null:{...$e,state:Vt($e.state,xe)})},fe=xe=>{we($e=>$e===null?null:{...$e,state:Go($e.state,xe)})},Re=xe=>{_e(xe),qe(),D?.bump(),D?.load(u)},Ze=L.operation==="checkout"||L.operation==="checkout-tag"||L.operation==="cherry-pick"||L.operation==="revert"||L.operation==="merge"||L.operation==="rebase"||L.operation==="reset",be=p.state.target.hash;Promise.resolve().then(()=>O.call($,L)).then(xe=>{let $e=Pe(xe);if(!$e.ok){oe($e.message);return}let je=$e.result;if(!je.ok){oe(Bo(je)??je.error.code),je.repository==="unknown"&&Re(be);return}if(je.outcome==="noop"){fe(r("commit.action.noop"));return}let Pa=Ze?je.headAfter??be:be;if(Re(Pa),je.outcome==="conflict"){let dr=r("commit.action.conflict"),ur=je.conflictedPaths.join(", ");fe(ur===""?dr:`${dr}: ${ur}`);return}if(je.outcome==="empty"){fe(r("commit.action.empty"));return}let ln=zo(je);if(ln===void 0){we(null);return}let lr=r("commit.action.stashConflict");oe(ln===""?lr:`${lr} ${ln}`)}).catch(xe=>oe(Ge(xe)))},[Ne,u,w,r,qe,D,_e,he]);(0,f.useEffect)(()=>ol(D,qe),[D,qe]);let Ve=he?.head,Lt=At.reduce((p,k)=>p+k.files.length,0),It=(0,f.useMemo)(()=>Lt===0?void 0:{groups:At,stats:cn,fileCount:Lt},[Lt,At,cn]),Ta=(0,f.useMemo)(()=>{if(Y===void 0)return;let p=_.find(k=>k.hash===Y);return p===void 0?void 0:p.refs.map(k=>k.name)},[_,Y]),Ma=(0,f.useMemo)(()=>Oo(se?.target,r,{canRun:Fe.canRun,canCheckout:Fe.canCheckout,canReplay:Fe.canReplay,canIntegrate:Fe.canIntegrate,canReset:Fe.canReset}),[se,r,Fe]),Ea=(0,f.useMemo)(()=>Ko(ve?.target,r,{canRun:Fe.canRun}),[ve,r,Fe]),cr=u!==void 0&&d.inputActions!==void 0&&typeof d.inputActions.captureInsertion=="function"&&typeof d.inputActions.insertText=="function",Aa=(0,f.useMemo)(()=>Co(Z?.target,r,{hasComposer:cr}),[Z,r,cr]);return(0,P.jsxs)("section",{ref:De,className:"gx-root","data-workbench-view":"git-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":M.kind,"data-session":u??"","data-testid":"git-explorer-view",children:[(0,P.jsxs)("header",{className:"gx-head",children:[(0,P.jsxs)("div",{className:"gx-head-main",children:[(0,P.jsx)("span",{className:"gx-head-icon","aria-hidden":"true",children:(0,P.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",children:[(0,P.jsx)("circle",{cx:"4.5",cy:"3.5",r:"1.7"}),(0,P.jsx)("circle",{cx:"4.5",cy:"12.5",r:"1.7"}),(0,P.jsx)("circle",{cx:"11.5",cy:"7",r:"1.7"}),(0,P.jsx)("path",{d:"M4.5 5.2v5.6M6.2 3.9h2.3a3 3 0 0 1 3 3v.1",strokeLinecap:"round"})]})}),he===void 0?(0,P.jsx)("span",{className:"gx-repo",title:r("view.title"),children:r("view.title")}):l===void 0?(0,P.jsx)("span",{className:"gx-repo",title:he.root,children:Mt(he.root)}):(0,P.jsx)(l,{root:he.root}),Ve?.branch===null||Ve?.branch===void 0?null:(0,P.jsx)("span",{className:"gx-branch",children:Ve.branch}),Ve?.detached===!0?(0,P.jsx)("span",{className:"gx-chip",children:r("head.detached")}):null,Ve?.ahead!==void 0&&Ve.ahead>0?(0,P.jsx)("span",{className:"gx-chip",children:`${r("head.ahead")} ${String(Ve.ahead)}`}):null,Ve?.behind!==void 0&&Ve.behind>0?(0,P.jsx)("span",{className:"gx-chip",children:`${r("head.behind")} ${String(Ve.behind)}`}):null]}),(0,P.jsxs)("div",{className:"gx-head-meta",style:il,children:[c===void 0?null:(0,P.jsxs)("div",{className:"gx-mode",role:"tablist","aria-label":r("mode.label"),children:[(0,P.jsx)("button",{type:"button",role:"tab",className:"gx-btn","data-testid":"gx-mode-history","aria-selected":K==="history",onClick:or,children:r("mode.history")}),(0,P.jsx)("button",{type:"button",role:"tab",className:"gx-btn","data-testid":"gx-mode-compare","aria-selected":K==="compare",onClick:()=>ot(),children:r("mode.compare")})]}),he===void 0?null:(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)("span",{children:[r("head.changes")," ",(0,P.jsx)("b",{children:Lt})]}),(0,P.jsxs)("span",{children:[r("head.commits")," ",(0,P.jsx)("b",{children:he.counts.commits})]}),(0,P.jsxs)("span",{children:[r("head.branches")," ",(0,P.jsx)("b",{children:he.counts.branches})]})]}),(0,P.jsx)("button",{type:"button",className:"gx-btn",title:r("head.refresh"),"aria-label":r("head.refresh"),disabled:M.kind==="loading",onClick:qe,children:"\u21BB"})]})]}),K==="compare"&&c!==void 0?(0,P.jsx)("div",{className:"gx-compare","data-testid":"gx-compare","data-state":y?.kind??"loading",children:y===null||y.kind==="loading"?(0,P.jsx)("p",{className:"gx-compare-note",children:r("compare.loading")}):y.kind==="failed"?(0,P.jsxs)("div",{className:"gx-compare-note","data-testid":"gx-compare-failed",children:[(0,P.jsx)("span",{children:r("mode.loadFailed")}),(0,P.jsx)("span",{className:"gx-compare-reason",children:y.message}),(0,P.jsx)("button",{type:"button",className:"gx-btn",onClick:ua,children:r("action.retry")})]}):(0,P.jsx)(y.Surface,{sessionId:u??"",runtime:Yi,strings:c.strings,memory:Ui,...re===void 0?{}:{initialPair:re},onFocusConsumed:ka,onOpenInGit:wa,onOpenInFiles:Nt,onFileMenu:ta,onExit:or})}):u===void 0?(0,P.jsx)(nn,{title:r("state.noSession.title"),description:r("state.noSession.description")}):M.kind==="no-service"?(0,P.jsx)(nn,{title:r("state.noService.title"),description:r("state.noService.description")}):M.kind==="loading"?(0,P.jsx)("div",{className:"gx-skeleton","data-testid":"git-loading",children:r("state.loading")}):M.kind==="failed"?(0,P.jsx)(nn,{title:r("state.failed.title"),description:M.message,actionLabel:r("action.retry"),onAction:qe}):M.kind==="ready"&&!M.snapshot.isRepository?(0,P.jsx)(nn,{title:r("state.notRepository.title"),description:r("state.notRepository.description"),actionLabel:r("action.retry"),onAction:qe}):M.kind==="ready"?(0,P.jsxs)("div",{className:"gx-body","data-sidebar":ut?"collapsed":"open",style:an===null?void 0:{"--gx-left-col":`${an}px`},children:[ut?(0,P.jsx)("div",{className:"gx-sidebar-rail","data-testid":"gx-sidebar-rail",children:(0,P.jsx)("button",{type:"button",className:"gx-btn","data-testid":"gx-sidebar-expand",title:r("sidebar.expand"),"aria-label":r("sidebar.expand"),"aria-expanded":"false",onClick:ar,children:"\xBB"})}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(To,{groups:At,stats:cn,t:r,onOpen:Nt,onFileMenu:Et,claimFocus:qi,onFocusClaimed:Ji,memory:R.changes,actions:(0,P.jsx)("button",{type:"button",className:"gx-btn","data-testid":"gx-sidebar-collapse",title:r("sidebar.collapse"),"aria-label":r("sidebar.collapse"),"aria-expanded":"true",onClick:ar,children:"\xAB"})}),(0,P.jsx)(cl,{width:an,storage:Xe,t:r,onWidth:Vi})]}),(0,P.jsxs)("div",{className:"gx-col",style:sn===null?void 0:{"--gx-detail-h":`${String(sn)}%`},children:[(0,P.jsx)(ai,{commits:_,graph:ma,selectedHash:Y,headHash:M.snapshot.head?.hash??null,total:m===void 0?M.snapshot.counts.commits:Ke??_.length,hasMore:ee,loadingMore:h,loadError:E,searching:te,search:ke,scope:{ref:m,refs:M.snapshot.branches,onPick:pa},t:r,onSelect:_e,onLoadMore:ga,onSearch:fa,onCommitScope:ha,workingTree:m===void 0?It:void 0,onSelectUncommitted:()=>_e(Ee),onCommitMenu:Xi,onRefMenu:Qi,memory:R.history,...M.snapshot.counts.commits===0?{emptyTitle:r("state.emptyRepository.title"),emptyDescription:r("state.emptyRepository.description"),onRetry:qe,retryLabel:r("action.retry")}:{}}),(0,P.jsx)(ll,{height:sn,storage:Xe,t:r,onHeight:ji}),Y===Ee&&It!==void 0?(0,P.jsx)(Ao,{groups:It.groups,stats:It.stats,t:r,onOpen:Nt,onFileMenu:Et}):(0,P.jsx)(Eo,{sessionId:u,hash:Y,remote:w,t:r,onSelect:_e,onOpenFile:va,onCompareToHead:Ca,...sr===void 0?{}:{onReviewCommit:sr},refs:Ta,...d.inputActions===void 0?{}:{inputActions:d.inputActions},...G===void 0?{}:{phase:G},sourceAvailable:a?.()===!0,onReference:Ra})]})]}):null,se===null?null:(0,P.jsx)(Zt,{entries:Ma,anchor:se.anchor,onSelect:sa,onClose:Zi,returnFocus:aa}),ve===null?null:(0,P.jsx)(Zt,{entries:Ea,anchor:ve.anchor,onSelect:ia,onClose:ea,returnFocus:oa}),Z===null?null:(0,P.jsx)(Zt,{testId:"git-file-menu",entries:Aa,anchor:Z.anchor,onSelect:ya,onClose:na,returnFocus:ra}),lt===void 0?null:(0,P.jsx)("p",{className:"gx-notice",role:"status","data-testid":"git-notice",children:lt}),Ne===null?null:(0,P.jsx)(li,{state:Ne.state,anchor:Ne.anchor,branch:he?.head?.branch??null,t:r,onEdit:la,onSubmit:Sa,onClose:da,returnFocus:ca})]})}return v}function ml(e){Fr(e),hi(e)}function Fi(e){return{title:e("compare.tabTitle"),repoFallback:e("compare.repoFallback"),baseLabel:e("compare.baseLabel"),headLabel:e("compare.headLabel"),swap:e("compare.swap"),refresh:e("compare.refresh"),tabCommits:e("compare.tabCommits"),tabFiles:e("compare.tabFiles"),collapseSidebar:e("compare.collapseSidebar"),expandSidebar:e("compare.expandSidebar"),ahead:e("compare.ahead"),behind:e("compare.behind"),filesCount:e("compare.filesCount"),commitsTruncated:e("compare.commitsTruncated"),markBinary:e("compare.markBinary"),markUnknown:e("compare.markUnknown"),statusAdded:e("compare.statusAdded"),statusModified:e("compare.statusModified"),statusDeleted:e("compare.statusDeleted"),statusRenamed:e("compare.statusRenamed"),statusCopied:e("compare.statusCopied"),statusTypeChanged:e("compare.statusTypeChanged"),statusUnknown:e("compare.statusUnknown"),loading:e("compare.loading"),empty:e("compare.empty"),emptyHint:e("compare.emptyHint"),noDifference:e("compare.noDifference"),detailEmpty:e("compare.detailEmpty"),detailTruncated:e("compare.detailTruncated"),detailBinary:e("compare.detailBinary"),detailUnknownSize:e("compare.detailUnknownSize"),commitHash:e("compare.commitHash"),commitAuthor:e("compare.commitAuthor"),commitDate:e("compare.commitDate"),commitSubject:e("compare.commitSubject"),commitRefs:e("compare.commitRefs"),commitFiles:e("compare.commitFiles"),commitRoot:e("compare.commitRoot"),commitEmpty:e("compare.commitEmpty"),openInFiles:e("compare.openInFiles"),openInGit:e("compare.openInGit"),exit:e("compare.exit"),resizeHint:e("pane.resizeHint"),errorNotARepo:e("compare.errorNotARepo"),errorInvalidRef:e("compare.errorInvalidRef"),errorNoMergeBase:e("compare.errorNoMergeBase"),errorNoSession:e("compare.errorNoSession"),errorTooLarge:e("compare.errorTooLarge"),errorUnreadable:e("compare.errorUnreadable"),errorBadRequest:e("compare.errorBadRequest"),errorUnknown:e("compare.errorUnknown")}}var Di=["slots","locale","workbench","remote"];function Hi(e){if(e===null||typeof e!="object")return!1;let t=e;return typeof t.snapshot=="function"&&typeof t.query=="function"&&typeof t.commit=="function"}function Gi(e){return()=>{try{let n=e.remote?.gitExplorer;if(Hi(n))return n}catch{}try{let n=e.get?.("remote.gitExplorer");if(Hi(n))return n}catch{}let t=Bi(e);return t===void 0?void 0:Nr(t)}}function Bi(e){let n=e.get?.("connection")?.rpc;if(!(n===void 0||typeof n.call!="function"))return(r,o,i)=>n.call("/api",`${Tr}/${r}`,o,i)}function zi(e){return t=>{let n=e.get?.("sessions"),r=e.get?.("conversation");if(n?.scope===void 0||r?.input?.for===void 0)return;let o;try{let c=n.scope(t);if(c===void 0)return;o=r.input.for(c)}catch{return}if(o==null)return;let i=o.insertReference,a=o.focus,s=o.notify;return{...typeof i=="function"?{insertReference:(c,l)=>i.call(o,c,l)}:{},...typeof a=="function"?{focus:()=>a.call(o)}:{},...typeof s=="function"?{notify:(c,l)=>s.call(o,c,l)}:{}}}}function Oi(e){let t=()=>{try{let o=e.get?.("workspaces")?.list?.getSnapshot().items;return Array.isArray(o)?o:[]}catch{return[]}},n=r=>{let o=e.get?.("uiWorkspace");typeof o?.startSession=="function"&&o.startSession(r)};return{available:()=>pl(e),watch:Wi(e),list:t,startSession:n}}function Wi(e){let t=e.inject;return typeof t!="function"?()=>()=>{}:n=>{try{let r=t.call(e,["workspaces","uiWorkspace"],()=>(n(),()=>{}));if(r===void 0||typeof r.dispose!="function")return()=>{};let o=r.dispose.bind(r);return()=>{o()}}catch{return()=>{}}}}function pl(e){try{return typeof e.get?.("workspaces")?.list?.getSnapshot!="function"?!1:typeof e.get?.("uiWorkspace")?.startSession=="function"}catch{return!1}}var on;function _i(e){let t=e.locale.bind(ht);on?.();let n=e.locale.register(ht,{zh:fr,en:hr});on=n;let r=oo(typeof document>"u"?void 0:document),o=kr(e),i=Gi(e),a=zi(e),s=mo(e,()=>uo(e.workbench)),c=Wr({store:Lr(i),t});e.slots.inject(fn,()=>e.slots.register({name:fn,id:Rr,order:30,locale:ht},c));let l=e.workbench;if(l!=null){let b=Oi(e),v=Ii({workbench:l,version:l.version,t,remote:i,reference:a,referenceSourceAvailable:()=>s.available,workspaces:b,compare:{strings:Fi(t),load:Qt}});e.slots.inject(pn,()=>e.slots.register({name:pn,id:Ae,order:110,label:()=>t("tab.label"),locale:ht},v))}return()=>{r(),o(),s.dispose(),n(),on===n&&(on=void 0)}}var $i={groupChanges:bt,formatCommitDetail:Ot,createJump:Wt,computeWindow:_t},Ki={name:"dsh-git-explorer",inject:Di,apply:_i,__test:$i},fl=Ki;

    // Hand the loader's `require` to the module's `boot` export.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
