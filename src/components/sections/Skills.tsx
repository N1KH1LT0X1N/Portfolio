import { skills } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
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
        <div className="text-center mb-16">
          <h2 className="font-space font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Your Palette Financial
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Watch your skills grow in a thriving ecosystem of technologies
          </p>
        </div>

        {/* Skills Grid - Bento Style */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(skills).map(([category, skillList], index) => {
            const config = categoryConfig[category as keyof typeof categoryConfig];
            const Icon = config.icon;

            return (
              <GlowCard
                key={category}
                variant="glass"
                glowColor="subtle"
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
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
            );
          })}
        </div>

        {/* Current Focus - Large Card */}
        <GlowCard variant="glass" className="mt-8">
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
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border/50 text-muted-foreground text-sm font-medium hover:text-foreground hover:border-foreground/30 transition-colors">
                AI Agents
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border/50 text-muted-foreground text-sm font-medium hover:text-foreground hover:border-foreground/30 transition-colors">
                LangChain
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border/50 text-muted-foreground text-sm font-medium hover:text-foreground hover:border-foreground/30 transition-colors">
                Tokenized Trust
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border/50 text-muted-foreground text-sm font-medium hover:text-foreground hover:border-foreground/30 transition-colors">
                Deep Learning
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border/50 text-muted-foreground text-sm font-medium hover:text-foreground hover:border-foreground/30 transition-colors">
                NLP
              </span>
            </div>
          </div>
        </GlowCard>
      </div>
    </section>
  );
};
