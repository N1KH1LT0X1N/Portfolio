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
      {/* Amber glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, hsla(35, 60%, 50%, 0.4) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-foreground tracking-wider mb-4">
            ACHIEVEMENTS
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Milestones that showcase technical excellence and competitive spirit
          </p>
        </ScrollReveal>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.icon];

            return (
              <ScrollReveal key={achievement.id} delay={index * 0.05}>
                <GlowCard
                  variant={index === 0 ? "featured" : "default"}
                  className="h-full group"
                >
                  <div className="p-6">
                    {/* Icon Badge */}
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded bg-primary/10 border border-primary/20 mb-4">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>

                    {/* Title */}
                    <h3 className="font-bebas text-xl text-foreground tracking-wide mb-1">
                      {achievement.title.toUpperCase()}
                    </h3>

                    {/* Event */}
                    <p className="text-sm text-primary font-medium mb-3">
                      {achievement.event}
                    </p>

                    {/* Organizer & Date */}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3 font-mono">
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