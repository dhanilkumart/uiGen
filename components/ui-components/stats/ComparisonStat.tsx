"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface ComparisonStatProps {
  beforeLabel: string;
  beforeValue: string;
  afterLabel: string;
  afterValue: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  beforeColor: string;
  afterColor: string;
  fontFamily: string;
}

export function ComparisonStat(p: ComparisonStatProps) {
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: 14,
        padding: 18,
        width: 320,
        display: "flex",
        alignItems: "center",
      }}
    >
      <div style={{ flex: 1, textAlign: "center" }}>
        <div
          style={{
            fontSize: 11,
            opacity: 0.6,
            textTransform: "uppercase",
            letterSpacing: 1,
            marginBottom: 4,
          }}
        >
          {p.beforeLabel}
        </div>
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: p.beforeColor,
            letterSpacing: -1,
          }}
        >
          {p.beforeValue}
        </div>
      </div>
      <div
        style={{
          width: 1,
          height: 48,
          background: p.borderColor,
        }}
      />
      <div style={{ flex: 1, textAlign: "center" }}>
        <div
          style={{
            fontSize: 11,
            opacity: 0.6,
            textTransform: "uppercase",
            letterSpacing: 1,
            marginBottom: 4,
          }}
        >
          {p.afterLabel}
        </div>
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: p.afterColor,
            letterSpacing: -1,
          }}
        >
          {p.afterValue}
        </div>
      </div>
    </div>
  );
}
