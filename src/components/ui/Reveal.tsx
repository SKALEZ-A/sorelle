"use client";

import { useInView } from "@/lib/useInView";

type RevealVariant = "fade-up" | "fade-in" | "slide-left" | "slide-right" | "zoom-in";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
}

/**
 * Reveals its children with a scroll animation once the element enters the viewport.
 * Use `delay` (ms) to stagger siblings.
 */
export function Reveal({
  children,
  className,
  variant = "fade-up",
  delay = 0,
}: RevealProps) {
  const { ref, isInView } = useInView({ triggerOnce: true });

  return (
    <div
      ref={ref}
      className={`reveal ${variant} ${isInView ? "reveal-active" : ""} ${className ?? ""}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
