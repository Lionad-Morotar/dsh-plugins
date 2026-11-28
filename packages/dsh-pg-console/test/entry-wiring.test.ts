/**
 * The client half's wiring contract: one conversation view tab at order 150,
 * registered under the locale namespace, surviving the desktop's double apply.
 *
 * The fake context is not a convenience stub; it restates the host's two refusal
 * rules so a regression fails here instead of in the app — a second registration
 * for the same namespace and locale throws, and a disposer only removes what it
 * was handed. Those rules are why `apply` drops its own previous registration
 * before taking a new one.
 */
import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { EN, ZH, bindCopy } from "../src/client/copy.ts";
import clientPlugin, { apply, inject } from "../src/client/entry.ts";
import { HEALTH_PATH, LOCALE_NAMESPACE, PACKAGE_NAME, ROUTE_PREFIX, VIEW_ID, VIEW_ORDER, VIEW_SLOT } from "../src/shared.ts";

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

describe("console contract", () => {
  it("pins the literals the host, the build and the tests all key on", () => {
    expect(PACKAGE_NAME).toBe("dsh-pg-console");
    expect(VIEW_SLOT).toBe("conversation.view");
    expect(VIEW_ID).toBe("pg-console");
    expect(VIEW_ORDER).toBe(150);
    expect(LOCALE_NAMESPACE).toBe("pg-console");
    expect(ROUTE_PREFIX).toBe("/pg-console/api");
    expect(HEALTH_PATH).toBe("/pg-console/api/health");
  });

  it("names the tab in both locales", () => {
    expect(ZH["pg-console.tabTitle"]).toBe("PG 控制台");
    expect(EN["pg-console.tabTitle"]).toBe("PG Console");
    // A key present in one dictionary and missing from the other renders as a
    // blank label on the other language, which no type check catches.
    expect(Object.keys(ZH).sort()).toEqual(Object.keys(EN).sort());
  });

  it("interpolates copy without re-expanding a value that looks like a placeholder", () => {
    expect(bindCopy("zh")("pg-console.unavailableBody", { endpoint: "/pg-console/api/health" })).toContain(
      "/pg-console/api/health",
    );
    expect(bindCopy("en")("pg-console.unavailableHttp", { status: "404" })).toContain("404");
    expect(bindCopy("zh")("pg-console.unavailableHttp", { status: "{other}" })).toContain("{other}");
  });
});

describe("console client entry", () => {
  it("declares the same Cordis injection in source and the manifest", () => {
    expect(clientPlugin.name).toBe("dsh-pg-console");
    expect(clientPlugin.inject).toEqual(["slots", "locale"]);
    expect(clientPlugin.inject).toBe(inject);
    const manifest = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
      readonly dsh?: { readonly client?: { readonly inject?: unknown } };
    };
    expect(manifest.dsh?.client?.inject).toEqual(["dsh-workbench-core"]);
  });

  it("registers the conversation view tab at the end of the workbench order budget", () => {
    const { ctx, slots, dictionaries } = createContext();
    apply(ctx);

    expect(slots).toHaveLength(1);
    const options = slots[0]?.options;
    expect(options?.name).toBe("conversation.view");
    expect(options?.id).toBe("pg-console");
    expect(options?.order).toBe(150);
    expect(options?.locale).toBe("pg-console");
    expect(typeof slots[0]?.component).toBe("function");
    expect([...(dictionaries.get("pg-console")?.keys() ?? [])].sort()).toEqual(["en", "zh"]);
  });

  it("resolves the tab label per active locale at call time", () => {
    const zh = createContext({ active: "zh" });
    apply(zh.ctx);
    const zhLabel = zh.slots[0]?.options.label as () => string;
    expect(zhLabel()).toBe("PG 控制台");

    const en = createContext({ active: "en" });
    apply(en.ctx);
    const enLabel = en.slots[0]?.options.label as () => string;
    expect(enLabel()).toBe("PG Console");
  });

  it("survives the desktop double apply by replacing its own registration", () => {
    const { ctx, slots, dictionaries } = createContext();

    expect(() => apply(ctx)).not.toThrow();
    expect(() => apply(ctx)).not.toThrow();

    const live = slots.filter(registration => !registration.disposed);
    expect(live).toHaveLength(1);
    expect(live[0]).toBe(slots[1]);
    expect(dictionaries.get("pg-console")?.size).toBe(2);
  });

  it("drops both the dictionary and the tab on dispose", () => {
    const { ctx, slots, dictionaries } = createContext();
    const dispose = apply(ctx);

    dispose();

    expect(slots[0]?.disposed).toBe(true);
    expect(dictionaries.get("pg-console")?.size ?? 0).toBe(0);
  });

  it("leaves the replacement alone when the superseded disposer runs", () => {
    const { ctx, slots, dictionaries } = createContext();

    const disposeFirst = apply(ctx);
    const disposeSecond = apply(ctx);

    disposeFirst();

    expect(slots[0]?.disposed).toBe(true);
    expect(slots[1]?.disposed).toBe(false);
    expect(dictionaries.get("pg-console")?.size).toBe(2);

    disposeSecond();

    expect(slots[1]?.disposed).toBe(true);
    expect(dictionaries.get("pg-console")?.size ?? 0).toBe(0);
  });
});
