"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    // If session cookie exists, go to /dashboard, otherwise /login
    const hasSession = document.cookie.includes("ct_session=");
    if (hasSession) {
      router.replace("/dashboard");
    } else {
      router.replace("/login");
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-[#070b12] flex items-center justify-center text-slate-400 text-xs">
      <div className="flex items-center gap-2">
        <div className="h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        <span>Loading Career Trackers...</span>
      </div>
    </div>
  );
}
