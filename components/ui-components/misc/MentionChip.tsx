"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface MentionChipProps {
  name: string;
  initials: string;
  avatarColor: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  fontFamily: string;
}

export function MentionChip(p: MentionChipProps) {
  return (
    <span
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: 999,
        padding: "3px 10px 3px 3px",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontSize: 12,
        fontWeight: 500,
      }}
    >
      <span
        style={{
          width: 20,
          height: 20,
          borderRadius: 999,
          background: p.avatarColor,
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 9,
          fontWeight: 700,
        }}
      >
        {p.initials}
      </span>
      <span style={{ opacity: 0.75 }}>@</span>
      {p.name}
    </span>
  );
}
