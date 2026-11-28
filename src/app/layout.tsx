import type { Metadata } from "next";
import { Roboto, Roboto_Condensed, Roboto_Slab } from "next/font/google";
import "./globals.css";
import { StoreProviderWrapper } from "@/components/providers/store-provider-wrapper";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-roboto-condensed",
  display: "swap",
});

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-roboto-slab",
  display: "swap",
});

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
    <html
      lang="en"
      className={`dark ${roboto.variable} ${robotoCondensed.variable} ${robotoSlab.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased min-h-screen selection:bg-blue-600 selection:text-white font-sans">
        <StoreProviderWrapper>
          {children}
        </StoreProviderWrapper>
      </body>
    </html>
  );
}
