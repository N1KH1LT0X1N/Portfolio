import { GlowCard } from "./GlowCard";
import { StatusBadge } from "./StatusBadge";
import { TiltCard } from "./TiltCard";
import { ExternalLink, Github, ArrowUpRight, Sparkles, Award } from "lucide-react";
import type { Project } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  isLarge?: boolean;
}

export const ProjectCard = ({ project, isLarge = false }: ProjectCardProps) => {
  // Extract emoji from description if present
  const emojiMatch = project.description.match(/^(\p{Emoji})/u);
  const emoji = emojiMatch ? emojiMatch[1] : null;
  const cleanDescription = emoji
    ? project.description.replace(/^\p{Emoji}\s*/u, "")
    : project.description;

  return (
    <TiltCard
      className="h-full"
      tiltAmount={project.featured ? 6 : 4}
      glareOpacity={0.08}
      scale={1.015}
    >
      <GlowCard
        className={cn(
          "h-full group cursor-pointer flex flex-col",
          isLarge && "lg:min-h-[290px]"
        )}
        variant={project.featured ? "featured" : "default"}
        animatedBorder={project.featured}
      >
        <div className={cn("p-6 flex flex-col h-full relative", isLarge && "lg:p-8")}>
          {/* Header */}
          <div className="flex items-start justify-between mb-4 gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <StatusBadge status={project.status} />
                {project.featured && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-primary/15 text-primary border border-primary/30">
                    <Sparkles className="w-3 h-3" />
                    Flagship
                  </span>
                )}
                {project.badge && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-secondary/15 text-secondary border border-secondary/30">
                    <Award className="w-3 h-3" />
                    {project.badge}
                  </span>
                )}
              </div>

              {/* Title */}
              <h3
                className={cn(
                  "font-bebas text-foreground tracking-wide group-hover:text-primary transition-colors duration-300 leading-tight",
                  isLarge ? "text-2xl lg:text-3xl" : "text-xl"
                )}
              >
                {project.title.toUpperCase()}
              </h3>
            </div>

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className={cn(
                  "flex-shrink-0 p-2.5 rounded-lg bg-muted/30 text-muted-foreground",
                  "hover:text-primary hover:bg-primary/10 hover:scale-110",
                  "transition-all duration-300 border border-transparent hover:border-primary/30"
                )}
                aria-label="View source repository"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Description */}
          <p
            className={cn(
              "text-muted-foreground leading-relaxed mb-5 flex-grow",
              isLarge ? "text-sm lg:text-base" : "text-sm"
            )}
          >
            {cleanDescription}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tech.map((tech, index) => (
              <span
                key={tech}
                className={cn(
                  "px-2.5 py-1 rounded-md text-xs font-mono transition-all duration-200",
                  index === 0
                    ? "bg-primary/10 text-primary border border-primary/25"
                    : "bg-muted/40 text-muted-foreground border border-border/40 hover:text-foreground"
                )}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-4 pt-4 border-t border-border/50 mt-auto">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="group/link inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
              >
                <span className="p-1.5 rounded-md bg-muted/30 group-hover/link:bg-primary/10 group-hover/link:text-primary transition-all">
                  <Github className="w-3.5 h-3.5" />
                </span>
                <span>GitHub Repo</span>
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="group/link inline-flex items-center gap-2 text-xs font-mono text-primary hover:underline transition-all ml-auto"
              >
                <span className="p-1.5 rounded-md bg-primary/10 group-hover/link:bg-primary/20 transition-all">
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
                <span className="font-semibold">Live System</span>
              </a>
            )}
          </div>
        </div>
      </GlowCard>
    </TiltCard>
  );
};