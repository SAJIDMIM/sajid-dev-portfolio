"use client";

import React, { useEffect, useRef, useState } from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Brain,
  Code2,
  Cpu,
  Database,
  Fingerprint,
  Globe2,
  GraduationCap,
  Heart,
  Lightbulb,
  Network,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Terminal,
  TrendingUp,
  Users,
  Workflow,
  Wrench,
  Cloud,
  Layers,
  Search,
  Palette,
  LucideIcon,
} from "lucide-react";

// ============================================================
// ANIMATION VARIANTS
// ============================================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

// ============================================================
// INTERFACES
// ============================================================

interface SkillCategory {
  title: string;
  description: string;
  icon: LucideIcon;
  skills: string[];
}

interface Interest {
  title: string;
  category: string;
  description: string;
  icon: LucideIcon;
  number: string;
}

// ============================================================
// TECHNICAL SKILLS
// ============================================================

const technicalSkills: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Languages explored through academic and practical development.",
    icon: Code2,
    skills: [
      "C",
      "C#",
      "Java",
      "Python",
      "JavaScript",
      "TypeScript",
      "PHP",
      "Kotlin",
      "Swift",
      "SQL",
    ],
  },
  {
    title: "Web & Application Frameworks",
    description: "Frameworks and libraries for building modern applications.",
    icon: Layers,
    skills: [
      "React.js",
      "Next.js",
      "Angular",
      "Node.js",
      "Express.js",
      "Spring Boot",
      "Laravel",
      "Tailwind CSS",
      "Streamlit",
    ],
  },
  {
    title: "Mobile & Embedded Development",
    description: "Technologies for mobile and embedded application development.",
    icon: Smartphone,
    skills: [
      "Android Development",
      "iOS Development",
      "React Native",
      "Expo",
      "SwiftUI",
      "XML",
      "PlatformIO",
      "IoT Development",
    ],
  },
  {
    title: "Databases & Backend",
    description: "Database systems, backend development, and API technologies.",
    icon: Database,
    skills: [
      "MySQL",
      "Microsoft SQL Server",
      "PostgreSQL",
      "MongoDB",
      "Firebase",
      "Supabase",
      "NoSQL",
      "REST APIs",
      "MVC Architecture",
      "Authentication & Authorization",
    ],
  },
  {
    title: "Cloud & Development Platforms",
    description: "Cloud technologies and development platform fundamentals.",
    icon: Cloud,
    skills: [
      "Microsoft Azure",
      "AWS (Basic)",
      "Git",
      "GitHub",
      "Linux",
    ],
  },
  {
    title: "AI & Emerging Technologies",
    description: "Exploring intelligent systems and emerging technology concepts.",
    icon: Brain,
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Natural Language Processing",
      "Large Language Models",
      "Internet of Things",
    ],
  },
  {
    title: "UI/UX & Design",
    description: "Design tools and principles for user-focused applications.",
    icon: Palette,
    skills: [
      "Figma",
      "Adobe Photoshop",
      "UI/UX Engineering",
      "Wireframing",
      "UML Diagrams",
    ],
  },
  {
    title: "Development & Productivity Tools",
    description: "Tools used throughout software development workflows.",
    icon: Wrench,
    skills: [
      "Postman",
      "ClickUp",
      "EmailJS",
      "Microsoft Office 365",
      "Google Console",
    ],
  },
];

// ============================================================
// AREAS OF INTEREST
// ============================================================

const interests: Interest[] = [
  {
    number: "01",
    title: "Artificial Intelligence",
    category: "Intelligent Technologies",
    description:
      "Exploring intelligent systems and AI-powered solutions that can understand information, automate tasks, and solve real-world problems.",
    icon: Brain,
  },
  {
    number: "02",
    title: "Machine Learning",
    category: "Data & Intelligence",
    description:
      "Interested in machine learning models, predictive analytics, pattern recognition, and how systems learn from data.",
    icon: Cpu,
  },
  {
    number: "03",
    title: "Reverse Engineering",
    category: "Software Exploration",
    description:
      "Interested in understanding how existing software and systems work internally by examining their structure, behaviour, and components.",
    icon: Search,
  },
  {
    number: "04",
    title: "Forward Engineering",
    category: "Software Development",
    description:
      "Exploring how software solutions are designed and developed from requirements, specifications, architecture, and structured implementation.",
    icon: Workflow,
  },
  {
    number: "05",
    title: "Software Architecture",
    category: "System Design",
    description:
      "Learning about scalable application structures, architectural patterns, system design principles, and maintainable software solutions.",
    icon: Network,
  },
  {
    number: "06",
    title: "Cybersecurity",
    category: "Security & Protection",
    description:
      "Exploring application security, vulnerability awareness, secure coding practices, and approaches to protecting digital systems.",
    icon: ShieldCheck,
  },
  {
    number: "07",
    title: "Mobile Development",
    category: "Mobile Technologies",
    description:
      "Interested in creating modern Android and iOS applications with intuitive interfaces and practical mobile experiences.",
    icon: Smartphone,
  },
  {
    number: "08",
    title: "Cloud Computing",
    category: "Cloud Technologies",
    description:
      "Exploring cloud platforms, deployment concepts, distributed systems, and the technologies behind scalable applications.",
    icon: Globe2,
  },
  {
    number: "09",
    title: "UI/UX Engineering",
    category: "Design & Experience",
    description:
      "Interested in building intuitive, accessible, and visually engaging digital experiences through thoughtful interface design.",
    icon: Fingerprint,
  },
  {
    number: "10",
    title: "Emerging Technologies",
    category: "Future Innovation",
    description:
      "Keeping up with emerging technologies and exploring how new innovations can influence the future of software engineering.",
    icon: Sparkles,
  },
];

// ============================================================
// WHAT DRIVES ME
// ============================================================

const motivations = [
  {
    icon: Lightbulb,
    title: "Curiosity",
    description:
      "Continuously exploring new technologies, concepts, and opportunities to expand my technical understanding.",
  },
  {
    icon: Target,
    title: "Problem Solving",
    description:
      "Approaching challenges analytically and finding practical solutions through structured thinking.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Growth",
    description:
      "Improving my technical knowledge and adapting to the constantly evolving software industry.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Learning from others, exchanging ideas, and contributing to shared development goals.",
  },
];

// ============================================================
// DEVELOPMENT PRINCIPLES
// ============================================================

const developmentPrinciples = [
  {
    number: "01",
    title: "Understand Before Building",
    description:
      "I believe understanding the problem and requirements is the foundation of every successful software solution.",
    icon: Search,
  },
  {
    number: "02",
    title: "Write Maintainable Code",
    description:
      "I value readable, organised, and reusable code that makes applications easier to maintain and improve.",
    icon: Code2,
  },
  {
    number: "03",
    title: "Think About the User",
    description:
      "I believe technology should provide meaningful experiences and solve genuine user problems.",
    icon: Heart,
  },
  {
    number: "04",
    title: "Keep Learning",
    description:
      "Every project is an opportunity to discover better approaches, improve existing skills, and grow.",
    icon: GraduationCap,
  },
];

// ============================================================
// BEYOND DEVELOPMENT
// ============================================================

const beyondDevelopment = [
  {
    icon: BookOpenIcon,
    title: "Technology Exploration",
    description:
      "Exploring technology trends, new tools, and innovations beyond my current development stack.",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description:
      "Enjoying new ideas, experimenting with concepts, and approaching challenges from different perspectives.",
  },
  {
    icon: Users,
    title: "Knowledge Sharing",
    description:
      "Interested in exchanging ideas, collaborating with others, and learning through shared experiences.",
  },
];

// ============================================================
// ICON HELPER
// ============================================================

function BookOpenIcon(props: React.ComponentProps<"svg">) {
  return <GraduationCap {...props} />;
}

// ============================================================
// REUSABLE SECTION LABEL
// ============================================================

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="font-mono text-xs font-semibold tracking-widest text-blue-500">
        {number}
      </span>

      <span className="h-px w-8 bg-blue-500/50" />

      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
        {children}
      </span>
    </div>
  );
}

// ============================================================
// GRADIENT TEXT
// ============================================================

function GradientText({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 bg-clip-text text-transparent">
      {children}
    </span>
  );
}

// ============================================================
// GLASS CARD
// ============================================================

function GlassCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-3xl border border-white/50 bg-white/60 shadow-[0_8px_40px_rgba(15,23,42,0.04)] backdrop-blur-2xl dark:border-white/[0.08] dark:bg-white/[0.035] ${className}`}
    >
      {children}
    </div>
  );
}

// ============================================================
// ICON CONTAINER
// ============================================================

function IconContainer({
  icon: Icon,
  className = "",
}: {
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <div
      className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/15 bg-blue-500/[0.08] text-blue-500 ${className}`}
    >
      <Icon size={22} strokeWidth={1.7} />
    </div>
  );
}

// ============================================================
// 3D INTEREST CAROUSEL
// ============================================================

function InterestCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const [touchStart, setTouchStart] = useState<number | null>(
    null
  );

  const carouselRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();

  const total = interests.length;

  // ----------------------------------------------------------
  // NAVIGATION
  // ----------------------------------------------------------

  const next = () => {
    setActiveIndex((current) => (current + 1) % total);
  };

  const previous = () => {
    setActiveIndex((current) => (current - 1 + total) % total);
  };

  // ----------------------------------------------------------
  // KEYBOARD NAVIGATION
  // ----------------------------------------------------------

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>
  ) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }

    if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    }
  };

  // ----------------------------------------------------------
  // TOUCH NAVIGATION
  // ----------------------------------------------------------

  const handleTouchStart = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    setTouchStart(event.touches[0].clientY);
  };

  const handleTouchEnd = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    if (touchStart === null) return;

    const difference =
      touchStart - event.changedTouches[0].clientY;

    if (Math.abs(difference) > 40) {
      if (difference > 0) {
        next();
      } else {
        previous();
      }
    }

    setTouchStart(null);
  };

  // ----------------------------------------------------------
  // MOUSE WHEEL NAVIGATION
  // ----------------------------------------------------------

  const handleWheel = (
    event: React.WheelEvent<HTMLDivElement>
  ) => {
    if (Math.abs(event.deltaY) < 20) return;

    if (event.deltaY > 0) {
      next();
    } else {
      previous();
    }
  };

  // ----------------------------------------------------------
  // GET CARD POSITION
  // ----------------------------------------------------------

  const getOffset = (index: number) => {
    let offset = index - activeIndex;

    if (offset > total / 2) {
      offset -= total;
    }

    if (offset < -total / 2) {
      offset += total;
    }

    return offset;
  };

  // ----------------------------------------------------------
  // CARD ANIMATION
  // ----------------------------------------------------------

  const getCardStyle = (offset: number) => {
    const absoluteOffset = Math.abs(offset);

    const translateY = offset * 112;

    const translateZ =
      absoluteOffset === 0
        ? 80
        : -absoluteOffset * 85;

    const rotateX = offset * -35;

    const scale =
      absoluteOffset === 0
        ? 1
        : Math.max(0.68, 1 - absoluteOffset * 0.13);

    const opacity =
      absoluteOffset === 0
        ? 1
        : absoluteOffset === 1
          ? 0.7
          : absoluteOffset === 2
            ? 0.3
            : 0;

    return {
      transform: `
        translateY(${translateY}px)
        translateZ(${translateZ}px)
        rotateX(${rotateX}deg)
        scale(${scale})
      `,
      opacity,
      zIndex: 10 - absoluteOffset,
      pointerEvents: absoluteOffset <= 1 ? "auto" as const : "none" as const,
      filter:
        absoluteOffset === 0
          ? "blur(0px)"
          : `blur(${absoluteOffset * 1.2}px)`,
    };
  };

  // ----------------------------------------------------------
  // CURRENT INTEREST
  // ----------------------------------------------------------

  const currentInterest = interests[activeIndex];

  const CurrentIcon = currentInterest.icon;

  // ----------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------

  return (
    <div className="relative">

      {/* CAROUSEL HEADER */}

      <div className="mb-8 flex flex-col items-center text-center">

        <div className="mb-4 flex items-center gap-2 rounded-full border border-blue-500/15 bg-blue-500/[0.06] px-4 py-2">
          <Sparkles size={14} className="text-blue-500" />

          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-500">
            Areas I Explore
          </span>
        </div>

        <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Exploring Beyond{" "}
          <GradientText>The Code.</GradientText>
        </h3>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
          Beyond everyday development, I enjoy exploring different
          areas of technology, understanding new concepts, and
          discovering how innovation can shape the future.
        </p>

      </div>

      {/* 3D CAROUSEL */}

      <div
        ref={carouselRef}
        tabIndex={0}
        role="region"
        aria-label="Areas of interest carousel. Use arrow keys to navigate."
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheel}
        className="relative mx-auto flex h-[440px] w-full max-w-3xl flex-col items-center justify-center overflow-hidden rounded-[2rem] outline-none sm:h-[480px]"
      >

        {/* BACKGROUND GLOW */}

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.08] blur-[100px]" />

        <div
          className="relative flex h-[280px] w-full items-center justify-center"
          style={{
            perspective: "1100px",
            transformStyle: "preserve-3d",
          }}
        >

          {/* CARDS */}

          {interests.map((interest, index) => {
            const offset = getOffset(index);

            const Icon = interest.icon;

            const cardStyle = getCardStyle(offset);

            return (
              <motion.div
                key={interest.number}
                initial={false}
                animate={cardStyle}
                transition={{
                  duration: reducedMotion ? 0 : 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setActiveIndex(index)}
                className="absolute flex h-[260px] w-[calc(100%-2rem)] max-w-[420px] cursor-pointer flex-col justify-between overflow-hidden rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-[0_25px_80px_rgba(15,23,42,0.12)] backdrop-blur-3xl dark:border-white/[0.12] dark:bg-[#111827]/90 dark:shadow-[0_25px_80px_rgba(0,0,0,0.3)] sm:p-8"
                style={{
                  transformStyle: "preserve-3d",
                }}
                aria-hidden={offset !== 0}
              >

                {/* CARD DECORATION */}

                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/[0.08] blur-3xl" />

                <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-violet-500/[0.08] blur-3xl" />

                {/* TOP CONTENT */}

                <div className="relative z-10 flex items-start justify-between">

                  <div className="flex items-center gap-3">

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-500">
                      <Icon size={24} strokeWidth={1.7} />
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-500">
                        {interest.category}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        Area of Interest
                      </p>
                    </div>

                  </div>

                  <span className="font-mono text-sm font-semibold tracking-widest text-slate-400 dark:text-slate-500">
                    {interest.number}
                  </span>

                </div>

                {/* CARD DESCRIPTION */}

                <div className="relative z-10 mt-5">

                  <h4 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                    {interest.title}
                  </h4>

                  {/* ALWAYS VISIBLE DESCRIPTION */}

                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {interest.description}
                  </p>

                </div>

                {/* BOTTOM CONTENT */}

                <div className="relative z-10 mt-5 flex items-center justify-between border-t border-slate-200/70 pt-4 dark:border-white/10">

                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Exploring & Learning
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="text-blue-500"
                  />

                </div>

              </motion.div>
            );
          })}

        </div>

        {/* CURRENT CARD INDICATOR */}

        <div className="relative z-20 mt-5 flex flex-col items-center">

          <div className="mb-3 flex items-center gap-2">

            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />

            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>

          </div>

          {/* DOT NAVIGATION */}

          <div className="flex items-center gap-2">

            {interests.map((interest, index) => (
              <button
                key={interest.number}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to ${interest.title}`}
                aria-current={activeIndex === index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-8 bg-blue-500"
                    : "w-1.5 bg-slate-300 hover:bg-blue-400 dark:bg-slate-700"
                }`}
              />
            ))}

          </div>

        </div>

      </div>

      {/* CAROUSEL CONTROLS */}

      <div className="relative z-30 mt-2 flex items-center justify-center gap-4">

        <button
          onClick={previous}
          aria-label="Previous interest"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-700 shadow-sm backdrop-blur-xl transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
        >
          <ArrowLeft size={18} />
        </button>

        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Navigate interests
        </span>

        <button
          onClick={next}
          aria-label="Next interest"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-700 shadow-sm backdrop-blur-xl transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
        >
          <ArrowRight size={18} />
        </button>

      </div>

      {/* CURRENT INTEREST DESCRIPTION */}

      <div className="mx-auto mt-8 max-w-xl text-center">

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-500">
          Currently Exploring
        </p>

        <h4 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
          {currentInterest.title}
        </h4>

        <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">
          {currentInterest.description}
        </p>

      </div>

    </div>
  );
}

// ============================================================
// MAIN ABOUT COMPONENT
// ============================================================

export default function About() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >

      {/* BACKGROUND DECORATION */}

      <div className="pointer-events-none absolute left-0 top-40 h-72 w-72 rounded-full bg-blue-500/[0.04] blur-[110px]" />

      <div className="pointer-events-none absolute right-0 top-[45%] h-72 w-72 rounded-full bg-violet-500/[0.04] blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* ================================================== */}
        {/* 01 - PROFESSIONAL INTRODUCTION */}
        {/* ================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="mb-28"
        >

          <motion.div variants={fadeUp}>
            <SectionLabel number="01">
              Professional Introduction
            </SectionLabel>
          </motion.div>

          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">

            {/* INTRODUCTION TEXT */}

            <motion.div variants={fadeUp}>

              <h2 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                Building Ideas Into{" "}
                <GradientText>Digital Solutions.</GradientText>
              </h2>

              <div className="mt-8 space-y-5 text-base leading-8 text-slate-600 dark:text-slate-400">

                <p>
                  I am a software engineering undergraduate with
                  a strong interest in developing modern,
                  user-focused digital solutions.
                </p>

                <p>
                  Through academic learning, practical projects,
                  and professional experience, I have explored
                  different areas of software development,
                  including web applications, mobile development,
                  backend systems, and emerging technologies.
                </p>

                <p>
                  I enjoy understanding technical challenges,
                  experimenting with new ideas, and continuously
                  improving my ability to transform concepts into
                  meaningful software solutions.
                </p>

              </div>

              <div className="mt-8 flex flex-wrap gap-3">

                {[
                  "Software Engineering",
                  "Full-Stack Development",
                  "Continuous Learning",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-blue-500/15 bg-blue-500/[0.06] px-4 py-2 text-xs font-medium text-blue-600 dark:text-blue-400"
                  >
                    {item}
                  </span>
                ))}

              </div>

            </motion.div>

            {/* INTRODUCTION HIGHLIGHTS */}

            <motion.div
              variants={fadeUp}
              className="grid grid-cols-2 gap-4"
            >

              {[
                {
                  icon: Code2,
                  title: "Development",
                  description: "Building practical software solutions.",
                },
                {
                  icon: Brain,
                  title: "Innovation",
                  description: "Exploring new technologies and ideas.",
                },
                {
                  icon: GraduationCap,
                  title: "Learning",
                  description: "Growing through academic and practical experience.",
                },
                {
                  icon: Rocket,
                  title: "Growth",
                  description: "Continuously improving technical abilities.",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <GlassCard
                    key={item.title}
                    className={`p-5 sm:p-6 ${
                      index % 2 === 1 ? "translate-y-6" : ""
                    }`}
                  >

                    <IconContainer icon={Icon} />

                    <h3 className="mt-5 text-sm font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-slate-500 dark:text-slate-400">
                      {item.description}
                    </p>

                  </GlassCard>
                );
              })}

            </motion.div>

          </div>
        </motion.div>

        {/* ================================================== */}
        {/* 02 - TECHNICAL SKILLS */}
        {/* ================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="mb-28"
        >

          <motion.div variants={fadeUp}>
            <SectionLabel number="02">
              Technical Skills
            </SectionLabel>

            <h3 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Technologies I{" "}
              <GradientText>Work With.</GradientText>
            </h3>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400">
              A collection of programming languages, frameworks,
              platforms, and tools I have studied and explored
              through academic work and practical development.
            </p>
          </motion.div>

          {/* SKILL CATEGORIES */}

          <motion.div
            variants={stagger}
            className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
          >

            {technicalSkills.map((category) => {
              const Icon = category.icon;

              return (
                <motion.div
                  key={category.title}
                  variants={fadeUp}
                >

                  <GlassCard className="h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/[0.05]">

                    <div className="flex items-start gap-4">

                      <IconContainer icon={Icon} />

                      <div className="min-w-0 flex-1">

                        <h4 className="text-base font-semibold text-slate-900 dark:text-white">
                          {category.title}
                        </h4>

                        <p className="mt-2 text-xs leading-6 text-slate-500 dark:text-slate-400">
                          {category.description}
                        </p>

                      </div>

                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">

                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-slate-200/80 bg-slate-100/70 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-blue-500/30 hover:text-blue-500 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}

                    </div>

                  </GlassCard>

                </motion.div>
              );
            })}

          </motion.div>

        </motion.div>

        {/* ================================================== */}
        {/* 03 - AREAS OF INTEREST */}
        {/* ================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeUp}
          className="mb-28"
        >

          <SectionLabel number="03">
            Areas of Interest
          </SectionLabel>

          <InterestCarousel />

        </motion.div>

        {/* ================================================== */}
        {/* 04 - WHAT DRIVES ME */}
        {/* ================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="mb-28"
        >

          <motion.div variants={fadeUp}>

            <SectionLabel number="04">
              What Drives Me
            </SectionLabel>

            <h3 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Driven By{" "}
              <GradientText>Curiosity & Growth.</GradientText>
            </h3>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400">
              The principles and motivations that influence how
              I approach learning, collaboration, and software
              development.
            </p>

          </motion.div>

          <motion.div
            variants={stagger}
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >

            {motivations.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                >

                  <GlassCard className="h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30">

                    <IconContainer icon={Icon} />

                    <h4 className="mt-5 text-base font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>

                    <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                      {item.description}
                    </p>

                  </GlassCard>

                </motion.div>
              );
            })}

          </motion.div>

        </motion.div>

        {/* ================================================== */}
        {/* 05 - DEVELOPMENT PHILOSOPHY */}
        {/* ================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="mb-28"
        >

          <motion.div variants={fadeUp}>

            <SectionLabel number="05">
              Development Philosophy
            </SectionLabel>

            <h3 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              How I Approach{" "}
              <GradientText>Development.</GradientText>
            </h3>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400">
              My approach to building software is shaped by
              problem understanding, maintainability, user
              experience, and continuous improvement.
            </p>

          </motion.div>

          <motion.div
            variants={stagger}
            className="mt-10 grid gap-5 md:grid-cols-2"
          >

            {developmentPrinciples.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  variants={fadeUp}
                >

                  <GlassCard className="flex h-full gap-5 p-6 sm:p-7">

                    <div className="font-mono text-sm font-semibold text-blue-500">
                      {item.number}
                    </div>

                    <div className="flex-1">

                      <IconContainer
                        icon={Icon}
                        className="mb-5"
                      />

                      <h4 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h4>

                      <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                        {item.description}
                      </p>

                    </div>

                  </GlassCard>

                </motion.div>
              );
            })}

          </motion.div>

        </motion.div>

        {/* ================================================== */}
        {/* 06 - BEYOND DEVELOPMENT */}
        {/* ================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="mb-28"
        >

          <motion.div variants={fadeUp}>

            <SectionLabel number="06">
              Beyond Development
            </SectionLabel>

            <h3 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              More Than{" "}
              <GradientText>Just Code.</GradientText>
            </h3>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400">
              Technology is not only about writing code. I also
              value curiosity, creativity, collaboration, and
              discovering new perspectives.
            </p>

          </motion.div>

          <motion.div
            variants={stagger}
            className="mt-10 grid gap-5 md:grid-cols-3"
          >

            {beyondDevelopment.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                >

                  <GlassCard className="h-full p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30">

                    <IconContainer icon={Icon} />

                    <h4 className="mt-6 text-lg font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>

                    <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                      {item.description}
                    </p>

                  </GlassCard>

                </motion.div>
              );
            })}

          </motion.div>

        </motion.div>

        {/* ================================================== */}
        {/* 07 - PROFESSIONAL VISION */}
        {/* ================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >

          <SectionLabel number="07">
            Professional Vision
          </SectionLabel>

          <GlassCard className="relative overflow-hidden p-8 sm:p-12 lg:p-16">

            {/* BACKGROUND DECORATION */}

            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/[0.08] blur-[90px]" />

            <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-violet-500/[0.08] blur-[90px]" />

            <div className="relative z-10 max-w-3xl">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-500">
                <Rocket size={27} strokeWidth={1.6} />
              </div>

              <h3 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                Building Today.{" "}
                <GradientText>Innovating Tomorrow.</GradientText>
              </h3>

              <p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-400">
                My goal is to continue growing as a software
                engineering professional, contribute to meaningful
                projects, and develop solutions that combine
                technology, creativity, and practical problem-solving.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-400">
                I look forward to learning from new challenges,
                collaborating with talented people, and contributing
                to the future of technology.
              </p>

              <div className="mt-9 flex items-center gap-3 text-sm font-semibold text-blue-500">

                <span>Always learning. Always building.</span>

                <ArrowUpRight size={18} />

              </div>

            </div>

          </GlassCard>

        </motion.div>

      </div>

    </section>
  );
}