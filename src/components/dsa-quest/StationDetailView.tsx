"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Crown,
  Lightbulb,
  Lock,
  Layers,
  ShieldAlert,
  Sparkles,
  Trophy,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { DifficultyLevel, DsaStationId, DsaStationProgress } from "@/types/dsa-quest";
import { getNextStation, getStationById } from "@/lib/dsa-quest-curriculum";
import { cn } from "@/lib/utils";

interface StationDetailViewProps {
  progress: DsaStationProgress;
  allStations: DsaStationProgress[];
  mutatingKey: string | null;
  actionError: string | null;
  onClearError: () => void;
  onToggleItem: (
    stationId: DsaStationId,
    itemId: string,
    itemType: "concept" | "problem",
    completed: boolean
  ) => Promise<boolean>;
  onCompleteStation: (stationId: DsaStationId) => Promise<boolean>;
}

const difficultyStyles: Record<DifficultyLevel, string> = {
  Easy: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30",
  Medium: "bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30",
  Hard: "bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/30",
};

export function StationDetailView({
  progress,
  allStations,
  mutatingKey,
  actionError,
  onClearError,
  onToggleItem,
  onCompleteStation,
}: StationDetailViewProps) {
  const { station, isUnlocked, isCompleted } = progress;
  const [difficultyFilter, setDifficultyFilter] = useState<"All" | DifficultyLevel>("All");
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});

  const completedConceptSet = useMemo(
    () => new Set(progress.completedConceptIds),
    [progress.completedConceptIds]
  );
  const completedProblemSet = useMemo(
    () => new Set(progress.completedProblemIds),
    [progress.completedProblemIds]
  );

  const filteredProblems = useMemo(() => {
    if (difficultyFilter === "All") return station.problems;
    return station.problems.filter((p) => p.difficulty === difficultyFilter);
  }, [station.problems, difficultyFilter]);

  const difficultyCounts = useMemo(() => {
    return {
      All: station.problems.length,
      Easy: station.problems.filter((p) => p.difficulty === "Easy").length,
      Medium: station.problems.filter((p) => p.difficulty === "Medium").length,
      Hard: station.problems.filter((p) => p.difficulty === "Hard").length,
    };
  }, [station.problems]);

  const nextStation = getNextStation(station.id);
  const nextProgress = nextStation
    ? allStations.find((s) => s.station.id === nextStation.id)
    : undefined;

  const activeStage = allStations.find((s) => s.status === "active");

  // Locked Station Guard Screen
  if (!isUnlocked) {
    const prereq = station.prerequisiteStationId
      ? getStationById(station.prerequisiteStationId)
      : null;

    return (
      <div className="max-w-2xl mx-auto py-8">
        <div className="mb-5">
          <Link
            href="/dsa-quest"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-blue-500 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Adventure Map</span>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-8 text-center space-y-5 shadow-lg"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 text-slate-500">
            <Lock className="h-7 w-7" />
          </div>

          <div className="space-y-2">
            <span className="inline-block rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {station.weekLabel} • Locked Stage
            </span>
            <h1 className="text-2xl font-slab font-bold text-slate-900 dark:text-white">
              {station.fullTitle}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              {station.isFinalDestination
                ? "Dynamic Programming (DP) is the Final Destination. Complete all 7 stations (Weeks 1–7) at 100% to unlock this stage."
                : prereq
                ? `Sequential progression is enforced. Reach 100% completion in ${prereq.fullTitle} to unlock this station.`
                : "Complete the previous prerequisite station to unlock."}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/dsa-quest"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to Adventure Map</span>
            </Link>
            {activeStage && (
              <Link
                href={`/dsa-quest/${activeStage.station.slug}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 shadow-md shadow-blue-500/20 transition-all"
              >
                <span>Go to Active Stage ({activeStage.station.weekLabel})</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  const remainingMandatory = progress.totalMandatory - progress.mandatoryCompleted;

  return (
    <div className="space-y-6 pb-10">
      {/* Top Breadcrumb & Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/dsa-quest"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-blue-500/50 hover:text-blue-500 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Adventure Map</span>
        </Link>

        {nextProgress?.isUnlocked && nextStation && (
          <Link
            href={`/dsa-quest/${nextStation.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors"
          >
            <span>Next Unlocked: {nextStation.weekLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      {/* Inline Action Error Banner */}
      {actionError && (
        <div
          className="flex items-center justify-between gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-300"
          role="alert"
        >
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-rose-400 shrink-0" />
            <span>{actionError}</span>
          </div>
          <button
            type="button"
            onClick={onClearError}
            className="font-semibold hover:text-white"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Station Hero Header + Progress Tracker */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "relative overflow-hidden rounded-2xl border p-6 sm:p-7 shadow-lg",
          station.isFinalDestination
            ? "border-amber-400/50 bg-gradient-to-br from-[#1b1528] via-[#111827] to-[#1a160f]"
            : isCompleted
            ? "border-emerald-500/40 bg-gradient-to-br from-[#0e1f1c] via-[#111827] to-[#0f172a]"
            : "border-blue-500/30 bg-gradient-to-br from-[#0f172a] via-[#111b33] to-[#0b1324]"
        )}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider border",
                  station.isFinalDestination
                    ? "bg-amber-500/15 border-amber-400/40 text-amber-300"
                    : "bg-blue-500/15 border-blue-400/30 text-blue-300"
                )}
              >
                {station.isFinalDestination ? (
                  <Crown className="h-3.5 w-3.5 text-amber-400" />
                ) : (
                  <Compass className="h-3.5 w-3.5 text-blue-400" />
                )}
                <span>
                  {station.isFinalDestination
                    ? "Final Destination"
                    : `${station.weekLabel} • Station ${station.stageNumber} of 7`}
                </span>
              </span>

              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                  isCompleted
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                    : "bg-blue-600/25 text-blue-200 border border-blue-500/30"
                )}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Station Completed</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                    <span>Active Quest</span>
                  </>
                )}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-slab font-bold text-white">
              {station.fullTitle}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">{station.subtitle}</p>
          </div>

          {/* Station Completion Control & Breakdown */}
          <div className="shrink-0 rounded-xl border border-slate-700/80 bg-slate-900/80 backdrop-blur-md p-4 min-w-[270px] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-300">Station Progress</span>
              <span
                className={cn(
                  "text-lg font-condensed font-bold",
                  isCompleted ? "text-emerald-400" : "text-blue-400"
                )}
              >
                {progress.completionPercentage}%
              </span>
            </div>

            <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress.completionPercentage}%` }}
                transition={{ duration: 0.4 }}
                className={cn(
                  "h-full rounded-full",
                  isCompleted
                    ? "bg-emerald-500"
                    : station.isFinalDestination
                    ? "bg-gradient-to-r from-amber-500 to-emerald-400"
                    : "bg-gradient-to-r from-blue-600 to-cyan-400"
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400">
              <div className="rounded-lg bg-slate-800/70 px-2.5 py-1.5 flex items-center justify-between">
                <span>Concepts</span>
                <span className="font-semibold text-white">
                  {progress.conceptsCompleted}/{progress.totalConcepts}
                </span>
              </div>
              <div className="rounded-lg bg-slate-800/70 px-2.5 py-1.5 flex items-center justify-between">
                <span>Problems</span>
                <span className="font-semibold text-white">
                  {progress.problemsCompleted}/{progress.totalProblems}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onCompleteStation(station.id)}
              disabled={mutatingKey === `complete:${station.id}`}
              className={cn(
                "w-full flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all",
                isCompleted
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30"
                  : remainingMandatory === 0
                  ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/25"
                  : "bg-slate-800 text-slate-300 border border-slate-700 hover:border-slate-600"
              )}
            >
              {isCompleted ? (
                <>
                  <Image
                    src="/check-badge.png"
                    alt="Completed"
                    width={16}
                    height={16}
                    className="h-4 w-4 object-contain"
                  />
                  <span>Station Marked Completed</span>
                </>
              ) : remainingMandatory === 0 ? (
                <>
                  <Trophy className="h-4 w-4" />
                  <span>Mark Station as Completed</span>
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5 text-slate-400" />
                  <span>{remainingMandatory} Mandatory Tasks Left</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>

      {/* 1. Topic Overview & Key Architectural Insight */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <section className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 space-y-3 shadow-sm">
          <div className="flex items-center gap-2 text-blue-500">
            <BookOpen className="h-4 w-4" />
            <h2 className="text-base font-slab font-bold text-slate-900 dark:text-white">
              Topic Overview
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {station.overview}
          </p>
        </section>

        <section className="rounded-2xl border border-amber-500/25 bg-amber-500/5 dark:bg-amber-950/15 p-6 space-y-2.5 shadow-sm">
          <div className="flex items-center gap-2 text-amber-500">
            <Lightbulb className="h-4 w-4" />
            <h2 className="text-sm font-slab font-bold text-slate-900 dark:text-amber-200">
              Mastery Mental Model
            </h2>
          </div>
          <p className="text-xs text-slate-600 dark:text-amber-100/80 leading-relaxed">
            {station.keyInsight}
          </p>
        </section>
      </div>

      {/* 2. Concepts to Learn (Mandatory Tasks) */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 space-y-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-emerald-500" />
            <h2 className="text-base font-slab font-bold text-slate-900 dark:text-white">
              Concepts to Learn
            </h2>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {progress.conceptsCompleted} / {progress.totalConcepts} Completed
            </span>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Mandatory learning checkpoints
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {station.concepts.map((concept) => {
            const done = completedConceptSet.has(concept.id);
            const busy = mutatingKey === `${station.id}:${concept.id}`;

            return (
              <div
                key={concept.id}
                className={cn(
                  "rounded-xl border p-4 transition-all flex flex-col justify-between gap-3",
                  done
                    ? "border-emerald-500/40 bg-emerald-500/5 dark:bg-emerald-950/15"
                    : "border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 hover:border-blue-500/40"
                )}
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => onToggleItem(station.id, concept.id, "concept", !done)}
                    className={cn(
                      "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors",
                      done
                        ? "bg-emerald-500 border-emerald-500 text-white"
                        : "border-slate-300 dark:border-slate-600 hover:border-blue-500 bg-white dark:bg-slate-950",
                      busy && "opacity-50"
                    )}
                    aria-label={`Mark concept ${concept.title} as ${done ? "incomplete" : "completed"}`}
                  >
                    {done && <Check className="h-4 w-4" strokeWidth={3} />}
                  </button>

                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={cn(
                          "text-sm font-semibold leading-snug",
                          done
                            ? "text-emerald-700 dark:text-emerald-300"
                            : "text-slate-900 dark:text-white"
                        )}
                      >
                        {concept.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {concept.description}
                    </p>
                    <div className="rounded-lg bg-slate-200/60 dark:bg-slate-800/70 px-2.5 py-1.5 text-[11px] text-slate-700 dark:text-slate-300">
                      <strong className="text-blue-600 dark:text-blue-400">Key Takeaway:</strong>{" "}
                      {concept.keyTakeaway}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 dark:border-slate-800/70 text-[11px]">
                  <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                    <Clock className="h-3 w-3" />
                    ~{concept.estimatedMinutes} min study
                  </span>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => onToggleItem(station.id, concept.id, "concept", !done)}
                    className={cn(
                      "font-semibold transition-colors",
                      done
                        ? "text-emerald-500 hover:text-emerald-400"
                        : "text-blue-500 hover:text-blue-400"
                    )}
                  >
                    {busy ? "Saving..." : done ? "Completed ✓" : "Mark Completed"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Important Patterns */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-purple-500" />
            <h2 className="text-base font-slab font-bold text-slate-900 dark:text-white">
              Important Patterns
            </h2>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Core algorithmic templates for {station.topicName}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {station.patterns.map((pattern) => (
            <div
              key={pattern.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-4 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {pattern.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  <strong className="text-slate-800 dark:text-slate-200">When to use:</strong>{" "}
                  {pattern.whenToUse}
                </p>
                <div className="rounded-lg bg-slate-900 text-slate-200 p-2.5 font-mono text-[11px] leading-relaxed border border-slate-800">
                  {pattern.templateIdea}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-[10px] font-mono">
                <span className="rounded bg-blue-500/15 text-blue-600 dark:text-blue-300 px-2 py-0.5 font-semibold">
                  Time: {pattern.timeComplexity}
                </span>
                <span className="rounded bg-purple-500/15 text-purple-600 dark:text-purple-300 px-2 py-0.5 font-semibold">
                  Space: {pattern.spaceComplexity}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Practice Problems with Difficulty Filter (Easy, Medium, Hard) */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-blue-500" />
            <h2 className="text-base font-slab font-bold text-slate-900 dark:text-white">
              Practice Problems
            </h2>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {progress.problemsCompleted} / {progress.totalProblems} Solved
            </span>
          </div>

          {/* Difficulty Filter Tabs */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-xs font-medium">
            {(["All", "Easy", "Medium", "Hard"] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setDifficultyFilter(lvl)}
                className={cn(
                  "px-2.5 py-1 rounded-md transition-colors",
                  difficultyFilter === lvl
                    ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                )}
              >
                {lvl} ({difficultyCounts[lvl]})
              </button>
            ))}
          </div>
        </div>

        {filteredProblems.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
            No {difficultyFilter} problems in this station. Switch filter to view all problems.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredProblems.map((prob, idx) => {
              const solved = completedProblemSet.has(prob.id);
              const busy = mutatingKey === `${station.id}:${prob.id}`;
              const hintVisible = Boolean(openHints[prob.id]);

              return (
                <div
                  key={prob.id}
                  className={cn(
                    "rounded-xl border p-4 transition-all",
                    solved
                      ? "border-emerald-500/40 bg-emerald-500/5 dark:bg-emerald-950/15"
                      : "border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 hover:border-blue-500/35"
                  )}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => onToggleItem(station.id, prob.id, "problem", !solved)}
                        className={cn(
                          "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors",
                          solved
                            ? "bg-emerald-500 border-emerald-500 text-white"
                            : "border-slate-300 dark:border-slate-600 hover:border-blue-500 bg-white dark:bg-slate-950",
                          busy && "opacity-50"
                        )}
                        aria-label={`Mark problem ${prob.title} as ${solved ? "unsolved" : "solved"}`}
                      >
                        {solved && <Check className="h-4 w-4" strokeWidth={3} />}
                      </button>

                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-mono text-slate-400">
                            #{String(idx + 1).padStart(2, "0")}
                          </span>
                          <h3
                            className={cn(
                              "text-sm font-semibold",
                              solved
                                ? "line-through text-slate-500 dark:text-slate-400"
                                : "text-slate-900 dark:text-white"
                            )}
                          >
                            {prob.title}
                          </h3>
                          <span
                            className={cn(
                              "rounded-full border px-2 py-0.5 text-[10px] font-bold",
                              difficultyStyles[prob.difficulty]
                            )}
                          >
                            {prob.difficulty}
                          </span>
                          {prob.externalTag && (
                            <span className="rounded bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:text-slate-400">
                              {prob.externalTag}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                          <span>
                            Pattern: <strong className="text-slate-700 dark:text-slate-300">{prob.pattern}</strong>
                          </span>
                          <span>•</span>
                          <span className="font-mono">{prob.complexity}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 pl-9 sm:pl-0">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenHints((prev) => ({ ...prev, [prob.id]: !prev[prob.id] }))
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 px-2.5 py-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:text-amber-400 transition-colors"
                      >
                        <Lightbulb className="h-3.5 w-3.5 text-amber-400" />
                        <span>Hint</span>
                        {hintVisible ? (
                          <ChevronUp className="h-3 w-3" />
                        ) : (
                          <ChevronDown className="h-3 w-3" />
                        )}
                      </button>

                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => onToggleItem(station.id, prob.id, "problem", !solved)}
                        className={cn(
                          "rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-colors",
                          solved
                            ? "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30 hover:bg-emerald-500/25"
                            : "bg-blue-600 hover:bg-blue-500 text-white"
                        )}
                      >
                        {busy ? "Saving..." : solved ? "Solved ✓" : "Mark Solved"}
                      </button>
                    </div>
                  </div>

                  {hintVisible && (
                    <div className="mt-3 ml-9 rounded-lg border border-amber-500/25 bg-amber-500/5 px-3 py-2 text-xs text-slate-600 dark:text-amber-100/85">
                      <strong className="text-amber-500">Approach Hint:</strong> {prob.hint}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
