"use client";

import React, { useState } from "react";
import {
  CalendarDays,
  Plus,
  Clock,
  Trash2,
  BookOpen,
  Coffee,
  CheckCircle,
  Briefcase,
  X,
} from "lucide-react";
import { AppShell } from "@/components/layout/shell";
import { useStore } from "@/lib/store-context";
import { TimetableEntry } from "@/types/database";
import { cn, formatTime } from "@/lib/utils";

const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function TimetablePage() {
  const { timetable, addTimetableEntry, deleteTimetableEntry, subjects } = useStore();
  const [selectedDay, setSelectedDay] = useState<number>(1); // 1 = Monday
  const [viewMode, setViewMode] = useState<"day" | "week">("week");

  // Add block modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState("");
  const [dayOfWeek, setDayOfWeek] = useState(selectedDay);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("10:30");
  const [subjectId, setSubjectId] = useState("");
  const [activityType, setActivityType] = useState<
    "study" | "practice" | "revision" | "break" | "interview_prep"
  >("study");
  const [notes, setNotes] = useState("");

  const handleCreateEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const subj = subjects.find((s) => s.id === subjectId);

    addTimetableEntry({
      title: title.trim(),
      day_of_week: Number(dayOfWeek),
      start_time: startTime,
      end_time: endTime,
      subject_id: subjectId || null,
      subject_name: subj?.name || null,
      activity_type: activityType,
      notes: notes.trim() || undefined,
      color:
        activityType === "break"
          ? "#64748b"
          : activityType === "practice"
          ? "#f59e0b"
          : activityType === "interview_prep"
          ? "#ec4899"
          : subj?.color || "#3b82f6",
    });

    setTitle("");
    setNotes("");
    setShowAddModal(false);
  };

  const getEntriesForDay = (dayIndex: number) => {
    return timetable
      .filter((e) => e.day_of_week === dayIndex)
      .sort((a, b) => a.start_time.localeCompare(b.start_time));
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div>
            <div className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-blue-500" />
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                Personal Timetable &amp; Schedule
              </h1>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Design your personalized deep-work rhythms, study intervals, and recovery blocks.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-medium">
              <button
                onClick={() => setViewMode("week")}
                className={cn(
                  "px-3 py-1.5 rounded-md transition-colors",
                  viewMode === "week"
                    ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-white"
                )}
              >
                Weekly View
              </button>
              <button
                onClick={() => setViewMode("day")}
                className={cn(
                  "px-3 py-1.5 rounded-md transition-colors",
                  viewMode === "day"
                    ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-white"
                )}
              >
                Day View
              </button>
            </div>

            <button
              onClick={() => {
                setDayOfWeek(selectedDay);
                setShowAddModal(true);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium shadow-sm transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add Block</span>
            </button>
          </div>
        </div>

        {/* Day View */}
        {viewMode === "day" && (
          <div className="space-y-4">
            {/* Day Selector Pills */}
            <div className="flex items-center gap-2 overflow-x-auto p-2 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
              {daysOfWeek.map((dayName, idx) => (
                <button
                  key={dayName}
                  onClick={() => setSelectedDay(idx)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-xs font-semibold shrink-0 transition-colors",
                    selectedDay === idx
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-white"
                  )}
                >
                  {dayName}
                </button>
              ))}
            </div>

            {/* Daily schedule blocks */}
            <div className="space-y-3">
              {getEntriesForDay(selectedDay).length === 0 ? (
                <div className="text-center py-16 text-slate-400 text-xs rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
                  No scheduled blocks for {daysOfWeek[selectedDay]}. Add one above!
                </div>
              ) : (
                getEntriesForDay(selectedDay).map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between p-4 rounded-xl border bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 shadow-sm text-xs group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col items-center justify-center min-w-[70px] py-1 px-2 rounded-lg bg-slate-100 dark:bg-slate-800 font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                        <span>{formatTime(entry.start_time)}</span>
                        <span className="text-[9px] text-slate-400">to</span>
                        <span>{formatTime(entry.end_time)}</span>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <h4 className="font-semibold text-sm text-slate-900 dark:text-white">
                            {entry.title}
                          </h4>
                          <span
                            className="text-[10px] px-2 py-0.5 rounded font-medium capitalize"
                            style={{
                              backgroundColor: `${entry.color || "#3b82f6"}20`,
                              color: entry.color || "#3b82f6",
                            }}
                          >
                            {entry.activity_type.replace("_", " ")}
                          </span>
                        </div>
                        {entry.notes && (
                          <p className="text-slate-500 text-[11px]">{entry.notes}</p>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => deleteTimetableEntry(entry.id)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 rounded text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                      title="Delete block"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Weekly View (Grid of 7 Days) */}
        {viewMode === "week" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-3">
            {daysOfWeek.map((dayName, idx) => {
              const entries = getEntriesForDay(idx);
              const isToday = false;

              return (
                <div
                  key={dayName}
                  className={cn(
                    "rounded-xl p-3 flex flex-col justify-between border text-xs min-h-[340px]",
                    isToday
                      ? "bg-blue-50/20 dark:bg-blue-950/20 border-blue-500/50 ring-1 ring-blue-500/30"
                      : "bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                      <span className="font-bold text-slate-900 dark:text-white">
                        {dayName.slice(0, 3)}
                      </span>
                      {isToday && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500 text-white font-medium">
                          Today
                        </span>
                      )}
                    </div>

                    <div className="space-y-2">
                      {entries.length === 0 ? (
                        <p className="text-[11px] text-slate-400 text-center py-6">Rest / Flex</p>
                      ) : (
                        entries.map((entry) => (
                          <div
                            key={entry.id}
                            className="p-2 rounded-lg border text-[11px] space-y-1 relative group"
                            style={{
                              backgroundColor: `${entry.color || "#3b82f6"}15`,
                              borderColor: `${entry.color || "#3b82f6"}40`,
                            }}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[10px] text-slate-400">
                                {entry.start_time} - {entry.end_time}
                              </span>
                              <button
                                onClick={() => deleteTimetableEntry(entry.id)}
                                className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-400"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            </div>
                            <p className="font-medium text-slate-900 dark:text-white truncate">
                              {entry.title}
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setDayOfWeek(idx);
                      setShowAddModal(true);
                    }}
                    className="mt-3 w-full py-1 text-center text-[10px] font-medium rounded border border-dashed border-slate-300 dark:border-slate-700 text-slate-400 hover:text-white hover:border-blue-500 transition-colors"
                  >
                    + Add Block
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Add Entry Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-slate-900 dark:text-white text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="font-semibold text-sm">Add Schedule Time Block</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleCreateEntry} className="mt-4 space-y-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Block Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    placeholder="e.g. System Design Deep Work"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Day</label>
                    <select
                      value={dayOfWeek}
                      onChange={(e) => setDayOfWeek(Number(e.target.value))}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      {daysOfWeek.map((d, i) => (
                        <option key={d} value={i}>{d}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Activity Type</label>
                    <select
                      value={activityType}
                      onChange={(e) =>
                        setActivityType(
                          e.target.value as
                            | "study"
                            | "practice"
                            | "revision"
                            | "break"
                            | "interview_prep"
                        )
                      }
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="study">Deep Study</option>
                      <option value="practice">Coding Practice</option>
                      <option value="revision">Revision</option>
                      <option value="interview_prep">Interview Prep</option>
                      <option value="break">Break / Wellness</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Start Time</label>
                    <input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      required
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">End Time</label>
                    <input
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      required
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Subject (Optional)</label>
                  <select
                    value={subjectId}
                    onChange={(e) => setSubjectId(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="">None / General</option>
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium"
                  >
                    Add Block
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
