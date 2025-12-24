import { achievements } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { Trophy, Medal, Star, Award } from "lucide-react";

const iconMap = {
  trophy: Trophy,
  medal: Medal,
  star: Star,
  award: Award,
};

export const Achievements = () => {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="section-container">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12">
          <Trophy className="w-6 h-6 text-primary" />
          <h2 className="font-space font-bold text-3xl sm:text-4xl text-foreground">
            Achievements
          </h2>
          <div className="flex-grow h-px bg-border" />
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.icon];

            return (
              <GlowCard
                key={achievement.id}
                glowColor={index === 0 ? "secondary" : "primary"}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
              >
                <div className="p-6">
                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  {/* Title */}
                  <h3 className="font-space font-bold text-xl text-foreground mb-1">
                    {achievement.title}
                  </h3>

                  {/* Event */}
                  <p className="text-primary font-medium mb-2">
                    {achievement.event}
                  </p>

                  {/* Organizer & Date */}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <span>{achievement.organizer}</span>
                    <span>•</span>
                    <span>{achievement.date}</span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                </div>
              </GlowCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
