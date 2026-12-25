
// ============================================================
// SAJID.DEV - PORTFOLIO HOMEPAGE
// Next.js App Router
//
// Features:
// - Continuous Liquid Glass background
// - Shared atmospheric lighting
// - Light and dark theme support
// - Consistent visual identity across sections
// - Hero, About, Expertise and Projects sections
// - Spatial 3D Project Carousel
// - Interactive Project Development Timeline
// - Live Active / Completed Project Indicators
// ============================================================

import Hero from "@/components/layout/Hero";
import About from "@/components/layout/About";
import Expertise from "@/components/layout/Expertise";
import Projects from "@/components/layout/Projects";

// ============================================================
// HOME PAGE
// ============================================================

export default function Home() {
  return (
    <main className="relative isolate min-h-screen overflow-clip bg-[#F5F8FF] transition-colors duration-500 dark:bg-[#060914]">

      {/* ======================================================
          GLOBAL LIQUID GLASS BACKGROUND
          Shared across the entire homepage
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >

        {/* BASE ATMOSPHERIC LIGHTING */}

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(59,130,246,0.13),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_50%_0%,rgba(37,99,235,0.18),transparent_55%)]" />

        {/* BLUE AMBIENT GLOW */}

        <div className="absolute -left-[15%] top-[5%] h-[650px] w-[650px] rounded-full bg-blue-400/15 blur-[150px] dark:bg-blue-500/15" />

        {/* VIOLET AMBIENT GLOW */}

        <div className="absolute -right-[15%] top-[35%] h-[700px] w-[700px] rounded-full bg-violet-400/15 blur-[160px] dark:bg-violet-500/15" />

        {/* CYAN AMBIENT GLOW */}

        <div className="absolute bottom-[-10%] left-[25%] h-[600px] w-[600px] rounded-full bg-cyan-400/10 blur-[150px] dark:bg-cyan-500/10" />

        {/* GRID TEXTURE */}

        <div
          className="absolute inset-0 opacity-[0.15] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(100,116,139,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,0.14) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        {/* SUBTLE VIGNETTE */}

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#F5F8FF]/60 dark:to-[#060914]/60" />

      </div>

      {/* ======================================================
          PAGE CONTENT
      ====================================================== */}

      {/* HERO SECTION */}

      <Hero />

      {/* ABOUT SECTION */}

      <About />

      {/* EXPERTISE & EXPERIENCE SECTION */}

      <Expertise />

      {/* PROJECTS SECTION */}

      <Projects />

    </main>
  );
}
