"use client";

// ============================================================
// SAJID.DEV - EXPERIENCE & EXPERTISE
// Next.js | React | TypeScript | Tailwind CSS 4
// Framer Motion | Lucide React
//
// Features:
// - Premium Liquid Glass UI
// - Shared homepage atmospheric background
// - Light and dark theme support
// - Interactive 3D experience cards
// - Professional and volunteer leadership timeline
// - Live animated status indicators
// - Scroll-triggered animations
// - Responsive layout
// - Reduced-motion accessibility
// ============================================================

import React from "react";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Globe2,
  Code2,
  CheckCircle2,
  Sparkles,
  LayoutDashboard,
  UsersRound,
  CircleDot,
} from "lucide-react";

// ============================================================
// TYPES
// ============================================================

// Defines the structure of experience highlights.
interface ExperienceHighlight {
  value: string;
  label: string;
}

// Defines the structure of each experience.
interface Experience {
  id: number;
  category:
    | "Professional Experience"
    | "Leadership & Volunteer Experience";
  company: string;
  role: string;
  period?: string;
  location: string;
  employmentType: string;
  status: "Currently Working" | "Completed";
  description: string;
  technologies?: string[];
  responsibilities: string[];
  highlights?: ExperienceHighlight[];
}

// ============================================================
// EXPERIENCE DATA
// ============================================================

// Add or update your experience details here.
//
// IMPORTANT:
// status: "Currently Working" -> Animated green live indicator.
// status: "Completed"         -> Static completed indicator.
//
// You only need to update the status value when your experience
// changes. The status UI will update automatically.

const experiences: Experience[] = [
  {
    id: 1,

    category: "Professional Experience",

    company: "Gamage Recruiters (Pvt) Ltd",

    role: "Software Engineer Intern",

    period: "September 2025 – March 2026",

    location: "Panadura, Sri Lanka",

    employmentType: "Remote",

    status: "Completed",

    description:
      "Worked as a Software Engineer Intern specializing in full-stack web development. Contributed to responsive MERN applications, frontend implementation, REST API integrations, and dashboard functionality.",

    highlights: [
      {
        value: "03",
        label: "Web Applications",
      },
      {
        value: "06",
        label: "Months Experience",
      },
      {
        value: "MERN",
        label: "Development Stack",
      },
    ],

    responsibilities: [
      "Developed and maintained 3 responsive web applications using the MERN stack (React, Node.js, Express, and MongoDB), implementing UI and backend integrations.",

      "Implemented frontend features in React.js and Next.js and integrated REST APIs (Node.js/Express), handling data fetching and JWT-based authentication.",

      "Reviewed Figma designs and implemented responsive UI components and filtering features for a confidential statistical administration dashboard.",

      "Implemented dashboard filters for Year, Service, and Region, together with data exports in PDF, Excel, Word, and image formats.",

      "Tracked tasks and coordinated fixes using ClickUp, managed source code with Git, and verified developer updates.",
    ],

    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
      "REST APIs",
      "JWT",
      "Git",
      "ClickUp",
      "Figma",
    ],
  },

  {
    id: 2,

    category: "Leadership & Volunteer Experience",

    company: "National Institute of Business Management (NIBM)",

    role: "Senior Batch Representative",

    location: "NIBM, Sri Lanka",

    employmentType: "Volunteer",

    status: "Completed",

    description:
      "Served as Senior Batch Representative, representing students and coordinating communication between faculty and students.",

    responsibilities: [
      "Represented student perspectives and coordinated communication between faculty and students.",
    ],
  },
];

// ============================================================
// EXPERIENCE STATUS INDICATOR
// ============================================================

// Displays a different visual status depending on whether
// the experience is currently active or completed.
//
// Currently Working:
// - Green animated pulse.
// - Glowing green dot.
// - Live indicator label.
//
// Completed:
// - Static grey dot.
// - No continuous animation.
// - Completed label.

function ExperienceStatus({
  status,
  reduceMotion,
}: {
  status: Experience["status"];
  reduceMotion: boolean | null;
}) {
  const isActive = status === "Currently Working";

  return (
    <div
      className={`
        flex w-fit shrink-0 items-center gap-2
        rounded-full border px-3 py-2
        backdrop-blur-xl transition-colors duration-300

        ${
          isActive
            ? "border-emerald-500/30 bg-emerald-500/10"
            : "border-slate-400/20 bg-slate-500/[0.07] dark:border-white/10 dark:bg-white/[0.04]"
        }
      `}
    >
      {/* STATUS DOT */}

      <span className="relative flex h-2.5 w-2.5 items-center justify-center">

        {/* Main status dot */}

        <span
          className={`
            relative z-10 h-2 w-2 rounded-full

            ${
              isActive
                ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.9)]"
                : "bg-slate-400 dark:bg-slate-500"
            }
          `}
        />

        {/* Animated pulse is displayed only for active roles */}

        {isActive && !reduceMotion && (
          <motion.span
            aria-hidden="true"
            animate={{
              scale: [1, 2.5, 1],
              opacity: [0.7, 0, 0.7],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 rounded-full bg-emerald-400"
          />
        )}

      </span>

      {/* STATUS TEXT */}

      <span
        className={`
          text-xs font-semibold

          ${
            isActive
              ? "text-emerald-700 dark:text-emerald-400"
              : "text-slate-500 dark:text-slate-400"
          }
        `}
      >
        {status}
      </span>

    </div>
  );
}

// ============================================================
// 3D EXPERIENCE CARD
// ============================================================

function ExperienceCard({
  experience,
  index,
}: {
  experience: Experience;
  index: number;
}) {
  // Detect whether the visitor prefers reduced motion.
  const reduceMotion = useReducedMotion();

  // Mouse position values for 3D card interaction.
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring configuration for smoother card movement.
  const springConfig = {
    stiffness: 150,
    damping: 22,
    mass: 0.5,
  };

  const rotateXSpring = useSpring(mouseY, springConfig);
  const rotateYSpring = useSpring(mouseX, springConfig);

  // Convert mouse position into card rotation.
  const rotateX = useTransform(
    rotateXSpring,
    [-0.5, 0.5],
    [5, -5]
  );

  const rotateY = useTransform(
    rotateYSpring,
    [-0.5, 0.5],
    [-5, 5]
  );

  // ==========================================================
  // MOUSE INTERACTION
  // ==========================================================

  // Calculate mouse position relative to the card.
  const handleMouseMove = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    if (reduceMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();

    const x =
      (event.clientX - rect.left) / rect.width - 0.5;

    const y =
      (event.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  };

  // Reset the card rotation when the mouse leaves.
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      // Scroll-triggered entrance animation.
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 45,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative"
    >
      {/* ======================================================
          TIMELINE NODE
      ====================================================== */}

      <div className="absolute -left-[42px] top-8 z-20 flex items-center justify-center sm:-left-[59px]">

        <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-blue-400/40 bg-white/80 shadow-[0_0_25px_rgba(59,130,246,0.18)] backdrop-blur-xl dark:bg-[#10182B]/90">

          <span className="h-2.5 w-2.5 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]" />

          {/* Decorative timeline pulse */}

          {!reduceMotion && (
            <motion.span
              animate={{
                scale: [1, 1.8, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 rounded-full border border-blue-400"
            />
          )}

        </div>

      </div>

      {/* ======================================================
          EXPERIENCE CARD
      ====================================================== */}

      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: reduceMotion ? 0 : rotateX,
          rotateY: reduceMotion ? 0 : rotateY,
          transformPerspective: 1200,
          transformStyle: "preserve-3d",
        }}
        className="
          group relative overflow-hidden rounded-[28px]

          border border-white/60
          bg-white/45

          shadow-[0_20px_70px_rgba(37,99,235,0.06)]

          backdrop-blur-2xl
          transition-colors duration-500

          hover:border-blue-400/50
          hover:bg-white/60

          hover:shadow-[0_25px_80px_rgba(59,130,246,0.12)]

          dark:border-white/[0.10]
          dark:bg-white/[0.035]

          dark:shadow-[0_20px_70px_rgba(0,0,0,0.15)]

          dark:hover:border-blue-400/30
          dark:hover:bg-white/[0.055]
        "
      >

        {/* CARD LIGHTING */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >

          {/* Blue atmospheric glow */}

          <div className="absolute -right-28 -top-28 h-72 w-72 rounded-full bg-blue-400/[0.09] blur-[90px] transition-all duration-700 group-hover:bg-blue-400/[0.17] dark:bg-blue-500/[0.08] dark:group-hover:bg-blue-500/[0.16]" />

          {/* Violet atmospheric glow */}

          <div className="absolute -bottom-28 -left-28 h-72 w-72 rounded-full bg-violet-400/[0.07] blur-[90px] dark:bg-violet-500/[0.07]" />

          {/* Glass highlight */}

          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent opacity-80 dark:via-white/20" />

        </div>

        {/* ====================================================
            CARD CONTENT
        ==================================================== */}

        <div className="relative z-10 p-6 sm:p-8 lg:p-9">

          {/* HEADER */}

          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">

            <div className="flex items-start gap-4">

              {/* CATEGORY ICON */}

              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/15 to-violet-500/10 shadow-inner"
                style={{
                  transform: "translateZ(25px)",
                }}
              >

                {experience.category ===
                "Leadership & Volunteer Experience" ? (
                  <UsersRound
                    size={25}
                    strokeWidth={1.7}
                    className="text-blue-600 dark:text-blue-400"
                  />
                ) : (
                  <BriefcaseBusiness
                    size={25}
                    strokeWidth={1.7}
                    className="text-blue-600 dark:text-blue-400"
                  />
                )}

              </div>

              {/* COMPANY AND ROLE */}

              <div className="min-w-0">

                {/* Experience category */}

                <p className="mb-1 text-xs font-semibold tracking-[0.12em] text-blue-600 uppercase dark:text-blue-400">
                  {experience.category}
                </p>

                {/* Company name */}

                <p className="mb-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                  {experience.company}
                </p>

                {/* Role title */}

                <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                  {experience.role}
                </h3>

                {/* Location and employment type */}

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">

                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} />
                    {experience.location}
                  </span>

                  <span className="flex items-center gap-1.5">
                    <Globe2 size={14} />
                    {experience.employmentType}
                  </span>

                </div>

              </div>

            </div>

            {/* ==================================================
                DYNAMIC STATUS INDICATOR

                Active experience = animated green pulse.
                Completed experience = static grey indicator.
            ================================================== */}

            <ExperienceStatus
              status={experience.status}
              reduceMotion={reduceMotion}
            />

          </div>

          {/* DIVIDER */}

          <div className="my-7 h-px bg-gradient-to-r from-transparent via-slate-300/70 to-transparent dark:via-white/10" />

          {/* PERIOD */}

          {experience.period && (
            <div className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">

              <CalendarDays
                size={17}
                className="text-blue-500"
              />

              <span>{experience.period}</span>

            </div>
          )}

          {/* DESCRIPTION */}

          <p className="max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
            {experience.description}
          </p>

          {/* ==================================================
              EXPERIENCE HIGHLIGHTS
          ================================================== */}

          {experience.highlights &&
            experience.highlights.length > 0 && (
              <div className="my-8 grid grid-cols-3 gap-3">

                {experience.highlights.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={
                      reduceMotion
                        ? false
                        : {
                            opacity: 0,
                            y: 15,
                          }
                    }
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: 0.2 + i * 0.1,
                    }}
                    className="
                      rounded-2xl
                      border border-white/70
                      bg-white/45
                      p-3 text-center
                      transition-all duration-300

                      hover:border-blue-400/40
                      hover:bg-blue-500/[0.05]

                      dark:border-white/[0.08]
                      dark:bg-white/[0.025]
                      dark:hover:bg-blue-500/[0.07]

                      sm:p-4
                    "
                  >

                    <p className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                      {item.value}
                    </p>

                    <p className="mt-1 text-[10px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
                      {item.label}
                    </p>

                  </motion.div>
                ))}

              </div>
            )}

          {/* ==================================================
              RESPONSIBILITIES / CONTRIBUTIONS
          ================================================== */}

          <div className="mb-8">

            <div className="mb-5 flex items-center gap-2">

              <LayoutDashboard
                size={18}
                className="text-blue-500"
              />

              <h4 className="text-sm font-bold tracking-wide text-slate-900 dark:text-white">
                {experience.category ===
                "Leadership & Volunteer Experience"
                  ? "Key Contributions"
                  : "Key Responsibilities"}
              </h4>

            </div>

            {/* Dynamic responsibility list */}

            <div className="space-y-4">

              {experience.responsibilities.map(
                (responsibility, i) => (
                  <motion.div
                    key={i}
                    initial={
                      reduceMotion
                        ? false
                        : {
                            opacity: 0,
                            x: -15,
                          }
                    }
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: i * 0.08,
                    }}
                    className="flex items-start gap-3"
                  >

                    <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/10">

                      <CheckCircle2
                        size={13}
                        className="text-blue-500"
                      />

                    </div>

                    <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                      {responsibility}
                    </p>

                  </motion.div>
                )
              )}

            </div>

          </div>

          {/* ==================================================
              TECHNOLOGIES AND TOOLS

              This section is only rendered when technologies
              exist. Volunteer cards can omit this section.
          ================================================== */}

          {experience.technologies &&
            experience.technologies.length > 0 && (
              <div className="border-t border-slate-300/60 pt-6 dark:border-white/10">

                <div className="mb-4 flex items-center gap-2">

                  <Code2
                    size={18}
                    className="text-blue-500"
                  />

                  <h4 className="text-sm font-bold tracking-wide text-slate-900 dark:text-white">
                    Technologies & Tools
                  </h4>

                </div>

                {/* Technology badges */}

                <div className="flex flex-wrap gap-2">

                  {experience.technologies.map((tech, i) => (
                    <motion.span
                      key={tech}
                      initial={
                        reduceMotion
                          ? false
                          : {
                              opacity: 0,
                              scale: 0.85,
                            }
                      }
                      whileInView={{
                        opacity: 1,
                        scale: 1,
                      }}
                      viewport={{
                        once: true,
                      }}
                      transition={{
                        delay: i * 0.04,
                      }}
                      whileHover={
                        reduceMotion
                          ? undefined
                          : {
                              y: -3,
                              scale: 1.04,
                            }
                      }
                      className="
                        cursor-default rounded-xl
                        border border-slate-300/60
                        bg-white/50
                        px-3 py-2
                        text-xs font-medium
                        text-slate-600

                        transition-colors duration-300

                        hover:border-blue-400/40
                        hover:bg-blue-500/10
                        hover:text-blue-600

                        dark:border-white/[0.09]
                        dark:bg-white/[0.035]
                        dark:text-slate-300

                        dark:hover:border-blue-400/40
                        dark:hover:text-blue-400
                      "
                    >
                      {tech}
                    </motion.span>
                  ))}

                </div>

              </div>
            )}

        </div>

        {/* ====================================================
            BOTTOM ACCENT ANIMATION
        ==================================================== */}

        <div className="h-[2px] w-full overflow-hidden">

          <motion.div
            initial={{
              scaleX: 0,
            }}
            whileInView={{
              scaleX: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 1.2,
              ease: "easeOut",
            }}
            style={{
              transformOrigin: "left",
            }}
            className="h-full w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500"
          />

        </div>

      </motion.div>

    </motion.div>
  );
}

// ============================================================
// MAIN EXPERTISE SECTION
// ============================================================

export default function Expertise() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="expertise"
      className="relative scroll-mt-20 overflow-hidden bg-transparent py-24 sm:py-32"
    >

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">

        {/* ====================================================
            SECTION HEADING
        ==================================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 35,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.8,
          }}
          className="mb-20 text-center"
        >

          {/* EYEBROW LABEL */}

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/[0.06] px-4 py-2 backdrop-blur-xl">

            <Sparkles
              size={15}
              className="text-blue-500"
            />

            <span className="text-xs font-semibold tracking-[0.15em] text-blue-600 uppercase dark:text-blue-400">
              Professional & Leadership Journey
            </span>

          </div>

          {/* MAIN TITLE */}

          <h2 className="text-4xl font-bold tracking-tight text-[#101828] dark:text-white sm:text-5xl lg:text-6xl">

            Experience &{" "}

            <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 bg-clip-text text-transparent">
              Expertise.
            </span>

          </h2>

          {/* SECTION DESCRIPTION */}

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-600 dark:text-slate-400 sm:text-base">
            My professional experience and volunteer leadership journey,
            contributing to software development while representing
            and supporting the student community.
          </p>

          {/* DECORATIVE DIVIDER */}

          <div className="mx-auto mt-8 flex items-center justify-center gap-2">

            <div className="h-px w-12 bg-gradient-to-r from-transparent to-blue-500/60" />

            <div className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.6)]" />

            <div className="h-px w-12 bg-gradient-to-l from-transparent to-violet-500/60" />

          </div>

        </motion.div>

        {/* ====================================================
            PROFESSIONAL AND LEADERSHIP TIMELINE
        ==================================================== */}

        <div className="relative mx-auto max-w-4xl">

          {/* TIMELINE TRACK */}

          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[15px] top-0 w-px bg-slate-300/60 dark:bg-white/10 sm:left-[20px]"
          >

            {/* Animated timeline gradient */}

            <motion.div
              initial={{
                scaleY: 0,
              }}
              whileInView={{
                scaleY: 1,
              }}
              viewport={{
                once: true,
                amount: 0.1,
              }}
              transition={{
                duration: reduceMotion ? 0 : 2,
                ease: "easeInOut",
              }}
              style={{
                transformOrigin: "top",
              }}
              className="h-full w-full bg-gradient-to-b from-blue-500 via-indigo-500 to-violet-500"
            />

          </div>

          {/* TIMELINE ITEMS */}

          <div className="space-y-16 pl-11 sm:pl-16">

            {experiences.map((experience, index) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                index={index}
              />
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}