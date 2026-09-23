import Image from "next/image";
import { NewsletterForm } from "@/components/newsletter-form";
import { Reveal, RevealText } from "@/components/reveal";
import { links } from "@/lib/site";
import letters from "../../public/images/letters.jpg";

export function LaLettre() {
  return (
    <section id="la-lettre" className="relative isolate overflow-hidden bg-wine-deep text-cream">
      <Image
        src={letters}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-[0.16] mix-blend-luminosity grayscale"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-wine-deep/40 via-transparent to-wine-deep/80" aria-hidden />

      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 py-28 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-40">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="caps flex items-center gap-4 text-[0.72rem] text-cream/70">
              <span className="h-px w-10 bg-cream/40" aria-hidden />
              La Lettre · Monthly
            </p>
          </Reveal>
          <RevealText
            lines={["Stay close", "to the maker."]}
            lineClassName={["", "italic"]}
            className="display mt-8 text-[clamp(3.2rem,7.4vw,7.2rem)]"
          />
        </div>

        <div className="flex flex-col justify-end lg:col-span-5 lg:col-start-8">
          <Reveal delay={0.1}>
            <p className="max-w-[44ch] text-[1.12rem] text-cream/80">
              La Lettre is our monthly dispatch from the world of French
              fromage — the makers and affineurs behind each release, and the
              cheeses and producers we’re currently admiring.
            </p>
            <p className="mt-4 max-w-[44ch] text-[1.12rem] text-cream">
              Sign up to hear first when each new season’s box is released.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="mt-12">
            <NewsletterForm tone="dark" />
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-10 border-t border-cream/15 pt-6 text-[0.9rem] text-cream/60">
              Prefer to talk cheese? Join us on{" "}
              <a href={links.discord} target="_blank" rel="noopener noreferrer" className="text-cream underline decoration-cream/40 underline-offset-4 hover:decoration-cream">
                Discord
              </a>{" "}
              or follow along on{" "}
              <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="text-cream underline decoration-cream/40 underline-offset-4 hover:decoration-cream">
                Instagram
              </a>
              .
            </p>
            <p className="mt-3 text-[0.72rem] text-cream/40">
              <a href={links.mailchimpReferral} target="_blank" rel="noopener noreferrer" className="hover:text-cream/70">
                Email marketing by Mailchimp
              </a>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
