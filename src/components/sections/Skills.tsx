import { skills } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { Cpu, Code, Globe, Wrench } from "lucide-react";

const categoryConfig = {
  languages: {
    icon: Code,
    title: "Languages",
    color: "primary" as const,
  },
  ml: {
    icon: Cpu,
    title: "ML & AI",
    color: "secondary" as const,
  },
  web: {
    icon: Globe,
    title: "Web Development",
    color: "accent" as const,
  },
  tools: {
    icon: Wrench,
    title: "Tools & DevOps",
    color: "primary" as const,
  },
};

export const Skills = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="section-container">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12">
          <Cpu className="w-6 h-6 text-primary" />
          <h2 className="font-space font-bold text-3xl sm:text-4xl text-foreground">
            Tech Stack
          </h2>
          <div className="flex-grow h-px bg-border" />
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {Object.entries(skills).map(([category, skillList], index) => {
            const config = categoryConfig[category as keyof typeof categoryConfig];
            const Icon = config.icon;

            return (
              <GlowCard
                key={category}
                glowColor={config.color}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
              >
                <div className="p-6">
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-muted/50">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-space font-semibold text-lg text-foreground">
                      {config.title}
                    </h3>
                  </div>

                  {/* Skills List */}
                  <div className="flex flex-wrap gap-2">
                    {skillList.map((skill) => (
                      <span
                        key={skill.name}
                        className="tech-badge"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </GlowCard>
            );
          })}
        </div>

        {/* Special Focus */}
        <div className="mt-8">
          <GlowCard glowColor="secondary">
            <div className="p-6 text-center">
              <h3 className="font-space font-semibold text-lg text-foreground mb-3">
                Current Focus
              </h3>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium">
                  <span className="w-2 h-2 rounded-full bg-primary pulse-live" />
                  Model Context Protocol (MCP)
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-secondary/30 bg-secondary/10 text-secondary text-sm font-medium">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  AI Agents
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  LangChain
                </span>
              </div>
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
};
