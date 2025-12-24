import { experience } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Briefcase, MapPin, Calendar } from "lucide-react";

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="section-container">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12">
          <Briefcase className="w-6 h-6 text-primary" />
          <h2 className="font-space font-bold text-3xl sm:text-4xl text-foreground">
            Experience
          </h2>
          <div className="flex-grow h-px bg-border" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-border to-transparent" />

          {/* Experience Items */}
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <div key={exp.id} className="relative pl-8 md:pl-20">
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 rounded-full bg-card border-2 border-primary">
                  <div className="absolute inset-0 rounded-full bg-primary/50 animate-ping" />
                </div>

                <GlowCard className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="font-space font-semibold text-xl text-foreground mb-1">
                          {exp.role}
                        </h3>
                        <p className="text-primary font-medium">{exp.organization}</p>
                      </div>
                      <StatusBadge status={exp.status === "active" ? "live" : "archived"} />
                    </div>

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </div>
                    </div>

                    {/* Highlights */}
                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="text-primary mt-1.5">▸</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </GlowCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
