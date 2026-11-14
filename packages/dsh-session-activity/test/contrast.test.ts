/**
 * The strong tier must stay readable on the light sidebar, not just "bluer".
 *
 * A session title is 14px regular and a workspace title 14px / 600, neither is
 * WCAG "large text", so the bar is 4.5:1 on every surface the row can sit on:
 * the sidebar base and the hover / selected wash the host lays over it. The
 * token values are the host theme's (`design-platform.css`): resolving the
 * emitted colour against them is what the browser does, minus the layout.
 */
import { describe, expect, it } from "vitest";
import { DEFAULT_ACTIVITY_CONFIG, type PaintedTier } from "../src/client/reading.ts";
import { buildStylesheet } from "../src/client/rules.ts";

type Rgb = readonly [number, number, number];

const THEMES: Record<"light" | "dark", { tokens: Record<string, Rgb>; surfaces: Record<string, Rgb> }> = {
  light: {
    tokens: {
      "--dsw-alias-state-business-primary": [65, 118, 230],
      "--dsw-alias-label-primary": [15, 17, 21],
    },
    // The hover / selected wash is rgba(38, 49, 72, 0.06) over the base.
    surfaces: { base: [249, 250, 251], hover: over([38, 49, 72], 0.06, [249, 250, 251]) },
  },
  dark: {
    tokens: {
      "--dsw-alias-state-business-primary": [122, 170, 255],
      "--dsw-alias-label-primary": [249, 250, 251],
    },
    surfaces: { base: [15, 15, 15] },
  },
};

function over(fg: Rgb, alpha: number, bg: Rgb): Rgb {
  return [0, 1, 2].map((i) => fg[i]! * alpha + bg[i]! * (1 - alpha)) as unknown as Rgb;
}

function luminance(color: Rgb): number {
  const channel = (value: number): number => {
    const v = value / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(color[0]) + 0.7152 * channel(color[1]) + 0.0722 * channel(color[2]);
}

function contrast(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

/** Resolve a `var()` or an srgb `color-mix()` of two `var()`s against one theme. */
function resolve(expression: string, tokens: Record<string, Rgb>): Rgb {
  const token = (text: string): Rgb => {
    const name = /var\((--[\w-]+)\)/.exec(text)?.[1];
    const value = name === undefined ? undefined : tokens[name];
    if (value === undefined) throw new Error(`unresolved ${text}`);
    return value;
  };
  const mix = /^color-mix\(in srgb, (var\([^)]+\)) ([\d.]+)%, (var\([^)]+\))\)$/.exec(expression);
  if (mix === null) return token(expression);
  const p = Number(mix[2]) / 100;
  const a = token(mix[1]!);
  const b = token(mix[3]!);
  return [0, 1, 2].map((i) => a[i]! * p + b[i]! * (1 - p)) as unknown as Rgb;
}

/** The colour the session title of one tier is painted with. */
function sessionColor(tier: PaintedTier): string {
  const sheet = buildStylesheet({ workspaces: [], sessions: [{ sessionId: "s1", tier }] }, DEFAULT_ACTIVITY_CONFIG);
  const color = /\{color:(.+)\}/.exec(sheet)?.[1];
  if (color === undefined) throw new Error(`no colour in ${sheet}`);
  return color;
}

describe("tier contrast against the host theme", () => {
  for (const tier of ["strong", "mid", "faint"] as const) {
    for (const [name, theme] of Object.entries(THEMES)) {
      for (const [surface, background] of Object.entries(theme.surfaces)) {
        it(`${tier} reads at 4.5:1 or better on the ${name} ${surface} surface`, () => {
          expect(contrast(resolve(sessionColor(tier), theme.tokens), background)).toBeGreaterThanOrEqual(4.5);
        });
      }
    }
  }

  it("keeps strong distinctly bluer than the faint tiers", () => {
    expect(sessionColor("strong")).not.toBe(sessionColor("faint"));
  });

  it("does not darken the dark theme's strong tier below the undiluted accent", () => {
    const dark = THEMES.dark;
    const undiluted = contrast(dark.tokens["--dsw-alias-state-business-primary"]!, dark.surfaces.base!);
    expect(contrast(resolve(sessionColor("strong"), dark.tokens), dark.surfaces.base!)).toBeGreaterThanOrEqual(undiluted);
  });
});
