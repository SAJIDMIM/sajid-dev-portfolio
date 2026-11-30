// ============================================================
// SAJID.DEV - PORTFOLIO HOMEPAGE
// Next.js App Router
// ============================================================

import Hero from "@/components/layout/Hero";


// ============================================================
// HOME PAGE
// ============================================================

export default function Home() {
  return (
    <main className="relative isolate min-h-screen">

      {/* LIQUID GLASS BACKGROUND */}

      

      {/* HERO SECTION */}

      <Hero />

      {/* NEXT SECTIONS */}

      <section id="about">
        {/* About component */}
      </section>

      <section id="projects">
        {/* Projects component */}
      </section>

    </main>
  );
}