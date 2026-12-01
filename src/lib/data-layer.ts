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
  StudySession,
  ProgressLog,
  CareerGoal,
  UserSkill,
  ResumeRecord,
  InterviewPreparation,
  JobApplication,
  AppNotification,
  LearningResource,
} from "@/types/database";
import { buildTesting182Roadmap } from "@/lib/testing-roadmap-182-seed";

// Seed generator for a specific user ID and user email
export function createInitialUserData(userId: string, email: string, name: string): {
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
  progressLogs: ProgressLog[];
  notifications: AppNotification[];
} {
  const isUserTwo = email.includes("user2");
  const STATIC_ISO = "2026-11-28T00:00:00.000Z";
  const today = "2026-11-28";

  const profile: Profile = {
    id: userId,
    email,
    full_name: name,
    current_role: isUserTwo ? "Backend Engineer" : "Full-Stack Engineer",
    target_role: isUserTwo ? "Principal Cloud Architect" : "Senior Full-Stack Engineer",
    streak_count: isUserTwo ? 7 : 12,
    last_active_date: today,
    total_study_minutes: isUserTwo ? 1420 : 2160,
    created_at: STATIC_ISO,
    updated_at: STATIC_ISO,
  };

  const settings: UserSettings = {
    user_id: userId,
    theme: "dark",
    roadmap_start_date: today,
    notifications_enabled: true,
    daily_target_minutes: 120,
    created_at: STATIC_ISO,
    updated_at: STATIC_ISO,
  };

  const roadmap: Roadmap = {
    id: `rm-${userId}`,
    user_id: userId,
    title: "Software Testing – 182-Day Growth Tracker",
    description:
      "Beginner to Advanced • 26 Weeks • 182 Days (Manual Testing, API & SQL, Java, Selenium, TestNG/POM, Playwright, Jenkins CI/CD & Projects).",
    start_date: today,
    current_day: 1,
    is_active: true,
    created_at: STATIC_ISO,
    updated_at: STATIC_ISO,
  };

  // Learning Hub starts clean — no pre-seeded sample subjects or topics
  const subjects: Subject[] = [];
  const topics: Topic[] = [];

  // Software Testing 182-Day Roadmap & 26 Weekly Milestones (all starting cleanly at not_started / pending)
  const { roadmapDays, weeklyMilestones } = buildTesting182Roadmap(
    userId,
    roadmap.id,
    today
  );

  // Tasks
  const tasks: Task[] = [
    {
      id: `task-1-${userId}`,
      user_id: userId,
      subject_id: `subj-fe-${userId}`,
      subject_name: "Frontend Architecture",
      title: "Implement accessible modal dialog with focus trapping",
      description: "Ensure ESC closes modal and keyboard focus cycles correctly inside.",
      due_date: today,
      priority: "high",
      status: "completed",
      completed_at: `${today}T11:00:00Z`,
      is_recurring: false,
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `task-2-${userId}`,
      user_id: userId,
      subject_id: `subj-be-${userId}`,
      subject_name: "Database & Backend Systems",
      title: "Write EXPLAIN ANALYZE benchmark for user isolation RLS queries",
      description: "Verify that user_id index prevents full table scans on large tables.",
      due_date: today,
      priority: "urgent",
      status: "pending",
      is_recurring: false,
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `task-3-${userId}`,
      user_id: userId,
      subject_id: `subj-dsa-${userId}`,
      subject_name: "Data Structures & Patterns",
      title: "Solve 2 Graph BFS/DFS traversal problems",
      description: "Focus on Number of Islands and Course Schedule I/II.",
      due_date: today,
      priority: "medium",
      status: "pending",
      is_recurring: true,
      recurring_rule: "Daily",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `task-4-${userId}`,
      user_id: userId,
      subject_id: `subj-career-${userId}`,
      subject_name: "Career & Interview Preparation",
      title: "Follow up with recruiter for Senior Full-Stack role",
      description: "Send concise thank you email reiterating core architecture achievements.",
      due_date: today,
      priority: "high",
      status: "pending",
      is_recurring: false,
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
  ];

  // Timetable
  const timetable: TimetableEntry[] = [
    {
      id: `tt-1-${userId}`,
      user_id: userId,
      subject_id: `subj-fe-${userId}`,
      subject_name: "Frontend Architecture",
      day_of_week: 1, // Monday
      start_time: "09:00",
      end_time: "11:00",
      title: "Deep Work: Core Roadmap Module",
      activity_type: "study",
      notes: "Intensive coding session on today's target",
      color: "#3b82f6",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `tt-2-${userId}`,
      user_id: userId,
      day_of_week: 1,
      start_time: "11:00",
      end_time: "11:30",
      title: "Break & Recovery",
      activity_type: "break",
      notes: "Hydration and eye rest",
      color: "#64748b",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `tt-3-${userId}`,
      user_id: userId,
      subject_id: `subj-dsa-${userId}`,
      subject_name: "Data Structures & Patterns",
      day_of_week: 1,
      start_time: "11:30",
      end_time: "13:00",
      title: "Algorithmic Practice & Problem Solving",
      activity_type: "practice",
      notes: "Leetcode pattern problems",
      color: "#f59e0b",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `tt-4-${userId}`,
      user_id: userId,
      subject_id: `subj-be-${userId}`,
      subject_name: "Database & Backend Systems",
      day_of_week: 1,
      start_time: "14:30",
      end_time: "16:30",
      title: "Backend Architecture & Database Lab",
      activity_type: "study",
      notes: "Hands-on PostgreSQL schema & RLS policies",
      color: "#10b981",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `tt-5-${userId}`,
      user_id: userId,
      subject_id: `subj-career-${userId}`,
      subject_name: "Career & Interview Preparation",
      day_of_week: 1,
      start_time: "17:00",
      end_time: "18:00",
      title: "Career Pipeline Review & Outreaches",
      activity_type: "interview_prep",
      notes: "Track job applications and technical interview notes",
      color: "#ec4899",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
  ];

  // User Skills
  const skills: UserSkill[] = [
    {
      id: `sk-1-${userId}`,
      user_id: userId,
      name: "React 19 & Next.js 15 App Router",
      category: "Frontend",
      proficiency_level: "advanced",
      target_level: "expert",
      is_focus_area: true,
      notes: "Mastering server actions, hydration dynamics, and streaming.",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `sk-2-${userId}`,
      user_id: userId,
      name: "PostgreSQL & Row Level Security",
      category: "Database",
      proficiency_level: "intermediate",
      target_level: "advanced",
      is_focus_area: true,
      notes: "Index planning, composite indexes, query performance.",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `sk-3-${userId}`,
      user_id: userId,
      name: "TypeScript Strict Mode",
      category: "Languages",
      proficiency_level: "advanced",
      target_level: "expert",
      is_focus_area: false,
      notes: "Type guards, conditional types, mapped types.",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `sk-4-${userId}`,
      user_id: userId,
      name: "System Design & Distributed Architecture",
      category: "Architecture",
      proficiency_level: "intermediate",
      target_level: "advanced",
      is_focus_area: true,
      notes: "Distributed caches, message queues, rate limiters.",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
  ];

  // Career Goals
  const goals: CareerGoal[] = [
    {
      id: `cg-1-${userId}`,
      user_id: userId,
      title: isUserTwo ? "Land Principal Architect Role ($220k+)" : "Land Senior Full-Stack Engineer Role ($180k+)",
      target_role: isUserTwo ? "Principal Cloud Architect" : "Senior Full-Stack Engineer",
      target_date: "2026-12-31",
      status: "in_progress",
      metrics: "Complete 90-day roadmap, 15 target company interviews, 3 competitive offers.",
      notes: "Targeting high-autonomy engineering cultures with modern tech stacks.",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
  ];

  // Resumes
  const resumes: ResumeRecord[] = [
    {
      id: `res-1-${userId}`,
      user_id: userId,
      version_name: "Senior Full-Stack (Product & SaaS Focus)",
      target_role: "Senior Full-Stack Engineer",
      file_url: "/docs/alex-mercer-resume-v3.pdf",
      key_highlights: [
        "Architected Next.js enterprise web app supporting 50k+ daily users",
        "Reduced p95 API latency by 45% using PostgreSQL indexing and Redis caching",
        "Led migration to TypeScript strict mode across 120k LOC codebase",
      ],
      last_reviewed_at: today,
      notes: "Updated metrics to emphasize latency and cost reduction.",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
  ];

  // Interview Prep
  const interviewPrep: InterviewPreparation[] = [
    {
      id: `ip-1-${userId}`,
      user_id: userId,
      topic: "React Server Components vs Client Components",
      category: "frontend",
      key_questions: [
        "How do React 19 Server Components avoid client bundle bloat?",
        "What happens when a client component is nested inside a server component?",
        "Explain how streaming SSR with Suspense delivers progressive HTML.",
      ],
      notes: "RSCs execute solely on server, reducing client JS footprint to zero for static subtrees.",
      confidence_score: 5,
      last_practiced_at: today,
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `ip-2-${userId}`,
      user_id: userId,
      topic: "Distributed Rate Limiter Design",
      category: "system_design",
      key_questions: [
        "How would you design a rate limiter handling 200,000 req/sec?",
        "Compare Token Bucket vs Sliding Window Log.",
        "How do you handle Redis cluster partition during rate limit validation?",
      ],
      notes: "Sliding window counter with Redis sorted sets or atomic INCR with expiration.",
      confidence_score: 4,
      last_practiced_at: today,
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
  ];

  // Job Applications
  const jobApplications: JobApplication[] = [
    {
      id: `job-1-${userId}`,
      user_id: userId,
      company: "Linear",
      role: "Senior Full-Stack Engineer",
      job_description_url: "https://linear.app/careers",
      application_date: "2026-11-15",
      status: "Interview",
      salary_range: "$190,000 - $220,000",
      location: "Remote (Global)",
      interview_date: `${today}T15:30:00Z`,
      interview_rounds: 3,
      follow_up_date: today,
      notes: "Round 3: System Architecture and Real-Time Sync Engines.",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `job-2-${userId}`,
      user_id: userId,
      company: "Vercel",
      role: "Staff Platform Engineer",
      job_description_url: "https://vercel.com/careers",
      application_date: "2026-11-20",
      status: "Assessment",
      salary_range: "$210,000 - $240,000",
      location: "Remote (US/EU)",
      interview_rounds: 1,
      follow_up_date: "2026-12-02",
      notes: "Completed take-home challenge on edge streaming and SSR optimization.",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `job-3-${userId}`,
      user_id: userId,
      company: "Stripe",
      role: "Software Engineer - Infrastructure",
      job_description_url: "https://stripe.com/jobs",
      application_date: "2026-11-10",
      status: "Applied",
      salary_range: "$200,000 - $235,000",
      location: "San Francisco / Remote",
      interview_rounds: 0,
      follow_up_date: "2026-12-01",
      notes: "Referred by senior staff engineer.",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
  ];

  // Learning Resources
  const resources: LearningResource[] = [
    {
      id: `res-testing-roadmap-182-${userId}`,
      user_id: userId,
      title: "Complete Software Testing Roadmap – Day 1 to Day 182",
      type: "pdf",
      url: "#testing-roadmap-182",
      tags: ["Software Testing", "Manual Testing", "Java", "Selenium", "Playwright", "Jenkins", "182 Days"],
      notes:
        "26-week beginner-to-advanced QA & Automation timetable covering Manual Testing, API & SQL, Java, Selenium, TestNG/Maven/POM, Playwright, Jenkins CI/CD, and 5 portfolio projects.",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `res-item-1-${userId}`,
      user_id: userId,
      subject_id: `subj-fe-${userId}`,
      title: "React 19 Architecture & Server Actions Reference",
      type: "documentation",
      url: "https://react.dev",
      tags: ["React 19", "RSC", "Frontend"],
      notes: "Official specification of actions, optimistic state, and form hooks.",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `res-item-2-${userId}`,
      user_id: userId,
      subject_id: `subj-be-${userId}`,
      title: "PostgreSQL High Performance Query & Index Guide",
      type: "article",
      url: "https://supabase.com/docs/guides/database/overview",
      tags: ["Postgres", "SQL", "Indexes"],
      notes: "Best practices for composite index ordering and execution plans.",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
  ];

  // Progress Logs
  const progressLogs: ProgressLog[] = [
    { id: `pl-1-${userId}`, user_id: userId, log_date: today, tasks_completed: 3, study_minutes: 180, roadmap_day_completed: true, notes: "Highly productive deep work session." },
  ];

  // Notifications
  const notifications: AppNotification[] = [
    {
      id: `notif-1-${userId}`,
      user_id: userId,
      title: "Upcoming Interview Today",
      message: "Round 3 Architecture Interview with Linear at 3:30 PM.",
      type: "reminder",
      is_read: false,
      link: "/jobs",
      created_at: STATIC_ISO,
    },
    {
      id: `notif-2-${userId}`,
      user_id: userId,
      title: "Daily Target In Progress",
      message: "You have 2 pending tasks remaining in your Daily Planner.",
      type: "info",
      is_read: false,
      link: "/planner",
      created_at: STATIC_ISO,
    },
  ];

  return {
    profile,
    settings,
    roadmap,
    roadmapDays,
    weeklyMilestones,
    subjects,
    topics,
    resources,
    tasks,
    timetable,
    skills,
    goals,
    resumes,
    interviewPrep,
    jobApplications,
    progressLogs,
    notifications,
  };
}
