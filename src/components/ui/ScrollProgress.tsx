import { useEffect, useState } from "react";

export const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const container = document.querySelector('.snap-y');
    
    const handleScroll = () => {
      if (!container) return;
      
      const scrollTop = container.scrollTop;
      const scrollHeight = container.scrollHeight - container.clientHeight;
      const scrollPercent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      
      setProgress(Math.min(100, Math.max(0, scrollPercent)));
    };

    container?.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => container?.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-2">
      {/* Progress bar track */}
      <div className="relative h-32 w-1 rounded-full bg-muted/30 backdrop-blur-sm overflow-hidden">
        {/* Progress fill */}
        <div
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary to-primary/60 rounded-full transition-all duration-150 ease-out"
          style={{ height: `${progress}%` }}
        />
        {/* Glow effect */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rounded-full blur-md transition-all duration-150 ease-out"
          style={{ bottom: `calc(${progress}% - 6px)` }}
        />
      </div>
      
      {/* Percentage label */}
      <span className="text-xs text-muted-foreground/70 font-mono">
        {Math.round(progress)}%
      </span>
    </div>
  );
};
