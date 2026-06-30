import { useEffect, useRef } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  angle: number;
  speed: number;
  life: number;
}

export const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const trailDotRef = useRef<HTMLDivElement>(null);
  const particleContainerRef = useRef<HTMLDivElement>(null);

  const posRef = useRef({ x: 0, y: 0 });
  const trailPosRef = useRef({ x: 0, y: 0 });
  const isVisibleRef = useRef(false);
  const isHoveringRef = useRef(false);
  const particlesRef = useRef<Particle[]>([]);
  const particleIdRef = useRef(0);
  const isTouchRef = useRef(false);

  // Detect touch device on mount
  useEffect(() => {
    isTouchRef.current = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchRef.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      isVisibleRef.current = true;
    };

    const handleMouseLeave = () => { isVisibleRef.current = false; };
    const handleMouseEnter = () => { isVisibleRef.current = true; };

    const handleClick = (e: MouseEvent) => {
      const count = 8;
      for (let i = 0; i < count; i++) {
        particleIdRef.current += 1;
        particlesRef.current.push({
          id: particleIdRef.current,
          x: e.clientX,
          y: e.clientY,
          angle: (Math.PI * 2 * i) / count + Math.random() * 0.5,
          speed: 2 + Math.random() * 3,
          life: 1,
        });
      }
    };

    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      isHoveringRef.current =
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        !!target.closest("button") ||
        !!target.closest("a") ||
        target.classList.contains("cursor-pointer");
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleElementHover);
    document.addEventListener("click", handleClick);

    // Single rAF loop for all cursor updates - no setState
    let animId: number;
    const animate = () => {
      // Trail follows cursor
      trailPosRef.current.x += (posRef.current.x - trailPosRef.current.x) * 0.15;
      trailPosRef.current.y += (posRef.current.y - trailPosRef.current.y) * 0.15;

      // Update DOM directly via refs
      const cursor = cursorRef.current;
      const trail = trailRef.current;
      const cursorDot = cursorDotRef.current;
      const trailDot = trailDotRef.current;

      if (cursor) {
        cursor.style.left = `${posRef.current.x}px`;
        cursor.style.top = `${posRef.current.y}px`;
        cursor.style.opacity = isVisibleRef.current ? "1" : "0";
      }
      if (cursorDot) {
        const size = isHoveringRef.current ? 16 : 6;
        cursorDot.style.width = `${size}px`;
        cursorDot.style.height = `${size}px`;
      }
      if (trail) {
        trail.style.left = `${trailPosRef.current.x}px`;
        trail.style.top = `${trailPosRef.current.y}px`;
        trail.style.opacity = isVisibleRef.current ? "1" : "0";
      }
      if (trailDot) {
        if (isHoveringRef.current) {
          trailDot.style.width = "48px";
          trailDot.style.height = "48px";
          trailDot.style.border = "1px solid hsl(var(--primary) / 0.4)";
          trailDot.style.background = "hsl(var(--primary) / 0.05)";
        } else {
          trailDot.style.width = "24px";
          trailDot.style.height = "24px";
          trailDot.style.border = "none";
          trailDot.style.background = "hsl(var(--primary) / 0.2)";
        }
      }

      // Update particles
      const container = particleContainerRef.current;
      if (container) {
        particlesRef.current = particlesRef.current
          .map((p) => ({
            ...p,
            x: p.x + Math.cos(p.angle) * p.speed,
            y: p.y + Math.sin(p.angle) * p.speed,
            life: p.life - 0.08,
            speed: p.speed * 0.9,
          }))
          .filter((p) => p.life > 0);

        // Rebuild particle DOM only when needed
        const particles = particlesRef.current;
        while (container.childNodes.length > particles.length) {
          container.removeChild(container.lastChild!);
        }
        while (container.childNodes.length < particles.length) {
          const el = document.createElement("div");
          el.className = "fixed pointer-events-none z-[10000]";
          el.innerHTML = '<div class="w-1.5 h-1.5 rounded-full bg-primary" style="box-shadow: 0 0 4px hsl(var(--primary)), 0 0 8px hsl(var(--primary) / 0.5)"></div>';
          container.appendChild(el);
        }
        particles.forEach((p, i) => {
          const el = container.childNodes[i] as HTMLElement;
          el.style.left = `${p.x}px`;
          el.style.top = `${p.y}px`;
          el.style.transform = "translate(-50%, -50%)";
          el.style.opacity = String(p.life);
          const dot = el.firstChild as HTMLElement;
          dot.style.transform = `scale(${p.life})`;
        });
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleElementHover);
      document.removeEventListener("click", handleClick);
    };
  }, []);

  // Hide on touch devices
  if (typeof window !== "undefined" && ('ontouchstart' in window || navigator.maxTouchPoints > 0)) {
    return null;
  }

  return (
    <>
      {/* Particle container */}
      <div ref={particleContainerRef} />

      {/* Main cursor dot */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-[9999]"
        style={{ transform: "translate(-50%, -50%)", mixBlendMode: "difference", opacity: 0, transition: "opacity 0.3s" }}
      >
        <div
          ref={cursorDotRef}
          className="rounded-full bg-white"
          style={{ width: 6, height: 6, boxShadow: "0 0 2px 0px rgba(255, 255, 255, 0.3)", transition: "width 0.2s, height 0.2s" }}
        />
      </div>

      {/* Trailing glow */}
      <div
        ref={trailRef}
        className="fixed pointer-events-none z-[9998]"
        style={{ transform: "translate(-50%, -50%)", opacity: 0, transition: "opacity 0.3s" }}
      >
        <div
          ref={trailDotRef}
          className="rounded-full"
          style={{
            width: 24, height: 24,
            background: "hsl(var(--primary) / 0.2)",
            filter: "blur(4px)",
            boxShadow: "0 0 20px hsl(var(--primary) / 0.1)",
            transition: "width 0.3s, height 0.3s, background 0.3s, border 0.3s",
          }}
        />
      </div>
    </>
  );
};
