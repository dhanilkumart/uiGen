"use client";

import { X } from "lucide-react";
import { getIcon } from "@/components/editor/IconControl";
import { fontClass } from "@/components/editor/FontControl";

export interface NotificationCardProps {
  title: string;
  description: string;
  time: string;
  iconName: string;
  iconColor: string;
  iconBg: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  unread: boolean;
  dotColor: string;
  fontFamily: string;
}

export function NotificationCard(p: NotificationCardProps) {
  const Icon = getIcon(p.iconName);
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: 14,
        padding: 16,
        width: 360,
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
      }}
    >
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
        style={{ background: p.iconBg, color: p.iconColor }}
      >
        <Icon size={16} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-0.5">
          <p className="text-[13px] font-semibold leading-tight">{p.title}</p>
          {p.unread ? (
            <div
              className="w-2 h-2 rounded-full mt-1 shrink-0"
              style={{ background: p.dotColor }}
            />
          ) : (
            <button className="opacity-50 hover:opacity-100 shrink-0">
              <X size={14} />
            </button>
          )}
        </div>
        <p className="text-[12px] opacity-70 leading-relaxed mb-1">
          {p.description}
        </p>
        <p className="text-[11px] opacity-50 font-mono">{p.time}</p>
      </div>
    </div>
  );
}
