import { Reveal } from "@/components/reveal";
import { ScrollText } from "@/components/scroll-text";
import { SectionLabel } from "@/components/section-label";
import { principles } from "@/lib/content";

export function Principles() {
  return (
    <section id="principe" className="mx-auto max-w-[1440px] px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
      <SectionLabel index="01">Le principe</SectionLabel>
      <h2 className="sr-only">The idea</h2>

      <ScrollText
        className="mt-10 max-w-[30ch] font-display text-[clamp(2.1rem,4.8vw,4.6rem)] leading-[1.08] tracking-[-0.01em]"
        text="To know a cheese, taste it through time. One exceptional cheese from a single maker, at three distinct ages — with the story of the hands that made it."
        emphasis={["time."]}
      />

      <ol className="mt-20 grid border-t border-line sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
        {principles.map((p, i) => (
          <Reveal
            as="li"
            key={p.title}
            delay={i * 0.08}
            className="group relative border-b border-line py-9 sm:px-0 sm:odd:pr-8 sm:even:border-l sm:even:pl-8 lg:border-b-0 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0 lg:odd:pr-8 lg:even:pl-8"
          >
            <span className="font-display text-[3.4rem] leading-none text-wine italic transition-transform duration-700 group-hover:-translate-y-1 inline-block">
              {p.roman}
            </span>
            <h3 className="mt-8 font-display text-[1.9rem] leading-tight">{p.title}</h3>
            <p className="mt-3 max-w-[30ch] text-ink-soft">{p.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
