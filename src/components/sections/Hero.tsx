import { ArrowDown, Github, Linkedin } from "lucide-react";
import { personalInfo, stats } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Typewriter } from "@/components/ui/Typewriter";
import heroBg from "@/assets/hero-bg.jpg";

export const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger animations after mount
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const container = document.querySelector('.snap-y');

    const handleScroll = () => {
      const scrollTop = container ? container.scrollTop : window.scrollY;
      setScrollY(scrollTop);
    };

    const target = container || window;
    target.addEventListener("scroll", handleScroll, { passive: true });
    return () => target.removeEventListener("scroll", handleScroll);
  }, []);

  const parallaxOffset = scrollY * 0.4;

  return (
    <section className="relative min-h-screen flex flex-col pt-20 overflow-hidden geo-grid">
      {/* Hero background image with parallax */}
      <div
        className="absolute inset-0 z-0 will-change-transform"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          opacity: 0.5,
          transform: `translateY(${parallaxOffset}px) scale(1.1)`,
        }}
      />

      {/* Layered gradient overlays for depth */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/30 via-background/70 to-background" />
      
      {/* Mesh gradient effect */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse at 25% 30%, hsla(355, 85%, 55%, 0.12) 0%, transparent 45%),
            radial-gradient(ellipse at 75% 70%, hsla(175, 75%, 45%, 0.08) 0%, transparent 45%)
          `,
        }}
      />

      {/* Diagonal accent lines */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-30"
        style={{
          background: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 80px,
            hsla(355, 85%, 55%, 0.02) 80px,
            hsla(355, 85%, 55%, 0.02) 81px
          )`,
        }}
      />

      {/* Main content - centered */}
      <div className="flex-1 flex items-center justify-center relative z-10">
        <div className="section-container">
          <div className="max-w-5xl mx-auto text-center">
            {/* Status badge */}
            <div 
              className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-primary/40 bg-primary/5 mb-10 backdrop-blur-sm ${isLoaded ? 'reveal-scale' : 'opacity-0'}`}
              style={{ animationDelay: '0.1s' }}
            >
              <span className="w-2 h-2 rounded-full bg-primary pulse-live" />
              <span className="text-sm font-medium text-foreground tracking-wide">
                Open to Opportunities
              </span>
            </div>

            {/* Main headline - Clash Display */}
            <h1 className="font-clash text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[11rem] font-semibold mb-6 tracking-tight leading-[0.85] overflow-hidden">
              <span 
                className={`block ${isLoaded ? 'reveal-up' : 'opacity-0'}`}
                style={{ animationDelay: '0.2s' }}
              >
                <span className="text-foreground">{personalInfo.name.split(' ')[0]}</span>
              </span>
              <span 
                className={`block ${isLoaded ? 'reveal-up' : 'opacity-0'}`}
                style={{ animationDelay: '0.35s' }}
              >
                <span className="text-gradient-accent">{personalInfo.name.split(' ').slice(1).join(' ')}</span>
              </span>
            </h1>

            {/* Tagline - typewriter effect */}
            <div 
              className={`${isLoaded ? 'reveal-up' : 'opacity-0'}`}
              style={{ animationDelay: '0.5s' }}
            >
              <p className="font-mono text-sm md:text-base text-muted-foreground tracking-[0.3em] uppercase mb-4 h-6">
                <Typewriter
                  words={["Build · Ship · Iterate", "AI · ML · Deep Learning", "Code · Create · Innovate"]}
                  typingSpeed={80}
                  deletingSpeed={40}
                  pauseDuration={3000}
                />
              </p>
            </div>

            {/* Subtitle */}
            <p 
              className={`text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-cabinet ${isLoaded ? 'reveal-up' : 'opacity-0'}`}
              style={{ animationDelay: '0.65s' }}
            >
              {personalInfo.title}
            </p>

            {/* CTAs */}
            <div 
              className={`flex flex-wrap items-center justify-center gap-4 ${isLoaded ? 'reveal-up' : 'opacity-0'}`}
              style={{ animationDelay: '0.8s' }}
            >
              <Button
                asChild
                size="lg"
                className="font-medium rounded bg-primary text-primary-foreground hover:bg-primary/90 px-10 h-14 tracking-wide text-base hover:shadow-[0_0_40px_-5px_hsl(var(--primary)/0.5)] transition-all duration-300"
              >
                <a href="#projects">
                  View Projects
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-medium rounded border-border bg-transparent text-foreground hover:border-secondary hover:text-secondary px-10 h-14 tracking-wide text-base hover:shadow-[0_0_30px_-5px_hsl(var(--secondary)/0.3)] transition-all duration-300"
              >
                <a href="#about">
                  About Me
                </a>
              </Button>
            </div>

            {/* Stats row */}
            <div 
              className={`flex flex-wrap items-center justify-center gap-10 md:gap-16 mt-20 ${isLoaded ? 'reveal-up' : 'opacity-0'}`}
              style={{ animationDelay: '0.95s' }}
            >
              <div className="text-center group">
                <div className="font-clash text-5xl md:text-6xl font-semibold text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
                  {stats.repositories}
                </div>
                <div className="text-xs text-muted-foreground font-mono uppercase tracking-[0.2em] mt-2">
                  Repositories
                </div>
              </div>
              <div className="w-px h-14 bg-gradient-to-b from-transparent via-border to-transparent" />
              <div className="text-center group">
                <div className="font-clash text-5xl md:text-6xl font-semibold text-foreground tracking-tight group-hover:text-secondary transition-colors duration-300">
                  {stats.cgpa}
                </div>
                <div className="text-xs text-muted-foreground font-mono uppercase tracking-[0.2em] mt-2">
                  CGPA
                </div>
              </div>
              <div className="w-px h-14 bg-gradient-to-b from-transparent via-border to-transparent" />
              <div className="text-center group">
                <div className="font-clash text-5xl md:text-6xl font-semibold text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
                  {stats.hackathons}
                </div>
                <div className="text-xs text-muted-foreground font-mono uppercase tracking-[0.2em] mt-2">
                  Hackathons
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar - scroll indicator left, social right */}
      <div 
        className={`relative z-10 pb-10 ${isLoaded ? 'reveal-up' : 'opacity-0'}`}
        style={{ animationDelay: '1.1s' }}
      >
        <div className="section-container">
          <div className="flex items-center justify-between">
            {/* Scroll Indicator */}
            <a
              href="#about"
              className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors duration-300 group"
            >
              <div className="w-12 h-12 rounded border border-border flex items-center justify-center group-hover:border-primary group-hover:bg-primary/5 transition-all duration-300">
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </div>
              <span className="text-xs font-mono tracking-[0.2em] uppercase hidden sm:block">
                Scroll
              </span>
            </a>

            {/* Social links */}
            <div className="flex items-center gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:bg-primary/5 transition-all duration-300"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-secondary hover:border-secondary hover:bg-secondary/5 transition-all duration-300"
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