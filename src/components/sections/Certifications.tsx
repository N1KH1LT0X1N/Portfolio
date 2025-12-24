import { certifications } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { Award, ExternalLink } from "lucide-react";

export const Certifications = () => {
  return (
    <section className="py-24 relative">
      <div className="section-container">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12">
          <Award className="w-6 h-6 text-primary" />
          <h2 className="font-space font-bold text-3xl sm:text-4xl text-foreground">
            Certifications
          </h2>
          <div className="flex-grow h-px bg-border" />
        </div>

        {/* Certifications Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <GlowCard
              key={cert.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
            >
              <div className="p-6 h-full flex flex-col">
                {/* Date Badge */}
                <div className="inline-flex items-center self-start px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono mb-4">
                  {cert.date}
                </div>

                {/* Title */}
                <h3 className="font-space font-semibold text-foreground mb-2">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <p className="text-sm text-muted-foreground mb-3">
                  {cert.issuer}
                </p>

                {/* Description */}
                <p className="text-sm text-muted-foreground flex-grow">
                  {cert.description}
                </p>

                {/* Verified Badge */}
                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-xs font-mono text-accent flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Verified
                  </span>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
};
