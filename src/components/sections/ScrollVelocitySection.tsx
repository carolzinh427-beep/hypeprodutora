import Image from "next/image";
import { SiteConfig } from "@/types/site";
import ScrollVelocity from "../ScrollVelocity";

interface ScrollVelocitySectionProps {
  config: SiteConfig;
}

export default function ScrollVelocitySection({
  config,
}: ScrollVelocitySectionProps) {
  const artistUpper = config.brand.artistName.toUpperCase();

  const brandItemSolid = (
    <span className="inline-flex items-center gap-4 sm:gap-6 px-2">
      <Image
        src="/images/hype-logo.png"
        alt={config.brand.producerName}
        width={90}
        height={78}
        className="h-8 sm:h-12 md:h-14 w-auto object-contain shrink-0 drop-shadow-[0_0_16px_rgba(139,92,246,0.45)]"
      />
      <span className="text-sheik-text tracking-tight">{artistUpper}</span>
    </span>
  );

  const brandItemOutline = (
    <span className="inline-flex items-center gap-4 sm:gap-6 px-2 text-sheik-cyan/90">
      <Image
        src="/images/hype-logo.png"
        alt=""
        width={90}
        height={78}
        aria-hidden="true"
        className="h-8 sm:h-12 md:h-14 w-auto object-contain shrink-0 opacity-90 drop-shadow-[0_0_16px_rgba(56,232,198,0.4)]"
      />
      <span className="tracking-tight">{artistUpper}</span>
    </span>
  );

  return (
    <section
      aria-label={`${config.brand.producerName} — ${config.brand.artistName}`}
      className="relative py-8 sm:py-12 bg-sheik-surface overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[260px] sm:w-[460px] h-[120px] rounded-full bg-sheik-purple/15 blur-[100px]" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[240px] sm:w-[420px] h-[120px] rounded-full bg-sheik-cyan/12 blur-[100px]" />
      </div>

      <div className="relative z-10 space-y-2 sm:space-y-3">
        <ScrollVelocity
          texts={[brandItemSolid, brandItemOutline]}
          velocity={55}
          velocityMapping={{ input: [0, 1000], output: [0, 0] }}
          skewWithVelocity={0}
          scaleWithVelocity={0}
          draggable={false}
          fadeEdges
          outlineAlternate
          numCopies={6}
          gap={20}
          fontSize="clamp(1.75rem, 5.2vw, 4.75rem)"
          fontWeight={900}
          separator={
            <span
              aria-hidden="true"
              className="inline-block w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-sheik-cyan align-middle shadow-[0_0_12px_rgba(56,232,198,0.8)]"
            />
          }
        />
      </div>
    </section>
  );
}
