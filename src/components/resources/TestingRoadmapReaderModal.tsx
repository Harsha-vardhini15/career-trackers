"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  FolderGit2,
  Layers,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { TESTING_ROADMAP_182_GUIDE } from "@/lib/testing-roadmap-resource";
import { cn } from "@/lib/utils";

interface TestingRoadmapReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TestingRoadmapReaderModal({
  isOpen,
  onClose,
}: TestingRoadmapReaderModalProps) {
  const [selectedPhase, setSelectedPhase] = useState<number | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const filteredPhases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TESTING_ROADMAP_182_GUIDE.phases
      .filter((p) => selectedPhase === "all" || p.phaseNumber === selectedPhase)
      .map((phase) => {
        const weeks = phase.weeks
          .map((week) => {
            const days = q
              ? week.days.filter(
                  (d) =>
                    `day ${d.day}`.includes(q) ||
                    String(d.day) === q ||
                    d.study.toLowerCase().includes(q) ||
                    d.task.toLowerCase().includes(q) ||
                    week.title.toLowerCase().includes(q)
                )
              : week.days;
            return { ...week, days };
          })
          .filter((w) => w.days.length > 0);
        return { ...phase, weeks };
      })
      .filter((p) => p.weeks.length > 0);
  }, [selectedPhase, searchQuery]);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="testing-roadmap-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl border border-slate-700 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden"
      >
        {/* Sticky Reader Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 bg-[#0f172a] p-5 sm:p-6 shrink-0">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
              <Sparkles className="h-3 w-3" />
              <span>{TESTING_ROADMAP_182_GUIDE.level} • 182-Day Guide</span>
            </div>
            <h2
              id="testing-roadmap-modal-title"
              className="text-lg sm:text-2xl font-slab font-bold text-white"
            >
              {TESTING_ROADMAP_182_GUIDE.title}
            </h2>
            <p className="text-xs text-slate-300">
              {TESTING_ROADMAP_182_GUIDE.durationSummary}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
            aria-label="Close guide"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Mission & Sequence + Daily Timetable */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-400">
                <Target className="h-4 w-4" />
                <span>6-Month Learning Sequence</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {TESTING_ROADMAP_182_GUIDE.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {TESTING_ROADMAP_182_GUIDE.sequence.map((step, idx) => (
                  <React.Fragment key={step}>
                    <span className="rounded-md bg-blue-500/15 border border-blue-500/30 px-2 py-0.5 text-[11px] font-semibold text-blue-300">
                      {step}
                    </span>
                    {idx < TESTING_ROADMAP_182_GUIDE.sequence.length - 1 && (
                      <span className="text-slate-500 text-xs">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-semibold text-amber-400">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  Daily Study Timetable
                </span>
                <span className="font-mono text-white">
                  {TESTING_ROADMAP_182_GUIDE.timetableTotal}
                </span>
              </div>
              <div className="space-y-1.5 text-xs">
                {TESTING_ROADMAP_182_GUIDE.dailyTimetable.map((row) => (
                  <div
                    key={row.session}
                    className="flex items-center justify-between text-slate-300"
                  >
                    <span>
                      <strong className="text-white">{row.session}:</strong> {row.activity}
                    </span>
                    <span className="font-mono text-[11px] text-emerald-400">
                      {row.duration}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 pt-1 border-t border-slate-800">
                {TESTING_ROADMAP_182_GUIDE.sundayNote}
              </p>
            </div>
          </div>

          {/* Search & Phase Filter Controls */}
          <div className="sticky top-0 z-10 rounded-xl border border-slate-800 bg-[#0f172a]/95 backdrop-blur-md p-3 space-y-2.5">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by day number (e.g. 140), topic (e.g. Playwright, STLC, TestNG, Jenkins), or task..."
                className="w-full rounded-lg border border-slate-700 bg-slate-900 py-1.5 pl-8 pr-8 text-xs text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-2 text-slate-400 hover:text-white"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 text-[11px]">
              <button
                type="button"
                onClick={() => setSelectedPhase("all")}
                className={cn(
                  "rounded-md px-2.5 py-1 font-semibold transition-colors",
                  selectedPhase === "all"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-800 text-slate-300 hover:text-white"
                )}
              >
                All Phases (1–8)
              </button>
              {TESTING_ROADMAP_182_GUIDE.phases.map((p) => (
                <button
                  key={p.phaseNumber}
                  type="button"
                  onClick={() => setSelectedPhase(p.phaseNumber)}
                  className={cn(
                    "rounded-md px-2.5 py-1 font-semibold transition-colors",
                    selectedPhase === p.phaseNumber
                      ? "bg-blue-600 text-white"
                      : "bg-slate-800 text-slate-300 hover:text-white"
                  )}
                >
                  Phase {p.phaseNumber} ({p.dayRange})
                </button>
              ))}
            </div>
          </div>

          {/* Phases & Weekly Tables */}
          {filteredPhases.length === 0 ? (
            <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-10 text-center text-xs text-slate-400">
              No days match &ldquo;{searchQuery}&rdquo;. Try another keyword or clear search.
            </div>
          ) : (
            <div className="space-y-6">
              {filteredPhases.map((phase) => (
                <section
                  key={phase.phaseNumber}
                  className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 sm:p-5 space-y-4"
                >
                  <div className="border-b border-slate-800 pb-3 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-slab font-bold text-white">
                        {phase.title}
                      </h3>
                      <span className="rounded-full bg-blue-500/15 border border-blue-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-blue-300">
                        {phase.dayRange} • {phase.weekRange}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300">
                      <strong className="text-emerald-400">Goal:</strong> {phase.goal}
                    </p>
                    {phase.references.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mr-1">
                          References:
                        </span>
                        {phase.references.map((ref) => (
                          <span
                            key={ref}
                            className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-blue-300 border border-slate-700"
                          >
                            {ref}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Weeks */}
                  <div className="space-y-4">
                    {phase.weeks.map((week) => (
                      <div
                        key={week.weekNumber}
                        className="rounded-xl border border-slate-800 bg-[#0b101d] overflow-hidden"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900/90 px-4 py-2.5 border-b border-slate-800">
                          <span className="text-xs font-bold text-white inline-flex items-center gap-1.5">
                            <CalendarDays className="h-3.5 w-3.5 text-purple-400" />
                            {week.title}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            {week.days.length} day{week.days.length === 1 ? "" : "s"}
                          </span>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead className="border-b border-slate-800/80 text-[11px] text-slate-400 bg-slate-950/40">
                              <tr>
                                <th className="px-4 py-2 font-semibold w-16">Day</th>
                                <th className="px-4 py-2 font-semibold">What to study</th>
                                <th className="px-4 py-2 font-semibold">Daily practical task</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/60">
                              {week.days.map((d) => (
                                <tr key={d.day} className="hover:bg-slate-800/30">
                                  <td className="px-4 py-2.5 font-mono font-bold text-blue-400">
                                    Day {d.day}
                                  </td>
                                  <td className="px-4 py-2.5 text-slate-200">{d.study}</td>
                                  <td className="px-4 py-2.5 text-emerald-300">{d.task}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        {(week.milestone || week.extraNotes) && (
                          <div className="border-t border-slate-800 bg-slate-900/50 px-4 py-2.5 space-y-1 text-[11px]">
                            {week.extraNotes?.map((note, idx) => (
                              <p key={idx} className="text-slate-300">
                                • {note}
                              </p>
                            ))}
                            {week.milestone && (
                              <p className="text-emerald-400 font-medium flex items-center gap-1.5">
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                                <span>Milestone: {week.milestone}</span>
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {phase.expectedOutput && (
                    <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-200">
                      {phase.expectedOutput}
                    </div>
                  )}
                </section>
              ))}
            </div>
          )}

          {/* Final Portfolio Projects & 7 Rules */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-slab font-bold text-white">
                <FolderGit2 className="h-4 w-4 text-purple-400" />
                <span>Your Final Project Portfolio (GitHub)</span>
              </div>
              <div className="space-y-2 text-xs">
                {TESTING_ROADMAP_182_GUIDE.portfolioProjects.map((proj) => (
                  <div
                    key={proj.number}
                    className="rounded-lg border border-slate-800 bg-slate-950/50 p-3 space-y-0.5"
                  >
                    <div className="font-semibold text-white">
                      {proj.number}. {proj.title}
                    </div>
                    <p className="text-slate-300">{proj.summary}</p>
                    <p className="text-[10px] text-blue-400">{proj.reference}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-slab font-bold text-white">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Rules to Follow</span>
              </div>
              <ol className="space-y-2 text-xs text-slate-300">
                {TESTING_ROADMAP_182_GUIDE.rules.map((rule, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-lg border border-slate-800 bg-slate-950/50 px-3 py-2"
                  >
                    <span className="font-mono font-bold text-emerald-400 shrink-0">
                      {idx + 1}.
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
