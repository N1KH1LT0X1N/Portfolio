import { cn } from "@/lib/utils";
import { useRef, MouseEvent, CSSProperties } from "react";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "primary" | "secondary" | "accent" | "subtle";
  style?: CSSProperties;
  variant?: "default" | "glass" | "solid";
}

export const GlowCard = ({
  children,
  className,
  style,
  glowColor = "primary",
  variant = "default",
}: GlowCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    cardRef.current.style.setProperty("--mouse-x", `${x}%`);
    cardRef.current.style.setProperty("--mouse-y", `${y}%`);
  };

  const glowColors = {
    primary: "hsla(160, 40%, 50%, 0.06)",
    secondary: "hsla(263, 70%, 50%, 0.06)",
    accent: "hsla(45, 60%, 60%, 0.06)",
    subtle: "hsla(0, 0%, 100%, 0.03)",
  };

  const variants = {
    default: "bg-card/80 border-border/50",
    glass: "bg-card/40 backdrop-blur-xl border-border/30",
    solid: "bg-card border-border",
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "relative rounded-2xl border overflow-hidden transition-all duration-500",
        "hover:border-foreground/10 hover:-translate-y-0.5",
        variants[variant],
        className
      )}
      style={{
        ...style,
        "--glow-color": glowColors[glowColor],
      } as CSSProperties}
    >
      {/* Glow effect layer */}
      <div
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--glow-color), transparent 40%)`,
        }}
      />

      {/* Inner glow border on hover */}
      <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{
          background: `radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), hsla(160, 40%, 50%, 0.1), transparent 40%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
