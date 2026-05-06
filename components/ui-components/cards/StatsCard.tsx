"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { getIcon } from "@/components/editor/IconControl";
import { fontClass } from "@/components/editor/FontControl";

export interface StatsCardProps {
  iconName: string;
  number: string;
  label: string;
  trendValue: string;
  trendDirection: string;
  iconBgFrom: string;
  iconBgTo: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  fontFamily: string;
}

export function StatsCard(p: StatsCardProps) {
  const Icon = getIcon(p.iconName);
  const isUp = p.trendDirection === "up";
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: 16,
        padding: 20,
        width: 240,
        boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center text-white"
          style={{
            background: `linear-gradient(135deg, ${p.iconBgFrom}, ${p.iconBgTo})`,
          }}
        >
          <Icon size={20} />
        </div>
        <div
          className="flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-medium"
          style={{
            background: isUp
              ? "rgba(34,197,94,0.12)"
              : "rgba(239,68,68,0.12)",
            color: isUp ? "#16a34a" : "#dc2626",
          }}
        >
          {isUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
          {p.trendValue}
        </div>
      </div>
      <div className="text-[36px] font-bold leading-none mb-1 tracking-tight">
        {p.number}
      </div>
      <div className="text-[13px] opacity-60">{p.label}</div>
    </div>
  );
}
