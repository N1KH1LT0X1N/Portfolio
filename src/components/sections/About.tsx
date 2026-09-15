import { personalInfo, education, stats } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MapPin, GraduationCap, Telescope, TrendingUp, Sparkles, Terminal, Award } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-28 relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, hsla(350, 75%, 45%, 0.2) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header with spotlight */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Identity & Background</span>
          </div>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground tracking-wider mb-4 relative z-10">
            ABOUT <span className="text-primary">ME</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg relative z-10">
            Applied AI Engineer building on-device SLM systems, autonomous agent architectures, and resilient ML backends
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
                      <span className="font-bebas text-7xl sm:text-8xl text-foreground tracking-wide group-hover:text-primary transition-colors duration-500">
                        {stats.cgpa}
                      </span>
                      <span className="text-primary text-3xl font-bebas animate-pulse">/10</span>
                    </div>
                    <p className="text-muted-foreground text-sm font-mono tracking-wider">
                      CGPA · SVKM'S DJSCE (DATA SCIENCE)
                    </p>
                  </div>

                  {/* Visual telemetry bars */}
                  <div className="hidden sm:flex items-end gap-1.5 h-20">
                    {[65, 80, 72, 90, 86, 96, 92].map((h, i) => (
                      <div
                        key={i}
                        className="w-2.5 rounded-t bg-gradient-to-t from-primary/20 to-primary/80 transition-all duration-500 group-hover:from-primary/40 group-hover:to-primary"
                        style={{
                          height: `${h}%`,
                          transitionDelay: `${i * 50}ms`,
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Action chips */}
                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/30">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Open to ML Dev Roles
                  </span>
                  <span className="px-4 py-2 rounded-full text-xs font-medium bg-muted/50 text-muted-foreground border border-border hover:border-primary/30 hover:text-primary transition-colors cursor-default">
                    On-Device SLMs (LiteRT-LM)
                  </span>
                  <span className="px-4 py-2 rounded-full text-xs font-medium bg-muted/50 text-muted-foreground border border-border hover:border-primary/30 hover:text-primary transition-colors cursor-default">
                    FastMCP Architecture
                  </span>
                  <span className="px-4 py-2 rounded-full text-xs font-medium bg-muted/50 text-muted-foreground border border-border hover:border-primary/30 hover:text-primary transition-colors cursor-default">
                    Multi-Agent RAG
                  </span>
                </div>

                {/* Two column info */}
                <div className="grid sm:grid-cols-2 gap-8">
                  <div className="group/card p-4 -m-4 rounded-xl hover:bg-primary/5 transition-colors duration-300">
                    <h3 className="font-bebas text-xl text-foreground tracking-wide mb-2 group-hover/card:text-primary transition-colors">
                      RIGOROUS FOUNDATIONS
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Pre-final Data Science undergraduate combining deep theoretical ML fundamentals with hard programmatic guarantees — zero-leakage holdouts, deterministic JSON schema scoring, and comprehensive CI test suites.
                    </p>
                  </div>
                  <div className="group/card p-4 -m-4 rounded-xl hover:bg-primary/5 transition-colors duration-300">
                    <h3 className="font-bebas text-xl text-foreground tracking-wide mb-2 group-hover/card:text-primary transition-colors">
                      PRODUCTION-READY BUILDER
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Creator of Cairn (on-device disaster triage), Project Aether (Anthropic x Gradio 4th Place, 15x scraping speedup), and Parmar (outbound voice qualification with 789 automated tests).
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
                <div className="relative w-24 h-24 mx-auto rounded-xl overflow-hidden border-2 border-primary/30 mb-4 group-hover:border-primary/60 transition-colors duration-300 shadow-md">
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
                <p className="text-sm text-muted-foreground mb-3 font-medium">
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
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-primary/10 text-xs text-primary font-mono font-semibold">
                  {education.period} · CGPA 9.14
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          {/* Quick Stats */}
          <ScrollReveal delay={0.25}>
            <GlowCard className="group hover:scale-[1.02] transition-transform duration-300">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:bg-secondary group-hover:text-secondary-foreground transition-all duration-300">
                    <TrendingUp className="w-4 h-4 text-secondary group-hover:text-secondary-foreground" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Telemetry</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-3 rounded-lg bg-muted/30 hover:bg-primary/10 transition-colors">
                    <div className="font-bebas text-3xl text-foreground tracking-wide">{stats.repositories}</div>
                    <div className="text-xs text-muted-foreground font-mono">REPOS</div>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-muted/30 hover:bg-secondary/10 transition-colors">
                    <div className="font-bebas text-3xl text-foreground tracking-wide">{stats.followers}</div>
                    <div className="text-xs text-muted-foreground font-mono">FOLLOWERS</div>
                  </div>
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          {/* Research & Discovery Highlight Card (Replacing the old Focus card) */}
          <ScrollReveal delay={0.3}>
            <GlowCard className="group hover:scale-[1.02] transition-transform duration-300">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-black transition-all duration-300">
                    <Telescope className="w-4 h-4 text-amber-500 group-hover:text-black" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Discovery</span>
                </div>
                <div className="font-bebas text-2xl text-amber-500 tracking-wide mb-1">
                  3 ASTEROIDS DISCOVERED
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                  Preliminary near-Earth asteroid candidates cataloged via NASA & IASC astronomical analysis.
                </p>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 text-xs font-mono">
                  <Award className="w-3.5 h-3.5" />
                  IASC x NASA · Dec 2025
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          {/* Status & Live Terminal Link */}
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
                <span className="font-bebas text-2xl text-emerald-500 tracking-wide">READY TO SHIP</span>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                  Seeking Applied AI Engineer & ML Developer roles.
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline font-medium"
                  >
                    Get in touch →
                  </a>
                  <a
                    href={personalInfo.terminal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground font-mono bg-muted/40 px-2 py-1 rounded"
                  >
                    <Terminal className="w-3 h-3" />
                    CLI View
                  </a>
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};