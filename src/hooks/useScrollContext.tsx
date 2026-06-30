import { createContext, useContext, useEffect, useState, useRef, ReactNode, useCallback } from "react";

interface ScrollContextValue {
  scrollY: number;
  progress: number;
  activeSection: string;
  containerRef: React.RefObject<HTMLElement | null>;
  scrollToSection: (href: string) => void;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollY: 0,
  progress: 0,
  activeSection: "home",
  containerRef: { current: null },
  scrollToSection: () => {},
});

const SECTION_IDS = ["home", "about", "blog", "experience", "projects", "skills", "certifications", "achievements", "contact"];

export const ScrollProvider = ({ children }: { children: ReactNode }) => {
  const [scrollY, setScrollY] = useState(0);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const containerRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number>();

  useEffect(() => {
    const findContainer = () => {
      containerRef.current = document.querySelector("main");
    };

    // Try to find the container initially and after a short delay (for SplashScreen)
    findContainer();
    const retryTimer = setTimeout(findContainer, 3000);

    const handleScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        const container = containerRef.current;
        if (!container) {
          findContainer();
          rafRef.current = undefined;
          return;
        }

        const scrollTop = container.scrollTop;
        const scrollHeight = container.scrollHeight - container.clientHeight;
        const scrollPercent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

        setScrollY(scrollTop);
        setProgress(Math.min(100, Math.max(0, scrollPercent)));

        // Determine active section
        for (const sectionId of [...SECTION_IDS].reverse()) {
          const element = document.getElementById(sectionId);
          if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= 200) {
              setActiveSection(sectionId);
              break;
            }
          }
        }

        rafRef.current = undefined;
      });
    };

    // Listen on both container and window, pick whichever exists
    const attachListeners = () => {
      const container = containerRef.current;
      if (container) {
        container.addEventListener("scroll", handleScroll, { passive: true });
      }
      window.addEventListener("scroll", handleScroll, { passive: true });
    };

    attachListeners();
    // Re-attach after splash screen completes
    const reattachTimer = setTimeout(attachListeners, 3500);

    return () => {
      clearTimeout(retryTimer);
      clearTimeout(reattachTimer);
      const container = containerRef.current;
      container?.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scrollToSection = useCallback((href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <ScrollContext.Provider value={{ scrollY, progress, activeSection, containerRef, scrollToSection }}>
      {children}
    </ScrollContext.Provider>
  );
};

export const useScroll = () => useContext(ScrollContext);
