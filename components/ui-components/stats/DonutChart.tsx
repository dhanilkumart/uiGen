"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface DonutChartProps {
  percentage: number;
  label: string;
  size: number;
  fillColor: string;
  trackColor: string;
  bgColor: string;
  textColor: string;
  fontFamily: string;
}

export function DonutChart(p: DonutChartProps) {
  const r = (p.size - 24) / 2;
  const circ = 2 * Math.PI * r;
  const off = circ * (1 - p.percentage / 100);
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        borderRadius: 16,
        padding: 18,
        width: p.size + 24,
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        border: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      <div style={{ position: "relative", width: p.size, height: p.size }}>
        <svg
          width={p.size}
          height={p.size}
          style={{ transform: "rotate(-90deg)" }}
        >
          <circle
            cx={p.size / 2}
            cy={p.size / 2}
            r={r}
            stroke={p.trackColor}
            strokeWidth={12}
            fill="none"
          />
          <circle
            cx={p.size / 2}
            cy={p.size / 2}
            r={r}
            stroke={p.fillColor}
            strokeWidth={12}
            fill="none"
            strokeDasharray={circ}
            strokeDashoffset={off}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.6s" }}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: p.size * 0.22,
            fontWeight: 700,
            letterSpacing: -1,
          }}
        >
          {p.percentage}%
        </div>
      </div>
      <div style={{ fontSize: 12, opacity: 0.7 }}>{p.label}</div>
    </div>
  );
}
