import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const container = document.querySelector('.snap-y');
    
    const handleScroll = () => {
      if (!container) return;
      
      const scrollTop = container.scrollTop;
      const scrollHeight = container.scrollHeight - container.clientHeight;
      const scrollPercent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      
      setProgress(Math.min(100, Math.max(0, scrollPercent)));
      
      // Calculate active section based on scroll position
      const sectionHeight = container.clientHeight;
      const currentSection = Math.round(scrollTop / sectionHeight);
      setActiveSection(Math.min(currentSection, sections.length - 1));
    };

    container?.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => container?.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (index: number) => {
    const container = document.querySelector('.snap-y');
    if (!container) return;
    
    const sectionHeight = container.clientHeight;
    container.scrollTo({ top: index * sectionHeight, behavior: "smooth" });
  };

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-4">
      {/* Section dots */}
      <div className="flex flex-col gap-3">
        {sections.map((section, index) => (
          <button
            key={section.id}
            onClick={() => scrollToSection(index)}
            className="group relative flex items-center justify-end"
            aria-label={`Go to ${section.label}`}
          >
            {/* Label tooltip */}
            <span className="absolute right-5 whitespace-nowrap text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-background/80 backdrop-blur-sm px-2 py-1 rounded">
              {section.label}
            </span>
            {/* Dot */}
            <span
              className={`block rounded-full transition-all duration-300 ${
                index === activeSection
                  ? "w-3 h-3 bg-primary shadow-[0_0_8px_hsl(var(--primary)/0.6)]"
                  : "w-2 h-2 bg-muted-foreground/40 hover:bg-muted-foreground/70"
              }`}
            />
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="w-px h-4 bg-muted/30" />

      {/* Progress bar track */}
      <div className="relative h-24 w-1 rounded-full bg-muted/30 backdrop-blur-sm overflow-hidden">
        {/* Progress fill */}
        <div
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary to-primary/60 rounded-full transition-all duration-150 ease-out"
          style={{ height: `${progress}%` }}
        />
      </div>
      
      {/* Percentage label */}
      <span className="text-xs text-muted-foreground/70 font-mono">
        {Math.round(progress)}%
      </span>
    </div>
  );
};
