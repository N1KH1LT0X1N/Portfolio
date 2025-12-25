import { skills } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Cpu, Code, Globe, Wrench } from "lucide-react";

const categoryConfig = {
  languages: {
    icon: Code,
    title: "LANGUAGES",
  },
  ml: {
    icon: Cpu,
    title: "ML & AI",
  },
  web: {
    icon: Globe,
    title: "WEB DEV",
  },
  tools: {
    icon: Wrench,
    title: "TOOLS",
  },
};

export const Skills = () => {
  return (
    <section id="skills" className="py-32 relative">
      {/* Red glow */}
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, hsla(350, 75%, 45%, 0.4) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-foreground tracking-wider mb-4">
            EXPERTISE
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A comprehensive toolkit for building intelligent systems
          </p>
        </ScrollReveal>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(skills).map(([category, skillList], index) => {
            const config = categoryConfig[category as keyof typeof categoryConfig];
            const Icon = config.icon;

            return (
              <ScrollReveal key={category} delay={index * 0.05}>
                <GlowCard className="h-full group">
                  <div className="p-6">
                    {/* Category Header */}
                    <div className="flex items-center gap-2 mb-4">
                      <Icon className="w-4 h-4 text-primary" />
                      <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
                        {config.title}
                      </span>
                    </div>

                    {/* Skills List */}
                    <div className="space-y-2">
                      {skillList.map((skill, skillIndex) => (
                        <div
                          key={skill.name}
                          className="flex items-center gap-2 text-sm text-foreground group/skill hover:text-primary transition-colors duration-150 cursor-default"
                          style={{ transitionDelay: `${skillIndex * 25}ms` }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary group-hover/skill:scale-125 transition-transform duration-150" />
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
        <ScrollReveal delay={0.3} className="mt-8">
          <GlowCard variant="featured">
            <div className="p-8">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 rounded-full bg-primary pulse-live" />
                <span className="font-bebas text-xl text-foreground tracking-wide">CURRENT FOCUS</span>
              </div>
              
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded bg-primary/10 border border-primary/30 text-primary text-sm font-medium">
                  Model Context Protocol
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded bg-muted/50 border border-border text-muted-foreground text-sm font-medium hover:text-foreground hover:border-primary/30 transition-colors cursor-default">
                  AI Agents
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded bg-muted/50 border border-border text-muted-foreground text-sm font-medium hover:text-foreground hover:border-primary/30 transition-colors cursor-default">
                  LangChain
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded bg-muted/50 border border-border text-muted-foreground text-sm font-medium hover:text-foreground hover:border-primary/30 transition-colors cursor-default">
                  Deep Learning
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded bg-muted/50 border border-border text-muted-foreground text-sm font-medium hover:text-foreground hover:border-primary/30 transition-colors cursor-default">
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