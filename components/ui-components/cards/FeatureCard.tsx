"use client";

import { ArrowRight } from "lucide-react";
import { getIcon } from "@/components/editor/IconControl";
import { fontClass } from "@/components/editor/FontControl";

export interface FeatureCardProps {
  iconName: string;
  title: string;
  description: string;
  linkText: string;
  iconFrom: string;
  iconTo: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
  borderColor: string;
  borderRadius: number;
  fontFamily: string;
}

export function FeatureCard(p: FeatureCardProps) {
  const Icon = getIcon(p.iconName);
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: p.borderRadius,
        padding: 24,
        width: 280,
        boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
      }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4"
        style={{ background: `linear-gradient(135deg, ${p.iconFrom}, ${p.iconTo})` }}
      >
        <Icon size={20} />
      </div>
      <h3 className="text-[16px] font-semibold mb-1.5 leading-tight">
        {p.title}
      </h3>
      <p className="text-[13px] opacity-70 leading-relaxed mb-3">
        {p.description}
      </p>
      <a
        className="inline-flex items-center gap-1 text-[12px] font-medium"
        style={{ color: p.accentColor }}
      >
        {p.linkText}
        <ArrowRight size={12} />
      </a>
    </div>
  );
}
