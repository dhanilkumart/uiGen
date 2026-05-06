"use client";

import { Topbar } from "@/components/shell/Topbar";
import { Sidebar } from "@/components/shell/Sidebar";
import { EditorPanel } from "@/components/shell/EditorPanel";
import { Canvas } from "@/components/shell/Canvas";
import { Toaster } from "@/components/shell/Toaster";
import { KeyboardShortcuts } from "@/components/shell/KeyboardShortcuts";
import { MobileBar } from "@/components/shell/MobileBar";
import { MobileSheet } from "@/components/shell/MobileSheet";

export default function Home() {
  return (
    <div className="h-screen w-screen flex flex-col bg-app-bg overflow-hidden">
      <Topbar />
      <div className="flex-1 flex overflow-hidden">
        <div className="hidden md:flex">
          <Sidebar />
        </div>
        <Canvas />
        <div className="hidden md:flex">
          <EditorPanel />
        </div>
      </div>
      <MobileBar />
      <MobileSheet />
      <Toaster />
      <KeyboardShortcuts />
    </div>
  );
}
