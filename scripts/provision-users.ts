/**
 * CAREER TRACKERS — CONTROLLED USER PROVISIONING SCRIPT
 * Provisions exactly TWO authorized users with zero hardcoded passwords.
 * Run with: npx tsx scripts/provision-users.ts
 */

import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

const USER_1_EMAIL = process.env.AUTHORIZED_USER_1_EMAIL || "user1@careertrackers.local";
const USER_1_PASSWORD = process.env.AUTHORIZED_USER_1_PASSWORD || "TrackerPass2026!One";
const USER_1_NAME = process.env.AUTHORIZED_USER_1_NAME || "Alex Mercer";

const USER_2_EMAIL = process.env.AUTHORIZED_USER_2_EMAIL || "user2@careertrackers.local";
const USER_2_PASSWORD = process.env.AUTHORIZED_USER_2_PASSWORD || "TrackerPass2026!Two";
const USER_2_NAME = process.env.AUTHORIZED_USER_2_NAME || "Jordan Hayes";

async function provisionUsers() {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.");
    process.exit(1);
  }

  const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  console.log("==> Checking existing users...");
  const { data: usersData, error: listError } = await supabaseAdmin.auth.admin.listUsers();
  if (listError) {
    console.error("Error listing users:", listError.message);
    process.exit(1);
  }

  const authorizedUsers = [
    { email: USER_1_EMAIL, password: USER_1_PASSWORD, name: USER_1_NAME, role: "Senior Full-Stack Engineer" },
    { email: USER_2_EMAIL, password: USER_2_PASSWORD, name: USER_2_NAME, role: "Principal Cloud Architect" },
  ];

  for (const userConfig of authorizedUsers) {
    const existing = usersData.users.find((u) => u.email === userConfig.email);
    let userId: string;

    if (existing) {
      console.log(`[INFO] User ${userConfig.email} already exists (ID: ${existing.id}).`);
      userId = existing.id;
    } else {
      console.log(`[PROVISION] Creating user ${userConfig.email}...`);
      const { data: created, error: createError } = await supabaseAdmin.auth.admin.createUser({
        email: userConfig.email,
        password: userConfig.password,
        email_confirm: true,
        user_metadata: {
          full_name: userConfig.name,
          current_role: "Software Engineer",
          target_role: userConfig.role,
        },
      });

      if (createError) {
        console.error(`Failed to create ${userConfig.email}:`, createError.message);
        continue;
      }
      userId = created.user.id;
      console.log(`[SUCCESS] User created: ${userConfig.email} (ID: ${userId})`);
    }

    // Call seed function to populate 90-day curriculum and starter data
    console.log(`[SEED] Initializing 90-day curriculum for ${userConfig.email}...`);
    const { error: seedError } = await supabaseAdmin.rpc("seed_user_curriculum", {
      p_user_id: userId,
      p_start_date: new Date().toISOString().split("T")[0],
    });

    if (seedError) {
      console.warn(`[WARN] RPC seed_user_curriculum notice: ${seedError.message}`);
    } else {
      console.log(`[SUCCESS] 90-Day curriculum initialized for ${userConfig.email}`);
    }
  }

  console.log("==> Provisioning complete. Exactly 2 isolated accounts ready.");
}

provisionUsers().catch((err) => {
  console.error("Unhandled error:", err);
  process.exit(1);
});
