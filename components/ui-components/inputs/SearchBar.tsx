"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { fontClass } from "@/components/editor/FontControl";

export interface SearchBarProps {
  placeholder: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  iconColor: string;
  showFilter: boolean;
  borderRadius: number;
  fontFamily: string;
}

export function SearchBar(p: SearchBarProps) {
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: p.borderRadius,
        padding: "10px 14px",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        width: 320,
      }}
    >
      <Search size={15} color={p.iconColor} />
      <span style={{ flex: 1, fontSize: 13, opacity: 0.5 }}>{p.placeholder}</span>
      {p.showFilter && (
        <SlidersHorizontal size={15} color={p.iconColor} style={{ opacity: 0.7 }} />
      )}
    </div>
  );
}
