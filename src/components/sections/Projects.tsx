import { useState, useMemo } from "react";
import { projects } from "@/data/portfolio-data";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Code2, Layers, Bot, Brain, Sparkles, Cpu, Wrench, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { id: "all", label: "ALL PROJECTS", icon: Layers },
  { id: "ai", label: "AI & AGENTS", icon: Brain },
  { id: "mcp", label: "MCP ECOSYSTEM", icon: Bot },
  { id: "ml", label: "ML & STATS", icon: Cpu },
  { id: "tools", label: "DEVTOOLS & SYSTEMS", icon: Wrench },
  { id: "web", label: "MOBILE & WEB", icon: Globe },
];

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);

  const filteredProjects = useMemo(() => {
    let result = projects;
    if (showFeaturedOnly) {
      result = result.filter((p) => p.featured);
    }
    if (activeCategory !== "all") {
      result = result.filter((p) => p.category === activeCategory);
    }
    return result;
  }, [activeCategory, showFeaturedOnly]);

  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      {/* Ambient glows */}
      <div
        className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full opacity-[0.06] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, hsl(var(--primary)) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />
      <div
        className="absolute bottom-1/4 left-0 w-[450px] h-[450px] rounded-full opacity-[0.04] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, hsl(var(--secondary)) 0%, transparent 70%)",
          filter: "blur(90px)",
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>{projects.length} Production & Open-Source Projects</span>
          </div>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground tracking-wider mb-4">
            <span className="text-primary">{"<"}</span>
            PROJECTS
            <span className="text-primary">{" />"}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Production on-device SLMs, Model Context Protocol servers, multi-agent frameworks, and causal ML pipelines
          </p>
        </ScrollReveal>

        {/* Featured Filter Toggle & Category Pills */}
        <ScrollReveal delay={0.08} className="flex flex-col items-center gap-5 mb-14">
          {/* Quick Filter Switch */}
          <div className="inline-flex p-1 rounded-full bg-muted/40 border border-border/50 backdrop-blur-sm">
            <button
              onClick={() => setShowFeaturedOnly(false)}
              className={cn(
                "px-5 py-2 rounded-full text-xs font-mono font-medium transition-all duration-200",
                !showFeaturedOnly
                  ? "bg-foreground text-background shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              All Projects ({projects.length})
            </button>
            <button
              onClick={() => setShowFeaturedOnly(true)}
              className={cn(
                "inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-mono font-medium transition-all duration-200",
                showFeaturedOnly
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/30"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Sparkles className="w-3 h-3" />
              Flagship Only ({projects.filter((p) => p.featured).length})
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              const count =
                cat.id === "all"
                  ? projects.length
                  : projects.filter((p) => p.category === cat.id).length;

              if (count === 0 && cat.id !== "all") return null;

              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all duration-200",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 border border-primary/40"
                      : "bg-card/60 text-muted-foreground border border-border/50 hover:border-primary/30 hover:text-foreground hover:bg-muted/40"
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                  <span
                    className={cn(
                      "px-1.5 py-0.5 text-[10px] font-mono rounded-full",
                      isActive ? "bg-black/20 text-white" : "bg-muted/60 text-muted-foreground"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={cn(
                "transition-all duration-300",
                // First flagship spans 2 cols if wide and we have enough items
                index === 0 && project.featured && "lg:col-span-2 lg:row-span-1"
              )}
            >
              <ProjectCard project={project} isLarge={index === 0 && project.featured} />
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-full bg-muted/40 flex items-center justify-center mx-auto mb-4 border border-border/50">
              <Code2 className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-lg">No projects match the selected filter.</p>
          </div>
        )}
      </div>
    </section>
  );
};