"use client";

import { toPng } from "html-to-image";
import { toast } from "./toast";

export async function exportPng({
  scale = 2,
  filename = "component-uicraft.png",
  backgroundColor,
}: {
  scale?: 1 | 2 | 3;
  filename?: string;
  backgroundColor?: string | null;
}) {
  const node = document.getElementById("export-target");
  if (!node) {
    toast.error("Nothing to export. Try selecting a component.");
    return;
  }

  try {
    const dataUrl = await toPng(node, {
      pixelRatio: scale,
      backgroundColor: backgroundColor ?? undefined,
      cacheBust: true,
      style: {
        // ensure font renders correctly
        boxShadow: "none",
      },
    });
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("PNG exported! ✓");
  } catch (err) {
    console.error(err);
    toast.error("Export failed. Try again.");
  }
}
