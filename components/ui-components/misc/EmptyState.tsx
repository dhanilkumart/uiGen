"use client";

import { getIcon } from "@/components/editor/IconControl";
import { fontClass } from "@/components/editor/FontControl";

export interface EmptyStateProps {
  iconName: string;
  title: string;
  description: string;
  buttonText: string;
  bgColor: string;
  textColor: string;
  buttonColor: string;
  buttonText_color: string;
  iconColor: string;
  fontFamily: string;
}

export function EmptyState(p: EmptyStateProps) {
  const Icon = getIcon(p.iconName);
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        borderRadius: 16,
        padding: "40px 32px",
        width: 360,
        textAlign: "center",
        border: "1px dashed rgba(0,0,0,0.08)",
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 999,
          background: `${p.iconColor}15`,
          color: p.iconColor,
          margin: "0 auto 16px",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon size={28} />
      </div>
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>
        {p.title}
      </h3>
      <p style={{ fontSize: 13, opacity: 0.65, marginBottom: 16, lineHeight: 1.5 }}>
        {p.description}
      </p>
      <button
        style={{
          background: p.buttonColor,
          color: p.buttonText_color,
          padding: "8px 18px",
          borderRadius: 8,
          fontSize: 12,
          fontWeight: 600,
          border: "none",
          cursor: "pointer",
        }}
      >
        {p.buttonText}
      </button>
    </div>
  );
}
