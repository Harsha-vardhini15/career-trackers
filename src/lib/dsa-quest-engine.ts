import {
  DSA_STATIONS,
  MAIN_STATION_IDS,
  getNextStation,
  getStationById,
} from "@/lib/dsa-quest-curriculum";
import {
  DsaQuestDashboardMetrics,
  DsaQuestStateResponse,
  DsaStationId,
  DsaStationProgress,
  StationStatus,
} from "@/types/dsa-quest";

export interface UserDsaQuestRecord {
  /** Deduplicated item completion keys formatted as `${stationId}::${itemId}` */
  completedItemKeys: string[];
  /** Deduplicated station completion timestamps keyed by stationId */
  stationCompletedAt: Partial<Record<DsaStationId, string>>;
  streakCount: number;
  lastActivityDate: string | null;
}

export function createEmptyUserDsaRecord(): UserDsaQuestRecord {
  return {
    completedItemKeys: [],
    stationCompletedAt: {},
    streakCount: 0,
    lastActivityDate: null,
  };
}

export function makeItemKey(stationId: DsaStationId, itemId: string): string {
  return `${stationId}::${itemId}`;
}

/**
 * Pure deterministic progression engine.
 * Enforces strict sequential unlocking from Week 1 -> Week 2 -> ... -> Week 7 -> Final DP.
 * Never trusts client-supplied unlock flags.
 */
export function computeDsaQuestState(
  userId: string,
  userEmail: string,
  record: UserDsaQuestRecord
): DsaQuestStateResponse {
  const completedSet = new Set(record.completedItemKeys);
  const stationProgressMap = new Map<DsaStationId, DsaStationProgress>();

  let previousStationCompleted: boolean = true; // Week 1 has no prerequisite and starts unlocked

  for (const station of DSA_STATIONS) {
    const validConceptIds = new Set(station.concepts.map((c) => c.id));
    const validProblemIds = new Set(station.problems.map((p) => p.id));

    const completedConceptIds = station.concepts
      .filter((c) => completedSet.has(makeItemKey(station.id, c.id)))
      .map((c) => c.id);

    const completedProblemIds = station.problems
      .filter((p) => completedSet.has(makeItemKey(station.id, p.id)))
      .map((p) => p.id);

    const totalConcepts = validConceptIds.size;
    const totalProblems = validProblemIds.size;
    const totalMandatory = totalConcepts + totalProblems;
    const mandatoryCompleted = completedConceptIds.length + completedProblemIds.length;

    const completionPercentage =
      totalMandatory > 0 ? Math.round((mandatoryCompleted / totalMandatory) * 100) : 0;

    // Strict prerequisite enforcement:
    // Stage 1 is unlocked by default; Stage N is unlocked ONLY if Stage N-1 is 100% completed.
    const isUnlocked: boolean =
      station.prerequisiteStationId === null ? true : previousStationCompleted;

    // A station is completed ONLY if it is unlocked AND 100% of mandatory concepts + problems are done.
    const allMandatoryDone = totalMandatory > 0 && mandatoryCompleted === totalMandatory;
    const isCompleted: boolean = isUnlocked && allMandatoryDone;

    let status: StationStatus = "locked";
    if (!isUnlocked) {
      status = "locked";
    } else if (isCompleted) {
      status = "completed";
    } else {
      status = "active";
    }

    const progress: DsaStationProgress = {
      station,
      status,
      isUnlocked,
      isCompleted,
      completedConceptIds,
      completedProblemIds,
      conceptsCompleted: completedConceptIds.length,
      totalConcepts,
      problemsCompleted: completedProblemIds.length,
      totalProblems,
      mandatoryCompleted,
      totalMandatory,
      completionPercentage,
      completedAt: isCompleted ? record.stationCompletedAt[station.id] ?? null : null,
    };

    stationProgressMap.set(station.id, progress);
    previousStationCompleted = isCompleted;
  }

  const stations = DSA_STATIONS.map((s) => stationProgressMap.get(s.id)!);
  const mainStations = stations.filter((s) => MAIN_STATION_IDS.includes(s.station.id));

  const completedStationsCount = mainStations.filter((s) => s.isCompleted).length;
  const totalMainMandatory = mainStations.reduce((acc, s) => acc + s.totalMandatory, 0);
  const completedMainMandatory = mainStations.reduce((acc, s) => acc + s.mandatoryCompleted, 0);

  const overallProgressPercentage =
    totalMainMandatory > 0
      ? Math.round((completedMainMandatory / totalMainMandatory) * 100)
      : 0;

  const totalProblemsSolved = stations.reduce((acc, s) => acc + s.problemsCompleted, 0);
  const totalMainProblems = mainStations.reduce((acc, s) => acc + s.totalProblems, 0);
  const totalAllProblems = stations.reduce((acc, s) => acc + s.totalProblems, 0);

  const finalDpProgress = stationProgressMap.get("final-dp")!;
  const firstActiveMain = mainStations.find((s) => s.status === "active");

  let currentActiveStageNumber = 1;
  let currentStageTitle = DSA_STATIONS[0].fullTitle;

  if (firstActiveMain) {
    currentActiveStageNumber = firstActiveMain.station.stageNumber;
    currentStageTitle = firstActiveMain.station.fullTitle;
  } else if (finalDpProgress.status === "active") {
    currentActiveStageNumber = finalDpProgress.station.stageNumber;
    currentStageTitle = finalDpProgress.station.fullTitle;
  } else if (finalDpProgress.status === "completed") {
    currentActiveStageNumber = finalDpProgress.station.stageNumber;
    currentStageTitle = "All 7 Stations & Dynamic Programming Mastered!";
  }

  const metrics: DsaQuestDashboardMetrics = {
    overallProgressPercentage,
    completedStationsCount,
    totalMainStations: MAIN_STATION_IDS.length,
    currentActiveStageNumber,
    currentStageTitle,
    totalProblemsSolved,
    totalMainProblems,
    totalAllProblems,
    streakCount: record.streakCount,
    finalDpUnlocked: finalDpProgress.isUnlocked,
    finalDpCompleted: finalDpProgress.isCompleted,
  };

  return {
    userId,
    userEmail,
    metrics,
    stations,
  };
}

export interface ValidationOutcome {
  ok: boolean;
  status: number;
  error?: string;
}

/**
 * Validates whether a user is allowed to modify an item in the requested station.
 * Prevents bypassing locked stations or mutating non-existent items.
 */
export function validateToggleMutation(
  currentState: DsaQuestStateResponse,
  stationId: DsaStationId,
  itemId: string,
  itemType: "concept" | "problem"
): ValidationOutcome {
  const stationDef = getStationById(stationId);
  if (!stationDef) {
    return { ok: false, status: 400, error: "Invalid DSA station identifier." };
  }

  const stationProgress = currentState.stations.find((s) => s.station.id === stationId);
  if (!stationProgress || !stationProgress.isUnlocked) {
    const prereq = stationDef.prerequisiteStationId
      ? getStationById(stationDef.prerequisiteStationId)
      : null;
    return {
      ok: false,
      status: 403,
      error: prereq
        ? `Stage locked: Complete 100% of ${prereq.fullTitle} to unlock ${stationDef.fullTitle}.`
        : `Stage ${stationDef.fullTitle} is locked.`,
    };
  }

  const validItemExists =
    itemType === "concept"
      ? stationDef.concepts.some((c) => c.id === itemId)
      : stationDef.problems.some((p) => p.id === itemId);

  if (!validItemExists) {
    return {
      ok: false,
      status: 400,
      error: `Item '${itemId}' does not belong to ${stationDef.fullTitle}.`,
    };
  }

  return { ok: true, status: 200 };
}

/**
 * Validates explicit "Mark Station Completed" action.
 */
export function validateCompleteStationMutation(
  currentState: DsaQuestStateResponse,
  stationId: DsaStationId
): ValidationOutcome {
  const stationProgress = currentState.stations.find((s) => s.station.id === stationId);
  if (!stationProgress) {
    return { ok: false, status: 400, error: "Invalid DSA station identifier." };
  }

  if (!stationProgress.isUnlocked) {
    const prereq = stationProgress.station.prerequisiteStationId
      ? getStationById(stationProgress.station.prerequisiteStationId)
      : null;
    return {
      ok: false,
      status: 403,
      error: prereq
        ? `Cannot complete a locked station. Complete ${prereq.fullTitle} first.`
        : "Cannot complete a locked station.",
    };
  }

  if (stationProgress.mandatoryCompleted < stationProgress.totalMandatory) {
    const remaining = stationProgress.totalMandatory - stationProgress.mandatoryCompleted;
    return {
      ok: false,
      status: 400,
      error: `Complete all mandatory learning concepts and practice problems first (${remaining} remaining).`,
    };
  }

  return { ok: true, status: 200 };
}

export function applyItemToggleToRecord(
  record: UserDsaQuestRecord,
  stationId: DsaStationId,
  itemId: string,
  completed: boolean,
  nowIso: string = new Date().toISOString()
): UserDsaQuestRecord {
  const key = makeItemKey(stationId, itemId);
  const keySet = new Set(record.completedItemKeys);

  if (completed) {
    keySet.add(key); // Idempotent: prevents duplicate completion records
  } else {
    keySet.delete(key);
  }

  const todayDate = nowIso.slice(0, 10);
  let nextStreak = record.streakCount;
  let nextLastDate = record.lastActivityDate;

  if (completed) {
    if (!record.lastActivityDate) {
      nextStreak = 1;
      nextLastDate = todayDate;
    } else if (record.lastActivityDate !== todayDate) {
      const prev = new Date(`${record.lastActivityDate}T00:00:00Z`).getTime();
      const curr = new Date(`${todayDate}T00:00:00Z`).getTime();
      const diffDays = Math.round((curr - prev) / 86_400_000);
      nextStreak = diffDays === 1 ? record.streakCount + 1 : 1;
      nextLastDate = todayDate;
    } else if (nextStreak === 0) {
      nextStreak = 1;
    }
  }

  const nextStationCompletedAt = { ...record.stationCompletedAt };
  const stationDef = getStationById(stationId);
  if (stationDef) {
    const allItems = [
      ...stationDef.concepts.map((c) => makeItemKey(stationId, c.id)),
      ...stationDef.problems.map((p) => makeItemKey(stationId, p.id)),
    ];
    const allDone = allItems.every((k) => keySet.has(k));
    if (allDone && !nextStationCompletedAt[stationId]) {
      nextStationCompletedAt[stationId] = nowIso;
    } else if (!allDone) {
      delete nextStationCompletedAt[stationId];
    }
  }

  return {
    completedItemKeys: Array.from(keySet),
    stationCompletedAt: nextStationCompletedAt,
    streakCount: nextStreak,
    lastActivityDate: nextLastDate,
  };
}

export function detectTransitionDiff(
  beforeState: DsaQuestStateResponse,
  afterState: DsaQuestStateResponse,
  stationId: DsaStationId
) {
  const beforeStation = beforeState.stations.find((s) => s.station.id === stationId);
  const afterStation = afterState.stations.find((s) => s.station.id === stationId);

  const stationJustCompleted = Boolean(!beforeStation?.isCompleted && afterStation?.isCompleted);
  const nextStation = getNextStation(stationId);
  const beforeNext = nextStation
    ? beforeState.stations.find((s) => s.station.id === nextStation.id)
    : undefined;
  const afterNext = nextStation
    ? afterState.stations.find((s) => s.station.id === nextStation.id)
    : undefined;

  const newlyUnlocked = Boolean(!beforeNext?.isUnlocked && afterNext?.isUnlocked);

  return {
    stationJustCompleted,
    completedStationId: stationJustCompleted ? stationId : null,
    newlyUnlockedStationId: newlyUnlocked && nextStation ? nextStation.id : null,
    newlyUnlockedTitle: newlyUnlocked && nextStation ? nextStation.fullTitle : null,
    finalDpJustUnlocked: Boolean(newlyUnlocked && nextStation?.id === "final-dp"),
  };
}
