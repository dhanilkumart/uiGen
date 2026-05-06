"use client";

import { RotateCcw, X } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { getRegistry } from "@/components/ui-components/registry";
import { AccordionSection } from "@/components/editor/AccordionSection";
import { FieldRenderer } from "@/components/editor/FieldRenderer";
import { cn } from "@/lib/cn";
import type { EditorField } from "@/types/component";

export function EditorPanel({ inSheet = false }: { inSheet?: boolean }) {
  const selectedId = useAppStore((s) => s.selectedComponentId);
  const props = useAppStore((s) => s.componentProps);
  const updateProp = useAppStore((s) => s.updateProp);
  const resetProps = useAppStore((s) => s.resetProps);
  const setMobileSheet = useAppStore((s) => s.setMobileSheet);

  const meta = selectedId
    ? getRegistry().find((c) => c.id === selectedId)
    : null;

  return (
    <aside
      className={cn(
        "bg-app-surface border-l border-app-border flex flex-col overflow-hidden h-full",
        inSheet ? "w-full" : "w-[300px] shrink-0"
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-app-border flex items-center justify-between">
        <div className="min-w-0">
          <h2 className="text-[14px] font-semibold text-app-text truncate">
            {meta?.name ?? "No component"}
          </h2>
          <p className="text-[11px] text-app-muted">
            {meta?.category ?? "Select from library"}
          </p>
        </div>
        <div className="flex items-center gap-1">
          {meta && (
            <button
              onClick={() => resetProps(meta.defaultProps)}
              className="w-7 h-7 rounded-md flex items-center justify-center text-app-muted hover:text-app-text hover:bg-app-elevated transition"
              title="Reset to defaults"
            >
              <RotateCcw size={13} />
            </button>
          )}
          {inSheet && (
            <button
              onClick={() => setMobileSheet(null)}
              className="w-7 h-7 rounded-md flex items-center justify-center text-app-muted hover:text-app-text hover:bg-app-elevated transition"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto app-scroll">
        {!meta ? (
          <div className="p-6 text-center text-app-muted text-[12px]">
            Select a component to edit its properties.
          </div>
        ) : (
          <>
            {groupFields(meta.editorConfig).map(([group, fields]) => (
              <AccordionSection key={group} title={group}>
                <div className="space-y-3">
                  {fields.map((f) => {
                    if (f.showIf && !f.showIf(props)) return null;
                    return (
                      <FieldRenderer
                        key={f.key}
                        field={f}
                        value={props[f.key]}
                        onChange={(v) => updateProp(f.key, v)}
                      />
                    );
                  })}
                </div>
              </AccordionSection>
            ))}
          </>
        )}
      </div>
    </aside>
  );
}

const DEFAULT_GROUP_ORDER = [
  "Content",
  "Colors",
  "Typography",
  "Size & Spacing",
  "Border & Shadow",
  "Background",
  "Effects",
];

function groupFields(fields: EditorField[]): [string, EditorField[]][] {
  const map = new Map<string, EditorField[]>();
  for (const f of fields) {
    const g = f.group || "Content";
    if (!map.has(g)) map.set(g, []);
    map.get(g)!.push(f);
  }
  const sorted: [string, EditorField[]][] = [];
  for (const g of DEFAULT_GROUP_ORDER) {
    if (map.has(g)) sorted.push([g, map.get(g)!]);
  }
  for (const [k, v] of map.entries()) {
    if (!DEFAULT_GROUP_ORDER.includes(k)) sorted.push([k, v]);
  }
  return sorted;
}
