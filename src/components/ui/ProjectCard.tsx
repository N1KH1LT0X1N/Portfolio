import { GlowCard } from "./GlowCard";
import { StatusBadge } from "./StatusBadge";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <GlowCard className="h-full group" variant={project.featured ? "featured" : "default"}>
      <div className="p-6 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <StatusBadge status={project.status} />
              {project.featured && (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
                  Featured
                </span>
              )}
            </div>
            <h3 className="font-bebas text-xl text-foreground tracking-wide group-hover:text-primary transition-colors duration-200">
              {project.title.toUpperCase()}
            </h3>
          </div>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded bg-muted/50 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200 hover:scale-110"
            >
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Description */}
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech, index) => (
            <span 
              key={tech} 
              className={cn(
                "px-2.5 py-1 rounded text-xs font-medium transition-all duration-200",
                index === 0 
                  ? "bg-primary/10 text-primary border border-primary/30" 
                  : "bg-muted/50 text-muted-foreground border border-border hover:border-primary/30 hover:text-primary"
              )}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-4 border-t border-border">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors group/link"
            >
              <Github className="w-4 h-4 group-hover/link:animate-scale-bounce" />
              <span>Source</span>
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors group/link"
            >
              <ExternalLink className="w-4 h-4 group-hover/link:animate-scale-bounce" />
              <span className="font-medium">Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </GlowCard>
  );
};
