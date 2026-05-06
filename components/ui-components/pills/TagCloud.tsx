"use client";

import { X } from "lucide-react";
import { fontClass } from "@/components/editor/FontControl";

export interface TagCloudProps {
  tags: string;
  bgColor: string;
  textColor: string;
  borderRadius: number;
  gap: number;
  showRemove: boolean;
  fontFamily: string;
}

export function TagCloud(p: TagCloudProps) {
  const tags = p.tags
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: p.gap,
        maxWidth: 360,
      }}
    >
      {tags.map((t, i) => (
        <span
          key={i}
          style={{
            background: p.bgColor,
            color: p.textColor,
            borderRadius: p.borderRadius,
            padding: "5px 10px",
            fontSize: 12,
            fontWeight: 500,
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          {t}
          {p.showRemove && (
            <X size={11} style={{ opacity: 0.6 }} />
          )}
        </span>
      ))}
    </div>
  );
}
