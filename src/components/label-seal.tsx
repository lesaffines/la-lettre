import Image from "next/image";
import label from "../../public/images/donge-label.webp";

/** The Dongé label, ringed by a slowly turning line of engraved type. */
export function LabelSeal({
  sizes = "(min-width: 1024px) 460px, 82vw",
  eager = false,
}: {
  sizes?: string;
  eager?: boolean;
}) {
  return (
    <div className="relative aspect-square w-full">
      <svg
        viewBox="0 0 600 600"
        className="absolute inset-0 h-full w-full animate-turn text-ink/55 motion-reduce:animate-none"
        aria-hidden
      >
        <defs>
          <path id="label-ring" d="M300,300 m-282,0 a282,282 0 1,1 564,0 a282,282 0 1,1 -564,0" />
        </defs>
        <text className="font-sc" fontSize="15" fill="currentColor">
          <textPath href="#label-ring" textLength="1762" lengthAdjust="spacing">
            LA SÉLECTION NO. I · PRINTEMPS · BRIE DE MEAUX · FROMAGERIE DONGÉ · TRICONVILLE · MEUSE ·
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-[9%]">
        <Image
          src={label}
          alt="The Dongé Brie de Meaux label: appellation d’origine, moulage manuel, au lait cru, affiné dans nos caves."
          fill
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          sizes={sizes}
          className="rounded-full shadow-[0_40px_80px_-30px_rgba(48,47,40,0.5),0_2px_8px_rgba(48,47,40,0.14)]"
        />
      </div>
    </div>
  );
}
