import { ArrowDown, Github, Linkedin } from "lucide-react";
import { personalInfo, stats } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Typewriter } from "@/components/ui/Typewriter";
import { useTheme } from "next-themes";
import heroBg from "@/assets/hero-bg.jpg";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { TextReveal } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const { theme, resolvedTheme } = useTheme();
  const isDarkMode = theme === "dark" || resolvedTheme === "dark";

  useEffect(() => {
    const container = document.querySelector('main');

    const handleScroll = () => {
      // Use container scroll if available, fallback to window
      const scrollTop = container ? container.scrollTop : window.scrollY;
      setScrollY(scrollTop);
    };

    const target = container || window;
    target.addEventListener("scroll", handleScroll, { passive: true });
    return () => target.removeEventListener("scroll", handleScroll);
  }, []);

  // Parallax effect: background moves slower than scroll (0.5x speed)
  const parallaxOffset = scrollY * 0.4;

  return (
    <section className="relative min-h-screen flex flex-col pt-20 overflow-hidden">
      {/* Hero background image with parallax - BOTH MODES */}
      <div
        className="absolute inset-0 z-0 will-change-transform"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          opacity: isDarkMode ? 0.7 : 0.25,
          transform: `translateY(${parallaxOffset}px) scale(1.1)`,
          filter: isDarkMode ? 'none' : 'saturate(0.3) sepia(0.2) brightness(1.1)',
        }}
      />

      {/* Overlay for text readability - adjusted for theme */}
      <div className={`absolute inset-0 z-0 bg-gradient-to-b ${
        isDarkMode 
          ? "from-background/40 via-background/60 to-background" 
          : "from-background/10 via-background/30 to-background"
      }`} />

      {/* Whiplash vignette overlay - creates boxed-in cinematic feel */}
      <div
        className="absolute inset-0 pointer-events-none z-[1] will-change-transform"
        style={{
          background: isDarkMode 
            ? 'radial-gradient(ellipse at center, transparent 25%, hsla(0, 0%, 0%, 0.6) 100%)'
            : 'radial-gradient(ellipse at center, transparent 40%, hsla(0, 0%, 0%, 0.25) 100%)',
          transform: `translateY(${scrollY * 0.15}px)`,
        }}
      />

      {/* Subtle red accent glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-30 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(ellipse at center, hsla(350, 75%, 45%, 0.15) 0%, transparent 60%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Main content - centered */}
      <div className="flex-1 flex items-center justify-center relative z-10">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            {/* Status badge - minimal */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8 animate-snap-in backdrop-blur-sm heartbeat-double-pulse">
              <span className="w-2 h-2 rounded-full bg-primary heartbeat-pulse" />
              <span className="text-sm font-medium text-foreground/90 tracking-wide">
                Open to Opportunities
              </span>
            </div>

            {/* Main headline - with TextReveal */}
            <h1 className="font-bebas text-6xl sm:text-8xl md:text-9xl lg:text-8xl xl:text-9xl mb-6 tracking-wider leading-none overflow-hidden text-balance">
              <TextReveal 
                text={personalInfo.name.split(' ')[0].toUpperCase()}
                className="block text-foreground"
                staggerDelay={0.08}
              />
              <TextReveal 
                text={personalInfo.name.split(' ').slice(1).join(' ').toUpperCase()}
                className="block text-primary"
                staggerDelay={0.08}
              />
            </h1>

            {/* Tagline - typewriter effect with shimmer */}
            <p className="font-bebas text-lg md:text-xl text-muted-foreground tracking-[0.2em] mb-4 animate-snap-in stagger-2 h-8">
              <Typewriter
                words={["RELENTLESS · PRECISE · DRIVEN", "INNOVATOR · BUILDER · LEADER", "CODE · CREATE · CONQUER"]}
                typingSpeed={80}
                deletingSpeed={40}
                pauseDuration={3000}
              />
            </p>

            {/* Subtitle */}
            <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-8 animate-snap-in stagger-3">
              {personalInfo.title}
            </p>

            {/* CTAs - with MagneticButton effect */}
            <div className="flex flex-wrap items-center justify-center gap-4 animate-snap-in stagger-4">
              <MagneticButton strength={0.25}>
                <Button
                  asChild
                  size="lg"
                  className="font-medium rounded bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-12 tracking-wide hover:shadow-[0_0_30px_-5px_hsl(var(--primary)/0.5)] transition-all duration-200"
                >
                  <a href="#projects">
                    VIEW PROJECTS
                  </a>
                </Button>
              </MagneticButton>
              <MagneticButton strength={0.25}>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="font-medium rounded border-foreground/30 text-foreground hover:border-primary hover:text-primary px-8 h-12 tracking-wide hover:shadow-[0_0_20px_-5px_hsl(var(--primary)/0.3)] transition-all duration-200"
                >
                  <a href="#about">
                    ABOUT ME
                  </a>
                </Button>
              </MagneticButton>
            </div>

            {/* Stats row - with AnimatedCounter */}
            <div className="flex flex-wrap items-center justify-center gap-12 mt-16 animate-snap-in stagger-5">
              <div className="text-center">
                <div className="font-bebas text-4xl md:text-5xl text-foreground tracking-wide">
                  <AnimatedCounter value={stats.repositories} suffix="+" duration={2000} />
                </div>
                <div className="text-xs text-muted-foreground font-mono uppercase tracking-widest mt-1">
                  Repositories
                </div>
              </div>
              <div className="w-px h-12 bg-primary/30" />
              <div className="text-center">
                <div className="font-bebas text-4xl md:text-5xl text-foreground tracking-wide">
                  <AnimatedCounter value={stats.cgpa} decimals={2} duration={2000} />
                </div>
                <div className="text-xs text-muted-foreground font-mono uppercase tracking-widest mt-1">
                  CGPA
                </div>
              </div>
              <div className="w-px h-12 bg-primary/30" />
              <div className="text-center">
                <div className="font-bebas text-4xl md:text-5xl text-foreground tracking-wide">
                  <AnimatedCounter value={stats.hackathons} suffix="+" duration={2000} />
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
                <ArrowDown className="w-4 h-4 drumstick-tap" />
              </div>
              <span className="text-xs font-mono tracking-wider">
                SCROLL DOWN
              </span>
            </a>

            {/* Social links */}
            <div className="flex items-center gap-2">
              <MagneticButton strength={0.4}>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
              </MagneticButton>
              <MagneticButton strength={0.4}>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};