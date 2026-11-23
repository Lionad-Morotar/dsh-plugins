/**
 * The reload command's contract with the host.
 *
 * These cases pin the four things that can fail without a trace: an id the
 * host rejects (the registration is thrown away), a shipped default that
 * collides with a chord the reader already uses (same outcome), a resolver
 * that answers `handled` without actually reloading (a chord that does
 * nothing), and a label the settings dialog prints in the wrong language.
 */
import { describe, expect, it, vi } from "vitest";

import { DICTIONARIES } from "../src/client/dictionaries.ts";
import {
  RELOAD_ALIASES,
  RELOAD_COMMAND_ID,
  RELOAD_DEFAULTS,
  RELOAD_LABEL_KEY,
  registerReloadCommand,
  reloadCommandSpec,
  reloadLabel,
} from "../src/client/reload.ts";
import type { FocusCommandRegistration, ShortcutRegistryLike } from "../src/client/focus.ts";

/** The host's `commandPattern`, copied from the shortcut service's config. */
const HOST_COMMAND_PATTERN = /^[a-z][a-zA-Z0-9-]*(?:\.[a-zA-Z][a-zA-Z0-9-]*)+$/u;

/** The Chinese dictionary entry, used where the label itself is not under test. */
const ZH_LABEL = "重载页面";

/** A translator over one locale's dictionary, shaped like the host's `bind`. */
function translatorFor(locale: string): (key: string) => string | undefined {
  return key => DICTIONARIES[locale]?.[key];
}

describe("reload command identity", () => {
  it("declares an id the host accepts and the panel row can point at", () => {
    expect(HOST_COMMAND_PATTERN.test(RELOAD_COMMAND_ID)).toBe(true);
    expect(RELOAD_COMMAND_ID).toBe("better.reloadPage");
  });

  it("ships no default binding, so no profile loses a chord the reader already owns", () => {
    expect(RELOAD_DEFAULTS).toEqual({});
    expect(Object.keys(RELOAD_DEFAULTS)).toEqual([]);

    const spec = reloadCommandSpec(() => undefined, () => ZH_LABEL);
    expect(spec.id).toBe(RELOAD_COMMAND_ID);
    expect(spec.label()).toBe(ZH_LABEL);
    expect(spec.aliases).toEqual(RELOAD_ALIASES);
    expect(spec.defaults).toEqual({});
    expect(spec.modals).toEqual([]);
  });

  it("carries the words a reader types into 设置 → 快捷键", () => {
    expect(RELOAD_ALIASES).toEqual(expect.arrayContaining(["reload", "重载", "刷新"]));
  });
});

describe("reload command label", () => {
  it("exists in every dictionary, and the English one is not Chinese", () => {
    for (const [locale, dictionary] of Object.entries(DICTIONARIES)) {
      const text = dictionary[RELOAD_LABEL_KEY];
      expect(text, `${locale} is missing ${RELOAD_LABEL_KEY}`).toBeTypeOf("string");
      expect(text?.trim(), locale).not.toBe("");
    }
    expect(DICTIONARIES.zh?.[RELOAD_LABEL_KEY]).toBe(ZH_LABEL);
    expect(DICTIONARIES.en?.[RELOAD_LABEL_KEY]).not.toMatch(/[\u4e00-\u9fff]/u);
  });

  it("resolves through the dictionary in the active locale", () => {
    expect(reloadLabel(translatorFor("zh"))).toBe(ZH_LABEL);
    expect(reloadLabel(translatorFor("en"))).toBe("Reload page");
    expect(reloadLabel(translatorFor("en"))).not.toMatch(/[\u4e00-\u9fff]/u);
  });

  it("falls back to English rather than a raw key when the host has no locale service", () => {
    expect(reloadLabel(undefined)).toBe("Reload page");
    expect(reloadLabel(() => "")).toBe("Reload page");
  });

  it("puts the dictionary text on the spec the host registers", () => {
    const english = reloadCommandSpec(() => undefined, () => reloadLabel(translatorFor("en")));
    expect(english.label()).toBe("Reload page");
    expect(english.label()).not.toMatch(/[\u4e00-\u9fff]/u);
  });
});

describe("reload execution", () => {
  it("runs the injected reload exactly once through the host resolver", () => {
    const reload = vi.fn();
    const spec: FocusCommandRegistration = reloadCommandSpec(reload, () => ZH_LABEL);
    const resolution = spec.resolve({ modal: null });
    expect(resolution.status).toBe("handled");
    if (resolution.status === "handled") resolution.run();
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("registers through the host service and tolerates a host without one", () => {
    const registered: FocusCommandRegistration[] = [];
    const shortcuts: ShortcutRegistryLike = {
      register: command => {
        registered.push(command);
        return () => undefined;
      },
    };
    expect(() => registerReloadCommand(undefined, () => undefined, () => ZH_LABEL)()).not.toThrow();

    const dispose = registerReloadCommand(shortcuts, () => undefined, () => ZH_LABEL);
    expect(registered.map(command => command.id)).toEqual([RELOAD_COMMAND_ID]);
    dispose();
  });
});
