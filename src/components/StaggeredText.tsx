import { ElementType, Fragment } from "react";
import styles from "./StaggeredText.module.css";

interface StaggeredTextProps {
  text: string;
  className?: string;
  as?: ElementType;
  /** Kept for call-site compatibility; the CSS animation runs once anyway. */
  once?: boolean;
}

/**
 * Heading that reveals word by word.
 *
 * This was a framer-motion client component, which meant the animation
 * library shipped on every page carrying a heading, and the heading text only
 * rendered after JS executed. It is now a server component animating in CSS:
 * no JavaScript, and the words are in the HTML for crawlers immediately.
 *
 * The space between words is a real text node, not a margin — with margin-only
 * spacing the heading reads as "WhatWeDo" to search engines and on copy-paste.
 */
export default function StaggeredText({
  text,
  className = "",
  as: Wrapper = "h1",
}: StaggeredTextProps) {
  const words = text.split(" ");

  return (
    <Wrapper className={className}>
      <span className={styles.wrap}>
        {words.map((word, index) => (
          <Fragment key={index}>
            <span
              className={styles.word}
              style={{ animationDelay: `${0.04 + index * 0.08}s` }}
            >
              {word}
            </span>
            {index < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </Wrapper>
  );
}
