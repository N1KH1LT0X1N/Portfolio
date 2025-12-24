import { certifications } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { Award, CheckCircle2 } from "lucide-react";

export const Certifications = () => {
  return (
    <section className="py-32 relative">
      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-space font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Liquidity Labyrinth
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Where each certification reveals new opportunities for growth
          </p>
        </div>

        {/* Certifications Grid - 3 columns */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, index) => (
            <GlowCard
              key={cert.id}
              variant="glass"
              glowColor="subtle"
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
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
          ))}
        </div>
      </div>
    </section>
  );
};
