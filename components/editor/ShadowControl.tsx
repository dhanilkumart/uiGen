"use client";

import { cn } from "@/lib/cn";

export const SHADOW_PRESETS: Record<string, string> = {
  None: "none",
  Soft: "0 4px 20px rgba(0,0,0,0.08)",
  Medium: "0 8px 30px rgba(0,0,0,0.15)",
  Hard: "0 12px 40px rgba(0,0,0,0.3)",
  Colored: "0 12px 40px rgba(99,102,241,0.35)",
};

export function ShadowControl({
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
      <div className="grid grid-cols-5 gap-1">
        {Object.entries(SHADOW_PRESETS).map(([name, sh]) => (
          <button
            key={name}
            onClick={() => onChange(sh)}
            className={cn(
              "py-1.5 text-[10px] rounded-md transition-colors border",
              value === sh
                ? "bg-app-accent/10 border-app-accent text-app-text"
                : "bg-app-elevated border-app-border text-app-muted hover:text-app-text"
            )}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
