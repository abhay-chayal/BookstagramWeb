"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import styles from "./FadeIn.module.css";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
}

/**
 * Scroll-reveal wrapper.
 *
 * Previously this used framer-motion, which meant a ~100KB animation library
 * shipped on nearly every page to fade elements in. An IntersectionObserver
 * and a CSS transition do the same job in a few lines.
 *
 * Behaviour is unchanged: reveal once, on entering the viewport, with the
 * same easing, offsets and delay semantics as before.
 */
export default function FadeIn({
  children,
  delay = 0,
  duration = 0.6,
  direction = "up",
  className = "",
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Older browsers without the API: reveal on the next frame. Deferring
    // keeps the state update out of the effect body.
    if (typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    // IntersectionObserver fires immediately for elements already on screen,
    // so above-the-fold content needs no special case.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // threshold 0 with no negative margin: fires as soon as any part of the
      // element enters. A negative bottom margin looked tidier but meant an
      // element taller than the viewport could sit mostly on screen and stay
      // hidden — several case-study cards here are 650-900px tall.
      { threshold: 0 }
    );

    observer.observe(el);

    // Last resort. Content that fails to reveal is far worse than content
    // that reveals without animating, so nothing stays hidden indefinitely.
    const safety = setTimeout(() => setVisible(true), 3000);

    return () => {
      observer.disconnect();
      clearTimeout(safety);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`${styles.base} ${styles[direction]} ${visible ? styles.visible : ""} ${className}`}
      style={
        {
          "--fade-delay": `${delay * 1000}ms`,
          "--fade-duration": `${duration * 1000}ms`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
