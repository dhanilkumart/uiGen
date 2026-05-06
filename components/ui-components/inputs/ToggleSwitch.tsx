"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface ToggleSwitchProps {
  label: string;
  on: boolean;
  onText: string;
  offText: string;
  activeColor: string;
  trackColor: string;
  textColor: string;
  size: number;
  fontFamily: string;
}

export function ToggleSwitch(p: ToggleSwitchProps) {
  const w = p.size;
  const h = p.size * 0.55;
  const knob = h - 4;
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        color: p.textColor,
      }}
    >
      <span style={{ fontSize: 13, fontWeight: 500 }}>{p.label}</span>
      <div
        style={{
          width: w,
          height: h,
          background: p.on ? p.activeColor : p.trackColor,
          borderRadius: 999,
          position: "relative",
          transition: "background 0.2s",
        }}
      >
        <div
          style={{
            width: knob,
            height: knob,
            background: "#fff",
            borderRadius: 999,
            position: "absolute",
            top: 2,
            left: p.on ? w - knob - 2 : 2,
            transition: "left 0.2s",
            boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
          }}
        />
      </div>
      <span
        style={{
          fontSize: 11,
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: 1,
          color: p.on ? p.activeColor : p.textColor,
          opacity: p.on ? 1 : 0.5,
        }}
      >
        {p.on ? p.onText : p.offText}
      </span>
    </div>
  );
}
