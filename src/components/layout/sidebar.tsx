"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Compass,
  GraduationCap,
  CheckSquare,
  CalendarDays,
  LineChart,
  Briefcase,
  Layers,
  Bookmark,
  Settings,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  LogOut,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/lib/store-context";
import { cn } from "@/lib/utils";

interface SidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

const navItems = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "My Roadmap", href: "/roadmap", icon: Compass },
  { name: "Learning Hub", href: "/hub", icon: GraduationCap },
  { name: "Daily Planner", href: "/planner", icon: CheckSquare },
  { name: "Timetable", href: "/timetable", icon: CalendarDays },
  { name: "Progress Analytics", href: "/analytics", icon: LineChart },
  { name: "Career Development", href: "/career", icon: Layers },
  { name: "Job Tracker", href: "/jobs", icon: Briefcase },
  { name: "Resources", href: "/resources", icon: Bookmark },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar({ mobileOpen, setMobileOpen }: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const { profile, currentUserEmail, switchUser, logout } = useStore();

  const isUserOne = currentUserEmail.includes("user1");

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={cn(
          "fixed top-0 bottom-0 left-0 z-50 flex flex-col border-r transition-all duration-300 ease-in-out",
          "bg-[#0d131f] border-[#1e293b] text-slate-200",
          collapsed ? "w-20" : "w-64",
          // Mobile state
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-[#1e293b]/70">
          <Link href="/dashboard" className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 text-white font-bold shadow-md shadow-blue-500/20">
              <Sparkles className="h-5 w-5" />
            </div>
            {!collapsed && (
              <div className="flex flex-col">
                <span className="font-slab font-bold text-sm tracking-tight text-white leading-none">
                  CAREER TRACKERS
                </span>
                <span className="text-[10px] text-slate-400 font-condensed tracking-widest uppercase mt-0.5">
                  Private Edition
                </span>
              </div>
            )}
          </Link>

          {/* Desktop collapse toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2.5 font-condensed font-medium text-[13px] tracking-wide transition-all duration-150",
                  isActive
                    ? "bg-blue-600 text-white shadow-sm shadow-blue-500/25"
                    : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
                )}
                title={collapsed ? item.name : undefined}
              >
                <Icon
                  className={cn(
                    "h-4 w-4 shrink-0 transition-transform group-hover:scale-105",
                    isActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"
                  )}
                />
                {!collapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* User Isolation & Profile Switcher Footer */}
        <div className="p-3 border-t border-[#1e293b]/70 space-y-2">
          {/* Active Account Identity Card */}
          <div
            className={cn(
              "rounded-lg p-2.5 transition-colors bg-slate-900/60 border border-slate-800/80 flex items-center gap-2.5",
              collapsed ? "justify-center" : "justify-between"
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-semibold text-xs ring-2 ring-blue-500/30">
                {profile.full_name?.charAt(0) || "U"}
              </div>
              {!collapsed && (
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-white">
                    {profile.full_name || "Authorized User"}
                  </p>
                  <p className="truncate text-[10px] text-slate-400">
                    {currentUserEmail}
                  </p>
                </div>
              )}
            </div>

            {!collapsed && (
              <span className="shrink-0 inline-flex items-center rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-medium text-emerald-400 border border-emerald-500/20">
                Active
              </span>
            )}
          </div>

          {/* Quick User Switcher to demonstrate Strict 2-User Isolation */}
          {!collapsed && (
            <div className="pt-1">
              <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1 px-1">
                <span>Account Isolation:</span>
                <span className="font-mono text-slate-300">2 Users</span>
              </div>
              <div className="grid grid-cols-2 gap-1 text-[11px]">
                <button
                  type="button"
                  onClick={() => switchUser("user1@careertrackers.local")}
                  className={cn(
                    "flex items-center justify-center gap-1 rounded py-1 px-1.5 font-medium transition-colors border",
                    isUserOne
                      ? "bg-blue-600/30 border-blue-500/50 text-blue-300"
                      : "bg-slate-800/40 border-slate-700/50 text-slate-400 hover:text-white"
                  )}
                  title="Switch to User 1 (Alex Mercer)"
                >
                  <UserCheck className="h-3 w-3" />
                  <span>User 1</span>
                </button>
                <button
                  type="button"
                  onClick={() => switchUser("user2@careertrackers.local")}
                  className={cn(
                    "flex items-center justify-center gap-1 rounded py-1 px-1.5 font-medium transition-colors border",
                    !isUserOne
                      ? "bg-blue-600/30 border-blue-500/50 text-blue-300"
                      : "bg-slate-800/40 border-slate-700/50 text-slate-400 hover:text-white"
                  )}
                  title="Switch to User 2 (Jordan Hayes)"
                >
                  <UserCheck className="h-3 w-3" />
                  <span>User 2</span>
                </button>
              </div>
            </div>
          )}

          {/* Logout Button */}
          <button
            onClick={logout}
            className={cn(
              "w-full flex items-center gap-2 rounded-lg py-2 px-3 text-xs font-medium text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors",
              collapsed && "justify-center px-0"
            )}
            title="Sign Out"
          >
            <LogOut className="h-4 w-4" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
