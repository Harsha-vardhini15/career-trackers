"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Crown, Sparkles, Unlock, ArrowRight, X, Trophy } from "lucide-react";
import { UnlockCelebrationEvent } from "./use-dsa-quest";
import { getStationById } from "@/lib/dsa-quest-curriculum";

interface UnlockCelebrationModalProps {
  event: UnlockCelebrationEvent | null;
  onClose: () => void;
}

export function UnlockCelebrationModal({
  event,
  onClose,
}: UnlockCelebrationModalProps) {
  useEffect(() => {
    if (!event) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [event, onClose]);

  const completedStation = event ? getStationById(event.completedStationId) : null;
  const nextStation = event?.newlyUnlockedStationId
    ? getStationById(event.newlyUnlockedStationId)
    : null;

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="unlock-celebration-title"
        >
          <motion.div
            initial={{ scale: 0.86, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className={`relative w-full max-w-md overflow-hidden rounded-2xl border p-6 shadow-2xl ${
              event.finalDpJustUnlocked
                ? "border-amber-400/60 bg-gradient-to-b from-[#1a1625] via-[#111827] to-[#0b0f19]"
                : "border-emerald-500/40 bg-gradient-to-b from-[#0f1f1c] via-[#111827] to-[#0b0f19]"
            }`}
          >
            {/* Ambient Glow */}
            <div
              className={`pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-48 w-48 rounded-full blur-3xl ${
                event.finalDpJustUnlocked ? "bg-amber-500/25" : "bg-emerald-500/25"
              }`}
            />

            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
              aria-label="Close celebration modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative z-10 flex flex-col items-center text-center space-y-4">
              <motion.div
                initial={{ rotate: -15, scale: 0.6 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.1 }}
                className={`flex h-20 w-20 items-center justify-center rounded-2xl border shadow-xl ${
                  event.finalDpJustUnlocked
                    ? "border-amber-400/50 bg-amber-500/20 text-amber-300 shadow-amber-500/25"
                    : "border-emerald-400/50 bg-emerald-500/20 text-emerald-300 shadow-emerald-500/25"
                }`}
              >
                {event.finalDpJustUnlocked ? (
                  <Crown className="h-10 w-10 text-amber-400" />
                ) : event.completedStationId === "final-dp" ? (
                  <Trophy className="h-10 w-10 text-amber-400" />
                ) : (
                  <Unlock className="h-10 w-10 text-emerald-400" />
                )}
              </motion.div>

              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300 border border-white/10">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  <span>
                    {event.finalDpJustUnlocked
                      ? "Congratulations! All 7 Stations Cleared!"
                      : event.completedStationId === "final-dp"
                      ? "Grand Quest Mastered!"
                      : "Station 100% Mastered!"}
                  </span>
                </div>

                <h2
                  id="unlock-celebration-title"
                  className="text-2xl font-slab font-bold text-white pt-1"
                >
                  {event.finalDpJustUnlocked
                    ? "Final Destination Unlocked!"
                    : event.completedStationId === "final-dp"
                    ? "DSA Quest Complete!"
                    : "Next Station Unlocked!"}
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {event.finalDpJustUnlocked ? (
                    <>
                      Incredible consistency! By conquering <strong className="text-white">{completedStation?.fullTitle}</strong>, you have unlocked the legendary{" "}
                      <strong className="text-amber-300">FINAL DESTINATION – Dynamic Programming (DP)</strong>.
                    </>
                  ) : nextStation ? (
                    <>
                      You completed all mandatory concepts and practice problems in{" "}
                      <strong className="text-white">{completedStation?.fullTitle}</strong>.{" "}
                      <strong className="text-blue-300">{nextStation.fullTitle}</strong> is now open on your adventure map!
                    </>
                  ) : (
                    <>
                      You conquered <strong className="text-amber-300">Dynamic Programming (DP)</strong> and completed the entire 7-Week DSA Quest!
                    </>
                  )}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row w-full gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition-colors"
                >
                  Stay Here
                </button>
                {nextStation ? (
                  <Link
                    href={`/dsa-quest/${nextStation.slug}`}
                    onClick={onClose}
                    className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-all ${
                      event.finalDpJustUnlocked
                        ? "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950"
                        : "bg-blue-600 hover:bg-blue-500"
                    }`}
                  >
                    <span>
                      {event.finalDpJustUnlocked
                        ? "Enter Final DP Arena"
                        : `Start ${nextStation.weekLabel}`}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <Link
                    href="/dsa-quest"
                    onClick={onClose}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-all"
                  >
                    <span>View Adventure Map</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
