import { useState } from "react";
import { motion } from "framer-motion";
import { NeuralGrid } from "@/components/ui/NeuralGrid";
import { SEO } from "@/components/ui/SEO";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Blog } from "@/components/sections/Blog";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Certifications } from "@/components/sections/Certifications";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { BackToTop } from "@/components/ui/BackToTop";
import { SplashScreen } from "@/components/ui/SplashScreen";
import { FloatingDock } from "@/components/ui/FloatingDock";
import { useKeyboardNavigation } from "@/hooks/useKeyboardNavigation";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Enable keyboard navigation (arrow keys, Home, End)
  useKeyboardNavigation({ totalSections: 10 });

  if (isLoading) {
    return <SplashScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative min-h-screen w-full bg-background overflow-x-hidden selection:bg-primary/30"
    >
      <SEO />

      {/* Animated Neural Grid Background */}
      <NeuralGrid />

      {/* Navigation */}
      <Navbar />

      {/* Scroll Progress & Section Navigation */}
      <ScrollProgress />

      {/* Back to Top Button */}
      <BackToTop />

      {/* Floating Dock Navigation - Desktop only */}
      <FloatingDock />

      {/* Main Content Container 
          Mobile: Normal scroll, auto height
          Desktop: Snap scroll, screen height
      */}
      <main className="relative z-10 lg:h-screen lg:overflow-y-auto lg:snap-y lg:snap-mandatory scroll-smooth">
        {/* 01 · HERO — Dramatic entrance, then breath */}
        <section id="home" className="min-h-[100dvh] lg:min-h-screen lg:snap-start flex flex-col">
          <Hero />
        </section>

        <SectionDivider number="01" />

        {/* 02 · ABOUT — Calm, establishing, warm amber glow */}
        <section id="about" className="min-h-[80vh] lg:min-h-screen lg:snap-start">
          <ScrollReveal delay={0.05} duration={0.35}>
            <About />
          </ScrollReveal>
        </section>

        <SectionDivider number="02" />

        {/* 03 · BLOG — Reflective, cool tones */}
        <section id="blog" className="min-h-[80vh] lg:min-h-screen lg:snap-start">
          <ScrollReveal direction="right" delay={0.05} duration={0.35}>
            <Blog />
          </ScrollReveal>
        </section>

        <SectionDivider number="03" />

        {/* 04 · EXPERIENCE — Tension building, tighter */}
        <section id="experience" className="min-h-[80vh] lg:min-h-screen lg:snap-start">
          <ScrollReveal direction="left" delay={0.05} duration={0.3}>
            <Experience />
          </ScrollReveal>
        </section>

        <SectionDivider number="04" />

        {/* 05 · PROJECTS — CLIMAX, max intensity */}
        <section id="projects" className="min-h-[80vh] lg:min-h-screen lg:snap-start">
          <ScrollReveal direction="up" delay={0.05} duration={0.3}>
            <Projects />
          </ScrollReveal>
        </section>

        <SectionDivider number="05" />

        {/* 06 · SKILLS — Controlled intensity, precision */}
        <section id="skills" className="min-h-[80vh] lg:min-h-screen lg:snap-start">
          <ScrollReveal delay={0.05} duration={0.35}>
            <Skills />
          </ScrollReveal>
        </section>

        <SectionDivider number="06" />

        {/* 07 · CERTIFICATIONS */}
        <section id="certifications" className="min-h-[80vh] lg:min-h-screen lg:snap-start">
          <ScrollReveal direction="left" delay={0.05} duration={0.35}>
            <Certifications />
          </ScrollReveal>
        </section>

        <SectionDivider number="07" />

        {/* 08 · ACHIEVEMENTS — TRIUMPH, amber/gold dominant */}
        <section id="achievements" className="min-h-[80vh] lg:min-h-screen lg:snap-start">
          <ScrollReveal direction="right" delay={0.05} duration={0.3}>
            <Achievements />
          </ScrollReveal>
        </section>

        <SectionDivider number="08" />

        {/* 09 · CONTACT — Resolution, quiet confidence */}
        <section id="contact" className="min-h-[80vh] lg:min-h-screen lg:snap-start">
          <ScrollReveal delay={0.05} duration={0.4}>
            <Contact />
          </ScrollReveal>
        </section>

        {/* Footer — End credits fade to black */}
        <section className="lg:snap-start">
          <ScrollReveal delay={0.02} duration={0.4}>
            <Footer />
          </ScrollReveal>
        </section>
      </main>
    </motion.div>
  );
};

export default Index;
