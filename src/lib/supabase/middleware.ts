import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // If Supabase env is not configured, check for local demo/development session
  if (!supabaseUrl || !supabaseAnonKey) {
    const localSession = request.cookies.get("ct_session")?.value;
    const isAuthRoute = request.nextUrl.pathname.startsWith("/login");
    const isPublic = request.nextUrl.pathname === "/" || isAuthRoute || request.nextUrl.pathname.startsWith("/api");

    if (!localSession && !isPublic) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }
    if (localSession && isAuthRoute) {
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard";
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAuthRoute = request.nextUrl.pathname.startsWith("/login");
  const isPublic = request.nextUrl.pathname === "/" || isAuthRoute;

  if (!user && !isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // Strict 2-user email authorization check
  const authorized1 = process.env.AUTHORIZED_USER_1_EMAIL || "user1@careertrackers.local";
  const authorized2 = process.env.AUTHORIZED_USER_2_EMAIL || "user2@careertrackers.local";

  if (user && user.email) {
    const isAuthorized = user.email.toLowerCase() === authorized1.toLowerCase() ||
                         user.email.toLowerCase() === authorized2.toLowerCase();
    if (!isAuthorized) {
      await supabase.auth.signOut();
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("error", "unauthorized_user");
      return NextResponse.redirect(url);
    }

    if (isAuthRoute) {
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard";
      return NextResponse.redirect(url);
    }
  }

  return supabaseResponse;
}
