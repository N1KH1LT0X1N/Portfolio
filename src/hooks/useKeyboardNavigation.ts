import { useEffect, useCallback } from "react";

interface UseKeyboardNavigationOptions {
  totalSections: number;
  containerSelector?: string;
}

export const useKeyboardNavigation = ({
  totalSections,
  containerSelector = ".snap-y",
}: UseKeyboardNavigationOptions) => {
  const scrollToSection = useCallback((index: number) => {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    
    const sectionHeight = container.clientHeight;
    const targetIndex = Math.max(0, Math.min(index, totalSections - 1));
    container.scrollTo({ top: targetIndex * sectionHeight, behavior: "smooth" });
  }, [containerSelector, totalSections]);

  const getCurrentSection = useCallback(() => {
    const container = document.querySelector(containerSelector);
    if (!container) return 0;
    
    const sectionHeight = container.clientHeight;
    return Math.round(container.scrollTop / sectionHeight);
  }, [containerSelector]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const currentSection = getCurrentSection();

      switch (e.key) {
        case "ArrowDown":
        case "ArrowRight":
          e.preventDefault();
          scrollToSection(currentSection + 1);
          break;
        case "ArrowUp":
        case "ArrowLeft":
          e.preventDefault();
          scrollToSection(currentSection - 1);
          break;
        case "Home":
          e.preventDefault();
          scrollToSection(0);
          break;
        case "End":
          e.preventDefault();
          scrollToSection(totalSections - 1);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [getCurrentSection, scrollToSection, totalSections]);

  return { scrollToSection, getCurrentSection };
};
