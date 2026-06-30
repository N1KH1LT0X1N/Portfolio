import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface SectionDividerProps {
  number?: string;
  className?: string;
}

export const SectionDivider = ({ number, className }: SectionDividerProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });

  return (
    <div ref={ref} className={cn("relative flex items-center justify-center py-4 lg:py-2", className)}>
      {/* Track number */}
      {number && (
        <motion.span
          initial={{ opacity: 0, x: -10 }}
          animate={isInView ? { opacity: 0.3, x: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="absolute left-6 lg:left-10 font-mono text-xs text-muted-foreground/30 select-none hidden lg:block"
        >
          {number}
        </motion.span>
      )}

      {/* Center expanding line */}
      <div className="relative w-full max-w-xs flex items-center justify-center">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent origin-center"
        />

        {/* Center pulse dot */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="absolute w-1.5 h-1.5 rounded-full bg-primary/50"
        >
          <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping" />
        </motion.div>
      </div>
    </div>
  );
};
