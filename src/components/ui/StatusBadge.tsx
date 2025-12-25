import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@/data/portfolio-data";
import { Circle, CheckCircle, Clock, Archive } from "lucide-react";

interface StatusBadgeProps {
  status: ProjectStatus;
  className?: string;
  showIcon?: boolean;
}

export const StatusBadge = ({ status, className, showIcon = false }: StatusBadgeProps) => {
  const statusConfig = {
    live: {
      label: "LIVE",
      icon: CheckCircle,
      dotClass: "bg-emerald-500",
      textClass: "text-emerald-500",
      bgClass: "bg-emerald-500/10 border-emerald-500/30",
      glowClass: "shadow-emerald-500/20",
    },
    archived: {
      label: "ARCHIVED",
      icon: Archive,
      dotClass: "bg-muted-foreground",
      textClass: "text-muted-foreground",
      bgClass: "bg-muted/30 border-border",
      glowClass: "",
    },
    "in-progress": {
      label: "IN PROGRESS",
      icon: Clock,
      dotClass: "bg-secondary animate-pulse",
      textClass: "text-secondary",
      bgClass: "bg-secondary/10 border-secondary/30",
      glowClass: "shadow-secondary/20",
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider border transition-all duration-200",
        "hover:scale-105",
        config.textClass,
        config.bgClass,
        config.glowClass && `shadow-md ${config.glowClass}`,
        className
      )}
    >
      {showIcon ? (
        <Icon className="w-3 h-3" />
      ) : (
        <span className={cn(
          "w-1.5 h-1.5 rounded-full",
          config.dotClass,
          status === "live" && "animate-pulse"
        )} />
      )}
      {config.label}
    </div>
  );
};