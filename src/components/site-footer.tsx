import Link from "next/link";
import { FlagBar } from "@/components/flag-bar";
import { Logo } from "@/components/logo";
import { links, nav } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-night text-cream">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-10 sm:px-8 lg:px-12 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] italic">
              One cheese. One maker.
              <br />
              <span className="text-cream/55">Four times a year.</span>
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6">
            <div>
              <p className="caps mb-5 text-[0.7rem] text-cream/60">Explore</p>
              <ul className="space-y-3">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link-underline text-cream/85 hover:text-cream">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="caps mb-5 text-[0.7rem] text-cream/60">Follow</p>
              <ul className="space-y-3">
                <li>
                  <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="link-underline text-cream/85 hover:text-cream">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href={links.discord} target="_blank" rel="noopener noreferrer" className="link-underline text-cream/85 hover:text-cream">
                    Discord
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="caps mb-5 text-[0.7rem] text-cream/60">La Lettre</p>
              <p className="text-cream/75">
                Monthly, from the world of French fromage.
              </p>
              <Link href="/#la-lettre" className="link-underline mt-3 inline-block text-cream italic">
                Join the list →
              </Link>
            </div>
          </nav>
        </div>

        <Logo className="mt-20 h-auto w-full text-cream lg:mt-28" />

        <div className="mt-10 flex flex-col gap-3 border-t border-cream/15 pt-6 text-[0.8rem] text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Les Affinés</p>
          <p className="caps text-[0.66rem]">La Sélection No. I · Brie de Meaux</p>
        </div>
      </div>
      <FlagBar />
    </footer>
  );
}
