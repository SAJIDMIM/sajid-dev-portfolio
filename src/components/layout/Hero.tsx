"use client";

// ============================================================
// SAJID.DEV - PREMIUM 2026 LIQUID GLASS BACKGROUND
// Inspired by macOS / visionOS visual language
//
// Technologies:
// Next.js | Tailwind CSS 4 | Framer Motion
//
// Features:
// - Full-screen atmospheric background
// - Premium glass orbs
// - Multi-layer ambient lighting
// - Light and dark theme support
// - Subtle floating animations
// - No rotating elements
// ============================================================

import { motion } from "framer-motion";

// ============================================================
// 1. REUSABLE GLASS ORB
// ============================================================

function GlassOrb({
  className,
  duration,
  delay = 0,
}: {
  className: string;
  duration: number;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        y: [0, -18, 0],
        x: [0, 12, 0],
      }}
      transition={{
        opacity: { duration: 1.5 },
        y: {
          duration,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        },
        x: {
          duration: duration + 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        },
      }}
      className={`pointer-events-none absolute ${className}`}
    />
  );
}

// ============================================================
// 2. MAIN BACKGROUND COMPONENT
// ============================================================

export default function Hero() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* ====================================================
          LAYER 1 - ATMOSPHERIC BASE
      ==================================================== */}

      <div className="absolute inset-0 bg-[#F5F8FF] transition-colors duration-700 dark:bg-[#060914]" />

      {/* ====================================================
          LAYER 2 - PREMIUM ATMOSPHERIC GRADIENT
      ==================================================== */}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_10%,rgba(126,176,255,0.22),transparent_38%),radial-gradient(ellipse_at_85%_20%,rgba(184,151,255,0.18),transparent_35%),radial-gradient(ellipse_at_50%_85%,rgba(92,205,255,0.15),transparent_42%)] dark:bg-[radial-gradient(ellipse_at_15%_10%,rgba(36,100,210,0.24),transparent_40%),radial-gradient(ellipse_at_85%_20%,rgba(112,66,190,0.20),transparent_38%),radial-gradient(ellipse_at_50%_85%,rgba(0,170,220,0.13),transparent_45%)]" />

      {/* ====================================================
          LAYER 3 - AMBIENT LIGHT SOURCES
      ==================================================== */}

      <GlassOrb
        duration={18}
        className="left-[-180px] top-[-180px] h-[520px] w-[520px] rounded-full bg-blue-400/20 blur-[120px] dark:bg-blue-500/20"
      />

      <GlassOrb
        duration={22}
        delay={2}
        className="right-[-180px] top-[5%] h-[560px] w-[560px] rounded-full bg-violet-400/20 blur-[140px] dark:bg-purple-500/20"
      />

      <GlassOrb
        duration={20}
        delay={1}
        className="bottom-[-220px] left-[20%] h-[600px] w-[600px] rounded-full bg-cyan-300/20 blur-[150px] dark:bg-cyan-500/15"
      />

      {/* ====================================================
          LAYER 4 - LARGE TRANSLUCENT GLASS FORM
      ==================================================== */}

      <div className="absolute left-[8%] top-[18%] h-[280px] w-[280px] rounded-full border border-white/60 bg-white/10 shadow-[inset_0_2px_12px_rgba(255,255,255,0.55),0_15px_70px_rgba(90,140,255,0.08)] backdrop-blur-[2px] dark:border-white/[0.08] dark:bg-white/[0.015] dark:shadow-[inset_0_2px_20px_rgba(255,255,255,0.06),0_15px_70px_rgba(40,100,255,0.08)] sm:h-[380px] sm:w-[380px]" />

      <div className="absolute right-[10%] top-[42%] h-[200px] w-[200px] rounded-full border border-white/60 bg-white/10 shadow-[inset_0_2px_15px_rgba(255,255,255,0.5),0_15px_60px_rgba(130,100,255,0.08)] backdrop-blur-[2px] dark:border-white/[0.08] dark:bg-white/[0.015] dark:shadow-[inset_0_2px_15px_rgba(255,255,255,0.06)] sm:h-[290px] sm:w-[290px]" />

      {/* ====================================================
          LAYER 5 - GLASS HIGHLIGHTS
      ==================================================== */}

      <div className="absolute inset-0 bg-gradient-to-br from-white/35 via-transparent to-blue-200/10 dark:from-white/[0.035] dark:via-transparent dark:to-blue-950/20" />

      <div className="absolute left-0 right-0 top-0 h-[35vh] bg-gradient-to-b from-white/35 to-transparent dark:from-white/[0.025]" />

      {/* ====================================================
          LAYER 6 - SUBTLE GRID TEXTURE
      ==================================================== */}

      <div
        className="absolute inset-0 opacity-[0.12] dark:opacity-[0.055]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(100,140,200,0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(100,140,200,0.12) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
        }}
      />

      {/* ====================================================
          LAYER 7 - FINE ATMOSPHERIC NOISE-LIKE TEXTURE
      ==================================================== */}

      <div className="absolute inset-0 bg-[radial-gradient(rgba(100,130,180,0.16)_0.6px,transparent_0.6px)] bg-[size:5px_5px] opacity-[0.12] dark:bg-[radial-gradient(rgba(255,255,255,0.25)_0.5px,transparent_0.5px)] dark:opacity-[0.08]" />

      {/* ====================================================
          LAYER 8 - EDGE VIGNETTE
      ==================================================== */}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(220,230,250,0.25)_100%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.42)_100%)]" />
    </div>
  );
}