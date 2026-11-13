// @vitest-environment jsdom
/**
 * The repository prefix and the title click, against the header the shell builds.
 *
 * The header below is a hand-written copy of the shipped structure: a drag-region
 * `<header>`, a title row whose trailing corner carries the shell's own marker, and
 * a `<nav>` holding one `<span>` per breadcrumb segment. It is spelled with the
 * shell's hashed-class *shape* (`<hash>_<local>`) rather than a fixed hash, because
 * that shape surviving a rebuild is exactly what the watcher relies on.
 *
 * The cases that matter are the quiet ones: a label that outlives the shell
 * rewriting the crumb's text (which happens on every rename), a click on an
 * ancestor crumb that must still navigate, and a teardown that leaves no mark
 * behind.
 */
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  RENAME_TARGET_ATTRIBUTE,
  REPO_LABEL_ATTRIBUTE,
  SESSION_REPO_SHEET,
  SESSION_REPO_STYLE_ID,
  installSessionRepoStyles,
  installSessionRepoTitles,
  type SessionRepoTitleDeps,
} from "../src/client/session-repo-title.ts";

const disposers: (() => void)[] = [];

/** The header the shell renders, with an optional parent breadcrumb. */
function renderHeader(options: { readonly withAncestor?: boolean } = {}): {
  nav: HTMLElement;
  crumb: HTMLElement;
  ancestor?: HTMLElement;
} {
  const header = document.createElement("header");
  header.setAttribute("data-window-drag", "true");
  header.innerHTML = `
    <div data-conversation-header-leading=""></div>
    <div class="kP3xQ1_titleRow">
      <div class="kP3xQ1_titleCluster">
        <nav aria-label="会话层级" class="kP3xQ1_crumbs"></nav>
        <div class="kP3xQ1_headerActions"></div>
      </div>
      <div class="kP3xQ1_headerUtilities"></div>
      <div class="kP3xQ1_headerCorner" data-conversation-header-corner=""></div>
    </div>
  `;
  const nav = header.querySelector("nav");
  if (nav === null) throw new Error("the test header has no breadcrumb row");
  nav.innerHTML = options.withAncestor === true
    ? `<span class="kP3xQ1_crumbSeg"><button type="button" class="kP3xQ1_crumb">父会话</button></span>
       <span class="kP3xQ1_crumbSeg"><span class="kP3xQ1_crumbSep">/</span><span class="kP3xQ1_crumb kP3xQ1_crumbCurrent">子会话</span></span>`
    : `<span class="kP3xQ1_crumbSeg"><span class="kP3xQ1_crumb kP3xQ1_crumbCurrent">会话标题</span></span>`;
  document.body.append(header);
  const crumb = nav.querySelector('[class*="crumbCurrent"]');
  if (!(crumb instanceof HTMLElement)) throw new Error("the test header has no current crumb");
  const ancestor = nav.querySelector("button");
  return { nav, crumb, ...(ancestor === null ? {} : { ancestor }) };
}

/** The deps a test drives, with the rename call recorded. */
function fakeDeps(overrides: Partial<SessionRepoTitleDeps> = {}): {
  deps: SessionRepoTitleDeps;
  rename: ReturnType<typeof vi.fn>;
  notify: () => void;
} {
  const rename = vi.fn(async () => true);
  const listeners = new Set<() => void>();
  const deps: SessionRepoTitleDeps = {
    sessionId: () => "s1",
    repoOf: () => "dsh-plugins",
    titleOf: () => "会话标题",
    requestRename: rename,
    observe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    ...overrides,
  };
  return { deps, rename, notify: () => { for (const listener of listeners) listener(); } };
}

/** Let the mutation observer deliver, then let the scheduled pass run. */
async function settle(): Promise<void> {
  await Promise.resolve();
  await new Promise<void>((resolve) => { setTimeout(resolve, 48); });
}

/**
 * Install a watcher that the suite tears down even when a case fails midway.
 * @param deps - the facts and actions under test.
 * @returns the teardown, for cases that need it early.
 */
function install(deps: SessionRepoTitleDeps): () => void {
  const dispose = installSessionRepoTitles(document, deps);
  disposers.push(dispose);
  return dispose;
}

/** The label currently printed on the breadcrumb row, if any. */
function label(): string | null {
  return document.querySelector("nav")?.getAttribute(REPO_LABEL_ATTRIBUTE) ?? null;
}

/** The element currently marked as the rename target. */
function marked(): Element | null {
  return document.querySelector(`[${RENAME_TARGET_ATTRIBUTE}]`);
}

/** Fire a primary click on one element. */
function click(target: Element, init: MouseEventInit = {}): MouseEvent {
  const event = new MouseEvent("click", { bubbles: true, cancelable: true, button: 0, ...init });
  target.dispatchEvent(event);
  return event;
}

afterEach(() => {
  for (const dispose of disposers.splice(0)) dispose();
  document.body.innerHTML = "";
  document.head.querySelectorAll(`#${SESSION_REPO_STYLE_ID}`).forEach(element => { element.remove() });
});

describe("installSessionRepotitles", () => {
  it("prints the repository in front of the shell's title", () => {
    const { nav } = renderHeader();
    install(fakeDeps().deps);
    expect(nav.getAttribute(REPO_LABEL_ATTRIBUTE)).toBe("dsh-plugins");
  });

  it("marks only the current crumb as the rename target", () => {
    const { crumb, ancestor } = renderHeader({ withAncestor: true });
    install(fakeDeps().deps);
    expect(marked()).toBe(crumb);
    expect(ancestor?.hasAttribute(RENAME_TARGET_ATTRIBUTE)).toBe(false);
  });

  it("says nothing when no label is known", () => {
    const { nav } = renderHeader();
    install(fakeDeps({ repoOf: () => undefined }).deps);
    expect(nav.hasAttribute(REPO_LABEL_ATTRIBUTE)).toBe(false);
    expect(marked()).toBeNull();
  });

  it("says nothing when no conversation is open", () => {
    const { nav } = renderHeader();
    install(fakeDeps({ sessionId: () => undefined }).deps);
    expect(nav.hasAttribute(REPO_LABEL_ATTRIBUTE)).toBe(false);
  });

  it("labels a header that mounts after the plugin did", async () => {
    const { deps } = fakeDeps();
    install(deps);
    expect(label()).toBeNull();
    const { nav } = renderHeader();
    await settle();
    expect(nav.getAttribute(REPO_LABEL_ATTRIBUTE)).toBe("dsh-plugins");
  });

  it("keeps the label when the shell rewrites the crumb's text", async () => {
    // The point of drawing the label with CSS: React replaces the crumb's text
    // child wholesale on every title change, and an inserted node would be gone.
    const { nav, crumb } = renderHeader();
    install(fakeDeps().deps);
    crumb.textContent = "改过的标题";
    await settle();
    expect(crumb.textContent).toBe("改过的标题");
    expect(nav.getAttribute(REPO_LABEL_ATTRIBUTE)).toBe("dsh-plugins");
    expect(marked()).toBe(crumb);
  });

  it("follows a session switch into another repository", async () => {
    const { nav } = renderHeader();
    let sessionId = "s1";
    const { deps } = fakeDeps({
      sessionId: () => sessionId,
      repoOf: (id) => (id === "s1" ? "dsh-plugins" : "other-repo"),
    });
    install(deps);
    expect(nav.getAttribute(REPO_LABEL_ATTRIBUTE)).toBe("dsh-plugins");
    sessionId = "s2";
    // The shell rebuilds the crumb in place when the session changes.
    const rebuilt = document.createElement("span");
    rebuilt.className = "kP3xQ1_crumb kP3xQ1_crumbCurrent";
    rebuilt.textContent = "另一个会话";
    nav.querySelector('[class*="crumbSeg"]')?.replaceChildren(rebuilt);
    await settle();
    expect(nav.getAttribute(REPO_LABEL_ATTRIBUTE)).toBe("other-repo");
    expect(marked()).toBe(rebuilt);
  });

  it("re-reads on the store channel the host does not repaint for", async () => {
    const { nav } = renderHeader();
    const { deps, notify } = fakeDeps({ repoOf: () => "before-rewrite" });
    install(deps);
    expect(nav.getAttribute(REPO_LABEL_ATTRIBUTE)).toBe("before-rewrite");
    const renamed = fakeDeps({ repoOf: () => "after-workspace-rename" });
    Object.assign(deps, renamed.deps);
    notify();
    await settle();
    expect(nav.getAttribute(REPO_LABEL_ATTRIBUTE)).toBe("after-workspace-rename");
  });
});

describe("the title's click", () => {
  it("asks for the rename dialog with the session's own title", () => {
    const { crumb } = renderHeader();
    const { deps, rename } = fakeDeps();
    install(deps);
    const event = click(crumb);
    expect(rename).toHaveBeenCalledWith("s1", "会话标题");
    expect(event.defaultPrevented).toBe(true);
  });

  it("leaves an ancestor crumb to navigate", () => {
    const { ancestor } = renderHeader({ withAncestor: true });
    const { deps, rename } = fakeDeps();
    install(deps);
    if (ancestor === undefined) throw new Error("the test header has no ancestor crumb");
    const event = click(ancestor);
    expect(rename).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
  });

  it("leaves a modified click alone", () => {
    const { crumb } = renderHeader();
    const { deps, rename } = fakeDeps();
    install(deps);
    for (const init of [{ metaKey: true }, { ctrlKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }]) {
      expect(click(crumb, init).defaultPrevented).toBe(false);
    }
    expect(rename).not.toHaveBeenCalled();
  });

  it("ignores a click on the repository word itself", () => {
    // The word is the row's own pseudo-element, so its click lands on the row.
    const { nav } = renderHeader();
    const { deps, rename } = fakeDeps();
    install(deps);
    const event = click(nav);
    expect(rename).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
  });

  it("ignores a click when no conversation is open", () => {
    const { crumb } = renderHeader();
    const { deps, rename } = fakeDeps({ sessionId: () => undefined });
    install(deps);
    click(crumb);
    expect(rename).not.toHaveBeenCalled();
  });

  it("survives a rename that rejects", () => {
    const { crumb } = renderHeader();
    const rename = vi.fn(async () => { throw new Error("host refused") });
    install(fakeDeps({ requestRename: rename }).deps);
    expect(() => { click(crumb) }).not.toThrow();
  });
});

describe("a document without an observer", () => {
  it("still applies once and still answers clicks", () => {
    // The plugin applies this installer from its own `apply`, so a throw here
    // would take every other surface in the package down with it.
    const { crumb } = renderHeader();
    const { deps, rename } = fakeDeps();
    const globals = globalThis as { MutationObserver?: unknown };
    const saved = globals.MutationObserver;
    globals.MutationObserver = undefined;
    try {
      const dispose = install(deps);
      expect(label()).toBe("dsh-plugins");
      click(crumb);
      expect(rename).toHaveBeenCalledWith("s1", "会话标题");
      expect(() => { dispose() }).not.toThrow();
    } finally {
      globals.MutationObserver = saved;
    }
  });
});

describe("teardown", () => {
  it("takes the marks and the sheet back off", () => {
    const { nav, crumb } = renderHeader();
    const dispose = install(fakeDeps().deps);
    expect(document.getElementById(SESSION_REPO_STYLE_ID)).not.toBeNull();
    dispose();
    expect(nav.hasAttribute(REPO_LABEL_ATTRIBUTE)).toBe(false);
    expect(crumb.hasAttribute(RENAME_TARGET_ATTRIBUTE)).toBe(false);
    expect(document.getElementById(SESSION_REPO_STYLE_ID)).toBeNull();
  });

  it("stops answering clicks", () => {
    const { crumb } = renderHeader();
    const { deps, rename } = fakeDeps();
    const dispose = install(deps);
    dispose();
    click(crumb);
    expect(rename).not.toHaveBeenCalled();
  });
});

describe("the stylesheet", () => {
  it("draws the label from the attribute and the shell's own tokens", () => {
    expect(SESSION_REPO_SHEET).toContain(`attr(${REPO_LABEL_ATTRIBUTE})`);
    expect(SESSION_REPO_SHEET).toContain(`[${RENAME_TARGET_ATTRIBUTE}]`);
    expect(SESSION_REPO_SHEET).toContain("-webkit-app-region: no-drag");
    expect(SESSION_REPO_SHEET).toContain("--dsw-alias-label-tertiary");
  });

  it("gives the label no box floor", () => {
    // A minimum width is a minimum *box*. With one, the one-character label (`~`)
    // printed its word and then left the rest of the box as a phantom gap before
    // the title — 21px of nothing in the real header, and invisible on every
    // longer repository name, which is why it took a look at home to find.
    expect(SESSION_REPO_SHEET).not.toMatch(/min-width/u);
    expect(SESSION_REPO_SHEET).toContain("flex: 0 0 auto");
  });

  it("is inserted once per document", () => {
    const first = installSessionRepoStyles(document);
    const second = installSessionRepoStyles(document);
    expect(document.querySelectorAll(`#${SESSION_REPO_STYLE_ID}`).length).toBe(1);
    second();
    expect(document.getElementById(SESSION_REPO_STYLE_ID)).not.toBeNull();
    first();
    expect(document.getElementById(SESSION_REPO_STYLE_ID)).toBeNull();
  });
});
