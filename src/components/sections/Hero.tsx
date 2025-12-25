import { ArrowDown, Github, Linkedin } from "lucide-react";
import { personalInfo, stats } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Typewriter } from "@/components/ui/Typewriter";
import heroBg from "@/assets/hero-bg.jpg";
import { FlowingWaves } from "@/components/ui/FlowingWaves";

export const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Parallax effect: background moves slower than scroll (0.5x speed)
  const parallaxOffset = scrollY * 0.4;

  return (
    <section className="relative min-h-screen flex flex-col pt-20 overflow-hidden">
      {/* Hero background image with parallax - MAIN SPOTLIGHT LIGHTS */}
      <div 
        className="absolute inset-0 z-0 will-change-transform"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          transform: `translateY(${parallaxOffset}px) scale(1.1)`,
        }}
      />
      
      {/* Animated God Rays / Light Beams */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        {/* Left spotlight ray */}
        <div 
          className="absolute top-0 left-[15%] w-[200px] h-[120%] opacity-[0.12]"
          style={{
            background: 'linear-gradient(180deg, hsla(40, 90%, 60%, 0.6) 0%, hsla(40, 80%, 50%, 0.2) 40%, transparent 80%)',
            transform: 'rotate(-15deg) translateY(-10%)',
            filter: 'blur(30px)',
            animation: 'pulse 4s ease-in-out infinite',
          }}
        />
        {/* Center-left ray */}
        <div 
          className="absolute top-0 left-[30%] w-[150px] h-[110%] opacity-[0.1]"
          style={{
            background: 'linear-gradient(180deg, hsla(45, 85%, 55%, 0.5) 0%, hsla(40, 70%, 45%, 0.15) 50%, transparent 85%)',
            transform: 'rotate(-8deg) translateY(-5%)',
            filter: 'blur(25px)',
            animation: 'pulse 5s ease-in-out infinite 0.5s',
          }}
        />
        {/* Center ray */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[180px] h-[100%] opacity-[0.08]"
          style={{
            background: 'linear-gradient(180deg, hsla(50, 80%, 60%, 0.4) 0%, hsla(45, 70%, 50%, 0.1) 60%, transparent 90%)',
            filter: 'blur(35px)',
            animation: 'pulse 6s ease-in-out infinite 1s',
          }}
        />
        {/* Center-right ray */}
        <div 
          className="absolute top-0 right-[30%] w-[150px] h-[110%] opacity-[0.1]"
          style={{
            background: 'linear-gradient(180deg, hsla(45, 85%, 55%, 0.5) 0%, hsla(40, 70%, 45%, 0.15) 50%, transparent 85%)',
            transform: 'rotate(8deg) translateY(-5%)',
            filter: 'blur(25px)',
            animation: 'pulse 5s ease-in-out infinite 1.5s',
          }}
        />
        {/* Right spotlight ray */}
        <div 
          className="absolute top-0 right-[15%] w-[200px] h-[120%] opacity-[0.12]"
          style={{
            background: 'linear-gradient(180deg, hsla(40, 90%, 60%, 0.6) 0%, hsla(40, 80%, 50%, 0.2) 40%, transparent 80%)',
            transform: 'rotate(15deg) translateY(-10%)',
            filter: 'blur(30px)',
            animation: 'pulse 4s ease-in-out infinite 2s',
          }}
        />
      </div>
      
      {/* Dark overlay - very subtle at top for text readability */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-transparent via-transparent to-background/70" />

      {/* Vignette effect (subtle) */}
      <div 
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 50%, hsla(0, 0%, 0%, 0.3) 100%)',
        }}
      />

      {/* Film grain overlay - cinematic texture */}
      <div 
        className="absolute inset-0 pointer-events-none z-20 opacity-[0.025] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Flowing Waves at bottom */}
      <FlowingWaves />

      {/* Main content - centered */}
      <div className="flex-1 flex items-center justify-center relative z-10">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            {/* Status badge - minimal */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8 animate-snap-in">
              <span className="w-2 h-2 rounded-full bg-primary pulse-live" />
              <span className="text-sm font-medium text-foreground/90 tracking-wide">
                Open to Opportunities
              </span>
            </div>

            {/* Main headline - MASSIVE condensed type */}
            <h1 className="font-bebas text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] mb-6 animate-snap-in stagger-1 tracking-wider leading-none">
              <span className="text-foreground">{personalInfo.name.split(' ')[0].toUpperCase()}</span>
              <br />
              <span className="text-primary">{personalInfo.name.split(' ').slice(1).join(' ').toUpperCase()}</span>
            </h1>

            {/* Tagline - typewriter effect */}
            <p className="font-bebas text-xl md:text-2xl text-muted-foreground tracking-[0.2em] mb-4 animate-snap-in stagger-2 h-8">
              <Typewriter 
                words={["RELENTLESS · PRECISE · DRIVEN", "INNOVATOR · BUILDER · LEADER", "CODE · CREATE · CONQUER"]}
                typingSpeed={80}
                deletingSpeed={40}
                pauseDuration={3000}
              />
            </p>

            {/* Subtitle */}
            <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-10 animate-snap-in stagger-3">
              {personalInfo.title}
            </p>

            {/* CTAs - stark contrast */}
            <div className="flex flex-wrap items-center justify-center gap-4 animate-snap-in stagger-4">
              <Button
                asChild
                size="lg"
                className="font-medium rounded bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-12 tracking-wide"
              >
                <a href="#projects">
                  VIEW PROJECTS
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-medium rounded border-foreground/30 text-foreground hover:border-primary hover:text-primary px-8 h-12 tracking-wide"
              >
                <a href="#about">
                  ABOUT ME
                </a>
              </Button>
            </div>

            {/* Stats row - minimal, bold */}
            <div className="flex flex-wrap items-center justify-center gap-12 mt-16 animate-snap-in stagger-5">
              <div className="text-center">
                <div className="font-bebas text-4xl md:text-5xl text-foreground tracking-wide">
                  {stats.repositories}
                </div>
                <div className="text-xs text-muted-foreground font-mono uppercase tracking-widest mt-1">
                  Repositories
                </div>
              </div>
              <div className="w-px h-12 bg-primary/30" />
              <div className="text-center">
                <div className="font-bebas text-4xl md:text-5xl text-foreground tracking-wide">
                  {stats.cgpa}
                </div>
                <div className="text-xs text-muted-foreground font-mono uppercase tracking-widest mt-1">
                  CGPA
                </div>
              </div>
              <div className="w-px h-12 bg-primary/30" />
              <div className="text-center">
                <div className="font-bebas text-4xl md:text-5xl text-foreground tracking-wide">
                  {stats.hackathons}
                </div>
                <div className="text-xs text-muted-foreground font-mono uppercase tracking-widest mt-1">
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
              className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
            >
              <div className="w-10 h-10 rounded border border-primary/30 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-colors">
                <ArrowDown className="w-4 h-4" />
              </div>
              <span className="text-xs font-mono tracking-wider">
                SCROLL DOWN
              </span>
            </a>

            {/* Social links */}
            <div className="flex items-center gap-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};