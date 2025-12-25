import { cn } from "@/lib/utils";
import { CSSProperties, ReactNode, useState, useRef, useEffect } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  variant?: "default" | "accent" | "featured";
  enableHoverGlow?: boolean;
}

export const GlowCard = ({
  children,
  className,
  style,
  variant = "default",
  enableHoverGlow = true,
}: GlowCardProps) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !enableHoverGlow) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const variants = {
    default: "bg-card border-border hover:border-primary/30",
    accent: "bg-card border-border hover:border-primary/50",
    featured: "bg-card border-primary/20 hover:border-primary/50",
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative rounded-lg border overflow-hidden transition-all duration-200 group",
        "hover:shadow-[0_0_30px_-8px_hsl(var(--primary)/0.25)]",
        variants[variant],
        className
      )}
      style={style}
    >
      {/* Spotlight glow effect on hover */}
      {enableHoverGlow && isHovered && (
        <div
          className="absolute pointer-events-none z-0 transition-opacity duration-300"
          style={{
            width: 200,
            height: 200,
            left: mousePosition.x - 100,
            top: mousePosition.y - 100,
            background: "radial-gradient(circle, hsl(var(--primary) / 0.08) 0%, transparent 70%)",
            filter: "blur(20px)",
          }}
        />
      )}

      {/* Red left accent line */}
      <div
        className={cn(
          "absolute left-0 top-0 bottom-0 w-0.5 bg-primary transition-all duration-200",
          variant === "featured" 
            ? "opacity-100" 
            : "opacity-0 group-hover:opacity-100"
        )}
      />

      {/* Top gradient line on hover */}
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-px transition-opacity duration-200",
          "bg-gradient-to-r from-transparent via-primary/50 to-transparent",
          isHovered ? "opacity-100" : "opacity-0"
        )}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
