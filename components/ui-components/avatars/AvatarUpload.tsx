"use client";

import { Upload } from "lucide-react";
import { fontClass } from "@/components/editor/FontControl";

export interface AvatarUploadProps {
  text: string;
  size: number;
  borderColor: string;
  borderStyle: string;
  iconColor: string;
  textColor: string;
  bgColor: string;
  fontFamily: string;
}

export function AvatarUpload(p: AvatarUploadProps) {
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        width: p.size,
        height: p.size,
        borderRadius: 999,
        border: `2px ${p.borderStyle} ${p.borderColor}`,
        background: p.bgColor,
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        cursor: "pointer",
      }}
    >
      <Upload size={p.size * 0.22} color={p.iconColor} />
      <span
        style={{
          fontSize: p.size * 0.1,
          color: p.textColor,
          textAlign: "center",
          lineHeight: 1.2,
        }}
      >
        {p.text}
      </span>
    </div>
  );
}
