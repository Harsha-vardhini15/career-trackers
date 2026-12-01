"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Brain,
  Code2,
  Eye,
  EyeOff,
  GitBranch,
  Layers,
  LayoutGrid,
  Lightbulb,
  Search,
  Sparkles,
  Table2,
  Trophy,
  X,
  Compass,
  RotateCcw,
} from "lucide-react";
import {
  CLUE_CATEGORIES,
  ClueCategory,
  PATTERN_CLUES,
  PatternClueItem,
} from "@/lib/pattern-clues-data";
import { cn } from "@/lib/utils";

const categoryAccent: Record<ClueCategory, string> = {
  "Arrays & Pointers": "bg-blue-500/15 text-blue-600 dark:text-blue-300 border-blue-500/30",
  "Hashing & Lookup": "bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border-cyan-500/30",
  "Stacks, Queues & Heaps": "bg-purple-500/15 text-purple-600 dark:text-purple-300 border-purple-500/30",
  "Graphs & Traversals": "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30",
  "Trees, Tries & Search": "bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30",
  "Backtracking & DP": "bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/30",
};

export function PatternCluesExplorer() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | ClueCategory>("All");
  const [viewMode, setViewMode] = useState<"cards" | "matrix">("cards");
  const [quizMode, setQuizMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [activeClue, setActiveClue] = useState<PatternClueItem | null>(null);

  useEffect(() => {
    if (!activeClue) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveClue(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeClue]);

  const filteredClues = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PATTERN_CLUES.filter((item) => {
      const matchCat = selectedCategory === "All" || item.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.clue.toLowerCase().includes(q) ||
        item.primaryPattern.toLowerCase().includes(q) ||
        item.whyItWorks.toLowerCase().includes(q) ||
        item.examples.some((ex) => ex.toLowerCase().includes(q)) ||
        item.constraintBranches.some(
          (b) =>
            b.condition.toLowerCase().includes(q) ||
            b.pattern.toLowerCase().includes(q)
        )
      );
    });
  }, [searchQuery, selectedCategory]);

  const revealedCount = Object.values(revealedIds).filter(Boolean).length;

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetQuiz = () => {
    setRevealedIds({});
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-2xl border border-indigo-500/25 bg-gradient-to-br from-[#0f172a] via-[#131b35] to-[#0b1324] p-6 sm:p-7 shadow-xl"
      >
        <div className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>Clue Database • All 20 Pattern Signals</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-slab font-bold tracking-tight text-white">
              Pattern Clues Decoder
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Decode problem statements into optimal algorithms in seconds. Inspect{" "}
              <strong className="text-white">20 battle-tested clue-to-pattern mappings</strong>{" "}
              and see exactly when constraints shift the right approach between multiple patterns.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setQuizMode((prev) => !prev);
                setRevealedIds({});
              }}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold border transition-all",
                quizMode
                  ? "bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/25"
                  : "bg-slate-900/80 text-slate-200 border-slate-700 hover:border-amber-400/50 hover:text-amber-300"
              )}
            >
              {quizMode ? <Eye className="h-4 w-4" /> : <Brain className="h-4 w-4 text-amber-400" />}
              <span>{quizMode ? "Quiz Mode: Active" : "Practice Quiz Mode"}</span>
            </button>

            <Link
              href="/dsa-quest"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition-all"
            >
              <Trophy className="h-4 w-4" />
              <span>Open DSA Quest</span>
            </Link>
          </div>
        </div>

        {/* Important Multi-Pattern Callout */}
        <div className="relative z-10 mt-5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 flex items-start gap-3 text-xs text-amber-100">
          <GitBranch className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-amber-300">Constraint Rule:</strong> Some clues can indicate
            multiple patterns depending on problem constraints (e.g., negative numbers, dynamic
            updates, weighted edges, or count-only vs enumerate-all). Every card below breaks down
            those exact decision branches.
          </div>
        </div>
      </motion.div>

      {/* 4 Summary Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1.5">
            <span className="text-xs font-medium">Clue Database</span>
            <Lightbulb className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-2xl font-condensed font-bold text-slate-900 dark:text-white">
            {PATTERN_CLUES.length} Clues
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Complete instant pattern index
          </p>
        </div>

        <div className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1.5">
            <span className="text-xs font-medium">Constraint Splits</span>
            <GitBranch className="h-4 w-4 text-blue-500" />
          </div>
          <div className="text-2xl font-condensed font-bold text-slate-900 dark:text-white">
            {PATTERN_CLUES.filter((c) => c.constraintBranches.length > 1).length} / 20
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Multi-pattern decision rules
          </p>
        </div>

        <div className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1.5">
            <span className="text-xs font-medium">Pattern Families</span>
            <Layers className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-condensed font-bold text-slate-900 dark:text-white">
            {CLUE_CATEGORIES.length} Groups
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Arrays, Hashing, Heaps, Trees, DP
          </p>
        </div>

        <div className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1.5">
            <span className="text-xs font-medium">
              {quizMode ? "Quiz Progress" : "Filtered Showing"}
            </span>
            <Compass className="h-4 w-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-condensed font-bold text-slate-900 dark:text-white">
            {quizMode ? `${revealedCount} / 20` : `${filteredClues.length} / 20`}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {quizMode ? "Clues revealed in session" : "Matching current filter"}
          </p>
        </div>
      </div>

      {/* Controls Toolbar: Search + Category Filter + View Toggle */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 space-y-3.5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='Search clues, patterns, or constraints (e.g. "Sorted array", "Heap", "negative", "Trie")...'
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 py-2 pl-9 pr-9 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 rounded-md p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                aria-label="Clear clue search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {quizMode && (
              <button
                type="button"
                onClick={resetQuiz}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Hide All</span>
              </button>
            )}

            <div className="flex items-center gap-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 p-1 text-xs font-medium">
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-colors",
                  viewMode === "cards"
                    ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                )}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Decoder Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("matrix")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-colors",
                  viewMode === "matrix"
                    ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                )}
              >
                <Table2 className="h-3.5 w-3.5" />
                <span>Quick Matrix</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={cn(
              "rounded-full px-3 py-1 text-[11px] font-semibold border transition-colors",
              selectedCategory === "All"
                ? "bg-blue-600 border-blue-500 text-white"
                : "bg-slate-100 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700/70 text-slate-600 dark:text-slate-300 hover:border-blue-500/50"
            )}
          >
            All ({PATTERN_CLUES.length})
          </button>
          {CLUE_CATEGORIES.map((cat) => {
            const count = PATTERN_CLUES.filter((c) => c.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-full px-3 py-1 text-[11px] font-semibold border transition-colors",
                  selectedCategory === cat
                    ? "bg-blue-600 border-blue-500 text-white"
                    : "bg-slate-100 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700/70 text-slate-600 dark:text-slate-300 hover:border-blue-500/50"
                )}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty Search State */}
      {filteredClues.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-10 text-center space-y-3">
          <Search className="h-8 w-8 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            No matching clues found
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Try searching another keyword or reset your category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
            className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === "cards" ? (
        /* Decoder Cards View */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredClues.map((item, idx) => {
            const isHidden = quizMode && !revealedIds[item.id];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(idx * 0.025, 0.3) }}
                className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-sm hover:border-blue-500/45 hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3.5">
                  {/* Top Metadata Row */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        CLUE #{String(item.index).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 text-[10px] font-semibold",
                          categoryAccent[item.category]
                        )}
                      >
                        {item.category}
                      </span>
                    </div>

                    {item.relatedWeekSlug && (
                      <Link
                        href={`/dsa-quest/${item.relatedWeekSlug}`}
                        className="text-[11px] font-medium text-blue-500 hover:text-blue-400 inline-flex items-center gap-1"
                      >
                        <span>{item.relatedWeekLabel}</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    )}
                  </div>

                  {/* Clue -> Primary Pattern Mapping Header */}
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0b101d] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div className="font-slab font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      &ldquo;{item.clue}&rdquo;
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <ArrowRight className="h-4 w-4 text-emerald-500 hidden sm:block" />
                      {isHidden ? (
                        <button
                          type="button"
                          onClick={() => toggleReveal(item.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/20 border border-amber-400/50 px-3 py-1 text-xs font-bold text-amber-300 hover:bg-amber-500/30 transition-colors"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Reveal Pattern</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/35 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-300">
                          <span>{item.primaryPattern}</span>
                          {quizMode && (
                            <button
                              type="button"
                              onClick={() => toggleReveal(item.id)}
                              className="ml-1 text-emerald-400 hover:text-white"
                              aria-label="Hide pattern"
                            >
                              <EyeOff className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Constraint Nuances & Multi-Pattern Branches */}
                  {isHidden ? (
                    <div className="rounded-xl border border-dashed border-slate-700/70 bg-slate-900/40 p-4 text-center text-xs text-slate-400">
                      Quiz Mode active — predict the primary pattern &amp; edge-case constraint
                      before revealing!
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        <GitBranch className="h-3.5 w-3.5 text-indigo-400" />
                        <span>Constraint Decision Branches</span>
                      </div>

                      <div className="space-y-1.5">
                        {item.constraintBranches.map((branch, bIdx) => (
                          <div
                            key={bIdx}
                            className={cn(
                              "rounded-lg border px-3 py-2 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-1.5",
                              branch.isPrimary
                                ? "border-blue-500/30 bg-blue-500/5 dark:bg-blue-950/20"
                                : "border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40"
                            )}
                          >
                            <span className="text-slate-600 dark:text-slate-300 leading-snug">
                              <strong className="text-slate-900 dark:text-slate-100">If:</strong>{" "}
                              {branch.condition}
                            </span>
                            <div className="flex items-center gap-2 shrink-0">
                              <span
                                className={cn(
                                  "rounded px-2 py-0.5 text-[11px] font-bold whitespace-nowrap",
                                  branch.isPrimary
                                    ? "bg-blue-600/20 text-blue-600 dark:text-blue-300"
                                    : "bg-amber-500/15 text-amber-600 dark:text-amber-300"
                                )}
                              >
                                {branch.pattern}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Footer: Examples + Inspect Detail */}
                {!isHidden && (
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Code2 className="h-3.5 w-3.5 text-slate-400" />
                      {item.examples.slice(0, 2).map((ex) => (
                        <span
                          key={ex}
                          className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:text-slate-300"
                        >
                          {ex}
                        </span>
                      ))}
                      {item.examples.length > 2 && (
                        <span className="text-[10px] text-slate-400">
                          +{item.examples.length - 2} more
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveClue(item)}
                      className="text-[11px] font-semibold text-indigo-500 hover:text-indigo-400 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Deep Breakdown</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* Quick Reference Matrix View */
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-3 font-semibold">#</th>
                  <th className="px-4 py-3 font-semibold">Problem Clue</th>
                  <th className="px-4 py-3 font-semibold">Primary Pattern</th>
                  <th className="px-4 py-3 font-semibold">Constraint Switch / Alternatives</th>
                  <th className="px-4 py-3 font-semibold text-right">Breakdown</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {filteredClues.map((item) => {
                  const isHidden = quizMode && !revealedIds[item.id];
                  const altBranches = item.constraintBranches.filter((b) => !b.isPrimary);

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="px-4 py-3 font-mono font-bold text-slate-400">
                        {String(item.index).padStart(2, "0")}
                      </td>
                      <td className="px-4 py-3 font-slab font-semibold text-slate-900 dark:text-white">
                        &ldquo;{item.clue}&rdquo;
                      </td>
                      <td className="px-4 py-3">
                        {isHidden ? (
                          <button
                            type="button"
                            onClick={() => toggleReveal(item.id)}
                            className="rounded bg-amber-500/20 px-2.5 py-1 text-[11px] font-semibold text-amber-300"
                          >
                            Reveal
                          </button>
                        ) : (
                          <span className="inline-flex rounded-md bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-300">
                            {item.primaryPattern}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-300">
                        {isHidden
                          ? "Hidden in Quiz Mode"
                          : altBranches.map((b) => `${b.pattern}`).join(" • ") || "Single primary"}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => setActiveClue(item)}
                          className="text-[11px] font-semibold text-blue-500 hover:text-blue-400"
                        >
                          Inspect
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Deep Breakdown Modal */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {activeClue && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
                onClick={() => setActiveClue(null)}
                role="dialog"
                aria-modal="true"
                aria-labelledby="clue-modal-title"
              >
                <motion.div
                  initial={{ scale: 0.92, opacity: 0, y: 12 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.94, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-700 bg-[#0f172a] p-6 shadow-2xl space-y-5 text-slate-100"
                >
                  <button
                    type="button"
                    onClick={() => setActiveClue(null)}
                    className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                    aria-label="Close clue breakdown"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <div className="space-y-1.5 pr-8">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-300">
                        CLUE #{String(activeClue.index).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 text-[10px] font-semibold",
                          categoryAccent[activeClue.category]
                        )}
                      >
                        {activeClue.category}
                      </span>
                    </div>

                    <h2 id="clue-modal-title" className="text-xl font-slab font-bold text-white">
                      &ldquo;{activeClue.clue}&rdquo; →{" "}
                      <span className="text-emerald-400">{activeClue.primaryPattern}</span>
                    </h2>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-1.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-400">
                      Why This Clue Triggers This Pattern
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{activeClue.whyItWorks}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                      <GitBranch className="h-3.5 w-3.5" />
                      <span>Full Constraint Disambiguation Matrix</span>
                    </div>
                    <div className="space-y-2">
                      {activeClue.constraintBranches.map((branch, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 flex flex-col gap-1.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="rounded-md bg-blue-600/20 border border-blue-500/30 px-2.5 py-0.5 text-xs font-bold text-blue-300">
                              {branch.pattern}
                            </span>
                            <span className="font-mono text-[11px] text-emerald-400">
                              {branch.complexity}
                            </span>
                          </div>
                          <p className="text-xs text-slate-300">
                            <strong>Constraint:</strong> {branch.condition}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Classic Practice Problems
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeClue.examples.map((ex) => (
                        <span
                          key={ex}
                          className="rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs text-slate-200"
                        >
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>

                  {activeClue.relatedWeekSlug && (
                    <div className="pt-2 border-t border-slate-800 flex justify-end">
                      <Link
                        href={`/dsa-quest/${activeClue.relatedWeekSlug}`}
                        onClick={() => setActiveClue(null)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2 text-xs font-semibold text-white"
                      >
                        <span>Practice in {activeClue.relatedWeekLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
