import { useState } from "react";
import { NeuralGrid } from "@/components/ui/NeuralGrid";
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
    <div className="relative min-h-screen w-full bg-background overflow-x-hidden selection:bg-primary/30">

      {/* Animated Neural Grid Background */}
      <NeuralGrid />

      {/* Navigation */}
      <Navbar />

      {/* Scroll Progress & Section Navigation - Hidden on mobile, visible on lg */}
      <div className="hidden lg:block">
        <ScrollProgress />
      </div>

      {/* Back to Top Button */}
      <BackToTop />

      {/* Floating Dock Navigation - Desktop only */}
      <FloatingDock />

      {/* Main Content Container 
          Mobile: Normal scroll, auto height
          Desktop: Snap scroll, screen height
      */}
      <main className="relative z-10 lg:h-screen lg:overflow-y-auto lg:snap-y lg:snap-mandatory scroll-smooth">
        <section id="home" className="min-h-[100dvh] lg:min-h-screen lg:snap-start flex flex-col">
          <Hero />
        </section>

        <section id="about" className="min-h-auto lg:min-h-screen lg:snap-start">
          <ScrollReveal delay={0.05} duration={0.25}>
            <About />
          </ScrollReveal>
        </section>

        <section id="blog" className="min-h-auto lg:min-h-screen lg:snap-start">
          <ScrollReveal direction="right" delay={0.05} duration={0.25}>
            <Blog />
          </ScrollReveal>
        </section>

        <section id="experience" className="min-h-auto lg:min-h-screen lg:snap-start">
          <ScrollReveal direction="left" delay={0.05} duration={0.25}>
            <Experience />
          </ScrollReveal>
        </section>

        <section id="projects" className="min-h-auto lg:min-h-screen lg:snap-start">
          <ScrollReveal direction="up" delay={0.05} duration={0.25}>
            <Projects />
          </ScrollReveal>
        </section>

        <section id="skills" className="min-h-auto lg:min-h-screen lg:snap-start">
          <ScrollReveal delay={0.05} duration={0.25}>
            <Skills />
          </ScrollReveal>
        </section>

        <section id="certifications" className="min-h-auto lg:min-h-screen lg:snap-start">
          <ScrollReveal direction="left" delay={0.05} duration={0.25}>
            <Certifications />
          </ScrollReveal>
        </section>

        <section id="achievements" className="min-h-auto lg:min-h-screen lg:snap-start">
          <ScrollReveal direction="right" delay={0.05} duration={0.25}>
            <Achievements />
          </ScrollReveal>
        </section>

        <section id="contact" className="min-h-auto lg:min-h-screen lg:snap-start">
          <ScrollReveal delay={0.05} duration={0.25}>
            <Contact />
          </ScrollReveal>
        </section>

        {/* Footer */}
        <section className="lg:snap-start">
          <ScrollReveal delay={0.02} duration={0.2}>
            <Footer />
          </ScrollReveal>
        </section>
      </main>
    </div>
  );
};

export default Index;
