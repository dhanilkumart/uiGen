"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface SparklineCardProps {
  label: string;
  number: string;
  trendValue: string;
  trendDirection: string;
  d1: number;
  d2: number;
  d3: number;
  d4: number;
  d5: number;
  d6: number;
  d7: number;
  d8: number;
  bgColor: string;
  textColor: string;
  borderColor: string;
  lineColor: string;
  fontFamily: string;
}

export function SparklineCard(p: SparklineCardProps) {
  const data = [p.d1, p.d2, p.d3, p.d4, p.d5, p.d6, p.d7, p.d8];
  const w = 200;
  const h = 50;
  const max = Math.max(...data) || 1;
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((d - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ");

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
        width: 240,
      }}
    >
      <div style={{ fontSize: 11, opacity: 0.6, marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>
        {p.label}
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8 }}>
        <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: -1, lineHeight: 1 }}>
          {p.number}
        </span>
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: isUp ? "#16a34a" : "#dc2626",
          }}
        >
          {isUp ? "▲" : "▼"} {p.trendValue}
        </span>
      </div>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        <defs>
          <linearGradient id="sparkfill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.lineColor} stopOpacity="0.25" />
            <stop offset="100%" stopColor={p.lineColor} stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon
          points={`0,${h} ${points} ${w},${h}`}
          fill="url(#sparkfill)"
        />
        <polyline
          fill="none"
          stroke={p.lineColor}
          strokeWidth={2}
          strokeLinejoin="round"
          strokeLinecap="round"
          points={points}
        />
      </svg>
    </div>
  );
}
