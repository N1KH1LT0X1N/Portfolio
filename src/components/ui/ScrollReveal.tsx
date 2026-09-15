import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
  distance?: number;
}

const getTransform = (direction: ScrollRevealProps["direction"], distance: number): string => {
  switch (direction) {
    case "up":
      return `translateY(${distance}px)`;
    case "down":
      return `translateY(-${distance}px)`;
    case "left":
      return `translateX(${distance}px)`;
    case "right":
      return `translateX(-${distance}px)`;
    default:
      return "none";
  }
};

export const ScrollReveal = ({ 
  children, 
  className, 
  delay = 0,
  direction = "up",
  duration = 0.25,
  distance = 20
}: ScrollRevealProps) => {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.01,
    rootMargin: "100px 0px 100px 0px",
    triggerOnce: true,
  });

  const style = useMemo(() => ({
    opacity: isIntersecting ? 1 : 0,
    transform: isIntersecting 
      ? "translateY(0) translateX(0) scale(1)" 
      : `${getTransform(direction, distance)} scale(0.98)`,
    filter: isIntersecting ? "blur(0px)" : "blur(2px)",
    transition: `opacity ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, filter ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
    willChange: "opacity, transform, filter" as const,
  }), [isIntersecting, direction, distance, duration, delay]);

  return (
    <div ref={ref} className={cn(className)} style={style}>
      {children}
    </div>
  );
};
