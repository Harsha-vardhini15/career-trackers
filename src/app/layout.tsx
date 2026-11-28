import type { Metadata } from "next";
import "./globals.css";
import { StoreProviderWrapper } from "@/components/providers/store-provider-wrapper";

export const metadata: Metadata = {
  title: "Career Trackers — 90-Day Learning & Career Development",
  description: "Private personal productivity, 90-day learning roadmap, timetable, and career development platform for engineers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="antialiased min-h-screen selection:bg-blue-600 selection:text-white">
        <StoreProviderWrapper>
          {children}
        </StoreProviderWrapper>
      </body>
    </html>
  );
}
