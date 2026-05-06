"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface MetricCardProps {
  number: string;
  label: string;
  trendValue: string;
  trendDirection: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  fontFamily: string;
}

export function MetricCard(p: MetricCardProps) {
  const isUp = p.trendDirection === "up";
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: 14,
        padding: 18,
        width: 200,
      }}
    >
      <div style={{ fontSize: 11, opacity: 0.6, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>
        {p.label}
      </div>
      <div
        style={{
          fontSize: 32,
          fontWeight: 700,
          letterSpacing: -1,
          lineHeight: 1,
          marginBottom: 8,
        }}
      >
        {p.number}
      </div>
      <span
        style={{
          fontSize: 12,
          fontWeight: 600,
          color: isUp ? "#16a34a" : "#dc2626",
        }}
      >
        {isUp ? "▲" : "▼"} {p.trendValue}
      </span>
    </div>
  );
}
