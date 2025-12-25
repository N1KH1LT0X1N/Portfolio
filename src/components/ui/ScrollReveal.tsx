import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

export const ScrollReveal = forwardRef<HTMLDivElement, ScrollRevealProps>(
  ({ children, className, delay = 0, direction = "up" }, forwardedRef) => {
    const localRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useImperativeHandle(forwardedRef, () => localRef.current as HTMLDivElement, []);

    useEffect(() => {
      const element = localRef.current;
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        },
        {
          threshold: 0.1,
          rootMargin: "0px 0px -50px 0px",
        }
      );

      observer.observe(element);

      return () => {
        observer.unobserve(element);
      };
    }, []);

    const getTransform = () => {
      switch (direction) {
        case "up":
          return "translateY(30px)";
        case "down":
          return "translateY(-30px)";
        case "left":
          return "translateX(30px)";
        case "right":
          return "translateX(-30px)";
        default:
          return "none";
      }
    };

    return (
      <div
        ref={localRef}
        className={cn(className)}
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "none" : getTransform(),
          transition: `opacity 0.6s ease-out ${delay}s, transform 0.6s ease-out ${delay}s`,
        }}
      >
        {children}
      </div>
    );
  }
);

ScrollReveal.displayName = "ScrollReveal";
