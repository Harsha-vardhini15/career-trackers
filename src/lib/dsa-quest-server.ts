import fs from "fs/promises";
import os from "os";
import path from "path";
import { NextRequest } from "next/server";
import { createClient as createSupabaseServerClient } from "@/lib/supabase/server";
import { getStationById } from "@/lib/dsa-quest-curriculum";
import {
  UserDsaQuestRecord,
  applyItemToggleToRecord,
  computeDsaQuestState,
  createEmptyUserDsaRecord,
  detectTransitionDiff,
  makeItemKey,
  validateCompleteStationMutation,
  validateToggleMutation,
} from "@/lib/dsa-quest-engine";
import { DsaMutationResponse, DsaQuestStateResponse, DsaStationId } from "@/types/dsa-quest";

export interface AuthenticatedAppUser {
  userId: string;
  email: string;
  useSupabase: boolean;
}

const IS_SERVERLESS = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
const DATA_DIR = IS_SERVERLESS
  ? path.join(os.tmpdir(), "career-trackers-data")
  : path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "dsa-quest-db.json");

type LocalDatabaseFile = Record<string, UserDsaQuestRecord>;
let memoryFallbackDb: LocalDatabaseFile = {};

function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your-supabase-project")
  );
}

function getAuthorizedEmails(): [string, string] {
  const auth1 = (process.env.AUTHORIZED_USER_1_EMAIL || "user1@careertrackers.local").toLowerCase();
  const auth2 = (process.env.AUTHORIZED_USER_2_EMAIL || "user2@careertrackers.local").toLowerCase();
  return [auth1, auth2];
}

function mapEmailToLocalUserId(email: string): string {
  const normalized = email.trim().toLowerCase();
  const [, auth2] = getAuthorizedEmails();
  return normalized === auth2 || normalized.includes("user2")
    ? "usr-jordan-hayes-002"
    : "usr-alex-mercer-001";
}

export async function resolveAuthenticatedUser(
  request: NextRequest
): Promise<AuthenticatedAppUser | null> {
  const [auth1, auth2] = getAuthorizedEmails();

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createSupabaseServerClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user && user.email) {
        const normalized = user.email.trim().toLowerCase();
        if (normalized === auth1 || normalized === auth2) {
          return {
            userId: user.id,
            email: normalized,
            useSupabase: true,
          };
        }
      }
      return null;
    } catch {
      return null;
    }
  }

  // Local mode: strictly authenticate via ct_session cookie set at login
  const rawCookie = request.cookies.get("ct_session")?.value;
  if (!rawCookie) return null;

  let email = "";
  try {
    const parsed = JSON.parse(decodeURIComponent(rawCookie));
    if (parsed && typeof parsed.email === "string") {
      email = parsed.email.trim().toLowerCase();
    }
  } catch {
    email = decodeURIComponent(rawCookie).trim().toLowerCase();
  }

  if (email !== auth1 && email !== auth2) {
    return null;
  }

  return {
    userId: mapEmailToLocalUserId(email),
    email,
    useSupabase: false,
  };
}

async function readLocalDatabase(): Promise<LocalDatabaseFile> {
  try {
    const content = await fs.readFile(DB_FILE, "utf-8");
    const parsed = JSON.parse(content);
    if (parsed && typeof parsed === "object") {
      memoryFallbackDb = parsed;
      return parsed;
    }
    return memoryFallbackDb;
  } catch {
    return memoryFallbackDb;
  }
}

async function writeLocalDatabase(db: LocalDatabaseFile): Promise<void> {
  memoryFallbackDb = db;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tempFile = `${DB_FILE}.${Date.now()}.tmp`;
    await fs.writeFile(tempFile, JSON.stringify(db, null, 2), "utf-8");
    await fs.rename(tempFile, DB_FILE);
  } catch {
    // Keep memoryFallbackDb updated if the runtime filesystem is read-only
  }
}

async function loadUserRecord(user: AuthenticatedAppUser): Promise<UserDsaQuestRecord> {
  if (user.useSupabase) {
    const supabase = await createSupabaseServerClient();
    const [itemsRes, stationsRes, metaRes] = await Promise.all([
      supabase
        .from("dsa_quest_item_completions")
        .select("station_id, item_id")
        .eq("user_id", user.userId),
      supabase
        .from("dsa_quest_station_completions")
        .select("station_id, completed_at")
        .eq("user_id", user.userId),
      supabase
        .from("dsa_quest_meta")
        .select("streak_count, last_activity_date")
        .eq("user_id", user.userId)
        .maybeSingle(),
    ]);

    const itemKeys = (itemsRes.data || []).map((row) =>
      makeItemKey(row.station_id as DsaStationId, row.item_id as string)
    );
    const stationCompletedAt: Partial<Record<DsaStationId, string>> = {};
    for (const row of stationsRes.data || []) {
      stationCompletedAt[row.station_id as DsaStationId] = row.completed_at as string;
    }

    return {
      completedItemKeys: Array.from(new Set(itemKeys)),
      stationCompletedAt,
      streakCount: metaRes.data?.streak_count ?? 0,
      lastActivityDate: metaRes.data?.last_activity_date ?? null,
    };
  }

  const db = await readLocalDatabase();
  return db[user.userId] ?? createEmptyUserDsaRecord();
}

async function persistItemToggle(
  user: AuthenticatedAppUser,
  nextRecord: UserDsaQuestRecord,
  stationId: DsaStationId,
  itemId: string,
  itemType: "concept" | "problem",
  completed: boolean,
  stationNowCompleted: boolean
): Promise<void> {
  if (user.useSupabase) {
    const supabase = await createSupabaseServerClient();

    if (completed) {
      await supabase.from("dsa_quest_item_completions").upsert(
        {
          user_id: user.userId,
          station_id: stationId,
          item_id: itemId,
          item_type: itemType,
        },
        { onConflict: "user_id,station_id,item_id", ignoreDuplicates: true }
      );
    } else {
      await supabase
        .from("dsa_quest_item_completions")
        .delete()
        .eq("user_id", user.userId)
        .eq("station_id", stationId)
        .eq("item_id", itemId);
    }

    if (stationNowCompleted) {
      await supabase.from("dsa_quest_station_completions").upsert(
        {
          user_id: user.userId,
          station_id: stationId,
        },
        { onConflict: "user_id,station_id", ignoreDuplicates: true }
      );
    } else {
      await supabase
        .from("dsa_quest_station_completions")
        .delete()
        .eq("user_id", user.userId)
        .eq("station_id", stationId);
    }

    await supabase.from("dsa_quest_meta").upsert(
      {
        user_id: user.userId,
        streak_count: nextRecord.streakCount,
        last_activity_date: nextRecord.lastActivityDate,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" }
    );
    return;
  }

  const db = await readLocalDatabase();
  db[user.userId] = nextRecord;
  await writeLocalDatabase(db);
}

export async function getUserDsaQuestState(
  user: AuthenticatedAppUser
): Promise<DsaQuestStateResponse> {
  const record = await loadUserRecord(user);
  return computeDsaQuestState(user.userId, user.email, record);
}

export async function toggleUserDsaItem(
  user: AuthenticatedAppUser,
  stationId: DsaStationId,
  itemId: string,
  itemType: "concept" | "problem",
  completed: boolean
): Promise<{ status: number; error?: string; data?: DsaMutationResponse }> {
  const currentRecord = await loadUserRecord(user);
  const beforeState = computeDsaQuestState(user.userId, user.email, currentRecord);

  const validation = validateToggleMutation(beforeState, stationId, itemId, itemType);
  if (!validation.ok) {
    return { status: validation.status, error: validation.error };
  }

  const nextRecord = applyItemToggleToRecord(currentRecord, stationId, itemId, completed);
  const afterState = computeDsaQuestState(user.userId, user.email, nextRecord);
  const afterStation = afterState.stations.find((s) => s.station.id === stationId);

  await persistItemToggle(
    user,
    nextRecord,
    stationId,
    itemId,
    itemType,
    completed,
    Boolean(afterStation?.isCompleted)
  );

  const diff = detectTransitionDiff(beforeState, afterState, stationId);

  return {
    status: 200,
    data: {
      state: afterState,
      ...diff,
    },
  };
}

export async function completeUserDsaStation(
  user: AuthenticatedAppUser,
  stationId: DsaStationId
): Promise<{ status: number; error?: string; data?: DsaMutationResponse }> {
  const currentRecord = await loadUserRecord(user);
  const beforeState = computeDsaQuestState(user.userId, user.email, currentRecord);

  const validation = validateCompleteStationMutation(beforeState, stationId);
  if (!validation.ok) {
    return { status: validation.status, error: validation.error };
  }

  const stationDef = getStationById(stationId);
  if (!stationDef) {
    return { status: 400, error: "Invalid DSA station identifier." };
  }

  // Idempotent: keep existing completion timestamp if already completed (prevents duplicates)
  const alreadyRecorded = Boolean(currentRecord.stationCompletedAt[stationId]);
  const nowIso = new Date().toISOString();
  const nextRecord: UserDsaQuestRecord = {
    ...currentRecord,
    stationCompletedAt: {
      ...currentRecord.stationCompletedAt,
      [stationId]: currentRecord.stationCompletedAt[stationId] || nowIso,
    },
  };

  if (!alreadyRecorded) {
    if (user.useSupabase) {
      const supabase = await createSupabaseServerClient();
      await supabase.from("dsa_quest_station_completions").upsert(
        {
          user_id: user.userId,
          station_id: stationId,
        },
        { onConflict: "user_id,station_id", ignoreDuplicates: true }
      );
    } else {
      const db = await readLocalDatabase();
      db[user.userId] = nextRecord;
      await writeLocalDatabase(db);
    }
  }

  const afterState = computeDsaQuestState(user.userId, user.email, nextRecord);
  const diff = detectTransitionDiff(beforeState, afterState, stationId);

  return {
    status: 200,
    data: {
      state: afterState,
      ...diff,
    },
  };
}
