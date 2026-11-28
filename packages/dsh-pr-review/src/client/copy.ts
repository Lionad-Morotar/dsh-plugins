/**
 * The runtime copy, in both locales, as one flat table per language.
 *
 * These are the strings the view renders, registered under the `pr-review`
 * namespace by the entry. The market meta face (`locale/*.json`) is a separate
 * concern: it describes the package to the store, not the panel to the reader.
 *
 * The two tables must keep the same key set; a key present in one locale and
 * missing from the other renders as a blank label, which no type check catches,
 * so the wiring test asserts the sets are equal.
 */

/**
 * Prefix the leaf keys once.
 *
 * The host addresses these strings through the `pr-review` namespace, and the
 * old tables repeated that prefix on every row; spelling it in one place keeps
 * the same exported dictionary without paying for it in the startup bundle.
 */
function localized(leaves: Readonly<Record<string, string>>): Readonly<Record<string, string>> {
  const table: Record<string, string> = {};
  for (const [key, value] of Object.entries(leaves)) table[`pr-review.${key}`] = value;
  return table;
}

/** The Chinese table. */
const ZH_LEAVES: Readonly<Record<string, string>> = {
  "tabTitle": "Gitee PR",
  "title": "Gitee PR",
  "repoLabel": "仓库",
  "repoPlaceholder": "owner/repo",
  "load": "加载",
  "refresh": "重新读取",
  "credentialConfigured": "凭据已配置",
  "credentialMissing": "未配置凭据",
  "loading": "加载中",
  "idleTitle": "输入 Gitee 仓库开始评审",
  "idleHint": "形如 owner/repo；默认取当前工作区的 Gitee 远端。",
  "listEmpty": "没有开放的 PR",
  "listEmptyHint": "这个仓库当前没有开放的拉取请求。",
  "pullsCount": "{count} 个开放 PR",
  "truncated": "列表已截断，仅显示前 100 条",
  "detailEmpty": "选择左侧一个 PR 开始评审",
  "filesCount": "{count} 个改动文件",
  "filesTruncated": "对比已截断，仅显示部分文件",
  "filesEmpty": "这个 PR 没有文件改动",
  "diffEmpty": "选择左侧一个文件查看改动",
  "diffTruncated": "补丁已截断，仅显示变更块",
  "diffBinary": "二进制文件 {size}",
  "diffUnknownSize": "未知大小",
  "diffNoChange": "该文件没有可显示的差异",
  "diffBadRequest": "无法读取该文件",
  "assigneesLabel": "评审人",
  "testersLabel": "测试人",
  "mergeableConflict": "存在冲突",
  "accepted": "已接受",
  "pendingReview": "待评审",
  "fileStatusAdded": "新增",
  "fileStatusModified": "修改",
  "fileStatusRemoved": "删除",
  "fileStatusRenamed": "重命名",
  "fileStatusUnknown": "未知",
  "stateOpen": "开放",
  "stateClosed": "已关闭",
  "stateMerged": "已合并",
  "stateUnknown": "未知",
  "draft": "草稿",
  "errorNoCredential": "未配置 Gitee 凭据，请先在宿主凭据中配置后再加载。",
  "errorUnauthorized": "凭据无效或权限不足",
  "errorNotFound": "仓库或 PR 不存在（私有仓库需要可访问的凭据）",
  "errorRateLimited": "Gitee 接口限流，请稍后重试",
  "errorTooLarge": "响应过大，已中止读取",
  "errorTimeout": "读取超时",
  "errorUpstream": "Gitee 读取失败",
  "errorBadRequest": "仓库格式不正确，应为 owner/repo",
  "errorUnreadable": "宿主读取失败",
  "errorUnknown": "读取列表时出错",
  "commentsGeneral": "总评",
  "detailUnavailable": "详情组件加载失败",
  "detailRetry": "重试",
  "quotePull": "引用",
  "metaExpand": "展开描述",
  "metaCollapse": "收起描述",
  "quoteFile": "引用文件",
  "quoteLines": "引用行",
  "openInBrowser": "在浏览器中打开",
  "copyPullLink": "复制 PR 链接",
  "copyPath": "复制路径",
  "quoteToInput": "引用到输入框",
  "copyFailed": "复制失败，请手动复制",
  "openBlocked": "新标签可能被浏览器拦截，请允许本站弹出窗口后重试",
  "referenceFailed": "引用写入失败",
  "splitResize": "调整队列宽度",
  "splitResizeHint": "拖拽调整队列宽度，双击恢复默认",
  "overallResize": "调整总评高度",
  "overallResizeHint": "拖拽调整总评高度，双击恢复默认",
};

/** The English table; the same key set as the Chinese one. */
const EN_LEAVES: Readonly<Record<string, string>> = {
  "tabTitle": "Gitee PR",
  "title": "Gitee PR",
  "repoLabel": "Repository",
  "repoPlaceholder": "owner/repo",
  "load": "Load",
  "refresh": "Reload",
  "credentialConfigured": "Credential configured",
  "credentialMissing": "No credential configured",
  "loading": "Loading",
  "idleTitle": "Enter a Gitee repository to start reviewing",
  "idleHint": "In the form owner/repo; defaults to the current workspace's Gitee remote.",
  "listEmpty": "No open pulls",
  "listEmptyHint": "This repository has no open pull requests right now.",
  "pullsCount": "{count} open pulls",
  "truncated": "List truncated; showing the first 100",
  "detailEmpty": "Select a pull on the left to start reviewing",
  "filesCount": "{count} changed files",
  "filesTruncated": "Comparison truncated; showing part of the files",
  "filesEmpty": "This pull changes no files",
  "diffEmpty": "Select a file on the left to read its changes",
  "diffTruncated": "Patch truncated; showing hunks only",
  "diffBinary": "Binary file {size}",
  "diffUnknownSize": "unknown size",
  "diffNoChange": "No visible changes in this file",
  "diffBadRequest": "This file cannot be read",
  "assigneesLabel": "Reviewers",
  "testersLabel": "Testers",
  "mergeableConflict": "Has conflicts",
  "accepted": "accepted",
  "pendingReview": "pending",
  "fileStatusAdded": "Added",
  "fileStatusModified": "Modified",
  "fileStatusRemoved": "Deleted",
  "fileStatusRenamed": "Renamed",
  "fileStatusUnknown": "Unknown",
  "stateOpen": "Open",
  "stateClosed": "Closed",
  "stateMerged": "Merged",
  "stateUnknown": "Unknown",
  "draft": "Draft",
  "errorNoCredential": "No Gitee credential configured. Configure one in the host credentials, then load.",
  "errorUnauthorized": "The credential is invalid or lacks permission",
  "errorNotFound": "Repository or pull not found (a private repository needs a credential that can see it)",
  "errorRateLimited": "Gitee is rate limiting; try again later",
  "errorTooLarge": "The response was too large; the read was aborted",
  "errorTimeout": "The read timed out",
  "errorUpstream": "Reading from Gitee failed",
  "errorBadRequest": "The repository must be in the form owner/repo",
  "errorUnreadable": "The host could not read the answer",
  "errorUnknown": "Something went wrong reading the list",
  "commentsGeneral": "General comments",
  "detailUnavailable": "The detail component failed to load",
  "detailRetry": "Retry",
  "quotePull": "Quote",
  "metaExpand": "Show full description",
  "metaCollapse": "Collapse description",
  "quoteFile": "Quote file",
  "quoteLines": "Quote lines",
  "openInBrowser": "Open in browser",
  "copyPullLink": "Copy PR link",
  "copyPath": "Copy path",
  "quoteToInput": "Reference in composer",
  "copyFailed": "Copy failed; copy it manually",
  "openBlocked": "The new tab may be blocked by the browser; allow pop-ups for this site and try again",
  "referenceFailed": "Could not write the reference",
  "splitResize": "Resize review queue",
  "splitResizeHint": "Drag to resize the queue; double-click to reset",
  "overallResize": "Resize general comments",
  "overallResizeHint": "Drag to resize the general comments; double-click to reset",
};

/** The Chinese table, keyed as the locale service reads it. */
export const ZH = localized(ZH_LEAVES);

/** The English table, keyed as the locale service reads it. */
export const EN = localized(EN_LEAVES);
