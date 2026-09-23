"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

/** A paragraph that inks itself in, word by word, as it's read. */
export function ScrollText({
  text,
  className,
  emphasis = [],
}: {
  text: string;
  className?: string;
  /** Words (exact match, punctuation included) to set in italic wine. */
  emphasis?: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[start, end]}
            still={!!reduce}
            italic={emphasis.includes(word)}
          >
            {word}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  still,
  italic,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  still: boolean;
  italic: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <>
      <motion.span
        style={{ opacity: still ? 1 : opacity }}
        className={italic ? "text-wine italic" : undefined}
      >
        {children}
      </motion.span>{" "}
    </>
  );
}
