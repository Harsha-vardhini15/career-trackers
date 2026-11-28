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
    title: isUserTwo
      ? "90-Day Cloud & Distributed Backend Mastery"
      : "90-Day Modern Full-Stack & Engineering Career Roadmap",
    description: "Curated 90-day comprehensive curriculum designed for high-impact technical career advancement.",
    start_date: today,
    current_day: isUserTwo ? 8 : 13,
    is_active: true,
    created_at: STATIC_ISO,
    updated_at: STATIC_ISO,
  };

  const subjects: Subject[] = [
    {
      id: `subj-fe-${userId}`,
      user_id: userId,
      name: "Frontend Architecture",
      slug: "frontend",
      category: "Core Engineering",
      color: "#3b82f6",
      icon: "Layout",
      description: "React 19, Next.js 15, TypeScript, Web Vitals, Responsive Design",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `subj-be-${userId}`,
      user_id: userId,
      name: "Database & Backend Systems",
      slug: "backend",
      category: "Core Engineering",
      color: "#10b981",
      icon: "Database",
      description: "PostgreSQL, Supabase RLS, API Patterns, Edge Functions",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `subj-sys-${userId}`,
      user_id: userId,
      name: "System Design & Scalability",
      slug: "system-design",
      category: "Architecture",
      color: "#8b5cf6",
      icon: "Network",
      description: "Distributed Systems, Caching, Event-Driven, Microservices",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `subj-dsa-${userId}`,
      user_id: userId,
      name: "Data Structures & Patterns",
      slug: "dsa",
      category: "Problem Solving",
      color: "#f59e0b",
      icon: "Cpu",
      description: "Algorithmic patterns, graphs, trees, dynamic programming",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `subj-career-${userId}`,
      user_id: userId,
      name: "Career & Interview Preparation",
      slug: "career",
      category: "Career Prep",
      color: "#ec4899",
      icon: "Briefcase",
      description: "STAR behavioral stories, portfolio refinement, interview rounds",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
  ];

  // Topics
  const topics: Topic[] = [
    {
      id: `top-1-${userId}`,
      subject_id: `subj-fe-${userId}`,
      user_id: userId,
      title: "Next.js 15 App Router & Server Components",
      description: "Deep dive into RSC mental model, boundary placements, and streaming.",
      learning_goals: [
        "Master client vs server component boundaries",
        "Implement parallel and intercepting routes",
        "Optimize streaming SSR with Suspense",
      ],
      estimated_minutes: 180,
      actual_minutes: 195,
      status: "completed",
      notes: "Crucial rule: props across the server/client boundary must be JSON serializable.",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `top-2-${userId}`,
      subject_id: `subj-be-${userId}`,
      user_id: userId,
      title: "PostgreSQL Row Level Security (RLS) Mastery",
      description: "Security boundaries, auth.uid() scoping, and execution plan optimization.",
      learning_goals: [
        "Enforce strict tenant data isolation",
        "Write WITH CHECK and USING policies",
        "Benchmark RLS overhead with EXPLAIN ANALYZE",
      ],
      estimated_minutes: 120,
      actual_minutes: 140,
      status: "completed",
      notes: "Always index the scoping column (e.g. user_id) to avoid sequential scans.",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `top-3-${userId}`,
      subject_id: `subj-sys-${userId}`,
      user_id: userId,
      title: "Distributed Caching & Invalidation Patterns",
      description: "Cache-aside, write-through, stale-while-revalidate, and CDN edge caches.",
      learning_goals: [
        "Analyze cache stampede mitigation",
        "Implement consistent hashing for distributed cache clusters",
        "Evaluate cache invalidation tradeoffs",
      ],
      estimated_minutes: 150,
      actual_minutes: 90,
      status: "in_progress",
      notes: "Redis Lua scripts guarantee atomic read-modify-write for rate limiting.",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
    {
      id: `top-4-${userId}`,
      subject_id: `subj-dsa-${userId}`,
      user_id: userId,
      title: "Sliding Window & Two Pointer Techniques",
      description: "Core patterns for linear data structures and contiguous sub-arrays.",
      learning_goals: [
        "Solve dynamic length sliding window problems",
        "Master fast & slow pointer cycle detection",
        "Optimize from O(N^2) to O(N) time complexity",
      ],
      estimated_minutes: 90,
      actual_minutes: 75,
      status: "completed",
      notes: "Keep hash map of frequency counts for fixed-size window constraints.",
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    },
  ];

  // 13 Weekly Milestones
  const weeklyMilestones: WeeklyMilestone[] = [
    { id: `wm-1-${userId}`, roadmap_id: roadmap.id, user_id: userId, week_number: 1, title: "Modern TypeScript & Advanced Component Patterns", status: "completed" },
    { id: `wm-2-${userId}`, roadmap_id: roadmap.id, user_id: userId, week_number: 2, title: "Next.js 15 Server Components & Server Actions", status: isUserTwo ? "pending" : "completed" },
    { id: `wm-3-${userId}`, roadmap_id: roadmap.id, user_id: userId, week_number: 3, title: "PostgreSQL Advanced Queries, Indexes & RLS", status: "pending" },
    { id: `wm-4-${userId}`, roadmap_id: roadmap.id, user_id: userId, week_number: 4, title: "Authentication Flow & Session Hardening", status: "pending" },
    { id: `wm-5-${userId}`, roadmap_id: roadmap.id, user_id: userId, week_number: 5, title: "High-Performance Full-Stack MVP Architecture", status: "pending" },
    { id: `wm-6-${userId}`, roadmap_id: roadmap.id, user_id: userId, week_number: 6, title: "State Management, Caching & Data Streaming", status: "pending" },
    { id: `wm-7-${userId}`, roadmap_id: roadmap.id, user_id: userId, week_number: 7, title: "System Design: Microservices, Sharding & Queues", status: "pending" },
    { id: `wm-8-${userId}`, roadmap_id: roadmap.id, user_id: userId, week_number: 8, title: "Advanced Trees, Graphs & Dynamic Programming", status: "pending" },
    { id: `wm-9-${userId}`, roadmap_id: roadmap.id, user_id: userId, week_number: 9, title: "Performance Profiling & Core Web Vitals", status: "pending" },
    { id: `wm-10-${userId}`, roadmap_id: roadmap.id, user_id: userId, week_number: 10, title: "Portfolio Polishing & Technical Writing", status: "pending" },
    { id: `wm-11-${userId}`, roadmap_id: roadmap.id, user_id: userId, week_number: 11, title: "Technical Mock Interviews & Design Rounds", status: "pending" },
    { id: `wm-12-${userId}`, roadmap_id: roadmap.id, user_id: userId, week_number: 12, title: "Active Company Pipelines & Take-home Projects", status: "pending" },
    { id: `wm-13-${userId}`, roadmap_id: roadmap.id, user_id: userId, week_number: 13, title: "Final Hiring Rounds & Compensation Negotiation", status: "pending" },
  ];

  // 90 Roadmap Days
  const roadmapDays: RoadmapDay[] = [];
  const baseStartDate = new Date("2026-11-28T00:00:00.000Z");
  baseStartDate.setDate(baseStartDate.getDate() - (isUserTwo ? 7 : 12));

  for (let d = 1; d <= 90; d++) {
    const target = new Date(baseStartDate);
    target.setDate(target.getDate() + (d - 1));
    const targetDateStr = target.toISOString().split("T")[0];

    let subjName = "Frontend Architecture";
    let dayTitle = `Day ${d}: Topic`;
    let priority: "low" | "medium" | "high" = "medium";
    let desc = "Daily targeted learning session with practical application.";

    if (d <= 14) {
      subjName = "Frontend Architecture";
      priority = "high";
      const titles = [
        "TypeScript Generics, Utility Types & Type Narrowing",
        "React 19 Server Components vs Client Components Mental Model",
        "Next.js 15 App Router Layouts, Route Groups & Metadata",
        "Server Actions, Optimistic UI & Form Handling",
        "Tailwind CSS Modern Tokens, Typography & Dark Mode",
        "Micro-interactions & Accessible Modals with Motion",
        "Week 1 Review & Mini Project: Accessible Component System",
        "Component Performance: Memoization, Re-render Profiling",
        "Zod Schemas, Runtime Validation & Type Inferences",
        "Streaming with Suspense & Progressive Hydration",
        "Dynamic Route Handlers & Edge Middleware",
        "Web Vitals Optimization: LCP, INP, CLS in Practice",
        "Component Integration Testing & Vitest",
        "Week 2 Review & Production Build Audit",
      ];
      dayTitle = `Day ${d}: ${titles[d - 1] || "Frontend Specialization"}`;
      desc = "Deep dive into frontend engineering excellence and performant UI architectures.";
    } else if (d <= 30) {
      subjName = "Database & Backend Systems";
      priority = "high";
      dayTitle = `Day ${d}: Backend & Database Architecture Module ${d - 14}`;
      desc = "PostgreSQL normalization, query optimization, and Supabase RLS security.";
    } else if (d <= 50) {
      subjName = "System Design & Scalability";
      priority = "high";
      dayTitle = `Day ${d}: System Design & Distributed Patterns Round ${d - 30}`;
      desc = "Scalability, caching layers, load balancing, and failure mode analysis.";
    } else if (d <= 70) {
      subjName = "Data Structures & Patterns";
      priority = "medium";
      dayTitle = `Day ${d}: Algorithmic Problem Solving & Patterns ${d - 50}`;
      desc = "Targeted LeetCode medium/hard patterns and complexity analysis.";
    } else {
      subjName = "Career & Interview Preparation";
      priority = "high";
      dayTitle = `Day ${d}: Career Pipeline & Interview Execution ${d - 70}`;
      desc = "Interview practice, behavioral stories, and compensation strategy.";
    }

    const currentActiveDay = isUserTwo ? 8 : 13;
    let status: "not_started" | "in_progress" | "completed" = "not_started";
    if (d < currentActiveDay) {
      status = "completed";
    } else if (d === currentActiveDay) {
      status = "in_progress";
    }

    roadmapDays.push({
      id: `rd-${d}-${userId}`,
      roadmap_id: roadmap.id,
      user_id: userId,
      day_number: d,
      target_date: targetDateStr,
      title: dayTitle,
      subject: subjName,
      description: desc,
      priority,
      status,
      notes: status === "completed" ? "Successfully completed and verified with hands-on exercises." : undefined,
      completed_at: status === "completed" ? `${targetDateStr}T18:00:00Z` : undefined,
      created_at: STATIC_ISO,
      updated_at: STATIC_ISO,
    });
  }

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
