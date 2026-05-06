"use client";

import { useEffect, useRef, useState } from "react";
import { HexAlphaColorPicker } from "react-colorful";
import { cn } from "@/lib/cn";

const PRESETS = [
  "#FFFFFF",
  "#000000",
  "#0F172A",
  "#475569",
  "#94A3B8",
  "#6366F1",
  "#22C55E",
  "#F43F5E",
  "#F59E0B",
];

export function ColorPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-[12px] text-app-muted">{label}</label>
      </div>
      <div ref={ref} className="relative flex items-center gap-2">
        <button
          onClick={() => setOpen((o) => !o)}
          className="w-7 h-7 rounded-full border border-app-border shrink-0 ring-offset-2 ring-offset-app-surface hover:ring-2 hover:ring-app-accent/40 transition-all"
          style={{ background: value }}
          aria-label={`Edit ${label}`}
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 min-w-0 bg-app-elevated border border-app-border rounded-lg px-2.5 py-1.5 text-[12px] text-app-text font-mono focus-accent"
        />
        {open && (
          <div className="absolute z-50 top-9 left-0 bg-app-elevated border border-app-border rounded-xl p-3 shadow-2xl shadow-black/50 w-[220px]">
            <HexAlphaColorPicker color={value} onChange={onChange} />
            <div className="grid grid-cols-9 gap-1 mt-3">
              {PRESETS.map((c) => (
                <button
                  key={c}
                  onClick={() => onChange(c)}
                  className={cn(
                    "w-5 h-5 rounded-full border border-app-border",
                    value.toLowerCase() === c.toLowerCase() &&
                      "ring-2 ring-app-accent"
                  )}
                  style={{ background: c }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
