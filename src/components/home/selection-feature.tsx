import Link from "next/link";
import { LabelSeal } from "@/components/label-seal";
import { Reveal, RevealText } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { selection } from "@/lib/content";

export function SelectionFeature() {
  return (
    <section id="selection" className="relative overflow-hidden bg-paper">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 py-28 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-40">
        <div className="relative lg:col-span-6">
          <SectionLabel index="02">La Sélection {selection.number}</SectionLabel>

          <Reveal className="mx-auto mt-14 w-full max-w-[560px] lg:mt-20">
            <LabelSeal />
          </Reveal>
        </div>

        <div className="flex flex-col justify-center lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="caps text-[0.72rem] text-wine">
              {selection.season} · {selection.number}
            </p>
          </Reveal>
          <RevealText
            lines={["Brie de Meaux,", "from the Dongé", "family cellars."]}
            lineClassName={["", "italic", "italic"]}
            className="display mt-6 text-[clamp(2.8rem,5.4vw,5.2rem)]"
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[44ch] text-[1.1rem] text-ink-soft">
              In 1930, Étienne Dongé took over a small fromagerie in
              Triconville, in the Meuse. Three generations on, his grandsons
              still ladle every Brie de Meaux by hand and age it in their own
              cellars — from its first bloom of white rind to the rare,
              months-old Brie Noir.
            </p>
          </Reveal>

          <dl className="mt-12 border-t border-line">
            {selection.label.map((row, i) => (
              <Reveal
                key={row.fr}
                delay={0.05 * i}
                className="grid grid-cols-[1fr_auto] items-baseline gap-6 border-b border-line py-4"
              >
                <dt className="font-display text-[1.35rem] italic">{row.fr}</dt>
                <dd className="caps text-right text-[0.66rem] text-ink-soft">{row.en}</dd>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={0.1} className="mt-12">
            <Link href="/la-selection" className="btn btn-line">
              Read the dossier
              <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
