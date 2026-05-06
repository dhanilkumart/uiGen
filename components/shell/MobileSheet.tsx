"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { Sidebar } from "./Sidebar";
import { EditorPanel } from "./EditorPanel";

export function MobileSheet() {
  const sheet = useAppStore((s) => s.mobileSheet);
  const setSheet = useAppStore((s) => s.setMobileSheet);

  return (
    <AnimatePresence>
      {sheet && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 bg-black/60 z-40"
            onClick={() => setSheet(null)}
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="md:hidden fixed left-0 right-0 bottom-0 bg-app-surface rounded-t-2xl z-50 overflow-hidden border-t border-app-border"
            style={{ height: sheet === "editor" ? "80vh" : "70vh" }}
          >
            <div className="w-full pt-2 pb-1 flex justify-center">
              <div className="w-10 h-1 rounded-full bg-app-border" />
            </div>
            {sheet === "library" ? (
              <Sidebar inSheet />
            ) : (
              <EditorPanel inSheet />
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
