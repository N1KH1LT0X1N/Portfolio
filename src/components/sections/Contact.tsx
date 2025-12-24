import { personalInfo } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { Mail, MapPin, Github, Linkedin, Send, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 relative">
      <div className="section-container">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12">
          <Send className="w-6 h-6 text-primary" />
          <h2 className="font-space font-bold text-3xl sm:text-4xl text-foreground">
            Get In Touch
          </h2>
          <div className="flex-grow h-px bg-border" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Side - Message */}
          <div>
            <p className="text-lg text-muted-foreground mb-8 max-w-md">
              I'm currently seeking ML Dev roles and open to interesting opportunities. 
              Let's connect and build something amazing together.
            </p>

            <GlowCard glowColor="secondary">
              <div className="p-6">
                {/* Terminal Style */}
                <div className="font-mono text-sm space-y-3">
                  <div>
                    <span className="text-primary">$ </span>
                    <span className="text-foreground">init_connection</span>
                    <span className="text-muted-foreground"> --type=</span>
                    <span className="text-accent">"collaboration"</span>
                  </div>
                  <div className="text-muted-foreground pl-4">
                    Initializing connection...
                  </div>
                  <div className="text-accent pl-4">
                    ✓ Ready to receive messages
                  </div>
                  <div className="flex items-center">
                    <span className="text-primary">$ </span>
                    <span className="w-2 h-4 bg-primary ml-1 cursor-blink" />
                  </div>
                </div>
              </div>
            </GlowCard>
          </div>

          {/* Right Side - Contact Cards */}
          <div className="space-y-4">
            {/* Email Card */}
            <a
              href={`mailto:${personalInfo.email}`}
              className="block group"
            >
              <GlowCard>
                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-primary/10">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Email</p>
                      <p className="font-mono text-foreground group-hover:text-primary transition-colors">
                        {personalInfo.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </GlowCard>
            </a>

            {/* LinkedIn Card */}
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <GlowCard>
                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-secondary/10">
                      <Linkedin className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">LinkedIn</p>
                      <p className="font-mono text-foreground group-hover:text-secondary transition-colors">
                        /in/nikhil-pravin-pise
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-secondary transition-colors" />
                </div>
              </GlowCard>
            </a>

            {/* GitHub Card */}
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <GlowCard>
                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-accent/10">
                      <Github className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">GitHub</p>
                      <p className="font-mono text-foreground group-hover:text-accent transition-colors">
                        @N1KH1LT0X1N
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
                </div>
              </GlowCard>
            </a>

            {/* Location Card */}
            <GlowCard>
              <div className="p-6 flex items-center gap-4">
                <div className="p-3 rounded-xl bg-muted">
                  <MapPin className="w-6 h-6 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Location</p>
                  <p className="font-mono text-foreground">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </GlowCard>
          </div>
        </div>
      </div>
    </section>
  );
};
