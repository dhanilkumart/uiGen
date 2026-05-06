"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface GlassCardProps {
  title: string;
  description: string;
  blur: number;
  bgOpacity: number;
  borderOpacity: number;
  meshFrom: string;
  meshTo: string;
  meshAccent: string;
  textColor: string;
  fontFamily: string;
}

export function GlassCard(p: GlassCardProps) {
  return (
    <div
      style={{
        background: `linear-gradient(135deg, ${p.meshFrom}, ${p.meshAccent}, ${p.meshTo})`,
        padding: 28,
        borderRadius: 20,
        width: 320,
      }}
    >
      <div
        className={fontClass(p.fontFamily)}
        style={{
          background: `rgba(255,255,255,${p.bgOpacity / 100})`,
          backdropFilter: `blur(${p.blur}px)`,
          WebkitBackdropFilter: `blur(${p.blur}px)`,
          border: `1px solid rgba(255,255,255,${p.borderOpacity / 100})`,
          borderRadius: 16,
          padding: 24,
          color: p.textColor,
        }}
      >
        <h3 className="text-[16px] font-semibold mb-1.5 leading-tight">
          {p.title}
        </h3>
        <p className="text-[13px] opacity-90 leading-relaxed">
          {p.description}
        </p>
      </div>
    </div>
  );
}
