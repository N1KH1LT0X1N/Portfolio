import { useRef, useState, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpotlightTextProps {
  children: ReactNode;
  className?: string;
  spotlightSize?: number;
  highlightColor?: string;
}

export const SpotlightText = ({
  children,
  className,
  spotlightSize = 200,
  highlightColor = "hsl(var(--primary))",
}: SpotlightTextProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: -1000, y: -1000 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn("relative inline-block", className)}
    >
      {/* Base text (muted) */}
      <span className="text-muted-foreground transition-colors duration-300">
        {children}
      </span>
      
      {/* Highlighted text (clipped by spotlight) */}
      <span
        className="absolute inset-0 text-foreground transition-opacity duration-300"
        style={{
          clipPath: isHovered 
            ? `circle(${spotlightSize}px at ${mousePosition.x}px ${mousePosition.y}px)` 
            : `circle(0px at ${mousePosition.x}px ${mousePosition.y}px)`,
          WebkitClipPath: isHovered 
            ? `circle(${spotlightSize}px at ${mousePosition.x}px ${mousePosition.y}px)` 
            : `circle(0px at ${mousePosition.x}px ${mousePosition.y}px)`,
        }}
      >
        {children}
      </span>

      {/* Glow effect */}
      {isHovered && (
        <div
          className="absolute pointer-events-none blur-xl opacity-30"
          style={{
            width: spotlightSize * 2,
            height: spotlightSize * 2,
            left: mousePosition.x - spotlightSize,
            top: mousePosition.y - spotlightSize,
            background: `radial-gradient(circle, ${highlightColor} 0%, transparent 70%)`,
          }}
        />
      )}
    </div>
  );
};