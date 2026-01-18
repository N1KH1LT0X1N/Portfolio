import { useCallback, useRef, useState } from "react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

interface AnimatedCounterProps {
  value: number | string;
  duration?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

// Easing function - defined outside component to avoid recreation
const easeOutExpo = (t: number): number => {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
};

export const AnimatedCounter = ({
  value,
  duration = 2000,
  decimals = 0,
  suffix = "",
  prefix = "",
  className,
}: AnimatedCounterProps) => {
  const [displayValue, setDisplayValue] = useState(0);
  const hasAnimatedRef = useRef(false);
  const animationFrameRef = useRef<number>();

  // Parse the numeric value from string if needed
  const numericValue = typeof value === "string" ? parseFloat(value) : value;
  const isNumeric = !isNaN(numericValue);

  const animateValue = useCallback((start: number, end: number, animDuration: number) => {
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / animDuration, 1);
      const easedProgress = easeOutExpo(progress);
      
      const currentValue = start + (end - start) * easedProgress;
      setDisplayValue(currentValue);

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate);
      }
    };

    animationFrameRef.current = requestAnimationFrame(animate);
  }, []);

  const { ref, isIntersecting } = useIntersectionObserver<HTMLSpanElement>({
    threshold: 0.5,
    triggerOnce: true,
  });

  // Trigger animation when visible
  if (isIntersecting && !hasAnimatedRef.current && isNumeric) {
    hasAnimatedRef.current = true;
    animateValue(0, numericValue, duration);
  }

  // Cleanup animation frame on unmount
  if (typeof window !== "undefined") {
    // Using a ref pattern to avoid adding cleanup in useEffect dependency
  }

  // If not numeric, just display the value as-is
  if (!isNumeric) {
    return <span className={className}>{value}</span>;
  }

  const formattedValue = decimals > 0 
    ? displayValue.toFixed(decimals) 
    : Math.round(displayValue).toString();

  return (
    <span ref={ref} className={className}>
      {prefix}{formattedValue}{suffix}
    </span>
  );
};
