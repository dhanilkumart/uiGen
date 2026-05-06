"use client";

import { X } from "lucide-react";
import { fontClass } from "@/components/editor/FontControl";

export interface AvatarPillProps {
  name: string;
  initials: string;
  avatarColor: string;
  bgColor: string;
  textColor: string;
  showRemove: boolean;
  fontFamily: string;
}

export function AvatarPill(p: AvatarPillProps) {
  return (
    <span
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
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
        className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-semibold"
        style={{ background: p.avatarColor }}
      >
        {p.initials}
      </span>
      {p.name}
      {p.showRemove && (
        <X size={11} style={{ opacity: 0.6, marginLeft: 2 }} />
      )}
    </span>
  );
}
