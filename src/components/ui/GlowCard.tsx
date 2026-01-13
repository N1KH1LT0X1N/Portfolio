import { cn } from "@/lib/utils";
import { CSSProperties, ReactNode, useState, useRef } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  variant?: "default" | "accent" | "featured";
  enableHoverGlow?: boolean;
  animatedBorder?: boolean;
}

export const GlowCard = ({
  children,
  className,
  style,
  variant = "default",
  enableHoverGlow = true,
  animatedBorder = false,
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
    default: "bg-gradient-to-br from-card to-card/80 border-border/50 hover:border-primary/40",
    accent: "bg-gradient-to-br from-card to-muted/30 border-border/50 hover:border-secondary/50",
    featured: "bg-gradient-to-br from-card via-card to-primary/5 border-primary/30 hover:border-primary/60",
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative rounded-lg border overflow-hidden transition-all duration-150 group cymbal-shimmer",
        "hover:shadow-xl hover:shadow-primary/10",
        "hover:-translate-y-0.5",
        "shadow-inner shadow-black/5",
        animatedBorder && "animated-border-card",
        variants[variant],
        className
      )}
      style={style}
    >
      {/* Animated rotating border gradient */}
      {animatedBorder && (
        <div className="absolute inset-0 rounded-lg overflow-hidden">
          <div 
            className="absolute inset-[-2px] rounded-lg animate-border-rotate"
            style={{
              background: "conic-gradient(from var(--border-angle, 0deg), transparent 0%, hsl(var(--primary)) 10%, transparent 20%, hsl(var(--secondary)) 50%, transparent 60%, hsl(var(--primary)) 90%, transparent 100%)",
              opacity: 0.6,
            }}
          />
          <div className="absolute inset-[1px] rounded-lg bg-card" />
        </div>
      )}

      {/* Spotlight glow effect on hover */}
      {enableHoverGlow && isHovered && (
        <div
          className="absolute pointer-events-none z-0 transition-opacity duration-500"
          style={{
            width: 280,
            height: 280,
            left: mousePosition.x - 140,
            top: mousePosition.y - 140,
            background: "radial-gradient(circle, hsl(var(--primary) / 0.12) 0%, transparent 70%)",
            filter: "blur(30px)",
          }}
        />
      )}

      {/* Animated border gradient */}
      <div
        className={cn(
          "absolute inset-0 rounded-lg opacity-0 transition-opacity duration-150",
          isHovered && "opacity-100"
        )}
        style={{
          background: "linear-gradient(135deg, hsl(var(--primary) / 0.1) 0%, transparent 50%, hsl(var(--secondary) / 0.1) 100%)",
        }}
      />

      {/* Left accent line */}
      <div
        className={cn(
          "absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 z-10",
          "bg-gradient-to-b from-primary via-primary/80 to-primary/40",
          variant === "featured" 
            ? "opacity-100 shadow-lg shadow-primary/30" 
            : "opacity-0 group-hover:opacity-100"
        )}
      />

      {/* Top shine line on hover */}
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-px transition-all duration-500 z-10",
          "bg-gradient-to-r from-transparent via-primary/60 to-transparent",
          isHovered ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
        )}
      />

      {/* Corner glow */}
      {variant === "featured" && (
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl opacity-50" />
      )}

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
