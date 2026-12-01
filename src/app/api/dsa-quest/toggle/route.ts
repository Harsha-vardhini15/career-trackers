import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { resolveAuthenticatedUser, toggleUserDsaItem } from "@/lib/dsa-quest-server";
import { DsaStationId } from "@/types/dsa-quest";

const ToggleItemSchema = z.object({
  stationId: z.enum([
    "week-1",
    "week-2",
    "week-3",
    "week-4",
    "week-5",
    "week-6",
    "week-7",
    "final-dp",
  ]),
  itemId: z.string().min(1).max(64),
  itemType: z.enum(["concept", "problem"]),
  completed: z.boolean(),
});

export async function POST(request: NextRequest) {
  try {
    const user = await resolveAuthenticatedUser(request);
    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in with an authorized account." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsed = ToggleItemSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid request payload.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const result = await toggleUserDsaItem(
      user,
      parsed.data.stationId as DsaStationId,
      parsed.data.itemId,
      parsed.data.itemType,
      parsed.data.completed
    );

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json(result.data, { status: 200 });
  } catch (err) {
    console.error("POST /api/dsa-quest/toggle error:", err);
    return NextResponse.json(
      { error: "Failed to update DSA item completion." },
      { status: 500 }
    );
  }
}
