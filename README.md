# CAREER TRACKERS

A personal learning, productivity, and career-development platform engineered exclusively for **two authorized users**.

Built with Next.js 15 (App Router), TypeScript (Strict Mode), Tailwind CSS, Lucide Icons, Recharts, Framer Motion, and Supabase PostgreSQL with Row Level Security (RLS).

---

## 1. System Vision & Architecture

Career Trackers provides 100% data isolation for exactly two users:
- **User 1 (Alex Mercer)**: `user1@careertrackers.local` — Senior Full-Stack Engineer trajectory.
- **User 2 (Jordan Hayes)**: `user2@careertrackers.local` — Principal Cloud Architect trajectory.

### Core Capabilities
- **Dashboard / Overview**: Real-time study metrics, streak counter, 90-day progress, remaining daily targets, weekly study hour charts, subject completion distribution.
- **90-Day Roadmap**: Curated Day 1 to Day 90 daily curriculum, calendar view, timeline view, day-by-day list, 13 weekly milestones, priority tagging, and personal study notes.
- **Learning Hub**: Structured subjects, topics, subtopics, goals checklist, reading environment, and technical notes editor.
- **Daily Planner**: Actionable task queue with due dates, priority filters (urgent, high, medium, low), subject links, overdue alerts, and completion tracking.
- **Timetable**: Weekly schedule & daily schedule views, color-coded visual time blocks for deep work, coding practice, and recovery breaks.
- **Progress Analytics**: Verified performance curves, daily study trends, subject distributions, and milestone velocity powered by Recharts.
- **Career Development**: Target role objectives, skills matrices (current vs target proficiency, focus tags), resume version repository, and interview prep question bank with 1-5 confidence scoring.
- **Job Application Tracker**: Pipeline management across 7 stages (`Interested`, `Applied`, `Assessment`, `Interview`, `Selected`, `Rejected`, `Withdrawn`), compensation ranges, locations, and interview date reminders.
- **Resource Bank**: Centralized technical documentation, books, videos, and cheat-sheets with type filters.
- **Account & Security Settings**: Profile customization, roadmap start date recalculation, dark/light theme persistence, user switcher, and seed reset.

---

## 2. Strict Security & Data Isolation Model

1. **Closed Registration**:
   - Public registration is permanently disabled.
   - Any registration attempt outside the authorized email whitelist is rejected at middleware, API Route, and Postgres trigger levels.
2. **PostgreSQL Row Level Security (RLS)**:
   - Every single user-data table enforces:
     ```sql
     CREATE POLICY "User isolates own data" ON table_name
       FOR ALL USING (auth.uid() = user_id)
       WITH CHECK (auth.uid() = user_id);
     ```
   - No user can view, edit, or delete the other user's roadmaps, tasks, notes, or job applications.
3. **No Mentor / Admin Roles**:
   - Both authorized users have equal, full capabilities in their own isolated workspaces.

---

## 3. Database Schema & Migrations

All SQL migrations and seed data reside in `/supabase`:
- `supabase/migrations/20261128000001_initial_schema.sql`: Complete PostgreSQL schema with 19 tables, indexes, RLS policies, and authorization trigger.
- `supabase/seed.sql`: PL/pgSQL function `seed_user_curriculum(user_id, start_date)` generating all 90 days, 13 milestones, starter subjects, timetable blocks, skills, and interview questions.

### Applying Migrations to Supabase
1. Create a free project at [supabase.com](https://supabase.com).
2. In the Supabase Dashboard, open **SQL Editor**.
3. Paste and run `supabase/migrations/20261128000001_initial_schema.sql`.
4. Paste and run `supabase/seed.sql`.
5. Run the provisioning script to initialize the two accounts:
   ```bash
   npm run provision
   ```

---

## 4. Local Quick Start

### Prerequisites
- Node.js 18+ (tested on Node v20 & v22)
- npm 9+

### Setup
```bash
# Clone or navigate to the directory
cd career-trackers

# Install dependencies
npm install

# Run automated integration & isolation tests
npm test

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### Authorized Test Credentials
| Account | Email | Password | Role Trajectory |
|---|---|---|---|
| **User 1** | `user1@careertrackers.local` | `TrackerPass2026!One` | Senior Full-Stack Engineer |
| **User 2** | `user2@careertrackers.local` | `TrackerPass2026!Two` | Principal Cloud Architect |

---

## 5. Free-Tier Deployment Guide

### Deployment Architecture
- **Frontend & Server Functions**: Vercel (Hobby Tier — Free)
- **Database & Authentication**: Supabase (Free Tier)
- **Source Control & CI**: GitHub (Free) + GitHub Actions

### Free-Tier Operating Limits & Considerations
- **Supabase Free Tier**:
  - Up to 500MB PostgreSQL database storage (our normalized schema requires < 15MB for two users).
  - Up to 50,000 monthly active users (we have exactly 2).
  - *Inactivity behavior*: Supabase pauses free-tier databases after 7 days of zero requests. Accessing the dashboard or running a query unpauses it automatically.
- **Vercel Hobby Tier**:
  - Free personal and non-commercial deployment with automatic HTTPS, edge CDN, and serverless functions.
  - Zero paid external API dependencies.

---

## 6. Verification & Test Suite

The project includes an automated test suite verifying data isolation, public registration rejection, and CRUD lifecycle:

```bash
npm test
```

Expected output:
```
TOTAL TESTS: 20 | PASSED: 20 | FAILED: 0
```
