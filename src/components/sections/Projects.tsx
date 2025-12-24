import { useState } from "react";
import { featuredProjects, cs50Projects } from "@/data/portfolio-data";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Code2, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Projects = () => {
  const [showCS50, setShowCS50] = useState(false);

  return (
    <section id="projects" className="py-24 relative">
      <div className="section-container">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-4">
          <Code2 className="w-6 h-6 text-primary" />
          <h2 className="font-space font-bold text-3xl sm:text-4xl text-foreground">
            Projects
          </h2>
          <div className="flex-grow h-px bg-border" />
        </div>

        <p className="text-muted-foreground mb-12 max-w-2xl">
          Featured projects showcasing my work in AI agents, MCP servers, and machine learning applications.
        </p>

        {/* Featured Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {featuredProjects.map((project, index) => (
            <div
              key={project.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* CS50 Projects Section */}
        <div className="border-t border-border pt-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-space font-semibold text-2xl text-foreground mb-2">
                Harvard CS50AI Projects
              </h3>
              <p className="text-sm text-muted-foreground">
                Academic projects from CS50's Introduction to AI with Python
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => setShowCS50(!showCS50)}
              className="font-mono border-border hover:border-primary hover:text-primary"
            >
              {showCS50 ? (
                <>
                  Hide <ChevronUp className="w-4 h-4 ml-2" />
                </>
              ) : (
                <>
                  Show All ({cs50Projects.length}) <ChevronDown className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>

          {/* CS50 Projects Grid */}
          {showCS50 && (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 animate-fade-in">
              {cs50Projects.map((project, index) => (
                <div
                  key={project.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {/* Compact Card */}
                  <div className="p-4 rounded-lg border border-border bg-card hover:border-primary/30 transition-all duration-300 h-full">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-space font-medium text-sm text-foreground">
                        {project.title}
                      </h4>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {project.tech.slice(0, 2).map((tech) => (
                        <span
                          key={tech}
                          className="px-1.5 py-0.5 text-xs font-mono bg-muted/50 text-muted-foreground rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
