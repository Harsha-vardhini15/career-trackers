import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { completeUserDsaStation, resolveAuthenticatedUser } from "@/lib/dsa-quest-server";
import { DsaStationId } from "@/types/dsa-quest";

const CompleteStationSchema = z.object({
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
    const parsed = CompleteStationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid request payload.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const result = await completeUserDsaStation(
      user,
      parsed.data.stationId as DsaStationId
    );

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json(result.data, { status: 200 });
  } catch (err) {
    console.error("POST /api/dsa-quest/complete error:", err);
    return NextResponse.json(
      { error: "Failed to complete DSA station." },
      { status: 500 }
    );
  }
}
