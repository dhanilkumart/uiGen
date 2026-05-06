"use client";

import React, { useMemo, useState } from "react";
import { Search, ChevronDown, Layers } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { getRegistry } from "@/components/ui-components/registry";
import { cn } from "@/lib/cn";
import type { ComponentMeta } from "@/types/component";

const CATEGORIES = [
  "All",
  "Cards",
  "Pills & Badges",
  "Buttons",
  "Inputs",
  "Avatars",
  "Stats",
  "Misc",
];

export function Sidebar({ inSheet = false }: { inSheet?: boolean }) {
  const search = useAppStore((s) => s.searchQuery);
  const setSearch = useAppStore((s) => s.setSearch);
  const activeCategory = useAppStore((s) => s.activeCategory);
  const setCategory = useAppStore((s) => s.setCategory);
  const selectedId = useAppStore((s) => s.selectedComponentId);
  const selectComponent = useAppStore((s) => s.selectComponent);
  const setMobileSheet = useAppStore((s) => s.setMobileSheet);

  const components = getRegistry();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return components.filter((c) => {
      const matchCat =
        activeCategory === "All" || c.category === activeCategory;
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.tags.some((t) => t.includes(q)) ||
        c.id.includes(q);
      return matchCat && matchSearch;
    });
  }, [components, search, activeCategory]);

  const grouped = useMemo(() => {
    const m = new Map<string, ComponentMeta[]>();
    for (const c of filtered) {
      if (!m.has(c.category)) m.set(c.category, []);
      m.get(c.category)!.push(c);
    }
    return Array.from(m.entries());
  }, [filtered]);

  return (
    <aside
      className={cn(
        "bg-app-surface border-r border-app-border flex flex-col h-full overflow-hidden",
        inSheet ? "w-full" : "w-[260px] shrink-0"
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-app-border">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[13px] font-semibold text-app-text">
            Components
          </h2>
          <span className="text-[10px] text-app-muted bg-app-elevated border border-app-border rounded-full px-2 py-0.5 font-mono">
            {components.length}
          </span>
        </div>

        <div className="relative">
          <Search
            size={13}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-app-muted"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search components..."
            className="w-full bg-app-elevated border border-app-border rounded-lg pl-8 pr-2 py-1.5 text-[12px] text-app-text placeholder:text-app-muted focus-accent"
          />
        </div>
      </div>

      {/* Category tabs */}
      <div className="border-b border-app-border overflow-x-auto">
        <div className="flex">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "shrink-0 px-3 py-2.5 text-[11px] whitespace-nowrap border-b-2 transition-colors",
                activeCategory === cat
                  ? "text-app-accent border-app-accent"
                  : "text-app-muted border-transparent hover:text-app-text"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Component list */}
      <div className="flex-1 overflow-y-auto app-scroll">
        {grouped.length === 0 && (
          <div className="p-6 text-center text-app-muted text-[12px]">
            No components match.
          </div>
        )}
        {grouped.map(([cat, items]) => (
          <CategoryGroup
            key={cat}
            category={cat}
            items={items}
            selectedId={selectedId}
            onSelect={(c) => {
              selectComponent(c.id, c.defaultProps);
              if (inSheet) setMobileSheet(null);
            }}
          />
        ))}
      </div>
    </aside>
  );
}

function CategoryGroup({
  category,
  items,
  selectedId,
  onSelect,
}: {
  category: string;
  items: ComponentMeta[];
  selectedId: string | null;
  onSelect: (c: ComponentMeta) => void;
}) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-app-border last:border-b-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-app-elevated/40 transition"
      >
        <div className="flex items-center gap-1.5">
          <ChevronDown
            size={12}
            className={cn(
              "transition-transform text-app-muted",
              open ? "" : "-rotate-90"
            )}
          />
          <span className="text-[11px] uppercase tracking-wider text-app-muted">
            {category}
          </span>
        </div>
        <span className="text-[10px] text-app-muted font-mono">
          {items.length}
        </span>
      </button>
      {open && (
        <div className="grid grid-cols-2 gap-2 p-3">
          {items.map((c) => (
            <div
              key={c.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelect(c)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(c);
                }
              }}
              className={cn(
                "group relative bg-app-bg border rounded-lg p-2 transition-all hover:border-app-accent/60 overflow-hidden cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-app-accent/60",
                selectedId === c.id
                  ? "border-app-accent ring-1 ring-app-accent/40"
                  : "border-app-border"
              )}
            >
              <Thumbnail meta={c} />
              <p className="text-[10px] text-app-text/90 mt-1.5 truncate text-left">
                {c.name}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Thumbnail({ meta }: { meta: ComponentMeta }) {
  const C = meta.component;
  const scale = meta.thumbScale ?? 0.35;
  return (
    <div className="relative w-full aspect-[4/3] rounded-md overflow-hidden bg-gradient-to-br from-app-elevated to-app-bg flex items-center justify-center">
      <div
        className="pointer-events-none origin-center"
        style={{ transform: `scale(${scale})` }}
      >
        <ErrorBoundary fallback={<Layers size={20} className="text-app-muted" />}>
          <C {...meta.defaultProps} />
        </ErrorBoundary>
      </div>
    </div>
  );
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {}
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}
