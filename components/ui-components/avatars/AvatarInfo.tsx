"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface AvatarInfoProps {
  name: string;
  role: string;
  initials: string;
  bgFrom: string;
  bgTo: string;
  textColor: string;
  nameColor: string;
  roleColor: string;
  fontFamily: string;
}

export function AvatarInfo(p: AvatarInfoProps) {
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: 8,
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 999,
          background: `linear-gradient(135deg, ${p.bgFrom}, ${p.bgTo})`,
          color: p.textColor,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 600,
          fontSize: 16,
        }}
      >
        {p.initials}
      </div>
      <div>
        <div
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: p.nameColor,
            lineHeight: 1.2,
          }}
        >
          {p.name}
        </div>
        <div style={{ fontSize: 12, color: p.roleColor, marginTop: 2 }}>
          {p.role}
        </div>
      </div>
    </div>
  );
}
