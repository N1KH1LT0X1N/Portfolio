import { useState } from "react";
import { NeuralGrid } from "@/components/ui/NeuralGrid";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Certifications } from "@/components/sections/Certifications";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { BackToTop } from "@/components/ui/BackToTop";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { SplashScreen } from "@/components/ui/SplashScreen";
import { useKeyboardNavigation } from "@/hooks/useKeyboardNavigation";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  
  // Enable keyboard navigation (arrow keys, Home, End)
  useKeyboardNavigation({ totalSections: 9 });

  if (isLoading) {
    return <SplashScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="relative min-h-screen snap-y snap-mandatory overflow-y-auto h-screen scroll-smooth">
      {/* Custom Cursor */}
      <CustomCursor />

      {/* Animated Neural Grid Background */}
      <NeuralGrid />

      {/* Navigation */}
      <Navbar />

      {/* Scroll Progress & Section Navigation */}
      <ScrollProgress />

      {/* Back to Top Button */}
      <BackToTop />

      {/* Main Content */}
      <main className="relative z-10">
        <section className="snap-start">
          <Hero />
        </section>
        <section className="snap-start">
          <ScrollReveal>
            <About />
          </ScrollReveal>
        </section>
        <section className="snap-start">
          <ScrollReveal direction="left">
            <Experience />
          </ScrollReveal>
        </section>
        <section className="snap-start">
          <ScrollReveal direction="right">
            <Projects />
          </ScrollReveal>
        </section>
        <section className="snap-start">
          <ScrollReveal>
            <Skills />
          </ScrollReveal>
        </section>
        <section className="snap-start">
          <ScrollReveal direction="left">
            <Certifications />
          </ScrollReveal>
        </section>
        <section className="snap-start">
          <ScrollReveal direction="right">
            <Achievements />
          </ScrollReveal>
        </section>
        <section className="snap-start">
          <ScrollReveal>
            <Contact />
          </ScrollReveal>
        </section>
      </main>

      {/* Footer */}
      <section className="snap-start">
        <ScrollReveal>
          <Footer />
        </ScrollReveal>
      </section>
    </div>
  );
};

export default Index;
