"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface ButtonGroupProps {
  labels: string;
  activeIndex: number;
  bgColor: string;
  textColor: string;
  activeBg: string;
  activeText: string;
  borderColor: string;
  fontSize: number;
  borderRadius: number;
  fontFamily: string;
}

export function ButtonGroup(p: ButtonGroupProps) {
  const items = p.labels.split(",").map((s) => s.trim()).filter(Boolean);
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        display: "inline-flex",
        border: `1px solid ${p.borderColor}`,
        borderRadius: p.borderRadius,
        overflow: "hidden",
      }}
    >
      {items.map((label, i) => {
        const active = i === p.activeIndex;
        return (
          <button
            key={i}
            style={{
              background: active ? p.activeBg : p.bgColor,
              color: active ? p.activeText : p.textColor,
              padding: "8px 16px",
              fontSize: p.fontSize,
              fontWeight: 500,
              border: "none",
              borderRight:
                i < items.length - 1 ? `1px solid ${p.borderColor}` : "none",
              cursor: "pointer",
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
