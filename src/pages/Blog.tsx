import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, Calendar, Search } from "lucide-react";
import { blogPosts } from "@/data/portfolio-data";
import { GlowCard } from "@/components/ui/GlowCard";
import { PageTransition } from "@/components/ui/PageTransition";
import { SEO } from "@/components/ui/SEO";
import { cn } from "@/lib/utils";

const categories = ["All", ...Array.from(new Set(blogPosts.map((post) => post.category)))];

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    let posts = activeCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      posts = posts.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    return posts;
  }, [activeCategory, searchQuery]);

  return (
    <PageTransition>
      <SEO title="Blog" description="Thoughts, tutorials, and insights on AI, machine learning, and MCP servers." path="/blog" />
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-50">
          <div className="section-container py-4">
            <div className="flex items-center justify-between">
              <Link
                to="/"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm font-medium">Back to Home</span>
              </Link>
              
              <span className="font-bebas text-lg tracking-wider text-foreground">
                nikhil
              </span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="section-container py-16">
          {/* Page Title */}
          <div className="mb-12">
            <h1 className="font-bebas text-5xl md:text-6xl lg:text-7xl text-foreground tracking-wider mb-4">
              BLOG
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Thoughts, tutorials, and insights on AI, machine learning, MCP servers, and building intelligent systems.
            </p>
          </div>

          {/* Search */}
          <div className="relative mb-6 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-card border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/30 text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, delay: index * 0.05 }}
                >
                  <Link to={`/blog/${post.slug}`} className="block group h-full">
                    <GlowCard className="h-full p-6">
                      <div className="flex flex-col h-full">
                        <div className="flex items-center gap-2 mb-4">
                          <span className="tech-badge">{post.category}</span>
                          {post.featured && (
                            <span className="text-xs text-primary font-medium">FEATURED</span>
                          )}
                        </div>
                        
                        <h2 className="font-bebas text-xl lg:text-2xl text-foreground tracking-wide mb-3 group-hover:text-primary transition-colors">
                          {post.title}
                        </h2>
                        
                        <p className="text-sm text-muted-foreground mb-4 flex-grow line-clamp-3">
                          {post.excerpt}
                        </p>
                        
                        <div className="flex items-center justify-between">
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
                          
                          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                        </div>
                      </div>
                    </GlowCard>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No posts found in this category.</p>
            </div>
          )}
        </main>
      </div>
    </PageTransition>
  );
};

export default Blog;
