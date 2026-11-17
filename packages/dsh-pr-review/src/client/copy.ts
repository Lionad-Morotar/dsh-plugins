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

/** The Chinese table. */
export const ZH: Readonly<Record<string, string>> = {
  "pr-review.tabTitle": "PR 评审",
  "pr-review.title": "PR 评审",
  "pr-review.repoLabel": "仓库",
  "pr-review.repoPlaceholder": "owner/repo",
  "pr-review.load": "加载",
  "pr-review.refresh": "重新读取",
  "pr-review.credentialConfigured": "凭据已配置",
  "pr-review.credentialMissing": "未配置凭据",
  "pr-review.loading": "加载中",
  "pr-review.idleTitle": "输入 Gitee 仓库开始评审",
  "pr-review.idleHint": "形如 owner/repo。只读开放 PR，不做任何写操作。",
  "pr-review.listEmpty": "没有开放的 PR",
  "pr-review.listEmptyHint": "这个仓库当前没有开放的拉取请求。",
  "pr-review.pullsCount": "{count} 个开放 PR",
  "pr-review.truncated": "列表已截断，仅显示前 100 条",
  "pr-review.detailEmpty": "选择左侧一个 PR 开始评审",
  "pr-review.detailPlaceholder": "评审区将在这里铺开该 PR 的改动与讨论。",
  "pr-review.stateOpen": "开放",
  "pr-review.stateClosed": "已关闭",
  "pr-review.stateMerged": "已合并",
  "pr-review.stateUnknown": "未知",
  "pr-review.draft": "草稿",
  "pr-review.errorNoCredential": "未配置 Gitee 凭据，请先在宿主凭据中配置后再加载。",
  "pr-review.errorUnauthorized": "凭据无效或权限不足",
  "pr-review.errorNotFound": "仓库或 PR 不存在（私有仓库需要可访问的凭据）",
  "pr-review.errorRateLimited": "Gitee 接口限流，请稍后重试",
  "pr-review.errorTooLarge": "响应过大，已中止读取",
  "pr-review.errorTimeout": "读取超时",
  "pr-review.errorUpstream": "Gitee 读取失败",
  "pr-review.errorBadRequest": "仓库格式不正确，应为 owner/repo",
  "pr-review.errorUnreadable": "宿主读取失败",
  "pr-review.errorUnknown": "读取列表时出错",
};

/** The English table; the same key set as the Chinese one. */
export const EN: Readonly<Record<string, string>> = {
  "pr-review.tabTitle": "PR Review",
  "pr-review.title": "PR Review",
  "pr-review.repoLabel": "Repository",
  "pr-review.repoPlaceholder": "owner/repo",
  "pr-review.load": "Load",
  "pr-review.refresh": "Reload",
  "pr-review.credentialConfigured": "Credential configured",
  "pr-review.credentialMissing": "No credential configured",
  "pr-review.loading": "Loading",
  "pr-review.idleTitle": "Enter a Gitee repository to start reviewing",
  "pr-review.idleHint": "In the form owner/repo. Reads open pulls only; nothing is ever written.",
  "pr-review.listEmpty": "No open pulls",
  "pr-review.listEmptyHint": "This repository has no open pull requests right now.",
  "pr-review.pullsCount": "{count} open pulls",
  "pr-review.truncated": "List truncated; showing the first 100",
  "pr-review.detailEmpty": "Select a pull on the left to start reviewing",
  "pr-review.detailPlaceholder": "The review pane will unfold this pull's changes and discussion here.",
  "pr-review.stateOpen": "Open",
  "pr-review.stateClosed": "Closed",
  "pr-review.stateMerged": "Merged",
  "pr-review.stateUnknown": "Unknown",
  "pr-review.draft": "Draft",
  "pr-review.errorNoCredential": "No Gitee credential configured. Configure one in the host credentials, then load.",
  "pr-review.errorUnauthorized": "The credential is invalid or lacks permission",
  "pr-review.errorNotFound": "Repository or pull not found (a private repository needs a credential that can see it)",
  "pr-review.errorRateLimited": "Gitee is rate limiting; try again later",
  "pr-review.errorTooLarge": "The response was too large; the read was aborted",
  "pr-review.errorTimeout": "The read timed out",
  "pr-review.errorUpstream": "Reading from Gitee failed",
  "pr-review.errorBadRequest": "The repository must be in the form owner/repo",
  "pr-review.errorUnreadable": "The host could not read the answer",
  "pr-review.errorUnknown": "Something went wrong reading the list",
};