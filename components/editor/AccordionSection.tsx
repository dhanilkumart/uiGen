"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export function AccordionSection({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-app-border last:border-b-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-3 px-4 text-app-text/90 hover:text-app-text transition-colors text-[13px] font-medium"
      >
        <span className="uppercase tracking-wider text-[11px] text-app-muted">
          {title}
        </span>
        <ChevronDown
          size={14}
          className={cn(
            "transition-transform text-app-muted",
            open ? "rotate-0" : "-rotate-90"
          )}
        />
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-3 animate-fade-in">{children}</div>
      )}
    </div>
  );
}
