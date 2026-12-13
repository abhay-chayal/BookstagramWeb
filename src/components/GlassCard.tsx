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
    <FadeIn delay={delay} duration={0.6} direction="up" className={className}>
      <div className={`glass-panel ${styles.card}`}>{children}</div>
    </FadeIn>
  );
}
