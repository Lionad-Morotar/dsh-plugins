/**
 * The trigger's count copy, pure so it is testable without the primitives
 * runtime chain: the number describes the workspace's runnable scripts, the
 * suffix describes live tasks, and the two arrive on independent polls.
 */
import type { TranslateNS } from "@deepseek-ai/dsh-client-ui-slots";

import type { NS } from "./locales.ts";

/**
 * The trigger reads as the workspace's runnable-script total, with the live
 * task count as a suffix only while something runs: "0 个" before any start
 * would describe the roster, not the repo, and hide how much is runnable.
 * Before the scripts answer lands the control keeps its bare name; a roster
 * that arrived first still earns its running suffix.
 */
export function triggerLabel(
  totalScripts: number | undefined,
  running: number,
  t: TranslateNS<typeof NS>,
): string {
  const base = totalScripts === undefined
    ? t("count.loading")
    : t(totalScripts === 1 ? "count.total.one" : "count.total.other", { count: totalScripts });
  return running > 0 ? base + t("count.runningSuffix", { count: running }) : base;
}
