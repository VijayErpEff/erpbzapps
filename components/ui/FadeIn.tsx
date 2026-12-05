"use client";

import {
  useEffect,
  useRef,
  useState,
  createElement,
  type ReactNode,
  type CSSProperties,
  type ElementType,
} from "react";
import { STAGGER_INTERVAL, TRANSLATE_Y } from "@/lib/animation";

/**
 * Scroll reveals. Server HTML is fully visible; the hidden start state only
 * applies under `html.js` (set by an inline script in app/layout.tsx), so
 * crawlers, no-JS visitors, print, and background tabs never get blank sections.
 */
function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

type FadeInProps = {
  children: ReactNode;
  delay?: number;
  /** kept for call-site compatibility; duration is a design token now */
  duration?: number;
  y?: number;
  className?: string;
  as?: ElementType;
};

export default function FadeIn({ children, delay = 0, y = TRANSLATE_Y, className = "", as = "div" }: FadeInProps) {
  const { ref, inView } = useInView<HTMLElement>();
  return createElement(
    as,
    {
      ref,
      className: `${className} ${inView ? "reveal-visible" : "reveal-hidden"}`,
      style: { "--reveal-y": `${y}px`, "--reveal-delay": `${delay}s` } as CSSProperties,
    },
    children
  );
}

export function FadeInStagger({
  children,
  staggerDelay = STAGGER_INTERVAL,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  staggerDelay?: number;
  className?: string;
  as?: ElementType;
}) {
  const { ref, inView } = useInView<HTMLElement>();
  return createElement(
    as,
    {
      ref,
      className: `${className} ${inView ? "stagger-visible" : "stagger-hidden"}`,
      style: { "--stagger-delay": `${staggerDelay}s` } as CSSProperties,
    },
    children
  );
}

export function FadeInChild({
  children,
  className = "",
  y = TRANSLATE_Y,
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  index?: number;
}) {
  return (
    <div
      className={`fade-in-child ${className}`}
      style={{ "--child-y": `${y}px`, "--child-index": index } as CSSProperties}
    >
      {children}
    </div>
  );
}
