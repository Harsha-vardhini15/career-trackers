"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  Compass,
  Calendar,
  Clock,
  CheckCircle2,
  ListFilter,
  Search,
  Filter,
  Check,
  Edit3,
  ChevronRight,
  Milestone,
  ArrowRight,
  Save,
  X,
} from "lucide-react";
import { AppShell } from "@/components/layout/shell";
import { useStore } from "@/lib/store-context";
import { RoadmapDay, StatusType } from "@/types/database";
import { cn, formatDate } from "@/lib/utils";

export default function RoadmapPage() {
  const { roadmap, roadmapDays, weeklyMilestones, updateRoadmapDay } = useStore();

  const [activeView, setActiveView] = useState<"list" | "calendar" | "timeline" | "weekly">("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [editingDay, setEditingDay] = useState<RoadmapDay | null>(null);

  // Edit modal fields
  const [editTitle, setEditTitle] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [editPriority, setEditPriority] = useState<"low" | "medium" | "high">("medium");
  const [editStatus, setEditStatus] = useState<StatusType>("not_started");

  const completedDays = useMemo(
    () => roadmapDays.filter((d) => d.status === "completed").length,
    [roadmapDays]
  );
  const completionPercentage = Math.round((completedDays / 90) * 100);

  // Distinct subjects
  const subjectsList = useMemo(() => {
    return Array.from(new Set(roadmapDays.map((d) => d.subject)));
  }, [roadmapDays]);

  // Filtered days
  const filteredDays = useMemo(() => {
    return roadmapDays.filter((d) => {
      const matchSearch =
        d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (d.description && d.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        `Day ${d.day_number}`.toLowerCase().includes(searchQuery.toLowerCase());
      const matchSubj = selectedSubject === "all" || d.subject === selectedSubject;
      const matchStat = selectedStatus === "all" || d.status === selectedStatus;
      return matchSearch && matchSubj && matchStat;
    });
  }, [roadmapDays, searchQuery, selectedSubject, selectedStatus]);

  const openEditModal = (day: RoadmapDay) => {
    setEditingDay(day);
    setEditTitle(day.title);
    setEditNotes(day.notes || "");
    setEditPriority(day.priority);
    setEditStatus(day.status);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDay) return;
    updateRoadmapDay(editingDay.day_number, {
      title: editTitle.trim(),
      notes: editNotes.trim() || null,
      priority: editPriority,
      status: editStatus,
    });
    setEditingDay(null);
  };

  const handleToggleStatus = (day: RoadmapDay) => {
    const nextStatus: StatusType =
      day.status === "completed"
        ? "in_progress"
        : day.status === "in_progress"
        ? "not_started"
        : "completed";
    updateRoadmapDay(day.day_number, { status: nextStatus });
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header & Overall Metric Banner */}
        <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Image
                src="/compass.png"
                alt="Roadmap Compass"
                width={24}
                height={24}
                className="w-6 h-6 object-contain drop-shadow-[0_2px_6px_rgba(234,179,8,0.4)]"
              />
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                90-Day Engineering Curriculum
              </h1>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Structured daily curriculum from Day 1 to Day 90. Automatically projected from start date: {roadmap.start_date}.
            </p>
          </div>

          <div className="flex items-center gap-6 shrink-0">
            <div className="flex flex-col items-end">
              <div className="flex items-baseline gap-1 text-slate-900 dark:text-white">
                <span className="text-2xl font-bold">{completedDays}</span>
                <span className="text-xs text-slate-500 font-medium">/ 90 Days</span>
              </div>
              <span className="text-[11px] text-blue-500 font-medium">
                {completionPercentage}% Complete
              </span>
            </div>

            <div className="w-24 sm:w-36 bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Control Toolbar: Views + Filters + Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
          {/* View Mode Tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg text-xs font-medium">
            <button
              onClick={() => setActiveView("list")}
              className={cn(
                "px-3 py-1.5 rounded-md transition-colors",
                activeView === "list"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              Day List (1-90)
            </button>
            <button
              onClick={() => setActiveView("weekly")}
              className={cn(
                "px-3 py-1.5 rounded-md transition-colors",
                activeView === "weekly"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              Weekly Milestones (1-13)
            </button>
            <button
              onClick={() => setActiveView("timeline")}
              className={cn(
                "px-3 py-1.5 rounded-md transition-colors",
                activeView === "timeline"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              Timeline View
            </button>
            <button
              onClick={() => setActiveView("calendar")}
              className={cn(
                "px-3 py-1.5 rounded-md transition-colors",
                activeView === "calendar"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              Calendar Matrix
            </button>
          </div>

          {/* Search & Filters */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-48">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search targets or days..."
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="py-1.5 px-2 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 focus:outline-none"
            >
              <option value="all">All Subjects</option>
              {subjectsList.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="py-1.5 px-2 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="not_started">Not Started</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {/* View 1: Day-by-Day List View */}
        {activeView === "list" && (
          <div className="space-y-3">
            {filteredDays.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
                No roadmap targets match your search or filter.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredDays.map((day) => {
                  const isDone = day.status === "completed";
                  const inProgress = day.status === "in_progress";
                  return (
                    <div
                      key={day.id}
                      className={cn(
                        "rounded-xl p-4 border transition-all text-xs flex flex-col justify-between group",
                        isDone
                          ? "bg-emerald-950/10 border-emerald-500/30 dark:bg-emerald-950/20"
                          : inProgress
                          ? "bg-blue-950/10 border-blue-500/40 dark:bg-blue-950/20 shadow-sm"
                          : "bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                      )}
                    >
                      <div>
                        {/* Day & Date Header */}
                        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-slate-900 dark:text-white">
                              Day {day.day_number}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {formatDate(day.target_date)}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <span
                              className={cn(
                                "text-[10px] px-2 py-0.5 rounded-full font-medium capitalize",
                                day.priority === "high"
                                  ? "bg-red-500/10 text-red-500 border border-red-500/20"
                                  : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                              )}
                            >
                              {day.priority}
                            </span>
                            <button
                              onClick={() => openEditModal(day)}
                              className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-blue-500 transition-opacity"
                              title="Edit day details"
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Title and Subject */}
                        <h4 className="font-semibold text-slate-900 dark:text-white leading-snug line-clamp-2">
                          {day.title}
                        </h4>
                        <span className="inline-block mt-1 text-[10px] text-blue-600 dark:text-blue-400 font-medium">
                          {day.subject}
                        </span>

                        {day.notes && (
                          <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400 italic line-clamp-2 bg-slate-50 dark:bg-slate-900/40 p-1.5 rounded">
                            Note: {day.notes}
                          </p>
                        )}
                      </div>

                      {/* Status Action Footer */}
                      <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                        <button
                          onClick={() => handleToggleStatus(day)}
                          className={cn(
                            "flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors border",
                            isDone
                              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20"
                              : inProgress
                              ? "bg-blue-500/10 border-blue-500/30 text-blue-400 hover:bg-blue-500/20"
                              : "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                          )}
                        >
                          {isDone ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>Completed</span>
                            </>
                          ) : inProgress ? (
                            <>
                              <Clock className="h-3.5 w-3.5" />
                              <span>In Progress</span>
                            </>
                          ) : (
                            <>
                              <div className="h-2 w-2 rounded-full bg-slate-400" />
                              <span>Not Started</span>
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => openEditModal(day)}
                          className="text-[11px] text-slate-400 hover:text-slate-200"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* View 2: Weekly Milestones Overview (Weeks 1-13) */}
        {activeView === "weekly" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {weeklyMilestones.map((wm) => {
              const weekDays = roadmapDays.filter(
                (d) => d.day_number >= (wm.week_number - 1) * 7 + 1 && d.day_number <= wm.week_number * 7
              );
              const weekCompleted = weekDays.filter((d) => d.status === "completed").length;
              const weekPercent = Math.round((weekCompleted / 7) * 100);

              return (
                <div
                  key={wm.id}
                  className="rounded-xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between text-xs"
                >
                  <div>
                    <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-1.5">
                        <Milestone className="h-4 w-4 text-purple-500" />
                        <span className="font-bold text-slate-900 dark:text-white">
                          Week {wm.week_number}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-slate-400">
                        {weekCompleted} / 7 Days
                      </span>
                    </div>

                    <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-1">
                      {wm.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {wm.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex justify-between text-[11px] mb-1 font-medium">
                      <span className="text-slate-500">Milestone Velocity</span>
                      <span className="text-blue-500">{weekPercent}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-purple-600 h-full rounded-full transition-all duration-300"
                        style={{ width: `${weekPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* View 3: Timeline View */}
        {activeView === "timeline" && (
          <div className="relative pl-6 space-y-4 border-l-2 border-slate-200 dark:border-slate-800">
            {filteredDays.slice(0, 30).map((day) => (
              <div key={day.id} className="relative group">
                {/* Timeline node icon */}
                <div
                  className={cn(
                    "absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-white dark:bg-[#090d16]",
                    day.status === "completed"
                      ? "border-emerald-500 text-emerald-500"
                      : day.status === "in_progress"
                      ? "border-blue-500 text-blue-500 animate-pulse"
                      : "border-slate-400 text-slate-400"
                  )}
                />

                <div className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-slate-900 dark:text-white">Day {day.day_number}</span>
                      <span className="text-slate-400 text-[10px]">{formatDate(day.target_date)}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-medium">
                        {day.subject}
                      </span>
                    </div>
                    <p className="font-medium text-slate-800 dark:text-slate-200">{day.title}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{day.description}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleToggleStatus(day)}
                      className={cn(
                        "px-2.5 py-1 rounded text-[11px] font-medium border capitalize",
                        day.status === "completed"
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                          : day.status === "in_progress"
                          ? "bg-blue-500/10 border-blue-500/30 text-blue-400"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                      )}
                    >
                      {day.status.replace("_", " ")}
                    </button>
                    <button
                      onClick={() => openEditModal(day)}
                      className="px-2 py-1 rounded text-[11px] border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-white"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* View 4: Calendar Matrix (Day 1 - 90 interactive grid) */}
        {activeView === "calendar" && (
          <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-900 dark:text-white">
                90-Day Interactive Completion Matrix
              </span>
              <div className="flex items-center gap-3 text-[11px] text-slate-400">
                <div className="flex items-center gap-1.5">
                  <div className="h-3 w-3 rounded bg-emerald-500" />
                  <span>Completed</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-3 w-3 rounded bg-blue-500" />
                  <span>In Progress</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-3 w-3 rounded bg-slate-200 dark:bg-slate-800" />
                  <span>Not Started</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-15 gap-2">
              {roadmapDays.map((d) => (
                <button
                  key={d.id}
                  onClick={() => openEditModal(d)}
                  className={cn(
                    "flex flex-col items-center justify-center p-2 rounded-lg border text-center transition-all hover:scale-105",
                    d.status === "completed"
                      ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"
                      : d.status === "in_progress"
                      ? "bg-blue-500/20 border-blue-500/60 text-blue-400 ring-2 ring-blue-500/30"
                      : "bg-slate-100 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-400"
                  )}
                  title={`Day ${d.day_number}: ${d.title} (${d.status})`}
                >
                  <span className="text-[10px] font-mono font-bold">{d.day_number}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Day Details & Edit Modal */}
        {editingDay && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-slate-900 dark:text-white">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="font-semibold text-base">
                    Day {editingDay.day_number} Details & Target Editor
                  </h3>
                  <span className="text-[11px] text-slate-400">
                    Scheduled Date: {formatDate(editingDay.target_date)}
                  </span>
                </div>
                <button
                  onClick={() => setEditingDay(null)}
                  className="rounded-lg p-1 text-slate-400 hover:text-white hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={saveEdit} className="mt-4 space-y-4 text-xs">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Target Title</label>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    required
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Status</label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as StatusType)}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="not_started">Not Started</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Priority</label>
                    <select
                      value={editPriority}
                      onChange={(e) => setEditPriority(e.target.value as any)}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">
                    Personal Learning Notes & Takeaways
                  </label>
                  <textarea
                    rows={4}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Log architectural insights, bugs solved, or links to code commits..."
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setEditingDay(null)}
                    className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
