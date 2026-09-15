import { experience } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MapPin, ArrowRight, Briefcase } from "lucide-react";

export const Experience = () => {
  return (
    <section id="experience" className="py-28 relative">
      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Briefcase className="w-4 h-4" />
            <span>Research Track Record</span>
          </div>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground tracking-wider mb-4 relative z-10">
            EXPERI<span className="text-primary">ENCE</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg relative z-10">
            Federated learning research, privacy preservation, and empirical reproducibility at scale
          </p>
        </ScrollReveal>

        {/* Experience Cards */}
        <div className="max-w-3xl mx-auto space-y-6">
          {experience.map((exp, index) => (
            <ScrollReveal key={exp.id} delay={index * 0.1}>
              <GlowCard variant="featured" className="relative overflow-visible">
                {/* Status indicator */}
                <div className="absolute -top-3 left-6 z-20">
                  <div className="flex items-center gap-2 px-3 py-1 rounded bg-background border border-primary/30 shadow-md">
                    <span className="w-2 h-2 rounded-full bg-primary pulse-live" />
                    <span className="text-xs font-mono text-primary font-semibold tracking-wider">
                      {exp.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="p-8 pt-10">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <h3 className="font-bebas text-3xl text-foreground tracking-wide mb-1">
                        {exp.role.toUpperCase()}
                      </h3>
                      <p className="text-primary font-medium text-lg">{exp.organization}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground mb-1 font-mono">{exp.period}</div>
                      <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                        <MapPin className="w-3.5 h-3.5 text-primary" />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-border/60 mb-6" />

                  {/* Highlights */}
                  <div className="space-y-3.5 mb-8">
                    {exp.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-start gap-3 group">
                        <div className="w-5 h-5 rounded bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-primary/20 transition-colors">
                          <ArrowRight className="w-3 h-3 text-primary" />
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">{highlight}</p>
                      </div>
                    ))}
                  </div>

                  {/* Metrics */}
                  {exp.metrics && (
                    <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border/50">
                      {exp.metrics.map((metric, mIdx) => (
                        <div key={mIdx} className="text-center p-3 rounded-lg bg-muted/20 border border-border/30">
                          <div className="font-bebas text-2xl md:text-3xl text-foreground tracking-wide">
                            {metric.value}
                          </div>
                          <div className="text-[11px] text-muted-foreground font-mono tracking-wider mt-0.5">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};