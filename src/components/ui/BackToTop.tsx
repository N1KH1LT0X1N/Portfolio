import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const container = document.querySelector('.snap-y');
    
    const handleScroll = () => {
      if (!container) return;
      // Show button after scrolling past hero (roughly one viewport height)
      setIsVisible(container.scrollTop > window.innerHeight * 0.5);
    };

    container?.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => container?.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    const container = document.querySelector('.snap-y');
    container?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Button
      onClick={scrollToTop}
      size="icon"
      className={`fixed bottom-6 right-6 z-50 rounded-full shadow-lg bg-primary/90 hover:bg-primary backdrop-blur-sm transition-all duration-300 ${
        isVisible 
          ? "opacity-100 translate-y-0" 
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
      aria-label="Back to top"
    >
      <ArrowUp className="h-5 w-5" />
    </Button>
  );
};
