import { useState } from "react";
import { NeuralGrid } from "@/components/ui/NeuralGrid";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Extracurriculars } from "@/components/sections/Extracurriculars";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Certifications } from "@/components/sections/Certifications";
import { Achievements } from "@/components/sections/Achievements";
import { Blog } from "@/components/sections/Blog";
import { Contact } from "@/components/sections/Contact";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { BackToTop } from "@/components/ui/BackToTop";
import { SplashScreen } from "@/components/ui/SplashScreen";
import { FloatingDock } from "@/components/ui/FloatingDock";
import { useKeyboardNavigation } from "@/hooks/useKeyboardNavigation";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Enable keyboard navigation without snap-locking
  useKeyboardNavigation();

  return (
    <div className="relative min-h-screen w-full bg-background overflow-x-hidden selection:bg-primary/30">
      {/* Splash overlays the page while assets settle; content stays in the DOM
          underneath so crawlers and assistive tech can always reach it. */}
      {isLoading && <SplashScreen onComplete={() => setIsLoading(false)} />}
      {/* Animated Neural Grid Background */}
      <NeuralGrid />

      {/* Top Navigation */}
      <Navbar />

      {/* Scroll Progress Indicator - Desktop */}
      <div className="hidden lg:block">
        <ScrollProgress />
      </div>

      {/* Back to Top Button */}
      <BackToTop />

      {/* Floating Dock Navigation - Desktop */}
      <FloatingDock />

      {/* Main Content Container - Natural smooth scrolling without snap-locking */}
      <main className="relative z-10 w-full">
        <Hero />

        <ScrollReveal delay={0.05} duration={0.3}>
          <About />
        </ScrollReveal>

        <ScrollReveal direction="left" delay={0.05} duration={0.3}>
          <Experience />
        </ScrollReveal>

        <ScrollReveal direction="right" delay={0.05} duration={0.3}>
          <Extracurriculars />
        </ScrollReveal>

        <Projects />

        <ScrollReveal delay={0.05} duration={0.3}>
          <Skills />
        </ScrollReveal>

        <ScrollReveal direction="left" delay={0.05} duration={0.3}>
          <Certifications />
        </ScrollReveal>

        <ScrollReveal direction="right" delay={0.05} duration={0.3}>
          <Achievements />
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.05} duration={0.3}>
          <Blog />
        </ScrollReveal>

        <ScrollReveal delay={0.05} duration={0.3}>
          <Contact />
        </ScrollReveal>

        {/* Footer */}
        <section>
          <Footer />
        </section>
      </main>
    </div>
  );
};

export default Index;
