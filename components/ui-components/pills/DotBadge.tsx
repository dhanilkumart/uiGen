"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface DotBadgeProps {
  text: string;
  dotColor: string;
  bgColor: string;
  textColor: string;
  animate: boolean;
  fontFamily: string;
}

export function DotBadge(p: DotBadgeProps) {
  return (
    <span
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        borderRadius: 999,
        padding: "5px 12px 5px 8px",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontSize: 12,
        fontWeight: 500,
        lineHeight: 1.2,
      }}
    >
      <span className="relative flex w-2 h-2">
        {p.animate && (
          <span
            className="absolute inline-flex w-full h-full rounded-full opacity-75 animate-pulse-dot"
            style={{ background: p.dotColor }}
          />
        )}
        <span
          className="relative inline-flex w-2 h-2 rounded-full"
          style={{ background: p.dotColor }}
        />
      </span>
      {p.text}
    </span>
  );
}
