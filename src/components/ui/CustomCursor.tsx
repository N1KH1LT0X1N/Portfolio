import { useEffect, useState, useCallback, useRef } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  angle: number;
  speed: number;
  life: number;
}

export const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trailPosition, setTrailPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const particleIdRef = useRef(0);

  // Detect touch device on mount
  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const createParticles = useCallback((x: number, y: number) => {
    const newParticles: Particle[] = [];
    const particleCount = 8;

    for (let i = 0; i < particleCount; i++) {
      particleIdRef.current += 1;
      newParticles.push({
        id: particleIdRef.current,
        x,
        y,
        angle: (Math.PI * 2 * i) / particleCount + Math.random() * 0.5,
        speed: 2 + Math.random() * 3,
        life: 1,
      });
    }

    setParticles((prev) => [...prev, ...newParticles]);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleClick = (e: MouseEvent) => {
      createParticles(e.clientX, e.clientY);
    };

    // Check for interactive elements
    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        !!target.closest("button") ||
        !!target.closest("a") ||
        target.classList.contains("cursor-pointer");
      
      setIsHovering(isInteractive);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleElementHover);
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleElementHover);
      document.removeEventListener("click", handleClick);
    };
  }, [createParticles]);

  // Smooth trailing effect using requestAnimationFrame
  useEffect(() => {
    let animationId: number;
    
    const animateTrail = () => {
      setTrailPosition((prev) => ({
        x: prev.x + (position.x - prev.x) * 0.15,
        y: prev.y + (position.y - prev.y) * 0.15,
      }));
      animationId = requestAnimationFrame(animateTrail);
    };

    animationId = requestAnimationFrame(animateTrail);
    return () => cancelAnimationFrame(animationId);
  }, [position]);

  // Animate particles using requestAnimationFrame
  useEffect(() => {
    if (particles.length === 0) return;
    
    let animationId: number;
    let lastTime = 0;
    const frameInterval = 16; // ~60fps

    const animateParticles = (currentTime: number) => {
      if (currentTime - lastTime >= frameInterval) {
        lastTime = currentTime;
        setParticles((prev) =>
          prev
            .map((p) => ({
              ...p,
              x: p.x + Math.cos(p.angle) * p.speed,
              y: p.y + Math.sin(p.angle) * p.speed,
              life: p.life - 0.03,
              speed: p.speed * 0.95,
            }))
            .filter((p) => p.life > 0)
        );
      }
      animationId = requestAnimationFrame(animateParticles);
    };

    animationId = requestAnimationFrame(animateParticles);
    return () => cancelAnimationFrame(animationId);
  }, [particles.length]);

  // Hide on touch devices
  if (isTouchDevice) {
    return null;
  }

  return (
    <>
      {/* Click particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="fixed pointer-events-none z-[10000]"
          style={{
            left: particle.x,
            top: particle.y,
            transform: "translate(-50%, -50%)",
            opacity: particle.life,
          }}
        >
          <div
            className="w-2 h-2 rounded-full bg-primary"
            style={{
              boxShadow: `0 0 ${6 * particle.life}px hsl(var(--primary)), 0 0 ${12 * particle.life}px hsl(var(--primary) / 0.5)`,
              transform: `scale(${particle.life})`,
            }}
          />
        </div>
      ))}

      {/* Main cursor dot */}
      <div
        className={`fixed pointer-events-none z-[9999] transition-opacity duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          left: position.x,
          top: position.y,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div
          className={`rounded-full bg-primary transition-all duration-200 ${
            isHovering ? "w-3 h-3 opacity-80" : "w-2 h-2 opacity-100"
          }`}
          style={{
            boxShadow: "0 0 10px hsl(var(--primary)), 0 0 20px hsl(var(--primary) / 0.5)",
          }}
        />
      </div>

      {/* Trailing glow */}
      <div
        className={`fixed pointer-events-none z-[9998] transition-opacity duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          left: trailPosition.x,
          top: trailPosition.y,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div
          className={`rounded-full transition-all duration-300 ${
            isHovering 
              ? "w-12 h-12 border-2 border-primary/50" 
              : "w-8 h-8 bg-primary/10"
          }`}
          style={{
            boxShadow: isHovering 
              ? "0 0 20px hsl(var(--primary) / 0.3), inset 0 0 10px hsl(var(--primary) / 0.1)"
              : "0 0 30px hsl(var(--primary) / 0.3), 0 0 60px hsl(var(--primary) / 0.15)",
            filter: "blur(1px)",
          }}
        />
      </div>

      {/* Outer glow ring */}
      <div
        className={`fixed pointer-events-none z-[9997] transition-opacity duration-500 ${
          isVisible ? "opacity-60" : "opacity-0"
        }`}
        style={{
          left: trailPosition.x,
          top: trailPosition.y,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div
          className="w-16 h-16 rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(var(--primary) / 0.1) 0%, transparent 70%)",
            filter: "blur(8px)",
          }}
        />
      </div>

      {/* Hide default cursor globally */}
      <style>{`
        * {
          cursor: none !important;
        }
      `}</style>
    </>
  );
};
