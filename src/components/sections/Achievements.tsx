import { achievements } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Trophy, Medal, Star, Award } from "lucide-react";

const iconMap = {
  trophy: Trophy,
  medal: Medal,
  star: Star,
  award: Award,
};

export const Achievements = () => {
  return (
    <section id="achievements" className="py-32 relative">
      {/* Section glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-15 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, hsla(45, 50%, 50%, 0.3) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="font-space font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Achievements
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Milestones that showcase technical excellence and competitive spirit
          </p>
        </ScrollReveal>

        {/* Achievements Grid - Bento Style */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.icon];

            return (
              <ScrollReveal key={achievement.id} delay={index * 0.1}>
                <GlowCard
                  variant="glass"
                  glowColor={index === 0 ? "accent" : "subtle"}
                  className="h-full"
                >
                  <div className="p-6">
                    {/* Icon Badge */}
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-foreground/10 to-foreground/5 border border-border/50 mb-4">
                      <Icon className="w-5 h-5 text-foreground/80" />
                    </div>

                    {/* Title */}
                    <h3 className="font-space font-bold text-lg text-foreground mb-1">
                      {achievement.title}
                    </h3>

                    {/* Event */}
                    <p className="text-sm text-primary font-medium mb-3">
                      {achievement.event}
                    </p>

                    {/* Organizer & Date */}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                      <span>{achievement.organizer}</span>
                      <span>·</span>
                      <span>{achievement.date}</span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground">
                      {achievement.description}
                    </p>
                  </div>
                </GlowCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
