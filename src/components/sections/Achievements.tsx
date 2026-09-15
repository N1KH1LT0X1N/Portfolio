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
  {
    bg: "bg-gradient-to-br from-amber-500/15 to-amber-600/5",
    border: "border-amber-500/40",
    text: "text-amber-500",
    badgeBg: "bg-amber-500/10 text-amber-500 border-amber-500/30",
    icon: Crown,
  },
  {
    bg: "bg-gradient-to-br from-slate-300/15 to-slate-400/5",
    border: "border-slate-400/40",
    text: "text-slate-300",
    badgeBg: "bg-slate-400/10 text-slate-300 border-slate-400/30",
    icon: Medal,
  },
  {
    bg: "bg-gradient-to-br from-amber-700/15 to-amber-800/5",
    border: "border-amber-700/40",
    text: "text-amber-600",
    badgeBg: "bg-amber-700/10 text-amber-600 border-amber-700/30",
    icon: Award,
  },
];

export const Achievements = () => {
  return (
    <section id="achievements" className="py-28 relative overflow-hidden">
      {/* Amber glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, hsla(35, 60%, 50%, 0.4) 0%, transparent 70%)",
          filter: "blur(90px)",
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium mb-6">
            <Trophy className="w-4 h-4" />
            <span>Competitive & Research Milestones</span>
          </div>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground tracking-wider mb-4">
            <span className="text-secondary">★</span> ACHIEVEMENTS <span className="text-secondary">★</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Prestigious hackathon placements, global AI build awards, and astronomical discoveries
          </p>
        </ScrollReveal>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.icon];
            const isTopRanked = index < 3;
            const rankStyle = isTopRanked ? rankColors[index] : null;

            return (
              <ScrollReveal key={achievement.id} delay={index * 0.08}>
                <GlowCard
                  variant={index === 0 ? "featured" : "default"}
                  className="h-full group hover:scale-[1.02] transition-transform duration-300"
                >
                  <div className={cn("p-7 h-full relative flex flex-col", rankStyle?.bg)}>
                    {/* Header badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={cn(
                          "inline-flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300",
                          "group-hover:scale-110",
                          isTopRanked
                            ? `${rankStyle?.bg} border ${rankStyle?.border}`
                            : "bg-primary/10 border border-primary/20"
                        )}
                      >
                        <Icon className={cn("w-6 h-6", isTopRanked ? rankStyle?.text : "text-primary")} />
                      </div>

                      <span
                        className={cn(
                          "text-xs font-mono font-semibold px-3 py-1 rounded-full border",
                          rankStyle?.badgeBg || "bg-muted/40 text-muted-foreground border-border/50"
                        )}
                      >
                        {achievement.date}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-bebas text-2xl text-foreground tracking-wide mb-1 group-hover:text-primary transition-colors">
                      {achievement.title.toUpperCase()}
                    </h3>

                    {/* Event & Organizer */}
                    <p
                      className={cn(
                        "text-sm font-semibold mb-1",
                        isTopRanked ? rankStyle?.text : "text-primary"
                      )}
                    >
                      {achievement.event}
                    </p>
                    <p className="text-xs text-muted-foreground font-mono mb-4">
                      {achievement.organizer}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed mt-auto">
                      {achievement.description}
                    </p>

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