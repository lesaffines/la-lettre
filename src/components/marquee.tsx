const defaultItems = [
  "Brie de Meaux",
  "Appellation d’origine protégée",
  "Au lait cru",
  "Moulage manuel",
  "Affiné dans nos caves",
  "Fromagerie Dongé",
  "Triconville, Meuse",
];

export function Marquee({
  items = defaultItems,
  className = "",
}: {
  items?: string[];
  className?: string;
}) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-7 font-display text-[clamp(1.6rem,3vw,2.6rem)] whitespace-nowrap italic sm:px-10">
            {item}
          </span>
          <svg viewBox="0 0 20 20" className="h-3 w-3 shrink-0 text-wine" aria-hidden>
            <path
              fill="currentColor"
              d="M10 0c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10C5.2 9.4 9.4 5.2 10 0Z"
            />
          </svg>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={`group relative flex overflow-hidden border-y border-line py-5 sm:py-7 ${className}`}
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
