import { ArrowDown, Github, Linkedin, FileText, Sparkles, Triangle, Hexagon, Circle } from "lucide-react";
import { personalInfo, stats } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";
import { FloatingNode } from "@/components/ui/FloatingNode";

const techLogos = [
  "Python", "PyTorch", "TensorFlow", "LangChain", "Flask", "MCP", "Anthropic"
];

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Central gradient glow - matching reference */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Main center glow */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full opacity-40"
          style={{
            background: 'radial-gradient(ellipse at center, hsla(160, 30%, 40%, 0.4) 0%, hsla(160, 20%, 30%, 0.2) 40%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        {/* Secondary glow */}
        <div 
          className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full opacity-30"
          style={{
            background: 'radial-gradient(ellipse at center, hsla(45, 20%, 60%, 0.3) 0%, transparent 60%)',
            filter: 'blur(50px)',
          }}
        />
        {/* Subtle grid overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Floating nodes - like reference image */}
      <FloatingNode
        label="Machine Learning"
        value="9.235 CGPA"
        position={{ top: '20%', left: '10%' }}
        delay={0}
      />
      <FloatingNode
        label="AI Agents"
        value="6+ Projects"
        position={{ top: '25%', right: '12%' }}
        delay={1}
      />
      <FloatingNode
        label="MCP Servers"
        value="Production"
        position={{ bottom: '35%', left: '8%' }}
        delay={2}
      />
      <FloatingNode
        label="Open Source"
        value="26 Repos"
        position={{ bottom: '30%', right: '10%' }}
        delay={1.5}
      />

      {/* Decorative orbiting elements */}
      <div className="absolute top-1/4 left-1/3 hidden lg:block">
        <div className="relative">
          <Triangle className="w-4 h-4 text-foreground/20 animate-float" style={{ animationDelay: '0.5s' }} />
        </div>
      </div>
      <div className="absolute top-1/3 right-1/3 hidden lg:block">
        <div className="w-3 h-3 rounded-full border border-foreground/20 animate-float" style={{ animationDelay: '1s' }} />
      </div>
      <div className="absolute bottom-1/3 left-1/4 hidden lg:block">
        <Hexagon className="w-5 h-5 text-foreground/10 animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Spark badge - like reference */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/30 backdrop-blur-sm mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground/80">
              Unlock Your AI Potential
            </span>
            <span className="text-muted-foreground">→</span>
          </div>

          {/* Main headline - large and elegant */}
          <h1 className="font-space font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-6 animate-fade-in stagger-1 tracking-tight">
            <span className="text-foreground">Building the Future</span>
            <br />
            <span className="text-gradient-primary">with AI Agents</span>
          </h1>

          {/* Subtitle - muted and elegant */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in stagger-2 leading-relaxed">
            {personalInfo.description}
          </p>

          {/* CTAs - pill style buttons like reference */}
          <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-in stagger-3">
            <Button
              asChild
              size="lg"
              className="font-medium rounded-full bg-foreground text-background hover:bg-foreground/90 px-8"
            >
              <a href="#projects">
                View Projects
                <span className="ml-2">↗</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="font-medium rounded-full border-border/50 hover:border-foreground/50 hover:bg-card/50 px-8"
            >
              <a href="#about">
                Discover More
              </a>
            </Button>
          </div>

          {/* Stats row - subtle */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-16 animate-fade-in stagger-4">
            <div className="text-center">
              <div className="font-space font-bold text-2xl text-foreground">
                {stats.repositories}
              </div>
              <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                Repositories
              </div>
            </div>
            <div className="w-px h-8 bg-border/50" />
            <div className="text-center">
              <div className="font-space font-bold text-2xl text-foreground">
                {stats.cgpa}
              </div>
              <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                CGPA
              </div>
            </div>
            <div className="w-px h-8 bg-border/50" />
            <div className="text-center">
              <div className="font-space font-bold text-2xl text-foreground">
                {stats.hackathons}
              </div>
              <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                Hackathons
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - like reference with page number */}
      <div className="absolute bottom-8 left-8 animate-fade-in stagger-5">
        <a
          href="#about"
          className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
        >
          <div className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center group-hover:border-foreground/30 transition-colors">
            <ArrowDown className="w-4 h-4 animate-float" />
          </div>
          <span className="text-xs font-mono">
            <span className="text-foreground">01</span>/05 · Scroll down
          </span>
        </a>
      </div>

      {/* Tech logos strip - like reference */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block animate-fade-in stagger-6">
        <div className="flex items-center gap-8">
          {techLogos.map((logo, index) => (
            <span
              key={logo}
              className="text-xs font-medium text-muted-foreground/50 hover:text-muted-foreground transition-colors"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>

      {/* Social links - positioned like reference */}
      <div className="absolute bottom-8 right-8 flex items-center gap-3 animate-fade-in stagger-5">
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <Github className="w-5 h-5" />
        </a>
        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <Linkedin className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
};
