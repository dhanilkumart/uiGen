"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface SingleAvatarProps {
  initials: string;
  size: number;
  bgFrom: string;
  bgTo: string;
  textColor: string;
  showIndicator: boolean;
  indicatorColor: string;
  shape: string;
  fontFamily: string;
}

export function SingleAvatar(p: SingleAvatarProps) {
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <div
        className={fontClass(p.fontFamily)}
        style={{
          width: p.size,
          height: p.size,
          borderRadius: p.shape === "square" ? p.size * 0.25 : 999,
          background: `linear-gradient(135deg, ${p.bgFrom}, ${p.bgTo})`,
          color: p.textColor,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 600,
          fontSize: p.size * 0.4,
          letterSpacing: -0.5,
        }}
      >
        {p.initials}
      </div>
      {p.showIndicator && (
        <span
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: p.size * 0.25,
            height: p.size * 0.25,
            background: p.indicatorColor,
            border: "2px solid #fff",
            borderRadius: 999,
          }}
        />
      )}
    </div>
  );
}
