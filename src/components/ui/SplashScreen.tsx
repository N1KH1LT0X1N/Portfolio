import { useState, useEffect, useRef } from "react";

export const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const onCompleteRef = useRef(onComplete);
  
  onCompleteRef.current = onComplete;

  useEffect(() => {
    // Delay content reveal for dramatic effect
    const showTimer = setTimeout(() => setShowContent(true), 200);
    return () => clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    const duration = 2200;
    const interval = 20;
    const increment = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return Math.min(prev + increment, 100);
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const exitTimer = setTimeout(() => setIsExiting(true), 400);
      const completeTimer = setTimeout(() => onCompleteRef.current(), 900);
      return () => {
        clearTimeout(exitTimer);
        clearTimeout(completeTimer);
      };
    }
  }, [progress]);

  return (
    <div
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-background transition-all duration-500 geo-grid ${
        isExiting ? "opacity-0 scale-105" : "opacity-100 scale-100"
      }`}
    >
      {/* Atmospheric gradients */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse at 30% 40%, hsla(355, 85%, 55%, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 60%, hsla(175, 75%, 45%, 0.05) 0%, transparent 50%)
          `,
        }}
      />

      {/* Logo/Name with reveal animation */}
      <div className={`relative mb-16 transition-all duration-700 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h1 className="font-clash text-7xl md:text-9xl font-semibold tracking-tight">
          <span className="inline-block text-foreground" style={{ animationDelay: '0.1s' }}>N</span>
          <span className="inline-block text-foreground" style={{ animationDelay: '0.15s' }}>I</span>
          <span className="inline-block text-foreground" style={{ animationDelay: '0.2s' }}>K</span>
          <span className="inline-block text-foreground" style={{ animationDelay: '0.25s' }}>H</span>
          <span className="inline-block text-foreground" style={{ animationDelay: '0.3s' }}>I</span>
          <span className="inline-block text-foreground" style={{ animationDelay: '0.35s' }}>L</span>
          <span className="inline-block text-primary ml-4" style={{ animationDelay: '0.4s' }}>P</span>
          <span className="inline-block text-primary" style={{ animationDelay: '0.45s' }}>I</span>
          <span className="inline-block text-primary" style={{ animationDelay: '0.5s' }}>S</span>
          <span className="inline-block text-primary" style={{ animationDelay: '0.55s' }}>E</span>
        </h1>
        
        {/* Glow effect */}
        <div 
          className="absolute inset-0 -z-10 blur-[100px] opacity-40"
          style={{
            background: "radial-gradient(ellipse at center, hsl(var(--primary)) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Progress bar */}
      <div className={`w-72 md:w-96 transition-all duration-700 delay-300 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="h-0.5 w-full bg-border/30 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-100 ease-out"
            style={{ 
              width: `${progress}%`,
              background: 'linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)))'
            }}
          />
        </div>
        
        {/* Progress text */}
        <div className="flex justify-between mt-4 text-xs font-mono text-muted-foreground tracking-wider">
          <span className="uppercase">Initializing</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>

      {/* Animated corner accents */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-primary/30" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-secondary/30" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-secondary/30" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-primary/30" />
    </div>
  );
};