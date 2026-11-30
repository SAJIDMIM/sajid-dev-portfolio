"use client";

// ============================================================
// SAJID.DEV - 3D LIQUID GLASS RESPONSIVE NAVBAR
// Next.js + React + Tailwind CSS 4 + Framer Motion
// Individual Neon Colours | Light/Dark Theme | No Rotation
// ============================================================

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

import Link from "next/link";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
} from "framer-motion";

import {
  Home,
  User,
  Code2,
  Briefcase,
  Layers,
  BookOpen,
  Mail,
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

// ============================================================
// 1. NAVIGATION ITEM TYPE
// ============================================================

type NavigationItem = {
  name: string;
  href: string;
  icon: LucideIcon;
};

// ============================================================
// 2. NAVIGATION ITEMS
// ============================================================

const navigationItems: NavigationItem[] = [
  { name: "Home", href: "#home", icon: Home },
  { name: "About", href: "#about", icon: User },
  { name: "Expertise", href: "#expertise", icon: Code2 },
  { name: "Projects", href: "#projects", icon: Briefcase },
  { name: "Services", href: "#services", icon: Layers },
  { name: "Blog", href: "#blog", icon: BookOpen },
  { name: "Contact", href: "#contact", icon: Mail },
];

// ============================================================
// 3. THEME-DEPENDENT NEON PALETTES
// Each navigation item has its own neon colour.
// ============================================================

const darkNeonColors = [
  "#15F5BA", // Home       - Neon Mint
  "#39FF14", // About      - Neon Green
  "#F72798", // Expertise  - Neon Pink
  "#836FFF", // Projects   - Neon Purple
  "#F57D1F", // Services   - Neon Orange
  "#00D9FF", // Blog       - Neon Cyan
  "#FF4D6D", // Contact    - Neon Red
];

const lightNeonColors = [
  "#008A7E", // Home       - Deep Teal
  "#008F39", // About      - Emerald
  "#D10068", // Expertise  - Deep Pink
  "#5B21B6", // Projects   - Deep Purple
  "#C2410C", // Services   - Burnt Orange
  "#0077B6", // Blog       - Deep Blue
  "#D62828", // Contact    - Deep Red
];

// ============================================================
// 4. NAVBAR COMPONENT
// ============================================================

export default function Navbar() {
  // Navigation states
  const [isOpen, setIsOpen] = useState(false);

  const [activeItem, setActiveItem] = useState("Home");

  const [hoveredItem, setHoveredItem] = useState<string | null>(
    null
  );

  // Theme states
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  const [mounted, setMounted] = useState(false);

  // ==========================================================
  // 5. INITIALIZE THEME
  // ==========================================================

  useEffect(() => {
    const savedTheme = localStorage.getItem("sajid-theme");

    const systemTheme = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches
      ? "dark"
      : "light";

    const initialTheme =
      savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : systemTheme;

    setTheme(initialTheme);

    document.documentElement.classList.toggle(
      "dark",
      initialTheme === "dark"
    );

    setMounted(true);
  }, []);

  // ==========================================================
  // 6. TOGGLE LIGHT / DARK THEME
  // ==========================================================

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";

    setTheme(newTheme);

    localStorage.setItem("sajid-theme", newTheme);

    document.documentElement.classList.toggle(
      "dark",
      newTheme === "dark"
    );
  };

  // ==========================================================
  // 7. HANDLE NAVIGATION
  // ==========================================================

  const handleNavigation = (name: string) => {
    setActiveItem(name);
    setIsOpen(false);
    setHoveredItem(null);
  };

  // ==========================================================
  // 8. GET THE CURRENT THEME'S NEON COLOURS
  // ==========================================================

  const neonColors =
    theme === "dark" ? darkNeonColors : lightNeonColors;

  // Individual action button colours
  const actionColors =
    theme === "dark"
      ? {
          theme: "#00D9FF",
          cta: "#836FFF",
          menu: "#15F5BA",
        }
      : {
          theme: "#0077B6",
          cta: "#5B21B6",
          menu: "#008A7E",
        };

  // ==========================================================
  // 9. PREVENT THEME HYDRATION MISMATCH
  // ==========================================================

  if (!mounted) {
    return null;
  }

  // ==========================================================
  // 10. NAVBAR JSX
  // ==========================================================

  return (
    <header className="fixed left-1/2 top-3 z-[1000] w-[calc(100%-20px)] max-w-[1450px] -translate-x-1/2 sm:top-4 sm:w-[calc(100%-28px)] lg:top-5 lg:w-[calc(100%-64px)]">

      {/* ====================================================
          MAIN 3D LIQUID GLASS NAVBAR
      ==================================================== */}

      <div className="relative isolate w-full rounded-[22px] p-[1.5px] sm:rounded-[25px] lg:rounded-[28px]">

        {/* ------------------------------------------------
            STATIC 3D NEON OUTER BORDER
            Layered gradient - NO ROTATION
        ------------------------------------------------ */}

        <div
          className="pointer-events-none absolute inset-0 -z-10 rounded-[22px] bg-gradient-to-br from-cyan-300 via-purple-400 to-blue-500 opacity-90 shadow-[0_8px_25px_rgba(0,130,255,0.20),0_2px_5px_rgba(0,0,0,0.15)] sm:rounded-[25px] lg:rounded-[28px] dark:from-cyan-300 dark:via-purple-500 dark:to-blue-500 dark:shadow-[0_8px_30px_rgba(0,180,255,0.22),0_2px_8px_rgba(0,0,0,0.35)]"
        />

        {/* ------------------------------------------------
            SECOND 3D DEPTH LAYER
        ------------------------------------------------ */}

        <div className="pointer-events-none absolute inset-0 -z-10 rounded-[22px] border border-white/80 shadow-[inset_0_1px_2px_rgba(255,255,255,0.9),0_1px_3px_rgba(0,0,0,0.12)] sm:rounded-[25px] lg:rounded-[28px] dark:border-white/20 dark:shadow-[inset_0_1px_2px_rgba(255,255,255,0.18),0_2px_5px_rgba(0,0,0,0.4)]" />

        {/* ------------------------------------------------
            AMBIENT NEON GLOW
        ------------------------------------------------ */}

        <div className="pointer-events-none absolute -inset-3 -z-20 rounded-[35px] bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 opacity-20 blur-2xl dark:opacity-25" />

        {/* ------------------------------------------------
            GLASS BACKGROUND
        ------------------------------------------------ */}

        <div className="pointer-events-none absolute inset-[1.5px] z-[1] rounded-[20px] border border-white/70 bg-white/85 shadow-[inset_0_1px_3px_rgba(255,255,255,0.9),inset_0_-2px_4px_rgba(0,0,0,0.04),0_8px_25px_rgba(0,0,0,0.08)] backdrop-blur-[30px] backdrop-saturate-[180%] sm:rounded-[23px] lg:rounded-[26px] dark:border-white/10 dark:bg-[#0A0E1C]/92 dark:shadow-[inset_0_1px_3px_rgba(255,255,255,0.12),inset_0_-2px_4px_rgba(0,0,0,0.3),0_8px_30px_rgba(0,0,0,0.35)]" />

        {/* ------------------------------------------------
            TOP GLASS REFLECTION
        ------------------------------------------------ */}

        <div className="pointer-events-none absolute left-8 right-8 top-[2px] z-[2] h-px bg-gradient-to-r from-transparent via-white/90 to-transparent dark:via-white/30" />

        {/* =================================================
            NAVBAR CONTENT
        ================================================= */}

        <div className="relative z-10 flex min-h-[66px] items-center justify-between gap-2 px-3 sm:min-h-[72px] sm:px-[18px] lg:min-h-[76px] lg:gap-4 lg:px-7">

          {/* ==============================================
              LOGO
          ============================================== */}

          <Link
            href="#home"
            onClick={() => handleNavigation("Home")}
            aria-label="Go to homepage"
            className="group flex shrink-0 items-center text-[24px] font-black tracking-[-1.5px] transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_12px_rgba(0,190,255,0.55)] sm:text-[26px] lg:text-[28px]"
          >
            <span className="bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              MS
            </span>

            <span className="text-cyan-400">.</span>
          </Link>

          {/* ==============================================
              DESKTOP NAVIGATION
              Visible at 1536px and above
          ============================================== */}

          <LayoutGroup>
            <nav
              aria-label="Main navigation"
              className="absolute left-1/2 hidden w-[min(850px,58vw)] -translate-x-1/2 grid-cols-7 items-center gap-2 2xl:grid"
            >
              {navigationItems.map((item, index) => {
                const isActive = activeItem === item.name;

                const isHovered = hoveredItem === item.name;

                const neonColor = neonColors[index];

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => handleNavigation(item.name)}
                    onMouseEnter={() => setHoveredItem(item.name)}
                    onMouseLeave={() => setHoveredItem(null)}
                    style={
                      {
                        "--nav-neon-color": neonColor,
                      } as CSSProperties
                    }
                    className={`group relative isolate flex min-w-0 items-center justify-center whitespace-nowrap rounded-2xl px-2 py-[13px] text-[13px] font-semibold transition-all duration-300 hover:-translate-y-[2px] ${
                      isActive
                        ? "text-cyan-800 dark:text-white"
                        : "text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {/* Active navigation background */}

                    {isActive && (
                      <motion.span
                        layoutId="active-navigation-background"
                        className="absolute inset-0 -z-10 rounded-2xl border bg-[var(--nav-neon-color)]/10 shadow-[0_3px_12px_rgba(0,0,0,0.06)]"
                        style={{
                          borderColor: `${neonColor}55`,
                          boxShadow: `0 0 14px ${neonColor}25, inset 0 0 10px ${neonColor}12`,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}

                    {/* Individual animated neon border */}

                    {isHovered && (
                      <motion.span
                        layoutId="neon-navigation-border"
                        className="pointer-events-none absolute inset-0 rounded-2xl border-[1.5px]"
                        style={{
                          borderColor: neonColor,
                          boxShadow: `0 0 7px ${neonColor}, 0 0 16px ${neonColor}90, inset 0 0 10px ${neonColor}25`,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}

                    {/* Hover colour glow */}

                    <motion.span
                      className="pointer-events-none absolute inset-0 -z-10 rounded-2xl opacity-0"
                      animate={{
                        opacity: isHovered ? 1 : 0,
                      }}
                      style={{
                        background: `linear-gradient(135deg, ${neonColor}18, transparent)`,
                      }}
                      transition={{
                        duration: 0.2,
                      }}
                    />

                    {/* Navigation label */}

                    <span
                      className={`relative z-10 transition-all duration-300 ${
                        isHovered
                          ? "drop-shadow-[0_0_7px_var(--nav-neon-color)]"
                          : ""
                      } ${
                        item.name === "Home"
                          ? "translate-x-[5px]"
                          : ""
                      }`}
                    >
                      {item.name}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </LayoutGroup>

          {/* ==============================================
              RIGHT-SIDE ACTIONS
          ============================================== */}

          <div className="ml-auto flex shrink-0 items-center gap-4 sm:gap-5 lg:gap-6">

            {/* ------------------------------------------
                THEME TOGGLE
            ------------------------------------------ */}

            <motion.button
              type="button"
              onClick={toggleTheme}
              whileHover={{
                scale: 1.1,
                y: -2,
              }}
              whileTap={{
                scale: 0.9,
              }}
              aria-label={`Switch to ${
                theme === "dark" ? "light" : "dark"
              } mode`}
              title={`Switch to ${
                theme === "dark" ? "light" : "dark"
              } mode`}
              style={
                {
                  "--button-neon-color": actionColors.theme,
                } as CSSProperties
              }
              className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-400/10 text-cyan-700 shadow-[inset_0_1px_2px_rgba(255,255,255,0.5)] transition-all duration-300 hover:border-[var(--button-neon-color)] hover:shadow-[0_0_8px_var(--button-neon-color),0_0_18px_var(--button-neon-color)] sm:h-[42px] sm:w-[42px] sm:rounded-[14px] dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-300"
            >
              <motion.span
                key={theme}
                initial={{
                  opacity: 0,
                  rotate: -90,
                  scale: 0.5,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1,
                }}
                transition={{
                  duration: 0.3,
                }}
              >
                {theme === "dark" ? (
                  <Sun size={19} />
                ) : (
                  <Moon size={19} />
                )}
              </motion.span>
            </motion.button>

            {/* ------------------------------------------
                LET'S TALK CTA
            ------------------------------------------ */}

            <motion.div
              whileHover={{
                y: -2,
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.96,
              }}
            >
              <Link
                href="#contact"
                onClick={() => handleNavigation("Contact")}
                style={
                  {
                    "--button-neon-color": actionColors.cta,
                  } as CSSProperties
                }
                className="group relative flex min-h-[38px] items-center justify-center gap-1 overflow-hidden rounded-xl border border-white/20 bg-gradient-to-r from-blue-600 to-cyan-500 px-3 text-[12px] font-bold text-white shadow-[0_4px_15px_rgba(0,145,255,0.25)] transition-all duration-300 hover:border-[var(--button-neon-color)] hover:shadow-[0_0_10px_var(--button-neon-color),0_0_22px_var(--button-neon-color)] sm:min-h-[42px] sm:gap-2 sm:rounded-[14px] sm:px-4 sm:text-[13px]"
              >
                {/* Button glass reflection */}

                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <span className="relative z-10">
                  Let's Talk
                </span>

                <ArrowUpRight
                  size={15}
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </motion.div>

            {/* ------------------------------------------
                MOBILE / TABLET MENU BUTTON
            ------------------------------------------ */}

            <motion.button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              whileHover={{
                scale: 1.08,
                y: -2,
              }}
              whileTap={{
                scale: 0.9,
              }}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              style={
                {
                  "--button-neon-color": actionColors.menu,
                } as CSSProperties
              }
              className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-400/10 text-cyan-700 shadow-[inset_0_1px_2px_rgba(255,255,255,0.5)] transition-all duration-300 hover:border-[var(--button-neon-color)] hover:shadow-[0_0_8px_var(--button-neon-color),0_0_18px_var(--button-neon-color)] sm:h-[42px] sm:w-[42px] sm:rounded-[14px] 2xl:hidden dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-300"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isOpen ? "close" : "menu"}
                  initial={{
                    opacity: 0,
                    rotate: -90,
                    scale: 0.7,
                  }}
                  animate={{
                    opacity: 1,
                    rotate: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    rotate: 90,
                    scale: 0.7,
                  }}
                  transition={{
                    duration: 0.15,
                  }}
                >
                  {isOpen ? (
                    <X size={21} />
                  ) : (
                    <Menu size={21} />
                  )}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* ====================================================
          MOBILE / TABLET NAVIGATION DROPDOWN
      ==================================================== */}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -12,
              scale: 0.97,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -12,
              scale: 0.97,
            }}
            transition={{
              duration: 0.22,
              ease: "easeOut",
            }}
            className="absolute left-0 top-[76px] z-20 w-full rounded-[20px] border border-cyan-500/20 bg-white/90 p-3 shadow-[0_15px_40px_rgba(0,0,0,0.12)] backdrop-blur-[28px] backdrop-saturate-[180%] sm:top-[84px] sm:rounded-[23px] sm:p-4 lg:top-[88px] lg:rounded-[24px] dark:border-white/10 dark:bg-[#0A0E1C]/95 dark:shadow-[0_15px_40px_rgba(0,0,0,0.35)] 2xl:hidden"
          >
            {/* Mobile navigation links */}

            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-2"
            >
              {navigationItems.map((item, index) => {
                const Icon = item.icon;

                const isActive = activeItem === item.name;

                const neonColor = neonColors[index];

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => handleNavigation(item.name)}
                    style={
                      {
                        "--nav-neon-color": neonColor,
                      } as CSSProperties
                    }
                    className={`group relative flex min-h-[46px] items-center justify-between overflow-hidden rounded-[15px] border px-4 text-[13px] font-semibold transition-all duration-300 hover:translate-x-1 hover:border-[var(--nav-neon-color)] hover:shadow-[0_0_8px_var(--nav-neon-color),0_0_16px_var(--nav-neon-color)] sm:min-h-[49px] sm:text-sm ${
                      isActive
                        ? "border-[var(--nav-neon-color)] bg-cyan-400/10 text-slate-900 shadow-[0_0_10px_var(--nav-neon-color)] dark:bg-cyan-400/10 dark:text-white"
                        : "border-transparent text-slate-700 hover:bg-cyan-400/5 hover:text-[var(--nav-neon-color)] dark:text-slate-300"
                    }`}
                  >
                    {/* Individual hover background */}

                    <motion.span
                      className="pointer-events-none absolute inset-0"
                      initial={false}
                      animate={{
                        opacity: isActive ? 0.12 : 0,
                      }}
                      style={{
                        background: neonColor,
                      }}
                      transition={{
                        duration: 0.2,
                      }}
                    />

                    {/* Icon and navigation label */}

                    <span className="relative z-10 flex items-center gap-3">
                      <Icon
                        size={18}
                        className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                      />

                      <span>{item.name}</span>
                    </span>

                    {/* Active indicator */}

                    {isActive && (
                      <motion.span
                        layoutId="mobile-active-indicator"
                        className="relative z-10 h-[7px] w-[7px] rounded-full"
                        style={{
                          backgroundColor: neonColor,
                          boxShadow: `0 0 8px ${neonColor}, 0 0 14px ${neonColor}`,
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}