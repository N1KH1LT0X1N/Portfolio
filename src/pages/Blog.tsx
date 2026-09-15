import { Link } from "react-router-dom";
import { ArrowLeft, Bell, Clock, PenLine } from "lucide-react";
import { upcomingArticles } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { PageTransition } from "@/components/ui/PageTransition";
import { NotifyCta } from "@/components/ui/NotifyCta";

const Blog = () => {
  return (
    <PageTransition>
      <div className="min-h-screen bg-background text-foreground">
        {/* Header */}
        <header className="border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-50">
          <div className="section-container py-4">
            <div className="flex items-center justify-between">
              <Link
                to="/"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm font-medium">Back to Portfolio</span>
              </Link>

              <span className="font-bebas text-xl tracking-wider text-foreground">
                NIKHIL PISE
              </span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="section-container py-20">
          {/* Page Title */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <PenLine className="w-4 h-4" />
              <span>Technical Publications</span>
            </div>
            <h1 className="font-bebas text-6xl md:text-7xl lg:text-8xl text-foreground tracking-wider mb-4">
              RESEARCH ESSAYS <span className="text-primary">· COMING SOON</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              Architecture deep-dives, empirical benchmark analyses, and production on-device SLM implementation guides
            </p>
          </div>

          {/* Upcoming Articles Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {upcomingArticles.map((article) => (
              <GlowCard key={article.id} className="h-full group">
                <div className="p-7 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-mono font-medium px-2.5 py-1 rounded bg-primary/10 text-primary border border-primary/20">
                        {article.category}
                      </span>
                      <span className="text-[11px] font-mono text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3 text-secondary" />
                        {article.status}
                      </span>
                    </div>

                    <h2 className="font-bebas text-2xl text-foreground tracking-wide mb-3 group-hover:text-primary transition-colors leading-tight">
                      {article.title}
                    </h2>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                      {article.description}
                    </p>
                  </div>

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
            ))}
          </div>

          {/* Notify Form */}
          <div className="max-w-xl mx-auto">
            <GlowCard variant="featured" className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 border border-primary/20">
                <Bell className="w-5 h-5" />
              </div>
              <h3 className="font-bebas text-2xl md:text-3xl text-foreground tracking-wide mb-2">
                GET NOTIFIED WHEN PUBLISHED
              </h3>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                New essays are announced on LinkedIn. Follow to catch them when they drop.
              </p>

              <NotifyCta />
            </GlowCard>
          </div>
        </main>
      </div>
    </PageTransition>
  );
};

export default Blog;
