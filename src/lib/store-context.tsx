"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  Profile,
  UserSettings,
  Roadmap,
  RoadmapDay,
  WeeklyMilestone,
  Subject,
  Topic,
  Task,
  TimetableEntry,
  UserSkill,
  CareerGoal,
  ResumeRecord,
  InterviewPreparation,
  JobApplication,
  LearningResource,
  AppNotification,
  ProgressLog,
} from "@/types/database";
import { createInitialUserData } from "@/lib/data-layer";
import { buildTesting182Roadmap } from "@/lib/testing-roadmap-182-seed";

interface StoreContextType {
  currentUserEmail: string;
  isLoaded: boolean;
  profile: Profile;
  settings: UserSettings;
  roadmap: Roadmap;
  roadmapDays: RoadmapDay[];
  weeklyMilestones: WeeklyMilestone[];
  subjects: Subject[];
  topics: Topic[];
  resources: LearningResource[];
  tasks: Task[];
  timetable: TimetableEntry[];
  skills: UserSkill[];
  goals: CareerGoal[];
  resumes: ResumeRecord[];
  interviewPrep: InterviewPreparation[];
  jobApplications: JobApplication[];
  notifications: AppNotification[];
  progressLogs: ProgressLog[];
  // Actions
  toggleTask: (taskId: string) => void;
  addTask: (task: Omit<Task, "id" | "user_id" | "created_at" | "updated_at">) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  deleteTask: (taskId: string) => void;
  updateRoadmapDay: (dayNumber: number, updates: Partial<RoadmapDay>) => void;
  addRoadmapDay: (
    day: Omit<RoadmapDay, "id" | "roadmap_id" | "user_id" | "created_at" | "updated_at">
  ) => void;
  deleteRoadmapDay: (dayId: string) => void;
  addWeeklyMilestone: (
    milestone: Omit<WeeklyMilestone, "id" | "roadmap_id" | "user_id">
  ) => void;
  deleteWeeklyMilestone: (milestoneId: string) => void;
  clearRoadmap: () => void;
  addSubject: (subject: Omit<Subject, "id" | "user_id" | "created_at" | "updated_at">) => void;
  deleteSubject: (subjectId: string) => void;
  addTopic: (topic: Omit<Topic, "id" | "user_id" | "created_at" | "updated_at">) => void;
  updateTopic: (topicId: string, updates: Partial<Topic>) => void;
  deleteTopic: (topicId: string) => void;
  clearLearningHub: () => void;
  addResource: (
    resource: Omit<LearningResource, "id" | "user_id" | "created_at" | "updated_at">
  ) => void;
  deleteResource: (resourceId: string) => void;
  addTimetableEntry: (entry: Omit<TimetableEntry, "id" | "user_id" | "created_at" | "updated_at">) => void;
  deleteTimetableEntry: (entryId: string) => void;
  addJobApplication: (job: Omit<JobApplication, "id" | "user_id" | "created_at" | "updated_at">) => void;
  updateJobApplication: (jobId: string, updates: Partial<JobApplication>) => void;
  deleteJobApplication: (jobId: string) => void;
  addSkill: (skill: Omit<UserSkill, "id" | "user_id" | "created_at" | "updated_at">) => void;
  updateSkill: (skillId: string, updates: Partial<UserSkill>) => void;
  deleteSkill: (skillId: string) => void;
  addInterviewPrep: (prep: Omit<InterviewPreparation, "id" | "user_id" | "created_at" | "updated_at">) => void;
  updateInterviewPrep: (prepId: string, updates: Partial<InterviewPreparation>) => void;
  addResume: (resume: Omit<ResumeRecord, "id" | "user_id" | "created_at" | "updated_at">) => void;
  deleteResume: (resumeId: string) => void;
  updateSettings: (newSettings: Partial<UserSettings>) => void;
  updateProfile: (newProfile: Partial<Profile>) => void;
  markNotificationRead: (notifId: string) => void;
  resetToDefaultData: () => void;
  logStudySession: (minutes: number, notes?: string) => void;
  switchUser: (email: string) => void;
  logout: () => void;
}

const StoreContext = createContext<StoreContextType | null>(null);

const DEFAULT_USER_1_EMAIL = "user1@careertrackers.local";
const DEFAULT_USER_2_EMAIL = "user2@careertrackers.local";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [currentUserEmail, setCurrentUserEmail] = useState<string>(DEFAULT_USER_1_EMAIL);
  const [isLoaded, setIsLoaded] = useState(false);

  // Read active session email from cookie or localStorage on initial mount
  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (cancelled) return;
      let email = DEFAULT_USER_1_EMAIL;
      const cookieMatch = document.cookie.match(/ct_session=([^;]+)/);
      if (cookieMatch && cookieMatch[1]) {
        try {
          const parsed = JSON.parse(decodeURIComponent(cookieMatch[1]));
          if (parsed.email) email = parsed.email;
        } catch {
          email = decodeURIComponent(cookieMatch[1]);
        }
      } else {
        const stored = localStorage.getItem("ct_active_user");
        if (stored) email = stored;
      }
      setCurrentUserEmail(email);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const userId = currentUserEmail.includes("user2") ? "usr-jordan-hayes-002" : "usr-alex-mercer-001";
  const userName = currentUserEmail.includes("user2") ? "Jordan Hayes" : "Alex Mercer";
  const storageKey = `ct_data_${userId}`;

  // State initialized with initial data
  const [userData, setUserData] = useState(() =>
    createInitialUserData(userId, currentUserEmail, userName)
  );

  // Load from localStorage whenever user changes
  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (cancelled) return;
      const testingRoadmapMigrationKey = `ct_testing_182_roadmap_v2_${userId}`;
      const hubMigrationKey = `ct_hub_cleared_v1_${userId}`;
      const testingResMigrationKey = `ct_testing_roadmap_res_v1_${userId}`;
      const testingRoadmapSynced = localStorage.getItem(testingRoadmapMigrationKey) === "1";
      const hubCleared = localStorage.getItem(hubMigrationKey) === "1";
      const testingResAdded = localStorage.getItem(testingResMigrationKey) === "1";
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          let nextData = parsed;
          let mutated = false;

          if (!testingRoadmapSynced) {
            const built = buildTesting182Roadmap(
              userId,
              nextData.roadmap?.id || `rm-${userId}`,
              nextData.roadmap?.start_date || "2026-12-01"
            );
            nextData = {
              ...nextData,
              roadmap: {
                ...nextData.roadmap,
                title: "Software Testing – 182-Day Growth Tracker",
                description:
                  "Beginner to Advanced • 26 Weeks • 182 Days (Manual Testing, API & SQL, Java, Selenium, TestNG/POM, Playwright, Jenkins CI/CD & Projects).",
                current_day: 1,
              },
              roadmapDays: built.roadmapDays,
              weeklyMilestones: built.weeklyMilestones,
            };
            localStorage.setItem(testingRoadmapMigrationKey, "1");
            mutated = true;
          }

          if (!hubCleared) {
            nextData = {
              ...nextData,
              subjects: [],
              topics: [],
            };
            localStorage.setItem(hubMigrationKey, "1");
            mutated = true;
          }

          if (!testingResAdded) {
            const testingResId = `res-testing-roadmap-182-${userId}`;
            const existingRes: LearningResource[] = Array.isArray(nextData.resources)
              ? nextData.resources
              : [];
            if (!existingRes.some((r) => r.id === testingResId)) {
              const nowIso = "2026-12-01T00:00:00.000Z";
              nextData = {
                ...nextData,
                resources: [
                  {
                    id: testingResId,
                    user_id: userId,
                    title: "Complete Software Testing Roadmap – Day 1 to Day 182",
                    type: "pdf",
                    url: "#testing-roadmap-182",
                    tags: [
                      "Software Testing",
                      "Manual Testing",
                      "Java",
                      "Selenium",
                      "Playwright",
                      "Jenkins",
                      "182 Days",
                    ],
                    notes:
                      "26-week beginner-to-advanced QA & Automation timetable covering Manual Testing, API & SQL, Java, Selenium, TestNG/Maven/POM, Playwright, Jenkins CI/CD, and 5 portfolio projects.",
                    created_at: nowIso,
                    updated_at: nowIso,
                  },
                  ...existingRes,
                ],
              };
            }
            localStorage.setItem(testingResMigrationKey, "1");
            mutated = true;
          }

          if (mutated) {
            localStorage.setItem(storageKey, JSON.stringify(nextData));
          }
          setUserData(nextData);
        } catch {
          const fresh = createInitialUserData(userId, currentUserEmail, userName);
          setUserData(fresh);
          localStorage.setItem(storageKey, JSON.stringify(fresh));
          localStorage.setItem(testingRoadmapMigrationKey, "1");
          localStorage.setItem(hubMigrationKey, "1");
          localStorage.setItem(testingResMigrationKey, "1");
        }
      } else {
        const fresh = createInitialUserData(userId, currentUserEmail, userName);
        setUserData(fresh);
        localStorage.setItem(storageKey, JSON.stringify(fresh));
        localStorage.setItem(testingRoadmapMigrationKey, "1");
        localStorage.setItem(hubMigrationKey, "1");
        localStorage.setItem(testingResMigrationKey, "1");
      }
      setIsLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, [userId, currentUserEmail, userName, storageKey]);

  // Persist state to localStorage on every change
  const saveState = (updated: typeof userData) => {
    setUserData(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    }
  };

  // Actions
  const toggleTask = (taskId: string) => {
    const updatedTasks = userData.tasks.map((t) => {
      if (t.id === taskId) {
        const isComplete = t.status === "completed";
        return {
          ...t,
          status: isComplete ? ("pending" as const) : ("completed" as const),
          completed_at: isComplete ? null : new Date().toISOString(),
        };
      }
      return t;
    });

    const isNowComplete = updatedTasks.find((t) => t.id === taskId)?.status === "completed";
    let newStreak = userData.profile.streak_count;
    if (isNowComplete) {
      newStreak = (newStreak || 0) + 1;
    }

    saveState({
      ...userData,
      tasks: updatedTasks,
      profile: {
        ...userData.profile,
        streak_count: newStreak,
      },
    });
  };

  const addTask = (taskInput: Omit<Task, "id" | "user_id" | "created_at" | "updated_at">) => {
    const newTask: Task = {
      ...taskInput,
      id: `task-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      user_id: userId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    saveState({
      ...userData,
      tasks: [newTask, ...userData.tasks],
    });
  };

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    const updated = userData.tasks.map((t) =>
      t.id === taskId ? { ...t, ...updates, updated_at: new Date().toISOString() } : t
    );
    saveState({ ...userData, tasks: updated });
  };

  const deleteTask = (taskId: string) => {
    saveState({
      ...userData,
      tasks: userData.tasks.filter((t) => t.id !== taskId),
    });
  };

  const updateRoadmapDay = (dayNumber: number, updates: Partial<RoadmapDay>) => {
    const updatedDays = userData.roadmapDays.map((d) => {
      if (d.day_number === dayNumber) {
        const wasNotDone = d.status !== "completed";
        const isNowDone = updates.status === "completed";
        return {
          ...d,
          ...updates,
          completed_at: isNowDone ? new Date().toISOString() : d.completed_at,
          updated_at: new Date().toISOString(),
        };
      }
      return d;
    });

    saveState({
      ...userData,
      roadmapDays: updatedDays,
    });
  };

  const addRoadmapDay = (
    dayInput: Omit<RoadmapDay, "id" | "roadmap_id" | "user_id" | "created_at" | "updated_at">
  ) => {
    const nowIso = new Date().toISOString();
    const newDay: RoadmapDay = {
      ...dayInput,
      id: `rd-custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      roadmap_id: userData.roadmap.id,
      user_id: userId,
      created_at: nowIso,
      updated_at: nowIso,
    };
    const nextDays = [...userData.roadmapDays, newDay].sort(
      (a, b) => a.day_number - b.day_number
    );
    saveState({
      ...userData,
      roadmapDays: nextDays,
    });
  };

  const deleteRoadmapDay = (dayId: string) => {
    saveState({
      ...userData,
      roadmapDays: userData.roadmapDays.filter((d) => d.id !== dayId),
    });
  };

  const addWeeklyMilestone = (
    milestoneInput: Omit<WeeklyMilestone, "id" | "roadmap_id" | "user_id">
  ) => {
    const newMilestone: WeeklyMilestone = {
      ...milestoneInput,
      id: `wm-custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      roadmap_id: userData.roadmap.id,
      user_id: userId,
    };
    const nextMilestones = [...userData.weeklyMilestones, newMilestone].sort(
      (a, b) => a.week_number - b.week_number
    );
    saveState({
      ...userData,
      weeklyMilestones: nextMilestones,
    });
  };

  const deleteWeeklyMilestone = (milestoneId: string) => {
    saveState({
      ...userData,
      weeklyMilestones: userData.weeklyMilestones.filter((w) => w.id !== milestoneId),
    });
  };

  const clearRoadmap = () => {
    saveState({
      ...userData,
      roadmap: {
        ...userData.roadmap,
        current_day: 1,
        updated_at: new Date().toISOString(),
      },
      roadmapDays: [],
      weeklyMilestones: [],
    });
  };

  const addSubject = (subjectInput: Omit<Subject, "id" | "user_id" | "created_at" | "updated_at">) => {
    const newSubj: Subject = {
      ...subjectInput,
      id: `subj-${Date.now()}`,
      user_id: userId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    saveState({
      ...userData,
      subjects: [...userData.subjects, newSubj],
    });
  };

  const addTopic = (topicInput: Omit<Topic, "id" | "user_id" | "created_at" | "updated_at">) => {
    const newTopic: Topic = {
      ...topicInput,
      id: `top-${Date.now()}`,
      user_id: userId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    saveState({
      ...userData,
      topics: [newTopic, ...userData.topics],
    });
  };

  const updateTopic = (topicId: string, updates: Partial<Topic>) => {
    const updated = userData.topics.map((tp) =>
      tp.id === topicId ? { ...tp, ...updates, updated_at: new Date().toISOString() } : tp
    );
    saveState({ ...userData, topics: updated });
  };

  const deleteSubject = (subjectId: string) => {
    saveState({
      ...userData,
      subjects: userData.subjects.filter((s) => s.id !== subjectId),
      topics: userData.topics.filter((t) => t.subject_id !== subjectId),
    });
  };

  const deleteTopic = (topicId: string) => {
    saveState({
      ...userData,
      topics: userData.topics.filter((t) => t.id !== topicId),
    });
  };

  const clearLearningHub = () => {
    saveState({
      ...userData,
      subjects: [],
      topics: [],
    });
  };

  const addResource = (
    resInput: Omit<LearningResource, "id" | "user_id" | "created_at" | "updated_at">
  ) => {
    const nowIso = new Date().toISOString();
    const newResource: LearningResource = {
      ...resInput,
      id: `res-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      user_id: userId,
      created_at: nowIso,
      updated_at: nowIso,
    };
    saveState({
      ...userData,
      resources: [newResource, ...userData.resources],
    });
  };

  const deleteResource = (resourceId: string) => {
    saveState({
      ...userData,
      resources: userData.resources.filter((r) => r.id !== resourceId),
    });
  };

  const addTimetableEntry = (
    entryInput: Omit<TimetableEntry, "id" | "user_id" | "created_at" | "updated_at">
  ) => {
    const newEntry: TimetableEntry = {
      ...entryInput,
      id: `tt-${Date.now()}`,
      user_id: userId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    saveState({
      ...userData,
      timetable: [...userData.timetable, newEntry],
    });
  };

  const deleteTimetableEntry = (entryId: string) => {
    saveState({
      ...userData,
      timetable: userData.timetable.filter((e) => e.id !== entryId),
    });
  };

  const addJobApplication = (
    jobInput: Omit<JobApplication, "id" | "user_id" | "created_at" | "updated_at">
  ) => {
    const newJob: JobApplication = {
      ...jobInput,
      id: `job-${Date.now()}`,
      user_id: userId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    saveState({
      ...userData,
      jobApplications: [newJob, ...userData.jobApplications],
    });
  };

  const updateJobApplication = (jobId: string, updates: Partial<JobApplication>) => {
    const updated = userData.jobApplications.map((j) =>
      j.id === jobId ? { ...j, ...updates, updated_at: new Date().toISOString() } : j
    );
    saveState({ ...userData, jobApplications: updated });
  };

  const deleteJobApplication = (jobId: string) => {
    saveState({
      ...userData,
      jobApplications: userData.jobApplications.filter((j) => j.id !== jobId),
    });
  };

  const addSkill = (skillInput: Omit<UserSkill, "id" | "user_id" | "created_at" | "updated_at">) => {
    const newSkill: UserSkill = {
      ...skillInput,
      id: `sk-${Date.now()}`,
      user_id: userId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    saveState({
      ...userData,
      skills: [...userData.skills, newSkill],
    });
  };

  const updateSkill = (skillId: string, updates: Partial<UserSkill>) => {
    const updated = userData.skills.map((s) =>
      s.id === skillId ? { ...s, ...updates, updated_at: new Date().toISOString() } : s
    );
    saveState({ ...userData, skills: updated });
  };

  const deleteSkill = (skillId: string) => {
    saveState({
      ...userData,
      skills: userData.skills.filter((s) => s.id !== skillId),
    });
  };

  const addInterviewPrep = (
    prepInput: Omit<InterviewPreparation, "id" | "user_id" | "created_at" | "updated_at">
  ) => {
    const newPrep: InterviewPreparation = {
      ...prepInput,
      id: `ip-${Date.now()}`,
      user_id: userId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    saveState({
      ...userData,
      interviewPrep: [newPrep, ...userData.interviewPrep],
    });
  };

  const updateInterviewPrep = (prepId: string, updates: Partial<InterviewPreparation>) => {
    const updated = userData.interviewPrep.map((ip) =>
      ip.id === prepId ? { ...ip, ...updates, updated_at: new Date().toISOString() } : ip
    );
    saveState({ ...userData, interviewPrep: updated });
  };

  const addResume = (resumeInput: Omit<ResumeRecord, "id" | "user_id" | "created_at" | "updated_at">) => {
    const newRes: ResumeRecord = {
      ...resumeInput,
      id: `res-${Date.now()}`,
      user_id: userId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    saveState({
      ...userData,
      resumes: [newRes, ...userData.resumes],
    });
  };

  const deleteResume = (resumeId: string) => {
    saveState({
      ...userData,
      resumes: userData.resumes.filter((r) => r.id !== resumeId),
    });
  };

  const updateSettings = (newSettings: Partial<UserSettings>) => {
    const updated = { ...userData.settings, ...newSettings, updated_at: new Date().toISOString() };
    saveState({ ...userData, settings: updated });
  };

  const updateProfile = (newProfile: Partial<Profile>) => {
    const updated = { ...userData.profile, ...newProfile, updated_at: new Date().toISOString() };
    saveState({ ...userData, profile: updated });
  };

  const markNotificationRead = (notifId: string) => {
    const updated = userData.notifications.map((n) =>
      n.id === notifId ? { ...n, is_read: true } : n
    );
    saveState({ ...userData, notifications: updated });
  };

  const logStudySession = (minutes: number, notes?: string) => {
    const today = new Date().toISOString().split("T")[0];
    const newTotal = userData.profile.total_study_minutes + minutes;
    const newLogs = [...userData.progressLogs];
    const existingLogIndex = newLogs.findIndex((l) => l.log_date === today);

    if (existingLogIndex >= 0) {
      newLogs[existingLogIndex].study_minutes += minutes;
      if (notes) newLogs[existingLogIndex].notes = notes;
    } else {
      newLogs.push({
        id: `pl-${Date.now()}`,
        user_id: userId,
        log_date: today,
        tasks_completed: 0,
        study_minutes: minutes,
        roadmap_day_completed: false,
        notes,
      });
    }

    saveState({
      ...userData,
      profile: { ...userData.profile, total_study_minutes: newTotal },
      progressLogs: newLogs,
    });
  };

  const resetToDefaultData = () => {
    const fresh = createInitialUserData(userId, currentUserEmail, userName);
    saveState(fresh);
  };

  const switchUser = (email: string) => {
    setCurrentUserEmail(email);
    localStorage.setItem("ct_active_user", email);
    document.cookie = `ct_session=${encodeURIComponent(JSON.stringify({ email }))}; path=/; max-age=2592000`;
    const targetUserId = email.includes("user2") ? "usr-jordan-hayes-002" : "usr-alex-mercer-001";
    const targetUserName = email.includes("user2") ? "Jordan Hayes" : "Alex Mercer";
    const targetKey = `ct_data_${targetUserId}`;
    const raw = localStorage.getItem(targetKey);
    if (raw) {
      try {
        setUserData(JSON.parse(raw));
      } catch {
        const fresh = createInitialUserData(targetUserId, email, targetUserName);
        setUserData(fresh);
        localStorage.setItem(targetKey, JSON.stringify(fresh));
      }
    } else {
      const fresh = createInitialUserData(targetUserId, email, targetUserName);
      setUserData(fresh);
      localStorage.setItem(targetKey, JSON.stringify(fresh));
    }
  };

  const logout = () => {
    document.cookie = "ct_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    localStorage.removeItem("ct_active_user");
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
  };

  return (
    <StoreContext.Provider
      value={{
        currentUserEmail,
        isLoaded,
        profile: userData.profile,
        settings: userData.settings,
        roadmap: userData.roadmap,
        roadmapDays: userData.roadmapDays,
        weeklyMilestones: userData.weeklyMilestones,
        subjects: userData.subjects,
        topics: userData.topics,
        resources: userData.resources,
        tasks: userData.tasks,
        timetable: userData.timetable,
        skills: userData.skills,
        goals: userData.goals,
        resumes: userData.resumes,
        interviewPrep: userData.interviewPrep,
        jobApplications: userData.jobApplications,
        notifications: userData.notifications,
        progressLogs: userData.progressLogs,
        toggleTask,
        addTask,
        updateTask,
        deleteTask,
        updateRoadmapDay,
        addRoadmapDay,
        deleteRoadmapDay,
        addWeeklyMilestone,
        deleteWeeklyMilestone,
        clearRoadmap,
        addSubject,
        deleteSubject,
        addTopic,
        updateTopic,
        deleteTopic,
        clearLearningHub,
        addResource,
        deleteResource,
        addTimetableEntry,
        deleteTimetableEntry,
        addJobApplication,
        updateJobApplication,
        deleteJobApplication,
        addSkill,
        updateSkill,
        deleteSkill,
        addInterviewPrep,
        updateInterviewPrep,
        addResume,
        deleteResume,
        updateSettings,
        updateProfile,
        markNotificationRead,
        resetToDefaultData,
        logStudySession,
        switchUser,
        logout,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

const fallbackData = createInitialUserData("usr-alex-mercer-001", "user1@careertrackers.local", "Alex Mercer");

const defaultFallbackContext: StoreContextType = {
  currentUserEmail: "user1@careertrackers.local",
  isLoaded: true,
  profile: fallbackData.profile,
  settings: fallbackData.settings,
  roadmap: fallbackData.roadmap,
  roadmapDays: fallbackData.roadmapDays,
  weeklyMilestones: fallbackData.weeklyMilestones,
  subjects: fallbackData.subjects,
  topics: fallbackData.topics,
  resources: fallbackData.resources,
  tasks: fallbackData.tasks,
  timetable: fallbackData.timetable,
  skills: fallbackData.skills,
  goals: fallbackData.goals,
  resumes: fallbackData.resumes,
  interviewPrep: fallbackData.interviewPrep,
  jobApplications: fallbackData.jobApplications,
  notifications: fallbackData.notifications,
  progressLogs: fallbackData.progressLogs,
  toggleTask: () => {},
  addTask: () => {},
  updateTask: () => {},
  deleteTask: () => {},
  updateRoadmapDay: () => {},
  addRoadmapDay: () => {},
  deleteRoadmapDay: () => {},
  addWeeklyMilestone: () => {},
  deleteWeeklyMilestone: () => {},
  clearRoadmap: () => {},
  addSubject: () => {},
  deleteSubject: () => {},
  addTopic: () => {},
  updateTopic: () => {},
  deleteTopic: () => {},
  clearLearningHub: () => {},
  addResource: () => {},
  deleteResource: () => {},
  addTimetableEntry: () => {},
  deleteTimetableEntry: () => {},
  addJobApplication: () => {},
  updateJobApplication: () => {},
  deleteJobApplication: () => {},
  addSkill: () => {},
  updateSkill: () => {},
  deleteSkill: () => {},
  addInterviewPrep: () => {},
  updateInterviewPrep: () => {},
  addResume: () => {},
  deleteResume: () => {},
  updateSettings: () => {},
  updateProfile: () => {},
  markNotificationRead: () => {},
  resetToDefaultData: () => {},
  logStudySession: () => {},
  switchUser: () => {},
  logout: () => {},
};

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    return defaultFallbackContext;
  }
  return context;
}
