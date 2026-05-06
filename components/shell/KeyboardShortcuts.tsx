"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { getRegistry } from "@/components/ui-components/registry";
import { exportPng } from "@/lib/export";
import { copyComponentCss } from "@/lib/clipboard";

export function KeyboardShortcuts() {
  const undo = useAppStore((s) => s.undo);
  const resetProps = useAppStore((s) => s.resetProps);
  const selectedId = useAppStore((s) => s.selectedComponentId);
  const selectComponent = useAppStore((s) => s.selectComponent);
  const exportScale = useAppStore((s) => s.exportScale);
  const canvasBg = useAppStore((s) => s.canvasBg);

  useEffect(() => {
    const handler = async (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        if (!(e.metaKey || e.ctrlKey)) return;
      }

      const registry = getRegistry();
      const meta = selectedId
        ? registry.find((c) => c.id === selectedId)
        : null;
      const idx = meta ? registry.findIndex((c) => c.id === meta.id) : -1;

      const cmd = e.metaKey || e.ctrlKey;

      if (cmd && e.key.toLowerCase() === "e") {
        e.preventDefault();
        if (!meta) return;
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
      } else if (cmd && e.key.toLowerCase() === "c" && !e.shiftKey) {
        if (window.getSelection()?.toString()) return;
        if (!meta) return;
        e.preventDefault();
        await copyComponentCss(meta.name);
      } else if (cmd && e.key.toLowerCase() === "z") {
        e.preventDefault();
        undo();
      } else if (e.key.toLowerCase() === "r" && !cmd) {
        if (meta) {
          e.preventDefault();
          resetProps(meta.defaultProps);
        }
      } else if (e.key === "[" && !cmd) {
        if (idx > 0) {
          const prev = registry[idx - 1];
          selectComponent(prev.id, prev.defaultProps);
        }
      } else if (e.key === "]" && !cmd) {
        if (idx >= 0 && idx < registry.length - 1) {
          const next = registry[idx + 1];
          selectComponent(next.id, next.defaultProps);
        }
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [
    undo,
    resetProps,
    selectedId,
    selectComponent,
    exportScale,
    canvasBg,
  ]);

  return null;
}
