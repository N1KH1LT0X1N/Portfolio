import { useState, useMemo } from "react";
import { featuredProjects, cs50Projects } from "@/data/portfolio-data";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Code2, ChevronDown, ChevronUp, Layers, Bot, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const categories = [
  { id: "all", label: "ALL", icon: Layers },
  { id: "mcp", label: "MCP", icon: Bot },
  { id: "ai", label: "AI", icon: Brain },
  { id: "ml", label: "ML", icon: Code2 },
];

export const Projects = () => {
  const [showCS50, setShowCS50] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = useMemo(() => 
    activeCategory === "all" 
      ? featuredProjects 
      : featuredProjects.filter(p => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <section id="projects" className="py-32 relative">
      {/* Amber spotlight glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, hsla(35, 60%, 50%, 0.4) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-12">
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-foreground tracking-wider mb-4">
            PROJECTS
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Where each project is an intelligent agent and every line of code builds toward the future
          </p>
        </ScrollReveal>

        {/* Category Filter - Sharp, minimal */}
        <ScrollReveal delay={0.1} className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2 rounded text-sm font-medium transition-all duration-150",
                  isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-card text-muted-foreground border border-border hover:border-primary/50 hover:text-foreground"
                )}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
              </button>
            );
          })}
        </ScrollReveal>

        {/* Featured Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {filteredProjects.map((project, index) => (
            <ScrollReveal
              key={project.id}
              delay={index * 0.05}
              className={cn(
                index === 0 && "md:col-span-2 lg:col-span-1"
              )}
            >
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>

        {/* CS50 Projects Section */}
        <ScrollReveal delay={0.2}>
          <GlowCard className="overflow-hidden">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bebas text-2xl text-foreground tracking-wide mb-1">
                    HARVARD CS50AI
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Academic projects from CS50's Introduction to AI with Python
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCS50(!showCS50)}
                  className="rounded border-border hover:border-primary hover:text-primary"
                >
                  {showCS50 ? (
                    <>
                      HIDE <ChevronUp className="w-4 h-4 ml-1" />
                    </>
                  ) : (
                    <>
                      SHOW ALL <ChevronDown className="w-4 h-4 ml-1" />
                    </>
                  )}
                </Button>
              </div>

              {/* CS50 Projects Grid */}
              <div className={cn(
                "grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 transition-all duration-200",
                showCS50 ? "opacity-100" : "opacity-70"
              )}>
                {(showCS50 ? cs50Projects : cs50Projects.slice(0, 5)).map((project) => (
                  <div
                    key={project.id}
                    className="p-4 rounded bg-muted/30 border border-border hover:border-primary/30 transition-all duration-150"
                  >
                    <h4 className="font-medium text-sm text-foreground mb-1">
                      {project.title}
                    </h4>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {project.tech.slice(0, 2).map((tech) => (
                        <span
                          key={tech}
                          className="px-1.5 py-0.5 text-[10px] font-mono bg-background/50 text-muted-foreground rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </GlowCard>
        </ScrollReveal>
      </div>
    </section>
  );
};