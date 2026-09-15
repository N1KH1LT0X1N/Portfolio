import { Github, Linkedin, Terminal, ArrowUp } from "lucide-react";
import { personalInfo, sections, footerSectionIds, type SectionDef } from "@/data/portfolio-data";

const footerLinks = footerSectionIds
  .map((id) => sections.find((s) => s.id === id))
  .filter((s): s is SectionDef => Boolean(s));

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border/50 bg-gradient-to-b from-card/30 to-background/90 backdrop-blur-sm">
      <div className="section-container py-12">
        {/* Top section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
          {/* Logo & tagline */}
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="text-primary-foreground font-bebas text-xl">N</span>
            </div>
            <div>
              <p className="font-bebas text-xl text-foreground tracking-wider">
                {personalInfo.name.toUpperCase()}
              </p>
              <p className="text-xs text-muted-foreground font-mono">{personalInfo.title}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {footerLinks.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
              >
                {section.label}
              </a>
            ))}
            <a
              href={personalInfo.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-primary hover:underline transition-colors font-semibold"
            >
              Resume ↗
            </a>
          </div>

          {/* Social Icons & Back to Top */}
          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg border border-border/60 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 hover:bg-muted/40 transition-all duration-200"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg border border-border/60 flex items-center justify-center text-muted-foreground hover:text-[#0077b5] hover:border-[#0077b5]/40 hover:bg-[#0077b5]/10 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.terminal}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg border border-border/60 flex items-center justify-center text-muted-foreground hover:text-emerald-400 hover:border-emerald-400/40 hover:bg-emerald-500/10 transition-all duration-200"
              aria-label="Terminal CLI View"
            >
              <Terminal className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-lg border border-border/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-200"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-border/40 mb-6" />

        {/* Bottom clean copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
          <p>© {currentYear} Nikhil Pravin Pise. All rights reserved.</p>
          <p className="text-muted-foreground/70">
            Mumbai, India · SVKM's DJSCE
          </p>
        </div>
      </div>
    </footer>
  );
};