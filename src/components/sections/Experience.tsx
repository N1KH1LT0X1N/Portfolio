import { experience } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MapPin, ArrowRight } from "lucide-react";

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative">
      <div className="section-container relative z-10">
        {/* Section Header with spotlight */}
        <ScrollReveal className="text-center mb-16 spotlight-header">
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-foreground tracking-wider mb-4 relative z-10">
            EXPERIENCE
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto relative z-10">
            Exploring opportunities and building expertise
          </p>
        </ScrollReveal>

        {/* Experience Card */}
        <ScrollReveal delay={0.1}>
          <div className="max-w-3xl mx-auto">
            {experience.map((exp) => (
              <GlowCard key={exp.id} variant="featured" className="relative overflow-visible">
                {/* Status indicator */}
                <div className="absolute -top-3 left-6">
                  <div className="flex items-center gap-2 px-3 py-1 rounded bg-background border border-primary/30">
                    <span className="w-2 h-2 rounded-full bg-primary pulse-live" />
                    <span className="text-xs font-mono text-primary tracking-wider">ACTIVE</span>
                  </div>
                </div>

                <div className="p-8 pt-10">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <h3 className="font-bebas text-3xl text-foreground tracking-wide mb-2">
                        {exp.role.toUpperCase()}
                      </h3>
                      <p className="text-primary font-medium text-lg">{exp.organization}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground mb-1 font-mono">{exp.period}</div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="w-3 h-3 text-primary" />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-primary/20 mb-6" />

                  {/* Highlights */}
                  <div className="space-y-4">
                    {exp.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-start gap-3 group">
                        <div className="w-6 h-6 rounded bg-muted/50 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-primary/20 transition-colors">
                          <ArrowRight className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">{highlight}</p>
                      </div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-border">
                    <div className="text-center">
                      <div className="font-bebas text-2xl text-foreground tracking-wide">7</div>
                      <div className="text-xs text-muted-foreground font-mono">FIFA SEASONS</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bebas text-2xl text-foreground tracking-wide">1</div>
                      <div className="text-xs text-muted-foreground font-mono">PROBLEM SETS</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bebas text-2xl text-primary tracking-wide">∞</div>
                      <div className="text-xs text-muted-foreground font-mono">LEARNING</div>
                    </div>
                  </div>
                </div>
              </GlowCard>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};