import { Github, Linkedin, Heart, ArrowUp } from "lucide-react";
import { personalInfo } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 bg-gradient-to-b from-card/50 to-background">
      <div className="section-container py-10">
        {/* Top section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          {/* Logo & tagline */}
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="text-primary-foreground font-bebas text-xl">N</span>
            </div>
            <div>
              <p className="font-bebas text-lg text-foreground tracking-wide">{personalInfo.name.toUpperCase()}</p>
              <p className="text-xs text-muted-foreground">{personalInfo.title}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex items-center gap-6">
            <a 
              href={personalInfo.resume} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              Resume
            </a>
            <a 
              href="#projects" 
              className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              Projects
            </a>
            <a 
              href="#contact" 
              className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              Contact
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 hover:bg-muted/30 transition-all duration-200 hover:scale-105"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg border border-border/50 flex items-center justify-center text-muted-foreground hover:text-[#0077b5] hover:border-[#0077b5]/30 hover:bg-[#0077b5]/10 transition-all duration-200 hover:scale-105"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent mb-6" />

        {/* Bottom section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground flex items-center gap-1.5">
            © {currentYear} {personalInfo.name} · Built with 
            <Heart className="w-3.5 h-3.5 text-primary fill-primary animate-pulse" /> 
            & obsession
          </p>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="px-2 py-1 rounded bg-muted/30 font-mono">React</span>
            <span className="px-2 py-1 rounded bg-muted/30 font-mono">TypeScript</span>
            <span className="px-2 py-1 rounded bg-muted/30 font-mono">Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
};