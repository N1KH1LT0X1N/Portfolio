import { useState, useMemo } from "react";
import { projects, type Project } from "@/data/portfolio-data";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Code2, Layers, Bot, Brain, Sparkles, Cpu, Wrench, Globe, Github, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { id: "all", label: "ALL PROJECTS", icon: Layers },
  { id: "ai", label: "AI & AGENTS", icon: Brain },
  { id: "mcp", label: "MCP ECOSYSTEM", icon: Bot },
  { id: "ml", label: "ML & STATS", icon: Cpu },
  { id: "tools", label: "DEVTOOLS & SYSTEMS", icon: Wrench },
  { id: "web", label: "MOBILE & WEB", icon: Globe },
];

const statusDot: Record<Project["status"], string> = {
  live: "bg-emerald-500",
  "in-progress": "bg-amber-500",
  archived: "bg-muted-foreground/50",
};

const categoryLabel = (id: Project["category"]) =>
  categories.find((c) => c.id === id)?.label ?? id.toUpperCase();

const stripEmoji = (text: string) => text.replace(/^\p{Emoji}\s*/u, "");

const ARCHIVE_PREVIEW = 8;

const ArchiveRow = ({ project }: { project: Project }) => (
  <div className="group flex items-center gap-4 px-5 sm:px-6 py-3.5 border-b border-border/40 last:border-b-0 hover:bg-muted/20 transition-colors">
    <span
      className={cn("w-2 h-2 rounded-full flex-shrink-0", statusDot[project.status])}
      title={project.status}
    />
    <div className="flex-1 min-w-0">
      <div className="flex items-baseline gap-2.5 flex-wrap">
        <h4 className="font-bebas text-lg text-foreground tracking-wide group-hover:text-primary transition-colors leading-tight">
          {project.title.toUpperCase()}
        </h4>
        <span className="text-[10px] font-mono text-muted-foreground/80 uppercase tracking-wider">
          {categoryLabel(project.category)}
        </span>
      </div>
      <p className="text-xs text-muted-foreground truncate">
        {stripEmoji(project.description)}
      </p>
    </div>
    <div className="hidden md:flex items-center gap-1.5 flex-shrink-0">
      {project.tech.slice(0, 3).map((tech) => (
        <span
          key={tech}
          className="px-2 py-0.5 rounded text-[10px] font-mono bg-muted/40 text-muted-foreground"
        >
          {tech}
        </span>
      ))}
    </div>
    <div className="flex items-center gap-1 flex-shrink-0">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
          aria-label={`${project.title} source repository`}
        >
          <Github className="w-4 h-4" />
        </a>
      )}
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 rounded-md text-primary hover:bg-primary/10 transition-colors"
          aria-label={`${project.title} live demo`}
        >
          <ExternalLink className="w-4 h-4" />
        </a>
      )}
    </div>
  </div>
);

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [expanded, setExpanded] = useState(false);

  const filteredProjects = useMemo(
    () =>
      activeCategory === "all"
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const featured = filteredProjects.filter((p) => p.featured);
  const archive = filteredProjects.filter((p) => !p.featured);
  const visibleArchive = expanded ? archive : archive.slice(0, ARCHIVE_PREVIEW);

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

        {/* Category Filter Pills */}
        <ScrollReveal delay={0.08} className="flex flex-col items-center gap-5 mb-14">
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

        {/* Flagship Cards */}
        {featured.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((project, index) => (
              <div
                key={project.id}
                className={cn(
                  "transition-all duration-300",
                  index === 0 && "lg:col-span-2 lg:row-span-1"
                )}
              >
                <ProjectCard project={project} isLarge={index === 0} />
              </div>
            ))}
          </div>
        )}

        {/* Project Archive */}
        {archive.length > 0 && (
          <div className={cn(featured.length > 0 && "mt-12")}>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px flex-1 bg-border/50" />
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
                Archive · {archive.length} more
              </span>
              <span className="h-px flex-1 bg-border/50" />
            </div>

            <GlowCard enableHoverGlow={false} className="overflow-hidden">
              <div>
                {visibleArchive.map((project) => (
                  <ArchiveRow key={project.id} project={project} />
                ))}
              </div>
            </GlowCard>

            {archive.length > ARCHIVE_PREVIEW && (
              <div className="flex justify-center mt-6">
                <button
                  onClick={() => setExpanded((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-mono font-medium bg-muted/40 border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/30 hover:bg-muted/60 transition-all duration-200"
                >
                  {expanded ? (
                    <>
                      <ChevronUp className="w-3.5 h-3.5" />
                      Show fewer
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-3.5 h-3.5" />
                      Show all {archive.length} projects
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}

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
