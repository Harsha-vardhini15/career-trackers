"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Lock, Mail, ShieldAlert, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("user1@careertrackers.local");
  const [password, setPassword] = useState("TrackerPass2026!One");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const authorizedUsers = [
    {
      email: "user1@careertrackers.local",
      password: "TrackerPass2026!One",
      label: "User 1: Alex Mercer (Senior Full-Stack Engineer)",
    },
    {
      email: "user2@careertrackers.local",
      password: "TrackerPass2026!Two",
      label: "User 2: Jordan Hayes (Principal Cloud Architect)",
    },
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();
      const matched = authorizedUsers.find((u) => u.email.toLowerCase() === normalizedEmail);

      if (!matched) {
        setError("Access Denied: Public registration is disabled. Only the two authorized accounts are permitted.");
        setLoading(false);
        return;
      }

      if (password !== matched.password) {
        setError("Invalid credentials. Please verify your password.");
        setLoading(false);
        return;
      }

      // Establish session cookie for Next.js middleware and client store
      const sessionData = {
        email: matched.email,
        timestamp: Date.now(),
      };
      document.cookie = `ct_session=${encodeURIComponent(JSON.stringify(sessionData))}; path=/; max-age=2592000; SameSite=Lax`;
      localStorage.setItem("ct_active_user", matched.email);

      router.push("/dashboard");
    } catch {
      setError("An unexpected error occurred during authentication.");
      setLoading(false);
    }
  };

  const selectAuthorizedUser = (user: (typeof authorizedUsers)[0]) => {
    setEmail(user.email);
    setPassword(user.password);
    setError(null);
  };

  return (
    <div
      className="min-h-screen text-slate-100 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/login-bg.jpg')" }}
    >
      {/* Increased Transparency: Ultra-light ambient scrim allowing full visibility of desk, car, and neon graphics */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md space-y-4">
        {/* Brand header */}
        <div className="text-center space-y-1.5">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-black/40 backdrop-blur-md shadow-2xl mb-1 ring-1 ring-emerald-400/40 p-2 overflow-hidden group hover:scale-105 transition-transform duration-300">
            <Image
              src="/app-logo.png"
              alt="Career Trackers Logo"
              width={64}
              height={64}
              priority
              className="w-full h-full object-contain drop-shadow-[0_4px_12px_rgba(16,185,129,0.3)]"
            />
          </div>
          <h1 className="text-3xl font-slab font-bold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            CAREER TRACKERS
          </h1>
          <p className="text-xs text-slate-200 font-condensed tracking-wide drop-shadow-[0_1px_5px_rgba(0,0,0,0.8)]">
            Private 2-User Personal Learning &amp; Career Development Platform
          </p>
        </div>

        {/* Login Card with high glassmorphic transparency */}
        <div className="rounded-2xl border border-emerald-500/30 bg-black/45 backdrop-blur-md p-6 sm:p-7 shadow-[0_0_50px_rgba(0,0,0,0.7)] space-y-4">
          {error && (
            <div className="rounded-lg border border-red-500/50 bg-red-950/70 p-3 text-xs text-red-200 flex items-start gap-2.5">
              <ShieldAlert className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-3.5 text-xs">
            <div className="space-y-1.5">
              <label className="text-slate-200 font-medium block">Authorized Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="user1@careertrackers.local"
                  className="w-full rounded-lg border border-slate-700/80 bg-black/40 backdrop-blur-sm py-2.5 pl-9 pr-3 text-white placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-200 font-medium block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••••••"
                  className="w-full rounded-lg border border-slate-700/80 bg-black/40 backdrop-blur-sm py-2.5 pl-9 pr-3 text-white placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white font-semibold py-2.5 text-xs transition-all shadow-lg shadow-emerald-900/40 disabled:opacity-50 ring-1 ring-emerald-400/40"
            >
              <span>{loading ? "Authenticating..." : "Sign In to Workspace"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Quick Account Switcher for authorized users */}
          <div className="pt-2.5 border-t border-slate-800/80 space-y-2">
            <p className="text-[11px] font-medium text-slate-300 text-center">
              Select Authorized Account:
            </p>
            <div className="space-y-1.5">
              {authorizedUsers.map((user, idx) => (
                <button
                  key={user.email}
                  type="button"
                  onClick={() => selectAuthorizedUser(user)}
                  className={`w-full text-left p-2 rounded-lg border transition-all text-[11px] flex items-center justify-between backdrop-blur-sm ${
                    email === user.email
                      ? "border-emerald-500/80 bg-emerald-950/50 text-emerald-200 shadow-sm ring-1 ring-emerald-500/40"
                      : "border-slate-800/80 bg-black/35 text-slate-300 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  <span className="truncate">{user.label}</span>
                  <span className="text-[10px] text-emerald-400 font-semibold shrink-0 ml-2">User {idx + 1}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-[11px] text-slate-300 font-medium drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
          Career Trackers &bull; Isolated Multi-Tenant Database Architecture
        </p>
      </div>
    </div>
  );
}
