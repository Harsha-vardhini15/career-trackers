"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

const CLIENT_TODAY_ISO =
  typeof window !== "undefined"
    ? new Date().toISOString().split("T")[0]
    : "2026-11-28";

const CLIENT_TODAY_FORMATTED =
  typeof window !== "undefined"
    ? new Date().toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Sat, Nov 28, 2026";

export function useHasMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function useTodayIso(): string {
  return useSyncExternalStore(
    emptySubscribe,
    () => CLIENT_TODAY_ISO,
    () => "2026-11-28"
  );
}

export function useTodayFormatted(): string {
  return useSyncExternalStore(
    emptySubscribe,
    () => CLIENT_TODAY_FORMATTED,
    () => "Sat, Nov 28, 2026"
  );
}
