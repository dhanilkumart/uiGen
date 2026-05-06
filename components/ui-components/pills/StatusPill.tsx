"use client";

import {
  CheckCircle,
  Loader2,
  XCircle,
  Clock,
  ArrowRight,
} from "lucide-react";
import { fontClass } from "@/components/editor/FontControl";

const PRESETS: Record<
  string,
  { icon: typeof CheckCircle; color: string; label: string; bg: string }
> = {
  completed: {
    icon: CheckCircle,
    color: "#16a34a",
    label: "Completed",
    bg: "rgba(34,197,94,0.12)",
  },
  inprogress: {
    icon: Loader2,
    color: "#d97706",
    label: "In Progress",
    bg: "rgba(245,158,11,0.12)",
  },
  failed: {
    icon: XCircle,
    color: "#dc2626",
    label: "Failed",
    bg: "rgba(239,68,68,0.12)",
  },
  pending: {
    icon: Clock,
    color: "#64748b",
    label: "Pending",
    bg: "rgba(100,116,139,0.12)",
  },
  inreview: {
    icon: ArrowRight,
    color: "#2563eb",
    label: "In Review",
    bg: "rgba(59,130,246,0.12)",
  },
};

export interface StatusPillProps {
  status: string;
  fontFamily: string;
  fontSize: number;
}

export function StatusPill(p: StatusPillProps) {
  const t = PRESETS[p.status] ?? PRESETS.completed;
  const Icon = t.icon;
  return (
    <span
      className={fontClass(p.fontFamily)}
      style={{
        background: t.bg,
        color: t.color,
        padding: "6px 12px",
        borderRadius: 999,
        fontSize: p.fontSize,
        fontWeight: 600,
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        lineHeight: 1.2,
      }}
    >
      <Icon size={p.fontSize} />
      {t.label}
    </span>
  );
}
