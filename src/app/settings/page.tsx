"use client";

import React, { useState } from "react";
import {
  Settings,
  User,
  Calendar,
  Moon,
  Sun,
  ShieldCheck,
  RotateCcw,
  LogOut,
  Clock,
  Sparkles,
  Check,
} from "lucide-react";
import { AppShell } from "@/components/layout/shell";
import { useStore } from "@/lib/store-context";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const {
    profile,
    settings,
    currentUserEmail,
    updateProfile,
    updateSettings,
    resetToDefaultData,
    switchUser,
    logout,
  } = useStore();

  const [name, setName] = useState(profile.full_name);
  const [currentRole, setCurrentRole] = useState(profile.current_role);
  const [targetRole, setTargetRole] = useState(profile.target_role);
  const [startDate, setStartDate] = useState(settings.roadmap_start_date);
  const [dailyMinutes, setDailyMinutes] = useState(settings.daily_target_minutes);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      full_name: name.trim(),
      current_role: currentRole.trim(),
      target_role: targetRole.trim(),
    });
    updateSettings({
      roadmap_start_date: startDate,
      daily_target_minutes: Number(dailyMinutes),
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const toggleTheme = (theme: "dark" | "light") => {
    updateSettings({ theme });
    if (typeof document !== "undefined") {
      if (theme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  };

  return (
    <AppShell>
      <div className="space-y-6 max-w-4xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div>
            <div className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-blue-500" />
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                Account Settings &amp; Preferences
              </h1>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Configure personal profile, roadmap targets, design theme, and account isolation.
            </p>
          </div>

          {saveSuccess && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-medium animate-fade-in">
              <Check className="h-4 w-4" />
              <span>Settings Saved</span>
            </div>
          )}
        </div>

        {/* 2-User Isolation Status Card */}
        <div className="rounded-2xl p-6 bg-slate-900/60 border border-slate-800 shadow-sm text-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2 text-blue-400 font-semibold text-sm">
              <ShieldCheck className="h-5 w-5" />
              <span>Security &amp; Data Isolation Status</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
              RLS Enforced
            </span>
          </div>

          <p className="text-slate-400 text-xs leading-relaxed">
            This instance is strictly locked to exactly TWO authorized users with Supabase Row Level Security.
            Public registrations are blocked. Neither user has access to each other&apos;s roadmaps, tasks, or jobs.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3 rounded-xl border border-slate-800 bg-slate-950/40 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white">User 1 (Alex Mercer)</span>
                {currentUserEmail.includes("user1") && (
                  <span className="text-[9px] text-emerald-400 font-bold uppercase">Current Session</span>
                )}
              </div>
              <p className="text-[11px] text-slate-400">user1@careertrackers.local</p>
              <button
                type="button"
                onClick={() => switchUser("user1@careertrackers.local")}
                className="mt-2 text-[11px] text-blue-400 hover:underline"
              >
                Switch to User 1 &rarr;
              </button>
            </div>

            <div className="p-3 rounded-xl border border-slate-800 bg-slate-950/40 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white">User 2 (Jordan Hayes)</span>
                {currentUserEmail.includes("user2") && (
                  <span className="text-[9px] text-emerald-400 font-bold uppercase">Current Session</span>
                )}
              </div>
              <p className="text-[11px] text-slate-400">user2@careertrackers.local</p>
              <button
                type="button"
                onClick={() => switchUser("user2@careertrackers.local")}
                className="mt-2 text-[11px] text-blue-400 hover:underline"
              >
                Switch to User 2 &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* Profile Settings Form */}
        <form
          onSubmit={handleSaveProfile}
          className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm space-y-5 text-xs"
        >
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">
            Personal Profile &amp; Role Trajectory
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-400 font-medium mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-medium mb-1">Current Email</label>
              <input
                type="email"
                value={profile.email}
                disabled
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/50 px-3 py-2 text-slate-400 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-400 font-medium mb-1">Current Engineering Role</label>
              <input
                type="text"
                value={currentRole}
                onChange={(e) => setCurrentRole(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-medium mb-1">Target Role (Aim)</label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-slate-400 font-medium mb-1">Roadmap Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <span className="text-[10px] text-slate-400 mt-1 block">
                Changing this re-calculates 90-day milestone deadlines automatically.
              </span>
            </div>
            <div>
              <label className="block text-slate-400 font-medium mb-1">Daily Study Target (Minutes)</label>
              <input
                type="number"
                min="30"
                max="600"
                step="15"
                value={dailyMinutes}
                onChange={(e) => setDailyMinutes(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex justify-end pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium shadow-sm transition-all"
            >
              Save Profile Changes
            </button>
          </div>
        </form>

        {/* Theme & Display Preferences */}
        <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">
            Appearance &amp; Theme
          </h2>

          <div className="grid grid-cols-2 gap-3 max-w-sm">
            <button
              type="button"
              onClick={() => toggleTheme("dark")}
              className={cn(
                "flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-medium transition-all",
                settings.theme === "dark"
                  ? "border-blue-500 bg-blue-950/30 text-white ring-1 ring-blue-500"
                  : "border-slate-200 dark:border-slate-800 text-slate-400 hover:text-white"
              )}
            >
              <Moon className="h-4 w-4 text-blue-400" />
              <span>Dark Theme</span>
            </button>

            <button
              type="button"
              onClick={() => toggleTheme("light")}
              className={cn(
                "flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-medium transition-all",
                settings.theme === "light"
                  ? "border-blue-500 bg-blue-50 text-slate-900 ring-1 ring-blue-500"
                  : "border-slate-200 dark:border-slate-800 text-slate-400 hover:text-white"
              )}
            >
              <Sun className="h-4 w-4 text-amber-500" />
              <span>Light Theme</span>
            </button>
          </div>
        </div>

        {/* Data Reset & Sign Out Actions */}
        <div className="rounded-2xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">
            System Maintenance &amp; Session
          </h2>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-slate-800 dark:text-slate-200">Reset Demo Seed Data</p>
              <p className="text-[11px] text-slate-400">
                Restores standard 90-day targets, curriculum days, and sample progress for this user.
              </p>
            </div>
            <button
              type="button"
              onClick={resetToDefaultData}
              className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Curriculum Data</span>
            </button>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <p className="font-semibold text-red-500">Sign Out</p>
              <p className="text-[11px] text-slate-400">Terminate current session and clear local auth tokens.</p>
            </div>
            <button
              type="button"
              onClick={logout}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white font-medium shadow-sm transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
