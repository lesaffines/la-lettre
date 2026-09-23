import Image from "next/image";
import Link from "next/link";
import { Reveal, RevealText } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import label from "../../../public/images/donge-label.webp";

const upcoming = ["II", "III", "IV"];

export function Seasons({ index = "06" }: { index?: string }) {
  return (
    <section id="annee" className="bg-bone/60">
      <div className="mx-auto max-w-[1440px] px-5 py-28 sm:px-8 lg:px-12 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index={index}>L’année</SectionLabel>
            <RevealText
              lines={["Four boxes a year.", "Each one, once."]}
              lineClassName={["", "italic"]}
              className="display mt-8 text-[clamp(2.8rem,5.6vw,5.4rem)]"
            />
          </div>
          <Reveal delay={0.1} className="self-end lg:col-span-4 lg:col-start-9">
            <p className="max-w-[38ch] text-[1.1rem] text-ink-soft">
              A new cheese every season, never repeated. The next selections
              stay sealed until they’re ready — and La Lettre hears first.
            </p>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-4 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          <Reveal as="li" className="group relative flex min-h-[26rem] flex-col bg-ink p-7 text-cream">
            <Link href="/la-selection" className="absolute inset-0 z-10" aria-label="La Sélection No. I — read the dossier" />
            <div className="flex items-baseline justify-between">
              <span className="font-display text-5xl italic">I</span>
              <span className="caps text-[0.64rem] text-cream/60">Printemps</span>
            </div>
            <div className="relative mx-auto my-8 w-[62%]">
              <Image
                src={label}
                alt=""
                sizes="200px"
                className="h-auto w-full rounded-full transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:rotate-[24deg]"
              />
            </div>
            <div className="mt-auto">
              <p className="font-display text-[1.7rem] leading-tight italic">Brie de Meaux</p>
              <p className="mt-1 text-sm text-cream/65">Fromagerie Dongé, Triconville</p>
              <p className="caps mt-5 flex items-center gap-2 text-[0.64rem] text-cream/80">
                Read the dossier
                <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </p>
            </div>
          </Reveal>

          {upcoming.map((n, i) => (
            <Reveal
              as="li"
              key={n}
              delay={0.08 * (i + 1)}
              className="relative flex min-h-[26rem] flex-col border border-ink/20 p-7"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-5xl text-ink-faint italic">{n}</span>
                <span className="caps text-[0.64rem] text-ink-faint">To come</span>
              </div>
              <div className="relative mx-auto my-8 flex aspect-square w-[62%] items-center justify-center rounded-full border border-dashed border-ink/25">
                <Seal />
              </div>
              <div className="mt-auto">
                <p className="font-display text-[1.7rem] leading-tight text-ink-soft italic">Sealed</p>
                <p className="mt-1 text-sm text-ink-soft">Revealed first in La Lettre.</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** A wax seal, pressed with the swash A. */
function Seal() {
  return (
    <span className="relative flex h-[46%] w-[46%] items-center justify-center rounded-full bg-wine shadow-[inset_0_-6px_10px_rgba(0,0,0,0.25),inset_0_4px_8px_rgba(255,255,255,0.15),0_6px_14px_-6px_rgba(92,26,36,0.7)]">
      <span className="absolute inset-[12%] rounded-full border border-cream/25" />
      <span className="font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-none text-cream/85 italic">A</span>
    </span>
  );
}
