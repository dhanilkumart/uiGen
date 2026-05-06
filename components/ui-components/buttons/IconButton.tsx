"use client";

import { getIcon } from "@/components/editor/IconControl";

export interface IconButtonProps {
  iconName: string;
  size: number;
  bgColor: string;
  iconColor: string;
  shape: string;
  borderColor: string;
}

export function IconButton(p: IconButtonProps) {
  const Icon = getIcon(p.iconName);
  return (
    <button
      style={{
        width: p.size,
        height: p.size,
        background: p.bgColor,
        color: p.iconColor,
        borderRadius: p.shape === "circle" ? 999 : 12,
        border: `1px solid ${p.borderColor}`,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
      }}
    >
      <Icon size={p.size * 0.45} />
    </button>
  );
}
