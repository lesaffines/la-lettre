"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Reveal, RevealText } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { maker } from "@/lib/content";
import pasture from "../../../public/images/pasture.jpg";
import cellar from "../../../public/images/cellar-rinds.jpg";

export function Maker({ index = "04" }: { index?: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-4%", "4%"]);
  const rise = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -80]);
  const sink = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 60]);

  return (
    <section ref={ref} id="maison" className="relative overflow-hidden bg-night text-cream">
      <div className="relative mx-auto max-w-[1440px] px-5 pt-28 sm:px-8 lg:px-12 lg:pt-40">
        {/* The engraving from the Dongé label, drifting behind the title. */}
        <motion.div
          style={{ x: drift }}
          className="pointer-events-none absolute right-0 bottom-[-12%] w-[150%] sm:w-[92%] lg:w-[72%]"
          aria-hidden
        >
          <div
            className="aspect-[1610/400] w-full bg-cream/[0.13]"
            style={{
              maskImage: "url(/images/donge-landscape.png)",
              WebkitMaskImage: "url(/images/donge-landscape.png)",
              maskSize: "100% 100%",
              WebkitMaskSize: "100% 100%",
            }}
          />
        </motion.div>
        <SectionLabel index={index} tone="cream">La maison</SectionLabel>
        <RevealText
          lines={["Three generations,", "one village cellar."]}
          lineClassName={["", "italic text-cream/70"]}
          className="display relative mt-8 text-[clamp(2.8rem,6.4vw,6.2rem)]"
        />
      </div>

      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 pt-16 pb-28 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pt-24 lg:pb-40">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="font-display text-[clamp(1.5rem,2.3vw,2rem)] leading-snug">
              Étienne Dongé came to Triconville, in the Meuse, as a cheesemaker
              in 1922 — and in 1930 the fromagerie became his.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-8 max-w-[46ch] text-[1.08rem] text-cream/70">
              Nearly a century later it is still in the family, run by his
              grandsons Luc and Jean-Michel. Their Brie de Meaux is made the way
              the appellation demands and the family always has: raw milk from
              the farms nearby, and curd ladled into each mould by hand with the
              pelle à brie, one thin layer after another.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-[46ch] text-[1.08rem] text-cream/70">
              Then it goes down to the cellars. <em>Affiné dans nos caves</em>,
              says the label: every wheel is aged by the people who made it —
              which is why the same cheese can be followed, under one roof, from
              its first white bloom to a Brie Noir many months on.
            </p>
          </Reveal>

          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-cream/15 pt-10">
            {maker.facts.map((f, i) => (
              <Reveal key={f.label} delay={0.06 * i}>
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block font-display text-[clamp(2.6rem,4vw,3.6rem)] leading-none italic">
                    {f.value}
                  </span>
                  <span className="mt-3 block max-w-[22ch] text-[0.92rem] leading-snug text-cream/60">
                    {f.label}
                  </span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className="relative min-h-[34rem] sm:min-h-[44rem] lg:col-span-6 lg:col-start-7">
          <motion.div style={{ y: rise }} className="absolute top-0 right-0 w-[64%]">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={pasture}
                alt="Dairy cows grazing in a green French pasture, autumn woods behind."
                fill
                sizes="(min-width: 1024px) 30vw, 60vw"
                className="object-cover [filter:saturate(0.72)_sepia(0.14)_contrast(1.04)]"
              />
            </div>
          </motion.div>
          <motion.div style={{ y: sink }} className="absolute bottom-0 left-0 w-[58%]">
            <div className="relative aspect-[4/3] overflow-hidden outline outline-8 outline-night">
              <Image
                src={cellar}
                alt="Young bloomy-rind cheeses resting on a wooden board in a dark cellar."
                fill
                sizes="(min-width: 1024px) 28vw, 56vw"
                className="object-cover object-[65%_60%] [filter:saturate(0.85)_sepia(0.08)]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
