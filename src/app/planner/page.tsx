"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  CheckSquare,
  Plus,
  Calendar,
  AlertTriangle,
  Clock,
  Trash2,
  Edit2,
  CheckCircle2,
  Filter,
  Repeat,
  X,
} from "lucide-react";
import { AppShell } from "@/components/layout/shell";
import { useStore } from "@/lib/store-context";
import { Task, PriorityLevel } from "@/types/database";
import { cn, formatDate } from "@/lib/utils";

export default function DailyPlannerPage() {
  const { tasks, toggleTask, addTask, updateTask, deleteTask, subjects } = useStore();

  const [activeTab, setActiveTab] = useState<"today" | "upcoming" | "completed" | "all">("today");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Quick Inline Add state
  const [inlineTitle, setInlineTitle] = useState("");
  const [inlineSubjectId, setInlineSubjectId] = useState("");
  const [inlinePriority, setInlinePriority] = useState<PriorityLevel>("medium");
  const [inlineDueDate, setInlineDueDate] = useState("2026-11-28");

  const [todayStr, setTodayStr] = useState("2026-11-28");
  React.useEffect(() => {
    const d = new Date().toISOString().split("T")[0];
    setTodayStr(d);
    setInlineDueDate(d);
  }, []);

  // Filter tasks based on tabs and criteria
  const categorizedTasks = useMemo(() => {
    return tasks.filter((task) => {
      // Priority filter
      if (filterPriority !== "all" && task.priority !== filterPriority) return false;

      const isCompleted = task.status === "completed";
      const isToday = task.due_date === todayStr;
      const isUpcoming = task.due_date > todayStr;
      const isOverdue = task.due_date < todayStr && !isCompleted;

      if (activeTab === "today") return isToday || isOverdue;
      if (activeTab === "upcoming") return isUpcoming && !isCompleted;
      if (activeTab === "completed") return isCompleted;
      return true;
    });
  }, [tasks, activeTab, filterPriority, todayStr]);

  // Overdue count
  const overdueTasks = useMemo(() => {
    return tasks.filter((t) => t.due_date < todayStr && t.status !== "completed");
  }, [tasks, todayStr]);

  const todayTasks = useMemo(() => tasks.filter((t) => t.due_date === todayStr), [tasks, todayStr]);
  const todayDone = todayTasks.filter((t) => t.status === "completed").length;
  const todayPercent = todayTasks.length > 0 ? Math.round((todayDone / todayTasks.length) * 100) : 0;

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inlineTitle.trim()) return;
    const selectedSubj = subjects.find((s) => s.id === inlineSubjectId);

    addTask({
      title: inlineTitle.trim(),
      subject_id: inlineSubjectId || null,
      subject_name: selectedSubj?.name || null,
      due_date: inlineDueDate,
      priority: inlinePriority,
      status: "pending",
      is_recurring: false,
    });
    setInlineTitle("");
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header with Today's Progress Bar */}
        <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <CheckSquare className="h-5 w-5 text-blue-500" />
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                Daily Task Planner
              </h1>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Execute high-priority daily engineering and career targets.
            </p>
          </div>

          <div className="flex items-center gap-6 shrink-0">
            <div className="flex flex-col items-end">
              <span className="text-xs font-semibold text-slate-900 dark:text-white">
                Today&apos;s Velocity
              </span>
              <span className="text-[11px] text-slate-400">
                {todayDone} of {todayTasks.length} tasks completed ({todayPercent}%)
              </span>
            </div>
            <div className="w-28 sm:w-36 bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${todayPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Overdue Warning Alert */}
        {overdueTasks.length > 0 && (
          <div className="rounded-xl border border-red-500/30 bg-red-950/20 p-4 text-xs text-red-300 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="h-4 w-4 text-red-400 shrink-0" />
              <span>
                <strong>Attention:</strong> You have {overdueTasks.length} overdue task{overdueTasks.length === 1 ? "" : "s"} requiring immediate attention.
              </span>
            </div>
            <button
              onClick={() => setActiveTab("today")}
              className="text-[11px] font-semibold underline text-red-300 hover:text-red-100"
            >
              Review Now
            </button>
          </div>
        )}

        {/* Fast Inline Task Creation Bar */}
        <form
          onSubmit={handleInlineSubmit}
          className="rounded-xl p-3 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center gap-2 text-xs"
        >
          <input
            type="text"
            value={inlineTitle}
            onChange={(e) => setInlineTitle(e.target.value)}
            placeholder="Type new task and press enter... (e.g. Implement rate limit middleware)"
            required
            className="flex-1 w-full bg-slate-50 dark:bg-slate-900 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
          />

          <select
            value={inlineSubjectId}
            onChange={(e) => setInlineSubjectId(e.target.value)}
            className="w-full sm:w-40 bg-slate-50 dark:bg-slate-900 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none"
          >
            <option value="">General Subject</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>

          <select
            value={inlinePriority}
            onChange={(e) => setInlinePriority(e.target.value as PriorityLevel)}
            className="w-full sm:w-28 bg-slate-50 dark:bg-slate-900 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>

          <input
            type="date"
            value={inlineDueDate}
            onChange={(e) => setInlineDueDate(e.target.value)}
            className="w-full sm:w-36 bg-slate-50 dark:bg-slate-900 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none"
          />

          <button
            type="submit"
            className="w-full sm:w-auto px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium flex items-center justify-center gap-1.5 shadow-sm shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>Add</span>
          </button>
        </form>

        {/* Filter Toolbar: Today / Upcoming / Completed */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg text-xs font-medium">
            <button
              onClick={() => setActiveTab("today")}
              className={cn(
                "px-3 py-1.5 rounded-md transition-colors",
                activeTab === "today"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-white"
              )}
            >
              Today &amp; Overdue ({todayTasks.length + overdueTasks.length})
            </button>
            <button
              onClick={() => setActiveTab("upcoming")}
              className={cn(
                "px-3 py-1.5 rounded-md transition-colors",
                activeTab === "upcoming"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-white"
              )}
            >
              Upcoming
            </button>
            <button
              onClick={() => setActiveTab("completed")}
              className={cn(
                "px-3 py-1.5 rounded-md transition-colors",
                activeTab === "completed"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-white"
              )}
            >
              Completed
            </button>
            <button
              onClick={() => setActiveTab("all")}
              className={cn(
                "px-3 py-1.5 rounded-md transition-colors",
                activeTab === "all"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-white"
              )}
            >
              All Tasks ({tasks.length})
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Priority:</span>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="py-1 px-2 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-300 focus:outline-none"
            >
              <option value="all">All Priorities</option>
              <option value="urgent">Urgent</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-2">
          {categorizedTasks.length === 0 ? (
            <div className="text-center py-16 text-slate-400 text-xs rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800">
              No tasks found in this view.
            </div>
          ) : (
            categorizedTasks.map((task) => {
              const isDone = task.status === "completed";
              const isOverdue = task.due_date < todayStr && !isDone;

              return (
                <div
                  key={task.id}
                  className={cn(
                    "flex items-center justify-between p-4 rounded-xl border transition-all text-xs group",
                    isDone
                      ? "bg-slate-50/50 dark:bg-slate-900/40 border-slate-200/50 dark:border-slate-800/50 opacity-60"
                      : isOverdue
                      ? "bg-red-50/20 dark:bg-red-950/20 border-red-500/40"
                      : "bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                  )}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors",
                        isDone
                          ? "bg-emerald-500/20 border-emerald-500 text-white"
                          : "border-slate-300 dark:border-slate-700 hover:border-blue-500"
                      )}
                    >
                      {isDone && (
                        <Image
                          src="/check-badge.png"
                          alt="Done"
                          width={16}
                          height={16}
                          className="w-4 h-4 object-contain"
                        />
                      )}
                    </button>

                    <div className="min-w-0">
                      <p
                        className={cn(
                          "font-semibold text-sm truncate",
                          isDone
                            ? "line-through text-slate-400 dark:text-slate-500"
                            : "text-slate-900 dark:text-white"
                        )}
                      >
                        {task.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-500">
                        {task.subject_name && (
                          <span className="font-medium text-blue-500">
                            {task.subject_name}
                          </span>
                        )}
                        <span>&bull;</span>
                        <span className={cn(isOverdue && "text-red-400 font-semibold")}>
                          Due {formatDate(task.due_date)} {isOverdue && "(Overdue)"}
                        </span>
                        {task.is_recurring && (
                          <span className="flex items-center gap-1 text-slate-400">
                            <Repeat className="h-3 w-3" />
                            <span>Recurring</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={cn(
                        "text-[10px] px-2 py-0.5 rounded font-medium capitalize",
                        task.priority === "urgent"
                          ? "bg-red-500/10 text-red-500 border border-red-500/20"
                          : task.priority === "high"
                          ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                      )}
                    >
                      {task.priority}
                    </span>

                    <button
                      onClick={() => deleteTask(task.id)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 rounded text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                      title="Delete Task"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </AppShell>
  );
}
