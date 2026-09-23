"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Reveal, RevealText } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { ages, type Age } from "@/lib/content";
import flatlay from "../../../public/images/brie-flatlay.jpg";

export function ThreeAges({ index = "03" }: { index?: string }) {
  const [active, setActive] = useState(0);

  return (
    <section id="ages" className="relative mx-auto max-w-[1440px] px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionLabel index={index}>Les trois âges</SectionLabel>
          <RevealText
            lines={["The same cheese,", "three times over."]}
            lineClassName={["", "italic"]}
            className="display mt-8 text-[clamp(2.8rem,6vw,5.8rem)]"
          />
        </div>
        <Reveal className="self-end lg:col-span-4 lg:col-start-9" delay={0.1}>
          <p className="max-w-[40ch] text-[1.1rem] text-ink-soft">
            Affinage is what turns one Brie de Meaux into three distinct
            experiences. Every stage comes from the same maker, aged under one
            roof — so what changes between them is time. Nothing else.
          </p>
        </Reveal>
      </div>

      <div className="mt-20 lg:mt-28 lg:grid lg:grid-cols-12 lg:gap-8">
        {/* Sticky plate: the wheel, ageing as you read. Desktop only. */}
        <div className="hidden lg:col-span-6 lg:block">
          <div className="sticky top-[12vh]">
            <AgePlate age={ages[active]} />
            <Timeline active={active} />
          </div>
        </div>

        <ol className="space-y-24 lg:col-span-5 lg:col-start-8 lg:space-y-0">
          {ages.map((age, i) => (
            <AgePanel key={age.key} age={age} onActive={() => setActive(i)} />
          ))}
        </ol>
      </div>
    </section>
  );
}

// Where the wheel sits inside a 4:5 plate showing the flat-lay photograph
// (object-cover, 54% vertical focus), in the image element's own box.
const wheelMask =
  "radial-gradient(ellipse 27% 21.6% at 77.3% 53.1%, #000 96%, transparent 100%)";

/** The flat-lay, with only the wheel toned to suggest its age. */
function AgedPhoto({ tint, sizes }: { tint: string; sizes: string }) {
  const frame = "origin-[80%_54%] scale-[1.3]";
  return (
    <>
      <Image
        src={flatlay}
        alt=""
        fill
        sizes={sizes}
        className={`on-paper object-cover object-[80%_54%] ${frame}`}
      />
      <div
        className={`absolute inset-0 mix-blend-multiply transition-colors duration-[1400ms] ease-[var(--ease-editorial)] ${frame}`}
        style={{ backgroundColor: tint, maskImage: wheelMask, WebkitMaskImage: wheelMask }}
        aria-hidden
      />
    </>
  );
}

function AgePlate({ age }: { age: Age }) {
  return (
    <figure className="relative">
      <div className="relative mx-auto aspect-[4/5] w-[min(100%,540px,52vh)] overflow-hidden rounded-t-full bg-bone">
        <AgedPhoto tint={age.tint} sizes="(min-width: 1024px) 540px, 90vw" />
        <div className="pointer-events-none absolute inset-3 rounded-t-full border border-ink/15" aria-hidden />
        <AnimatePresence mode="wait">
          <motion.div
            key={age.key}
            className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-night/70 via-night/25 to-transparent px-8 pt-28 pb-7 text-cream"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-display text-6xl leading-none italic">{age.roman}</span>
            <span className="text-right">
              <span className="caps block text-[0.66rem] text-cream/75">{age.time}</span>
              <span className="font-display text-2xl italic">{age.name}</span>
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
      <figcaption className="sr-only">
        The wheel, toned to suggest each stage of ageing.
      </figcaption>
    </figure>
  );
}

function Timeline({ active }: { active: number }) {
  return (
    <nav className="relative mx-auto mt-8 max-w-[540px]" aria-label="The three ages">
      <div className="absolute top-[5px] right-[16.66%] left-[16.66%] h-px bg-line" aria-hidden />
      <motion.div
        className="absolute top-[5px] left-[16.66%] h-px origin-left bg-wine"
        style={{ width: "66.66%" }}
        animate={{ scaleX: active / (ages.length - 1) }}
        transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
        aria-hidden
      />
      <div className="relative grid grid-cols-3">
        {ages.map((age, i) => (
          <a
            key={age.key}
            href={`#age-${age.key}`}
            aria-current={i === active ? "step" : undefined}
            className="group flex flex-col items-center text-center"
          >
            <span
              className={`h-[11px] w-[11px] rounded-full border transition-colors duration-500 ${
                i <= active ? "border-wine bg-wine" : "border-ink/50 bg-cream"
              }`}
            />
            <span className="mt-4 font-display text-sm text-ink-faint italic">{age.roman}</span>
            <span
              className={`font-display text-lg italic transition-colors duration-500 ${
                i === active ? "text-ink" : "text-ink-faint group-hover:text-ink-soft"
              }`}
            >
              {age.name}
            </span>
          </a>
        ))}
      </div>
    </nav>
  );
}

function AgePanel({ age, onActive }: { age: Age; onActive: () => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive();
  }, [inView, onActive]);

  return (
    <li
      ref={ref}
      id={`age-${age.key}`}
      className="flex flex-col justify-center lg:min-h-[88vh]"
    >
      {/* Mobile plate */}
      <div className="relative mb-10 aspect-[4/5] w-full overflow-hidden rounded-t-full bg-bone lg:hidden">
        <AgedPhoto tint={age.tint} sizes="90vw" />
        <div className="pointer-events-none absolute inset-3 rounded-t-full border border-ink/15" aria-hidden />
      </div>

      <Reveal>
        <div className="flex items-baseline gap-5">
          <span className="font-display text-[4.5rem] leading-none text-wine italic">{age.roman}</span>
          <span className="caps text-[0.7rem] text-ink-soft">{age.time}</span>
        </div>
        <h3 className="mt-6 font-display text-[clamp(2.4rem,4vw,3.4rem)] leading-none">
          {age.name}{" "}
          <span className="text-ink-faint italic">— {age.fr}</span>
        </h3>
        <p className="mt-6 max-w-[42ch] text-[1.1rem] text-ink-soft">{age.summary}</p>

        <dl className="mt-10 border-t border-line">
          {(
            [
              ["Texture", age.texture],
              ["Aroma", age.aroma],
              ["Palate", age.palate],
            ] as const
          ).map(([k, v]) => (
            <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4">
              <dt className="caps pt-1 text-[0.66rem] text-ink-faint">{k}</dt>
              <dd className="font-display text-[1.3rem] leading-snug italic">{v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </li>
  );
}
