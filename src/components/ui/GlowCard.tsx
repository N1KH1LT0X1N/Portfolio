import { cn } from "@/lib/utils";
import { CSSProperties, forwardRef } from "react";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  style?: CSSProperties;
  variant?: "default" | "accent" | "featured";
}

export const GlowCard = forwardRef<HTMLDivElement, GlowCardProps>(
  ({ children, className, style, variant = "default" }, ref) => {
    const variants = {
      default: "bg-card border-border hover:border-primary/30",
      accent: "bg-card border-border hover:border-primary/50",
      featured: "bg-card border-primary/20 hover:border-primary/50",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "relative rounded-lg border overflow-hidden transition-all duration-150",
          "hover:shadow-[0_0_20px_-5px_hsla(350,75%,45%,0.15)]",
          variants[variant],
          className
        )}
        style={style}
      >
        {/* Red left accent line */}
        <div
          className={cn(
            "absolute left-0 top-0 bottom-0 w-0.5 bg-primary transition-opacity duration-150",
            variant === "featured" ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          )}
        />

        {/* Content */}
        <div className="relative z-10">{children}</div>
      </div>
    );
  }
);

GlowCard.displayName = "GlowCard";
