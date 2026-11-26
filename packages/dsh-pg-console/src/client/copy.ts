/**
 * Panel copy in both locales.
 *
 * The tab label is resolved per call, so the shell can re-read it after a
 * locale switch. Keys live under the `pg-console.` prefix because the host's
 * locale table is shared across every plugin in the profile.
 *
 * Two rules keep the dictionaries honest:
 * - both languages carry exactly the same keys; a missing key renders as a
 *   blank label and no type check catches it (asserted in the entry test).
 * - diagnostics that come from outside (an HTTP status, a fetch message) are
 *   interpolated into a sentence instead of being translated, because they are
 *   evidence, not copy.
 */

export type Locale = "zh" | "en";

export const ZH = {
  "pg-console.tabTitle": "PG 控制台",
  "pg-console.title": "PostgreSQL 控制台",
  "pg-console.subtitle": "只读查询、结构与数据浏览",
  "pg-console.probing": "正在探测网关…",
  "pg-console.ready": "网关在线",
  "pg-console.unavailable": "网关未就绪",
  "pg-console.unavailableTitle": "宿主网关还没有接上",
  "pg-console.unavailableBody": "这个标签页已经可以打开，但 {endpoint} 还没有响应。控制台只画降级态，不会假装连上了数据库。",
  "pg-console.unavailableHttp": "网关返回 HTTP {status}",
  "pg-console.unavailableNetwork": "连接宿主网关失败：{detail}",
  "pg-console.unavailableShape": "网关响应不是 health 契约的形状",
  "pg-console.retry": "重试",
  "pg-console.demoTitle": "结果行渲染器",
  "pg-console.demoHint": "展开与折叠由纯行模型驱动；这是后续切片渲染查询结果的同一套原语。",
  "pg-console.expand": "展开",
  "pg-console.collapse": "折叠",
  "pg-console.empty": "没有可显示的单元格",
  "pg-console.columns": "{count} 列",
  "pg-console.rows": "{count} 行",
  "pg-console.items": "{count} 项",
} as const;

export const EN = {
  "pg-console.tabTitle": "PG Console",
  "pg-console.title": "PostgreSQL Console",
  "pg-console.subtitle": "Read-only queries, schema and data browsing",
  "pg-console.probing": "Probing the gateway…",
  "pg-console.ready": "Gateway online",
  "pg-console.unavailable": "Gateway unavailable",
  "pg-console.unavailableTitle": "The host gateway is not wired yet",
  "pg-console.unavailableBody": "The tab opens, but {endpoint} does not answer. The console stays in its degraded state instead of pretending a database is attached.",
  "pg-console.unavailableHttp": "The gateway answered HTTP {status}",
  "pg-console.unavailableNetwork": "Could not reach the host gateway: {detail}",
  "pg-console.unavailableShape": "The gateway response does not match the health contract",
  "pg-console.retry": "Retry",
  "pg-console.demoTitle": "Result row renderer",
  "pg-console.demoHint": "Expand and collapse are driven by a pure row model; the same primitives will render query results in later slices.",
  "pg-console.expand": "Expand",
  "pg-console.collapse": "Collapse",
  "pg-console.empty": "No cells to show",
  "pg-console.columns": "{count} columns",
  "pg-console.rows": "{count} rows",
  "pg-console.items": "{count} items",
} as const;

/** Every key the panel may ask for. */
export type CopyKey = keyof typeof ZH;

/** A resolved translator bound to the active locale. */
export type Translate = (key: CopyKey, vars?: Record<string, string | number>) => string;

/**
 * Bind a translator to one locale.
 *
 * Interpolation is `String.replace` over `{name}` placeholders with a single
 * pass: a value that itself contains `{...}` must not be re-expanded.
 * @param locale - the active locale id; anything but `en` reads as Chinese.
 * @returns the translator.
 */
export function bindCopy(locale: string): Translate {
  const dictionary: Record<CopyKey, string> = locale.startsWith("en") ? EN : ZH;
  return (key, vars) => {
    const template = dictionary[key];
    if (vars === undefined) return template;
    return template.replace(/\{(\w+)\}/gu, (match, name: string) => {
      const value = vars[name];
      return value === undefined ? match : String(value);
    });
  };
}
