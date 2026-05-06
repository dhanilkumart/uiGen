"use client";

import {
  CheckCircle,
  AlertTriangle,
  XCircle,
  Info,
  X,
} from "lucide-react";
import { fontClass } from "@/components/editor/FontControl";

export interface AlertCardProps {
  type: string;
  message: string;
  showDismiss: boolean;
  bgColor: string;
  textColor: string;
  borderColor: string;
  fontFamily: string;
}

const TYPE_MAP: Record<
  string,
  { icon: typeof CheckCircle; color: string; label: string; bg: string }
> = {
  success: {
    icon: CheckCircle,
    color: "#16a34a",
    label: "Success",
    bg: "rgba(34,197,94,0.08)",
  },
  warning: {
    icon: AlertTriangle,
    color: "#d97706",
    label: "Warning",
    bg: "rgba(245,158,11,0.08)",
  },
  error: {
    icon: XCircle,
    color: "#dc2626",
    label: "Error",
    bg: "rgba(239,68,68,0.08)",
  },
  info: {
    icon: Info,
    color: "#2563eb",
    label: "Info",
    bg: "rgba(59,130,246,0.08)",
  },
};

export function AlertCard(p: AlertCardProps) {
  const t = TYPE_MAP[p.type] ?? TYPE_MAP.info;
  const Icon = t.icon;
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor || t.bg,
        color: p.textColor,
        border: `1px solid ${p.borderColor || t.color + "40"}`,
        borderLeft: `4px solid ${t.color}`,
        borderRadius: 12,
        padding: 14,
        width: 380,
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
      }}
    >
      <Icon size={18} style={{ color: t.color }} className="shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        <p
          className="text-[13px] font-semibold mb-0.5"
          style={{ color: t.color }}
        >
          {t.label}
        </p>
        <p className="text-[13px] opacity-80 leading-snug">{p.message}</p>
      </div>
      {p.showDismiss && (
        <button className="opacity-50 hover:opacity-100 shrink-0">
          <X size={14} />
        </button>
      )}
    </div>
  );
}
