import { skills } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Cpu, Code, Globe, Wrench, Sparkles } from "lucide-react";

const categoryConfig = {
  languages: {
    icon: Code,
    title: "Languages",
  },
  ml: {
    icon: Cpu,
    title: "ML & AI",
  },
  web: {
    icon: Globe,
    title: "Web Dev",
  },
  tools: {
    icon: Wrench,
    title: "Tools",
  },
};

export const Skills = () => {
  return (
    <section id="skills" className="py-32 relative">
      {/* Section glow */}
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[400px] rounded-full opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, hsla(160, 40%, 50%, 0.3) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="font-space font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Technical Expertise
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A comprehensive toolkit for building intelligent systems
          </p>
        </ScrollReveal>

        {/* Skills Grid - Bento Style */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(skills).map(([category, skillList], index) => {
            const config = categoryConfig[category as keyof typeof categoryConfig];
            const Icon = config.icon;

            return (
              <ScrollReveal key={category} delay={index * 0.1}>
                <GlowCard
                  variant="glass"
                  glowColor="subtle"
                  className="h-full"
                >
                  <div className="p-6">
                    {/* Category Header */}
                    <div className="flex items-center gap-2 mb-4">
                      <Icon className="w-4 h-4 text-primary" />
                      <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                        {config.title}
                      </span>
                    </div>

                    {/* Skills List */}
                    <div className="space-y-2">
                      {skillList.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex items-center gap-2 text-sm text-foreground"
                        >
                          <span className="w-1 h-1 rounded-full bg-primary/60" />
                          {skill.name}
                        </div>
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Current Focus - Large Card */}
        <ScrollReveal delay={0.4} className="mt-8">
          <GlowCard variant="glass">
            <div className="p-8">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="font-space font-semibold text-foreground">Current Focus</span>
              </div>
              
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground/10 border border-foreground/20 text-foreground text-sm font-medium">
                  <span className="w-2 h-2 rounded-full bg-primary pulse-live" />
                  Model Context Protocol
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border/50 text-muted-foreground text-sm font-medium hover:text-foreground hover:border-foreground/30 transition-colors cursor-default">
                  AI Agents
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border/50 text-muted-foreground text-sm font-medium hover:text-foreground hover:border-foreground/30 transition-colors cursor-default">
                  LangChain
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border/50 text-muted-foreground text-sm font-medium hover:text-foreground hover:border-foreground/30 transition-colors cursor-default">
                  Deep Learning
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border/50 text-muted-foreground text-sm font-medium hover:text-foreground hover:border-foreground/30 transition-colors cursor-default">
                  NLP
                </span>
              </div>
            </div>
          </GlowCard>
        </ScrollReveal>
      </div>
    </section>
  );
};
