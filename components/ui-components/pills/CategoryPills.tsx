"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface CategoryPillsProps {
  labels: string;
  selectedIndex: number;
  activeColor: string;
  bgColor: string;
  textColor: string;
  fontFamily: string;
}

export function CategoryPills(p: CategoryPillsProps) {
  const items = p.labels.split(",").map((s) => s.trim()).filter(Boolean);
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        display: "inline-flex",
        gap: 6,
        background: p.bgColor,
        padding: 4,
        borderRadius: 999,
      }}
    >
      {items.map((label, i) => {
        const active = i === p.selectedIndex;
        return (
          <span
            key={i}
            style={{
              background: active ? p.activeColor : "transparent",
              color: active ? "#fff" : p.textColor,
              padding: "6px 14px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            {label}
          </span>
        );
      })}
    </div>
  );
}
