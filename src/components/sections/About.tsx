import { personalInfo, education, stats } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MapPin, GraduationCap, Zap, Code2 } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-32 relative">
      {/* Red spotlight glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-15 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, hsla(350, 75%, 45%, 0.3) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header - WHIPLASH STYLE */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-foreground tracking-wider mb-4">
            ABOUT ME
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A passionate developer transforming data into intelligent solutions
          </p>
        </ScrollReveal>

        {/* Bento Grid Layout */}
        <div className="grid lg:grid-cols-3 gap-4">
          {/* Main Stats Card - Large */}
          <ScrollReveal delay={0.1} className="lg:col-span-2 lg:row-span-2">
            <GlowCard variant="featured" className="h-full group">
              <div className="p-8">
                {/* Big stat */}
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-bebas text-6xl text-foreground tracking-wide">{stats.cgpa}</span>
                      <span className="text-primary text-2xl font-bebas">+</span>
                    </div>
                    <p className="text-muted-foreground text-sm font-mono tracking-wider">CGPA · DJ SANGHVI</p>
                  </div>
                  
                  {/* Mini visualization - red bars */}
                  <div className="hidden sm:flex items-end gap-1 h-16">
                    {[60, 80, 70, 90, 85, 95, 88].map((h, i) => (
                      <div
                        key={i}
                        className="w-2 rounded-sm bg-gradient-to-t from-primary/20 to-primary/60"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Action chips */}
                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="px-3 py-1.5 rounded text-xs font-medium bg-primary/10 text-primary border border-primary/30">
                    ↗ Open to roles
                  </span>
                  <span className="px-3 py-1.5 rounded text-xs font-medium bg-muted/50 text-muted-foreground border border-border">
                    ML Engineering
                  </span>
                  <span className="px-3 py-1.5 rounded text-xs font-medium bg-muted/50 text-muted-foreground border border-border">
                    AI Agents
                  </span>
                </div>

                {/* Two column info */}
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-bebas text-xl text-foreground tracking-wide mb-2">ACADEMIC EXCELLENCE</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Data Science sophomore excelling in machine learning, deep learning, and NLP with a focus on real-world applications.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bebas text-xl text-foreground tracking-wide mb-2">BUILDER'S MINDSET</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Creating production-ready MCP servers and AI agents that solve complex problems with elegant solutions.
                    </p>
                  </div>
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          {/* Profile Card */}
          <ScrollReveal delay={0.2}>
            <GlowCard className="group">
              <div className="p-6 text-center">
                <div className="w-20 h-20 mx-auto rounded overflow-hidden border-2 border-primary/30 mb-4">
                  <img
                    src={personalInfo.avatar}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-bebas text-xl text-foreground tracking-wide mb-1">
                  {personalInfo.name.toUpperCase()}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {personalInfo.title}
                </p>
                <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3 text-primary" />
                  {personalInfo.location}
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          {/* Education Card */}
          <ScrollReveal delay={0.3}>
            <GlowCard className="group">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Education</span>
                </div>
                <h3 className="font-bebas text-lg text-foreground tracking-wide mb-1">
                  {education.shortName}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">
                  CS + Data Science
                </p>
                <p className="text-xs text-primary font-mono">
                  {education.period}
                </p>
              </div>
            </GlowCard>
          </ScrollReveal>

          {/* Quick Stats Row */}
          <ScrollReveal delay={0.4}>
            <GlowCard className="group">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-5 h-5 text-primary" />
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Growth</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="font-bebas text-3xl text-foreground tracking-wide">{stats.repositories}</div>
                    <div className="text-xs text-muted-foreground font-mono">REPOS</div>
                  </div>
                  <div>
                    <div className="font-bebas text-3xl text-foreground tracking-wide">{stats.hackathons}</div>
                    <div className="text-xs text-muted-foreground font-mono">HACKATHONS</div>
                  </div>
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          <ScrollReveal delay={0.5}>
            <GlowCard className="group">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Code2 className="w-5 h-5 text-primary" />
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Focus</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-sm text-foreground">MCP Servers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    <span className="text-sm text-foreground">AI Agents</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                    <span className="text-sm text-foreground">LangChain</span>
                  </div>
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          <ScrollReveal delay={0.6}>
            <GlowCard className="group">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-2 h-2 rounded-full bg-primary pulse-live" />
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Status</span>
                </div>
                <span className="font-bebas text-lg text-foreground tracking-wide">AVAILABLE</span>
                <p className="text-xs text-muted-foreground mt-2">
                  Seeking ML Dev & AI roles
                </p>
              </div>
            </GlowCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};