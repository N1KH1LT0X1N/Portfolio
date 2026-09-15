import { useEffect, useCallback } from "react";

interface UseKeyboardNavigationOptions {
  totalSections?: number;
  containerSelector?: string;
}

export const useKeyboardNavigation = ({
  containerSelector = "main",
}: UseKeyboardNavigationOptions = {}) => {
  const getSections = useCallback(() => {
    const container = document.querySelector(containerSelector);
    if (!container) return [];
    return Array.from(container.querySelectorAll("section[id]")) as HTMLElement[];
  }, [containerSelector]);

  const scrollToSection = useCallback(
    (index: number) => {
      const sections = getSections();
      if (sections.length === 0) return;

      const targetIndex = Math.max(0, Math.min(index, sections.length - 1));
      sections[targetIndex]?.scrollIntoView({ behavior: "smooth" });
    },
    [getSections]
  );

  const getCurrentSection = useCallback(() => {
    const sections = getSections();
    if (sections.length === 0) return 0;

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
        e.target instanceof HTMLTextAreaElement ||
        (e.target as HTMLElement)?.isContentEditable
      ) {
        return;
      }

      const sections = getSections();
      if (sections.length === 0) return;
      const currentSection = getCurrentSection();

      switch (e.key) {
        case "ArrowDown":
        case "PageDown":
          e.preventDefault();
          scrollToSection(currentSection + 1);
          break;
        case "ArrowUp":
        case "PageUp":
          e.preventDefault();
          scrollToSection(currentSection - 1);
          break;
        case "Home":
          e.preventDefault();
          scrollToSection(0);
          break;
        case "End":
          e.preventDefault();
          scrollToSection(sections.length - 1);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [getCurrentSection, scrollToSection, getSections]);

  return { scrollToSection, getCurrentSection };
};
