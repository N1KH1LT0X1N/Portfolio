import { useEffect, useState, useRef } from "react";

const SECTION_NAMES = ["HOME", "ABOUT", "BLOG", "EXP", "PROJECTS", "SKILLS", "CERTS", "WINS", "CONTACT"];

export const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  const [currentSection, setCurrentSection] = useState(0);
  const containerRef = useRef<Element | null>(null);

  useEffect(() => {
    const findContainer = () => {
      containerRef.current = document.querySelector('main');
    };
    findContainer();
    const retryTimer = setTimeout(findContainer, 3000);
    
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) { findContainer(); return; }
      
      const scrollTop = (container as HTMLElement).scrollTop;
      const scrollHeight = (container as HTMLElement).scrollHeight - (container as HTMLElement).clientHeight;
      const scrollPercent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      
      setProgress(Math.min(100, Math.max(0, scrollPercent)));

      // Determine section index
      const sections = container.querySelectorAll('[id]');
      let activeIdx = 0;
      sections.forEach((section, i) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 200) activeIdx = i;
      });
      setCurrentSection(Math.min(activeIdx, SECTION_NAMES.length - 1));
    };

    const container = containerRef.current;
    container?.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      clearTimeout(retryTimer);
      container?.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* Mobile: thin top progress bar (YouTube-style) */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-0.5 lg:hidden">
        <div
          className="h-full bg-primary transition-all duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Desktop: vertical progress with section name */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-3">
        {/* Current section name - vertical */}
        <div
          className="text-[10px] font-mono text-muted-foreground/50 tracking-[0.3em] uppercase"
          style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
        >
          {SECTION_NAMES[currentSection] || ""}
        </div>

        {/* Progress bar track */}
        <div className="relative h-24 w-1 rounded-full bg-muted/30 backdrop-blur-sm overflow-hidden">
          <div
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary to-primary/60 rounded-full transition-all duration-150 ease-out"
            style={{ height: `${progress}%` }}
          />
        </div>
        
        {/* Pulse dot that pulses with scroll */}
        <div className="relative w-2 h-2">
          <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping" />
          <span className="relative block w-2 h-2 rounded-full bg-primary" />
        </div>

        <span className="text-[10px] text-muted-foreground/50 font-mono">
          {Math.round(progress)}
        </span>
      </div>
    </>
  );
};
