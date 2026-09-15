import { useEffect, useRef, useState } from "react";

interface TypewriterProps {
  words: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

export const Typewriter = ({
  words,
  className = "",
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000,
}: TypewriterProps) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const stepTimerRef = useRef<number | null>(null);
  const pauseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (words.length === 0) return;

    const currentWord = words[currentWordIndex] ?? "";

    const clearTimers = () => {
      if (stepTimerRef.current) window.clearTimeout(stepTimerRef.current);
      if (pauseTimerRef.current) window.clearTimeout(pauseTimerRef.current);
      stepTimerRef.current = null;
      pauseTimerRef.current = null;
    };

    clearTimers();

    // Finished typing: pause, then start deleting
    if (!isDeleting && currentText === currentWord) {
      pauseTimerRef.current = window.setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
      return clearTimers;
    }

    // Finished deleting: move to next word
    if (isDeleting && currentText.length === 0) {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
      return clearTimers;
    }

    // Regular typing/deleting step
    stepTimerRef.current = window.setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(currentWord.slice(0, currentText.length + 1));
      } else {
        setCurrentText(currentWord.slice(0, Math.max(0, currentText.length - 1)));
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return clearTimers;
  }, [currentText, currentWordIndex, deletingSpeed, isDeleting, pauseDuration, typingSpeed, words]);

  return (
    <span className={className}>
      {currentText}
      <span className="animate-pulse text-primary">|</span>
    </span>
  );
};
