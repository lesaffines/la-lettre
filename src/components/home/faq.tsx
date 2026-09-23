import { Reveal, RevealText } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { faqs } from "@/lib/content";

export function Faq({ index = "07" }: { index?: string }) {
  return (
    <section id="questions" className="mx-auto max-w-[1440px] px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionLabel index={index}>Questions</SectionLabel>
            <RevealText
              lines={["Before you", "pull up a chair."]}
              lineClassName={["", "italic"]}
              className="display mt-8 text-[clamp(2.6rem,4.4vw,4.2rem)]"
            />
          </div>
        </div>

        <Reveal className="lg:col-span-7 lg:col-start-6">
          <div className="border-t border-ink/25">
            {faqs.map((f) => (
              <details key={f.q} className="faq group border-b border-ink/25">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-[clamp(1.35rem,2.2vw,1.8rem)] leading-snug transition-colors group-hover:text-wine">
                    {f.q}
                  </span>
                  <span className="relative h-4 w-4 shrink-0" aria-hidden>
                    <span className="absolute top-1/2 left-0 h-px w-4 bg-ink" />
                    <span className="absolute top-0 left-1/2 h-4 w-px bg-ink transition-transform duration-500 group-open:rotate-90" />
                  </span>
                </summary>
                <p className="max-w-[58ch] pb-8 text-[1.08rem] text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
