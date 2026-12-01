"use client";

import React, { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  Bell,
  Plus,
  Flame,
  Sun,
  Moon,
  Search,
  CheckCircle2,
  Calendar,
} from "lucide-react";
import { useStore } from "@/lib/store-context";
import { cn } from "@/lib/utils";

interface TopbarProps {
  setMobileOpen: (open: boolean) => void;
  onOpenQuickAdd: () => void;
}

const routeTitles: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": { title: "Overview", subtitle: "Real-time personal performance & learning metrics" },
  "/roadmap": { title: "182-Day Roadmap", subtitle: "Software Testing daily concepts, practical tasks & 26 weekly milestones" },
  "/dsa-quest": { title: "DSA Quest", subtitle: "7 Weeks, 7 Stations — Gamified algorithmic mastery roadmap" },
  "/pattern-clues": { title: "Pattern Clues", subtitle: "20-clue problem decoder & multi-pattern constraint reference" },
  "/hub": { title: "Learning Hub", subtitle: "Subjects, curated topics, notes and reference documentation" },
  "/planner": { title: "Daily Planner", subtitle: "Actionable tasks, priority queuing and completion tracking" },
  "/timetable": { title: "Timetable & Schedule", subtitle: "Weekly time-blocking, study sessions and recovery slots" },
  "/analytics": { title: "Progress Analytics", subtitle: "Persisted trends, study duration curves and subject coverage" },
  "/career": { title: "Career Development", subtitle: "Skill matrices, target roles, resumes and interview question bank" },
  "/jobs": { title: "Job Application Tracker", subtitle: "Pipeline management, interview rounds and follow-ups" },
  "/resources": { title: "Resource Bank", subtitle: "Central library of articles, documentation, books and videos" },
  "/settings": { title: "Settings", subtitle: "Account preferences, roadmap scheduling and data control" },
};

export function Topbar({ setMobileOpen, onOpenQuickAdd }: TopbarProps) {
  const pathname = usePathname();
  const { profile, notifications, markNotificationRead, settings, updateSettings } = useStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const unreadCount = notifications.filter((n) => !n.is_read).length;
  const pageMeta =
    routeTitles[pathname] ||
    (pathname.startsWith("/dsa-quest/")
      ? { title: "DSA Quest — Station", subtitle: "Complete mandatory concepts & problems to unlock the next stage" }
      : { title: "Career Trackers", subtitle: "Personal Development Platform" });

  const [todayFormatted, setTodayFormatted] = useState("Sat, Nov 28, 2026");

  React.useEffect(() => {
    setTodayFormatted(
      new Date().toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    );
  }, []);

  const toggleTheme = () => {
    const nextTheme = settings.theme === "dark" ? "light" : "dark";
    updateSettings({ theme: nextTheme });
    if (typeof document !== "undefined") {
      if (nextTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b px-4 lg:px-8 bg-white/80 dark:bg-[#0b0f19]/80 backdrop-blur-md border-slate-200 dark:border-slate-800 transition-colors">
      {/* Left side: Hamburger + Page Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Open mobile menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <h1 className="text-base lg:text-lg font-semibold tracking-tight text-slate-900 dark:text-white leading-tight">
              {pageMeta.title}
            </h1>
          </div>
          <p className="hidden sm:block text-[11px] text-slate-500 dark:text-slate-400">
            {pageMeta.subtitle}
          </p>
        </div>
      </div>

      {/* Right side: Streak pill, Date, Search, Quick Add, Notifications, Theme */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Streak Indicator Pill */}
        <div
          className="hidden md:flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 shadow-sm"
          title={`Daily Streak: ${profile.streak_count} consecutive days active`}
        >
          <Image
            src="/streak-flame.png"
            alt="Streak Fire"
            width={16}
            height={16}
            className="w-4 h-4 object-contain inline-block drop-shadow-[0_2px_6px_rgba(239,68,68,0.5)] animate-pulse"
          />
          <span>{profile.streak_count} Day Streak</span>
        </div>

        {/* Date display */}
        <div className="hidden xl:flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/50">
          <Calendar className="h-3.5 w-3.5 text-blue-500" />
          <span>{todayFormatted}</span>
        </div>

        {/* Quick Add Button */}
        <button
          onClick={onOpenQuickAdd}
          className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm hover:bg-blue-500 transition-colors shadow-blue-500/20"
          title="Quick Add Target, Task, or Job"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Quick Add</span>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white shadow">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-3 shadow-xl z-50 text-xs">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                <span className="font-semibold text-slate-900 dark:text-white">Notifications</span>
                <span className="text-[10px] text-slate-400">{unreadCount} unread</span>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="text-center text-slate-400 py-3">No notifications</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationRead(n.id)}
                      className={cn(
                        "rounded-lg p-2.5 transition-colors cursor-pointer border",
                        n.is_read
                          ? "bg-slate-50/50 dark:bg-slate-800/30 border-transparent text-slate-500 dark:text-slate-400"
                          : "bg-blue-50/50 dark:bg-blue-950/20 border-blue-200/50 dark:border-blue-900/50 text-slate-800 dark:text-slate-200"
                      )}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{n.title}</span>
                        {!n.is_read && (
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                        )}
                      </div>
                      <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                        {n.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title={`Switch to ${settings.theme === "dark" ? "Light" : "Dark"} mode`}
        >
          {settings.theme === "dark" ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-700" />}
        </button>
      </div>
    </header>
  );
}
