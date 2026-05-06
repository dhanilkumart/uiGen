"use client";

import { toast } from "./toast";

function camelToKebab(str: string) {
  return str.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
}

const EXCLUDED = new Set([
  "perspective",
  "perspectiveOrigin",
  "transformOrigin",
  "willChange",
  "alignmentBaseline",
  "baselineShift",
  "clipPath",
  "clipRule",
  "colorInterpolation",
  "colorInterpolationFilters",
  "dominantBaseline",
  "fillOpacity",
  "fillRule",
  "floodColor",
  "floodOpacity",
  "marker",
  "markerEnd",
  "markerMid",
  "markerStart",
  "stopColor",
  "stopOpacity",
  "strokeDasharray",
  "strokeDashoffset",
  "strokeLinecap",
  "strokeLinejoin",
  "strokeMiterlimit",
  "strokeOpacity",
  "strokeWidth",
  "textAnchor",
  "vectorEffect",
]);

function getRelevantStyles(node: HTMLElement) {
  const computed = getComputedStyle(node);
  const out: Record<string, string> = {};

  const KEYS = [
    "background",
    "backgroundColor",
    "backgroundImage",
    "color",
    "fontFamily",
    "fontSize",
    "fontWeight",
    "lineHeight",
    "letterSpacing",
    "textAlign",
    "padding",
    "margin",
    "borderRadius",
    "border",
    "borderColor",
    "borderWidth",
    "borderStyle",
    "boxShadow",
    "opacity",
    "width",
    "height",
    "display",
    "gap",
    "backdropFilter",
    "mixBlendMode",
  ];
  for (const k of KEYS) {
    if (EXCLUDED.has(k)) continue;
    const v = computed.getPropertyValue(camelToKebab(k));
    if (v && v !== "none" && v !== "normal" && v !== "auto" && v !== "0px") {
      out[camelToKebab(k)] = v;
    }
  }
  return out;
}

export async function copyComponentCss(componentName: string) {
  const node = document.getElementById("export-target");
  const target = node?.firstElementChild as HTMLElement | null;
  if (!target) {
    toast.error("Nothing to copy. Try selecting a component.");
    return;
  }
  const styles = getRelevantStyles(target);
  const className = `.${componentName.toLowerCase().replace(/\s+/g, "-")}`;
  const lines = Object.entries(styles).map(([k, v]) => `  ${k}: ${v};`);
  const css = `${className} {\n${lines.join("\n")}\n}`;
  try {
    await navigator.clipboard.writeText(css);
    toast.success("CSS copied! ✓");
  } catch {
    toast.error("Could not access clipboard.");
  }
}
