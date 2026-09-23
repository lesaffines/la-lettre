import { Reveal } from "@/components/reveal";

/** "№ 01 — Le principe": the small running head above each section. */
export function SectionLabel({
  index,
  children,
  tone = "ink",
  className = "",
}: {
  index: string;
  children: React.ReactNode;
  tone?: "ink" | "cream";
  className?: string;
}) {
  return (
    <Reveal
      className={`caps flex items-center gap-4 text-[0.72rem] ${
        tone === "cream" ? "text-cream/60" : "text-ink-soft"
      } ${className}`}
    >
      <span className={tone === "cream" ? "text-cream/40" : "text-wine"}>{index}</span>
      <span className={`h-px w-10 ${tone === "cream" ? "bg-cream/30" : "bg-ink/30"}`} aria-hidden />
      <span>{children}</span>
    </Reveal>
  );
}
