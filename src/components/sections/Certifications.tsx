import { certifications } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CheckCircle2, Award } from "lucide-react";

export const Certifications = () => {
  return (
    <section id="certifications" className="py-28 relative">
      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Award className="w-4 h-4" />
            <span>Academic & Industry Credentials</span>
          </div>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-foreground tracking-wider mb-4">
            CERTIFI<span className="text-primary">CATIONS</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Rigorous foundational and advanced certifications from Stanford Online, Anthropic, and Harvard University
          </p>
        </ScrollReveal>

        {/* Certifications Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, index) => (
            <ScrollReveal key={cert.id} delay={index * 0.05}>
              <GlowCard className="h-full group hover:scale-[1.015] transition-transform duration-300">
                <div className="p-6 h-full flex flex-col justify-between">
                  <div>
                    {/* Date Badge */}
                    <div className="inline-flex items-center px-2.5 py-1 rounded bg-primary/10 text-primary text-xs font-mono border border-primary/20 mb-4">
                      {cert.date}
                    </div>

                    {/* Title */}
                    <h3 className="font-semibold text-foreground text-base mb-1.5 group-hover:text-primary transition-colors">
                      {cert.title}
                    </h3>

                    {/* Issuer */}
                    <p className="text-xs font-mono text-primary/90 font-medium mb-3">
                      {cert.issuer}
                    </p>

                    {/* Description */}
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                      {cert.description}
                    </p>
                  </div>

                  {/* Verified Badge */}
                  <div className="flex items-center gap-1.5 text-xs text-primary pt-3 border-t border-border/40">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span className="font-mono tracking-wider text-[11px] font-semibold">VERIFIED CREDENTIAL</span>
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