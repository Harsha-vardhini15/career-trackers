"use client";

import React, { Suspense, useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { QuickAddModal } from "@/components/ui/quick-add-modal";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quickAddOpen, setQuickAddOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 flex flex-col transition-colors">
      <Suspense fallback={null}>
        <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      </Suspense>

      {/* Content Area offset by sidebar width (w-64 on desktop) */}
      <div className="flex-1 flex flex-col lg:pl-64 transition-all duration-300">
        <Suspense fallback={<div className="h-16 border-b border-slate-200 dark:border-slate-800" />}>
          <Topbar
            setMobileOpen={setMobileOpen}
            onOpenQuickAdd={() => setQuickAddOpen(true)}
          />
        </Suspense>

        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto animate-fade-in">
          {children}
        </main>
      </div>

      {/* Unified Quick Add Action Modal */}
      <QuickAddModal
        isOpen={quickAddOpen}
        onClose={() => setQuickAddOpen(false)}
      />
    </div>
  );
}
