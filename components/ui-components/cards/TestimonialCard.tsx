"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface TestimonialCardProps {
  quote: string;
  name: string;
  company: string;
  initials: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  barFrom: string;
  barTo: string;
  avatarColor: string;
  fontFamily: string;
}

export function TestimonialCard(p: TestimonialCardProps) {
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: 16,
        width: 360,
        position: "relative",
        overflow: "hidden",
        padding: "28px 28px 28px 32px",
        boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
      }}
    >
      <div
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{
          background: `linear-gradient(180deg, ${p.barFrom}, ${p.barTo})`,
        }}
      />
      <div
        className="text-[64px] leading-none font-serif opacity-15 mb-1"
        style={{ color: p.barFrom }}
      >
        &ldquo;
      </div>
      <p className="text-[15px] italic leading-relaxed mb-4 -mt-6">
        {p.quote}
      </p>
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full text-white flex items-center justify-center text-[13px] font-semibold"
          style={{ background: p.avatarColor }}
        >
          {p.initials}
        </div>
        <div>
          <div className="text-[13px] font-semibold leading-tight">
            {p.name}
          </div>
          <div className="text-[12px] opacity-60">{p.company}</div>
        </div>
      </div>
    </div>
  );
}
