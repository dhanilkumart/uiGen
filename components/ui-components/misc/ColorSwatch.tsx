"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface ColorSwatchProps {
  paletteName: string;
  color1: string;
  color2: string;
  color3: string;
  color4: string;
  color5: string;
  swatchSize: number;
  bgColor: string;
  textColor: string;
  showLabels: boolean;
  fontFamily: string;
}

export function ColorSwatch(p: ColorSwatchProps) {
  const colors = [p.color1, p.color2, p.color3, p.color4, p.color5];
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        borderRadius: 14,
        padding: 16,
        width: p.swatchSize * 5 + 40 + 16,
        border: "1px solid rgba(0,0,0,0.08)",
      }}
    >
      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: 1.5,
          opacity: 0.7,
          marginBottom: 12,
        }}
      >
        {p.paletteName}
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        {colors.map((c, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: p.swatchSize,
                height: p.swatchSize,
                background: c,
                borderRadius: 999,
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                border: "1px solid rgba(0,0,0,0.05)",
              }}
            />
            {p.showLabels && (
              <span style={{ fontSize: 9, fontFamily: "monospace", opacity: 0.7 }}>
                {c.toUpperCase()}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
