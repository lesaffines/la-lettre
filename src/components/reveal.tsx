"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ComponentProps, ElementType, ReactNode } from "react";

const ease = [0.22, 0.61, 0.36, 1] as const;

// Each word sits in its own clipping mask; the padding keeps italic overhangs.
const mask =
  "-mr-[0.1em] -mb-[0.14em] inline-block overflow-hidden pr-[0.1em] pb-[0.14em] align-bottom";

export function Reveal({
  children,
  delay = 0,
  y = 22,
  className,
  as = "div",
  ...rest
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "p" | "span" | "li" | "section" | "figure";
} & Omit<ComponentProps<"div">, "ref">) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as ElementType;
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Editorial heading reveal: each word rises out of its own mask.
 * Lines are passed as an array so line breaks stay under our control.
 */
export function RevealText({
  lines,
  as = "h2",
  className,
  lineClassName = [],
  delay = 0,
  stagger = 0.045,
  animateOnMount = false,
}: {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string[];
  delay?: number;
  stagger?: number;
  animateOnMount?: boolean;
}) {
  const reduce = useReducedMotion();

  // On first paint, let CSS run the entrance so it never waits for hydration.
  if (animateOnMount) {
    const Plain = as;
    let index = 0;
    return (
      <Plain className={className} aria-label={lines.join(" ")}>
        {lines.map((line, li) => (
          <span key={li} className={`block ${lineClassName[li] ?? ""}`} aria-hidden>
            {line.split(" ").map((word, wi) => {
              const i = index++;
              return (
                <span key={wi}>
                  <span className={mask}>
                    <span
                      className="enter-rise inline-block"
                      style={{ animationDelay: `${delay + i * stagger}s` }}
                    >
                      {word}
                    </span>
                  </span>{" "}
                </span>
              );
            })}
          </span>
        ))}
      </Plain>
    );
  }

  const Tag = motion[as] as ElementType;
  let index = 0;

  const trigger = {
    initial: "hidden",
    whileInView: "shown",
    viewport: { once: true, margin: "0px 0px -10% 0px" },
  };

  return (
    <Tag className={className} {...(reduce ? {} : trigger)} aria-label={lines.join(" ")}>
      {lines.map((line, li) => (
        <span key={li} className={`block ${lineClassName[li] ?? ""}`} aria-hidden>
          {line.split(" ").map((word, wi) => {
            const i = index++;
            return (
              <span key={wi}>
                <span className={mask}>
                  <motion.span
                    className="inline-block"
                    variants={{
                      hidden: { y: "108%" },
                      shown: {
                        y: "0%",
                        transition: { duration: 1.05, delay: delay + i * stagger, ease: [0.16, 1, 0.3, 1] },
                      },
                    }}
                  >
                    {word}
                  </motion.span>
                </span>{" "}
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
