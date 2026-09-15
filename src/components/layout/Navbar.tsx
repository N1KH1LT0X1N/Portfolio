import { useState, useEffect } from "react";
import { Menu, X, Github, Linkedin, Mail, FileText, Terminal } from "lucide-react";
import { navLinks, personalInfo } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/ui/Magnetic";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 40);

      // Determine active section based on scroll position
      const sections = navLinks
        .map((link) => link.href.replace("#", ""))
        .filter(Boolean);

      for (const sectionId of [...sections].reverse()) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 250) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "py-3 bg-background/85 backdrop-blur-md border-b border-border/50 shadow-md"
          : "py-5 bg-transparent"
      )}
    >
      <div className="section-container">
        <nav className="flex items-center justify-between">
          {/* Logo - Name */}
          <Magnetic strength={0.2}>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#home");
              }}
              className="font-bebas text-2xl tracking-wider text-foreground hover:text-primary transition-colors"
            >
              NIKHIL PISE
            </a>
          </Magnetic>

          {/* Desktop Right Side Icons & Actions */}
          <div className="hidden md:flex items-center gap-2">
            {/* Blog Link */}
            <Magnetic strength={0.2}>
              <a
                href="#blog"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#blog");
                }}
                className={cn(
                  "px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-all duration-200",
                  activeSection === "blog"
                    ? "text-primary bg-primary/10 font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                )}
              >
                Blog
              </a>
            </Magnetic>
            {/* Terminal View */}
            <Magnetic strength={0.2}>
              <a
                href={personalInfo.terminal}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-lg text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all duration-200 flex items-center gap-1.5"
                title="Open Interactive Terminal Portfolio"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>CLI</span>
              </a>
            </Magnetic>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* GitHub */}
            <Magnetic strength={0.2}>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            </Magnetic>

            {/* LinkedIn */}
            <Magnetic strength={0.2}>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </Magnetic>

            {/* Email */}
            <Magnetic strength={0.2}>
              <a
                href={`mailto:${personalInfo.email}`}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </Magnetic>

            {/* Resume Button */}
            <Magnetic strength={0.2}>
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 px-3.5 py-1.5 text-xs font-mono font-semibold text-foreground border border-primary/40 rounded-lg hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200 hover:shadow-md hover:shadow-primary/20"
              >
                <FileText className="w-3.5 h-3.5 inline-block mr-1.5 -mt-0.5" />
                Resume
              </a>
            </Magnetic>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-all duration-200"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-3 py-4 bg-background/95 backdrop-blur-xl rounded-xl border border-border/60 px-3 shadow-2xl animate-snap-in">
            <div className="flex flex-col gap-1">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#home");
                }}
                className="px-4 py-2.5 text-sm font-medium rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
              >
                Home
              </a>
              {navLinks.map((link) => {
                const sectionId = link.href.replace("#", "");
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className={cn(
                      "px-4 py-2.5 text-sm font-medium rounded-lg transition-colors",
                      isActive
                        ? "text-primary bg-primary/10 font-semibold"
                        : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                    )}
                  >
                    {link.label}
                  </a>
                );
              })}

              {/* Divider */}
              <div className="my-2 border-t border-border/50" />

              {/* External Links */}
              <div className="flex items-center justify-between px-2 py-2">
                <div className="flex items-center gap-2">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <a
                    href={personalInfo.terminal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 transition-colors"
                    aria-label="Terminal"
                  >
                    <Terminal className="w-4 h-4" />
                  </a>
                </div>
                <ThemeToggle />
              </div>

              {/* Resume Button */}
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 px-4 py-3 text-sm font-semibold bg-primary text-primary-foreground rounded-lg text-center shadow-lg shadow-primary/20"
              >
                <FileText className="w-4 h-4 inline-block mr-1.5 -mt-0.5" />
                View Resume
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
