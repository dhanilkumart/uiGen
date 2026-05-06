"use client";

import { AlignLeft, AlignCenter, AlignRight, AlignJustify } from "lucide-react";
import { cn } from "@/lib/cn";

const OPTIONS = [
  { v: "left", Icon: AlignLeft },
  { v: "center", Icon: AlignCenter },
  { v: "right", Icon: AlignRight },
  { v: "justify", Icon: AlignJustify },
];

export function AlignControl({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-[12px] text-app-muted">{label}</label>
      <div className="flex gap-1 bg-app-elevated p-0.5 rounded-lg border border-app-border">
        {OPTIONS.map(({ v, Icon }) => (
          <button
            key={v}
            onClick={() => onChange(v)}
            className={cn(
              "flex-1 flex items-center justify-center py-1.5 rounded-md transition-colors",
              value === v
                ? "bg-app-accent text-white"
                : "text-app-muted hover:text-app-text"
            )}
          >
            <Icon size={14} />
          </button>
        ))}
      </div>
    </div>
  );
}

export function WeightControl({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  const opts = [300, 400, 500, 600, 700, 800];
  return (
    <div className="space-y-1.5">
      <label className="text-[12px] text-app-muted">{label}</label>
      <div className="flex gap-1 bg-app-elevated p-0.5 rounded-lg border border-app-border">
        {opts.map((w) => (
          <button
            key={w}
            onClick={() => onChange(w)}
            className={cn(
              "flex-1 py-1 text-[11px] rounded-md transition-colors font-mono",
              value === w
                ? "bg-app-accent text-white"
                : "text-app-muted hover:text-app-text"
            )}
          >
            {w}
          </button>
        ))}
      </div>
    </div>
  );
}
