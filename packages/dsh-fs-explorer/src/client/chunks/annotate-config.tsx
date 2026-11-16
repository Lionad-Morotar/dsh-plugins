/**
 * The annotation tool's secondary configuration popover.
 *
 * Split out of the surface so the tool face stays under the file-size budget;
 * the contract between the two is one patch callback. Each tool sees only the
 * fields it reads — the same subsets `normalizeStyle` keeps — so a preference
 * can never be edited for a geometry that cannot show it. Every change is
 * handed up immediately; the surface owns the memory write.
 */
import type { ReactElement } from "react";

import { DEFAULT_STYLE, type AnnotateTool, type DashKind, type ShapeKind, type ToolStyle } from "../annotate-model.ts";
import type { Translate } from "../copy.ts";

/** What the popover needs: the active tool, its style, and where changes go. */
export interface AnnotateConfigProps {
  readonly tool: AnnotateTool;
  readonly style: ToolStyle;
  readonly onChange: (patch: ToolStyle) => void;
  readonly t: Translate;
}

/** One labelled numeric field; invalid input keeps the last valid value. */
function NumberField({
  testId,
  label,
  value,
  min,
  onValue,
}: {
  readonly testId: string;
  readonly label: string;
  readonly value: number;
  readonly min: number;
  readonly onValue: (value: number) => void;
}): ReactElement {
  return (
    <label className="fx-annotate-field">
      <span>{label}</span>
      <input
        type="number"
        data-testid={testId}
        min={min}
        step={1}
        value={value}
        onChange={event => {
          const next = Number(event.target.value);
          if (Number.isFinite(next) && next >= min) onValue(next);
        }}
      />
    </label>
  );
}

/** The popover: the active tool's relevant subset of the style vocabulary. */
export function AnnotateConfig({ tool, style, onChange, t }: AnnotateConfigProps): ReactElement {
  const shapeKind: ShapeKind = style.shape ?? DEFAULT_STYLE.shape;
  const dash: DashKind = style.dash ?? DEFAULT_STYLE.dash;
  const geometric = tool === "shape" || tool === "pencil" || tool === "arrow";
  return (
    <div className="fx-annotate-config" data-testid="fs-annotate-config-popover" role="dialog" aria-label={t("annotate.config")}>
      {tool === "shape" ? (
        <label className="fx-annotate-field">
          <span>{t("annotate.shape")}</span>
          <select
            data-testid="fs-annotate-config-shape"
            value={shapeKind}
            onChange={event => onChange({ shape: event.target.value as ShapeKind })}
          >
            <option value="rect">{t("annotate.shape.rect")}</option>
            <option value="ellipse">{t("annotate.shape.ellipse")}</option>
            <option value="line">{t("annotate.shape.line")}</option>
          </select>
        </label>
      ) : null}
      {tool === "shape" && shapeKind !== "line" ? (
        <label className="fx-annotate-field fx-annotate-check">
          <input
            type="checkbox"
            data-testid="fs-annotate-config-fill"
            checked={style.fill === true}
            onChange={event => onChange({ fill: event.target.checked })}
          />
          <span>{t("annotate.fill")}</span>
        </label>
      ) : null}
      {geometric ? (
        <label className="fx-annotate-field">
          <span>{t("annotate.dash")}</span>
          <select
            data-testid="fs-annotate-config-dash"
            value={dash}
            onChange={event => onChange({ dash: event.target.value as DashKind })}
          >
            <option value="solid">{t("annotate.dash.solid")}</option>
            <option value="dashed">{t("annotate.dash.dashed")}</option>
            <option value="dotted">{t("annotate.dash.dotted")}</option>
          </select>
        </label>
      ) : null}
      {geometric ? (
        <NumberField
          testId="fs-annotate-config-width"
          label={t("annotate.width")}
          value={style.width ?? DEFAULT_STYLE.width}
          min={1}
          onValue={width => onChange({ width })}
        />
      ) : null}
      {tool === "shape" && shapeKind === "rect" ? (
        <NumberField
          testId="fs-annotate-config-radius"
          label={t("annotate.radius")}
          value={style.radius ?? DEFAULT_STYLE.radius}
          min={0}
          onValue={radius => onChange({ radius })}
        />
      ) : null}
      <label className="fx-annotate-field">
        <span>{t("annotate.color")}</span>
        <input
          type="color"
          data-testid="fs-annotate-config-color"
          value={style.color ?? DEFAULT_STYLE.color}
          onChange={event => onChange({ color: event.target.value })}
        />
      </label>
      {tool === "text" || tool === "serial" ? (
        <NumberField
          testId="fs-annotate-config-size"
          label={t("annotate.size")}
          value={style.size ?? DEFAULT_STYLE.size}
          min={1}
          onValue={size => onChange({ size })}
        />
      ) : null}
    </div>
  );
}
