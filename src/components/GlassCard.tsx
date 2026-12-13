"use client";

import { ReactNode } from "react";
import FadeIn from "./FadeIn";
import styles from "./GlassCard.module.css";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Glass panel that fades in on scroll.
 *
 * Reuses FadeIn rather than carrying its own framer-motion animation, so the
 * animation library is no longer pulled in by any card on the site.
 */
export default function GlassCard({ children, className = "", delay = 0 }: GlassCardProps) {
  return (
    // The caller's className goes on the card itself, not on the FadeIn
    // wrapper. Putting it on the wrapper meant a page that set a background
    // and colour got an invisible coloured wrapper behind a white glass
    // panel, and text coloured for the wrapper sitting on the panel — the
    // homepage testimonial cards were rendering white on white.
    <FadeIn delay={delay} duration={0.6} direction="up" className={styles.wrapper}>
      <div className={`glass-panel ${styles.card} ${className}`.trim()}>
        {children}
      </div>
    </FadeIn>
  );
}
