import { motion, useInView, Variant } from "framer-motion";
import { useRef, useMemo } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
  distance?: number;
}

const getInitial = (direction: ScrollRevealProps["direction"], distance: number): Variant => {
  switch (direction) {
    case "up":
      return { opacity: 0, y: distance, scale: 0.98, filter: "blur(2px)" };
    case "down":
      return { opacity: 0, y: -distance, scale: 0.98, filter: "blur(2px)" };
    case "left":
      return { opacity: 0, x: distance, scale: 0.98, filter: "blur(2px)" };
    case "right":
      return { opacity: 0, x: -distance, scale: 0.98, filter: "blur(2px)" };
    default:
      return { opacity: 0, scale: 0.98, filter: "blur(2px)" };
  }
};

export const ScrollReveal = ({ 
  children, 
  className, 
  delay = 0,
  direction = "up",
  duration = 0.35,
  distance = 20
}: ScrollRevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });

  const initial = useMemo(() => getInitial(direction, distance), [direction, distance]);

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={initial}
      animate={isInView ? { opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" } : initial}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
};
