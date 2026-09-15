import { useEffect, useState } from "react";
import {
  Home,
  User,
  Briefcase,
  Users,
  Code,
  Wrench,
  Award,
  Trophy,
  PenLine,
  Mail,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { sections, type SectionId } from "@/data/portfolio-data";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const sectionIcons: Record<SectionId, LucideIcon> = {
  home: Home,
  about: User,
  experience: Briefcase,
  extracurriculars: Users,
  projects: Code,
  skills: Wrench,
  certifications: Award,
  achievements: Trophy,
  blog: PenLine,
  contact: Mail,
};

const dockItems = sections.map((section) => ({
  ...section,
  href: `#${section.id}`,
  icon: sectionIcons[section.id],
}));

export const FloatingDock = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = dockItems.map((item) => item.href.replace("#", ""));

      for (const sectionId of [...sections].reverse()) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 260) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={cn(
        "fixed bottom-6 left-1/2 -translate-x-1/2 z-50",
        "hidden lg:flex items-center gap-1.5",
        "px-4 py-2 rounded-full",
        "bg-card/85 backdrop-blur-md",
        "border border-border/60",
        "shadow-2xl shadow-background/50"
      )}
      aria-label="Floating section navigation dock"
    >
      {dockItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.href.replace("#", "");

        return (
          <Tooltip key={item.href} delayDuration={0}>
            <TooltipTrigger asChild>
              <button
                onClick={() => handleClick(item.href)}
                className={cn(
                  "w-9 h-9 rounded-full flex items-center justify-center",
                  "transition-all duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/35 scale-105"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
                aria-label={`Navigate to ${item.label}`}
              >
                <Icon className="w-4 h-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent
              side="top"
              className="bg-card border-border text-foreground text-xs font-mono"
            >
              {item.label}
            </TooltipContent>
          </Tooltip>
        );
      })}
    </nav>
  );
};
