import { skills } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Cpu, Code, Globe, Wrench, Zap, TrendingUp } from "lucide-react";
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
    title: "ML & AI",
    color: "secondary",
    gradient: "from-secondary/20 to-secondary/5",
  },
  web: {
    icon: Globe,
    title: "WEB DEV",
    color: "primary",
    gradient: "from-primary/20 to-primary/5",
  },
  tools: {
    icon: Wrench,
    title: "TOOLS",
    color: "secondary",
    gradient: "from-secondary/20 to-secondary/5",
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <TrendingUp className="w-4 h-4" />
            <span>Always Learning</span>
          </div>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground tracking-wider mb-4">
            <span className="text-primary">{"{"}</span>
            EXPERTISE
            <span className="text-primary">{"}"}</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            A comprehensive toolkit for building intelligent systems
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
                  <div className={cn(
                    "p-6 h-full bg-gradient-to-br",
                    config.gradient
                  )}>
                    {/* Category Header */}
                    <div className="flex items-center gap-3 mb-5">
                      <div className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300",
                        config.color === "primary" 
                          ? "bg-primary/20 text-primary group-hover:bg-primary group-hover:text-primary-foreground" 
                          : "bg-secondary/20 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground"
                      )}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
                          {config.title}
                        </span>
                        <div className="text-xs text-muted-foreground/60">
                          {skillList.length} skills
                        </div>
                      </div>
                    </div>

                    {/* Skills List */}
                    <div className="space-y-3">
                      {skillList.map((skill, skillIndex) => (
                        <div
                          key={skill.name}
                          className="group/skill flex items-center gap-3 p-2 -mx-2 rounded-lg hover:bg-background/50 transition-all duration-200 cursor-default"
                          style={{ animationDelay: `${skillIndex * 50}ms` }}
                        >
                          <div className={cn(
                            "w-2 h-2 rounded-full transition-all duration-200",
                            config.color === "primary" ? "bg-primary" : "bg-secondary",
                            "group-hover/skill:scale-150 group-hover/skill:shadow-lg",
                            config.color === "primary" ? "group-hover/skill:shadow-primary/50" : "group-hover/skill:shadow-secondary/50"
                          )} />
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

        {/* Current Focus - Large Card */}
        <ScrollReveal delay={0.3} className="mt-10">
          <GlowCard variant="featured">
            <div className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <span className="font-bebas text-xl text-foreground tracking-wide">CURRENT FOCUS</span>
                  <div className="text-xs text-muted-foreground">What I'm diving deep into</div>
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-3">
                {[
                  { name: "Model Context Protocol", primary: true },
                  { name: "AI Agents", primary: false },
                  { name: "LangGraph", primary: false },
                  { name: "Multi-Agent Systems", primary: false },
                  { name: "RAG Pipelines", primary: false },
                ].map((focus, index) => (
                  <span 
                    key={focus.name}
                    className={cn(
                      "inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 cursor-default animate-float-pill",
                      focus.primary 
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30" 
                        : "bg-muted/50 border border-border text-muted-foreground hover:text-foreground hover:border-primary/30 hover:bg-primary/5"
                    )}
                    style={{ 
                      animationDelay: `${index * 0.4}s`,
                      animationDuration: `${3 + index * 0.5}s`,
                    }}
                  >
                    {focus.primary && <Zap className="w-4 h-4" />}
                    {focus.name}
                  </span>
                ))}
              </div>
            </div>
          </GlowCard>
        </ScrollReveal>
      </div>
    </section>
  );
};