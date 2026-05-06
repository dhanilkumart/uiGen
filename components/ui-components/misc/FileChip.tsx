"use client";

import { File, FileText, Image as ImageIcon, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { fontClass } from "@/components/editor/FontControl";

const ICON_MAP: Record<string, LucideIcon> = {
  pdf: FileText,
  document: File,
  image: ImageIcon,
};

export interface FileChipProps {
  filename: string;
  size: string;
  iconType: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  iconColor: string;
  fontFamily: string;
}

export function FileChip(p: FileChipProps) {
  const Icon = ICON_MAP[p.iconType] ?? File;
  return (
    <span
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: 10,
        padding: "6px 10px 6px 8px",
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        fontSize: 12,
      }}
    >
      <span
        style={{
          width: 26,
          height: 26,
          borderRadius: 6,
          background: `${p.iconColor}18`,
          color: p.iconColor,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon size={14} />
      </span>
      <div>
        <div style={{ fontWeight: 600, lineHeight: 1.2 }}>{p.filename}</div>
        <div style={{ fontSize: 10, opacity: 0.6, fontFeatureSettings: '"tnum"' }}>
          {p.size}
        </div>
      </div>
      <X size={12} style={{ opacity: 0.5, marginLeft: 4 }} />
    </span>
  );
}
