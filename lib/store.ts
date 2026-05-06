"use client";

import { create } from "zustand";
import type { CanvasBg } from "@/types/component";

interface AppState {
  // Selection
  selectedComponentId: string | null;
  componentProps: Record<string, unknown>;

  // Canvas
  canvasBg: CanvasBg;
  zoom: number;

  // Export
  exportScale: 1 | 2 | 3;

  // History
  history: Record<string, unknown>[];
  historyIndex: number;

  // UI
  sidebarOpen: boolean;
  editorOpen: boolean;
  activeCategory: string;
  searchQuery: string;
  mobileSheet: "library" | "editor" | null;

  // Actions
  selectComponent: (id: string, defaults: Record<string, unknown>) => void;
  updateProp: (key: string, value: unknown) => void;
  resetProps: (defaults: Record<string, unknown>) => void;
  undo: () => void;
  setCanvasBg: (bg: CanvasBg) => void;
  setZoom: (zoom: number) => void;
  setExportScale: (scale: 1 | 2 | 3) => void;
  setSearch: (query: string) => void;
  setCategory: (cat: string) => void;
  setSidebarOpen: (open: boolean) => void;
  setEditorOpen: (open: boolean) => void;
  setMobileSheet: (sheet: "library" | "editor" | null) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  selectedComponentId: null,
  componentProps: {},
  canvasBg: "dark",
  zoom: 1,
  exportScale: 2,
  history: [],
  historyIndex: -1,
  sidebarOpen: true,
  editorOpen: true,
  activeCategory: "All",
  searchQuery: "",
  mobileSheet: null,

  selectComponent: (id, defaults) => {
    set({
      selectedComponentId: id,
      componentProps: { ...defaults },
      history: [{ ...defaults }],
      historyIndex: 0,
    });
  },

  updateProp: (key, value) => {
    const { componentProps, history, historyIndex } = get();
    const next = { ...componentProps, [key]: value };
    const trimmed = history.slice(0, historyIndex + 1);
    trimmed.push(next);
    const sliced = trimmed.slice(-20);
    set({
      componentProps: next,
      history: sliced,
      historyIndex: sliced.length - 1,
    });
  },

  resetProps: (defaults) => {
    set({
      componentProps: { ...defaults },
      history: [{ ...defaults }],
      historyIndex: 0,
    });
  },

  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex > 0) {
      const nextIndex = historyIndex - 1;
      set({
        componentProps: { ...history[nextIndex] },
        historyIndex: nextIndex,
      });
    }
  },

  setCanvasBg: (bg) => set({ canvasBg: bg }),
  setZoom: (zoom) =>
    set({ zoom: Math.max(0.5, Math.min(2, Number(zoom.toFixed(2)))) }),
  setExportScale: (scale) => set({ exportScale: scale }),
  setSearch: (q) => set({ searchQuery: q }),
  setCategory: (cat) => set({ activeCategory: cat }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setEditorOpen: (open) => set({ editorOpen: open }),
  setMobileSheet: (sheet) => set({ mobileSheet: sheet }),
}));
