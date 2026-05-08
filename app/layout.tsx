import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MedStreak – Track Medication Adherence with Streak Gamification",
  description: "Never miss a dose again. MedStreak helps individuals with chronic conditions track medications, build streaks, and visualize adherence progress."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7e956d31-772a-489a-885c-22a56b483fca"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
