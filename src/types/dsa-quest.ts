export type DifficultyLevel = "Easy" | "Medium" | "Hard";

export type StationStatus = "locked" | "active" | "completed";

export type DsaStationId =
  | "week-1"
  | "week-2"
  | "week-3"
  | "week-4"
  | "week-5"
  | "week-6"
  | "week-7"
  | "final-dp";

export interface DsaConcept {
  id: string;
  title: string;
  description: string;
  keyTakeaway: string;
  estimatedMinutes: number;
}

export interface DsaPattern {
  id: string;
  name: string;
  whenToUse: string;
  templateIdea: string;
  timeComplexity: string;
  spaceComplexity: string;
}

export interface DsaProblem {
  id: string;
  title: string;
  difficulty: DifficultyLevel;
  pattern: string;
  complexity: string;
  hint: string;
  externalTag?: string;
}

export interface DsaStationDefinition {
  id: DsaStationId;
  slug: string;
  stageNumber: number; // 1..7, and 8 for Final DP
  weekLabel: string;   // e.g. "Week 1" or "Final Destination"
  topicName: string;   // e.g. "Arrays & Strings"
  fullTitle: string;   // e.g. "Week 1 – Arrays & Strings"
  subtitle: string;
  isFinalDestination: boolean;
  prerequisiteStationId: DsaStationId | null;
  accentColor: string;
  overview: string;
  keyInsight: string;
  concepts: DsaConcept[];
  patterns: DsaPattern[];
  problems: DsaProblem[];
}

export interface DsaStationProgress {
  station: DsaStationDefinition;
  status: StationStatus;
  isUnlocked: boolean;
  isCompleted: boolean;
  completedConceptIds: string[];
  completedProblemIds: string[];
  conceptsCompleted: number;
  totalConcepts: number;
  problemsCompleted: number;
  totalProblems: number;
  mandatoryCompleted: number;
  totalMandatory: number;
  completionPercentage: number;
  completedAt: string | null;
}

export interface DsaQuestDashboardMetrics {
  overallProgressPercentage: number; // Across the 7 main stations (and overall items)
  completedStationsCount: number;    // 0..7
  totalMainStations: number;         // 7
  currentActiveStageNumber: number;  // 1..8
  currentStageTitle: string;
  totalProblemsSolved: number;       // Solved across unlocked/all stations
  totalMainProblems: number;         // Problems in Weeks 1..7
  totalAllProblems: number;          // Including Final DP
  streakCount: number;
  finalDpUnlocked: boolean;
  finalDpCompleted: boolean;
}

export interface DsaQuestStateResponse {
  userId: string;
  userEmail: string;
  metrics: DsaQuestDashboardMetrics;
  stations: DsaStationProgress[];
}

export interface DsaMutationResponse {
  state: DsaQuestStateResponse;
  stationJustCompleted: boolean;
  completedStationId: DsaStationId | null;
  newlyUnlockedStationId: DsaStationId | null;
  newlyUnlockedTitle: string | null;
  finalDpJustUnlocked: boolean;
}
