import { ArrowDown, Github, Linkedin, FileText } from "lucide-react";
import { personalInfo, stats } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      {/* Gradient overlays */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/50 mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-accent pulse-live" />
            <span className="text-sm font-mono text-muted-foreground">
              Seeking ML Dev Roles
            </span>
          </div>

          {/* Name & Title */}
          <h1 className="font-space font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-6 animate-fade-in stagger-1">
            <span className="text-foreground">Nikhil</span>{" "}
            <span className="text-gradient-primary">Pise</span>
          </h1>

          {/* Animated Line */}
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6 animate-fade-in stagger-2" />

          {/* Subtitle */}
          <p className="font-space text-xl sm:text-2xl md:text-3xl text-muted-foreground mb-8 animate-fade-in stagger-2">
            Machine Learning{" "}
            <span className="text-primary">•</span>{" "}
            AI Agent Builder{" "}
            <span className="text-primary">•</span>{" "}
            MCP Developer
          </p>

          {/* Description */}
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in stagger-3">
            {personalInfo.tagline}
          </p>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 mb-10 animate-fade-in stagger-4">
            <div className="text-center">
              <div className="font-space font-bold text-3xl text-foreground">
                {stats.repositories}
              </div>
              <div className="text-sm text-muted-foreground font-mono">
                Repositories
              </div>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <div className="font-space font-bold text-3xl text-foreground">
                {stats.cgpa}
              </div>
              <div className="text-sm text-muted-foreground font-mono">
                CGPA
              </div>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <div className="font-space font-bold text-3xl text-foreground">
                {stats.hackathons}
              </div>
              <div className="text-sm text-muted-foreground font-mono">
                Hackathons
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-in stagger-5">
            <Button
              asChild
              size="lg"
              className="font-mono bg-primary text-primary-foreground hover:bg-primary/90 glow-primary"
            >
              <a href="#projects">
                View Projects
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="font-mono border-border hover:border-primary hover:text-primary"
            >
              <a href={personalInfo.resume} target="_blank" rel="noopener noreferrer">
                <FileText className="w-4 h-4 mr-2" />
                Resume
              </a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-4 mt-8 animate-fade-in stagger-6">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-all duration-300 text-muted-foreground"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-all duration-300 text-muted-foreground"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-fade-in stagger-6">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
        >
          <span className="text-xs font-mono uppercase tracking-wider">
            Scroll
          </span>
          <ArrowDown className="w-4 h-4 animate-float" />
        </a>
      </div>
    </section>
  );
};
