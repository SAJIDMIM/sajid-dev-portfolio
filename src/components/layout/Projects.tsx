"use client";

import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

import Image from "next/image";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock3,
  Code2,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Layers3,
  Monitor,
  Rocket,
  Sparkles,
  BriefcaseBusiness,
  User,
  CalendarDays,
  Image as ImageIcon,
  X,
} from "lucide-react";

// ============================================================
// SAJID.DEV - SPATIAL PROJECT CAROUSEL & TIMELINE
// Next.js | React | TypeScript | Tailwind CSS 4
// Framer Motion | Lucide React
//
// Features:
// - Spatial 3D Project Carousel
// - Interactive Project Timeline
// - Live Active / Completed Indicators
// - Project Category Filtering
// - Separate GitHub Repository Section
// - GitHub Links for Personal & Academic Projects Only
// - Multiple Project Images
// - Project Image Gallery
// - Liquid Glass UI
// - Dark / Light Theme
// - Responsive Layout
// - Keyboard Navigation
// - Reduced Motion Accessibility
// ============================================================

// ------------------------------------------------------------
// TYPES
// ------------------------------------------------------------

type ProjectCategory =
  | "Personal"
  | "Academic"
  | "Freelance"
  | "Professional";

type ProjectStatus = "active" | "completed";

interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  role: string;
  period: string;
  startDate: string;
  endDate?: string;
  technologies: string[];
  highlights: string[];
  icon: React.ElementType;
  accent: string;
  github?: string;
  live?: string;
  images: string[];
  featured?: boolean;
}

// ------------------------------------------------------------
// PROJECT DATA
//
// GitHub URLs are loaded from .env.local.
//
// Add project screenshots inside:
// public/projects/<project-folder>/
//
// Example:
// /projects/sajid-dev/preview-1.png
// ------------------------------------------------------------

const projects: Project[] = [
  // ==========================================================
  // 01. SAJID.DEV
  // ==========================================================

  {
    id: 1,
    title: "Sajid.dev",
    subtitle: "Personal Developer Portfolio",

    description:
      "A modern personal portfolio showcasing my software engineering journey, technical expertise, selected projects and professional experience through an interactive Liquid Glass interface.",

    category: "Personal",
    status: "active",

    role: "Designer & Full Stack Developer",

    period: "2026 – Present",
    startDate: "2026-01-01",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],

    highlights: [
      "Liquid Glass user interface",
      "Interactive 3D components",
      "Dark and light themes",
      "Responsive architecture",
    ],

    icon: Monitor,
    accent: "from-blue-500 to-violet-600",

    github: process.env.NEXT_PUBLIC_SAJID_DEV_GITHUB_URL,

    images: [
      // Add your portfolio screenshots here.
      // "/projects/sajid-dev/preview-1.png",
      // "/projects/sajid-dev/preview-2.png",
    ],

    featured: true,
  },

  // ==========================================================
  // 02. SMARTLINE AI
  // ==========================================================

  {
    id: 2,
    title: "SmartLine AI",
    subtitle: "Intelligent Queue Management System",

    description:
      "An AI-powered queue management platform designed to simplify appointment booking and improve service accessibility through document recognition and intelligent processing.",

    category: "Academic",
    status: "completed",

    role: "Full Stack / Mobile Developer",

    period: "2025",
    startDate: "2025-01-01",

    technologies: [
      "React Native",
      "Expo",
      "Node.js",
      "Express",
      "Python",
      "Firebase",
    ],

    highlights: [
      "AI-powered OCR processing",
      "Document recognition",
      "Appointment management",
      "Firebase authentication",
    ],

    icon: Sparkles,
    accent: "from-cyan-500 to-blue-600",

    github: process.env.NEXT_PUBLIC_SMARTLINE_GITHUB_URL,

    images: [
      // Add your SmartLine screenshots here.
      // "/projects/smartline/preview-1.png",
      // "/projects/smartline/preview-2.png",
    ],

    featured: true,
  },

  // ==========================================================
  // 03. GAME HUB
  // ==========================================================

  {
    id: 3,
    title: "Game Hub",
    subtitle: "Algorithm-Based Gaming Platform",

    description:
      "An academic software engineering project exploring algorithmic problem-solving through interactive gaming experiences and backend-powered application functionality.",

    category: "Academic",
    status: "completed",

    role: "Software Developer",

    period: "2025",
    startDate: "2025-01-01",

    technologies: [
      "React",
      "Java",
      "Spring Boot",
      "MySQL",
      "Axios",
    ],

    highlights: [
      "Graph traversal algorithms",
      "Ford-Fulkerson algorithm",
      "Hungarian algorithm",
      "Multithreading concepts",
    ],

    icon: Code2,
    accent: "from-violet-500 to-fuchsia-600",

    github: process.env.NEXT_PUBLIC_GAME_HUB_GITHUB_URL,

    images: [
      // Add your Game Hub screenshots here.
      // "/projects/game-hub/preview-1.png",
    ],
  },

  // ==========================================================
  // 04. SAFEDRIVE
  // ==========================================================

  {
    id: 4,
    title: "SafeDrive",
    subtitle: "Vehicle Damage Management Application",

    description:
      "A mobile application designed to support vehicle damage reporting and management, with location-based functionality and an administrator approval workflow.",

    category: "Academic",
    status: "completed",

    role: "Team Leader & Backend Developer",

    period: "Feb 2025 – Apr 2025",
    startDate: "2025-02-01",
    endDate: "2025-04-30",

    technologies: [
      "Kotlin",
      "Android",
      "XML",
      "Firebase",
      "Google Maps",
    ],

    highlights: [
      "Vehicle damage reporting",
      "Firebase integration",
      "Google Maps integration",
      "Administrator approval workflow",
    ],

    icon: Layers3,
    accent: "from-emerald-500 to-teal-600",

    github: process.env.NEXT_PUBLIC_SAFEDRIVE_GITHUB_URL,

    images: [
      // Add your SafeDrive screenshots here.
      // "/projects/safedrive/preview-1.png",
    ],
  },

  // ==========================================================
  // 05. TRIPLE A
  // ==========================================================

  {
    id: 5,
    title: "Triple A",
    subtitle: "Desktop Management Application",

    description:
      "A collaborative desktop software engineering project developed to demonstrate database-driven application development, system modelling and structured reporting.",

    category: "Academic",
    status: "completed",

    role: "Software Developer",

    period: "2024",
    startDate: "2024-01-01",

    technologies: [
      "C#",
      ".NET",
      "Microsoft SQL Server",
      "Guna UI",
    ],

    highlights: [
      "Database-driven architecture",
      "Desktop application development",
      "UML system modelling",
      "Reporting functionality",
    ],

    icon: Monitor,
    accent: "from-orange-500 to-rose-600",

    github: process.env.NEXT_PUBLIC_TRIPLE_A_GITHUB_URL,

    images: [
      // Add your Triple A screenshots here.
      // "/projects/triple-a/preview-1.png",
    ],
  },

  // ==========================================================
  // 06. VERITAS DASHBOARD
  // ==========================================================

  {
    id: 6,
    title: "Veritas Dashboard",
    subtitle: "Statistical Administration Dashboard",

    description:
      "A professional dashboard developed during my software engineering internship, supporting statistical administration with filtering and multiple document export formats.",

    category: "Professional",
    status: "completed",

    role: "Software Engineer Intern",

    period: "Oct 2025 – Dec 2025",
    startDate: "2025-10-02",
    endDate: "2025-12-13",

    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
    ],

    highlights: [
      "Statistical data dashboard",
      "Year, service and region filters",
      "PDF and Excel exports",
      "Word and image exports",
    ],

    icon: BriefcaseBusiness,
    accent: "from-indigo-500 to-blue-600",

    // No GitHub link for Professional projects.

    images: [
      // Add your Veritas Dashboard screenshots here.
      // "/projects/veritas-dashboard/preview-1.png",
      // "/projects/veritas-dashboard/preview-2.png",
    ],

    featured: true,
  },
];

// ------------------------------------------------------------
// CATEGORY CONFIGURATION
// ------------------------------------------------------------

const categories = [
  {
    label: "All Projects",
    value: "All",
    icon: FolderGit2,
  },
  {
    label: "Personal",
    value: "Personal",
    icon: User,
  },
  {
    label: "Academic",
    value: "Academic",
    icon: GraduationCap,
  },
  {
    label: "Freelance",
    value: "Freelance",
    icon: Rocket,
  },
  {
    label: "Professional",
    value: "Professional",
    icon: BriefcaseBusiness,
  },
];

// ------------------------------------------------------------
// ANIMATION CONFIGURATION
// ------------------------------------------------------------

const spring = {
  type: "spring" as const,
  stiffness: 170,
  damping: 24,
};

const fadeIn = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

// ============================================================
// STATUS INDICATOR
// ============================================================

function StatusIndicator({
  status,
}: {
  status: ProjectStatus;
}) {
  const active = status === "active";

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-xl">
      <span className="relative flex h-2.5 w-2.5">
        {active && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        )}

        <span
          className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
            active ? "bg-emerald-400" : "bg-blue-400"
          }`}
        />
      </span>

      <span
        className={`text-[11px] font-semibold tracking-wide ${
          active ? "text-emerald-500" : "text-blue-500"
        }`}
      >
        {active ? "ACTIVE" : "COMPLETED"}
      </span>

      {!active && (
        <Check size={12} className="text-blue-500" />
      )}
    </div>
  );
}

// ============================================================
// PROJECT IMAGE PLACEHOLDER
// ============================================================

function ProjectImagePlaceholder({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div className="flex h-full min-h-40 w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-blue-500/30 bg-gradient-to-br from-blue-500/5 via-violet-500/5 to-cyan-500/5 p-5 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-500">
        <ImageIcon size={22} />
      </div>

      <div>
        <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
          Project Preview
        </p>

        {!compact && (
          <p className="mt-1 text-xs text-gray-400">
            Add screenshots in the project images array.
          </p>
        )}
      </div>
    </div>
  );
}

// ============================================================
// PROJECT CARD
// ============================================================

interface ProjectCardProps {
  project: Project;
  position: number;
  onClick: () => void;
  reducedMotion: boolean;
}

function ProjectCard({
  project,
  position,
  onClick,
  reducedMotion,
}: ProjectCardProps) {
  const isActive = position === 0;
  const Icon = project.icon;

  const offsets = [
    {
      x: -600,
      scale: 0.68,
      rotateY: 35,
      opacity: 0.25,
      zIndex: 10,
    },
    {
      x: -340,
      scale: 0.83,
      rotateY: 25,
      opacity: 0.7,
      zIndex: 20,
    },
    {
      x: 0,
      scale: 1,
      rotateY: 0,
      opacity: 1,
      zIndex: 30,
    },
    {
      x: 340,
      scale: 0.83,
      rotateY: -25,
      opacity: 0.7,
      zIndex: 20,
    },
    {
      x: 600,
      scale: 0.68,
      rotateY: -35,
      opacity: 0.25,
      zIndex: 10,
    },
  ];

  const transform = offsets[position + 2];

  if (!transform) return null;

  return (
    <motion.div
      initial={false}
      animate={{
        x: reducedMotion ? 0 : transform.x,
        scale: reducedMotion
          ? isActive
            ? 1
            : 0.9
          : transform.scale,
        rotateY: reducedMotion ? 0 : transform.rotateY,
        opacity: transform.opacity,
        zIndex: transform.zIndex,
      }}
      transition={spring}
      onClick={!isActive ? onClick : undefined}
      className="absolute left-1/2 top-1/2 w-[min(340px,82vw)] -translate-x-1/2 -translate-y-1/2 cursor-pointer"
      style={{
        transformStyle: "preserve-3d",
        pointerEvents: "auto",
      }}
    >
      <motion.div
        whileHover={
          isActive && !reducedMotion
            ? {
                y: -8,
                rotateX: 2,
              }
            : {}
        }
        transition={spring}
        className={`relative min-h-[460px] overflow-hidden rounded-[30px] border backdrop-blur-3xl ${
          isActive
            ? "border-blue-400/40 bg-white/80 shadow-[0_30px_100px_-35px_rgba(59,130,246,0.35)] dark:bg-[#111827]/90"
            : "border-white/20 bg-white/50 dark:bg-white/[0.06]"
        }`}
      >
        {/* Ambient gradient */}

        <div
          className={`pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gradient-to-br ${project.accent} opacity-20 blur-[70px]`}
        />

        <div className="relative z-10 flex h-full min-h-[460px] flex-col p-6">
          {/* Header */}

          <div className="flex items-center justify-between">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${project.accent} text-white shadow-lg`}
            >
              <Icon size={23} />
            </div>

            <StatusIndicator status={project.status} />
          </div>

          {/* Project image preview */}

          <div className="relative mt-7 flex h-40 items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-blue-500/10 via-violet-500/10 to-cyan-500/10 dark:border-white/10">
            {project.images.length > 0 ? (
              <Image
                src={project.images[0]}
                alt={`${project.title} project preview`}
                fill
                sizes="340px"
                className="object-cover"
              />
            ) : (
              <ProjectImagePlaceholder compact />
            )}

            {project.images.length > 1 && (
              <span className="absolute bottom-3 right-3 rounded-lg border border-white/20 bg-black/50 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-xl">
                +{project.images.length - 1} images
              </span>
            )}

            <span className="absolute bottom-3 left-3 rounded-lg border border-white/20 bg-black/40 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-xl">
              Project {String(project.id).padStart(2, "0")}
            </span>
          </div>

          {/* Title */}

          <div className="mt-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-500">
              {project.category} Project
            </span>

            <h3 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              {project.title}
            </h3>

            <p className="mt-1 text-xs font-medium text-gray-500 dark:text-gray-400">
              {project.subtitle}
            </p>
          </div>

          {/* Description */}

          <p className="mt-4 line-clamp-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
            {project.description}
          </p>

          {/* Technologies */}

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-gray-200/70 bg-white/60 px-2.5 py-1 text-[10px] font-medium text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
              >
                {tech}
              </span>
            ))}

            {project.technologies.length > 4 && (
              <span className="rounded-lg bg-blue-500/10 px-2 py-1 text-[10px] font-semibold text-blue-500">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>

          {/* Footer */}

          <div className="mt-auto flex items-center justify-between border-t border-gray-200/60 pt-5 dark:border-white/10">
            <div>
              <p className="text-[10px] text-gray-400">
                Development period
              </p>

              <p className="mt-1 text-xs font-semibold text-gray-700 dark:text-gray-200">
                {project.period}
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-500 transition-colors">
              <ArrowUpRight size={18} />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ============================================================
// PROJECT IMAGE GALLERY
// ============================================================

function ProjectGallery({
  project,
}: {
  project: Project;
}) {
  const [selectedImage, setSelectedImage] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (!selectedImage) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedImage]);

  return (
    <div className="rounded-3xl border border-gray-200/70 bg-white/50 p-7 backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ImageIcon size={19} className="text-blue-500" />

          <h4 className="font-bold text-gray-900 dark:text-white">
            Project Gallery
          </h4>
        </div>

        <span className="rounded-full border border-blue-500/20 bg-blue-500/5 px-3 py-1 text-[10px] font-semibold text-blue-500">
          {project.images.length}{" "}
          {project.images.length === 1 ? "IMAGE" : "IMAGES"}
        </span>
      </div>

      {project.images.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {project.images.map((src, index) => (
            <button
              key={`${src}-${index}`}
              type="button"
              onClick={() => setSelectedImage(src)}
              className="group relative aspect-video overflow-hidden rounded-2xl border border-gray-200/70 bg-gray-100 text-left dark:border-white/10 dark:bg-white/5"
              aria-label={`View project image ${index + 1}`}
            >
              <Image
                src={src}
                alt={`${project.title} screenshot ${index + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />

              <span className="absolute bottom-3 left-3 rounded-lg border border-white/20 bg-black/50 px-2.5 py-1 text-[10px] font-semibold text-white opacity-0 backdrop-blur-xl transition-opacity group-hover:opacity-100">
                View image
              </span>
            </button>
          ))}
        </div>
      ) : (
        <ProjectImagePlaceholder />
      )}

      {/* Full-screen image preview */}

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-5 backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image preview"
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X size={20} />
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(event) => event.stopPropagation()}
              className="relative h-[75vh] w-full max-w-5xl"
            >
              <Image
                src={selectedImage}
                alt={`${project.title} enlarged screenshot`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================
// GITHUB REPOSITORY SECTION
//
// GitHub is displayed only for:
// - Personal projects
// - Academic projects
//
// Hidden for:
// - Freelance projects
// - Professional projects
// ============================================================

function GitHubRepositorySection({
  project,
}: {
  project: Project;
}) {
  const showGitHub =
    project.category === "Personal" ||
    project.category === "Academic";

  if (!showGitHub) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="relative overflow-hidden rounded-3xl border border-gray-200/70 bg-white/50 p-7 backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]"
    >
      {/* Background atmosphere */}

      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-500/[0.08] blur-[80px]" />

      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        {/* Repository information */}

        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-500">
            <Code2 size={26} />
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-500">
              Source Code
            </span>

            <h4 className="mt-2 text-xl font-bold text-gray-900 dark:text-white">
              GitHub Repository
            </h4>

            <p className="mt-2 max-w-lg text-sm leading-6 text-gray-500 dark:text-gray-400">
              Explore the source code, implementation and technical
              structure behind this project.
            </p>
          </div>
        </div>

        {/* GitHub button */}

        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-500 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-600 hover:shadow-blue-500/30"
          >
            <Code2 size={16} />
            View on GitHub
            <ExternalLink size={13} />
          </a>
        ) : (
          <div className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-dashed border-gray-300 px-5 py-3 text-xs font-semibold text-gray-400 dark:border-white/20">
            <Code2 size={15} />
            Repository link coming soon
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ============================================================
// PROJECT TIMELINE ITEM
// ============================================================

function TimelineItem({
  project,
  index,
  selected,
  onSelect,
  reducedMotion,
  isLast,
}: {
  project: Project;
  index: number;
  selected: boolean;
  onSelect: () => void;
  reducedMotion: boolean;
  isLast: boolean;
}) {
  const Icon = project.icon;

  return (
    <motion.button
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeIn}
      transition={{
        duration: reducedMotion ? 0 : 0.5,
        delay: reducedMotion ? 0 : index * 0.06,
      }}
      onClick={onSelect}
      className="group relative flex w-full gap-5 text-left"
    >
      <div className="relative flex w-10 shrink-0 flex-col items-center">
        <div
          className={`z-10 flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
            selected
              ? "border-blue-400 bg-blue-500 text-white shadow-lg shadow-blue-500/30"
              : "border-gray-300 bg-white text-gray-500 group-hover:border-blue-400 dark:border-white/20 dark:bg-white/5 dark:text-gray-400"
          }`}
        >
          <Icon size={17} />
        </div>

        {!isLast && (
          <div className="absolute top-10 h-full min-h-20 w-px bg-gradient-to-b from-blue-500/50 to-transparent" />
        )}
      </div>

      <div
        className={`mb-7 flex-1 rounded-2xl border p-4 transition-all duration-300 ${
          selected
            ? "border-blue-400/40 bg-blue-500/5 shadow-lg shadow-blue-500/5"
            : "border-gray-200/70 bg-white/40 hover:border-blue-400/30 dark:border-white/10 dark:bg-white/[0.03]"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold text-blue-500">
            {project.period}
          </span>

          <StatusIndicator status={project.status} />
        </div>

        <h4 className="mt-3 text-base font-bold text-gray-900 dark:text-white">
          {project.title}
        </h4>

        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          {project.subtitle}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-[11px] text-gray-500 dark:text-gray-400">
            {project.category}
          </span>

          <span className="flex items-center gap-1 text-xs font-semibold text-blue-500 transition-transform group-hover:translate-x-1">
            Explore
            <ChevronRight size={14} />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

// ============================================================
// EMPTY CATEGORY STATE
// ============================================================

function EmptyProjectsState({
  category,
}: {
  category: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex min-h-[380px] flex-col items-center justify-center rounded-3xl border border-gray-200/70 bg-white/40 px-6 py-12 text-center backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]"
    >
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-500">
        <FolderGit2 size={30} />
      </div>

      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
        No {category} Projects Yet
      </h3>

      <p className="mt-3 max-w-md text-sm leading-7 text-gray-500 dark:text-gray-400">
        Projects in this category will appear here as they become
        available. Explore the other categories to discover my
        existing work.
      </p>
    </motion.div>
  );
}

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function Projects() {
  const reducedMotion = useReducedMotion() ?? false;

  const [category, setCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);

  // ----------------------------------------------------------
  // FILTER PROJECTS
  // ----------------------------------------------------------

  const filteredProjects = useMemo(() => {
    return projects.filter(
      (project) =>
        category === "All" || project.category === category
    );
  }, [category]);

  const safeActiveIndex =
    filteredProjects.length > 0
      ? Math.min(activeIndex, filteredProjects.length - 1)
      : 0;

  const currentProject = filteredProjects[safeActiveIndex];

  // ----------------------------------------------------------
  // RESET CAROUSEL ON CATEGORY CHANGE
  // ----------------------------------------------------------

  useEffect(() => {
    setActiveIndex(0);
  }, [category]);

  // ----------------------------------------------------------
  // CAROUSEL NAVIGATION
  // ----------------------------------------------------------

  const nextProject = useCallback(() => {
    setActiveIndex((previous) => {
      if (filteredProjects.length === 0) return 0;

      return (previous + 1) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

  const previousProject = useCallback(() => {
    setActiveIndex((previous) => {
      if (filteredProjects.length === 0) return 0;

      return (
        (previous - 1 + filteredProjects.length) %
        filteredProjects.length
      );
    });
  }, [filteredProjects.length]);

  const selectProject = (index: number) => {
    if (index >= 0 && index < filteredProjects.length) {
      setActiveIndex(index);
    }
  };

  // ----------------------------------------------------------
  // KEYBOARD NAVIGATION
  // ----------------------------------------------------------

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;

      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (isTyping || filteredProjects.length === 0) return;

      if (event.key === "ArrowRight") nextProject();
      if (event.key === "ArrowLeft") previousProject();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    nextProject,
    previousProject,
    filteredProjects.length,
  ]);

  // ----------------------------------------------------------
  // SPATIAL POSITION CALCULATION
  // ----------------------------------------------------------

  const getPosition = (index: number) => {
    const total = filteredProjects.length;

    if (total === 0) return 0;

    let position = index - safeActiveIndex;

    if (position > total / 2) position -= total;
    if (position < -total / 2) position += total;

    return position;
  };

  // ----------------------------------------------------------
  // PROJECT STATISTICS
  // ----------------------------------------------------------

  const activeCount = projects.filter(
    (project) => project.status === "active"
  ).length;

  const completedCount = projects.filter(
    (project) => project.status === "completed"
  ).length;

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <section
      id="projects"
      className="relative overflow-hidden py-28"
    >
      {/* SECTION ATMOSPHERE */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[10%] top-[15%] h-72 w-72 rounded-full bg-blue-500/[0.07] blur-[110px]" />

        <div className="absolute right-[5%] top-[35%] h-80 w-80 rounded-full bg-violet-500/[0.07] blur-[120px]" />

        <div className="absolute bottom-[5%] left-[40%] h-72 w-72 rounded-full bg-cyan-500/[0.05] blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* SECTION HEADER */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-2">
            <Sparkles size={14} className="text-blue-500" />

            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-500">
              My Work & Creations
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            Projects That

            <span className="block bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 bg-clip-text text-transparent">
              Bring Ideas to Life.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base dark:text-gray-400">
            A collection of personal explorations, academic
            achievements and professional development experiences
            — showcasing my journey through software engineering.
          </p>
        </motion.div>

        {/* PROJECT STATISTICS */}

        <div className="mb-12 grid grid-cols-3 gap-3 sm:gap-5">
          {[
            {
              label: "Total Projects",
              value: projects.length,
              icon: FolderGit2,
            },
            {
              label: "Active",
              value: activeCount,
              icon: Rocket,
            },
            {
              label: "Completed",
              value: completedCount,
              icon: Check,
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-gray-200/70 bg-white/50 p-4 text-center backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]"
              >
                <Icon
                  size={19}
                  className="mx-auto mb-3 text-blue-500"
                />

                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>

                <p className="mt-1 text-[10px] font-medium text-gray-500 sm:text-xs dark:text-gray-400">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* CATEGORY FILTERS */}

        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {categories.map((item) => {
            const Icon = item.icon;
            const isSelected = category === item.value;

            return (
              <button
                key={item.value}
                onClick={() => setCategory(item.value)}
                aria-pressed={isSelected}
                className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-300 ${
                  isSelected
                    ? "border-blue-500 bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                    : "border-gray-200 bg-white/50 text-gray-600 hover:border-blue-400 hover:text-blue-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300"
                }`}
              >
                <Icon size={14} />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* PROJECT CONTENT */}

        {filteredProjects.length > 0 ? (
          <>
            {/* SPATIAL PROJECT CAROUSEL */}

            <div className="relative mb-20">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Layers3
                      size={18}
                      className="text-blue-500"
                    />

                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      Featured Projects
                    </h3>
                  </div>

                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    Explore my work in a spatial experience
                  </p>
                </div>

                <div className="hidden items-center gap-2 sm:flex">
                  <button
                    onClick={previousProject}
                    aria-label="Previous project"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white/60 text-gray-600 transition-all hover:border-blue-500 hover:text-blue-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  >
                    <ArrowLeft size={17} />
                  </button>

                  <button
                    onClick={nextProject}
                    aria-label="Next project"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white/60 text-gray-600 transition-all hover:border-blue-500 hover:text-blue-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  >
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>

              {/* Carousel stage */}

              <div
                className="relative h-[540px] overflow-hidden"
                style={{
                  perspective: "1400px",
                  transformStyle: "preserve-3d",
                }}
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, index) => {
                    const position = getPosition(index);

                    if (Math.abs(position) > 2) return null;

                    return (
                      <ProjectCard
                        key={`${category}-${project.id}`}
                        project={project}
                        position={position}
                        onClick={() => selectProject(index)}
                        reducedMotion={reducedMotion}
                      />
                    );
                  })}
                </AnimatePresence>
              </div>

              {/* Carousel navigation */}

              <div className="mt-3 flex flex-col items-center justify-center gap-5">
                <div className="flex items-center gap-2">
                  {filteredProjects.map((project, index) => (
                    <button
                      key={project.id}
                      onClick={() => selectProject(index)}
                      aria-label={`Go to ${project.title}`}
                      aria-current={
                        safeActiveIndex === index
                          ? "true"
                          : undefined
                      }
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        safeActiveIndex === index
                          ? "w-9 bg-blue-500"
                          : "w-2 bg-gray-300 hover:bg-blue-400 dark:bg-white/20"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-5">
                  <button
                    onClick={previousProject}
                    className="flex items-center gap-2 text-xs font-semibold text-gray-500 transition-colors hover:text-blue-500 sm:hidden"
                  >
                    <ArrowLeft size={15} />
                    Previous
                  </button>

                  <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                    {String(safeActiveIndex + 1).padStart(2, "0")}

                    <span className="mx-2 text-gray-300 dark:text-gray-600">
                      /
                    </span>

                    {String(filteredProjects.length).padStart(2, "0")}
                  </span>

                  <button
                    onClick={nextProject}
                    className="flex items-center gap-2 text-xs font-semibold text-gray-500 transition-colors hover:text-blue-500 sm:hidden"
                  >
                    Next
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>

            {/* SELECTED PROJECT DETAILS */}

            {currentProject && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProject.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="mb-24 space-y-6"
                >
                  {/* PROJECT OVERVIEW AND TECHNOLOGIES */}

                  <div className="grid gap-6 lg:grid-cols-2">
                    {/* Project overview */}

                    <div className="rounded-3xl border border-gray-200/70 bg-white/50 p-7 backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
                      <div className="mb-5 flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-[0.15em] text-blue-500">
                          Project Overview
                        </span>

                        <StatusIndicator
                          status={currentProject.status}
                        />
                      </div>

                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {currentProject.title}
                      </h3>

                      <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-300">
                        {currentProject.description}
                      </p>

                      <div className="mt-7 grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
                            My Role
                          </p>

                          <p className="mt-2 text-xs font-semibold text-gray-800 dark:text-gray-200">
                            {currentProject.role}
                          </p>
                        </div>

                        <div>
                          <p className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
                            Timeline
                          </p>

                          <p className="mt-2 text-xs font-semibold text-gray-800 dark:text-gray-200">
                            {currentProject.period}
                          </p>
                        </div>
                      </div>

                      {/* Live Preview */}

                      {currentProject.live && (
                        <div className="mt-7">
                          <a
                            href={currentProject.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3 text-xs font-semibold text-white transition-all hover:bg-blue-600"
                          >
                            <ExternalLink size={15} />
                            Live Preview
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Technologies and highlights */}

                    <div className="rounded-3xl border border-gray-200/70 bg-white/50 p-7 backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
                      <div className="flex items-center gap-2">
                        <Code2
                          size={18}
                          className="text-blue-500"
                        />

                        <h4 className="font-bold text-gray-900 dark:text-white">
                          Technologies & Highlights
                        </h4>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {currentProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-xl border border-blue-500/10 bg-blue-500/5 px-3 py-2 text-xs font-medium text-gray-700 dark:text-gray-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 space-y-3">
                        {currentProject.highlights.map(
                          (highlight) => (
                            <div
                              key={highlight}
                              className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300"
                            >
                              <Check
                                size={16}
                                className="shrink-0 text-emerald-500"
                              />

                              {highlight}
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  {/* SEPARATE GITHUB REPOSITORY SECTION */}

                  <GitHubRepositorySection
                    project={currentProject}
                  />

                  {/* PROJECT IMAGE GALLERY */}

                  <ProjectGallery project={currentProject} />
                </motion.div>
              </AnimatePresence>
            )}

            {/* PROJECT DEVELOPMENT TIMELINE */}

            <div className="relative">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="mb-12 text-center"
              >
                <div className="mb-4 inline-flex items-center gap-2 text-blue-500">
                  <CalendarDays size={18} />

                  <span className="text-xs font-bold uppercase tracking-[0.2em]">
                    Development Journey
                  </span>
                </div>

                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Project Timeline
                </h3>

                <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-gray-500 dark:text-gray-400">
                  A chronological view of my projects, from
                  academic development to professional and
                  personal creations.
                </p>
              </motion.div>

              <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr]">
                {/* Timeline */}

                <div className="relative">
                  {filteredProjects.map((project, index) => (
                    <TimelineItem
                      key={project.id}
                      project={project}
                      index={index}
                      selected={currentProject?.id === project.id}
                      onSelect={() => selectProject(index)}
                      reducedMotion={reducedMotion}
                      isLast={
                        index === filteredProjects.length - 1
                      }
                    />
                  ))}
                </div>

                {/* Timeline summary */}

                <div className="lg:sticky lg:top-28 lg:h-fit">
                  <div className="relative overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 via-violet-500/5 to-cyan-500/10 p-7 backdrop-blur-2xl">
                    <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-500/10 blur-[80px]" />

                    <div className="relative">
                      <div className="flex items-center gap-2 text-blue-500">
                        <Clock3 size={18} />

                        <span className="text-xs font-bold uppercase tracking-[0.15em]">
                          Project Overview
                        </span>
                      </div>

                      <h4 className="mt-5 text-2xl font-bold text-gray-900 dark:text-white">
                        Building. Learning.

                        <span className="block text-blue-500">
                          Continuously Growing.
                        </span>
                      </h4>

                      <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-300">
                        Every project represents an opportunity
                        to explore new technologies, solve
                        meaningful problems and strengthen my
                        software engineering capabilities.
                      </p>

                      <div className="mt-8 space-y-5">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-300">
                            Total Projects
                          </span>

                          <span className="font-bold text-gray-900 dark:text-white">
                            {projects.length}
                          </span>
                        </div>

                        <div className="h-px bg-gray-300/50 dark:bg-white/10" />

                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                            Currently Active
                          </span>

                          <span className="font-bold text-emerald-500">
                            {activeCount}
                          </span>
                        </div>

                        <div className="h-px bg-gray-300/50 dark:bg-white/10" />

                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                            <Check
                              size={15}
                              className="text-blue-500"
                            />
                            Completed
                          </span>

                          <span className="font-bold text-blue-500">
                            {completedCount}
                          </span>
                        </div>
                      </div>

                      <div className="mt-9 rounded-2xl border border-white/20 bg-white/40 p-4 dark:bg-white/5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                            <Rocket size={19} />
                          </div>

                          <div>
                            <p className="text-xs font-bold text-gray-900 dark:text-white">
                              Always Exploring
                            </p>

                            <p className="mt-1 text-[10px] text-gray-500 dark:text-gray-400">
                              More ideas. More possibilities.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <EmptyProjectsState category={category} />
        )}
      </div>
    </section>
  );
}