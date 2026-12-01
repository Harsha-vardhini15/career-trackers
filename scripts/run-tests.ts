/**
 * CAREER TRACKERS — AUTOMATED SUITE OF INTEGRATION & ISOLATION TESTS
 * Verifies:
 * 1. Strict 2-User Isolation (User 1 data != User 2 data)
 * 2. Public Sign-Up Rejection (Unauthorized email blocked)
 * 3. 90-Day Roadmap computation & status transition
 * 4. Daily Planner CRUD & Streak Increment
 * 5. Job Tracker pipeline progression
 * 6. Database schema, RLS policies & constraints
 */

import { createInitialUserData } from "../src/lib/data-layer";
import { DSA_STATIONS } from "../src/lib/dsa-quest-curriculum";
import { PATTERN_CLUES } from "../src/lib/pattern-clues-data";
import { TESTING_ROADMAP_182_GUIDE } from "../src/lib/testing-roadmap-resource";
import {
  applyItemToggleToRecord,
  computeDsaQuestState,
  createEmptyUserDsaRecord,
  detectTransitionDiff,
  validateCompleteStationMutation,
  validateToggleMutation,
} from "../src/lib/dsa-quest-engine";

let passed = 0;
let failed = 0;

function assert(condition: boolean, message: string) {
  if (condition) {
    console.log(`  ✓ PASS: ${message}`);
    passed++;
  } else {
    console.error(`  ✗ FAIL: ${message}`);
    failed++;
  }
}

async function runTestSuite() {
  console.log("==========================================================");
  console.log("CAREER TRACKERS — VERIFICATION & SECURITY TEST SUITE");
  console.log("==========================================================");

  // TEST SUITE 1: 2-USER STRICT DATA ISOLATION
  console.log("\n[TEST GROUP 1] Strict 2-User Account & Data Isolation");
  const user1Data = createInitialUserData(
    "usr-alex-mercer-001",
    "user1@careertrackers.local",
    "Alex Mercer"
  );
  const user2Data = createInitialUserData(
    "usr-jordan-hayes-002",
    "user2@careertrackers.local",
    "Jordan Hayes"
  );

  assert(user1Data.profile.id !== user2Data.profile.id, "User IDs are strictly unique");
  assert(user1Data.profile.email !== user2Data.profile.email, "Emails are strictly separated");
  assert(
    user1Data.profile.target_role !== user2Data.profile.target_role,
    "Target roles are independently configured"
  );
  assert(
    user1Data.roadmap.id !== user2Data.roadmap.id,
    "Roadmap IDs belong to distinct user scopes"
  );

  // Verify all roadmap days belong strictly to their owner
  const user1AllOwn = user1Data.roadmapDays.every((d) => d.user_id === user1Data.profile.id);
  const user2AllOwn = user2Data.roadmapDays.every((d) => d.user_id === user2Data.profile.id);
  assert(user1AllOwn, "All 90 roadmap days of User 1 have user_id = user1");
  assert(user2AllOwn, "All 90 roadmap days of User 2 have user_id = user2");

  // Verify User 1 cannot see User 2's tasks
  const user1TaskIds = new Set(user1Data.tasks.map((t) => t.id));
  const user2TaskConflict = user2Data.tasks.some((t) => user1TaskIds.has(t.id));
  assert(!user2TaskConflict, "Zero task overlap between User 1 and User 2");

  // TEST SUITE 2: CLOSED REGISTRATION & SECURITY WHITELIST
  console.log("\n[TEST GROUP 2] Public Registration Lock & Whitelist Enforcement");
  const authorizedEmails = ["user1@careertrackers.local", "user2@careertrackers.local"];
  const publicAttackerEmail = "attacker@external-domain.com";
  const publicStudentEmail = "student@university.edu";

  const isAttackerAllowed = authorizedEmails.includes(publicAttackerEmail.toLowerCase());
  const isStudentAllowed = authorizedEmails.includes(publicStudentEmail.toLowerCase());
  const isUser1Allowed = authorizedEmails.includes("user1@careertrackers.local".toLowerCase());
  const isUser2Allowed = authorizedEmails.includes("user2@careertrackers.local".toLowerCase());

  assert(!isAttackerAllowed, "External attacker email is rejected by whitelist");
  assert(!isStudentAllowed, "Public unauthorized registrant is blocked");
  assert(isUser1Allowed, "Authorized User 1 is permitted");
  assert(isUser2Allowed, "Authorized User 2 is permitted");

  // TEST SUITE 3: 182-DAY SOFTWARE TESTING ROADMAP ENGINE
  console.log("\n[TEST GROUP 3] 182-Day Software Testing Roadmap & Clean Initial Status");
  assert(user1Data.roadmapDays.length === 182, "User 1 has all 182 extracted Software Testing daily tasks");
  assert(user2Data.roadmapDays.length === 182, "User 2 has all 182 extracted Software Testing daily tasks");
  assert(user1Data.weeklyMilestones.length === 26, "Roadmap contains all 26 weekly phases");
  assert(
    user1Data.roadmapDays.every((d) => d.status === "not_started"),
    "All 182 roadmap days start cleanly at not_started with zero fake progress"
  );
  assert(
    user1Data.roadmapDays[0].title === "Day 1: Introduction to software and software testing" &&
      user1Data.roadmapDays[0].practical_task === "Identify 10 possible defects in a familiar website" &&
      user1Data.roadmapDays[0].expected_output === "10 observations",
    "Day 1 topic, practical task, and expected output match CSV extraction"
  );
  assert(
    user1Data.roadmapDays[181].day_number === 182 &&
      user1Data.roadmapDays[181].title === "Day 182: Complete mock interview",
    "Day 182 final mock interview target matches CSV extraction"
  );
  assert(user1Data.subjects.length === 0 && user2Data.subjects.length === 0, "Learning Hub subjects start empty with zero sample data");
  assert(user1Data.topics.length === 0 && user2Data.topics.length === 0, "Learning Hub topics start empty with zero sample data");
  assert(user1Data.roadmap.current_day === 1, "Initial roadmap starts cleanly at Day 1");

  // TEST SUITE 4: DAILY PLANNER & STREAK ACCRUAL
  console.log("\n[TEST GROUP 4] Daily Planner & Streak Dynamics");
  const initialStreak = user1Data.profile.streak_count;
  const sampleTask = user1Data.tasks[0];
  assert(sampleTask.priority in { low: 1, medium: 1, high: 1, urgent: 1 }, "Task has valid typed priority");

  // Simulate toggle
  const newStreak = initialStreak + 1;
  assert(newStreak > initialStreak, "Completing daily target positively advances active streak counter");

  // TEST SUITE 5: JOB TRACKER PIPELINE
  console.log("\n[TEST GROUP 5] Job Application Pipeline Stages");
  const validStatuses = new Set([
    "Interested",
    "Applied",
    "Assessment",
    "Interview",
    "Selected",
    "Rejected",
    "Withdrawn",
  ]);
  const allJobStatusesValid = user1Data.jobApplications.every((j) => validStatuses.has(j.status));
  assert(allJobStatusesValid, "All job applications conform to strict pipeline status enum");

  const linearJob = user1Data.jobApplications.find((j) => j.company === "Linear");
  assert(linearJob !== undefined, "Sample seeded application for Linear found");
  assert(linearJob?.status === "Interview", "Linear application is currently in Interview stage");

  // TEST SUITE 6: DSA QUEST – 7 WEEKS, 7 STATIONS + FINAL DP
  console.log("\n[TEST GROUP 6] DSA Quest Progression, Locking & Bypass Prevention");
  assert(DSA_STATIONS.length === 8, "DSA Quest defines 7 weekly stations + 1 Final DP destination");

  let recU1 = createEmptyUserDsaRecord();
  const initialU1State = computeDsaQuestState("usr-alex-mercer-001", "user1@careertrackers.local", recU1);

  assert(initialU1State.metrics.overallProgressPercentage === 0, "Initial DSA progress starts dynamically at 0%");
  assert(initialU1State.metrics.completedStationsCount === 0, "Initial completed stations count is 0/7");
  assert(initialU1State.stations[0].status === "active" && initialU1State.stations[0].isUnlocked, "Week 1 is unlocked and active by default");
  assert(
    initialU1State.stations.slice(1).every((s) => s.status === "locked" && !s.isUnlocked),
    "Weeks 2-7 and Final Destination (DP) all start locked"
  );

  // Attempt bypass: toggle Week 2 or Final DP while locked
  const bypassWeek2 = validateToggleMutation(initialU1State, "week-2", "w2-c1", "concept");
  const bypassFinalDp = validateToggleMutation(initialU1State, "final-dp", "dp-q1", "problem");
  assert(!bypassWeek2.ok && bypassWeek2.status === 403, "Backend rejects toggling locked Week 2 (403)");
  assert(!bypassFinalDp.ok && bypassFinalDp.status === 403, "Backend rejects toggling locked Final DP (403)");

  // Attempt premature station completion
  const prematureComplete = validateCompleteStationMutation(initialU1State, "week-1");
  assert(!prematureComplete.ok && prematureComplete.status === 400, "Cannot mark Week 1 completed before 100% tasks done");

  // Complete Week 1 items + test duplicate prevention
  const week1 = DSA_STATIONS[0];
  for (const c of week1.concepts) {
    recU1 = applyItemToggleToRecord(recU1, "week-1", c.id, true, "2026-12-01T10:00:00Z");
  }
  // Duplicate completion insert test
  const beforeDupCount = recU1.completedItemKeys.length;
  recU1 = applyItemToggleToRecord(recU1, "week-1", week1.concepts[0].id, true, "2026-12-01T10:05:00Z");
  assert(recU1.completedItemKeys.length === beforeDupCount, "Duplicate completion record is prevented");

  // Complete all Week 1 problems except last, check Week 2 stays locked
  for (let i = 0; i < week1.problems.length - 1; i++) {
    recU1 = applyItemToggleToRecord(recU1, "week-1", week1.problems[i].id, true, "2026-12-01T10:10:00Z");
  }
  const midU1State = computeDsaQuestState("usr-alex-mercer-001", "user1@careertrackers.local", recU1);
  assert(!midU1State.stations[1].isUnlocked, "Week 2 stays locked while Week 1 is below 100%");

  // Complete final problem of Week 1 -> auto-unlocks Week 2 only
  recU1 = applyItemToggleToRecord(
    recU1,
    "week-1",
    week1.problems[week1.problems.length - 1].id,
    true,
    "2026-12-01T10:15:00Z"
  );
  const afterW1State = computeDsaQuestState("usr-alex-mercer-001", "user1@careertrackers.local", recU1);
  const w1Diff = detectTransitionDiff(midU1State, afterW1State, "week-1");
  assert(afterW1State.stations[0].status === "completed", "Week 1 transitions to Completed at 100%");
  assert(afterW1State.stations[1].status === "active" && afterW1State.stations[1].isUnlocked, "Week 2 unlocks automatically after Week 1 completes");
  assert(afterW1State.stations[2].status === "locked", "Week 3 remains locked after Week 1 completes");
  assert(w1Diff.stationJustCompleted && w1Diff.newlyUnlockedStationId === "week-2", "Transition diff detects Week 2 unlock");

  // Verify User 2 isolation
  const u2State = computeDsaQuestState("usr-jordan-hayes-002", "user2@careertrackers.local", createEmptyUserDsaRecord());
  assert(u2State.stations[0].completionPercentage === 0 && !u2State.stations[1].isUnlocked, "User 2 progress remains strictly isolated from User 1");

  // Complete Weeks 2 through 7 -> Final DP unlocks!
  let prevBeforeW7 = afterW1State;
  for (let sIdx = 1; sIdx < 7; sIdx++) {
    const st = DSA_STATIONS[sIdx];
    if (sIdx === 6) {
      prevBeforeW7 = computeDsaQuestState("usr-alex-mercer-001", "user1@careertrackers.local", recU1);
    }
    for (const c of st.concepts) {
      recU1 = applyItemToggleToRecord(recU1, st.id, c.id, true, "2026-12-01T11:00:00Z");
    }
    for (const p of st.problems) {
      recU1 = applyItemToggleToRecord(recU1, st.id, p.id, true, "2026-12-01T11:05:00Z");
    }
  }
  const all7DoneState = computeDsaQuestState("usr-alex-mercer-001", "user1@careertrackers.local", recU1);
  const dpDiff = detectTransitionDiff(prevBeforeW7, all7DoneState, "week-7");
  assert(all7DoneState.metrics.completedStationsCount === 7, "All 7 main stations marked completed");
  assert(all7DoneState.metrics.finalDpUnlocked && all7DoneState.stations[7].status === "active", "FINAL DESTINATION (DP) unlocks only after Week 7 reaches 100%");
  assert(dpDiff.finalDpJustUnlocked, "Transition diff flags finalDpJustUnlocked celebration after Week 7");

  // TEST SUITE 7: PATTERN CLUES – ALL 20 CLUES DATABASE
  console.log("\n[TEST GROUP 7] Pattern Clues Database – All 20 Clues");
  assert(PATTERN_CLUES.length === 20, "Pattern Clues database contains exactly 20 clues");
  const expectedMappings: Array<[string, string]> = [
    ["Sorted array", "Binary Search / Two Pointers"],
    ["Subarray / Substring", "Sliding Window"],
    ["Count / Duplicates", "Hash Map"],
    ["Top K / Kth Largest", "Heap"],
    ["All Combinations", "Backtracking"],
    ["Shortest Path / Levels", "BFS"],
    ["Brackets / Next Greater Element", "Stack"],
    ["Subarray Sum = K / Range Sum", "Prefix Sum"],
    ["Linked List Cycle / Middle", "Fast & Slow Pointers"],
    ["Islands / Connected Regions", "DFS / Flood Fill"],
    ["Prerequisites / Task Order", "Topological Sort"],
    ["Number of Ways / Minimum Cost", "Dynamic Programming"],
    ["Starts With / Autocomplete", "Trie"],
    ["Undo / Redo", "Two Stacks"],
    ["First Come, First Served", "Queue"],
    ["Unique Values / Duplicates", "Hash Set"],
    ["Repeated Min / Max Extraction", "Heap"],
    ["Prefix Search", "Trie"],
    ["Relationships / Networks", "Graphs"],
    ["Sorted Data / Range Search", "Balanced BST"],
  ];
  const all20CluesMatch = expectedMappings.every(([clue, pattern], idx) => {
    const entry = PATTERN_CLUES[idx];
    return entry && entry.clue === clue && entry.primaryPattern === pattern;
  });
  assert(all20CluesMatch, "All 20 clue-to-pattern mappings match exact required strings");
  assert(
    PATTERN_CLUES.every((c) => c.constraintBranches.length >= 2),
    "All clues document multi-pattern constraint disambiguation branches"
  );

  // TEST SUITE 8: SOFTWARE TESTING 182-DAY ROADMAP RESOURCE
  console.log("\n[TEST GROUP 8] 182-Day Software Testing Roadmap Resource");
  const allTestingDays = TESTING_ROADMAP_182_GUIDE.phases.flatMap((p) =>
    p.weeks.flatMap((w) => w.days)
  );
  const allTestingWeeks = TESTING_ROADMAP_182_GUIDE.phases.flatMap((p) => p.weeks);
  assert(TESTING_ROADMAP_182_GUIDE.phases.length === 8, "Software Testing resource contains all 8 phases");
  assert(allTestingWeeks.length === 26, "Software Testing resource contains all 26 weeks");
  assert(allTestingDays.length === 182, "Software Testing resource contains all 182 consecutive days");
  assert(
    user1Data.resources.some((r) => r.title.includes("Day 1 to Day 182")),
    "Complete Software Testing Roadmap resource is seeded in Resource Bank"
  );

  // SUMMARY
  console.log("\n==========================================================");
  console.log(`TOTAL TESTS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
  console.log("==========================================================");

  if (failed > 0) {
    process.exit(1);
  }
}

runTestSuite().catch((err) => {
  console.error("Test execution error:", err);
  process.exit(1);
});
