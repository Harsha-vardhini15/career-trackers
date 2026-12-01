"use client";

import { useCallback, useEffect, useState } from "react";
import { useStore } from "@/lib/store-context";
import {
  DsaMutationResponse,
  DsaQuestStateResponse,
  DsaStationId,
} from "@/types/dsa-quest";

export interface UnlockCelebrationEvent {
  completedStationId: DsaStationId;
  newlyUnlockedStationId: DsaStationId | null;
  newlyUnlockedTitle: string | null;
  finalDpJustUnlocked: boolean;
}

export function useDsaQuest() {
  const { currentUserEmail, isLoaded } = useStore();
  const [state, setState] = useState<DsaQuestStateResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [mutatingKey, setMutatingKey] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [unlockEvent, setUnlockEvent] = useState<UnlockCelebrationEvent | null>(null);

  const fetchState = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/dsa-quest", {
        method: "GET",
        cache: "no-store",
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || `Failed to load DSA Quest (${res.status})`);
      }
      const data: DsaQuestStateResponse = await res.json();
      setState(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load DSA Quest progress.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) {
        void fetchState();
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isLoaded, currentUserEmail, fetchState]);

  const handleMutationResponse = (payload: DsaMutationResponse) => {
    setState(payload.state);
    if (payload.stationJustCompleted && payload.completedStationId) {
      setUnlockEvent({
        completedStationId: payload.completedStationId,
        newlyUnlockedStationId: payload.newlyUnlockedStationId,
        newlyUnlockedTitle: payload.newlyUnlockedTitle,
        finalDpJustUnlocked: payload.finalDpJustUnlocked,
      });
    }
  };

  const toggleItem = async (
    stationId: DsaStationId,
    itemId: string,
    itemType: "concept" | "problem",
    completed: boolean
  ): Promise<boolean> => {
    const key = `${stationId}:${itemId}`;
    setMutatingKey(key);
    setActionError(null);
    try {
      const res = await fetch("/api/dsa-quest/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stationId, itemId, itemType, completed }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setActionError(body.error || "Could not update progress.");
        return false;
      }
      handleMutationResponse(body as DsaMutationResponse);
      return true;
    } catch {
      setActionError("Network error while saving DSA progress.");
      return false;
    } finally {
      setMutatingKey(null);
    }
  };

  const completeStation = async (stationId: DsaStationId): Promise<boolean> => {
    const key = `complete:${stationId}`;
    setMutatingKey(key);
    setActionError(null);
    try {
      const res = await fetch("/api/dsa-quest/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stationId }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setActionError(body.error || "Unable to mark station completed.");
        return false;
      }
      handleMutationResponse(body as DsaMutationResponse);
      return true;
    } catch {
      setActionError("Network error while completing station.");
      return false;
    } finally {
      setMutatingKey(null);
    }
  };

  return {
    state,
    loading,
    error,
    mutatingKey,
    actionError,
    clearActionError: () => setActionError(null),
    unlockEvent,
    dismissUnlockEvent: () => setUnlockEvent(null),
    refetch: fetchState,
    toggleItem,
    completeStation,
  };
}
