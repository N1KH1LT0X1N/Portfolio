import { useEffect, useState } from "react";
import { 
  Home, 
  User, 
  PenLine, 
  Briefcase, 
  Code, 
  Wrench, 
  Award, 
  Trophy, 
  Mail 
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const dockItems = [
  { icon: Home, label: "Home", href: "#home" },
  { icon: User, label: "About", href: "#about" },
  { icon: PenLine, label: "Blog", href: "#blog" },
  { icon: Briefcase, label: "Experience", href: "#experience" },
  { icon: Code, label: "Projects", href: "#projects" },
  { icon: Wrench, label: "Skills", href: "#skills" },
  { icon: Award, label: "Certifications", href: "#certifications" },
  { icon: Trophy, label: "Achievements", href: "#achievements" },
  { icon: Mail, label: "Contact", href: "#contact" },
];

export const FloatingDock = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const container = document.querySelector("main");
    if (!container) return;

    const handleScroll = () => {
      const sections = dockItems.map((item) => item.href.replace("#", ""));
      
      for (const sectionId of [...sections].reverse()) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={cn(
        "fixed bottom-6 left-1/2 -translate-x-1/2 z-50",
        "hidden lg:flex items-center gap-1",
        "px-4 py-2 rounded-full",
        "bg-card/80 backdrop-blur-md",
        "border border-border/50",
        "shadow-xl shadow-background/20"
      )}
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
                  "w-10 h-10 rounded-full flex items-center justify-center",
                  "transition-all duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
                aria-label={`Navigate to ${item.label}`}
              >
                <Icon className="w-4 h-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent
              side="top"
              className="bg-card border-border text-foreground"
            >
              {item.label}
            </TooltipContent>
          </Tooltip>
        );
      })}
    </nav>
  );
};
