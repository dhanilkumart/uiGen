"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface LoadingButtonProps {
  text: string;
  bgColor: string;
  textColor: string;
  spinnerColor: string;
  fontSize: number;
  borderRadius: number;
  fontFamily: string;
}

export function LoadingButton(p: LoadingButtonProps) {
  return (
    <button
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: "none",
        borderRadius: p.borderRadius,
        padding: "10px 18px",
        fontSize: p.fontSize,
        fontWeight: 500,
        opacity: 0.85,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        cursor: "wait",
      }}
    >
      <span
        style={{
          width: p.fontSize,
          height: p.fontSize,
          border: `2px solid ${p.spinnerColor}40`,
          borderTopColor: p.spinnerColor,
          borderRadius: 999,
          display: "inline-block",
          animation: "spin 0.8s linear infinite",
        }}
      />
      {p.text}
    </button>
  );
}
