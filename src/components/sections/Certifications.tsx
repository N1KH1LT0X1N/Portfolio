import { certifications } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CheckCircle2 } from "lucide-react";

export const Certifications = () => {
  return (
    <section className="py-32 relative">
      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="font-space font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Certifications
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Verified credentials from industry leaders
          </p>
        </ScrollReveal>

        {/* Certifications Grid - 3 columns */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, index) => (
            <ScrollReveal key={cert.id} delay={index * 0.1}>
              <GlowCard
                variant="glass"
                glowColor="subtle"
                className="h-full"
              >
                <div className="p-6 h-full flex flex-col">
                  {/* Date Badge */}
                  <div className="inline-flex items-center self-start px-2.5 py-1 rounded-full bg-muted/50 text-muted-foreground text-xs font-mono border border-border/30 mb-4">
                    {cert.date}
                  </div>

                  {/* Title */}
                  <h3 className="font-space font-semibold text-foreground mb-2 flex-grow">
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
                  <div className="flex items-center gap-1.5 text-xs text-accent">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified</span>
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
