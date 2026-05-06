"use client";

import { ChevronDown } from "lucide-react";
import { fontClass } from "@/components/editor/FontControl";

export interface SplitButtonProps {
  text: string;
  bgColor: string;
  textColor: string;
  dividerColor: string;
  fontSize: number;
  borderRadius: number;
  fontFamily: string;
}

export function SplitButton(p: SplitButtonProps) {
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        display: "inline-flex",
        background: p.bgColor,
        color: p.textColor,
        borderRadius: p.borderRadius,
        overflow: "hidden",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
      }}
    >
      <button
        style={{
          padding: "9px 16px",
          fontSize: p.fontSize,
          fontWeight: 500,
          background: "transparent",
          color: "inherit",
          border: "none",
          cursor: "pointer",
        }}
      >
        {p.text}
      </button>
      <div style={{ width: 1, background: p.dividerColor, opacity: 0.4 }} />
      <button
        style={{
          padding: "0 12px",
          background: "transparent",
          color: "inherit",
          border: "none",
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
        }}
      >
        <ChevronDown size={p.fontSize} />
      </button>
    </div>
  );
}
