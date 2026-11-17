/**
 * Taking the host's own file open over before it opens a preview.
 *
 * Every native open goes through `sidebarRight.openResource`. Without this seam
 * the host opens a sidebar tab first — visible as a right panel flashing open —
 * and only then does the address bridge forward the file to the workbench, so a
 * single click opens two surfaces. The seam claims the addresses this view
 * renders and leaves everything else to the host.
 */
import { describe, expect, it, vi } from "vitest";

import { decideSeamClaim } from "../src/client/bridge.ts";
import { registerOpenResourceSeam } from "../src/client/open-resource.ts";

const ADDRESS = "dsh-resource://file/session/s1/src/main.ts";
const DOCX = "dsh-resource://file/session/s1/docs/brief.docx";

function createHost() {
  const calls: string[] = [];
  const focus: string[] = [];
  const right = { openResource: (address: string) => { calls.push(address); } };
  const workbench = {
    currentSessionId: () => "s1",
    openViewOrSwitch: (id: string, next?: string) => {
      void id;
      if (next !== undefined) focus.push(next);
      return { opened: true, focused: true };
    },
  };
  return { right, workbench, calls, focus };
}

describe("open resource seam", () => {
  it("sends a file this view renders straight to the workbench", () => {
    const host = createHost();
    const off = registerOpenResourceSeam(host.right, host.workbench, address => decideSeamClaim(address, "s1"));

    host.right.openResource(ADDRESS);

    expect(host.calls).toEqual([]);
    expect(host.focus).toEqual(["path:src/main.ts:1"]);
    off();
  });

  it("leaves formats the host previews better to the host", () => {
    const host = createHost();
    const off = registerOpenResourceSeam(host.right, host.workbench, address => decideSeamClaim(address, "s1"));

    host.right.openResource(DOCX);

    expect(host.calls).toEqual([DOCX]);
    expect(host.focus).toEqual([]);
    off();
  });

  it("falls back to the host when the workbench will not take the file", () => {
    const host = createHost();
    host.workbench.openViewOrSwitch = (() => ({ opened: false, focused: false })) as never;
    const off = registerOpenResourceSeam(host.right, host.workbench, address => decideSeamClaim(address, "s1"));

    host.right.openResource(ADDRESS);

    expect(host.calls).toEqual([ADDRESS]);
    off();
  });

  it("does not forward another session's address into this one", () => {
    const host = createHost();
    const off = registerOpenResourceSeam(host.right, host.workbench, address => decideSeamClaim(address, "s1"));

    host.right.openResource("dsh-resource://file/session/s2/src/other.ts");

    expect(host.calls).toHaveLength(1);
    expect(host.focus).toEqual([]);
    off();
  });

  it("puts the host's own method back on dispose", () => {
    const host = createHost();
    const original = host.right.openResource;
    const off = registerOpenResourceSeam(host.right, host.workbench, address => decideSeamClaim(address, "s1"));

    expect(host.right.openResource).not.toBe(original);
    off();
    expect(host.right.openResource).toBe(original);
  });

  it("keeps a replacement the host installed after the seam", () => {
    const host = createHost();
    const off = registerOpenResourceSeam(host.right, host.workbench, address => decideSeamClaim(address, "s1"));
    const replacement = vi.fn();
    host.right.openResource = replacement;

    off();

    expect(host.right.openResource).toBe(replacement);
  });
});
