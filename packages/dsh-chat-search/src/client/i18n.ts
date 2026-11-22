/**
 * Lightweight bilingual UI copy for the search panel and trigger.
 *
 * Switches to Chinese when the document or browser language starts with `zh`,
 * keeping English as the fallback so tests and non-Chinese shells remain stable.
 */

export type SearchLocale = "en" | "zh";

export interface SearchMessages {
  readonly searchLandmark: string;
  readonly searchPlaceholder: string;
  readonly searchLabel: string;
  readonly clearInput: string;
  readonly regexToggle: string;
  readonly caseToggle: string;
  readonly wholeWordToggle: string;
  readonly wholeWordDisabled: string;
  readonly prevMatch: string;
  readonly nextMatch: string;
  readonly noMatchesToStep: string;
  readonly closeLabel: string;
  readonly closeTitle: string;
  readonly noResults: string;
  readonly noTranscript: string;
  readonly loadedOnly: string;
  readonly unitTruncated: string;
  readonly partialResults: (percent: number) => string;
  readonly eventHitCap: string;
  readonly olderMatches: (count: number) => string;
  readonly pastListingLimit: (count: number) => string;
  readonly invalidPattern: (reason: string) => string;
  readonly requestFailed: string;
  readonly lookingForMatch: string;
  readonly cannotLocateMatch: string;
  readonly collapsedMatch: string;
  readonly cannotRevealMatch: string;
  readonly cannotScrollMatch: string;
  readonly commandOpen: string;
  readonly commandNext: string;
  readonly commandPrev: string;
}

const EN: SearchMessages = {
  searchLandmark: "Find in conversation",
  searchPlaceholder: "Search this conversation",
  searchLabel: "Search this conversation",
  clearInput: "Clear search",
  regexToggle: "Use regular expression",
  caseToggle: "Match case",
  wholeWordToggle: "Match whole word",
  wholeWordDisabled: "Whole word applies to plain-text search only",
  prevMatch: "Previous match (Shift+Enter)",
  nextMatch: "Next match (Enter)",
  noMatchesToStep: "No matches to step through",
  closeLabel: "Close search",
  closeTitle: "Close (Esc)",
  noResults: "No results",
  noTranscript: "Nothing to search here. Open a chat first.",
  loadedOnly: "Loaded messages only",
  unitTruncated: "Some long messages were only partly searched",
  partialResults: percent => `Partial results (${percent}% of conversation searched)`,
  eventHitCap: "One message has more matches than listed",
  olderMatches: count => `${count} matches in older messages`,
  pastListingLimit: count => `${count} matches are past the listing limit`,
  invalidPattern: reason => `Invalid pattern: ${reason}`,
  requestFailed: "Search request failed",
  lookingForMatch: "Looking for this match in loaded messages",
  cannotLocateMatch: "Can't locate this match in the rendered conversation",
  collapsedMatch: "This match is inside a collapsed step",
  cannotRevealMatch: "Can't reveal this match",
  cannotScrollMatch: "Couldn't scroll to this match",
  commandOpen: "Search this conversation",
  commandNext: "Next match",
  commandPrev: "Previous match",
};

const ZH: SearchMessages = {
  searchLandmark: "对话内查找",
  searchPlaceholder: "搜索当前对话",
  searchLabel: "搜索当前对话",
  clearInput: "清空搜索词",
  regexToggle: "使用正则表达式",
  caseToggle: "区分大小写",
  wholeWordToggle: "全字匹配",
  wholeWordDisabled: "全字匹配仅适用于纯文本搜索",
  prevMatch: "上一个匹配 (Shift+Enter)",
  nextMatch: "下一个匹配 (Enter)",
  noMatchesToStep: "暂无可跳转的匹配",
  closeLabel: "关闭搜索",
  closeTitle: "关闭 (Esc)",
  noResults: "无结果",
  noTranscript: "当前视图无可搜索内容，请先打开对话。",
  loadedOnly: "仅搜索已加载消息",
  unitTruncated: "部分超长消息仅搜索了前段",
  partialResults: percent => `部分结果（已搜索 ${percent}% 对话）`,
  eventHitCap: "单条消息匹配过多，仅列出前段",
  olderMatches: count => `另有 ${count} 处匹配在更早的历史消息中`,
  pastListingLimit: count => `另有 ${count} 处匹配超出列表上限`,
  invalidPattern: reason => `无效正则：${reason}`,
  requestFailed: "搜索请求失败",
  lookingForMatch: "正在加载历史以定位该匹配",
  cannotLocateMatch: "无法在当前渲染内容中定位该匹配",
  collapsedMatch: "该匹配位于折叠步骤内",
  cannotRevealMatch: "无法展开此匹配",
  cannotScrollMatch: "无法滚动到此匹配",
  commandOpen: "搜索当前对话",
  commandNext: "下一个匹配",
  commandPrev: "上一个匹配",
};

/** Resolve UI locale from `<html lang>` first, then `navigator.language`. */
export function detectLocale(doc?: Document): SearchLocale {
  const htmlLang = doc?.documentElement?.getAttribute("lang") ?? "";
  const navLang = typeof navigator !== "undefined" ? (navigator.language ?? "") : "";
  const chosen = (htmlLang || navLang).toLowerCase();
  return chosen.startsWith("zh") ? "zh" : "en";
}

/** Return the message table for the current document/browser language. */
export function messagesFor(doc?: Document): SearchMessages {
  return detectLocale(doc) === "zh" ? ZH : EN;
}
