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

const Index = () => {
  return (
    <div className="relative min-h-screen snap-y snap-mandatory overflow-y-auto h-screen scroll-smooth">
      {/* Animated Neural Grid Background */}
      <NeuralGrid />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-10">
        <section className="snap-start">
          <Hero />
        </section>
        <section className="snap-start">
          <About />
        </section>
        <section className="snap-start">
          <Experience />
        </section>
        <section className="snap-start">
          <Projects />
        </section>
        <section className="snap-start">
          <Skills />
        </section>
        <section className="snap-start">
          <Certifications />
        </section>
        <section className="snap-start">
          <Achievements />
        </section>
        <section className="snap-start">
          <Contact />
        </section>
      </main>

      {/* Footer */}
      <section className="snap-start">
        <Footer />
      </section>
    </div>
  );
};

export default Index;
