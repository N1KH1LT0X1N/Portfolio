import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalProjects, hackathonProjects, cs50Projects } from "@/data/portfolio-data";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Code2, ChevronDown, ChevronUp, Layers, Bot, Brain, Rocket, Trophy, GitFork, Sparkles, GraduationCap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const categories = [
  { id: "all", label: "ALL", icon: Layers },
  { id: "mcp", label: "MCP", icon: Bot },
  { id: "ai", label: "AI", icon: Brain },
  { id: "ml", label: "ML", icon: Code2 },
  { id: "web", label: "WEB", icon: Globe },
];

export const Projects = () => {
  const [showCS50, setShowCS50] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeTab, setActiveTab] = useState<"personal" | "hackathon">("personal");

  const currentProjects = activeTab === "personal" ? personalProjects : hackathonProjects;

  const filteredProjects = useMemo(() => 
    activeCategory === "all" 
      ? currentProjects 
      : currentProjects.filter(p => p.category === activeCategory),
    [activeCategory, currentProjects]
  );

  const projectCounts = useMemo(() => ({
    personal: personalProjects.length,
    hackathon: hackathonProjects.length,
    total: personalProjects.length + hackathonProjects.length,
  }), []);

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full opacity-[0.07] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, hsl(var(--primary)) 0%, transparent 70%)',
          filter: 'blur(100px)',
        }}
      />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full opacity-[0.05] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, hsl(var(--secondary)) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>{projectCounts.total} Projects Built</span>
          </div>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground tracking-wider mb-4">
            <span className="text-primary">{"<"}</span>
            PROJECTS
            <span className="text-primary">{" />"}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Where each project is an intelligent agent and every line of code builds toward the future
          </p>
        </ScrollReveal>

        {/* Project Type Tabs - Enhanced */}
        <ScrollReveal delay={0.05} className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-10">
          <button
            onClick={() => { setActiveTab("personal"); setActiveCategory("all"); }}
            className={cn(
              "group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-sm font-semibold transition-all duration-300 border-2 overflow-hidden",
              activeTab === "personal"
                ? "bg-gradient-to-br from-primary/20 to-primary/5 text-foreground border-primary shadow-xl shadow-primary/20"
                : "bg-card/50 text-muted-foreground border-border/50 hover:border-primary/30 hover:text-foreground hover:bg-card"
            )}
          >
            {/* Animated background */}
            {activeTab === "personal" && (
              <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 animate-shimmer" />
            )}
            <div className={cn(
              "relative flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-300",
              activeTab === "personal" 
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/40" 
                : "bg-muted/50 text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary"
            )}>
              <Rocket className="w-5 h-5" />
            </div>
            <div className="relative text-left">
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-0.5">Original</div>
              <div className="font-bebas text-xl tracking-wide">PERSONAL PROJECTS</div>
            </div>
            <span className={cn(
              "relative ml-2 px-2.5 py-1 text-xs font-mono rounded-md transition-all",
              activeTab === "personal"
                ? "bg-primary/20 text-primary"
                : "bg-muted/50 text-muted-foreground"
            )}>
              {projectCounts.personal}
            </span>
          </button>

          <button
            onClick={() => { setActiveTab("hackathon"); setActiveCategory("all"); }}
            className={cn(
              "group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-sm font-semibold transition-all duration-300 border-2 overflow-hidden",
              activeTab === "hackathon"
                ? "bg-gradient-to-br from-secondary/20 to-secondary/5 text-foreground border-secondary shadow-xl shadow-secondary/20"
                : "bg-card/50 text-muted-foreground border-border/50 hover:border-secondary/30 hover:text-foreground hover:bg-card"
            )}
          >
            {activeTab === "hackathon" && (
              <div className="absolute inset-0 bg-gradient-to-r from-secondary/0 via-secondary/10 to-secondary/0 animate-shimmer" />
            )}
            <div className={cn(
              "relative flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-300",
              activeTab === "hackathon" 
                ? "bg-secondary text-secondary-foreground shadow-lg shadow-secondary/40" 
                : "bg-muted/50 text-muted-foreground group-hover:bg-secondary/20 group-hover:text-secondary"
            )}>
              <Trophy className="w-5 h-5" />
            </div>
            <div className="relative text-left">
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-0.5">Competition</div>
              <div className="font-bebas text-xl tracking-wide">HACKATHON PROJECTS</div>
            </div>
            <span className={cn(
              "relative ml-2 px-2.5 py-1 text-xs font-mono rounded-md transition-all",
              activeTab === "hackathon"
                ? "bg-secondary/20 text-secondary"
                : "bg-muted/50 text-muted-foreground"
            )}>
              {projectCounts.hackathon}
            </span>
          </button>
        </ScrollReveal>

        {/* Category Filter Pills */}
        <ScrollReveal delay={0.1} className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            const count = cat.id === "all" 
              ? currentProjects.length 
              : currentProjects.filter(p => p.category === cat.id).length;
            
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200",
                  isActive 
                    ? "bg-foreground text-background shadow-lg" 
                    : "bg-muted/30 text-muted-foreground border border-border/50 hover:border-foreground/30 hover:text-foreground hover:bg-muted/50"
                )}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
                <span className={cn(
                  "px-1.5 py-0.5 text-xs rounded-full transition-colors",
                  isActive ? "bg-background/20 text-background" : "bg-background/10 text-muted-foreground"
                )}>
                  {count}
                </span>
              </button>
            );
          })}
        </ScrollReveal>

        {/* Projects Grid - Bento Style with AnimatePresence */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                transition={{ duration: 0.3, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  index === 0 && filteredProjects.length >= 4 && "lg:col-span-2 lg:row-span-1"
                )}
              >
                <div className="relative h-full">
                  {/* Forked badge */}
                  {project.isForked && (
                    <div className="absolute -top-3 -right-3 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-[11px] font-semibold shadow-lg shadow-secondary/30 border border-secondary/50">
                      <GitFork className="w-3.5 h-3.5" />
                      COLLAB
                    </div>
                  )}
                  <ProjectCard project={project} isLarge={index === 0 && filteredProjects.length >= 4} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
              <Code2 className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-lg">No projects in this category yet.</p>
          </div>
        )}

        {/* CS50 Academic Projects */}
        <ScrollReveal delay={0.2}>
          <GlowCard className="overflow-hidden" variant="accent">
            <div className="p-8">
              {/* Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#a41034] to-[#8a0e2d] flex items-center justify-center shadow-lg shadow-[#a41034]/20">
                    <GraduationCap className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bebas text-2xl sm:text-3xl text-foreground tracking-wide mb-1">
                      HARVARD CS50AI
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      10 AI projects from CS50's Introduction to Artificial Intelligence with Python
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setShowCS50(!showCS50)}
                  className="rounded-full border-border/50 hover:border-primary hover:text-primary px-5"
                >
                  {showCS50 ? (
                    <>
                      COLLAPSE <ChevronUp className="w-4 h-4 ml-2" />
                    </>
                  ) : (
                    <>
                      VIEW ALL {cs50Projects.length} <ChevronDown className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>

              {/* CS50 Projects Grid */}
              <div className={cn(
                "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 transition-all duration-300",
                showCS50 ? "opacity-100" : "opacity-80"
              )}>
                {(showCS50 ? cs50Projects : cs50Projects.slice(0, 5)).map((project, index) => (
                  <div
                    key={project.id}
                    className={cn(
                      "group p-4 rounded-xl bg-gradient-to-br from-muted/40 to-muted/20 border border-border/50",
                      "hover:border-primary/40 hover:from-primary/10 hover:to-primary/5",
                      "transition-all duration-300 hover:shadow-lg hover:shadow-primary/5",
                      "hover:-translate-y-1"
                    )}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center text-primary text-xs font-mono">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                      <h4 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors truncate">
                        {project.title}
                      </h4>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {project.tech.slice(0, 2).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[10px] font-medium bg-background/60 text-muted-foreground rounded-full border border-border/30"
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