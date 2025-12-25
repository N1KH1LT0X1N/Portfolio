import { useRef, useState, useEffect } from "react";

interface MagneticProps {
    children: React.ReactElement;
    className?: string;
    strength?: number; // 0 to 1, higher is stronger pull
}

export const Magnetic = ({ children, className = "", strength = 0.5 }: MagneticProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const { left, top, width, height } = element.getBoundingClientRect();
            const centerX = left + width / 2;
            const centerY = top + height / 2;

            const distanceX = clientX - centerX;
            const distanceY = clientY - centerY;

            // Only pull if close enough
            if (Math.abs(distanceX) < width && Math.abs(distanceY) < height) {
                const x = distanceX * strength;
                const y = distanceY * strength;
                setPosition({ x, y });
            } else {
                setPosition({ x: 0, y: 0 });
            }
        };

        const handleMouseLeave = () => {
            setPosition({ x: 0, y: 0 });
        };

        element.addEventListener("mousemove", handleMouseMove);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            element.removeEventListener("mousemove", handleMouseMove);
            element.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, [strength]);

    return (
        <div
            ref={ref}
            className={className}
            style={{
                transform: `translate(${position.x}px, ${position.y}px)`,
                transition: "transform 0.2s cubic-bezier(0.33, 1, 0.68, 1)", // Smooth spring-like ease
            }}
        >
            {children}
        </div>
    );
};
