"use client";

import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  Lock,
  Check,
  ArrowRight,
  Crown,
  Sparkles,
  BookOpen,
  Code2,
  ShieldAlert,
} from "lucide-react";
import { DsaStationId, DsaStationProgress } from "@/types/dsa-quest";
import { getStationById } from "@/lib/dsa-quest-curriculum";
import { cn } from "@/lib/utils";

interface AdventureMapProps {
  stations: DsaStationProgress[];
}

interface PathSegment {
  id: string;
  d: string;
  isTraversed: boolean; // both ends unlocked or source completed
  isCompletedPath: boolean; // source completed
}

export function AdventureMap({ stations }: AdventureMapProps) {
  const mainStations = useMemo(
    () => stations.filter((s) => !s.station.isFinalDestination),
    [stations]
  );
  const dpStation = useMemo(
    () => stations.find((s) => s.station.isFinalDestination),
    [stations]
  );

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const checkpointRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [segments, setSegments] = useState<PathSegment[]>([]);
  const [svgSize, setSvgSize] = useState<{ width: number; height: number }>({
    width: 1000,
    height: 1200,
  });
  const [lockedFeedbackId, setLockedFeedbackId] = useState<DsaStationId | null>(null);
  const [lockedMessage, setLockedMessage] = useState<string | null>(null);

  // Measure actual checkpoint node centers so curved SVG connectors snap cleanly across desktop, tablet & mobile
  useLayoutEffect(() => {
    const computePaths = () => {
      const container = mapContainerRef.current;
      if (!container) return;

      const containerRect = container.getBoundingClientRect();
      const orderedNodes = [...mainStations, ...(dpStation ? [dpStation] : [])];
      const nextSegments: PathSegment[] = [];

      for (let i = 0; i < orderedNodes.length - 1; i++) {
        const elA = checkpointRefs.current[i];
        const elB = checkpointRefs.current[i + 1];
        if (!elA || !elB) continue;

        const rA = elA.getBoundingClientRect();
        const rB = elB.getBoundingClientRect();

        const x1 = rA.left - containerRect.left + rA.width / 2;
        const y1 = rA.top - containerRect.top + rA.height / 2;
        const x2 = rB.left - containerRect.left + rB.width / 2;
        const y2 = rB.top - containerRect.top + rB.height / 2;

        const dy = y2 - y1;
        const cp1x = x1;
        const cp1y = y1 + dy * 0.55;
        const cp2x = x2;
        const cp2y = y1 + dy * 0.45;

        const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;

        const src = orderedNodes[i];
        const dst = orderedNodes[i + 1];

        nextSegments.push({
          id: `${src.station.id}->${dst.station.id}`,
          d,
          isCompletedPath: src.isCompleted,
          isTraversed: src.isCompleted && dst.isUnlocked,
        });
      }

      const nextWidth = Math.max(Math.round(containerRect.width), 1);
      const nextHeight = Math.max(Math.round(containerRect.height), 1);

      setSvgSize((prev) =>
        prev.width === nextWidth && prev.height === nextHeight
          ? prev
          : { width: nextWidth, height: nextHeight }
      );
      setSegments((prev) => {
        if (
          prev.length === nextSegments.length &&
          prev.every(
            (seg, index) =>
              seg.id === nextSegments[index].id &&
              seg.d === nextSegments[index].d &&
              seg.isTraversed === nextSegments[index].isTraversed &&
              seg.isCompletedPath === nextSegments[index].isCompletedPath
          )
        ) {
          return prev;
        }
        return nextSegments;
      });
    };

    computePaths();
    if (typeof window === "undefined" || typeof ResizeObserver === "undefined") return;

    const ro = new ResizeObserver(() => {
      computePaths();
    });
    if (mapContainerRef.current) {
      ro.observe(mapContainerRef.current);
    }
    window.addEventListener("resize", computePaths);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", computePaths);
    };
  }, [mainStations, dpStation]);

  const handleLockedClick = (progress: DsaStationProgress) => {
    const prereq = progress.station.prerequisiteStationId
      ? getStationById(progress.station.prerequisiteStationId)
      : null;

    setLockedFeedbackId(progress.station.id);
    setLockedMessage(
      progress.station.isFinalDestination
        ? "FINAL DESTINATION Locked: Complete all 7 stations (Week 1 – Week 7) at 100% to unlock Dynamic Programming."
        : prereq
        ? `${progress.station.fullTitle} is locked. Reach 100% in ${prereq.fullTitle} first!`
        : "This stage is currently locked."
    );

    setTimeout(() => {
      setLockedFeedbackId((curr) => (curr === progress.station.id ? null : curr));
    }, 600);
  };

  return (
    <div className="space-y-4">
      {/* Locked Station Notification Banner (when user clicks a locked node) */}
      {lockedMessage && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200"
          role="alert"
        >
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="h-4 w-4 text-amber-400 shrink-0" />
            <span>{lockedMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setLockedMessage(null)}
            className="text-[11px] font-semibold text-amber-300 hover:text-white"
          >
            Dismiss
          </button>
        </motion.div>
      )}

      {/* Map Canvas Container */}
      <div
        ref={mapContainerRef}
        className="relative rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-gradient-to-b from-slate-100/80 via-slate-50 to-slate-100/60 dark:from-[#0c1220] dark:via-[#090e1a] dark:to-[#0d1424] px-4 py-10 sm:px-8 lg:px-12 overflow-hidden shadow-inner"
      >
        {/* Subtle decorative background grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Winding SVG Path Connector Layer */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full z-0"
          viewBox={`0 0 ${svgSize.width} ${svgSize.height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="dsaPathActiveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
            <filter id="dsaPathGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {segments.map((seg, idx) => (
            <g key={seg.id}>
              {/* Base track */}
              <path
                d={seg.d}
                fill="none"
                stroke={seg.isTraversed ? "rgba(16, 185, 129, 0.2)" : "rgba(100, 116, 139, 0.28)"}
                strokeWidth={seg.isTraversed ? 10 : 6}
                strokeLinecap="round"
                strokeDasharray={seg.isTraversed ? undefined : "8 10"}
              />

              {/* Highlighted animated energy trail for unlocked segments */}
              {seg.isTraversed && (
                <motion.path
                  d={seg.d}
                  fill="none"
                  stroke="url(#dsaPathActiveGrad)"
                  strokeWidth={4}
                  strokeLinecap="round"
                  filter="url(#dsaPathGlow)"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.9, delay: idx * 0.08, ease: "easeOut" }}
                />
              )}
            </g>
          ))}
        </svg>

        {/* Alternating Left/Right 7 Stations */}
        <div className="relative z-10 max-w-5xl mx-auto space-y-12 md:space-y-16">
          {mainStations.map((progress, idx) => {
            const isLeft = idx % 2 === 0;
            const { station, status } = progress;
            const isLocked = status === "locked";
            const isCompleted = status === "completed";
            const isActive = status === "active";
            const isShaking = lockedFeedbackId === station.id;

            const nodeContent = (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={
                  isShaking
                    ? { x: [0, -6, 6, -4, 4, 0], opacity: 1, y: 0 }
                    : { opacity: 1, y: 0 }
                }
                transition={{ duration: isShaking ? 0.35 : 0.45, delay: isShaking ? 0 : idx * 0.05 }}
                className="flex flex-col items-center w-full"
              >
                {/* Circular Checkpoint Node */}
                <div
                  ref={(el) => {
                    checkpointRefs.current[idx] = el;
                  }}
                  className={cn(
                    "relative mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 font-slab font-bold text-base transition-all duration-300 z-10",
                    isCompleted &&
                      "border-emerald-400 bg-emerald-950/90 text-emerald-300 shadow-[0_0_28px_rgba(16,185,129,0.55)]",
                    isActive &&
                      "border-blue-400 bg-blue-950/95 text-white shadow-[0_0_30px_rgba(59,130,246,0.65)] ring-4 ring-blue-500/25",
                    isLocked &&
                      "border-slate-300 dark:border-slate-700 bg-slate-200 dark:bg-slate-900/95 text-slate-400 dark:text-slate-500 shadow-md"
                  )}
                >
                  {/* Active Pulse Halo */}
                  {isActive && (
                    <span className="pointer-events-none absolute inset-0 rounded-full border-2 border-blue-400/60 animate-ping" />
                  )}

                  {isCompleted ? (
                    <div className="flex flex-col items-center leading-none">
                      <span className="text-xs font-bold">W{station.stageNumber}</span>
                      <Check className="h-4 w-4 text-emerald-400 mt-0.5" strokeWidth={3} />
                    </div>
                  ) : isLocked ? (
                    <div className="flex flex-col items-center leading-none">
                      <Lock className="h-4 w-4 mb-0.5" />
                      <span className="text-[10px]">W{station.stageNumber}</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center leading-none">
                      <span className="text-[10px] uppercase tracking-wider text-blue-300">
                        Week
                      </span>
                      <span className="text-lg leading-none">{station.stageNumber}</span>
                    </div>
                  )}

                  {/* Green Check Badge corner pin for completed */}
                  {isCompleted && (
                    <div className="absolute -right-1 -top-1">
                      <Image
                        src="/check-badge.png"
                        alt="Completed"
                        width={22}
                        height={22}
                        className="h-5 w-5 object-contain drop-shadow-[0_2px_6px_rgba(16,185,129,0.7)]"
                      />
                    </div>
                  )}
                </div>

                {/* Station Card */}
                <div
                  className={cn(
                    "w-full rounded-2xl border p-5 backdrop-blur-md transition-all duration-300",
                    isCompleted &&
                      "border-emerald-500/40 bg-white/95 dark:bg-[#0f1d1d]/90 shadow-[0_8px_30px_rgba(16,185,129,0.12)] hover:border-emerald-400/70 hover:-translate-y-0.5",
                    isActive &&
                      "border-blue-500/50 bg-white dark:bg-[#111b30]/95 shadow-[0_10px_35px_rgba(59,130,246,0.2)] hover:border-blue-400 hover:-translate-y-0.5",
                    isLocked &&
                      "border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-[#0d121d]/80 opacity-75 cursor-not-allowed"
                  )}
                >
                  {/* Top Row: Week badge + Status badge */}
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold border",
                        isCompleted &&
                          "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30",
                        isActive &&
                          "bg-blue-500/15 text-blue-600 dark:text-blue-300 border-blue-500/35",
                        isLocked &&
                          "bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700"
                      )}
                    >
                      <span>{station.weekLabel}</span>
                      <span>•</span>
                      <span>Station {station.stageNumber}</span>
                    </span>

                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                        isCompleted &&
                          "bg-emerald-500/20 text-emerald-500 dark:text-emerald-300",
                        isActive &&
                          "bg-blue-600 text-white shadow-sm shadow-blue-500/30",
                        isLocked &&
                          "bg-slate-200 dark:bg-slate-800 text-slate-500"
                      )}
                    >
                      {isLocked && <Lock className="h-2.5 w-2.5" />}
                      {isCompleted ? "Completed" : isActive ? "Active" : "Locked"}
                    </span>
                  </div>

                  {/* Topic Title & Subtitle */}
                  <h3
                    className={cn(
                      "text-lg font-slab font-bold tracking-tight",
                      isLocked
                        ? "text-slate-500 dark:text-slate-400"
                        : "text-slate-900 dark:text-white"
                    )}
                  >
                    {station.topicName}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {station.subtitle}
                  </p>

                  {/* Metrics Row: Problems & Concepts & % */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <Code2 className="h-3.5 w-3.5 text-blue-400" />
                        {progress.problemsCompleted}/{progress.totalProblems} Problems
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                        <BookOpen className="h-3.5 w-3.5" />
                        {progress.conceptsCompleted}/{progress.totalConcepts} Concepts
                      </span>
                    </div>

                    <span
                      className={cn(
                        "font-condensed font-bold text-sm",
                        isCompleted
                          ? "text-emerald-500 dark:text-emerald-400"
                          : isActive
                          ? "text-blue-600 dark:text-blue-400"
                          : "text-slate-400"
                      )}
                    >
                      {progress.completionPercentage}%
                    </span>
                  </div>

                  {/* Station Progress Bar */}
                  <div className="mt-2 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        isCompleted
                          ? "bg-emerald-500"
                          : isActive
                          ? "bg-gradient-to-r from-blue-600 to-cyan-400"
                          : "bg-slate-600"
                      )}
                      style={{ width: `${progress.completionPercentage}%` }}
                    />
                  </div>

                  {/* Footer CTA */}
                  <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between text-xs">
                    {isLocked ? (
                      <span className="text-[11px] text-slate-500 flex items-center gap-1.5">
                        <Lock className="h-3 w-3" />
                        Complete Week {station.stageNumber - 1} (100%) to unlock
                      </span>
                    ) : (
                      <>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          {isCompleted
                            ? "Mastered • Click to review"
                            : `${progress.totalMandatory - progress.mandatoryCompleted} mandatory tasks left`}
                        </span>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 font-semibold",
                            isCompleted ? "text-emerald-400" : "text-blue-400"
                          )}
                        >
                          <span>{isCompleted ? "Review Station" : "Enter Station"}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            );

            return (
              <div
                key={station.id}
                className={cn(
                  "flex w-full",
                  isLeft ? "justify-start" : "justify-end"
                )}
              >
                <div className="w-full md:w-[46%]">
                  {isLocked ? (
                    <button
                      type="button"
                      onClick={() => handleLockedClick(progress)}
                      className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl"
                      aria-label={`${station.fullTitle} (Locked)`}
                    >
                      {nodeContent}
                    </button>
                  ) : (
                    <Link
                      href={`/dsa-quest/${station.slug}`}
                      className="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl"
                      aria-label={`Open ${station.fullTitle}`}
                    >
                      {nodeContent}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}

          {/* FINAL DESTINATION – Dynamic Programming (DP) */}
          {dpStation && (
            <div className="pt-6 flex justify-center">
              <div className="w-full max-w-xl">
                {(() => {
                  const isLocked = !dpStation.isUnlocked;
                  const isCompleted = dpStation.isCompleted;
                  const isShaking = lockedFeedbackId === dpStation.station.id;

                  const dpCard = (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={
                        isShaking
                          ? { x: [0, -6, 6, -4, 4, 0], opacity: 1, y: 0 }
                          : { opacity: 1, y: 0 }
                      }
                      transition={{ duration: isShaking ? 0.35 : 0.5 }}
                      className="flex flex-col items-center"
                    >
                      {/* Grand Checkpoint Crest */}
                      <div
                        ref={(el) => {
                          checkpointRefs.current[mainStations.length] = el;
                        }}
                        className={cn(
                          "relative mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 transition-all duration-500 z-10",
                          isCompleted
                            ? "border-amber-300 bg-gradient-to-br from-amber-500/30 to-emerald-600/30 text-amber-300 shadow-[0_0_40px_rgba(245,158,11,0.7)]"
                            : dpStation.isUnlocked
                            ? "border-amber-400 bg-gradient-to-br from-amber-500/25 via-indigo-900 to-slate-900 text-amber-300 shadow-[0_0_36px_rgba(245,158,11,0.55)] ring-4 ring-amber-400/25"
                            : "border-slate-700 bg-slate-900 text-slate-500 shadow-lg"
                        )}
                      >
                        {dpStation.isUnlocked && !isCompleted && (
                          <span className="pointer-events-none absolute inset-0 rounded-full border-2 border-amber-400/50 animate-ping" />
                        )}
                        {isLocked ? (
                          <Lock className="h-7 w-7" />
                        ) : (
                          <Crown className="h-8 w-8 text-amber-400" />
                        )}
                      </div>

                      {/* Final Destination Card */}
                      <div
                        className={cn(
                          "relative w-full overflow-hidden rounded-2xl border p-6 sm:p-7 backdrop-blur-md transition-all duration-300",
                          isCompleted
                            ? "border-amber-400/70 bg-gradient-to-br from-[#1f1910] via-[#131a2c] to-[#0f1f1b] shadow-[0_0_45px_rgba(245,158,11,0.22)]"
                            : dpStation.isUnlocked
                            ? "border-amber-400/60 bg-gradient-to-br from-[#1a1528] via-[#111827] to-[#1a1810] shadow-[0_0_40px_rgba(245,158,11,0.2)] hover:-translate-y-0.5"
                            : "border-slate-300 dark:border-slate-800 bg-slate-100/80 dark:bg-[#0b101b]/90 opacity-80 cursor-not-allowed"
                        )}
                      >
                        {dpStation.isUnlocked && (
                          <div className="pointer-events-none absolute -top-16 right-0 h-44 w-44 rounded-full bg-amber-500/15 blur-3xl" />
                        )}

                        <div className="relative z-10 text-center space-y-2.5">
                          <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest border border-amber-500/35 bg-amber-500/10 text-amber-400">
                            {isLocked ? (
                              <>
                                <Lock className="h-3 w-3" />
                                <span>Final Destination • Locked</span>
                              </>
                            ) : (
                              <>
                                <Sparkles className="h-3 w-3" />
                                <span>
                                  {isCompleted
                                    ? "Final Destination • Mastered"
                                    : "Final Destination • Unlocked"}
                                </span>
                              </>
                            )}
                          </div>

                          <h3
                            className={cn(
                              "text-xl sm:text-2xl font-slab font-bold",
                              isLocked
                                ? "text-slate-500 dark:text-slate-400"
                                : "text-white"
                            )}
                          >
                            FINAL DESTINATION – Dynamic Programming (DP)
                          </h3>

                          <p className="text-xs text-slate-500 dark:text-slate-300 max-w-md mx-auto">
                            {dpStation.station.subtitle}
                          </p>

                          {/* Dynamic Stats inside DP Destination */}
                          <div className="pt-3 flex flex-wrap items-center justify-center gap-4 text-xs">
                            <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-300 font-medium">
                              <Code2 className="h-4 w-4 text-amber-400" />
                              {dpStation.problemsCompleted} / {dpStation.totalProblems} DP Problems
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-300 font-medium">
                              <BookOpen className="h-4 w-4 text-amber-400" />
                              {dpStation.conceptsCompleted} / {dpStation.totalConcepts} Concepts
                            </span>
                            <span className="font-condensed font-bold text-amber-400 text-sm">
                              {dpStation.completionPercentage}%
                            </span>
                          </div>

                          <div className="mt-2 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-400 to-emerald-400 transition-all duration-500"
                              style={{ width: `${dpStation.completionPercentage}%` }}
                            />
                          </div>

                          <div className="pt-3">
                            {isLocked ? (
                              <div className="inline-flex items-center gap-2 rounded-xl border border-slate-700/70 bg-slate-900/70 px-4 py-2 text-xs text-slate-400">
                                <Lock className="h-3.5 w-3.5" />
                                <span>
                                  Complete all 7 stations (Weeks 1–7) to unlock Dynamic Programming
                                </span>
                              </div>
                            ) : (
                              <span className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-amber-500/20">
                                <span>
                                  {isCompleted
                                    ? "Review Final DP Mastery"
                                    : "Enter Final DP Arena"}
                                </span>
                                <ArrowRight className="h-4 w-4" />
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );

                  return isLocked ? (
                    <button
                      type="button"
                      onClick={() => handleLockedClick(dpStation)}
                      className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-2xl"
                      aria-label="FINAL DESTINATION – Dynamic Programming (Locked)"
                    >
                      {dpCard}
                    </button>
                  ) : (
                    <Link
                      href={`/dsa-quest/${dpStation.station.slug}`}
                      className="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-2xl"
                      aria-label="Enter FINAL DESTINATION – Dynamic Programming"
                    >
                      {dpCard}
                    </Link>
                  );
                })()}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
