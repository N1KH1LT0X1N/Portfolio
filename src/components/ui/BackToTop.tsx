import { useEffect, useState } from "react";
import { ArrowUp, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

export const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const container = document.querySelector('.snap-y');
    
    const handleScroll = () => {
      if (!container) return;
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
    <button
      onClick={scrollToTop}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "fixed bottom-6 right-6 z-50 group",
        "w-12 h-12 rounded-full",
        "bg-primary/90 hover:bg-primary",
        "shadow-xl shadow-primary/30 hover:shadow-primary/50",
        "backdrop-blur-sm",
        "flex items-center justify-center",
        "transition-all duration-300",
        isVisible 
          ? "opacity-100 translate-y-0 scale-100" 
          : "opacity-0 translate-y-4 scale-75 pointer-events-none"
      )}
      aria-label="Back to top"
    >
      {/* Ring animation on hover */}
      <span className={cn(
        "absolute inset-0 rounded-full border-2 border-primary transition-all duration-500",
        isHovered ? "scale-150 opacity-0" : "scale-100 opacity-0"
      )} />
      
      {/* Icon with animation */}
      <ArrowUp className={cn(
        "w-5 h-5 text-primary-foreground transition-transform duration-300",
        isHovered && "-translate-y-1"
      )} />

      {/* Tooltip */}
      <span className={cn(
        "absolute right-full mr-3 px-3 py-1.5 rounded-lg",
        "bg-card border border-border shadow-lg",
        "text-xs font-medium text-foreground whitespace-nowrap",
        "transition-all duration-200",
        isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2 pointer-events-none"
      )}>
        Back to top
      </span>
    </button>
  );
};