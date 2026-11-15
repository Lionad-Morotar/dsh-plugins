import { describe, expect, it } from "vitest";

import { createCommitReviewJump } from "../src/client/model.ts";

const HASH = "CE39FC40496405DDE7D61D9617C5190362505F70";

describe("createCommitReviewJump", () => {
  it("queues commit:<full hash> for the review view before switching", () => {
    const calls: string[] = [];
    const jump = createCommitReviewJump({
      seam: {
        openViewOrSwitch: (id, focus) => {
          calls.push(`switch:${id}:${focus ?? ""}`);
          return { opened: true, focused: false };
        },
        viewFocus: {
          request: (view, focus) => calls.push(`request:${view}:${focus}`),
          take: () => undefined,
          subscribe: () => () => undefined,
        },
      },
      sessionId: "s1",
    });

    jump(HASH);

    expect(calls).toEqual([
      "request:review-map:commit:ce39fc40496405dde7d61d9617c5190362505f70",
      "switch:review-map:commit:ce39fc40496405dde7d61d9617c5190362505f70",
    ]);
  });

  it("takes the queued focus only when the switch delivered it", () => {
    const calls: string[] = [];
    const jump = createCommitReviewJump({
      seam: {
        openViewOrSwitch: (id, focus) => {
          calls.push(`switch:${id}:${focus ?? ""}`);
          return { opened: true, focused: true };
        },
        viewFocus: {
          request: (view, focus) => calls.push(`request:${view}:${focus}`),
          take: view => {
            calls.push(`take:${view}`);
            return undefined;
          },
        },
      },
      sessionId: "s1",
    });

    jump(HASH);

    expect(calls).toEqual([
      "request:review-map:commit:ce39fc40496405dde7d61d9617c5190362505f70",
      "switch:review-map:commit:ce39fc40496405dde7d61d9617c5190362505f70",
      "take:review-map",
    ]);
  });

  it("uses both legacy openers before leaving one final queued focus", () => {
    const calls: string[] = [];
    const jump = createCommitReviewJump({
      seam: {
        openViewOrSwitch: () => {
          calls.push("switch");
          return { opened: false, focused: false };
        },
        views: {
          open: (sessionId, id, focus) => {
            calls.push(`views:${sessionId}:${id}:${focus ?? ""}`);
            return false;
          },
        },
        openView: (id, focus) => {
          calls.push(`openView:${id}:${focus ?? ""}`);
          return false;
        },
        viewFocus: {
          request: view => calls.push(`request:${view}`),
          take: view => {
            calls.push(`take:${view}`);
            return undefined;
          },
        },
      },
      sessionId: "s1",
    });

    jump(HASH);

    expect(calls).toEqual([
      "request:review-map",
      "switch",
      "take:review-map",
      "views:s1:review-map:commit:ce39fc40496405dde7d61d9617c5190362505f70",
      "openView:review-map:commit:ce39fc40496405dde7d61d9617c5190362505f70",
      "request:review-map",
    ]);
  });

  it("ignores an empty or malformed hash without switching or queueing", () => {
    const jump = createCommitReviewJump({
      seam: {
        openViewOrSwitch: () => {
          throw new Error("must not switch");
        },
        viewFocus: {
          request: () => {
            throw new Error("must not queue");
          },
        },
      },
      sessionId: "s1",
    });

    expect(() => {
      for (const hash of ["", "   ", "abc", "not-a-hash", "g".repeat(40), "a".repeat(65)]) jump(hash);
    }).not.toThrow();
  });
});
