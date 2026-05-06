"use client";

import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/cn";
import type { CanvasBg } from "@/types/component";

const SWATCHES: { id: CanvasBg; bg: string; label: string }[] = [
  { id: "white", bg: "#FFFFFF", label: "White" },
  { id: "light", bg: "#E5E5E5", label: "Light" },
  { id: "dark", bg: "#2A2A2A", label: "Dark" },
  { id: "black", bg: "#000000", label: "Black" },
  {
    id: "gradient",
    bg: "linear-gradient(135deg,#6366F1 0%, #A855F7 50%, #EC4899 100%)",
    label: "Gradient",
  },
  { id: "transparent", bg: "transparent", label: "Transparent" },
];

export function CanvasBgPicker() {
  const canvasBg = useAppStore((s) => s.canvasBg);
  const setCanvasBg = useAppStore((s) => s.setCanvasBg);
  return (
    <div className="flex items-center gap-1.5 bg-app-elevated border border-app-border rounded-full p-1">
      {SWATCHES.map((s) => (
        <button
          key={s.id}
          onClick={() => setCanvasBg(s.id)}
          title={s.label}
          className={cn(
            "w-6 h-6 rounded-full border border-app-border transition-all relative",
            canvasBg === s.id &&
              "ring-2 ring-app-accent ring-offset-2 ring-offset-app-elevated",
            s.id === "transparent" && "checker-bg"
          )}
          style={{
            background:
              s.id === "transparent" ? undefined : s.bg,
          }}
        />
      ))}
    </div>
  );
}
