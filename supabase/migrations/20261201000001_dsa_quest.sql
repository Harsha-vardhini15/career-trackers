-- ============================================================================
-- DSA QUEST – 7 WEEKS, 7 STATIONS + FINAL DESTINATION (DP)
-- Strict per-user persistence, duplicate prevention, and PostgreSQL RLS
-- ============================================================================

-- 1. Individual mandatory concept & practice problem completions
CREATE TABLE IF NOT EXISTS public.dsa_quest_item_completions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  station_id TEXT NOT NULL CHECK (
    station_id IN (
      'week-1',
      'week-2',
      'week-3',
      'week-4',
      'week-5',
      'week-6',
      'week-7',
      'final-dp'
    )
  ),
  item_id TEXT NOT NULL,
  item_type TEXT NOT NULL CHECK (item_type IN ('concept', 'problem')),
  completed_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT uq_dsa_quest_user_item UNIQUE (user_id, station_id, item_id)
);

-- 2. Verified station completions (only inserted once prerequisites & 100% tasks pass)
CREATE TABLE IF NOT EXISTS public.dsa_quest_station_completions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  station_id TEXT NOT NULL CHECK (
    station_id IN (
      'week-1',
      'week-2',
      'week-3',
      'week-4',
      'week-5',
      'week-6',
      'week-7',
      'final-dp'
    )
  ),
  completed_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT uq_dsa_quest_user_station UNIQUE (user_id, station_id)
);

-- 3. Per-user DSA Quest streak & activity metadata
CREATE TABLE IF NOT EXISTS public.dsa_quest_meta (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  streak_count INTEGER NOT NULL DEFAULT 0,
  last_activity_date DATE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Indexes for fast per-user lookups
CREATE INDEX IF NOT EXISTS idx_dsa_items_user_station
  ON public.dsa_quest_item_completions(user_id, station_id);
CREATE INDEX IF NOT EXISTS idx_dsa_stations_user
  ON public.dsa_quest_station_completions(user_id);

-- Strict Row Level Security (2-user isolation)
ALTER TABLE public.dsa_quest_item_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dsa_quest_station_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dsa_quest_meta ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "dsa_items_isolation" ON public.dsa_quest_item_completions;
CREATE POLICY "dsa_items_isolation"
  ON public.dsa_quest_item_completions
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "dsa_stations_isolation" ON public.dsa_quest_station_completions;
CREATE POLICY "dsa_stations_isolation"
  ON public.dsa_quest_station_completions
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "dsa_meta_isolation" ON public.dsa_quest_meta;
CREATE POLICY "dsa_meta_isolation"
  ON public.dsa_quest_meta
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
