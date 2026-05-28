import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Polyrhythm Machine — Interactive Rhythm Visualizer",
  description:
    "Watch circular orbits with different beat counts create mesmerizing polyrhythmic patterns and music in real-time. An interactive music and math experience.",
  keywords: ["polyrhythm", "music", "visualization", "rhythm", "math", "interactive"],
  openGraph: {
    title: "Polyrhythm Machine",
    description: "Interactive polyrhythm visualizer — math and music in motion",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-grid min-h-screen">
        {/* Ambient background gradient */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-900/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-0 w-64 h-64 bg-pink-900/10 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
