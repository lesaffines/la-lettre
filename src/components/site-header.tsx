"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { FlagBar } from "@/components/flag-bar";
import { Logo } from "@/components/logo";
import { links, nav } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 480 && y > previous + 2);
  });

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
      >
        <FlagBar />
        <div
          className={`transition-[background-color,border-color,backdrop-filter] duration-500 ${
            scrolled && !open
              ? "border-b border-line bg-cream/85 backdrop-blur-md"
              : "border-b border-transparent"
          }`}
        >
          <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
            <Link
              href="/"
              className="relative z-10 shrink-0"
              aria-label="Les Affinés — home"
            >
              <Logo className="h-7 w-auto sm:h-8" />
            </Link>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-8 lg:flex"
            >
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="link-underline caps text-[0.74rem] text-ink-soft transition-colors hover:text-ink aria-[current=page]:bg-[length:100%_1px] aria-[current=page]:text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="/#la-lettre"
                className="btn btn-ink hidden min-h-11 px-5 text-[0.7rem] sm:inline-flex"
              >
                Join La Lettre
              </Link>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="relative z-10 -mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[7px] lg:hidden"
              >
                <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
                <span
                  className={`block h-px w-6 bg-ink transition-transform duration-500 ${
                    open ? "translate-y-[4px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-px w-6 bg-ink transition-transform duration-500 ${
                    open ? "-translate-y-[4px] -rotate-45" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-cream px-5 pt-28 pb-10 sm:px-8 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
          >
            <nav aria-label="Mobile" className="flex flex-1 flex-col gap-1">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-line py-4 font-display text-4xl italic"
                  >
                    <span className="caps w-8 text-[0.7rem] text-ink-faint not-italic">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <Link
              href="/#la-lettre"
              onClick={() => setOpen(false)}
              className="btn btn-ink w-full"
            >
              Join La Lettre
            </Link>
            <div className="mt-6 flex justify-center gap-6">
              <a className="caps text-[0.72rem] text-ink-soft" href={links.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              <a className="caps text-[0.72rem] text-ink-soft" href={links.discord} target="_blank" rel="noopener noreferrer">
                Discord
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
