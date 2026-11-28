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
    <div className="min-h-screen bg-[#070b12] text-slate-100 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md space-y-6">
        {/* Brand header */}
        <div className="text-center space-y-2">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 shadow-lg shadow-blue-500/25 text-white mb-2">
            <Sparkles className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">CAREER TRACKERS</h1>
          <p className="text-xs text-slate-400">
            Private 2-User Personal Learning & Career Development Platform
          </p>
        </div>

        {/* Security badge notice */}
        <div className="rounded-xl border border-blue-500/20 bg-blue-950/30 p-3.5 text-xs text-slate-300 space-y-1">
          <div className="flex items-center gap-2 text-blue-400 font-semibold">
            <UserCheck className="h-4 w-4" />
            <span>Strict 2-User Access System</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Public sign-up is disabled. Data between User 1 and User 2 is strictly isolated via PostgreSQL Row Level Security.
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl border border-slate-800 bg-[#0f172a]/90 backdrop-blur-xl p-6 sm:p-8 shadow-2xl space-y-5">
          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-950/40 p-3 text-xs text-red-300 flex items-start gap-2.5">
              <ShieldAlert className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium block">Authorized Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="user1@careertrackers.local"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900/80 py-2.5 pl-9 pr-3 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••••••"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900/80 py-2.5 pl-9 pr-3 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 text-xs transition-all shadow-md shadow-blue-600/30 disabled:opacity-50"
            >
              <span>{loading ? "Authenticating..." : "Sign In to Workspace"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Quick Account Switcher for authorized users */}
          <div className="pt-3 border-t border-slate-800 space-y-2">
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
                      ? "border-blue-500/60 bg-blue-900/30 text-blue-200"
                      : "border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  }`}
                >
                  <span className="truncate">{user.label}</span>
                  <span className="text-[10px] text-blue-400 shrink-0 ml-2">User {idx + 1}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-[11px] text-slate-500">
          Career Trackers &bull; Isolated Multi-Tenant Database Architecture
        </p>
      </div>
    </div>
  );
}
