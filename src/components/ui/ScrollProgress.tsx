import { useEffect, useState } from "react";

export const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = scrollHeight > 0 ? (window.scrollY / scrollHeight) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, scrollPercent)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none"
      aria-hidden="true"
    >
      {/* Progress bar track */}
      <div className="relative h-32 w-1 rounded-full bg-muted/40 backdrop-blur-sm overflow-hidden">
        {/* Progress fill */}
        <div
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary to-primary/70 rounded-full transition-all duration-150 ease-out"
          style={{ height: `${progress}%` }}
        />
      </div>

      {/* Percentage label */}
      <span className="text-[10px] text-muted-foreground/80 font-mono">
        {Math.round(progress)}%
      </span>
    </div>
  );
};
