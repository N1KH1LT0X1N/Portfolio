import { useRef, useState, useCallback, ReactNode, useMemo } from "react";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  tiltAmount?: number;
  glareOpacity?: number;
  scale?: number;
}

export const TiltCard = ({
  children,
  className,
  tiltAmount = 10,
  glareOpacity = 0.15,
  scale = 1.02,
}: TiltCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateX = (0.5 - y) * tiltAmount;
    const rotateY = (x - 0.5) * tiltAmount;

    setTilt({ rotateX, rotateY });
    setGlarePosition({ x: x * 100, y: y * 100 });
  }, [tiltAmount]);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  }, []);

  const containerStyle = useMemo(() => ({
    transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${isHovered ? scale : 1})`,
    transition: isHovered 
      ? "transform 0.1s ease-out" 
      : "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
    transformStyle: "preserve-3d" as const,
  }), [tilt.rotateX, tilt.rotateY, isHovered, scale]);

  const glareStyle = useMemo(() => ({
    background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, hsla(0, 0%, 100%, ${isHovered ? glareOpacity : 0}) 0%, transparent 60%)`,
    opacity: isHovered ? 1 : 0,
  }), [glarePosition.x, glarePosition.y, isHovered, glareOpacity]);

  const shadowStyle = useMemo(() => ({
    background: `radial-gradient(ellipse at ${50 + tilt.rotateY * 2}% ${50 - tilt.rotateX * 2}%, hsla(var(--primary) / 0.2) 0%, transparent 70%)`,
    filter: "blur(20px)",
    opacity: isHovered ? 1 : 0,
    transform: `translateX(${tilt.rotateY * 2}px) translateY(${-tilt.rotateX * 2}px)`,
  }), [tilt.rotateX, tilt.rotateY, isHovered]);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn("relative overflow-hidden", className)}
      style={containerStyle}
    >
      {children}
      
      {/* Glare overlay */}
      <div
        className="absolute inset-0 pointer-events-none rounded-[inherit] transition-opacity duration-300"
        style={glareStyle}
      />
      
      {/* Shadow that moves with tilt */}
      <div
        className="absolute -inset-4 -z-10 rounded-[inherit] transition-all duration-300"
        style={shadowStyle}
      />
    </div>
  );
};
