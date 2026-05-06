"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { fontClass } from "@/components/editor/FontControl";

export interface TrendBadgeProps {
  value: string;
  label: string;
  direction: string;
  fontFamily: string;
}

export function TrendBadge(p: TrendBadgeProps) {
  const isUp = p.direction === "up";
  const color = isUp ? "#16a34a" : "#dc2626";
  const bg = isUp ? "rgba(34,197,94,0.12)" : "rgba(239,68,68,0.12)";
  const Icon = isUp ? TrendingUp : TrendingDown;
  return (
    <span
      className={fontClass(p.fontFamily)}
      style={{
        background: bg,
        color,
        padding: "6px 12px",
        borderRadius: 999,
        fontSize: 13,
        fontWeight: 600,
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      <Icon size={14} />
      {p.value}
      <span style={{ opacity: 0.75, fontWeight: 400 }}> {p.label}</span>
    </span>
  );
}
