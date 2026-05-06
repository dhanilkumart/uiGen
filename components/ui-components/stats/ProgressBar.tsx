"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface ProgressBarProps {
  label: string;
  value: number;
  barColor: string;
  trackColor: string;
  textColor: string;
  borderRadius: number;
  bgColor: string;
  fontFamily: string;
}

export function ProgressBar(p: ProgressBarProps) {
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        borderRadius: 14,
        padding: 18,
        width: 280,
        border: "1px solid rgba(0,0,0,0.05)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 8,
          fontSize: 13,
        }}
      >
        <span style={{ fontWeight: 500 }}>{p.label}</span>
        <span style={{ fontWeight: 600, fontFeatureSettings: '"tnum"' }}>
          {p.value}%
        </span>
      </div>
      <div
        style={{
          height: 8,
          background: p.trackColor,
          borderRadius: p.borderRadius,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${Math.min(100, Math.max(0, p.value))}%`,
            background: `linear-gradient(90deg, ${p.barColor}, ${p.barColor}dd)`,
            borderRadius: p.borderRadius,
            transition: "width 0.5s",
          }}
        />
      </div>
    </div>
  );
}
