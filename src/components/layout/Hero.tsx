"use client";

// ============================================================
// SAJID.DEV - PREMIUM SOFTWARE ENGINEER HERO
// Next.js | Tailwind CSS 4 | Framer Motion | Lucide React
//
// Features:
// - Premium Liquid Glass UI
// - Atmospheric background
// - Light and dark theme support
// - Letter-by-letter name animation
// - 3D profile photo card
// - Neon liquid-glass buttons
// - Environment variable integration
// - Google Drive profile image support
// - GitHub and LinkedIn integration
// - PDF download through Next.js API
// - Responsive design
// - Reduced-motion accessibility
// ============================================================

import Link from "next/link";

import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Code2,
  Sparkles,
} from "lucide-react";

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
// 2. SOCIAL ICONS - INLINE SVG
// ============================================================

function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.52 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.16 1.78 1.16 3 0 4.29-2.61 5.24-5.09 5.51.4.35.75 1.03.75 2.08v3.1c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.4h2.67ZM7 8.23a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1ZM18.34 18h-2.67v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21V18h-2.67V9.4h2.56v1.17h.04a2.8 2.8 0 0 1 2.52-1.39c2.7 0 3.21 1.78 3.21 4.1Z" />
    </svg>
  );
}

// ============================================================
// 3. URL HELPERS
// ============================================================

// Normalize URLs so links work whether or not they include https://.
function normalizeUrl(url?: string): string {
  if (!url) return "";

  const trimmedUrl = url.trim();

  if (!trimmedUrl) return "";

  if (/^https?:\/\//i.test(trimmedUrl)) {
    return trimmedUrl;
  }

  return `https://${trimmedUrl}`;
}

// Convert common Google Drive sharing links into image URLs.
function getProfileImageUrl(url?: string): string {
  if (!url) return "";

  const trimmedUrl = url.trim();

  if (!trimmedUrl) return "";

  // Extract Google Drive file ID.
  const driveMatch = trimmedUrl.match(
    /\/file\/d\/([^/]+)|[?&]id=([^&]+)/
  );

  if (driveMatch) {
    const fileId = driveMatch[1] || driveMatch[2];

    return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1200`;
  }

  // Keep the original URL for other image hosting services.
  return trimmedUrl;
}

// ============================================================
// 4. MAIN HERO COMPONENT
// ============================================================

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  // ----------------------------------------------------------
  // Environment Variables
  // All URLs are configured in .env.local
  // ----------------------------------------------------------

  const profileImage = getProfileImageUrl(
    process.env.NEXT_PUBLIC_PROFILE_PROFILE_URL
  );

  const cvUrl = process.env.NEXT_PUBLIC_PROFILE_CV_URL?.trim();

  const linkedInUrl = normalizeUrl(
    process.env.NEXT_PUBLIC_PROFILE_LINKEDLN_URL
  );

  const githubUrl = normalizeUrl(
    process.env.NEXT_PUBLIC_PROFILE_GITHUB_URL
  );

  // ----------------------------------------------------------
  // Animation Settings
  // ----------------------------------------------------------

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 35,
    },

    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  // ----------------------------------------------------------
  // Letter-by-Letter Name Animation
  // ----------------------------------------------------------

  const name = "Mohomed Sajid";

  const letterContainer = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.075,
        delayChildren: shouldReduceMotion ? 0 : 0.25,
      },
    },
  };

  const letterAnimation = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 35,
      filter: shouldReduceMotion ? "blur(0px)" : "blur(8px)",
    },

    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: shouldReduceMotion ? 0 : 0.45,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <>
      {/* ======================================================
          LAYER 1 - LIQUID GLASS ATMOSPHERIC BACKGROUND
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        {/* Atmospheric Base */}

        <div className="absolute inset-0 bg-[#F5F8FF] transition-colors duration-700 dark:bg-[#060914]" />

        {/* Ambient Gradients */}

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_10%,rgba(126,176,255,0.22),transparent_38%),radial-gradient(ellipse_at_85%_20%,rgba(184,151,255,0.18),transparent_35%),radial-gradient(ellipse_at_50%_85%,rgba(92,205,255,0.15),transparent_42%)] dark:bg-[radial-gradient(ellipse_at_15%_10%,rgba(36,100,210,0.24),transparent_40%),radial-gradient(ellipse_at_85%_20%,rgba(112,66,190,0.20),transparent_38%),radial-gradient(ellipse_at_50%_85%,rgba(0,170,220,0.13),transparent_45%)]" />

        {/* Ambient Light Sources */}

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

        {/* Translucent Glass Forms */}

        <div className="absolute left-[8%] top-[18%] h-[280px] w-[280px] rounded-full border border-white/60 bg-white/10 shadow-[inset_0_2px_12px_rgba(255,255,255,0.55),0_15px_70px_rgba(90,140,255,0.08)] backdrop-blur-[2px] dark:border-white/[0.08] dark:bg-white/[0.015] sm:h-[380px] sm:w-[380px]" />

        <div className="absolute right-[10%] top-[42%] h-[200px] w-[200px] rounded-full border border-white/60 bg-white/10 shadow-[inset_0_2px_15px_rgba(255,255,255,0.5),0_15px_60px_rgba(130,100,255,0.08)] backdrop-blur-[2px] dark:border-white/[0.08] dark:bg-white/[0.015] sm:h-[290px] sm:w-[290px]" />

        {/* Glass Highlights */}

        <div className="absolute inset-0 bg-gradient-to-br from-white/35 via-transparent to-blue-200/10 dark:from-white/[0.035] dark:via-transparent dark:to-blue-950/20" />

        <div className="absolute left-0 right-0 top-0 h-[35vh] bg-gradient-to-b from-white/35 to-transparent dark:from-white/[0.025]" />

        {/* Grid Texture */}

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

        {/* Noise Texture */}

        <div className="absolute inset-0 bg-[radial-gradient(rgba(100,130,180,0.16)_0.6px,transparent_0.6px)] bg-[size:5px_5px] opacity-[0.12] dark:bg-[radial-gradient(rgba(255,255,255,0.25)_0.5px,transparent_0.5px)] dark:opacity-[0.08]" />

        {/* Edge Vignette */}

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(220,230,250,0.25)_100%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.42)_100%)]" />
      </div>

      {/* ======================================================
          LAYER 2 - PROFESSIONAL HERO SECTION
      ====================================================== */}

      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:px-16"
      >
        <div className="mx-auto grid w-full max-w-[1450px] items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">

          {/* ==================================================
              LEFT SIDE - INTRODUCTION
          ================================================== */}

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},

              visible: {
                transition: {
                  staggerChildren: shouldReduceMotion ? 0 : 0.15,
                },
              },
            }}
            className="relative z-10 min-w-0"
          >
            {/* Availability Badge */}

            <motion.div variants={fadeUp}>
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-400/25 bg-white/50 px-4 py-2 shadow-[0_4px_25px_rgba(59,130,246,0.08)] backdrop-blur-2xl dark:border-blue-400/20 dark:bg-white/[0.045]">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />

                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>

                <span className="text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-300 sm:text-sm">
                  Open to Opportunities
                </span>

                <Sparkles
                  size={14}
                  className="text-blue-500 dark:text-blue-400"
                />
              </div>
            </motion.div>

            {/* Greeting */}

            <motion.p
              variants={fadeUp}
              className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400"
            >
              Hello, I&apos;m
            </motion.p>

            {/* Animated Name */}

            <motion.h1
              variants={fadeUp}
              aria-label={name}
              className="whitespace-nowrap text-[clamp(1.8rem,5.2vw,5.2rem)] font-extrabold leading-tight tracking-[-0.065em] text-slate-900 dark:text-white"
            >
              <motion.span
                variants={letterContainer}
                initial="hidden"
                animate="visible"
                className="inline-flex"
              >
                {name.split("").map((letter, index) => {
                  const isLastName = index >= 8;

                  return (
                    <motion.span
                      key={`${letter}-${index}`}
                      variants={letterAnimation}
                      className={`inline-block ${
                        isLastName
                          ? "bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500 bg-clip-text text-transparent dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400"
                          : ""
                      }`}
                    >
                      {letter === " " ? "\u00A0" : letter}
                    </motion.span>
                  );
                })}
              </motion.span>

              <span className="text-blue-600 dark:text-blue-400"></span>
            </motion.h1>

            {/* Professional Title */}

            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <div className="flex items-center gap-2">
                <Code2
                  size={18}
                  className="text-blue-500 dark:text-blue-400"
                />

                <span className="text-sm font text-slate-800 dark:text-slate-200 sm:text-base">
                  Software Engineer
                </span>
              </div>

              <span className="text-slate-400 dark:text-slate-600">
                |
              </span>

              <span className="text-sm font-medium text-slate-600 dark:text-slate-400 sm:text-base">
                Full-Stack & Mobile Developer
              </span>
            </motion.div>

            {/* Description */}

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg"
            >
              I build modern digital experiences through clean code,
              creative problem-solving, and innovative technologies.

              <span className="text-slate-800 dark:text-slate-200">
                {" "}Passionate about transforming ideas into meaningful
                software solutions.
              </span>
            </motion.p>

            {/* ==================================================
                ACTION BUTTONS
            ================================================== */}

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center gap-5"
            >
              {/* Explore Projects */}

              <Link
                href="#projects"
                className="group relative inline-flex min-h-[56px] items-center justify-center gap-3 overflow-hidden rounded-2xl border border-blue-400/40 bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-[0_0_20px_rgba(59,130,246,0.25),0_8px_30px_rgba(59,130,246,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.55),0_12px_40px_rgba(59,130,246,0.35)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <span className="relative z-10">
                  Explore My Work
                </span>

                <ArrowUpRight
                  size={19}
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              {/* Download CV - Uses Next.js API */}

              <a
                href="/api/cv"
                className="group relative inline-flex min-h-[56px] items-center justify-center gap-3 overflow-hidden rounded-2xl border border-slate-300/70 bg-white/50 px-7 py-4 text-sm font-bold text-slate-800 shadow-[0_0_15px_rgba(59,130,246,0.05)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/70 hover:bg-blue-500/[0.07] hover:shadow-[0_0_25px_rgba(59,130,246,0.18)] dark:border-white/10 dark:bg-white/[0.045] dark:text-white dark:hover:border-blue-400/50 dark:hover:bg-blue-500/[0.08] dark:hover:shadow-[0_0_25px_rgba(59,130,246,0.2)]"
              >
                <Download
                  size={18}
                  className="text-blue-600 transition-transform duration-300 group-hover:translate-y-1 dark:text-blue-400"
                />

                Download CV
              </a>
            </motion.div>

            {/* ==================================================
                SOCIAL LINKS
            ================================================== */}

            <motion.div
              variants={fadeUp}
              className="mt-12 flex w-full max-w-xl items-center justify-start gap-5 -translate-x-45"
            >
              <span className="ml-auto -translate-x-43 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-500">
                Connect
              </span>

              {/* GitHub */}

              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="group flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300/70 bg-white/50 text-slate-700 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:text-blue-600 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-blue-400"
                >
                  <GithubIcon size={21} />
                </a>
              )}

              {/* LinkedIn */}

              {linkedInUrl && (
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="group flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300/70 bg-white/50 text-slate-700 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:text-blue-600 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-blue-400"
                >
                  <LinkedinIcon size={21} />
                </a>
              )}
            </motion.div>
          </motion.div>

          {/* ==================================================
              RIGHT SIDE - 3D PROFILE PHOTO
          ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: shouldReduceMotion ? 0 : 50,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1,
              delay: shouldReduceMotion ? 0 : 0.3,
              ease: "easeOut",
            }}
            className="relative mx-auto w-full max-w-[460px]"
          >
            {/* Ambient Glow */}

            <div className="absolute -inset-12 rounded-full bg-gradient-to-br from-blue-500/25 via-purple-500/20 to-cyan-400/25 opacity-80 blur-[90px]" />

            {/* 3D Perspective Container */}

            <div
              className="relative mx-auto w-full"
              style={{
                perspective: "1400px",
              }}
            >
              {/* 3D Photo Card */}

              <motion.div
                initial={false}
                animate={{
                  rotateY: shouldReduceMotion ? 0 : -7,
                  rotateX: shouldReduceMotion ? 0 : 3,
                }}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        rotateY: 0,
                        rotateX: 0,
                        y: -8,
                        scale: 1.015,
                      }
                }
                transition={{
                  duration: 0.6,
                  ease: "easeOut",
                }}
                style={{
                  transformStyle: "preserve-3d",
                }}
                className="group relative overflow-hidden rounded-[35px] border border-white/70 bg-white/35 p-3 shadow-[0_35px_100px_rgba(50,80,150,0.22)] backdrop-blur-3xl transition-shadow duration-500 hover:shadow-[0_40px_110px_rgba(59,130,246,0.3)] dark:border-white/[0.14] dark:bg-[#10182b]/45 dark:shadow-[0_35px_100px_rgba(0,0,0,0.5)]"
              >
                {/* Glass Border Highlight */}

                <div className="pointer-events-none absolute inset-0 z-20 rounded-[35px] border border-white/50 dark:border-white/[0.08]" />

                {/* Profile Photo */}

                <div
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-[27px] bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 dark:from-blue-950 dark:via-indigo-950 dark:to-purple-950"
                  style={{
                    transform: "translateZ(25px)",
                  }}
                >
                  {profileImage && (
                    <img
                      src={profileImage}
                      alt="Mohomed Sajid"
                      className="absolute inset-0 h-full w-full object-cover object-center"
                      loading="eager"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = "/profile.jpg";
                      }}
                    />
                  )}

                  {/* Subtle Glass Reflection */}

                  <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-br from-white/10 via-transparent to-blue-950/15" />

                  {/* Top Glass Highlight */}

                  <div className="pointer-events-none absolute left-[-30%] top-[-20%] z-20 h-[45%] w-[160%] rotate-[-25deg] bg-gradient-to-b from-white/20 via-white/[0.04] to-transparent blur-xl" />
                </div>

                {/* Outer Glass Reflection */}

                <div
                  className="pointer-events-none absolute inset-x-8 top-3 h-20 rounded-full bg-white/20 blur-2xl"
                  style={{
                    transform: "translateZ(40px)",
                  }}
                />

                {/* Bottom Neon Highlight */}

                <div
                  className="pointer-events-none absolute bottom-0 left-[15%] right-[15%] h-[2px] rounded-full bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-70 blur-[1px]"
                  style={{
                    transform: "translateZ(45px)",
                  }}
                />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ====================================================
            SCROLL INDICATOR
            Click to navigate to About section
        ==================================================== */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: shouldReduceMotion ? 0 : 1.2,
          }}
          className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        >
          <Link
            href="#about"
            aria-label="Scroll to About section"
            className="group flex cursor-pointer flex-col items-center gap-2 rounded-xl p-3 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500 transition-colors group-hover:text-blue-500 dark:text-slate-500 dark:group-hover:text-blue-400">
              Scroll to explore
            </span>

            <ArrowDown
              size={17}
              className={`text-blue-500 transition-colors group-hover:text-indigo-500 dark:text-blue-400 ${
                shouldReduceMotion ? "" : "animate-bounce"
              }`}
            />
          </Link>
        </motion.div>
      </section>
    </>
  );
}