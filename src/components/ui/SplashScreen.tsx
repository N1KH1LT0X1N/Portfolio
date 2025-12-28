import { useState, useEffect, useRef } from "react";

export const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const onCompleteRef = useRef(onComplete);
  
  // Keep ref updated
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const duration = 2000;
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
      const exitTimer = setTimeout(() => setIsExiting(true), 300);
      const completeTimer = setTimeout(() => onCompleteRef.current(), 800);
      return () => {
        clearTimeout(exitTimer);
        clearTimeout(completeTimer);
      };
    }
  }, [progress]);

  return (
    <div
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-background transition-all duration-500 ${
        isExiting ? "opacity-0 scale-105" : "opacity-100 scale-100"
      }`}
    >
      {/* Logo/Name */}
      <div className="relative mb-12">
        <h1 className="font-bebas text-6xl md:text-8xl tracking-wider text-foreground">
          <span className="inline-block animate-pulse">P</span>
          <span className="inline-block animate-pulse" style={{ animationDelay: "0.1s" }}>O</span>
          <span className="inline-block animate-pulse" style={{ animationDelay: "0.2s" }}>R</span>
          <span className="inline-block animate-pulse" style={{ animationDelay: "0.3s" }}>T</span>
          <span className="inline-block animate-pulse" style={{ animationDelay: "0.4s" }}>F</span>
          <span className="inline-block animate-pulse" style={{ animationDelay: "0.5s" }}>O</span>
          <span className="inline-block animate-pulse" style={{ animationDelay: "0.6s" }}>L</span>
          <span className="inline-block animate-pulse" style={{ animationDelay: "0.7s" }}>I</span>
          <span className="inline-block animate-pulse text-primary" style={{ animationDelay: "0.8s" }}>O</span>
        </h1>
        
        {/* Glow effect */}
        <div 
          className="absolute inset-0 -z-10 blur-3xl opacity-30"
          style={{
            background: "radial-gradient(ellipse at center, hsl(var(--primary)) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Progress bar */}
      <div className="w-64 md:w-80">
        <div className="h-1 w-full bg-muted/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary/60 to-primary rounded-full transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        {/* Progress text */}
        <div className="flex justify-between mt-3 text-xs font-mono text-muted-foreground">
          <span>Loading</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>

      {/* Animated dots */}
      <div className="absolute bottom-12 flex gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-primary/60 animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
};
