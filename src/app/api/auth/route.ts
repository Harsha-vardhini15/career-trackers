import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    const authorizedUser1 = process.env.AUTHORIZED_USER_1_EMAIL || "user1@careertrackers.local";
    const authorizedUser2 = process.env.AUTHORIZED_USER_2_EMAIL || "user2@careertrackers.local";

    if (!email) {
      return NextResponse.json({ error: "Email is required." }, { status: 400 });
    }

    const normalized = email.trim().toLowerCase();
    const isAuthorized =
      normalized === authorizedUser1.toLowerCase() ||
      normalized === authorizedUser2.toLowerCase();

    if (!isAuthorized) {
      return NextResponse.json(
        {
          error: "Unauthorized user. Public registration is permanently disabled. Only the two provisioned users are permitted.",
        },
        { status: 403 }
      );
    }

    return NextResponse.json({
      status: "authorized",
      email: normalized,
      user: normalized === authorizedUser1.toLowerCase() ? "User 1 (Alex Mercer)" : "User 2 (Jordan Hayes)",
    });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
