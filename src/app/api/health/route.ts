import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    app: "Career Trackers",
    version: "1.0.0",
    auth_policy: "Strict 2-User Row Level Security (RLS)",
    timestamp: new Date().toISOString(),
  });
}
