"use client";

import type { EditorField } from "@/types/component";
import { ColorPicker } from "./ColorPicker";
import { SliderControl } from "./SliderControl";
import { ToggleControl } from "./ToggleControl";
import { TextControl } from "./TextControl";
import { SelectControl } from "./SelectControl";
import { FontControl, FONT_NAMES } from "./FontControl";
import { ShadowControl } from "./ShadowControl";
import { IconControl } from "./IconControl";
import { AlignControl, WeightControl } from "./AlignControl";

export function FieldRenderer({
  field,
  value,
  onChange,
}: {
  field: EditorField;
  value: unknown;
  onChange: (v: unknown) => void;
}) {
  switch (field.type) {
    case "text":
      return (
        <TextControl
          label={field.label}
          value={(value as string) ?? ""}
          onChange={(v) => onChange(v)}
          maxLength={field.max}
        />
      );
    case "textarea":
      return (
        <TextControl
          label={field.label}
          value={(value as string) ?? ""}
          onChange={(v) => onChange(v)}
          multiline
          maxLength={field.max}
        />
      );
    case "color":
      return (
        <ColorPicker
          label={field.label}
          value={(value as string) ?? "#000000"}
          onChange={(v) => onChange(v)}
        />
      );
    case "slider":
      return (
        <SliderControl
          label={field.label}
          value={Number(value ?? 0)}
          onChange={(v) => onChange(v)}
          min={field.min}
          max={field.max}
          step={field.step}
          unit={field.unit}
        />
      );
    case "number":
      return (
        <SliderControl
          label={field.label}
          value={Number(value ?? 0)}
          onChange={(v) => onChange(v)}
          min={field.min}
          max={field.max}
          step={field.step ?? 1}
          unit={field.unit}
        />
      );
    case "toggle":
      return (
        <ToggleControl
          label={field.label}
          value={Boolean(value)}
          onChange={(v) => onChange(v)}
        />
      );
    case "select":
      return (
        <SelectControl
          label={field.label}
          value={String(value ?? "")}
          options={field.options ?? []}
          onChange={(v) => onChange(v)}
          variant={
            field.options && field.options.length <= 5 ? "pill" : "dropdown"
          }
        />
      );
    case "font":
      return (
        <FontControl
          label={field.label}
          value={String(value ?? FONT_NAMES[0])}
          onChange={(v) => onChange(v)}
        />
      );
    case "icon":
      return (
        <IconControl
          label={field.label}
          value={String(value ?? "Bell")}
          onChange={(v) => onChange(v)}
        />
      );
    case "shadow":
      return (
        <ShadowControl
          label={field.label}
          value={String(value ?? "none")}
          onChange={(v) => onChange(v)}
        />
      );
    case "align":
      return (
        <AlignControl
          label={field.label}
          value={String(value ?? "left")}
          onChange={(v) => onChange(v)}
        />
      );
    case "weight":
      return (
        <WeightControl
          label={field.label}
          value={Number(value ?? 500)}
          onChange={(v) => onChange(v)}
        />
      );
    default:
      return null;
  }
}
