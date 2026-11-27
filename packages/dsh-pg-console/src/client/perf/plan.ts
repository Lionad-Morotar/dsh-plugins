/**
 * The PostgreSQL plan tree and the treemap layout.
 *
 * Two rewrites live here, both forced by the port:
 *
 * - **The parser.** gel-ui's explain model reads EdgeDB's `coarse_grained`
 *   output with `children`/`actual_total_time` keys. PostgreSQL speaks
 *   `EXPLAIN (FORMAT JSON)`: a top-level array whose first element carries
 *   `Plan`, and each node nests its children under `Plans`. `Actual Total Time`
 *   is a per-loop average, so a node's real cost in time is
 *   `Actual Total Time × Actual Loops`; the total is what the reader compares
 *   across a nested loop, and what the hover card spells out.
 * - **The layout.** `computeLayout` is vendored from gel-ui's
 *   `explainVis/treemapLayout.tsx` (revision f5160a97): a squarified treemap
 *   whose only job is to keep child rectangles close to square while their
 *   areas stay proportional. See VENDOR.md. The React rendering around it is
 *   rewritten without MobX.
 *
 * The geometry is expressed as fractions of the parent, never pixels, so the
 * same tree renders correctly at any container size and a test can assert the
 * proportions without a layout engine.
 */

/** Which weight the treemap divides by. */
export type PerfMode = "time" | "cost";

/** One node of the rendered plan tree. */
export interface PlanNode {
  /** Path id (`0`, `0.1`, `0.1.2`), stable for one plan. */
  readonly id: string;
  readonly name: string;
  /** `Actual Total Time × Actual Loops`, or null for a plain EXPLAIN. */
  readonly totalTime: number | null;
  readonly totalCost: number;
  readonly selfTime: number | null;
  readonly selfCost: number;
  readonly subPlans: readonly PlanNode[];
  /** The node exactly as PostgreSQL reported it. */
  readonly raw: Readonly<Record<string, unknown>>;
}

/** One rectangle in a parent's coordinate space, all values 0..1. */
export interface PlanRect {
  readonly top: number;
  readonly left: number;
  readonly width: number;
  readonly height: number;
}

/** One laid-out child: the plan node (null for the parent's own share) and its rect. */
export interface PlanLayoutItem {
  readonly node: PlanNode | null;
  readonly area: number;
  readonly rect: PlanRect;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function numberOf(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

/**
 * Parse `EXPLAIN (FORMAT JSON)` output into the tree the treemap draws.
 *
 * Accepts the documented array shape and a bare `{Plan}` object, because the
 * driver's JSON parser can be replaced by a host; rejecting the object form
 * would turn that into an empty panel. A missing `Plan` key means the answer is
 * not a plan at all, which is `undefined` rather than an invented root.
 * @param value - the wire value of the plan column.
 * @returns the root node, or undefined when the value is not a plan.
 */
export function walkPgPlan(value: unknown): PlanNode | undefined {
  const entry = Array.isArray(value) ? value[0] : value;
  if (!isRecord(entry)) return undefined;
  const root = isRecord(entry.Plan) ? entry.Plan : isRecord(entry["Node Type"]) ? entry : undefined;
  if (root === undefined) return undefined;
  return walkNode(root, "0");
}

function walkNode(raw: Record<string, unknown>, id: string): PlanNode {
  const childrenRaw = Array.isArray(raw.Plans) ? raw.Plans : [];
  const subPlans = childrenRaw
    .filter(isRecord)
    .map((child, index) => walkNode(child, `${id}.${String(index)}`));

  const actualTotal = numberOf(raw["Actual Total Time"]);
  const loops = numberOf(raw["Actual Loops"]) ?? 1;
  const totalTime = actualTotal === undefined ? null : actualTotal * loops;
  const totalCost = numberOf(raw["Total Cost"]) ?? 0;

  const childTime = subPlans.reduce((sum, child) => sum + (child.totalTime ?? 0), 0);
  const childCost = subPlans.reduce((sum, child) => sum + child.totalCost, 0);
  const selfTime = totalTime === null ? null : Math.max(0, totalTime - childTime);
  const selfCost = Math.max(0, totalCost - childCost);

  const name = typeof raw["Node Type"] === "string" ? raw["Node Type"] : "Plan";
  return { id, name, totalTime, totalCost, selfTime, selfCost, subPlans, raw };
}

/** Every node in the tree, root first, in a stable order. */
export function flattenPlan(root: PlanNode): PlanNode[] {
  const out: PlanNode[] = [];
  const visit = (node: PlanNode): void => {
    out.push(node);
    for (const child of node.subPlans) visit(child);
  };
  visit(root);
  return out;
}

/** Whether a plan carries real execution timings (ANALYZE ran). */
export function canUseTime(root: PlanNode | undefined): boolean {
  return root !== undefined && root.totalTime !== null;
}

/** The weight one node contributes to its parent's rectangle. */
export function weightOf(node: PlanNode, mode: PerfMode): number {
  if (mode === "time") return node.totalTime ?? 0;
  return node.totalCost;
}

/**
 * Lay out one node's children plus its own remainder.
 *
 * Every child is laid out, including one whose weight is zero: the acceptance
 * counts DOM nodes against the plan tree, and an aggregated "hidden" bucket
 * (which gel-ui uses for readability) would make those counts disagree. The
 * parent's own share (`node: null`) absorbs the rest of the rectangle.
 * @param node - the parent.
 * @param mode - time or cost weights.
 * @param ratio - the parent's pixel aspect ratio (width / height).
 * @returns the children's rectangles as fractions of the parent, plus the remainder.
 */
export function layoutPlanNode(node: PlanNode, mode: PerfMode, ratio: number): PlanLayoutItem[] {
  const safeRatio = Number.isFinite(ratio) && ratio > 0 ? ratio : 1;
  const parentWeight = weightOf(node, mode);
  if (parentWeight <= 0) {
    // A plan can carry zero time (for example `LIMIT 0`). Areas cannot be
    // proportional to zero, but the children still exist: lay them out evenly
    // so the treemap's node set keeps matching the plan tree.
    if (node.subPlans.length === 0) return [];
    const share = 1 / (node.subPlans.length + 1);
    const even: { item: PlanNode | null; area: number }[] = node.subPlans.map(child => ({ item: child, area: share }));
    even.push({ item: null, area: share });
    return computeLayout(safeRatio, even).map((entry, index) => ({
      node: entry.item,
      area: even[index]?.area ?? 0,
      rect: entry,
    }));
  }
  const entries: { item: PlanNode | null; area: number }[] = [];
  let used = 0;
  for (const child of node.subPlans) {
    const area = Math.max(0, weightOf(child, mode)) / parentWeight;
    used += area;
    entries.push({ item: child, area });
  }
  entries.push({ item: null, area: Math.max(0, 1 - used) });
  // `computeLayout` normalises areas per group internally, so the `area` it
  // hands back is not the input fraction. The input order is preserved, which
  // is what lets the caller keep the fraction it asked for.
  return computeLayout(safeRatio, entries).map((entry, index) => ({
    node: entry.item,
    area: entries[index]?.area ?? 0,
    rect: entry,
  }));
}

/**
 * Squarified treemap layout, vendored from gel-ui (`treemapLayout.tsx`,
 * revision f5160a97, Apache-2.0; see VENDOR.md).
 *
 * The goal is to maximise the aspect ratio of each child rectangle while
 * respecting the relative areas. The algorithm greedily extends a row while
 * the worst aspect ratio improves, then closes the row and continues in the
 * remaining space, alternating orientation.
 * @param parentRatio - width / height of the parent rectangle.
 * @param childAreas - weights normalised to sum 1 (the remainder is one entry).
 * @returns one rect per entry, in input order, as fractions of the parent.
 */
function computeLayout<T>(
  parentRatio: number,
  childAreas: { readonly item: T; readonly area: number }[],
): (PlanRect & { readonly item: T })[] {
  let vertical = parentRatio < 1;
  let remainingRatio = vertical ? 1 / parentRatio : parentRatio;

  const layout: (PlanRect & { readonly item: T })[] = [];
  let lt = [0, 1];

  let groupArea = 1;
  let groupTotal = 0;
  let groupChildren: { item: T; area: number }[] = [];
  let lastRatio = Infinity;

  const addItemsToLayout = (): void => {
    let t = 0;
    const h = vertical ? lt[1]! * groupTotal : lt[1]!;
    const w = vertical ? 1 - lt[0]! : (1 - lt[0]!) * groupTotal;
    for (const child of groupChildren) {
      const cross = (child.area / groupTotal) * (vertical ? w : h);
      layout.push({
        item: child.item,
        top: lt[1]! - h + (vertical ? 0 : t),
        left: lt[0]! + (vertical ? t : 0),
        width: vertical ? cross : w,
        height: vertical ? h : cross,
      });
      t += cross;
    }
    if (vertical) lt[1] = lt[1]! - h;
    else lt[0] = lt[0]! + w;
  };

  for (const child of childAreas) {
    const childGroupArea = child.area / groupArea;
    groupTotal += childGroupArea;
    groupChildren.push({ ...child, area: childGroupArea });
    const groupWidth = groupTotal * remainingRatio;
    const worstRatio = Math.max(
      ...groupChildren.map(member => {
        const proportion = member.area / groupTotal;
        return proportion < groupWidth ? groupWidth / proportion : proportion / groupWidth;
      }),
    );
    if (worstRatio > lastRatio) {
      groupTotal -= groupChildren.pop()!.area;

      addItemsToLayout();

      remainingRatio *= 1 - groupTotal;
      if (remainingRatio < 1) {
        vertical = !vertical;
        remainingRatio = 1 / remainingRatio;
      }

      groupArea *= 1 - groupTotal;

      const nextGroupArea = child.area / groupArea;
      groupTotal = nextGroupArea;
      groupChildren = [{ ...child, area: nextGroupArea }];
      const nextWidth = groupTotal * remainingRatio;
      lastRatio = nextWidth >= 1 ? nextWidth : 1 / nextWidth;
    } else {
      lastRatio = worstRatio;
    }
  }

  if (groupChildren.length > 0) addItemsToLayout();
  return layout;
}

/** `12.3456` → `12.3`, keeping small values legible. */
export function formatMs(value: number): string {
  if (!Number.isFinite(value)) return "0";
  if (value >= 1000) return value.toFixed(0);
  if (value >= 10) return value.toFixed(1);
  return value.toFixed(3).replace(/0+$/u, "").replace(/\.$/u, "");
}

/** A bigint counter as the reader expects to see it (already a decimal string). */
export function formatCount(value: string): string {
  return value.replace(/\B(?=(\d{3})+(?!\d))/gu, ",");
}
