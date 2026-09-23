"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Reveal, RevealText } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { ages } from "@/lib/content";
import monogram from "../../../public/images/monogram-a.png";

const contents = [
  {
    fr: "Le dossier",
    text: "The cheese and the maker behind it — history, terroir, and the hands that age it.",
  },
  {
    fr: "Le guide",
    text: "A tasting guide across all three ages, so you can follow the cheese as it changes.",
  },
  {
    fr: "Vos notes",
    text: "Space kept for your own impressions, season after season.",
  },
];

export function Journal({ index = "05" }: { index?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const coverRotate = useTransform(scrollYProgress, [0.15, 0.6], reduce ? [-4, -4] : [0, -9]);
  const coverX = useTransform(scrollYProgress, [0.15, 0.6], reduce ? ["-6%", "-6%"] : ["0%", "-12%"]);
  const pageRotate = useTransform(scrollYProgress, [0.15, 0.6], reduce ? [5, 5] : [1, 6]);
  const pageX = useTransform(scrollYProgress, [0.15, 0.6], reduce ? ["14%", "14%"] : ["4%", "16%"]);

  return (
    <section id="journal" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1440px] items-center gap-20 px-5 py-28 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-40">
        <div ref={ref} className="relative order-2 mx-auto w-full max-w-[520px] lg:order-1 lg:col-span-6 lg:max-w-none">
          <div className="relative mx-auto aspect-[3/4] w-[62%] -translate-x-[6%] sm:w-[58%] lg:w-[64%] lg:translate-x-0">
            {/* Inside page: the tasting guide */}
            <motion.div
              style={{ rotate: pageRotate, x: pageX }}
              className="absolute inset-0 origin-bottom-left bg-paper p-[8%] shadow-[0_30px_60px_-30px_rgba(48,47,40,0.45)]"
              aria-hidden
            >
              <p className="caps text-[0.5rem] text-ink-faint sm:text-[0.56rem]">Guide de dégustation</p>
              <p className="mt-2 font-display text-[clamp(1rem,2.2vw,1.5rem)] leading-tight italic">
                Across three ages
              </p>
              <div className="mt-[8%] grid grid-cols-3 gap-[6%]">
                {ages.map((a) => (
                  <div key={a.key}>
                    <p className="font-display text-[clamp(0.9rem,1.8vw,1.3rem)] text-wine italic">{a.roman}</p>
                    <p className="caps text-[0.42rem] text-ink-faint sm:text-[0.48rem]">{a.fr}</p>
                    {["Texture", "Arôme", "Goût", "Notes"].map((l) => (
                      <div key={l} className="mt-[18%]">
                        <p className="text-[0.42rem] text-ink-faint italic sm:text-[0.5rem]">{l}</p>
                        <div className="mt-[10%] h-px bg-ink/20" />
                        <div className="mt-[14%] h-px bg-ink/20" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Cover */}
            <motion.div
              style={{ rotate: coverRotate, x: coverX }}
              className="absolute inset-0 origin-bottom-right bg-bone shadow-[0_40px_80px_-30px_rgba(48,47,40,0.6),0_1px_2px_rgba(48,47,40,0.2)]"
            >
              <div className="absolute inset-[5%] flex flex-col items-center border border-ink/25 px-[8%] py-[10%] text-center">
                <p className="caps text-[0.5rem] tracking-[0.3em] text-ink-soft sm:text-[0.6rem]">Les Affinés</p>
                <div className="my-[8%] h-px w-1/4 bg-ink/30" />
                <p className="font-display text-[clamp(2rem,5vw,3.6rem)] leading-none italic">L’Affiné</p>
                <p className="caps mt-[6%] text-[0.5rem] text-wine sm:text-[0.6rem]">No. I · Printemps</p>
                <div className="mt-auto">
                  <p className="font-display text-[clamp(0.95rem,1.9vw,1.35rem)] italic">Brie de Meaux</p>
                  <p className="caps mt-1 text-[0.42rem] text-ink-faint sm:text-[0.5rem]">Fromagerie Dongé · Triconville</p>
                </div>
                <Image src={monogram} alt="" className="mt-[10%] h-auto w-[22%] opacity-80" sizes="80px" />
              </div>
              {/* Ribbon bookmark */}
              <div className="absolute -bottom-[7%] left-[16%] flex h-[12%] w-[4.5%]" aria-hidden>
                <span className="flex-1 bg-blue" />
                <span className="flex-1 bg-paper" />
                <span className="flex-1 bg-wine" />
              </div>
            </motion.div>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
          <SectionLabel index={index}>L’Affiné</SectionLabel>
          <RevealText
            lines={["The journal that", "comes with it."]}
            lineClassName={["", "italic"]}
            className="display mt-8 text-[clamp(2.8rem,5.4vw,5.2rem)]"
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[42ch] text-[1.1rem] text-ink-soft">
              Every box arrives with L’Affiné, a journal devoted to the
              season’s cheese — to be read at the table, cheese knife in hand.
            </p>
          </Reveal>
          <ul className="mt-12 border-t border-line">
            {contents.map((c, i) => (
              <Reveal as="li" key={c.fr} delay={0.06 * i} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <span className="font-display text-2xl italic">{c.fr}</span>
                <span className="text-ink-soft">{c.text}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
