import { personalInfo } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Mail, MapPin, Github, Linkedin, ArrowUpRight, Copy, Check, MessageSquare, Sparkles } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      toast.success("Email copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy email");
    }
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <MessageSquare className="w-4 h-4" />
            <span>Let's Connect</span>
          </div>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground tracking-wider mb-4">
            GET IN <span className="text-primary">TOUCH</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Ready to collaborate on AI projects and ML opportunities
          </p>
        </ScrollReveal>

        <div className="max-w-2xl mx-auto">
          {/* Contact Cards Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {/* Email Card - with copy button */}
            <ScrollReveal delay={0.1}>
              <GlowCard className="group">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border border-primary/20 group-hover:scale-110 transition-transform duration-300">
                        <Mail className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1 uppercase tracking-widest font-mono">Email</p>
                        <p className="text-sm text-foreground font-medium truncate max-w-[120px]">
                          {personalInfo.email.split('@')[0]}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                    >
                      <Mail className="w-4 h-4" />
                      Send Email
                    </a>
                    <button
                      onClick={copyEmail}
                      className={cn(
                        "px-3 py-2 rounded-lg border text-sm font-medium transition-all duration-200",
                        copied 
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-500" 
                          : "bg-muted/50 border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
                      )}
                      title="Copy email"
                      aria-label={copied ? "Email copied" : "Copy email"}
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </GlowCard>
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
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0077b5]/20 to-[#0077b5]/5 flex items-center justify-center border border-[#0077b5]/20 group-hover:scale-110 transition-transform duration-300">
                        <Linkedin className="w-5 h-5 text-[#0077b5]" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1 uppercase tracking-widest font-mono">LinkedIn</p>
                        <p className="text-sm text-foreground group-hover:text-[#0077b5] transition-colors font-medium">
                          nikhil-pravin-pise
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-[#0077b5] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-200" />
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
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-foreground/10 to-foreground/5 flex items-center justify-center border border-border group-hover:scale-110 transition-transform duration-300">
                        <Github className="w-5 h-5 text-foreground" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1 uppercase tracking-widest font-mono">GitHub</p>
                        <p className="text-sm text-foreground group-hover:text-primary transition-colors font-medium">
                          nikhilpravinpise
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-200" />
                  </div>
                </GlowCard>
              </a>
            </ScrollReveal>

            {/* Location Card */}
            <ScrollReveal delay={0.25}>
              <GlowCard>
                <div className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center border border-border">
                    <MapPin className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1 uppercase tracking-widest font-mono">Location</p>
                    <p className="text-sm text-foreground font-medium">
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
                  <div className="inline-flex items-center gap-3 mb-4 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                    </span>
                    <span className="font-bebas text-xl text-emerald-500 tracking-wide">AVAILABLE FOR OPPORTUNITIES</span>
                  </div>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
                    Currently seeking ML Dev roles. Open to full-time positions, internships, and exciting collaborations.
                  </p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-200 hover:shadow-xl hover:shadow-primary/30 hover:scale-105"
                  >
                    <Sparkles className="w-4 h-4" />
                    Let's Build Something Amazing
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