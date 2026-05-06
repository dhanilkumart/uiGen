"use client";

import { Github, Apple, Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { fontClass } from "@/components/editor/FontControl";

const ICON_MAP: Record<string, LucideIcon> = {
  GitHub: Github,
  Google: Mail,
  Apple: Apple,
};

export interface SocialButtonProps {
  platform: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  fontSize: number;
  borderRadius: number;
  fontFamily: string;
}

export function SocialButton(p: SocialButtonProps) {
  const Icon = ICON_MAP[p.platform] ?? Github;
  return (
    <button
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: p.borderRadius,
        padding: "10px 18px",
        fontSize: p.fontSize,
        fontWeight: 500,
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
        cursor: "pointer",
        minWidth: 220,
        justifyContent: "center",
      }}
    >
      <Icon size={p.fontSize + 2} />
      Continue with {p.platform}
    </button>
  );
}
