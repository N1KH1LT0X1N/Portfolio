import { ArrowDown, Github, Linkedin, Sparkles, Triangle, Hexagon } from "lucide-react";
import { personalInfo, stats } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";
import { FloatingNode } from "@/components/ui/FloatingNode";
import heroBg from "@/assets/hero-bg.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col pt-20 overflow-hidden">
      {/* Hero background image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.7,
        }}
      />
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />

      {/* Additional gradient glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Main center glow enhancement */}
        <div 
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full opacity-40"
          style={{
            background: 'radial-gradient(ellipse at center, hsla(160, 25%, 40%, 0.4) 0%, transparent 60%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Floating nodes - like reference image */}
      <FloatingNode
        label="Machine Learning"
        value="9.235 CGPA"
        position={{ top: '18%', left: '8%' }}
        delay={0}
      />
      <FloatingNode
        label="AI Agents"
        value="6+ Projects"
        position={{ top: '22%', right: '10%' }}
        delay={1}
      />
      <FloatingNode
        label="MCP Servers"
        value="Production"
        position={{ bottom: '40%', left: '6%' }}
        delay={2}
      />
      <FloatingNode
        label="Open Source"
        value="26 Repos"
        position={{ bottom: '35%', right: '8%' }}
        delay={1.5}
      />

      {/* Decorative orbiting elements */}
      <div className="absolute top-[20%] left-[35%] hidden lg:block z-10">
        <Triangle className="w-4 h-4 text-foreground/20 animate-float" style={{ animationDelay: '0.5s' }} />
      </div>
      <div className="absolute top-[30%] right-[35%] hidden lg:block z-10">
        <div className="w-3 h-3 rounded-full border border-foreground/20 animate-float" style={{ animationDelay: '1s' }} />
      </div>
      <div className="absolute bottom-[45%] left-[25%] hidden lg:block z-10">
        <Hexagon className="w-5 h-5 text-foreground/15 animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Main content - centered */}
      <div className="flex-1 flex items-center justify-center relative z-10">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            {/* Spark badge - like reference */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-foreground/10 bg-background/40 backdrop-blur-md mb-8 animate-fade-in">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground/90">
                Unlock Your AI Potential
              </span>
              <span className="text-muted-foreground">→</span>
            </div>

            {/* Main headline - large and elegant */}
            <h1 className="font-space font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-6 animate-fade-in stagger-1 tracking-tight leading-[0.95]">
              <span className="text-foreground">Building the Future</span>
              <br />
              <span className="text-gradient-primary">with AI Agents</span>
            </h1>

            {/* Subtitle - muted and elegant */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in stagger-2 leading-relaxed">
              {personalInfo.description}
            </p>

            {/* CTAs - pill style buttons like reference */}
            <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-in stagger-3">
              <Button
                asChild
                size="lg"
                className="font-medium rounded-full bg-foreground text-background hover:bg-foreground/90 px-8 h-12"
              >
                <a href="#projects">
                  View Projects
                  <span className="ml-2">↗</span>
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-medium rounded-full border-foreground/20 bg-background/30 backdrop-blur-sm hover:border-foreground/40 hover:bg-background/50 px-8 h-12"
              >
                <a href="#about">
                  Discover More
                </a>
              </Button>
            </div>

            {/* Stats row - clean layout */}
            <div className="flex flex-wrap items-center justify-center gap-12 mt-16 animate-fade-in stagger-4">
              <div className="text-center">
                <div className="font-space font-bold text-3xl text-foreground">
                  {stats.repositories}
                </div>
                <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider mt-1">
                  Repositories
                </div>
              </div>
              <div className="w-px h-10 bg-foreground/10" />
              <div className="text-center">
                <div className="font-space font-bold text-3xl text-foreground">
                  {stats.cgpa}
                </div>
                <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider mt-1">
                  CGPA
                </div>
              </div>
              <div className="w-px h-10 bg-foreground/10" />
              <div className="text-center">
                <div className="font-space font-bold text-3xl text-foreground">
                  {stats.hackathons}
                </div>
                <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider mt-1">
                  Hackathons
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar - scroll indicator left, social right */}
      <div className="relative z-10 pb-8">
        <div className="section-container">
          <div className="flex items-center justify-between">
            {/* Scroll Indicator */}
            <a
              href="#about"
              className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
            >
              <div className="w-10 h-10 rounded-full border border-foreground/20 flex items-center justify-center group-hover:border-foreground/40 transition-colors backdrop-blur-sm bg-background/20">
                <ArrowDown className="w-4 h-4 animate-float" />
              </div>
              <span className="text-xs font-mono">
                <span className="text-foreground">01</span>/05 · Scroll down
              </span>
            </a>

            {/* Social links */}
            <div className="flex items-center gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
