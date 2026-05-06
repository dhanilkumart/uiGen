"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Grid, ArrowRight } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { getRegistry } from "@/components/ui-components/registry";
import { cn } from "@/lib/cn";

export function Canvas() {
  const selectedId = useAppStore((s) => s.selectedComponentId);
  const componentProps = useAppStore((s) => s.componentProps);
  const canvasBg = useAppStore((s) => s.canvasBg);
  const zoom = useAppStore((s) => s.zoom);
  const setZoom = useAppStore((s) => s.setZoom);
  const setMobileSheet = useAppStore((s) => s.setMobileSheet);

  const meta = selectedId
    ? getRegistry().find((c) => c.id === selectedId)
    : null;

  const targetRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState<{ w: number; h: number } | null>(
    null
  );

  // measure component
  useEffect(() => {
    if (!targetRef.current) return;
    const obs = new ResizeObserver((entries) => {
      for (const e of entries) {
        const r = e.target.getBoundingClientRect();
        setDimensions({ w: Math.round(r.width), h: Math.round(r.height) });
      }
    });
    const child = targetRef.current.firstElementChild;
    if (child) obs.observe(child);
    return () => obs.disconnect();
  }, [selectedId, componentProps]);

  // ctrl+scroll zoom
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        setZoom(zoom + (e.deltaY < 0 ? 0.05 : -0.05));
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoom, setZoom]);

  const bgClass = cn(
    canvasBg === "white" && "bg-white",
    canvasBg === "light" && "bg-neutral-200",
    canvasBg === "dark" && "bg-neutral-800",
    canvasBg === "black" && "bg-black",
    canvasBg === "gradient" &&
      "bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-pink-500",
    canvasBg === "transparent" && "checker-bg"
  );

  const C = meta?.component;

  return (
    <div
      ref={containerRef}
      className={cn(
        "flex-1 relative overflow-hidden flex items-center justify-center transition-colors",
        bgClass
      )}
    >
      <AnimatePresence mode="wait">
        {meta && C ? (
          <motion.div
            key={selectedId}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: zoom }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4 p-12"
            onDoubleClick={() => setMobileSheet("editor")}
          >
            <div
              id="export-target"
              ref={targetRef}
              style={{ background: "transparent", display: "inline-block" }}
            >
              <C {...componentProps} />
            </div>

            <div className="flex flex-col items-center gap-1 mt-4">
              <p
                className={cn(
                  "text-[12px] font-medium",
                  canvasBg === "white" || canvasBg === "light"
                    ? "text-neutral-700"
                    : "text-white/80"
                )}
              >
                {meta.name}
              </p>
              {dimensions && (
                <p
                  className={cn(
                    "text-[11px] font-mono",
                    canvasBg === "white" || canvasBg === "light"
                      ? "text-neutral-500"
                      : "text-white/50"
                  )}
                >
                  {dimensions.w} × {dimensions.h}px
                </p>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-3 text-center max-w-sm px-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-app-elevated/60 border border-app-border flex items-center justify-center">
              <Grid size={28} className="text-app-muted" />
            </div>
            <h3 className="text-[16px] font-semibold text-app-text">
              Select a component to get started
            </h3>
            <p className="text-[12px] text-app-muted">
              Pick from 51 fully customizable components in the library, then
              tweak colors, fonts, and effects in the right panel.
            </p>
            <button
              onClick={() => setMobileSheet("library")}
              className="md:hidden mt-2 flex items-center gap-1.5 text-[12px] text-app-accent hover:underline"
            >
              Browse the library <ArrowRight size={12} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
