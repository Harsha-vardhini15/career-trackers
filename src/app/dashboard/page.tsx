"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Compass,
  CheckCircle2,
  Clock,
  Flame,
  ArrowRight,
  TrendingUp,
  Briefcase,
  Layers,
  Sparkles,
  Calendar,
  AlertCircle,
  Plus,
  RotateCcw,
} from "lucide-react";
import { AppShell } from "@/components/layout/shell";
import { useStore } from "@/lib/store-context";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function DashboardPage() {
  const {
    profile,
    roadmap,
    roadmapDays,
    tasks,
    subjects,
    jobApplications,
    skills,
    toggleTask,
    resetToDefaultData,
    isLoaded,
  } = useStore();

  const [todayStr, setTodayStr] = useState("2026-11-28");
  React.useEffect(() => {
    setTodayStr(new Date().toISOString().split("T")[0]);
  }, []);

  // Compute metrics from actual store data
  const completedRoadmapDays = useMemo(
    () => roadmapDays.filter((d) => d.status === "completed").length,
    [roadmapDays]
  );
  const roadmapPercent =
    roadmapDays.length > 0
      ? Math.round((completedRoadmapDays / roadmapDays.length) * 100)
      : 0;

  const todayTasks = useMemo(
    () => tasks.filter((t) => t.due_date === todayStr),
    [tasks, todayStr]
  );
  const todayCompletedTasks = useMemo(
    () => todayTasks.filter((t) => t.status === "completed").length,
    [todayTasks]
  );
  const dailyPercent = todayTasks.length > 0 ? Math.round((todayCompletedTasks / todayTasks.length) * 100) : 0;
  const tasksRemaining = todayTasks.length - todayCompletedTasks;

  const currentRoadmapDay = useMemo(() => {
    return roadmapDays.find((d) => d.day_number === roadmap.current_day) || roadmapDays[0];
  }, [roadmapDays, roadmap.current_day]);

  const totalStudyHours = (profile.total_study_minutes / 60).toFixed(1);

  // Subject-wise stats
  const subjectProgress = useMemo(() => {
    return subjects.map((subj) => {
      const subjDays = roadmapDays.filter((d) => d.subject.toLowerCase().includes(subj.name.toLowerCase()) || d.subject.toLowerCase().includes(subj.slug.toLowerCase()));
      const completed = subjDays.filter((d) => d.status === "completed").length;
      const total = subjDays.length || 1;
      return {
        name: subj.name,
        color: subj.color,
        completed,
        total,
        percentage: Math.round((completed / total) * 100),
      };
    });
  }, [subjects, roadmapDays]);

  // Weekly study trend data
  const weeklyChartData = [
    { day: "Mon", hours: 3.5 },
    { day: "Tue", hours: 4.0 },
    { day: "Wed", hours: 2.8 },
    { day: "Thu", hours: 5.2 },
    { day: "Fri", hours: 3.8 },
    { day: "Sat", hours: 4.5 },
    { day: "Sun", hours: 2.5 },
  ];

  // Active Job Applications summary
  const activeJobs = useMemo(
    () => jobApplications.filter((j) => !["Rejected", "Withdrawn"].includes(j.status)),
    [jobApplications]
  );

  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted || !isLoaded) {
    return (
      <AppShell>
        <div className="flex h-96 items-center justify-center">
          <div className="h-6 w-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-blue-900/40 via-indigo-950/30 to-slate-900/40 border border-blue-500/20 backdrop-blur-sm">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Welcome back, {profile.full_name}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-medium border border-blue-500/30">
                {profile.target_role}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-slab font-bold tracking-tight text-white">
              Stay disciplined. Day {roadmap.current_day} of your {roadmapDays.length || 182}-day trajectory.
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              You have {tasksRemaining} target{tasksRemaining === 1 ? "" : "s"} remaining today. Overall roadmap progress is at {roadmapPercent}%.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={resetToDefaultData}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800/60 hover:bg-slate-700 text-xs font-medium text-slate-300 transition-colors"
              title="Reset sample seed data"
            >
              <RotateCcw className="h-3.5 w-3.5 text-slate-400" />
              <span>Reset Data</span>
            </button>
            <Link
              href="/roadmap"
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium shadow-md shadow-blue-500/20 transition-all"
            >
              <span>View Roadmap</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* 4 Stat Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Daily Completion */}
          <div className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
              <span className="text-xs font-medium">Today&apos;s Targets</span>
              <Image
                src="/check-badge.png"
                alt="Completed"
                width={32}
                height={32}
                className="w-7 h-7 object-contain drop-shadow-[0_2px_8px_rgba(16,185,129,0.5)]"
              />
            </div>
            <div>
              <div className="text-3xl font-condensed font-bold text-slate-900 dark:text-white tracking-tight">
                {dailyPercent}%
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {todayCompletedTasks} of {todayTasks.length} tasks completed
              </p>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${dailyPercent}%` }}
              />
            </div>
          </div>

          {/* 90-Day Roadmap Progress */}
          <div className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
              <span className="text-xs font-medium">182-Day Roadmap</span>
              <Image
                src="/compass.png"
                alt="Roadmap Compass"
                width={32}
                height={32}
                className="w-7 h-7 object-contain drop-shadow-[0_2px_8px_rgba(234,179,8,0.5)]"
              />
            </div>
            <div>
              <div className="text-3xl font-condensed font-bold text-slate-900 dark:text-white tracking-tight">
                {roadmapPercent}%
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {completedRoadmapDays} / {roadmapDays.length} days achieved
              </p>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${roadmapPercent}%` }}
              />
            </div>
          </div>

          {/* Streak Counter */}
          <div className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
              <span className="text-xs font-medium">Current Streak</span>
              <Image
                src="/streak-flame.png"
                alt="Streak Fire"
                width={32}
                height={32}
                className="w-7 h-7 object-contain drop-shadow-[0_2px_8px_rgba(239,68,68,0.6)]"
              />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white flex items-baseline gap-1">
                <span>{profile.streak_count}</span>
                <span className="text-xs font-normal text-slate-500">Days</span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Consecutive consistency
              </p>
            </div>
            <div className="text-[10px] text-amber-600 dark:text-amber-400 font-medium mt-2 flex items-center gap-1">
              <span>Next target: {profile.streak_count + 1} days</span>
            </div>
          </div>

          {/* Total Study Hours */}
          <div className="rounded-xl p-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
              <span className="text-xs font-medium">Total Study Time</span>
              <Image
                src="/study-clock.png"
                alt="Study Time Clock"
                width={32}
                height={32}
                className="w-7 h-7 object-contain drop-shadow-[0_2px_8px_rgba(59,130,246,0.5)]"
              />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white flex items-baseline gap-1">
                <span>{totalStudyHours}</span>
                <span className="text-xs font-normal text-slate-500">Hours</span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Logged across all disciplines
              </p>
            </div>
            <div className="text-[10px] text-blue-500 dark:text-blue-400 font-medium mt-2">
              Target: 2.0 hrs / day
            </div>
          </div>
        </div>

        {/* Middle Section: Today's Roadmap Day + Today's Planner Tasks */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Roadmap Target Highlight (1 Col) */}
          <div className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-500">
                  Today&apos;s Curriculum Target
                </span>
                <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-300">
                  {currentRoadmapDay ? `Day ${currentRoadmapDay.day_number}` : "Empty"}
                </span>
              </div>

              {currentRoadmapDay ? (
                <div className="mt-4 space-y-2">
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                    {currentRoadmapDay.title}
                  </h3>
                  <span className="inline-block text-[11px] font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-900">
                    {currentRoadmapDay.subject}
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
                    {currentRoadmapDay.description}
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-2">
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                    No Roadmap Targets Added
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Your personal roadmap starts clean without sample data. Add targets in My Roadmap when ready.
                  </p>
                </div>
              )}
            </div>

            <div className="pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Status:{" "}
                <strong className="text-slate-800 dark:text-slate-200 capitalize">
                  {currentRoadmapDay ? currentRoadmapDay.status.replace("_", " ") : "Not Started"}
                </strong>
              </span>
              <Link
                href="/roadmap"
                className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                <span>{currentRoadmapDay ? "Full Day Target" : "Open Roadmap"}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* Today's Planner Tasks (2 Cols) */}
          <div className="lg:col-span-2 rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Today&apos;s Actionable Tasks
                  </h2>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">
                    {tasksRemaining} remaining
                  </span>
                </div>
                <Link
                  href="/planner"
                  className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium flex items-center gap-1"
                >
                  <span>Go to Planner</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              {/* Task list */}
              <div className="mt-3 space-y-2">
                {todayTasks.length === 0 ? (
                  <div className="text-center py-6 text-slate-400 text-xs">
                    No tasks scheduled for today. Use Quick Add to queue a target.
                  </div>
                ) : (
                  todayTasks.map((t) => {
                    const isDone = t.status === "completed";
                    return (
                      <div
                        key={t.id}
                        className={`group flex items-center justify-between p-3 rounded-xl border transition-all text-xs ${
                          isDone
                            ? "bg-slate-50 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800/60 opacity-60"
                            : "bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 hover:border-blue-500/40"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <button
                            type="button"
                            onClick={() => toggleTask(t.id)}
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                              isDone
                                ? "bg-emerald-500/20 border-emerald-500 text-white"
                                : "border-slate-300 dark:border-slate-700 hover:border-blue-500"
                            }`}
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
                              className={`font-medium truncate ${
                                isDone
                                  ? "line-through text-slate-400 dark:text-slate-500"
                                  : "text-slate-900 dark:text-slate-100"
                              }`}
                            >
                              {t.title}
                            </p>
                            {t.subject_name && (
                              <span className="text-[10px] text-slate-500">
                                {t.subject_name}
                              </span>
                            )}
                          </div>
                        </div>

                        <span
                          className={`text-[10px] px-2 py-0.5 rounded font-medium capitalize shrink-0 ${
                            t.priority === "urgent"
                              ? "bg-red-500/10 text-red-500 border border-red-500/20"
                              : t.priority === "high"
                              ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                          }`}
                        >
                          {t.priority}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            <div className="pt-3 text-[11px] text-slate-400">
              Tip: Checking off tasks increments your active daily streak!
            </div>
          </div>
        </div>

        {/* Lower Section: Weekly Progress Chart + Subject Distribution + Career Prep Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weekly Study Hours Chart (2 Cols) */}
          <div className="lg:col-span-2 rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-blue-500" />
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Weekly Study Hours (Hours / Day)
                </h3>
              </div>
              <span className="text-xs text-slate-400">Past 7 Days</span>
            </div>

            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                  <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} unit="h" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #334155",
                      borderRadius: "8px",
                      fontSize: "12px",
                      color: "#f8fafc",
                    }}
                  />
                  <Bar dataKey="hours" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Subject-Wise Mastery Progress */}
          <div className="rounded-2xl p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-purple-500" />
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Subject Coverage
                  </h3>
                </div>
                <Link href="/hub" className="text-xs text-blue-500 hover:underline">
                  Hub
                </Link>
              </div>

              <div className="space-y-3">
                {subjectProgress.length === 0 ? (
                  <div className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                    No subjects created in Learning Hub yet.
                  </div>
                ) : (
                  subjectProgress.map((sp) => (
                    <div key={sp.name} className="space-y-1">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-slate-800 dark:text-slate-200 truncate pr-2">
                          {sp.name}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                          {sp.completed}/{sp.total} ({sp.percentage}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${sp.percentage}%`, backgroundColor: sp.color }}
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Career Preparation Snapshot Footer */}
            <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 font-medium">
                  <Briefcase className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Job Applications Pipeline</span>
                </div>
                <Link href="/jobs" className="text-blue-500 hover:underline text-[11px]">
                  {activeJobs.length} Active
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
