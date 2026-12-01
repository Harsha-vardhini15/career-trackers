# CAREER TRACKERS

A personal learning, productivity, and career-development platform engineered for **two isolated user workspaces** — ready to run locally or deploy publicly to Vercel so anyone can open and test it immediately.

Built with Next.js 16 (App Router), React 19, TypeScript (Strict Mode), Tailwind CSS v4, Lucide Icons, Recharts, Framer Motion (`motion`), and optional Supabase PostgreSQL with Row Level Security (RLS).

---

## 1. System Vision & Architecture

Career Trackers provides strict data isolation for two accounts:
- **User 1 (Alex Mercer)**: `user1@careertrackers.local`
- **User 2 (Jordan Hayes)**: `user2@careertrackers.local`

### Core Capabilities
- **Dashboard / Overview (`/dashboard`)**: Real-time study metrics, streak counter, roadmap progress, remaining daily targets, weekly study hour charts, and subject completion distribution.
- **182-Day Software Testing Roadmap (`/roadmap`)**: Beginner-to-advanced 26-week / 182-day QA & Automation tracker covering Manual Testing, API & SQL, Java, Selenium, TestNG/Maven/POM, Playwright, Jenkins CI/CD, and portfolio projects, with timeline, calendar, list, and daily study notes.
- **DSA Quest – 7 Weeks, 7 Stations (`/dsa-quest`)**: Gamified flowing adventure map across Week 1 (`Arrays & Strings`) through Week 7 (`Graphs`) plus a locked Final Destination (`Dynamic Programming`), with server-validated sequential unlocking and celebration modals.
- **Pattern Clues Decoder (`/pattern-clues`)**: Interactive clue-to-pattern reference and filterable explorer covering all 20 algorithmic problem clues and multi-pattern disambiguation.
- **Learning Hub (`/hub`)**: Workspace for curating custom subjects, topics, goals checklists, and reading notes.
- **Daily Planner (`/planner`) & Timetable (`/timetable`)**: Actionable task queue with priorities/due dates and color-coded weekly/daily study schedules.
- **Progress Analytics (`/analytics`)**: Verified performance curves, daily study trends, and milestone velocity powered by Recharts.
- **Career Development (`/career`) & Job Application Tracker (`/jobs`)**: Skills matrices, resume versions, interview prep bank, and 7-stage job pipeline tracker.
- **Resource Bank (`/resources`)**: Centralized reference bank including the embedded 182-Day Software Testing Roadmap PDF guide reader plus Add/Delete custom resource links, PDFs, videos, books, and cheat-sheets.
- **Account & Security Settings (`/settings`)**: Profile customization, roadmap start date recalculation, dark/light theme persistence, user switcher, and seed reset.

---

## 2. Strict Security & Data Isolation Model

1. **Closed Registration**:
   - Public registration is disabled.
   - Any sign-in outside the authorized email whitelist is rejected at middleware and API route levels.
2. **PostgreSQL Row Level Security (RLS)** (when Supabase is connected):
   - Every user-data table enforces `auth.uid() = user_id` isolation across both workspaces.
3. **Instant Public Vercel Demo Mode** (zero-config fallback):
   - When deployed to Vercel without Supabase environment variables, anyone who opens the site is routed to `/login`, can sign in with one click using the pre-filled **User 1** or **User 2** credentials, and use every route (`/dashboard`, `/roadmap`, `/dsa-quest`, `/pattern-clues`, `/resources`, etc.) immediately.

---

## 3. Database Schema & Migrations (Optional Supabase Setup)

All SQL migrations and seed helpers reside in `/supabase`:
- `supabase/migrations/20261128000001_initial_schema.sql`: Core PostgreSQL schema with tables, indexes, RLS policies, and authorization trigger.
- `supabase/migrations/20261201000001_dsa_quest.sql`: Gamified DSA Quest progression tables (`dsa_quest_item_completions`, `dsa_quest_station_completions`, `dsa_quest_meta`) with RLS policies.
- `supabase/seed.sql`: Seed helper for initializing user curriculum data.

### Applying Migrations to Supabase
1. Create a free project at [supabase.com](https://supabase.com).
2. In the Supabase Dashboard, open **SQL Editor**.
3. Run `supabase/migrations/20261128000001_initial_schema.sql`.
4. Run `supabase/migrations/20261201000001_dsa_quest.sql`.
5. Run `supabase/seed.sql` and provision users with `npm run provision`.

---

## 4. Deploy Publicly to Vercel

1. Push this repository to GitHub (public repository).
2. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repository.
3. Keep the default Next.js build settings (`npm run build`).
4. *(Optional)* Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `AUTHORIZED_USER_1_EMAIL`, and `AUTHORIZED_USER_2_EMAIL` in Vercel Project Environment Variables if connecting Supabase. Without them, the app works out-of-the-box in local-session mode.
5. Click **Deploy** — anyone can open the live URL, log in on `/login`, and explore all features.

---

## 5. Local Quick Start

### Prerequisites
- Node.js 20+
- npm 9+

### Setup
```bash
npm install
npm run lint
npm test
npm run build
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### Authorized Credentials
| Account | Email | Password |
|---|---|---|
| **User 1** | `user1@careertrackers.local` | `TrackerPass2026!One` |
| **User 2** | `user2@careertrackers.local` | `TrackerPass2026!Two` |
