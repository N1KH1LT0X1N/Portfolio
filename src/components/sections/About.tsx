import { personalInfo, education, stats } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SpotlightText } from "@/components/ui/SpotlightText";
import { MapPin, GraduationCap, Code2, Sparkles, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Subtle ambient glow - positioned lower */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, hsla(350, 75%, 45%, 0.2) 0%, transparent 70%)',
          filter: 'blur(100px)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header with spotlight */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Get to know me</span>
          </div>
          <SpotlightText
            className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-wider mb-4 relative z-10"
            highlightColor="hsl(var(--primary))"
          >
            ABOUT <span className="text-primary">ME</span>
          </SpotlightText>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg relative z-10">
            A passionate developer transforming data into intelligent solutions
          </p>
        </ScrollReveal>

        {/* Bento Grid Layout */}
        <div className="grid lg:grid-cols-3 gap-5">
          {/* Main Stats Card - Large */}
          <ScrollReveal delay={0.1} className="lg:col-span-2 lg:row-span-2">
            <GlowCard variant="featured" className="h-full group">
              <div className="p-8">
                {/* Big stat */}
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-bebas text-7xl sm:text-8xl text-foreground tracking-wide group-hover:text-primary transition-colors duration-500">{stats.cgpa}</span>
                      <span className="text-primary text-3xl font-bebas animate-pulse">+</span>
                    </div>
                    <p className="text-muted-foreground text-sm font-mono tracking-wider">CGPA · DJ SANGHVI</p>
                  </div>
                  
                  {/* Mini visualization - animated bars */}
                  <div className="hidden sm:flex items-end gap-1.5 h-20">
                    {[60, 80, 70, 90, 85, 95, 88].map((h, i) => (
                      <div
                        key={i}
                        className="w-2.5 rounded-t bg-gradient-to-t from-primary/20 to-primary/80 transition-all duration-500 group-hover:from-primary/40 group-hover:to-primary"
                        style={{ 
                          height: `${h}%`,
                          transitionDelay: `${i * 50}ms`
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Action chips */}
                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/30">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Open to Roles
                  </span>
                  <span className="px-4 py-2 rounded-full text-xs font-medium bg-muted/50 text-muted-foreground border border-border hover:border-primary/30 hover:text-primary transition-colors cursor-default">
                    ML Engineering
                  </span>
                  <span className="px-4 py-2 rounded-full text-xs font-medium bg-muted/50 text-muted-foreground border border-border hover:border-primary/30 hover:text-primary transition-colors cursor-default">
                    AI Agents
                  </span>
                  <span className="px-4 py-2 rounded-full text-xs font-medium bg-muted/50 text-muted-foreground border border-border hover:border-primary/30 hover:text-primary transition-colors cursor-default">
                    MCP Servers
                  </span>
                </div>

                {/* Two column info */}
                <div className="grid sm:grid-cols-2 gap-8">
                  <div className="group/card p-4 -m-4 rounded-xl hover:bg-primary/5 transition-colors duration-300">
                    <h3 className="font-bebas text-xl text-foreground tracking-wide mb-2 group-hover/card:text-primary transition-colors">
                      ACADEMIC EXCELLENCE
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Data Science sophomore excelling in machine learning, deep learning, and NLP with a focus on real-world applications.
                    </p>
                  </div>
                  <div className="group/card p-4 -m-4 rounded-xl hover:bg-primary/5 transition-colors duration-300">
                    <h3 className="font-bebas text-xl text-foreground tracking-wide mb-2 group-hover/card:text-primary transition-colors">
                      BUILDER'S MINDSET
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Creating production-ready MCP servers and AI agents that solve complex problems with elegant solutions.
                    </p>
                  </div>
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          {/* Profile Card */}
          <ScrollReveal delay={0.15}>
            <GlowCard className="group hover:scale-[1.02] transition-transform duration-300">
              <div className="p-6 text-center">
                <div className="relative w-24 h-24 mx-auto rounded-xl overflow-hidden border-2 border-primary/30 mb-4 group-hover:border-primary/60 transition-colors duration-300">
                  <img
                    src={personalInfo.avatar}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  {/* Online indicator */}
                  <div className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-background" />
                </div>
                <h3 className="font-bebas text-2xl text-foreground tracking-wide mb-1 group-hover:text-primary transition-colors">
                  {personalInfo.name.toUpperCase()}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {personalInfo.title}
                </p>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3 text-primary" />
                  {personalInfo.location}
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          {/* Education Card */}
          <ScrollReveal delay={0.2}>
            <GlowCard className="group hover:scale-[1.02] transition-transform duration-300">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <GraduationCap className="w-4 h-4 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Education</span>
                </div>
                <h3 className="font-bebas text-xl text-foreground tracking-wide mb-1 group-hover:text-primary transition-colors">
                  {education.shortName}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">
                  B.Tech CSE (Data Science)
                </p>
                <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-primary/10 text-xs text-primary font-mono">
                  {education.period}
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          {/* Quick Stats Row */}
          <ScrollReveal delay={0.25}>
            <GlowCard className="group hover:scale-[1.02] transition-transform duration-300">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:bg-secondary group-hover:text-secondary-foreground transition-all duration-300">
                    <TrendingUp className="w-4 h-4 text-secondary group-hover:text-secondary-foreground" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Growth</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 rounded-lg bg-muted/30 hover:bg-primary/10 transition-colors">
                    <div className="font-bebas text-3xl text-foreground tracking-wide">{stats.repositories}</div>
                    <div className="text-xs text-muted-foreground font-mono">REPOS</div>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-muted/30 hover:bg-secondary/10 transition-colors">
                    <div className="font-bebas text-3xl text-foreground tracking-wide">{stats.hackathons}</div>
                    <div className="text-xs text-muted-foreground font-mono">HACKATHONS</div>
                  </div>
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <GlowCard className="group hover:scale-[1.02] transition-transform duration-300">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <Code2 className="w-4 h-4 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Focus</span>
                </div>
                <div className="space-y-2.5">
                  {[
                    { name: "MCP Servers", color: "primary" },
                    { name: "AI Agents", color: "secondary" },
                    { name: "LangGraph", color: "primary" },
                  ].map((item, i) => (
                    <div 
                      key={item.name}
                      className="flex items-center gap-3 p-2 -mx-2 rounded-lg hover:bg-muted/30 transition-colors cursor-default"
                    >
                      <span className={cn(
                        "w-2 h-2 rounded-full",
                        item.color === "primary" ? "bg-primary" : "bg-secondary"
                      )} />
                      <span className="text-sm text-foreground font-medium">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          <ScrollReveal delay={0.35}>
            <GlowCard className="group hover:scale-[1.02] transition-transform duration-300">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="relative">
                    <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-30" />
                    <span className="relative w-3 h-3 rounded-full bg-emerald-500 block" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Status</span>
                </div>
                <span className="font-bebas text-2xl text-emerald-500 tracking-wide">AVAILABLE</span>
                <p className="text-sm text-muted-foreground mt-2">
                  Seeking ML Dev & AI Engineering roles
                </p>
                <a 
                  href="#contact"
                  className="mt-4 inline-flex items-center gap-2 text-xs text-primary hover:underline font-medium"
                >
                  Get in touch →
                </a>
              </div>
            </GlowCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};