"use client";

import { MapPin, Clock } from "lucide-react";
import { fontClass } from "@/components/editor/FontControl";

export interface EventCardProps {
  day: string;
  month: string;
  eventName: string;
  location: string;
  time: string;
  badge: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  dateFrom: string;
  dateTo: string;
  badgeBg: string;
  badgeColor: string;
  fontFamily: string;
}

export function EventCard(p: EventCardProps) {
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: 16,
        padding: 16,
        width: 360,
        display: "flex",
        gap: 16,
        boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
      }}
    >
      <div
        className="w-[60px] h-[72px] rounded-xl flex flex-col items-center justify-center text-white shrink-0"
        style={{
          background: `linear-gradient(135deg, ${p.dateFrom}, ${p.dateTo})`,
        }}
      >
        <span className="text-[24px] font-bold leading-none">{p.day}</span>
        <span className="text-[10px] uppercase tracking-wider mt-0.5 opacity-90">
          {p.month}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="text-[15px] font-semibold leading-tight">
            {p.eventName}
          </h3>
          <span
            className="text-[10px] font-medium px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0"
            style={{ background: p.badgeBg, color: p.badgeColor }}
          >
            {p.badge}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[12px] opacity-70 mb-0.5">
          <MapPin size={11} />
          {p.location}
        </div>
        <div className="flex items-center gap-1.5 text-[12px] opacity-70">
          <Clock size={11} />
          {p.time}
        </div>
      </div>
    </div>
  );
}
