"use client";

import { ArrowRight } from "lucide-react";
import { getIcon } from "@/components/editor/IconControl";
import { fontClass } from "@/components/editor/FontControl";

export interface PrimaryButtonProps {
  text: string;
  iconName: string;
  showIcon: boolean;
  fromColor: string;
  toColor: string;
  textColor: string;
  fontSize: number;
  borderRadius: number;
  paddingX: number;
  paddingY: number;
  fontFamily: string;
  fontWeight: number;
}

export function PrimaryButton(p: PrimaryButtonProps) {
  const Icon = p.iconName ? getIcon(p.iconName) : ArrowRight;
  return (
    <button
      className={fontClass(p.fontFamily)}
      style={{
        background: `linear-gradient(135deg, ${p.fromColor}, ${p.toColor})`,
        color: p.textColor,
        fontSize: p.fontSize,
        fontWeight: p.fontWeight,
        borderRadius: p.borderRadius,
        padding: `${p.paddingY}px ${p.paddingX}px`,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        boxShadow: `0 8px 24px ${p.fromColor}40`,
        border: "none",
        cursor: "pointer",
      }}
    >
      {p.text}
      {p.showIcon && <Icon size={p.fontSize} />}
    </button>
  );
}
