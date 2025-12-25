import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, personalInfo } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/ui/Magnetic";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const container = document.querySelector('main') || window;

    const handleScroll = () => {
      const scrollTop = container === window ? window.scrollY : (container as HTMLElement).scrollTop;
      setIsScrolled(scrollTop > 50);

      // Determine active section based on scroll position
      const sections = navLinks.map(link => link.href.replace('#', '')).filter(Boolean);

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
    handleScroll(); // Check initial state
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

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
          {/* Logo */}
          <Magnetic strength={0.2}>
            <a
              href="#"
              className="flex items-center gap-2 group"
            >
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center group-hover:bg-primary/90 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-primary/20">
                <span className="text-primary-foreground font-bebas text-lg tracking-wider">N</span>
              </div>
            </a>
          </Magnetic>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 bg-muted/30 backdrop-blur-sm rounded-full px-2 py-1.5 border border-border/50">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;

              return (
                <Magnetic key={link.href} strength={0.3}>
                  <a
                    href={link.href}
                    className={cn(
                      "relative block px-4 py-2 text-sm font-medium rounded-full transition-all duration-200",
                      isActive
                        ? "text-primary-foreground bg-primary shadow-md shadow-primary/20"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    )}
                  >
                    {link.label}
                  </a>
                </Magnetic>
              );
            })}
          </div>

          {/* Right side - Resume button */}
          <div className="hidden md:flex items-center gap-4">
            <Magnetic strength={0.2}>
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-5 py-2.5 text-sm font-semibold text-foreground border border-primary/40 rounded-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200 hover:shadow-lg hover:shadow-primary/30 hover:scale-105"
              >
                RESUME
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
              {navLinks.map((link) => {
                const sectionId = link.href.replace('#', '');
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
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
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 px-4 py-3 text-sm font-semibold bg-primary text-primary-foreground rounded-lg text-center shadow-lg shadow-primary/20"
              >
                RESUME
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};