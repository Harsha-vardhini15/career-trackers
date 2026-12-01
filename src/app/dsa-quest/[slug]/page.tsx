"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";
import { AppShell } from "@/components/layout/shell";
import { useDsaQuest } from "@/components/dsa-quest/use-dsa-quest";
import { StationDetailView } from "@/components/dsa-quest/StationDetailView";
import { UnlockCelebrationModal } from "@/components/dsa-quest/UnlockCelebrationModal";

function StationPageSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-8 w-44 rounded-lg bg-slate-200 dark:bg-slate-800/70" />
      <div className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800/70" />
      <div className="h-64 rounded-2xl bg-slate-200 dark:bg-slate-800/60" />
    </div>
  );
}

function StationPageContent() {
  const params = useParams<{ slug: string }>();
  const slug = typeof params?.slug === "string" ? params.slug : "";

  const {
    state,
    loading,
    error,
    mutatingKey,
    actionError,
    clearActionError,
    unlockEvent,
    dismissUnlockEvent,
    refetch,
    toggleItem,
    completeStation,
  } = useDsaQuest();

  const stationProgress = state?.stations.find((s) => s.station.slug === slug);

  return (
    <>
      {loading && !state ? (
        <StationPageSkeleton />
      ) : error ? (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-8 text-center space-y-4">
          <AlertCircle className="h-10 w-10 text-red-400 mx-auto" />
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Failed to Load Station
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-300">{error}</p>
          </div>
          <button
            type="button"
            onClick={refetch}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Retry</span>
          </button>
        </div>
      ) : !state || !stationProgress ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-10 text-center space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Station Not Found
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            The requested DSA Quest station does not exist.
          </p>
          <Link
            href="/dsa-quest"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Adventure Map</span>
          </Link>
        </div>
      ) : (
        <StationDetailView
          progress={stationProgress}
          allStations={state.stations}
          mutatingKey={mutatingKey}
          actionError={actionError}
          onClearError={clearActionError}
          onToggleItem={toggleItem}
          onCompleteStation={completeStation}
        />
      )}

      <UnlockCelebrationModal event={unlockEvent} onClose={dismissUnlockEvent} />
    </>
  );
}

export default function DsaQuestStationPage() {
  return (
    <AppShell>
      <Suspense fallback={<StationPageSkeleton />}>
        <StationPageContent />
      </Suspense>
    </AppShell>
  );
}
