"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface CountBadgeProps {
  count: number;
  maxCount: number;
  variant: string;
  bgColor: string;
  textColor: string;
  fontFamily: string;
}

export function CountBadge(p: CountBadgeProps) {
  const display = p.count > p.maxCount ? `${p.maxCount}+` : `${p.count}`;
  if (p.variant === "inline") {
    return (
      <span
        className={fontClass(p.fontFamily)}
        style={{
          background: `${p.bgColor}20`,
          color: p.bgColor,
          borderRadius: 999,
          padding: "3px 10px",
          fontSize: 12,
          fontWeight: 600,
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: p.bgColor }}
        />
        {p.count} items
      </span>
    );
  }
  return (
    <div className="relative inline-flex">
      <div className="w-10 h-10 rounded-xl bg-app-elevated border border-app-border flex items-center justify-center text-app-text">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>
      </div>
      <span
        className={fontClass(p.fontFamily)}
        style={{
          position: "absolute",
          top: -4,
          right: -4,
          background: p.bgColor,
          color: p.textColor,
          minWidth: 18,
          height: 18,
          padding: "0 5px",
          borderRadius: 999,
          fontSize: 10,
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 0 0 2px #1A1A1A",
        }}
      >
        {display}
      </span>
    </div>
  );
}
