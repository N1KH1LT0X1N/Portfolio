import { upcomingArticles } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { NotifyForm } from "@/components/ui/NotifyForm";
import { PenLine, Bell, Clock } from "lucide-react";

export const Blog = () => {
  return (
    <section id="blog" className="py-28 relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full opacity-[0.08] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, hsl(var(--primary)) 0%, transparent 70%)",
          filter: "blur(90px)",
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <PenLine className="w-4 h-4" />
            <span>Technical Publications</span>
          </div>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground tracking-wider mb-4">
            TECHNICAL WRITING <span className="text-primary">· COMING SOON</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            In-depth architecture dissections, benchmarks, and engineering field notes currently being prepared
          </p>
        </ScrollReveal>

        {/* Upcoming Article Teaser Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {upcomingArticles.map((article, index) => (
            <ScrollReveal key={article.id} delay={index * 0.08}>
              <GlowCard className="h-full group hover:scale-[1.02] transition-transform duration-300">
                <div className="p-7 h-full flex flex-col justify-between">
                  <div>
                    {/* Category & Status */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-mono font-medium px-2.5 py-1 rounded bg-primary/10 text-primary border border-primary/20">
                        {article.category}
                      </span>
                      <span className="text-[11px] font-mono text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3 text-secondary" />
                        {article.status}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-bebas text-2xl text-foreground tracking-wide mb-3 group-hover:text-primary transition-colors leading-tight">
                      {article.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                      {article.description}
                    </p>
                  </div>

                  {/* Topics Pills */}
                  <div className="pt-4 border-t border-border/40">
                    <div className="flex flex-wrap gap-1.5">
                      {article.topics.map((topic) => (
                        <span
                          key={topic}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-muted/40 text-muted-foreground"
                        >
                          #{topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>

        {/* Notify Me Box */}
        <ScrollReveal delay={0.25} className="max-w-xl mx-auto">
          <GlowCard variant="featured" className="p-8 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 border border-primary/20">
              <Bell className="w-5 h-5" />
            </div>
            <h3 className="font-bebas text-2xl md:text-3xl text-foreground tracking-wide mb-2">
              GET NOTIFIED WHEN PUBLISHED
            </h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto leading-relaxed">
              Drop your email to receive direct, zero-spam notifications when technical articles and system benchmarks go live.
            </p>

            <NotifyForm />
          </GlowCard>
        </ScrollReveal>
      </div>
    </section>
  );
};
