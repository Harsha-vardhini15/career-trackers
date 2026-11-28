"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Lock, Mail, ShieldAlert, ArrowRight, UserCheck } from "lucide-react";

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
      {/* Dark tint overlay with subtle green & indigo radial glows for legibility and atmosphere */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070b12] via-black/40 to-[#070b12]/80 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md space-y-5">
        {/* Brand header */}
        <div className="text-center space-y-2">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 via-blue-600 to-indigo-500 shadow-lg shadow-emerald-500/20 text-white mb-1 ring-1 ring-emerald-400/30">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-slab font-bold tracking-tight text-white drop-shadow-md">
            CAREER TRACKERS
          </h1>
          <p className="text-xs text-slate-300 font-condensed tracking-wide drop-shadow">
            Private 2-User Personal Learning &amp; Career Development Platform
          </p>
        </div>

        {/* Security badge notice */}
        <div className="rounded-xl border border-emerald-500/30 bg-black/60 backdrop-blur-md p-3.5 text-xs text-slate-200 shadow-lg">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold">
            <UserCheck className="h-4 w-4" />
            <span>Strict 2-User Access System</span>
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed mt-1">
            Public sign-up is disabled. Data between User 1 and User 2 is strictly isolated via PostgreSQL Row Level Security.
          </p>
        </div>

        {/* Login Card with glassmorphism */}
        <div className="rounded-2xl border border-slate-800/90 bg-[#0d1424]/85 backdrop-blur-xl p-6 sm:p-8 shadow-[0_0_40px_rgba(0,0,0,0.8)] space-y-5">
          {error && (
            <div className="rounded-lg border border-red-500/40 bg-red-950/60 p-3 text-xs text-red-200 flex items-start gap-2.5">
              <ShieldAlert className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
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
                  className="w-full rounded-lg border border-slate-700/80 bg-black/50 py-2.5 pl-9 pr-3 text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors"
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
                  className="w-full rounded-lg border border-slate-700/80 bg-black/50 py-2.5 pl-9 pr-3 text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-500 hover:to-blue-500 text-white font-semibold py-2.5 text-xs transition-all shadow-lg shadow-emerald-900/30 disabled:opacity-50"
            >
              <span>{loading ? "Authenticating..." : "Sign In to Workspace"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Quick Account Switcher for authorized users */}
          <div className="pt-3 border-t border-slate-800/80 space-y-2">
            <p className="text-[11px] font-medium text-slate-400 text-center">
              Select Authorized Account:
            </p>
            <div className="space-y-1.5">
              {authorizedUsers.map((user, idx) => (
                <button
                  key={user.email}
                  type="button"
                  onClick={() => selectAuthorizedUser(user)}
                  className={`w-full text-left p-2 rounded-lg border transition-all text-[11px] flex items-center justify-between ${
                    email === user.email
                      ? "border-emerald-500/70 bg-emerald-950/40 text-emerald-200 shadow-sm"
                      : "border-slate-800 bg-black/30 text-slate-400 hover:border-slate-700 hover:text-slate-200"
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
        <p className="text-center text-[11px] text-slate-400 font-medium drop-shadow">
          Career Trackers &bull; Isolated Multi-Tenant Database Architecture
        </p>
      </div>
    </div>
  );
}
