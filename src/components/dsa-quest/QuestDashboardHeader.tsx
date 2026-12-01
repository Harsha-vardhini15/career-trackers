"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  Trophy,
  Compass,
  Code2,
  Crown,
  Sparkles,
  CheckCircle2,
  Lock,
  Lightbulb,
  ArrowRight,
} from "lucide-react";
import { DsaQuestDashboardMetrics, DsaStationProgress } from "@/types/dsa-quest";
import { cn } from "@/lib/utils";

interface QuestDashboardHeaderProps {
  metrics: DsaQuestDashboardMetrics;
  stations: DsaStationProgress[];
}

export function QuestDashboardHeader({
  metrics,
  stations,
}: QuestDashboardHeaderProps) {
  const mainStations = stations.filter((s) => !s.station.isFinalDestination);
  const dpStation = stations.find((s) => s.station.isFinalDestination);

  return (
    <div className="space-y-5">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#0f172a] via-[#111b33] to-[#0b1324] p-6 sm:p-7 shadow-xl"
      >
        {/* Subtle atmospheric glows */}
        <div className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-blue-600/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-blue-300">
              <Sparkles className="h-3.5 w-3.5 text-blue-400" />
              <span>Gamified Mastery Progression</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-slab font-bold tracking-tight text-white">
              DSA QUEST – 7 Weeks, 7 Stations
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Conquer each algorithm checkpoint in strict sequence. Achieve 100% mastery in your active station to unlock the next destination—culminating in{" "}
              <span className="text-amber-400 font-semibold">Dynamic Programming (DP)</span>.
            </p>
            <div className="pt-1">
              <Link
                href="/pattern-clues"
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/35 bg-indigo-500/15 hover:bg-indigo-500/25 px-3 py-1.5 text-xs font-semibold text-indigo-200 transition-colors"
              >
                <Lightbulb className="h-3.5 w-3.5 text-amber-400" />
                <span>Open Pattern Clues Database (20 Clues)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Current Stage Callout Card */}
          <div className="shrink-0 rounded-xl border border-slate-700/80 bg-slate-900/75 backdrop-blur-md p-4 min-w-[260px] shadow-inner">
            <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-slate-400 mb-1.5">
              <span>Current Active Stage</span>
              <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-semibold text-blue-300 border border-blue-500/30">
                Stage {metrics.currentActiveStageNumber} / 8
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-400">
                {metrics.finalDpUnlocked ? (
                  <Crown className="h-5 w-5 text-amber-400" />
                ) : (
                  <Compass className="h-5 w-5 text-blue-400" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">
                  {metrics.currentStageTitle}
                </p>
                <p className="text-[11px] text-slate-400">
                  {metrics.finalDpCompleted
                    ? "All 7 stations + Final DP conquered!"
                    : metrics.finalDpUnlocked
                    ? "Final Boss Arena unlocked!"
                    : "Complete 100% of active tasks to advance"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Segmented Quest Journey Progress Bar */}
        <div className="relative z-10 mt-6 pt-5 border-t border-slate-800/90 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-slate-300">
              Adventure Path Progress:{" "}
              <span className="font-bold text-white">{metrics.overallProgressPercentage}%</span>
            </span>
            <span className="text-[11px] text-slate-400">
              {metrics.completedStationsCount} of {metrics.totalMainStations} core stations cleared
              {metrics.finalDpUnlocked ? " • Final DP Unlocked" : " • DP Locked"}
            </span>
          </div>

          <div className="relative h-3 w-full rounded-full bg-slate-800/90 overflow-hidden border border-slate-700/60">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${metrics.overallProgressPercentage}%` }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]"
            />
          </div>

          {/* 7 Stations + Final DP Checkpoint Mini Pips */}
          <div className="grid grid-cols-8 gap-1.5 pt-1">
            {mainStations.map((st) => (
              <div
                key={st.station.id}
                className={cn(
                  "flex items-center justify-center gap-1 rounded-md px-1.5 py-1 text-[10px] font-semibold border transition-colors",
                  st.status === "completed"
                    ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                    : st.status === "active"
                    ? "bg-blue-500/15 border-blue-500/50 text-blue-300"
                    : "bg-slate-900/60 border-slate-800 text-slate-500"
                )}
                title={st.station.fullTitle}
              >
                {st.status === "completed" ? (
                  <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-400" />
                ) : st.status === "locked" ? (
                  <Lock className="h-2.5 w-2.5 shrink-0" />
                ) : null}
                <span className="truncate">W{st.station.stageNumber}</span>
              </div>
            ))}
            <div
              className={cn(
                "flex items-center justify-center gap-1 rounded-md px-1.5 py-1 text-[10px] font-semibold border transition-colors",
                dpStation?.status === "completed"
                  ? "bg-amber-500/20 border-amber-400/50 text-amber-300"
                  : dpStation?.isUnlocked
                  ? "bg-amber-500/15 border-amber-500/40 text-amber-300"
                  : "bg-slate-900/60 border-slate-800 text-slate-500"
              )}
              title="FINAL DESTINATION – Dynamic Programming (DP)"
            >
              <Crown className="h-3 w-3 shrink-0" />
              <span>DP</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 4 Dynamic KPI Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-medium">DSA Progress</span>
            <Image
              src="/compass.png"
              alt="DSA Progress"
              width={26}
              height={26}
              className="w-6 h-6 object-contain drop-shadow-[0_2px_6px_rgba(234,179,8,0.4)]"
            />
          </div>
          <div>
            <div className="text-3xl font-condensed font-bold text-slate-900 dark:text-white tracking-tight">
              {metrics.overallProgressPercentage}%
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Core curriculum mastery
            </p>
          </div>
        </div>

        <div className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-medium">Stations Completed</span>
            <Trophy className="h-5 w-5 text-emerald-500" />
          </div>
          <div>
            <div className="text-3xl font-condensed font-bold text-slate-900 dark:text-white tracking-tight">
              {metrics.completedStationsCount} / {metrics.totalMainStations}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {metrics.finalDpUnlocked ? "DP Destination Unlocked!" : `${7 - metrics.completedStationsCount} stations to Final DP`}
            </p>
          </div>
        </div>

        <div className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-medium">Problems Solved</span>
            <Code2 className="h-5 w-5 text-blue-500" />
          </div>
          <div>
            <div className="text-3xl font-condensed font-bold text-slate-900 dark:text-white tracking-tight">
              {metrics.totalProblemsSolved}{" "}
              <span className="text-sm font-normal text-slate-500">
                / {metrics.totalAllProblems}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Across Easy, Medium &amp; Hard
            </p>
          </div>
        </div>

        <div className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-medium">Learning Streak</span>
            <Image
              src="/streak-flame.png"
              alt="Learning Streak"
              width={26}
              height={26}
              className="w-6 h-6 object-contain drop-shadow-[0_2px_6px_rgba(239,68,68,0.5)]"
            />
          </div>
          <div>
            <div className="text-3xl font-condensed font-bold text-slate-900 dark:text-white tracking-tight">
              {metrics.streakCount}{" "}
              <span className="text-sm font-normal text-slate-500">
                {metrics.streakCount === 1 ? "Day" : "Days"}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Active DSA quest streak
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
