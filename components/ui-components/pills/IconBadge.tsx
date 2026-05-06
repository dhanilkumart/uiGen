"use client";

import { getIcon } from "@/components/editor/IconControl";
import { fontClass } from "@/components/editor/FontControl";

export interface IconBadgeProps {
  text: string;
  iconName: string;
  bgColor: string;
  textColor: string;
  fontSize: number;
  borderRadius: number;
  fontFamily: string;
}

export function IconBadge(p: IconBadgeProps) {
  const Icon = getIcon(p.iconName);
  return (
    <span
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        borderRadius: p.borderRadius,
        fontSize: p.fontSize,
        padding: "5px 10px",
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        fontWeight: 600,
        lineHeight: 1.2,
      }}
    >
      <Icon size={p.fontSize} />
      {p.text}
    </span>
  );
}
