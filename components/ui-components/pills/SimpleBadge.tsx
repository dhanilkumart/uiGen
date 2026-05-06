"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface SimpleBadgeProps {
  text: string;
  variant: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  borderRadius: number;
  fontSize: number;
  fontWeight: number;
  paddingX: number;
  paddingY: number;
  fontFamily: string;
}

export function SimpleBadge(p: SimpleBadgeProps) {
  const isOutline = p.variant === "outline";
  const isSoft = p.variant === "soft";
  return (
    <span
      className={fontClass(p.fontFamily)}
      style={{
        background: isOutline ? "transparent" : isSoft ? `${p.bgColor}25` : p.bgColor,
        color: isSoft ? p.bgColor : p.textColor,
        border: isOutline ? `1px solid ${p.borderColor}` : "none",
        borderRadius: p.borderRadius,
        fontSize: p.fontSize,
        fontWeight: p.fontWeight,
        padding: `${p.paddingY}px ${p.paddingX}px`,
        display: "inline-flex",
        alignItems: "center",
        whiteSpace: "nowrap",
        lineHeight: 1.2,
      }}
    >
      {p.text}
    </span>
  );
}
