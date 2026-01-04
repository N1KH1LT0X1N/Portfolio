import { achievements } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Trophy, Medal, Star, Award, Crown, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap = {
  trophy: Trophy,
  medal: Medal,
  star: Star,
  award: Award,
};

const rankColors = [
  { bg: "bg-gradient-to-br from-amber-500/20 to-amber-600/10", border: "border-amber-500/40", text: "text-amber-500", icon: Crown },
  { bg: "bg-gradient-to-br from-slate-300/20 to-slate-400/10", border: "border-slate-400/40", text: "text-slate-400", icon: Medal },
  { bg: "bg-gradient-to-br from-amber-700/20 to-amber-800/10", border: "border-amber-700/40", text: "text-amber-700", icon: Award },
];

export const Achievements = () => {
  return (
    <section id="achievements" className="py-32 relative overflow-hidden">
      {/* Amber glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, hsla(35, 60%, 50%, 0.4) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16 spotlight-header">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium mb-6">
            <Trophy className="w-4 h-4" />
            <span>{achievements.length} Milestones</span>
          </div>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground tracking-wider mb-4">
            <span className="text-secondary">★</span>
            {" "}ACHIEVEMENTS{" "}
            <span className="text-secondary">★</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Milestones that showcase technical excellence and competitive spirit
          </p>
        </ScrollReveal>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.icon];
            const isTop3 = index < 3;
            const rankStyle = isTop3 ? rankColors[index] : null;

            return (
              <ScrollReveal key={achievement.id} delay={index * 0.08}>
                <GlowCard
                  variant={index === 0 ? "featured" : "default"}
                  className="h-full group hover:scale-[1.02] transition-transform duration-300"
                >
                  <div className={cn(
                    "p-6 h-full relative",
                    rankStyle?.bg
                  )}>
                    {/* Rank Badge for top 3 */}
                    {isTop3 && (
                      <div className={cn(
                        "absolute -top-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center",
                        "border-2 bg-background shadow-lg",
                        rankStyle?.border
                      )}>
                        <span className={cn("font-bebas text-lg", rankStyle?.text)}>
                          #{index + 1}
                        </span>
                      </div>
                    )}

                    {/* Icon Badge */}
                    <div className={cn(
                      "inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 transition-all duration-300",
                      "group-hover:scale-110 group-hover:rotate-3",
                      isTop3 
                        ? `${rankStyle?.bg} border ${rankStyle?.border}` 
                        : "bg-primary/10 border border-primary/20"
                    )}>
                      <Icon className={cn(
                        "w-6 h-6",
                        isTop3 ? rankStyle?.text : "text-primary"
                      )} />
                    </div>

                    {/* Title */}
                    <h3 className="font-bebas text-xl text-foreground tracking-wide mb-1 group-hover:text-primary transition-colors">
                      {achievement.title.toUpperCase()}
                    </h3>

                    {/* Event */}
                    <p className={cn(
                      "text-sm font-semibold mb-3",
                      isTop3 ? rankStyle?.text : "text-primary"
                    )}>
                      {achievement.event}
                    </p>

                    {/* Organizer & Date */}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3 font-mono">
                      <span className="px-2 py-0.5 rounded bg-muted/50">{achievement.organizer}</span>
                      <span>·</span>
                      <span>{achievement.date}</span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {achievement.description}
                    </p>

                    {/* Decorative sparkle for featured */}
                    {index === 0 && (
                      <Sparkles className="absolute bottom-4 right-4 w-5 h-5 text-amber-500/30 group-hover:text-amber-500 transition-colors" />
                    )}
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