/**
 * The PostgreSQL plan parser and the treemap layout.
 *
 * These are the two calculations the browser acceptance ultimately checks in
 * pixels: how many nodes the tree has, and how each child's area relates to its
 * weight. Pinning them here means a failure in the browser can be localised to
 * rendering rather than re-derived from a screenshot.
 */
import { describe, expect, it } from "vitest";

import { canUseTime, flattenPlan, formatCount, formatMs, layoutPlanNode, walkPgPlan, weightOf } from "../src/client/perf/plan.ts";

/** A plan shaped like PostgreSQL's JSON output for a small aggregate query. */
const ANALYZED = [
  {
    Plan: {
      "Node Type": "Aggregate",
      "Total Cost": 60.0,
      "Actual Total Time": 0.12,
      "Actual Loops": 1,
      Plans: [
        {
          "Node Type": "Seq Scan",
          "Relation Name": "sandbox_parent",
          "Total Cost": 30.0,
          "Actual Total Time": 0.03,
          "Actual Loops": 2,
          Plans: [],
        },
        {
          "Node Type": "Seq Scan",
          "Relation Name": "sandbox_child",
          "Total Cost": 25.0,
          "Actual Total Time": 0.01,
          "Actual Loops": 5,
        },
      ],
    },
    "Planning Time": 0.1,
    "Execution Time": 0.2,
  },
];

describe("walkPgPlan", () => {
  it("reads PostgreSQL's JSON shape and multiplies time by loops", () => {
    const root = walkPgPlan(ANALYZED);
    expect(root).toBeDefined();
    expect(root?.name).toBe("Aggregate");
    expect(root?.totalTime).toBeCloseTo(0.12);
    expect(root?.totalCost).toBe(60.0);
    expect(root?.subPlans).toHaveLength(2);
    const [first, second] = root?.subPlans ?? [];
    expect(first?.totalTime).toBeCloseTo(0.06);
    expect(second?.totalTime).toBeCloseTo(0.05);
    // Self time subtracts the children's totals, floored at zero.
    expect(root?.selfTime).toBeCloseTo(0.01);
    expect(first?.selfTime).toBeCloseTo(0.06);
    expect(first?.id).toBe("0.0");
    expect(second?.id).toBe("0.1");
  });

  it("answers a plan without actual timings with null time", () => {
    const plain = [{ Plan: { "Node Type": "Result", "Total Cost": 0.01 } }];
    const root = walkPgPlan(plain);
    expect(root?.totalTime).toBeNull();
    expect(root?.selfTime).toBeNull();
    expect(canUseTime(root)).toBe(false);
  });

  it("accepts a bare Plan object and refuses a non-plan", () => {
    expect(walkPgPlan({ Plan: { "Node Type": "Result", "Total Cost": 1 } })?.name).toBe("Result");
    expect(walkPgPlan({ nope: true })).toBeUndefined();
    expect(walkPgPlan([])).toBeUndefined();
  });

  it("flattens the tree in a stable order", () => {
    const root = walkPgPlan(ANALYZED);
    expect(flattenPlan(root!).map(node => node.id)).toEqual(["0", "0.0", "0.1"]);
  });
});

describe("layoutPlanNode", () => {
  const root = walkPgPlan(ANALYZED)!;

  it("scales child area by its share of the parent's weight", () => {
    const time = layoutPlanNode(root, "time", 2);
    const weights = root.subPlans.map(child => weightOf(child, "time"));
    const total = weights.reduce((sum, weight) => sum + weight, 0);
    const byId = new Map(time.filter(item => item.node !== null).map(item => [item.node!.id, item]));
    for (const child of root.subPlans) {
      const item = byId.get(child.id);
      expect(item?.area).toBeCloseTo(weightOf(child, "time") / (root.totalTime ?? 1));
      // The rectangle's own area equals the weight share: the layout preserves
      // proportion, which is what the treemap promises the reader.
      expect((item?.rect.width ?? 0) * (item?.rect.height ?? 0)).toBeCloseTo(item?.area ?? 0, 5);
    }
    expect(total).toBeCloseTo(0.11);
  });

  it("switches to Total Cost weights in cost mode", () => {
    const cost = layoutPlanNode(root, "cost", 2);
    const byId = new Map(cost.filter(item => item.node !== null).map(item => [item.node!.id, item]));
    expect(byId.get("0.0")?.area).toBeCloseTo(30 / 60);
    expect(byId.get("0.1")?.area).toBeCloseTo(25 / 60);
    // The parent's own share is the remainder and stays non-negative.
    const remainder = cost.find(item => item.node === null);
    expect(remainder?.area).toBeCloseTo(5 / 60);
    const sum = cost.reduce((total, item) => total + item.area, 0);
    expect(sum).toBeCloseTo(1);
  });

  it("renders every child, including one with zero weight", () => {
    const zero = walkPgPlan([
      { Plan: { "Node Type": "Append", "Total Cost": 10, Plans: [{ "Node Type": "Result", "Total Cost": 10 }, { "Node Type": "Result", "Total Cost": 0 }] } },
    ])!;
    const items = layoutPlanNode(zero, "cost", 2);
    expect(items.filter(item => item.node !== null)).toHaveLength(2);
  });
});

describe("formatting", () => {
  it("keeps small durations legible and groups big counters", () => {
    expect(formatMs(0.01234)).toBe("0.012");
    expect(formatMs(12.34)).toBe("12.3");
    expect(formatMs(1234.5)).toBe("1235");
    expect(formatCount("1234567")).toBe("1,234,567");
    expect(formatCount("42")).toBe("42");
  });
});
