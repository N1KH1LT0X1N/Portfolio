import { personalInfo, education, stats } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { MapPin, GraduationCap, Terminal, User } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="section-container">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-12">
          <Terminal className="w-6 h-6 text-primary" />
          <h2 className="font-space font-bold text-3xl sm:text-4xl text-foreground">
            About
          </h2>
          <div className="flex-grow h-px bg-border" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Terminal-Style About */}
          <GlowCard>
            <div className="p-6">
              {/* Terminal Header */}
              <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-destructive" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-accent" />
                <span className="ml-4 text-sm font-mono text-muted-foreground">
                  about.sh
                </span>
              </div>

              {/* Terminal Content */}
              <div className="font-mono text-sm space-y-4">
                <div>
                  <span className="text-primary">$ </span>
                  <span className="text-foreground">whoami</span>
                </div>
                <div className="text-muted-foreground pl-4">
                  <span className="text-foreground font-medium">
                    {personalInfo.fullName}
                  </span>{" "}
                  — {personalInfo.title}
                </div>

                <div>
                  <span className="text-primary">$ </span>
                  <span className="text-foreground">cat bio.txt</span>
                </div>
                <div className="text-muted-foreground pl-4 leading-relaxed">
                  {personalInfo.description}
                </div>

                <div>
                  <span className="text-primary">$ </span>
                  <span className="text-foreground">cat current_status.json</span>
                </div>
                <div className="pl-4">
                  <div className="text-muted-foreground">{"{"}</div>
                  <div className="pl-4">
                    <span className="text-secondary">"education"</span>
                    <span className="text-muted-foreground">: </span>
                    <span className="text-accent">"{education.shortName}"</span>
                    <span className="text-muted-foreground">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-secondary">"degree"</span>
                    <span className="text-muted-foreground">: </span>
                    <span className="text-accent">"CS + Data Science"</span>
                    <span className="text-muted-foreground">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-secondary">"cgpa"</span>
                    <span className="text-muted-foreground">: </span>
                    <span className="text-primary">{stats.cgpa}</span>
                    <span className="text-muted-foreground">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-secondary">"focus"</span>
                    <span className="text-muted-foreground">: </span>
                    <span className="text-accent">"ML & AI Agents"</span>
                  </div>
                  <div className="text-muted-foreground">{"}"}</div>
                </div>

                <div className="flex items-center">
                  <span className="text-primary">$ </span>
                  <span className="w-2 h-4 bg-primary ml-1 cursor-blink" />
                </div>
              </div>
            </div>
          </GlowCard>

          {/* Info Cards */}
          <div className="space-y-4">
            {/* Profile Card */}
            <GlowCard glowColor="secondary">
              <div className="p-6 flex items-start gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary/50 flex-shrink-0">
                  <img
                    src={personalInfo.avatar}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-space font-semibold text-lg text-foreground">
                    {personalInfo.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-2">
                    {personalInfo.title}
                  </p>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    {personalInfo.location}
                  </div>
                </div>
              </div>
            </GlowCard>

            {/* Education Card */}
            <GlowCard glowColor="accent">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  <h3 className="font-space font-semibold text-foreground">
                    Education
                  </h3>
                </div>
                <p className="font-medium text-foreground mb-1">
                  {education.shortName}
                </p>
                <p className="text-sm text-muted-foreground mb-2">
                  {education.degree}
                </p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{education.period}</span>
                  <span className="font-mono text-primary font-medium">
                    {education.cgpa} CGPA
                  </span>
                </div>
              </div>
            </GlowCard>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <GlowCard>
                <div className="p-4 text-center">
                  <div className="font-space font-bold text-2xl text-primary">
                    {stats.repositories}
                  </div>
                  <div className="text-xs text-muted-foreground font-mono uppercase">
                    Repos
                  </div>
                </div>
              </GlowCard>
              <GlowCard>
                <div className="p-4 text-center">
                  <div className="font-space font-bold text-2xl text-secondary">
                    {stats.hackathons}
                  </div>
                  <div className="text-xs text-muted-foreground font-mono uppercase">
                    Hacks
                  </div>
                </div>
              </GlowCard>
              <GlowCard>
                <div className="p-4 text-center">
                  <div className="font-space font-bold text-2xl text-accent">
                    2⭐
                  </div>
                  <div className="text-xs text-muted-foreground font-mono uppercase">
                    CodeChef
                  </div>
                </div>
              </GlowCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
