import { certifications } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CheckCircle2 } from "lucide-react";

export const Certifications = () => {
  return (
    <section className="py-32 relative">
      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16 spotlight-header">
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-foreground tracking-wider mb-4">
            CERTIFICATIONS
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Verified credentials from industry leaders
          </p>
        </ScrollReveal>

        {/* Certifications Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, index) => (
            <ScrollReveal key={cert.id} delay={index * 0.05}>
              <GlowCard className="h-full group">
                <div className="p-6 h-full flex flex-col">
                  {/* Date Badge */}
                  <div className="inline-flex items-center self-start px-2.5 py-1 rounded bg-primary/10 text-primary text-xs font-mono border border-primary/20 mb-4">
                    {cert.date}
                  </div>

                  {/* Title */}
                  <h3 className="font-medium text-foreground mb-2 flex-grow">
                    {cert.title}
                  </h3>

                  {/* Issuer */}
                  <p className="text-sm text-primary font-medium mb-2">
                    {cert.issuer}
                  </p>

                  {/* Description */}
                  <p className="text-xs text-muted-foreground mb-4">
                    {cert.description}
                  </p>

                  {/* Verified Badge */}
                  <div className="flex items-center gap-1.5 text-xs text-primary">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span className="font-mono tracking-wider">VERIFIED</span>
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