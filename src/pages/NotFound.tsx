import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Home, Ghost, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/ui/SEO";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden"
    >
      <SEO title="404 - Page Not Found" description="This page doesn't exist." />
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(ellipse at center, hsl(var(--primary)) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(ellipse at center, hsl(var(--secondary)) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      <div className="relative z-10 text-center px-6">
        {/* Glitchy 404 */}
        <div className="relative mb-8">
          <h1 className="font-bebas text-[12rem] sm:text-[16rem] leading-none text-foreground/5 select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-bebas text-8xl sm:text-9xl text-primary animate-pulse">
              404
            </span>
          </div>
        </div>

        {/* Ghost icon */}
        <div className="w-20 h-20 rounded-full bg-muted/50 border border-border flex items-center justify-center mx-auto mb-6 animate-float">
          <Ghost className="w-10 h-10 text-muted-foreground" />
        </div>

        {/* Message */}
        <h2 className="font-bebas text-3xl sm:text-4xl text-foreground tracking-wide mb-3">
          PAGE NOT FOUND
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          Looks like this page got lost in the neural network. 
          The route <code className="px-2 py-1 rounded bg-muted text-primary font-mono text-sm">{location.pathname}</code> doesn't exist.
        </p>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" className="gap-2">
            <Link to="/">
              <Home className="w-4 h-4" />
              Return Home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="gap-2">
            <a href="/#projects">
              <Code className="w-4 h-4" />
              View Projects
            </a>
          </Button>
        </div>

        {/* Fun terminal style message */}
        <div className="mt-12 p-4 rounded-lg bg-muted/30 border border-border max-w-md mx-auto text-left font-mono text-xs">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <span className="w-3 h-3 rounded-full bg-primary/50"></span>
            <span className="w-3 h-3 rounded-full bg-secondary/50"></span>
            <span className="w-3 h-3 rounded-full bg-muted-foreground/50"></span>
            <span className="ml-2">terminal</span>
          </div>
          <p className="text-muted-foreground">
            <span className="text-primary">$</span> find "{location.pathname}"
          </p>
          <p className="text-destructive">
            Error: No such file or directory
          </p>
          <p className="text-muted-foreground">
            <span className="text-primary">$</span> <span className="animate-pulse">_</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default NotFound;