import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@/data/portfolio-data";

interface StatusBadgeProps {
  status: ProjectStatus;
  className?: string;
}

export const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  const statusConfig = {
    live: {
      label: "LIVE",
      dotClass: "bg-accent pulse-live",
      textClass: "text-accent",
    },
    archived: {
      label: "ARCHIVED",
      dotClass: "bg-muted-foreground",
      textClass: "text-muted-foreground",
    },
    "in-progress": {
      label: "IN PROGRESS",
      dotClass: "bg-secondary animate-pulse",
      textClass: "text-secondary",
    },
  };

  const config = statusConfig[status];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider",
        config.textClass,
        className
      )}
    >
      <span className={cn("w-2 h-2 rounded-full", config.dotClass)} />
      {config.label}
    </div>
  );
};
