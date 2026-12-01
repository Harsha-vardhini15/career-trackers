import { NextRequest, NextResponse } from "next/server";
import { getUserDsaQuestState, resolveAuthenticatedUser } from "@/lib/dsa-quest-server";

export async function GET(request: NextRequest) {
  try {
    const user = await resolveAuthenticatedUser(request);
    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in with an authorized account." },
        { status: 401 }
      );
    }

    const state = await getUserDsaQuestState(user);
    return NextResponse.json(state);
  } catch (err) {
    if (err && typeof err === "object" && "digest" in err) {
      throw err;
    }
    console.error("GET /api/dsa-quest error:", err);
    return NextResponse.json(
      { error: "Failed to load DSA Quest progression state." },
      { status: 500 }
    );
  }
}
