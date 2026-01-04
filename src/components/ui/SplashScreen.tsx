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

  const letters = "PORTFOLIO".split("");
  
  return (
    <div
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-background transition-all duration-300 ${
        isExiting ? "opacity-0 scale-105" : "opacity-100 scale-100"
      }`}
    >
      {/* Vignette overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, hsla(0, 0%, 0%, 0.5) 100%)',
        }}
      />

      {/* Logo/Name - Drumroll effect */}
      <div className="relative mb-12">
        <h1 className="font-bebas text-6xl md:text-8xl tracking-wider text-foreground">
          {letters.map((letter, i) => {
            const isLast = i === letters.length - 1;
            const delay = i * 0.05; // Fast stagger like snare hits
            return (
              <span
                key={i}
                className={`inline-block ${isLast ? 'text-primary' : ''}`}
                style={{
                  animation: `drumroll 0.15s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both`,
                }}
              >
                {letter}
              </span>
            );
          })}
        </h1>
        
        {/* Crash glow effect on final letter */}
        <div 
          className="absolute -right-4 top-1/2 -translate-y-1/2 w-24 h-24 -z-10"
          style={{
            background: "radial-gradient(ellipse at center, hsl(var(--primary) / 0.6) 0%, transparent 70%)",
            filter: "blur(20px)",
            animation: "crash-glow 0.3s ease-out 0.45s both",
          }}
        />
        
        {/* Main glow effect */}
        <div 
          className="absolute inset-0 -z-10 blur-3xl opacity-30"
          style={{
            background: "radial-gradient(ellipse at center, hsl(var(--primary)) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Progress bar */}
      <div className="w-64 md:w-80">
        <div className="h-0.5 w-full bg-muted/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        {/* Progress text */}
        <div className="flex justify-between mt-3 text-xs font-mono text-muted-foreground">
          <span>Loading</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>

      {/* Staccato dots - faster, percussive */}
      <div className="absolute bottom-12 flex gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-primary/80"
            style={{ 
              animation: `staccato 0.4s cubic-bezier(0.22, 1, 0.36, 1) infinite`,
              animationDelay: `${i * 0.1}s` 
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes drumroll {
          from {
            opacity: 0;
            transform: translateY(-20px) scale(0.8);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes crash-glow {
          from {
            opacity: 0;
            transform: translateY(-50%) scale(0.5);
          }
          to {
            opacity: 1;
            transform: translateY(-50%) scale(1);
          }
        }
        @keyframes staccato {
          0%, 100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.3);
          }
        }
      `}</style>
    </div>
  );
};
