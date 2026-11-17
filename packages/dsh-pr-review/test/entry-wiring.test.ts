/**
 * The client half's wiring contract: one conversation view tab, registered
 * under the locale namespace, surviving the desktop's double apply.
 *
 * The fake context restates the host's two refusal rules so a regression fails
 * here instead of in the app: a second registration for the same namespace and
 * locale throws, and a disposer only removes the dictionary it was handed.
 * Those two rules are why `apply` drops its own previous registration before
 * taking a new one.
 *
 * The constants are asserted here as well as in `src/shared.ts`, because the
 * build script, the tests and the host all key on the same literals and a
 * second spelling of any of them is a tab that silently never appears.
 */
import { describe, expect, it } from "vitest";

import { EN, ZH } from "../src/client/copy.ts";
import clientPlugin, { apply, boot, inject } from "../src/client/entry.ts";
import { LOCALE_NAMESPACE, PACKAGE_NAME, ROUTE_PREFIX, VIEW_ID, VIEW_ORDER, VIEW_SLOT } from "../src/shared.ts";
import enMeta from "../locale/en.json" with { type: "json" };
import zhMeta from "../locale/zh.json" with { type: "json" };

interface SlotRegistration {
  readonly options: Record<string, unknown>;
  readonly component: unknown;
  disposed: boolean;
}

function createContext(options: { readonly active?: "zh" | "en" } = {}) {
  const slots: SlotRegistration[] = [];
  const dictionaries = new Map<string, Map<string, Record<string, string>>>();

  const ctx = {
    slots: {
      inject(_slot: string, factory: () => () => void): () => void {
        return factory();
      },
      register(slotOptions: Record<string, unknown>, component: unknown): () => void {
        const registration: SlotRegistration = { options: slotOptions, component, disposed: false };
        slots.push(registration);
        return () => {
          registration.disposed = true;
        };
      },
    },
    locale: {
      register(namespace: string, entries: Record<string, Record<string, string>>): () => void {
        const table = dictionaries.get(namespace) ?? new Map<string, Record<string, string>>();
        for (const locale of Object.keys(entries)) {
          if (table.has(locale)) throw new Error(`locale ${namespace}/${locale} is already registered`);
        }
        for (const [locale, dictionary] of Object.entries(entries)) table.set(locale, dictionary);
        dictionaries.set(namespace, table);
        return () => {
          for (const [locale, dictionary] of Object.entries(entries)) {
            if (table.get(locale) === dictionary) table.delete(locale);
          }
        };
      },
      bind: (namespace: string) => (key: string) => `${namespace}:${key}`,
      getSnapshot: () => ({ active: options.active ?? "zh" }),
    },
  };

  return { ctx, slots, dictionaries };
}

describe("pr review contract", () => {
  it("pins the literals the host, the build and the tests all key on", () => {
    expect(PACKAGE_NAME).toBe("dsh-pr-review");
    expect(VIEW_SLOT).toBe("conversation.view");
    expect(VIEW_ID).toBe("pr-review");
    // Files 100, Git 110, Branch Compare 115, Gitee PR 116: the remote review
    // tab sits immediately after the local range comparison.
    expect(VIEW_ORDER).toBe(116);
    expect(LOCALE_NAMESPACE).toBe("pr-review");
    expect(ROUTE_PREFIX).toBe("/pr-review/api");
  });

  it("names the tab after its data source in both locales", () => {
    // Gitee PR, not "PR Review": the strip also carries the local review and
    // the branch comparison, so the name says where the pulls come from.
    expect(ZH["pr-review.tabTitle"]).toBe("Gitee PR");
    expect(EN["pr-review.tabTitle"]).toBe("Gitee PR");
  });

  it("keeps the badge labels and the rendered tab label the same string", () => {
    // The unread badge addresses the tab by label text (entry builds its
    // labels from the two dictionaries' tabTitle). The tab renders one of
    // those same values per locale; a drift between the two keys would leave
    // the count silent on a strip that shows the tab.
    const labels = [ZH["pr-review.tabTitle"], EN["pr-review.tabTitle"]].filter(
      (label): label is string => typeof label === "string" && label !== "",
    );
    for (const active of ["zh", "en"] as const) {
      const { ctx, slots } = createContext({ active });
      const dispose = apply(ctx);
      const label = (slots[0]?.options.label as () => string)();
      expect(labels).toContain(label);
      dispose();
    }
  });

  it("keeps the two runtime dictionaries on the same key set", () => {
    // A key present in one locale and missing from the other renders as a
    // blank label, which no type check catches.
    expect(Object.keys(ZH).sort()).toEqual(Object.keys(EN).sort());
  });

  it("keeps the two market meta dictionaries on the same key set", () => {
    expect(Object.keys(zhMeta).sort()).toEqual(Object.keys(enMeta).sort());
    expect(zhMeta["meta.title"]).toBeTruthy();
    expect(enMeta["meta.title"]).toBeTruthy();
  });

  it("waits for the services it reads, including the workbench the jumps will use", () => {
    expect(inject).toEqual(["slots", "locale", "workbench"]);
    expect(clientPlugin.name).toBe(PACKAGE_NAME);
    expect(clientPlugin.inject).toBe(inject);
    expect(clientPlugin.apply).toBe(apply);
  });

  it("exports the boot hand-over the build wrapper calls", () => {
    // The wrapper reaches `module.exports.boot` right after the module body;
    // without it the highlight loader never receives the loader require.
    expect(typeof boot).toBe("function");
    const fakeRequire = Object.assign(() => undefined, { async: async () => undefined });
    expect(() => boot(fakeRequire)).not.toThrow();
  });
});

describe("apply", () => {
  it("registers one conversation view with the id and order the shell keys on", () => {
    const { ctx, slots, dictionaries } = createContext();

    const dispose = apply(ctx);

    expect(slots).toHaveLength(1);
    expect(slots[0]?.options).toMatchObject({
      id: "pr-review",
      name: "conversation.view",
      order: 116,
      locale: "pr-review",
    });
    expect(typeof slots[0]?.component).toBe("function");
    expect(dictionaries.get("pr-review")?.has("zh")).toBe(true);
    expect(dictionaries.get("pr-review")?.has("en")).toBe(true);

    dispose();
    expect(slots[0]?.disposed).toBe(true);
    expect(dictionaries.get("pr-review")?.size ?? 0).toBe(0);
  });

  it("resolves the tab label through the active locale at call time", () => {
    const { ctx, slots } = createContext({ active: "en" });
    const dispose = apply(ctx);
    // The shell re-resolves labels on every locale revision; a frozen boot
    // string would keep the first language forever.
    const label = slots[0]?.options.label as () => string;
    expect(label()).toBe("Gitee PR");
    dispose();
  });

  it("keeps a single registration when the desktop applies it twice", () => {
    const { ctx, slots, dictionaries } = createContext();

    const disposeFirst = apply(ctx);
    const disposeSecond = apply(ctx);

    expect(slots).toHaveLength(2);
    expect(slots[0]?.disposed).toBe(true);
    expect(slots[1]?.disposed).toBe(false);
    expect(dictionaries.get("pr-review")?.size).toBe(2);

    disposeSecond();
    expect(slots[1]?.disposed).toBe(true);
    expect(dictionaries.get("pr-review")?.size ?? 0).toBe(0);
    disposeFirst();
  });

  it("leaves the replacement alone when the superseded disposer runs", () => {
    const { ctx, slots, dictionaries } = createContext();

    const disposeFirst = apply(ctx);
    const disposeSecond = apply(ctx);

    disposeFirst();

    expect(slots[0]?.disposed).toBe(true);
    expect(slots[1]?.disposed).toBe(false);
    expect(dictionaries.get("pr-review")?.size).toBe(2);

    disposeSecond();
    expect(slots[1]?.disposed).toBe(true);
    expect(dictionaries.get("pr-review")?.size ?? 0).toBe(0);
  });
});