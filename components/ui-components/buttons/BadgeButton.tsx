"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface BadgeButtonProps {
  text: string;
  count: number;
  bgColor: string;
  textColor: string;
  badgeBg: string;
  badgeColor: string;
  borderColor: string;
  fontSize: number;
  borderRadius: number;
  fontFamily: string;
}

export function BadgeButton(p: BadgeButtonProps) {
  return (
    <button
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: p.borderRadius,
        padding: "8px 14px",
        fontSize: p.fontSize,
        fontWeight: 500,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      {p.text}
      <span
        style={{
          background: p.badgeBg,
          color: p.badgeColor,
          padding: "2px 7px",
          borderRadius: 999,
          fontSize: p.fontSize - 2,
          fontWeight: 700,
          minWidth: 18,
          textAlign: "center",
        }}
      >
        {p.count}
      </span>
    </button>
  );
}
