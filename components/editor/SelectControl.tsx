"use client";

import { cn } from "@/lib/cn";

export function SelectControl({
  label,
  value,
  options,
  onChange,
  variant = "dropdown",
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  variant?: "dropdown" | "pill";
}) {
  if (variant === "pill") {
    return (
      <div className="space-y-1.5">
        <label className="text-[12px] text-app-muted">{label}</label>
        <div className="flex gap-1 bg-app-elevated p-0.5 rounded-lg border border-app-border overflow-x-auto">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => onChange(opt)}
              className={cn(
                "flex-1 min-w-fit px-2 py-1 text-[11px] rounded-md transition-colors capitalize whitespace-nowrap",
                value === opt
                  ? "bg-app-accent text-white"
                  : "text-app-muted hover:text-app-text"
              )}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-1.5">
      <label className="text-[12px] text-app-muted">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-app-elevated border border-app-border rounded-lg px-2.5 py-1.5 text-[12px] text-app-text focus-accent"
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-app-elevated">
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
