// ============================================================
// SAJID.DEV - PORTFOLIO HOMEPAGE
// Next.js App Router
// ============================================================

import Hero from "@/components/layout/Hero";

// ============================================================
// HOME PAGE
// Full-page Liquid Glass Background
// ============================================================

export default function Home() {
  return (
    <div className="relative isolate min-h-screen">

      {/* ==================================================
          FULL-PAGE LIQUID GLASS BACKGROUND
          Covers the entire website viewport
      ================================================== */}

      <Hero />

    </div>
  );
}