import { cn } from "@/lib/utils";
import { useRef, MouseEvent, CSSProperties } from "react";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "primary" | "secondary" | "accent";
  style?: CSSProperties;
}

export const GlowCard = ({
  children,
  className,
  style,
  glowColor = "primary",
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
    primary: "hsla(168, 100%, 50%, 0.08)",
    secondary: "hsla(263, 70%, 50%, 0.08)",
    accent: "hsla(142, 71%, 45%, 0.08)",
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "relative rounded-xl border border-border bg-card overflow-hidden transition-all duration-300",
        "hover:border-primary/30 hover:-translate-y-1",
        className
      )}
      style={{
        ...style,
        "--glow-color": glowColors[glowColor],
      } as CSSProperties}
    >
      {/* Glow effect layer */}
      <div
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--glow-color), transparent 40%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
