"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface OutlineButtonProps {
  text: string;
  borderColor: string;
  textColor: string;
  fontSize: number;
  borderRadius: number;
  paddingX: number;
  paddingY: number;
  borderWidth: number;
  fontFamily: string;
  fontWeight: number;
}

export function OutlineButton(p: OutlineButtonProps) {
  return (
    <button
      className={fontClass(p.fontFamily)}
      style={{
        background: "transparent",
        color: p.textColor,
        border: `${p.borderWidth}px solid ${p.borderColor}`,
        fontSize: p.fontSize,
        fontWeight: p.fontWeight,
        borderRadius: p.borderRadius,
        padding: `${p.paddingY}px ${p.paddingX}px`,
        cursor: "pointer",
      }}
    >
      {p.text}
    </button>
  );
}
