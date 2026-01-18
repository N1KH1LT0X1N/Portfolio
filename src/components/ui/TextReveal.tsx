import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/lib/utils";
import { ElementType, ComponentPropsWithoutRef } from "react";

type TextRevealElement = "h1" | "h2" | "h3" | "p" | "span";

interface TextRevealProps<T extends TextRevealElement = "span"> {
  text: string;
  className?: string;
  wordClassName?: string;
  staggerDelay?: number;
  as?: T;
}

export const TextReveal = <T extends TextRevealElement = "span">({
  text,
  className,
  wordClassName,
  staggerDelay = 0.05,
  as,
}: TextRevealProps<T>) => {
  const Component = (as || "span") as ElementType;
  
  const { ref, isIntersecting } = useIntersectionObserver<HTMLElement>({
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px",
    triggerOnce: true,
  });

  const words = text.split(" ");

  return (
    <Component
      ref={ref}
      className={cn("inline-block overflow-hidden", className)}
    >
      {words.map((word, index) => (
        <span
          key={index}
          className="inline-block overflow-hidden mr-[0.25em] last:mr-0"
        >
          <span
            className={cn(
              "inline-block transition-all duration-500 ease-out",
              wordClassName
            )}
            style={{
              transform: isIntersecting ? "translateY(0)" : "translateY(110%)",
              opacity: isIntersecting ? 1 : 0,
              transitionDelay: `${index * staggerDelay}s`,
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </Component>
  );
};
