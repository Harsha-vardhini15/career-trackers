"use client";

import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { AppShell } from "@/components/layout/shell";
import { useDsaQuest } from "@/components/dsa-quest/use-dsa-quest";
import { QuestDashboardHeader } from "@/components/dsa-quest/QuestDashboardHeader";
import { AdventureMap } from "@/components/dsa-quest/AdventureMap";
import { UnlockCelebrationModal } from "@/components/dsa-quest/UnlockCelebrationModal";

export default function DsaQuestPage() {
  const {
    state,
    loading,
    error,
    refetch,
    unlockEvent,
    dismissUnlockEvent,
  } = useDsaQuest();

  return (
    <AppShell>
      <div className="space-y-6 pb-8">
        {loading && !state ? (
          /* Skeleton Loading State */
          <div className="space-y-6 animate-pulse">
            <div className="h-52 rounded-2xl bg-slate-200 dark:bg-slate-800/70" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-28 rounded-xl bg-slate-200 dark:bg-slate-800/70"
                />
              ))}
            </div>
            <div className="h-96 rounded-2xl bg-slate-200 dark:bg-slate-800/60" />
          </div>
        ) : error ? (
          /* Error State */
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-8 text-center space-y-4">
            <AlertCircle className="h-10 w-10 text-red-400 mx-auto" />
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Could Not Load DSA Quest
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-300">{error}</p>
            </div>
            <button
              type="button"
              onClick={refetch}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Retry</span>
            </button>
          </div>
        ) : !state || state.stations.length === 0 ? (
          /* Empty State */
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-10 text-center space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              No DSA Quest Stations Found
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Curriculum stations could not be initialized. Please refresh.
            </p>
          </div>
        ) : (
          <>
            <QuestDashboardHeader
              metrics={state.metrics}
              stations={state.stations}
            />
            <AdventureMap stations={state.stations} />
          </>
        )}
      </div>

      <UnlockCelebrationModal event={unlockEvent} onClose={dismissUnlockEvent} />
    </AppShell>
  );
}
