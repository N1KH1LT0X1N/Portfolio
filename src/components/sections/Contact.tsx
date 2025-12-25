import { personalInfo } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Mail, MapPin, Github, Linkedin, ArrowUpRight } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-32 relative">
      {/* Red glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-15 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, hsla(350, 75%, 45%, 0.3) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-foreground tracking-wider mb-4">
            GET IN TOUCH
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Ready to collaborate on AI projects and ML opportunities
          </p>
        </ScrollReveal>

        <div className="max-w-2xl mx-auto">
          {/* Contact Cards Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {/* Email Card */}
            <ScrollReveal delay={0.1}>
              <a
                href={`mailto:${personalInfo.email}`}
                className="block group"
              >
                <GlowCard>
                  <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-200">
                        <Mail className="w-5 h-5 text-primary group-hover:scale-110 transition-transform duration-200" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1 uppercase tracking-widest font-mono">Email</p>
                        <p className="text-sm text-foreground group-hover:text-primary transition-colors truncate max-w-[140px]">
                          {personalInfo.email.split('@')[0]}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                  </div>
                </GlowCard>
              </a>
            </ScrollReveal>

            {/* LinkedIn Card */}
            <ScrollReveal delay={0.15}>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <GlowCard>
                  <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded bg-secondary/10 flex items-center justify-center border border-secondary/20">
                        <Linkedin className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1 uppercase tracking-widest font-mono">LinkedIn</p>
                        <p className="text-sm text-foreground group-hover:text-secondary transition-colors">
                          nikhil-pravin-pise
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-secondary transition-colors" />
                  </div>
                </GlowCard>
              </a>
            </ScrollReveal>

            {/* GitHub Card */}
            <ScrollReveal delay={0.2}>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <GlowCard>
                  <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded bg-primary/10 flex items-center justify-center border border-primary/20">
                        <Github className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1 uppercase tracking-widest font-mono">GitHub</p>
                        <p className="text-sm text-foreground group-hover:text-primary transition-colors">
                          N1KH1LT0X1N
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </GlowCard>
              </a>
            </ScrollReveal>

            {/* Location Card */}
            <ScrollReveal delay={0.25}>
              <GlowCard>
                <div className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded bg-muted/50 flex items-center justify-center border border-border">
                    <MapPin className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1 uppercase tracking-widest font-mono">Location</p>
                    <p className="text-sm text-foreground">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
              </GlowCard>
            </ScrollReveal>
          </div>

          {/* Status Banner */}
          <ScrollReveal delay={0.3} className="mt-8">
            <GlowCard variant="featured">
              <div className="p-8 text-center relative overflow-hidden">
                {/* Animated gradient background */}
                <div 
                  className="absolute inset-0 opacity-30"
                  style={{
                    background: 'radial-gradient(ellipse at 30% 50%, hsl(var(--primary) / 0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 50%, hsl(var(--secondary) / 0.1) 0%, transparent 50%)',
                  }}
                />
                
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-3 mb-4">
                    <span className="w-2 h-2 rounded-full bg-primary pulse-live" />
                    <span className="font-bebas text-2xl text-foreground tracking-wide">AVAILABLE FOR OPPORTUNITIES</span>
                  </div>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
                    Currently seeking ML Dev roles. Open to full-time positions, internships, and exciting collaborations.
                  </p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-200 hover:shadow-[0_0_30px_-5px_hsl(var(--primary)/0.5)]"
                  >
                    <Mail className="w-4 h-4" />
                    Let's Connect
                  </a>
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};