import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";
import { blogPosts } from "@/data/portfolio-data";
import { PageTransition } from "@/components/ui/PageTransition";
import { SEO } from "@/components/ui/SEO";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <PageTransition>
      <SEO
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
      />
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

            {/* Post Content - react-markdown with syntax highlighting */}
            <div className="prose-custom">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
                components={{
                  h1: ({ children }) => (
                    <h1 className="font-bebas text-3xl text-foreground tracking-wide mt-12 mb-6">{children}</h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="font-bebas text-2xl text-foreground tracking-wide mt-10 mb-4">{children}</h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="font-bebas text-xl text-foreground tracking-wide mt-8 mb-4">{children}</h3>
                  ),
                  p: ({ children }) => (
                    <p className="text-muted-foreground mb-4 leading-relaxed">{children}</p>
                  ),
                  li: ({ children }) => (
                    <li className="text-muted-foreground ml-4 mb-2">{children}</li>
                  ),
                  ul: ({ children }) => (
                    <ul className="list-disc pl-4 mb-4">{children}</ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="list-decimal pl-4 mb-4">{children}</ol>
                  ),
                  code: ({ className, children, ...props }) => {
                    const isInline = !className;
                    return isInline ? (
                      <code className="px-1.5 py-0.5 bg-muted rounded text-sm font-mono text-primary" {...props}>
                        {children}
                      </code>
                    ) : (
                      <code className={`${className} block p-4 rounded-lg bg-card border border-border text-sm font-mono overflow-x-auto mb-4`} {...props}>
                        {children}
                      </code>
                    );
                  },
                  pre: ({ children }) => (
                    <pre className="rounded-lg bg-card border border-border overflow-x-auto mb-6">{children}</pre>
                  ),
                  strong: ({ children }) => (
                    <strong className="text-foreground font-semibold">{children}</strong>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-2 border-primary pl-4 my-4 italic text-muted-foreground">{children}</blockquote>
                  ),
                }}
              >
                {post.content}
              </ReactMarkdown>
            </div>
          </div>
        </article>
      </div>
    </PageTransition>
  );
};

export default BlogPost;
