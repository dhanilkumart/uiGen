"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface AvatarStackProps {
  count: number;
  totalCount: number;
  size: number;
  overlap: number;
  ringColor: string;
  fontFamily: string;
}

const COLORS = [
  ["#6366F1", "#A855F7"],
  ["#22C55E", "#10B981"],
  ["#F59E0B", "#EF4444"],
  ["#EC4899", "#F43F5E"],
  ["#3B82F6", "#06B6D4"],
];
const INITIALS = ["AR", "JD", "KL", "SM", "TP", "MR"];

export function AvatarStack(p: AvatarStackProps) {
  const items = Array.from({ length: Math.max(0, p.count) });
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{ display: "inline-flex", alignItems: "center" }}
    >
      {items.map((_, i) => (
        <div
          key={i}
          style={{
            width: p.size,
            height: p.size,
            borderRadius: 999,
            background: `linear-gradient(135deg, ${COLORS[i % COLORS.length][0]}, ${COLORS[i % COLORS.length][1]})`,
            color: "#fff",
            border: `2px solid ${p.ringColor}`,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 600,
            fontSize: p.size * 0.36,
            marginLeft: i === 0 ? 0 : -p.overlap,
            zIndex: items.length - i,
            position: "relative",
          }}
        >
          {INITIALS[i % INITIALS.length]}
        </div>
      ))}
      {p.totalCount > p.count && (
        <div
          style={{
            width: p.size,
            height: p.size,
            borderRadius: 999,
            background: "#1E293B",
            color: "#fff",
            border: `2px solid ${p.ringColor}`,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 600,
            fontSize: p.size * 0.32,
            marginLeft: -p.overlap,
            position: "relative",
          }}
        >
          +{p.totalCount - p.count}
        </div>
      )}
    </div>
  );
}
