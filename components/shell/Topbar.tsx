"use client";

import {
  Code as CodeIcon,
  Download,
  Minus,
  Plus,
  HelpCircle,
  Loader2,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAppStore } from "@/lib/store";
import { exportPng } from "@/lib/export";
import { copyComponentCss } from "@/lib/clipboard";
import { cn } from "@/lib/cn";
import { getRegistry } from "@/components/ui-components/registry";
import { CanvasBgPicker } from "./CanvasBgPicker";

export function Topbar() {
  const zoom = useAppStore((s) => s.zoom);
  const setZoom = useAppStore((s) => s.setZoom);
  const exportScale = useAppStore((s) => s.exportScale);
  const setExportScale = useAppStore((s) => s.setExportScale);
  const selectedId = useAppStore((s) => s.selectedComponentId);
  const canvasBg = useAppStore((s) => s.canvasBg);

  const [exporting, setExporting] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const meta = selectedId
    ? getRegistry().find((c) => c.id === selectedId)
    : null;

  const handleExport = async () => {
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

  const handleCopy = async () => {
    if (!meta) return;
    await copyComponentCss(meta.name);
  };

  useEffect(() => {
    if (!showHelp) return;
    const close = () => setShowHelp(false);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [showHelp]);

  return (
    <header className="h-14 bg-app-bg border-b border-app-border flex items-center px-4 gap-4 shrink-0 z-30">
      {/* Logo */}
      <div className="flex items-center gap-2 min-w-fit">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-app-accent to-app-accentHover flex items-center justify-center shadow-lg shadow-app-accent/30">
          <Sparkles size={14} className="text-white" />
        </div>
        <span className="text-[15px] font-semibold tracking-tight text-app-text">
          UIcraft
        </span>
      </div>

      {/* Center - Canvas BG picker (hidden on small) */}
      <div className="hidden md:flex flex-1 justify-center">
        <CanvasBgPicker />
      </div>

      <div className="md:hidden flex-1" />

      {/* Right controls */}
      <div className="flex items-center gap-2 min-w-fit">
        {/* Zoom */}
        <div className="hidden lg:flex items-center gap-1 bg-app-elevated border border-app-border rounded-lg p-0.5">
          <button
            onClick={() => setZoom(zoom - 0.1)}
            className="w-6 h-6 rounded-md flex items-center justify-center text-app-muted hover:text-app-text hover:bg-app-border transition"
          >
            <Minus size={12} />
          </button>
          <button
            onDoubleClick={() => setZoom(1)}
            className="text-[11px] text-app-text font-mono w-10 text-center select-none"
            title="Double-click to reset"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            onClick={() => setZoom(zoom + 0.1)}
            className="w-6 h-6 rounded-md flex items-center justify-center text-app-muted hover:text-app-text hover:bg-app-border transition"
          >
            <Plus size={12} />
          </button>
        </div>

        <div className="hidden lg:block w-px h-6 bg-app-border" />

        <button
          onClick={handleCopy}
          className="hidden sm:flex items-center gap-1.5 h-8 px-3 text-[12px] text-app-text border border-app-border bg-app-surface hover:bg-app-elevated rounded-lg transition"
        >
          <CodeIcon size={13} />
          Copy CSS
        </button>

        <button
          onClick={handleExport}
          disabled={exporting || !meta}
          className="flex items-center gap-1.5 h-8 px-3 text-[12px] font-medium text-white bg-app-accent hover:bg-app-accentHover disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition shadow-lg shadow-app-accent/20"
        >
          {exporting ? (
            <Loader2 size={13} className="animate-spin" />
          ) : (
            <Download size={13} />
          )}
          {exporting ? "Exporting..." : "Export PNG"}
        </button>

        {/* Scale selector */}
        <div className="hidden md:flex items-center bg-app-elevated border border-app-border rounded-lg p-0.5">
          {([1, 2, 3] as const).map((s) => (
            <button
              key={s}
              onClick={() => setExportScale(s)}
              className={cn(
                "px-2 py-1 text-[10px] font-mono rounded-md transition-colors",
                exportScale === s
                  ? "bg-app-accent text-white"
                  : "text-app-muted hover:text-app-text"
              )}
            >
              {s}x
            </button>
          ))}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowHelp((h) => !h);
          }}
          className="relative w-8 h-8 rounded-lg text-app-muted hover:text-app-text hover:bg-app-elevated transition flex items-center justify-center"
        >
          <HelpCircle size={14} />
          {showHelp && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-9 w-64 bg-app-elevated border border-app-border rounded-xl p-3 shadow-2xl shadow-black/50 text-left z-40"
            >
              <p className="text-[11px] uppercase tracking-wider text-app-muted mb-2">
                Shortcuts
              </p>
              <ul className="space-y-1.5 text-[12px] text-app-text">
                <Shortcut keys="⌘ E" label="Export PNG" />
                <Shortcut keys="⌘ C" label="Copy CSS" />
                <Shortcut keys="⌘ Z" label="Undo" />
                <Shortcut keys="R" label="Reset to defaults" />
                <Shortcut keys="[ / ]" label="Prev / next component" />
              </ul>
            </div>
          )}
        </button>
      </div>
    </header>
  );
}

function Shortcut({ keys, label }: { keys: string; label: string }) {
  return (
    <li className="flex items-center justify-between">
      <span className="text-app-muted">{label}</span>
      <kbd className="font-mono text-[10px] bg-app-bg border border-app-border rounded px-1.5 py-0.5">
        {keys}
      </kbd>
    </li>
  );
}
