import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ThreeAges } from "@/components/home/three-ages";
import { LaLettre } from "@/components/la-lettre";
import { LabelSeal } from "@/components/label-seal";
import { Marquee } from "@/components/marquee";
import { Reveal, RevealText } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { appellation, pairings, tasting } from "@/lib/content";
import table from "../../../public/images/table-brie.jpg";

export const metadata: Metadata = {
  title: "La Sélection No. I — Brie de Meaux",
  description:
    "Brie de Meaux AOP from Fromagerie Dongé in Triconville: raw milk, ladled by hand, aged in the family’s cellars — tasted young, ripened and as Brie Noir.",
};

export default function SelectionPage() {
  return (
    <>
      {/* Title */}
      <section className="relative overflow-hidden pt-32 lg:pt-40">
        <div className="mx-auto grid max-w-[1440px] gap-16 px-5 pb-20 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pb-28">
          <div className="lg:col-span-7">
            <Reveal>
              <nav aria-label="Breadcrumb" className="caps flex items-center gap-3 text-[0.7rem] text-ink-faint">
                <Link href="/" className="link-underline hover:text-ink">Les Affinés</Link>
                <span aria-hidden>/</span>
                <span className="text-ink-soft" aria-current="page">La Sélection No. I</span>
              </nav>
            </Reveal>
            <p className="caps mt-14 text-[0.72rem] text-wine">Printemps · Le dossier</p>
            <RevealText
              as="h1"
              animateOnMount
              delay={0.1}
              stagger={0.07}
              lines={["Brie de Meaux,", "Fromagerie Dongé."]}
              lineClassName={["", "italic text-wine"]}
              className="display mt-6 text-[clamp(3.2rem,7.6vw,7.6rem)]"
            />
            <Reveal delay={0.5}>
              <p className="mt-10 max-w-[48ch] text-[1.15rem] text-ink-soft">
                The first selection is the cheese Talleyrand is said to have
                crowned the king of cheeses at the Congress of Vienna — made in
                a village in the Meuse by a family that has been ladling it by
                hand since 1930.
              </p>
            </Reveal>
            <Reveal delay={0.6}>
              <dl className="mt-14 grid max-w-xl grid-cols-2 gap-6 border-t border-line pt-6 sm:grid-cols-4">
                {[
                  ["Appellation", "AOP"],
                  ["Milk", "Raw cow’s"],
                  ["Village", "Triconville"],
                  ["Ages", "Three"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="caps text-[0.62rem] text-ink-faint">{k}</dt>
                    <dd className="mt-1 font-display text-[1.45rem] italic">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="mx-auto w-full max-w-[480px] self-center lg:col-span-5">
            <LabelSeal eager sizes="(min-width: 1024px) 400px, 80vw" />
          </Reveal>
        </div>
        <Marquee />
      </section>

      {/* The cheese */}
      <section className="mx-auto max-w-[1440px] px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <SectionLabel index="01">Le fromage</SectionLabel>
            <RevealText
              lines={["A cheese with", "rules of its own."]}
              lineClassName={["", "italic"]}
              className="display mt-8 text-[clamp(2.6rem,5vw,4.8rem)]"
            />
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-[44ch] text-[1.1rem] text-ink-soft">
                Only a Brie made the old way, in a defined corner of northern
                France, may call itself Brie de Meaux. The zone runs from
                Seine-et-Marne east into the Marne, the Haute-Marne and the
                Meuse — which is how a village in Lorraine comes to make one of
                the most celebrated cheeses around Paris.
              </p>
            </Reveal>
          </div>

          <dl className="self-end border-t border-ink/25 lg:col-span-6 lg:col-start-7">
            {appellation.specs.map((row, i) => (
              <Reveal key={row.k} delay={0.04 * i} className="grid gap-1 border-b border-ink/25 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="caps pt-1.5 text-[0.66rem] text-ink-faint">{row.k}</dt>
                <dd className="font-display text-[1.4rem] leading-snug">{row.v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* The maker, in the label's own engraving */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-28 sm:px-8 lg:px-12 lg:py-36">
          <SectionLabel index="02">La maison</SectionLabel>
          <Reveal className="mx-auto mt-14 max-w-[860px]">
            <div
              className="aspect-[1610/400] w-full bg-rind"
              style={{
                maskImage: "url(/images/donge-landscape.png)",
                WebkitMaskImage: "url(/images/donge-landscape.png)",
                maskSize: "100% 100%",
                WebkitMaskSize: "100% 100%",
              }}
              role="img"
              aria-label="The engraving from the Dongé label: a village church, a fenced pasture and a line of trees."
            />
          </Reveal>
          <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-5">
              <p className="font-display text-[clamp(1.6rem,2.6vw,2.3rem)] leading-snug">
                A church spire, a pasture, a line of trees — and beneath them,
                the three promises on the Dongé label:{" "}
                <em>moulage manuel, au lait cru, affiné dans nos caves.</em>
              </p>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
              <p className="max-w-[52ch] text-[1.08rem] text-ink-soft">
                Étienne Dongé arrived in Triconville as a cheesemaker in 1922
                and took over the fromagerie in 1930. It has stayed in the
                family for three generations and is run today by his grandsons,
                Luc and Jean-Michel. The milk comes from farms nearby; the curd
                is ladled into each mould by hand, in thin layers, and drained
                on rush mats.
              </p>
              <p className="mt-5 max-w-[52ch] text-[1.08rem] text-ink-soft">
                Then the wheels go down to the family’s own cellars —{" "}
                <em>affiné dans nos caves</em> — where some are kept far longer
                than the appellation asks. Those become Brie Noir, aged for at
                least eight months.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ThreeAges />

      {/* At the table */}
      <section className="bg-bone/60">
        <div className="mx-auto grid max-w-[1440px] gap-16 px-5 py-28 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-40">
          <div className="lg:col-span-5">
            <SectionLabel index="04">À table</SectionLabel>
            <RevealText
              lines={["How to taste", "all three."]}
              lineClassName={["", "italic"]}
              className="display mt-8 text-[clamp(2.6rem,5vw,4.8rem)]"
            />
            <Reveal delay={0.1} className="relative mt-12 aspect-[4/5] w-full max-w-[460px] overflow-hidden">
              <Image
                src={table}
                alt="A small wheel of brie with a wedge cut, on parchment beside a glass of rosé and fresh figs."
                fill
                sizes="(min-width: 1024px) 34vw, 90vw"
                className="object-cover object-[50%_70%] [filter:saturate(0.85)_sepia(0.06)]"
              />
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ol className="border-t border-ink/25">
              {tasting.map((step, i) => (
                <Reveal as="li" key={step.title} delay={0.05 * i} className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-ink/25 py-8">
                  <span className="font-display text-4xl leading-none text-wine italic">{["I", "II", "III", "IV", "V"][i]}</span>
                  <div>
                    <h3 className="font-display text-[1.8rem] leading-tight">{step.title}</h3>
                    <p className="mt-2 max-w-[48ch] text-ink-soft">{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal className="mt-16 bg-ink p-8 text-cream sm:p-10">
              <p className="caps text-[0.68rem] text-cream/60">Accords</p>
              <p className="mt-3 font-display text-3xl italic">What to pour, what to add</p>
              <dl className="mt-8 space-y-5">
                {pairings.map((p) => (
                  <div key={p.with} className="grid gap-1 border-t border-cream/15 pt-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
                    <dt className="font-display text-xl italic">{p.with}</dt>
                    <dd className="text-cream/75">{p.what}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <LaLettre />
    </>
  );
}
