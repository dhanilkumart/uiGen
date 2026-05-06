"use client";

import { Github, Twitter, Linkedin } from "lucide-react";
import { fontClass } from "@/components/editor/FontControl";

export interface ProfileCardProps {
  name: string;
  role: string;
  initials: string;
  avatarColor: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  accentColor: string;
  borderRadius: number;
  fontFamily: string;
}

export function ProfileCard(p: ProfileCardProps) {
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: p.borderRadius,
        padding: 28,
        width: 280,
        textAlign: "center",
        boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
      }}
    >
      <div
        className="w-16 h-16 rounded-full mx-auto flex items-center justify-center text-white text-[20px] font-semibold mb-3"
        style={{
          background: `linear-gradient(135deg, ${p.avatarColor}, ${p.accentColor})`,
        }}
      >
        {p.initials}
      </div>
      <h3 className="text-[16px] font-semibold mb-0.5">{p.name}</h3>
      <p className="text-[13px] opacity-60 mb-4">{p.role}</p>
      <div className="flex justify-center gap-2">
        {[Github, Twitter, Linkedin].map((Icon, i) => (
          <div
            key={i}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: `${p.accentColor}15`, color: p.accentColor }}
          >
            <Icon size={14} />
          </div>
        ))}
      </div>
    </div>
  );
}
