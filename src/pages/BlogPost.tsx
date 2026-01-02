import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";
import { blogPosts } from "@/data/portfolio-data";
import { PageTransition } from "@/components/ui/PageTransition";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  // Simple markdown-like rendering for content
  const renderContent = (content: string) => {
    const lines = content.split("\n");
    
    return lines.map((line, index) => {
      // Headers
      if (line.startsWith("### ")) {
        return (
          <h3 key={index} className="font-bebas text-xl text-foreground tracking-wide mt-8 mb-4">
            {line.replace("### ", "")}
          </h3>
        );
      }
      if (line.startsWith("## ")) {
        return (
          <h2 key={index} className="font-bebas text-2xl text-foreground tracking-wide mt-10 mb-4">
            {line.replace("## ", "")}
          </h2>
        );
      }
      if (line.startsWith("# ")) {
        return (
          <h1 key={index} className="font-bebas text-3xl text-foreground tracking-wide mt-12 mb-6">
            {line.replace("# ", "")}
          </h1>
        );
      }
      
      // Code blocks
      if (line.startsWith("```")) {
        return null; // Handle multi-line code blocks separately if needed
      }
      
      // Inline code
      if (line.includes("`")) {
        const parts = line.split(/`([^`]+)`/);
        return (
          <p key={index} className="text-muted-foreground mb-4 leading-relaxed">
            {parts.map((part, i) =>
              i % 2 === 1 ? (
                <code key={i} className="px-1.5 py-0.5 bg-muted rounded text-sm font-mono text-primary">
                  {part}
                </code>
              ) : (
                part
              )
            )}
          </p>
        );
      }
      
      // Bold text
      if (line.includes("**")) {
        const parts = line.split(/\*\*([^*]+)\*\*/);
        return (
          <p key={index} className="text-muted-foreground mb-4 leading-relaxed">
            {parts.map((part, i) =>
              i % 2 === 1 ? (
                <strong key={i} className="text-foreground font-semibold">
                  {part}
                </strong>
              ) : (
                part
              )
            )}
          </p>
        );
      }
      
      // Lists
      if (line.startsWith("- ")) {
        return (
          <li key={index} className="text-muted-foreground ml-4 mb-2">
            {line.replace("- ", "")}
          </li>
        );
      }
      
      // Empty lines
      if (line.trim() === "") {
        return <div key={index} className="h-4" />;
      }
      
      // Regular paragraphs
      return (
        <p key={index} className="text-muted-foreground mb-4 leading-relaxed">
          {line}
        </p>
      );
    });
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-50">
          <div className="section-container py-4">
            <div className="flex items-center justify-between">
              <Link
                to="/blog"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm font-medium">Back to Blog</span>
              </Link>
              
              <Link to="/" className="font-bebas text-lg tracking-wider text-foreground hover:text-primary transition-colors">
                nikhil
              </Link>
            </div>
          </div>
        </header>

        {/* Article */}
        <article className="section-container py-16">
          <div className="max-w-3xl mx-auto">
            {/* Post Header */}
            <header className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <span className="tech-badge">{post.category}</span>
                {post.featured && (
                  <span className="text-xs text-primary font-medium">FEATURED</span>
                )}
              </div>
              
              <h1 className="font-bebas text-4xl md:text-5xl lg:text-6xl text-foreground tracking-wider mb-6">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
              </div>
              
              {post.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 mt-6">
                  <Tag className="w-4 h-4 text-muted-foreground" />
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-xs text-muted-foreground">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </header>

            {/* Post Content */}
            <div className="prose-custom">
              {renderContent(post.content)}
            </div>
          </div>
        </article>
      </div>
    </PageTransition>
  );
};

export default BlogPost;
