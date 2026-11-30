// ============================================================
// 1. IMPORTS
// ============================================================

// React Types
import type { ReactNode } from "react";

// Next.js Metadata Configuration
import type { Metadata, Viewport } from "next";

// Google Fonts
import { Geist, Geist_Mono } from "next/font/google";

// Global Styles
import "./globals.css";

// Layout Components
import Navbar from "@/components/layout/Navbar";


// ============================================================
// 2. GOOGLE FONT CONFIGURATION
// ============================================================

// Geist Sans - Main website typography
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

// Geist Mono - Code and technical typography
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});


// ============================================================
// 3. WEBSITE VIEWPORT CONFIGURATION
// ============================================================

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: "#F5F8FF",
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: "#060914",
    },
  ],
};


// ============================================================
// 4. WEBSITE SEO METADATA
// ============================================================

export const metadata: Metadata = {

  // Website application name
  applicationName: "Sajid.dev",

  // Default website title
  title: {
    default: "Mohomed Sajid | Software Engineer",
    template: "%s | Sajid.dev",
  },

  // Website description
  description:
    "Mohomed Sajid is a Software Engineer specializing in Full-Stack Development, Mobile Applications, and modern software solutions.",

  // Search engine keywords
  keywords: [
    "Mohomed Sajid",
    "Sajid.dev",
    "Software Engineer",
    "Full Stack Developer",
    "Mobile Application Developer",
    "Next.js Developer",
    "React Developer",
    "MERN Stack Developer",
    "Web Developer",
    "Software Development",
  ],

  // Website author
  authors: [
    {
      name: "Mohomed Sajid",
    },
  ],

  // Website creator
  creator: "Mohomed Sajid",

  // Website publisher
  publisher: "Sajid.dev",

  // Website category
  category: "Technology",

  // Browser format detection
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  // Open Graph - Social Media Sharing
  openGraph: {
    title: "Mohomed Sajid | Software Engineer",
    description:
      "Explore my software engineering portfolio, projects, technical expertise, and development services.",
    siteName: "Sajid.dev",
    locale: "en_US",
    type: "website",
  },

  // Twitter / X Social Sharing
  twitter: {
    card: "summary_large_image",
    title: "Mohomed Sajid | Software Engineer",
    description:
      "Explore my software engineering portfolio, projects, technical expertise, and development services.",
  },

  // Search engine indexing
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

};


// ============================================================
// 5. ROOT LAYOUT COMPONENT
// ============================================================

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({
  children,
}: RootLayoutProps) {

  return (

    <html
      lang="en"
      suppressHydrationWarning
      className={`
        ${geistSans.variable}
        ${geistMono.variable}
        h-full
        antialiased
      `}
    >

      <body
        className="
          min-h-full
          flex
          flex-col
          bg-background
          text-foreground
          font-sans
        "
      >

        {/* ================================================
            GLOBAL NAVIGATION
            Available throughout the website
        ================================================ */}

        <Navbar />


        {/* ================================================
            MAIN WEBSITE CONTENT
            Individual pages render inside this section
        ================================================ */}

        <main className="relative flex-1">

          {children}

        </main>

      </body>

    </html>

  );

}