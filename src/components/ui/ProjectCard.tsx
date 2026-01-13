import { GlowCard } from "./GlowCard";
import { StatusBadge } from "./StatusBadge";
import { TiltCard } from "./TiltCard";
import { ExternalLink, Github, ArrowUpRight, Sparkles } from "lucide-react";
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
    ? project.description.replace(/^\p{Emoji}\s*/u, '') 
    : project.description;

  return (
    <TiltCard 
      className="h-full" 
      tiltAmount={project.featured ? 8 : 6}
      glareOpacity={0.1}
      scale={1.02}
    >
      <GlowCard 
        className={cn(
          "h-full group cursor-pointer",
          isLarge && "lg:min-h-[280px]"
        )} 
        variant={project.featured ? "featured" : "default"}
        animatedBorder={project.featured}
      >
        <div className={cn(
          "p-6 flex flex-col h-full relative",
          isLarge && "lg:p-8"
        )}>
          {/* Decorative corner accent */}
          <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-bl from-primary/20 to-transparent rotate-45" />
          </div>

          {/* Header */}
          <div className="flex items-start justify-between mb-4 gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <StatusBadge status={project.status} />
                {project.featured && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-gradient-to-r from-primary/20 to-primary/10 text-primary border border-primary/30">
                    <Sparkles className="w-3 h-3" />
                    Featured
                  </span>
                )}
              </div>
              
              {/* Emoji + Title */}
              <div className="flex items-start gap-3">
                {emoji && (
                  <span className="text-2xl flex-shrink-0 mt-0.5 group-hover:animate-float">
                    {emoji}
                  </span>
                )}
                <h3 className={cn(
                  "font-bebas text-foreground tracking-wide group-hover:text-primary transition-colors duration-300",
                  isLarge ? "text-2xl lg:text-3xl" : "text-xl"
                )}>
                  {project.title.toUpperCase()}
                </h3>
              </div>
            </div>
            
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className={cn(
                  "flex-shrink-0 p-2.5 rounded-lg bg-muted/30 text-muted-foreground",
                  "hover:text-primary hover:bg-primary/10 hover:scale-110 hover:rotate-12",
                  "transition-all duration-300 border border-transparent hover:border-primary/30"
                )}
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Description */}
          <p className={cn(
            "text-muted-foreground leading-relaxed mb-5 flex-grow",
            isLarge ? "text-base lg:text-lg" : "text-sm"
          )}>
            {cleanDescription}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tech.map((tech, index) => (
              <span 
                key={tech} 
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300",
                  "hover:scale-105",
                  index === 0 
                    ? "bg-gradient-to-r from-primary/15 to-primary/5 text-primary border border-primary/30 shadow-sm shadow-primary/10" 
                    : "bg-muted/40 text-muted-foreground border border-border/50 hover:border-primary/30 hover:text-foreground"
                )}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-4 pt-4 border-t border-border/50">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="group/link inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="p-1.5 rounded-md bg-muted/30 group-hover/link:bg-primary/10 group-hover/link:text-primary transition-all">
                  <Github className="w-4 h-4" />
                </span>
                <span className="font-medium">Source Code</span>
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="group/link inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
              >
                <span className="p-1.5 rounded-md bg-primary/10 group-hover/link:bg-primary/20 transition-all">
                  <ExternalLink className="w-4 h-4" />
                </span>
                <span className="font-semibold">Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
              </a>
            )}
          </div>
        </div>
      </GlowCard>
    </TiltCard>
  );
};