import { useEffect, useCallback } from "react";

interface UseKeyboardNavigationOptions {
  totalSections: number;
  containerSelector?: string;
}

export const useKeyboardNavigation = ({
  totalSections,
  containerSelector = ".snap-y",
}: UseKeyboardNavigationOptions) => {
  const getSections = useCallback(() => {
    const container = document.querySelector(containerSelector);
    if (!container) return [];
    return Array.from(container.querySelectorAll('.snap-start'));
  }, [containerSelector]);

  const scrollToSection = useCallback((index: number) => {
    const sections = getSections();
    if (sections.length === 0) return;
    
    const targetIndex = Math.max(0, Math.min(index, sections.length - 1));
    sections[targetIndex]?.scrollIntoView({ behavior: "smooth" });
  }, [getSections]);

  const getCurrentSection = useCallback(() => {
    const sections = getSections();
    if (sections.length === 0) return 0;
    
    // Find the section that's most visible in viewport
    let closestIndex = 0;
    let closestDistance = Infinity;
    
    sections.forEach((section, index) => {
      const rect = section.getBoundingClientRect();
      const distance = Math.abs(rect.top);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });
    
    return closestIndex;
  }, [getSections]);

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
