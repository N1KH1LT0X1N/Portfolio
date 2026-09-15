import { skills } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Cpu, Code, Wrench, Sparkles, Brain } from "lucide-react";
import { cn } from "@/lib/utils";

const categoryConfig = {
  languages: {
    icon: Code,
    title: "LANGUAGES",
    color: "primary",
    gradient: "from-primary/20 to-primary/5",
  },
  ml: {
    icon: Cpu,
    title: "ML & STATS",
    color: "secondary",
    gradient: "from-secondary/20 to-secondary/5",
  },
  ai: {
    icon: Brain,
    title: "AI & AGENTS",
    color: "primary",
    gradient: "from-primary/20 to-primary/5",
  },
  tools: {
    icon: Wrench,
    title: "SYSTEMS & TOOLS",
    color: "secondary",
    gradient: "from-secondary/20 to-secondary/5",
  },
};

export const Skills = () => {
  return (
    <section id="skills" className="py-28 relative">
      {/* Subtle background glow */}
      <div
        className="absolute bottom-0 left-1/4 w-[500px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, hsla(350, 75%, 45%, 0.4) 0%, transparent 70%)",
          filter: "blur(90px)",
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground tracking-wider mb-4">
            <span className="text-primary">{"{"}</span>
            EXPERTISE
            <span className="text-primary">{"}"}</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            A comprehensive toolkit engineered for high-throughput AI agents, on-device SLMs, and scalable ML systems
          </p>
        </ScrollReveal>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {Object.entries(skills).map(([category, skillList], index) => {
            const config = categoryConfig[category as keyof typeof categoryConfig];
            const Icon = config.icon;

            return (
              <ScrollReveal key={category} delay={index * 0.08}>
                <GlowCard className="h-full group hover:scale-[1.02] transition-transform duration-300">
                  <div className={cn("p-6 h-full bg-gradient-to-br", config.gradient)}>
                    {/* Category Header */}
                    <div className="flex items-center gap-3 mb-5">
                      <div
                        className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300",
                          config.color === "primary"
                            ? "bg-primary/20 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                            : "bg-secondary/20 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground"
                        )}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
                          {config.title}
                        </span>
                        <div className="text-xs text-muted-foreground/60">{skillList.length} skills</div>
                      </div>
                    </div>

                    {/* Skills List */}
                    <div className="space-y-2.5">
                      {skillList.map((skill, skillIndex) => (
                        <div
                          key={skill.name}
                          className="group/skill flex items-center gap-3 p-2 -mx-2 rounded-lg hover:bg-background/60 transition-all duration-200 cursor-default"
                          style={{ animationDelay: `${skillIndex * 50}ms` }}
                        >
                          <div
                            className={cn(
                              "w-2 h-2 rounded-full transition-all duration-200",
                              config.color === "primary" ? "bg-primary" : "bg-secondary",
                              "group-hover/skill:scale-150 group-hover/skill:shadow-lg",
                              config.color === "primary"
                                ? "group-hover/skill:shadow-primary/50"
                                : "group-hover/skill:shadow-secondary/50"
                            )}
                          />
                          <span className="text-sm text-foreground font-medium group-hover/skill:text-primary transition-colors">
                            {skill.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};