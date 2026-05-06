"use client";

import { useToastStore } from "@/lib/toast";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/cn";

export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className={cn(
              "pointer-events-auto flex items-center gap-2 px-3.5 py-2.5 rounded-xl border bg-app-elevated shadow-2xl shadow-black/40 text-[12px] font-medium min-w-[220px]",
              t.type === "success" &&
                "border-app-success/40 text-app-success",
              t.type === "error" && "border-app-danger/40 text-app-danger",
              t.type === "info" && "border-app-accent/40 text-app-accent"
            )}
          >
            {t.type === "success" && <CheckCircle size={14} />}
            {t.type === "error" && <AlertCircle size={14} />}
            {t.type === "info" && <Info size={14} />}
            <span className="text-app-text">{t.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
