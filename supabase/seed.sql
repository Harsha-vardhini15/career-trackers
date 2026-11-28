-- ============================================================================
-- CAREER TRACKERS — SEED DATA TEMPLATE
-- Populates default 90-Day Roadmap curriculum and categories for a user
-- ============================================================================

-- Function to seed complete 90-day curriculum for a specified user
CREATE OR REPLACE FUNCTION public.seed_user_curriculum(p_user_id UUID, p_start_date DATE DEFAULT CURRENT_DATE)
RETURNS VOID AS $$
DECLARE
  v_roadmap_id UUID;
  v_subj_frontend UUID;
  v_subj_backend UUID;
  v_subj_system UUID;
  v_subj_dsa UUID;
  v_subj_career UUID;
  d INT;
  v_curr_date DATE;
  v_day_title TEXT;
  v_day_subject TEXT;
  v_day_desc TEXT;
  v_priority TEXT;
BEGIN
  -- 1. Create Subjects
  INSERT INTO public.subjects (user_id, name, slug, category, color, icon, description)
  VALUES 
    (p_user_id, 'Frontend Architecture', 'frontend', 'Core Engineering', '#3b82f6', 'Layout', 'React, Next.js, Web Vitals, Performance, TypeScript'),
    (p_user_id, 'Backend & Database Systems', 'backend', 'Core Engineering', '#10b981', 'Database', 'PostgreSQL, Supabase, APIs, RLS, Edge Functions'),
    (p_user_id, 'System Design & Distributed Systems', 'system-design', 'Architecture', '#8b5cf6', 'Network', 'High-availability, caching, queues, microservices vs monoliths'),
    (p_user_id, 'Data Structures & Algorithms', 'dsa', 'Problem Solving', '#f59e0b', 'Cpu', 'Patterns, dynamic programming, graphs, trees, search & sort'),
    (p_user_id, 'Career & Interview Mastery', 'career', 'Career Prep', '#ec4899', 'Briefcase', 'Behavioral, resume tailoring, mock interviews, compensation negotiation')
  ON CONFLICT (user_id, slug) DO NOTHING;

  SELECT id INTO v_subj_frontend FROM public.subjects WHERE user_id = p_user_id AND slug = 'frontend';
  SELECT id INTO v_subj_backend FROM public.subjects WHERE user_id = p_user_id AND slug = 'backend';
  SELECT id INTO v_subj_system FROM public.subjects WHERE user_id = p_user_id AND slug = 'system-design';
  SELECT id INTO v_subj_dsa FROM public.subjects WHERE user_id = p_user_id AND slug = 'dsa';
  SELECT id INTO v_subj_career FROM public.subjects WHERE user_id = p_user_id AND slug = 'career';

  -- 2. Create Active 90-Day Roadmap
  INSERT INTO public.roadmaps (user_id, title, description, start_date, current_day, is_active)
  VALUES (p_user_id, '90-Day Full-Stack & Engineering Career Roadmap', 'Structured 90-day mastery path covering modern full-stack development, system design, DSA, and hiring preparation.', p_start_date, 1, true)
  RETURNING id INTO v_roadmap_id;

  -- 3. Generate 13 Weekly Milestones
  FOR w IN 1..13 LOOP
    INSERT INTO public.weekly_milestones (roadmap_id, user_id, week_number, title, description, target_date)
    VALUES (
      v_roadmap_id,
      p_user_id,
      w,
      'Week ' || w || ' Milestone: ' || 
      CASE w
        WHEN 1 THEN 'TypeScript & Modern React Fundamentals'
        WHEN 2 THEN 'Next.js 15 App Router & Server Components'
        WHEN 3 THEN 'PostgreSQL Schema, Indexes & Advanced Queries'
        WHEN 4 THEN 'Supabase Auth, RLS Policies & API Security'
        WHEN 5 THEN 'Full-Stack Project: Core Feature Architecture'
        WHEN 6 THEN 'Advanced State, Caching & Data Fetching'
        WHEN 7 THEN 'System Design: Scaling, Load Balancing & CDN'
        WHEN 8 THEN 'Data Structures & LeetCode Patterns: Trees & Graphs'
        WHEN 9 THEN 'Performance Engineering: Core Web Vitals & Profiling'
        WHEN 10 THEN 'Resume Polishing & Portfolio Deployment'
        WHEN 11 THEN 'Mock Technical Interviews & System Design Rounds'
        WHEN 12 THEN 'Active Job Applications & Pipeline Management'
        WHEN 13 THEN 'Final Interview Prep & Offer Negotiation'
      END,
      'Complete all scheduled targets and self-assessment for Week ' || w,
      p_start_date + ((w * 7) - 1)
    );
  END LOOP;

  -- 4. Generate All 90 Roadmap Days with detailed curricula
  FOR d IN 1..90 LOOP
    v_curr_date := p_start_date + (d - 1);
    
    IF d <= 14 THEN
      v_day_subject := 'Frontend Architecture';
      v_day_title := 'Day ' || d || ': ' || 
        CASE d
          WHEN 1 THEN 'TypeScript Generics, Utility Types & Type Narrowing'
          WHEN 2 THEN 'React 19 Server Components vs Client Components Mental Model'
          WHEN 3 THEN 'Next.js 15 App Router Layouts, Templates & Route Groups'
          WHEN 4 THEN 'Server Actions, Optimistic UI & Form Handling'
          WHEN 5 THEN 'Tailwind CSS Modern Tokens, Typography & Dark Mode'
          WHEN 6 THEN 'Micro-interactions & Accessible Modals with Motion'
          WHEN 7 THEN 'Week 1 Review & Mini Project: Accessible Component System'
          WHEN 8 THEN 'Component Performance: Memoization, Re-render Profiling'
          WHEN 9 THEN 'Zod Schemas, Runtime Validation & Type Inferences'
          WHEN 10 THEN 'Streaming with Suspense & Progressive Hydration'
          WHEN 11 THEN 'Dynamic Route Handlers & Edge Middleware'
          WHEN 12 THEN 'Web Vitals Optimization: LCP, INP, CLS in Practice'
          WHEN 13 THEN 'Component Integration Testing & Vitest'
          WHEN 14 THEN 'Week 2 Review & Production Build Audit'
        END;
      v_day_desc := 'Deep dive into frontend engineering excellence and performant UI architectures.';
      v_priority := 'high';
    ELSIF d <= 30 THEN
      v_day_subject := 'Backend & Database Systems';
      v_day_title := 'Day ' || d || ': ' || 
        CASE ((d - 15) % 8)
          WHEN 0 THEN 'PostgreSQL Relations, Foreign Keys & Cascade Constraints'
          WHEN 1 THEN 'B-Tree Indexes, Partial Indexes & EXPLAIN ANALYZE'
          WHEN 2 THEN 'Row Level Security (RLS) Policies and Security Boundaries'
          WHEN 3 THEN 'Supabase Auth: JWT Tokens, Session Cookies & Refresh Flow'
          WHEN 4 THEN 'Optimizing Database Queries & Preventing N+1 In Next.js'
          WHEN 5 THEN 'Database Migrations, Safe Schema Alterations & Rollbacks'
          WHEN 6 THEN 'Supabase Storage Buckets & Presigned Upload URLs'
          ELSE 'Database Transactions, Concurrency & Row Locks'
        END;
      v_day_desc := 'Mastering relational databases, RLS security, and scalable backend integrations.';
      v_priority := 'medium';
    ELSIF d <= 50 THEN
      v_day_subject := 'System Design & Distributed Systems';
      v_day_title := 'Day ' || d || ': ' || 
        CASE ((d - 31) % 6)
          WHEN 0 THEN 'Horizontal vs Vertical Scaling, Stateless App Servers'
          WHEN 1 THEN 'Caching Architectures: Redis, Stale-While-Revalidate, CDN Edge'
          WHEN 2 THEN 'Database Sharding, Replication & Read Replicas'
          WHEN 3 THEN 'Message Queues, Async Jobs & Event-Driven Patterns'
          WHEN 4 THEN 'Rate Limiting, Circuit Breakers & Fault Tolerance'
          ELSE 'Designing High-Volume URL Shortener / Rate Limiter'
        END;
      v_day_desc := 'Architecture deep dive for senior software engineering interviews.';
      v_priority := 'high';
    ELSIF d <= 70 THEN
      v_day_subject := 'Data Structures & Algorithms';
      v_day_title := 'Day ' || d || ': ' || 
        CASE ((d - 51) % 5)
          WHEN 0 THEN 'Two Pointers & Sliding Window Problems'
          WHEN 1 THEN 'Binary Search & Monotonic Stack Patterns'
          WHEN 2 THEN 'Trees: DFS, BFS, Lowest Common Ancestor'
          WHEN 3 THEN 'Graphs: Dijkstra, Topological Sort, Connected Components'
          ELSE 'Dynamic Programming: 1D and 2D Sub-problems'
        END;
      v_day_desc := 'Rigorous algorithmic problem solving and time-complexity optimization.';
      v_priority := 'medium';
    ELSE
      v_day_subject := 'Career & Interview Mastery';
      v_day_title := 'Day ' || d || ': ' || 
        CASE ((d - 71) % 5)
          WHEN 0 THEN 'Resume Impact Optimization & STAR Method Story Bank'
          WHEN 1 THEN 'Live Coding Mock Interview Practice (Timed 45 mins)'
          WHEN 2 THEN 'System Design Whiteboard Practice: Collaborative Document Editor'
          WHEN 3 THEN 'Behavioral Deep Dive: Conflict Resolution & Leadership'
          ELSE 'Target Company Outreaches & Portfolio Review'
        END;
      v_day_desc := 'Polishing candidate positioning, interview execution, and offer closing.';
      v_priority := 'high';
    END IF;

    INSERT INTO public.roadmap_days (
      roadmap_id,
      user_id,
      day_number,
      target_date,
      title,
      subject,
      description,
      priority,
      status
    ) VALUES (
      v_roadmap_id,
      p_user_id,
      d,
      v_curr_date,
      v_day_title,
      v_day_subject,
      v_day_desc,
      v_priority,
      'not_started'
    );
  END LOOP;

  -- 5. Seed default timetable template
  INSERT INTO public.timetable_entries (user_id, subject_id, day_of_week, start_time, end_time, title, activity_type, notes, color)
  VALUES
    (p_user_id, v_subj_frontend, 1, '09:00', '11:00', 'Morning Deep Work: Roadmap Target', 'study', 'Focus on daily roadmap module', '#3b82f6'),
    (p_user_id, NULL, 1, '11:00', '11:30', 'Break & Recovery Walk', 'break', 'Step away from screen', '#64748b'),
    (p_user_id, v_subj_dsa, 1, '11:30', '13:00', 'DSA Practice & Problem Solving', 'practice', 'Solve 2 targeted pattern questions', '#f59e0b'),
    (p_user_id, v_subj_backend, 1, '14:30', '16:30', 'Backend Architecture & Systems', 'study', 'Database design & schema practice', '#10b981'),
    (p_user_id, v_subj_career, 1, '17:00', '18:00', 'Career Tracking & Job Applications', 'interview_prep', 'Review job board & submit applications', '#ec4899');

  -- 6. Seed Career Skills
  INSERT INTO public.user_skills (user_id, name, category, proficiency_level, target_level, is_focus_area, notes)
  VALUES
    (p_user_id, 'TypeScript & Modern ECMAScript', 'Frontend', 'advanced', 'expert', true, 'Deepen knowledge in compiler internals and template literal types'),
    (p_user_id, 'React 19 & Next.js 15 App Router', 'Frontend', 'advanced', 'expert', true, 'Master server component boundary trade-offs and streaming'),
    (p_user_id, 'PostgreSQL Schema & RLS', 'Database', 'intermediate', 'advanced', true, 'Index optimization, row-level security policies, query plans'),
    (p_user_id, 'System Design & High Availability', 'Architecture', 'intermediate', 'advanced', true, 'Distributed caches, message queues, rate limiting'),
    (p_user_id, 'Tailwind CSS & Design Systems', 'UI/UX', 'advanced', 'expert', false, 'Modern design tokens, responsive typography and dark mode')
  ON CONFLICT (user_id, name) DO NOTHING;

  -- 7. Seed Sample Interview Questions
  INSERT INTO public.interview_preparation (user_id, topic, category, key_questions, notes, confidence_score, last_practiced_at)
  VALUES
    (p_user_id, 'React Hydration & Server Components', 'frontend', ARRAY['How does React 19 handle Server Components differently from Client Components?', 'What causes hydration mismatch errors and how do you prevent them?', 'Explain the streaming SSR pipeline with Suspense.'], 'Key distinction: RSCs never bundle to the client payload, reducing bundle size to 0 KB for static branches.', 4, CURRENT_DATE),
    (p_user_id, 'PostgreSQL Indexing & RLS Security', 'backend', ARRAY['When should you choose a partial index over a composite index?', 'How does Row Level Security impact query performance?', 'How does EXPLAIN ANALYZE execute query plans in Postgres?'], 'RLS automatically injects security predicates into every plan. Ensure indexed lookups exist on user_id.', 4, CURRENT_DATE),
    (p_user_id, 'Distributed Rate Limiting & Sliding Window', 'system_design', ARRAY['Design a distributed rate limiter for 100,000 requests/sec.', 'Compare Token Bucket vs Leaky Bucket vs Sliding Window Counter.', 'How to handle distributed Redis race conditions?'], 'Use Redis Lua scripts for atomic increments and TTL expiry.', 3, CURRENT_DATE);

END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
