"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { RevealText } from "@/components/reveal";
import flatlay from "../../../public/images/brie-flatlay.jpg";
import label from "../../../public/images/donge-label.webp";


export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);
  const labelRotate = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const labelY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-35%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-18%"]);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-cream pt-[6.75rem] lg:min-h-[100svh] lg:pt-0"
    >
      <div className="mx-auto grid max-w-[1440px] px-5 sm:px-8 lg:min-h-[100svh] lg:grid-cols-12 lg:px-12">
        <motion.div
          style={{ y: textY }}
          className="relative z-10 flex flex-col justify-center pb-6 lg:col-span-7 lg:pt-28 lg:pb-16"
        >
          <p className="enter-fade caps flex items-center gap-4 text-[0.72rem] text-ink-soft">
            <span className="h-px w-10 bg-ink/40" aria-hidden />
            La Sélection No. I · Brie de Meaux
          </p>

          <RevealText
            as="h1"
            animateOnMount
            delay={0.15}
            stagger={0.08}
            lines={["One cheese.", "One maker."]}
            lineClassName={["", "italic text-wine"]}
            className="display mt-7 text-[clamp(3.9rem,9.2vw,9.25rem)] leading-[0.92]"
          />

          <div className="enter-fade [animation-delay:0.45s]">
            <p className="mt-7 max-w-[36ch] text-[1.08rem] leading-relaxed text-ink-soft sm:mt-8 sm:text-[1.2rem]">
              Four times a year, Les Affinés delivers one exceptional cheese
              from a single maker — never repeated, never rushed. This spring,
              it’s Brie de Meaux: the same cheese, tasted across three distinct
              ages.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 sm:mt-10">
              <Link href="#la-lettre" className="btn btn-ink">
                Join La Lettre
              </Link>
              <Link
                href="/la-selection"
                className="group inline-flex items-center gap-3 font-display text-xl italic"
              >
                <span className="link-underline">Discover No. I</span>
                <span
                  aria-hidden
                  className="transition-transform duration-500 group-hover:translate-x-1.5"
                >
                  →
                </span>
              </Link>
            </div>
          </div>

          <dl
            className="enter-fade mt-14 hidden max-w-md grid-cols-3 border-t border-line pt-6 [animation-delay:0.8s] sm:grid lg:mt-20"
          >
            {[
              ["IV", "boxes a year"],
              ["III", "ages, one cheese"],
              ["I", "journal inside"],
            ].map(([n, l]) => (
              <div key={l} className="flex flex-col-reverse gap-1 pr-3">
                <dt className="text-[0.84rem] leading-snug text-ink-soft">{l}</dt>
                <dd className="font-display text-3xl text-wine italic">{n}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* The box, the cheese, the lid. */}
        <div className="relative -mr-5 aspect-[4/5] sm:-mr-8 sm:aspect-[5/4] lg:col-span-5 lg:-mr-12 lg:aspect-auto">
          <motion.div
            style={{ y: photoY }}
            className="on-paper absolute inset-0 lg:-top-4 lg:-bottom-24"
          >
            <div className="enter-settle absolute inset-0 [animation-delay:0.15s]">
              <Image
                src={flatlay}
                alt="A wheel of Brie de Meaux on crumpled paper, a wedge cut, with a cheese knife and a Les Affinés cheese fork."
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-[70%_58%] sm:object-[60%_60%] lg:object-[80%_50%]"
              />
            </div>
          </motion.div>

          <motion.div
            style={{ y: labelY }}
            className="absolute bottom-[6%] left-[2%] w-[38%] max-w-[300px] sm:bottom-[8%] sm:w-[30%] lg:bottom-[14%] lg:-left-[16%] lg:w-[46%]"
          >
            <div className="enter-lid [animation-delay:0.4s]">
              <motion.div style={{ rotate: labelRotate }}>
                <Image
                  src={label}
                  alt="The Dongé Brie de Meaux label: appellation d’origine, Fromagerie Dongé, 55500 Triconville — moulage manuel, au lait cru, affiné dans nos caves."
                  loading="eager"
                  sizes="(min-width: 1024px) 300px, 38vw"
                  className="h-auto w-full rounded-full shadow-[0_30px_60px_-24px_rgba(48,47,40,0.55),0_2px_6px_rgba(48,47,40,0.18)]"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
