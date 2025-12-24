import { personalInfo } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Mail, MapPin, Github, Linkedin, ArrowUpRight } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-32 relative">
      {/* Section glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, hsla(160, 40%, 50%, 0.3) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="font-space font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Get In Touch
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
                <GlowCard variant="glass">
                  <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Mail className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Email</p>
                        <p className="font-mono text-sm text-foreground group-hover:text-primary transition-colors truncate max-w-[140px]">
                          {personalInfo.email.split('@')[0]}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </GlowCard>
              </a>
            </ScrollReveal>

            {/* LinkedIn Card */}
            <ScrollReveal delay={0.2}>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <GlowCard variant="glass">
                  <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                        <Linkedin className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">LinkedIn</p>
                        <p className="font-mono text-sm text-foreground group-hover:text-secondary transition-colors">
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
            <ScrollReveal delay={0.3}>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <GlowCard variant="glass">
                  <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                        <Github className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">GitHub</p>
                        <p className="font-mono text-sm text-foreground group-hover:text-accent transition-colors">
                          N1KH1LT0X1N
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                </GlowCard>
              </a>
            </ScrollReveal>

            {/* Location Card */}
            <ScrollReveal delay={0.4}>
              <GlowCard variant="glass">
                <div className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Location</p>
                    <p className="font-mono text-sm text-foreground">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
              </GlowCard>
            </ScrollReveal>
          </div>

          {/* Status Banner */}
          <ScrollReveal delay={0.5} className="mt-8">
            <GlowCard variant="glass">
              <div className="p-6 text-center">
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="w-2 h-2 rounded-full bg-accent pulse-live" />
                  <span className="text-sm font-medium text-foreground">Available for opportunities</span>
                </div>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  Currently seeking ML Dev roles. Open to full-time positions, internships, and exciting collaborations.
                </p>
              </div>
            </GlowCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
