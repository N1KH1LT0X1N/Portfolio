import { personalInfo, education, stats } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MapPin, GraduationCap, Sparkles, Zap, Code2 } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-32 relative">
      {/* Section glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, hsla(160, 30%, 40%, 0.3) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header - Cleaner */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="font-space font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Meet Marvellous Insights
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A passionate developer transforming data into intelligent solutions through machine learning and AI innovation.
          </p>
        </ScrollReveal>

        {/* Bento Grid Layout - Like Reference */}
        <div className="grid lg:grid-cols-3 gap-4">
          {/* Main Stats Card - Large */}
          <ScrollReveal delay={0.1} className="lg:col-span-2 lg:row-span-2">
            <GlowCard variant="glass" className="h-full">
              <div className="p-8">
                {/* Big stat */}
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-space font-bold text-5xl text-foreground">{stats.cgpa}</span>
                      <span className="text-primary text-xl">+</span>
                    </div>
                    <p className="text-muted-foreground text-sm">CGPA · DJ Sanghvi</p>
                  </div>
                  
                  {/* Mini visualization */}
                  <div className="hidden sm:flex items-end gap-1 h-16">
                    {[60, 80, 70, 90, 85, 95, 88].map((h, i) => (
                      <div
                        key={i}
                        className="w-2 rounded-full bg-gradient-to-t from-muted to-foreground/30"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Action chips - like reference */}
                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-muted/50 text-muted-foreground border border-border/50">
                    ↗ Open to roles
                  </span>
                  <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-foreground/10 text-foreground border border-foreground/20">
                    ⚡ ML Engineering
                  </span>
                  <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-muted/50 text-muted-foreground border border-border/50">
                    AI Agents
                  </span>
                </div>

                {/* Two column info */}
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-space font-semibold text-foreground mb-2">Academic Excellence</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Data Science sophomore excelling in machine learning, deep learning, and NLP with a focus on real-world applications.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-space font-semibold text-foreground mb-2">Builder's Mindset</h3>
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
            <GlowCard variant="glass">
              <div className="p-6 text-center">
                <div className="w-20 h-20 mx-auto rounded-2xl overflow-hidden border-2 border-border/50 mb-4">
                  <img
                    src={personalInfo.avatar}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-space font-semibold text-lg text-foreground mb-1">
                  {personalInfo.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {personalInfo.title}
                </p>
                <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  {personalInfo.location}
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          {/* Education Card */}
          <ScrollReveal delay={0.3}>
            <GlowCard variant="glass">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Education</span>
                </div>
                <h3 className="font-space font-semibold text-foreground mb-1">
                  {education.shortName}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">
                  CS + Data Science
                </p>
                <p className="text-xs text-muted-foreground">
                  {education.period}
                </p>
              </div>
            </GlowCard>
          </ScrollReveal>

          {/* Quick Stats Row */}
          <ScrollReveal delay={0.4}>
            <GlowCard variant="glass">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-5 h-5 text-primary" />
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Growth</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="font-space font-bold text-2xl text-foreground">{stats.repositories}</div>
                    <div className="text-xs text-muted-foreground">Repos</div>
                  </div>
                  <div>
                    <div className="font-space font-bold text-2xl text-foreground">{stats.hackathons}</div>
                    <div className="text-xs text-muted-foreground">Hackathons</div>
                  </div>
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          <ScrollReveal delay={0.5}>
            <GlowCard variant="glass">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Code2 className="w-5 h-5 text-primary" />
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Focus</span>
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
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span className="text-sm text-foreground">LangChain</span>
                  </div>
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          <ScrollReveal delay={0.6}>
            <GlowCard variant="glass">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Status</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent pulse-live" />
                  <span className="text-sm text-foreground">Open to Opportunities</span>
                </div>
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
