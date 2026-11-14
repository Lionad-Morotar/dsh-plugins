/**
 * One file's tick matrix: a 3px bar per case, as this run reported them.
 *
 * This is the board's densest reading. A file's shape is its cases in order, so
 * a single red bar in a run of green is visible at a glance without reading a
 * single title. The bar appears when its case does: a live row grows its ticks
 * as the run reports them, which is what makes the row a progress reading rather
 * than a result.
 *
 * The bar's state is an attribute, and the stylesheet owns both the colour and
 * the entrance fade. That keeps a thousand bars from costing a thousand
 * re-renders, and it means the reduced-motion path is the same markup with the
 * animation removed.
 */
import type { ReactElement } from "react";

import type { TestCase } from "../model.ts";

/** Words the matrix's text equivalent uses. */
export interface TickMatrixStrings {
  readonly passed: string;
  readonly failed: string;
  readonly skipped: string;
}

/** Props the matrix takes. */
export interface TickMatrixProps {
  /** The file's cases, in the order the run reported them. */
  readonly cases: readonly TestCase[];
  readonly strings: TickMatrixStrings;
}

/**
 * The matrix as one sentence of counts.
 *
 * The bars are colour on a three-pixel shape, so a screen reader, an agent
 * reading the accessibility tree and a reader who cannot tell red from green
 * all need the same reading in words. Zero sides are left out: "0 failed" on
 * every green row is noise the row's own reading column already avoids.
 * @param cases - the file's cases.
 * @param strings - the status words.
 * @returns the counts, joined.
 */
export function tickSummary(cases: readonly TestCase[], strings: TickMatrixStrings): string {
  let passed = 0;
  let failed = 0;
  let skipped = 0;
  for (const entry of cases) {
    if (entry.status === "failed") failed += 1;
    else if (entry.status === "skipped") skipped += 1;
    else passed += 1;
  }
  const parts: string[] = [];
  if (passed > 0) parts.push(`${String(passed)} ${strings.passed}`);
  if (failed > 0) parts.push(`${String(failed)} ${strings.failed}`);
  if (skipped > 0) parts.push(`${String(skipped)} ${strings.skipped}`);
  return parts.join(" · ");
}

/**
 * Render one file's ticks.
 * @param props - the file's cases and the motion preference.
 * @returns the matrix element.
 */
export function TickMatrix({ cases, strings }: TickMatrixProps): ReactElement {
  // A row this run has not reached has no bars and nothing to say; naming an
  // empty image would read as a result.
  const summary = tickSummary(cases, strings);
  return (
    <span
      data-testid="tick-matrix"
      data-tst="ticks"
      role={summary === "" ? undefined : "img"}
      aria-label={summary === "" ? undefined : summary}
      aria-hidden={summary === "" ? true : undefined}
    >
      {cases.map((entry, index) => (
        <span
          key={`${entry.name}-${String(index)}`}
          data-testid="tick"
          data-tst="tick"
          data-state={entry.status}
          data-status={entry.status}
          // Only a bar that is not a pass carries its name. A file of sixty
          // green bars was sixty three-pixel hover targets saying what the
          // case list says one keystroke away; the red one is the bar a reader
          // scans the row for.
          title={entry.status === "passed" ? undefined : entry.name}
        />
      ))}
    </span>
  );
}
