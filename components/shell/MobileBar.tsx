"use client";

import { Layers, SlidersHorizontal, Download } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { exportPng } from "@/lib/export";
import { getRegistry } from "@/components/ui-components/registry";
import { useState } from "react";
import { cn } from "@/lib/cn";

export function MobileBar() {
  const setMobileSheet = useAppStore((s) => s.setMobileSheet);
  const mobileSheet = useAppStore((s) => s.mobileSheet);
  const selectedId = useAppStore((s) => s.selectedComponentId);
  const exportScale = useAppStore((s) => s.exportScale);
  const canvasBg = useAppStore((s) => s.canvasBg);
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    const meta = selectedId
      ? getRegistry().find((c) => c.id === selectedId)
      : null;
    if (!meta) return;
    setExporting(true);
    const bg =
      canvasBg === "white"
        ? "#FFFFFF"
        : canvasBg === "light"
        ? "#F5F5F5"
        : canvasBg === "dark"
        ? "#1A1A1A"
        : canvasBg === "black"
        ? "#000000"
        : null;
    await exportPng({
      scale: exportScale,
      filename: `${meta.id}-uicraft.png`,
      backgroundColor: bg,
    });
    setExporting(false);
  };

  return (
    <div className="md:hidden h-14 bg-app-surface border-t border-app-border flex items-center justify-around shrink-0 z-30">
      <button
        onClick={() => setMobileSheet("library")}
        className={cn(
          "flex-1 flex flex-col items-center gap-0.5 h-full justify-center transition-colors",
          mobileSheet === "library" ? "text-app-accent" : "text-app-muted"
        )}
      >
        <Layers size={16} />
        <span className="text-[10px]">Library</span>
      </button>
      <button
        onClick={handleExport}
        disabled={exporting || !selectedId}
        className="flex flex-col items-center justify-center gap-0.5 px-4 mx-2 my-2 rounded-lg bg-app-accent text-white text-[10px] font-medium disabled:opacity-40 h-10"
      >
        <Download size={14} />
        Export
      </button>
      <button
        onClick={() => setMobileSheet("editor")}
        className={cn(
          "flex-1 flex flex-col items-center gap-0.5 h-full justify-center transition-colors",
          mobileSheet === "editor" ? "text-app-accent" : "text-app-muted"
        )}
      >
        <SlidersHorizontal size={16} />
        <span className="text-[10px]">Edit</span>
      </button>
    </div>
  );
}
