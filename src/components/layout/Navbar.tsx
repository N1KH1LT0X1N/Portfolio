import { useState, useEffect } from "react";
import { Menu, X, Github, Linkedin, Mail, FileText } from "lucide-react";
import { navLinks, personalInfo } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/ui/Magnetic";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const container = document.querySelector("main") || window;

    const handleScroll = () => {
      const scrollTop =
        container === window
          ? window.scrollY
          : (container as HTMLElement).scrollTop;
      setIsScrolled(scrollTop > 50);

      // Determine active section based on scroll position
      const sections = navLinks
        .map((link) => link.href.replace("#", ""))
        .filter(Boolean);

      for (const sectionId of sections.reverse()) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    container.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => container.removeEventListener("scroll", handleScroll);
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
          ? "py-3 bg-background/80 backdrop-blur-md border-b border-border/50 shadow-lg shadow-background/5"
          : "py-6 bg-transparent"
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
              className="font-bebas text-xl tracking-wider text-foreground hover:text-primary transition-colors"
            >
              nikhil
            </a>
          </Magnetic>

          {/* Desktop - Right Side Icons */}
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
                  "px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                  activeSection === "blog"
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                )}
              >
                Blog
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
                className="w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </Magnetic>

            {/* LinkedIn */}
            <Magnetic strength={0.2}>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </Magnetic>

            {/* Email */}
            <Magnetic strength={0.2}>
              <a
                href={`mailto:${personalInfo.email}`}
                className="w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </Magnetic>

            {/* Resume */}
            <Magnetic strength={0.2}>
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 px-4 py-2 text-sm font-semibold text-foreground border border-primary/40 rounded-lg hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200 hover:shadow-lg hover:shadow-primary/30"
              >
                <FileText className="w-4 h-4 inline-block mr-1.5 -mt-0.5" />
                Resume
              </a>
            </Magnetic>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2.5 text-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-all duration-200"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-border animate-snap-in bg-background/95 backdrop-blur-xl rounded-lg border border-border/50 px-2 shadow-2xl">
            <div className="flex flex-col gap-1">
              {/* Navigation Links */}
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#home");
                }}
                className="px-4 py-3 text-sm font-medium rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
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
                      "px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                      isActive
                        ? "text-primary bg-primary/10"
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
              <div className="flex items-center gap-2 px-4 py-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <ThemeToggle />
              </div>

              {/* Resume Button */}
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 mx-2 px-4 py-3 text-sm font-semibold bg-primary text-primary-foreground rounded-lg text-center shadow-lg shadow-primary/20"
              >
                <FileText className="w-4 h-4 inline-block mr-1.5 -mt-0.5" />
                Resume
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
