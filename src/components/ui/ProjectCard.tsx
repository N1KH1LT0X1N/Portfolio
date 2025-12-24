import { GlowCard } from "./GlowCard";
import { StatusBadge } from "./StatusBadge";
import { ExternalLink, Github } from "lucide-react";
import type { Project } from "@/data/portfolio-data";

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <GlowCard className="h-full group">
      <div className="p-6 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <h3 className="font-space font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <StatusBadge status={project.status} />
        </div>

        {/* Description */}
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech) => (
            <span key={tech} className="tech-badge">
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
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="w-4 h-4" />
              <span className="font-mono">Source</span>
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span className="font-mono">Demo</span>
            </a>
          )}
          {!project.github && !project.demo && (
            <span className="text-sm text-muted-foreground font-mono">
              View Agent →
            </span>
          )}
        </div>
      </div>
    </GlowCard>
  );
};
