import { extracurriculars } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Users, Award, ArrowRight, MapPin } from "lucide-react";

export const Extracurriculars = () => {
  return (
    <section id="extracurriculars" className="py-28 relative overflow-hidden">
      {/* Subtle ambient accent */}
      <div
        className="absolute top-1/2 right-1/4 w-[500px] h-[300px] rounded-full opacity-[0.07] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, hsl(var(--primary)) 0%, transparent 70%)",
          filter: "blur(90px)",
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Users className="w-4 h-4" />
            <span>Community Leadership</span>
          </div>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground tracking-wider mb-4">
            EXTRA<span className="text-primary">CURRICULARS</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Guiding technical verticals, designing algorithmic challenges, and fostering developer communities
          </p>
        </ScrollReveal>

        {/* Extracurricular Cards */}
        <div className="max-w-3xl mx-auto space-y-6">
          {extracurriculars.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 0.1}>
              <GlowCard variant="featured" className="relative overflow-visible">
                {/* Active badge */}
                <div className="absolute -top-3 left-6 z-20">
                  <div className="flex items-center gap-2 px-3 py-1 rounded bg-background border border-primary/30 shadow-md">
                    <span className="w-2 h-2 rounded-full bg-primary pulse-live" />
                    <span className="text-xs font-mono text-primary font-semibold tracking-wider">
                      {item.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="p-8 pt-10">
                  {/* Card Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Award className="w-5 h-5 text-primary" />
                        <h3 className="font-bebas text-3xl text-foreground tracking-wide">
                          {item.role.toUpperCase()}
                        </h3>
                      </div>
                      <p className="text-primary font-medium text-lg">{item.organization}</p>
                    </div>

                    <div className="text-right">
                      <div className="text-sm text-muted-foreground mb-1 font-mono">{item.period}</div>
                      <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                        <MapPin className="w-3.5 h-3.5 text-primary" />
                        {item.location}
                      </div>
                    </div>
                  </div>

                  <div className="h-px bg-border/60 mb-6" />

                  {/* Highlights */}
                  <div className="space-y-3.5 mb-8">
                    {item.highlights.map((highlight, hIndex) => (
                      <div key={hIndex} className="flex items-start gap-3 group">
                        <div className="w-5 h-5 rounded bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-primary/20 transition-colors">
                          <ArrowRight className="w-3 h-3 text-primary" />
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">{highlight}</p>
                      </div>
                    ))}
                  </div>

                  {/* Impact Metrics */}
                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border/50">
                    {item.metrics.map((metric, mIndex) => (
                      <div key={mIndex} className="text-center p-3 rounded-lg bg-muted/20 border border-border/30">
                        <div className="font-bebas text-2xl md:text-3xl text-foreground tracking-wide group-hover:text-primary transition-colors">
                          {metric.value}
                        </div>
                        <div className="text-[11px] text-muted-foreground font-mono tracking-wider mt-0.5">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
