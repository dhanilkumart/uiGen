"use client";

import { Check } from "lucide-react";
import { fontClass } from "@/components/editor/FontControl";

export interface PricingCardProps {
  planName: string;
  price: string;
  period: string;
  feature1: string;
  feature2: string;
  feature3: string;
  feature4: string;
  buttonText: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
  borderColor: string;
  featured: boolean;
  fontFamily: string;
}

export function PricingCard(p: PricingCardProps) {
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.featured ? p.accentColor : p.borderColor}`,
        borderRadius: 20,
        padding: 28,
        width: 280,
        position: "relative",
        boxShadow: p.featured
          ? `0 12px 40px ${p.accentColor}30`
          : "0 4px 16px rgba(0,0,0,0.04)",
      }}
    >
      {p.featured && (
        <div
          className="absolute -top-2 right-5 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full text-white"
          style={{ background: p.accentColor }}
        >
          Popular
        </div>
      )}
      <p
        className="text-[11px] uppercase tracking-widest font-mono opacity-60 mb-2"
        style={{ color: p.accentColor }}
      >
        {p.planName}
      </p>
      <div className="flex items-baseline gap-1 mb-5">
        <span className="text-[40px] font-bold tracking-tight leading-none">
          {p.price}
        </span>
        <span className="text-[13px] opacity-60">/{p.period}</span>
      </div>
      <ul className="space-y-2 mb-5 text-[13px]">
        {[p.feature1, p.feature2, p.feature3, p.feature4]
          .filter(Boolean)
          .map((f, i) => (
            <li key={i} className="flex items-center gap-2">
              <span
                className="w-4 h-4 rounded-full flex items-center justify-center"
                style={{ background: `${p.accentColor}20`, color: p.accentColor }}
              >
                <Check size={10} strokeWidth={3} />
              </span>
              <span className="opacity-80">{f}</span>
            </li>
          ))}
      </ul>
      <button
        className="w-full py-2.5 rounded-lg text-[13px] font-medium transition"
        style={{
          background: p.featured ? p.accentColor : "transparent",
          color: p.featured ? "#fff" : p.accentColor,
          border: `1px solid ${p.accentColor}`,
        }}
      >
        {p.buttonText}
      </button>
    </div>
  );
}
