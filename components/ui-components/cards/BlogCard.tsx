"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface BlogCardProps {
  category: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  initials: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  chipBg: string;
  chipColor: string;
  avatarColor: string;
  fontFamily: string;
}

export function BlogCard(p: BlogCardProps) {
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: 16,
        padding: 22,
        width: 320,
        boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
      }}
    >
      <div
        className="inline-block text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full mb-3"
        style={{ background: p.chipBg, color: p.chipColor }}
      >
        {p.category}
      </div>
      <h3 className="text-[17px] font-semibold leading-snug mb-2">
        {p.title}
      </h3>
      <p
        className="text-[13px] opacity-70 leading-relaxed mb-4"
        style={{
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {p.excerpt}
      </p>
      <div className="flex items-center gap-2 pt-3 border-t" style={{ borderColor: p.borderColor }}>
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[11px] font-semibold"
          style={{ background: p.avatarColor }}
        >
          {p.initials}
        </div>
        <div className="text-[11px] opacity-70">
          <span className="font-medium">{p.author}</span>
          <span className="opacity-60"> · {p.date} · {p.readTime}</span>
        </div>
      </div>
    </div>
  );
}
