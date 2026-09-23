import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[88svh] max-w-[1440px] flex-col justify-center px-5 pt-32 pb-24 sm:px-8 lg:px-12">
      <p className="caps text-[0.72rem] text-wine">Erreur 404</p>
      <h1 className="display mt-6 text-[clamp(3.2rem,8vw,7.5rem)]">
        This page is
        <br />
        <span className="italic">still in the cellar.</span>
      </h1>
      <p className="mt-8 max-w-[40ch] text-[1.1rem] text-ink-soft">
        It isn’t ready — or it was never made. Let’s take you back to the
        season’s selection.
      </p>
      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
        <Link href="/" className="btn btn-ink">
          Back to Les Affinés
        </Link>
        <Link href="/la-selection" className="font-display text-xl italic link-underline">
          La Sélection No. I →
        </Link>
      </div>
    </section>
  );
}
