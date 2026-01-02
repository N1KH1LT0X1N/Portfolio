import { ArrowRight, Clock, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { blogPosts } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { Button } from "@/components/ui/button";

export const Blog = () => {
  const featuredPost = blogPosts.find((post) => post.featured);
  const recentPosts = blogPosts.filter((post) => !post.featured).slice(0, 2);

  return (
    <div className="section-container py-20 lg:py-0 lg:flex lg:items-center lg:min-h-screen">
      <div className="w-full">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="font-bebas text-4xl md:text-5xl lg:text-6xl text-foreground tracking-wider mb-4">
            LATEST <span className="text-primary">THOUGHTS</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Insights on AI, machine learning, MCP servers, and building intelligent systems.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured Post */}
          {featuredPost && (
            <Link to={`/blog/${featuredPost.slug}`} className="block group">
              <GlowCard className="h-full p-6 lg:p-8">
                <div className="flex flex-col h-full">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="tech-badge">{featuredPost.category}</span>
                    <span className="text-xs text-primary font-medium">FEATURED</span>
                  </div>
                  
                  <h3 className="font-bebas text-2xl lg:text-3xl text-foreground tracking-wide mb-3 group-hover:text-primary transition-colors">
                    {featuredPost.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 flex-grow">
                    {featuredPost.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {featuredPost.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {featuredPost.readTime}
                      </span>
                    </div>
                    
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </GlowCard>
            </Link>
          )}

          {/* Recent Posts */}
          <div className="flex flex-col gap-4">
            {recentPosts.map((post) => (
              <Link key={post.id} to={`/blog/${post.slug}`} className="block group">
                <GlowCard className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="tech-badge text-xs">{post.category}</span>
                      </div>
                      
                      <h3 className="font-bebas text-xl text-foreground tracking-wide mb-2 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>
                    </div>
                    
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
                  </div>
                </GlowCard>
              </Link>
            ))}
            
            {/* View All Button */}
            <Link to="/blog" className="mt-2">
              <Button
                variant="outline"
                className="w-full border-primary/40 text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
              >
                VIEW ALL POSTS
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
