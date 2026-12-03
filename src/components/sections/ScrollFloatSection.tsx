import { SiteConfig } from "@/types/site";
import ScrollFloat from "../ScrollFloat";

interface ScrollFloatSectionProps {
  config: SiteConfig;
}

export default function ScrollFloatSection({ config }: ScrollFloatSectionProps) {
  return (
    <section
      aria-label={config.brand.producerName}
      className="relative py-14 sm:py-24 bg-sheik-black overflow-hidden border-t border-sheik-purple/25"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[620px] h-[160px] sm:h-[220px] rounded-full bg-sheik-purple/15 blur-[110px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/3 -translate-y-1/2 w-[240px] sm:w-[440px] h-[130px] sm:h-[180px] rounded-full bg-sheik-cyan/10 blur-[110px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
        <ScrollFloat
          effect="float"
          splitBy="chars"
          direction="up"
          order="start"
          fromColor="#38E8C6"
          animationDuration={1}
          ease="back.inOut(2)"
          scrollStart="center bottom+=50%"
          scrollEnd="bottom bottom-=40%"
          stagger={0.03}
          distance={120}
          stretch={2.3}
          smoothing={0}
          containerClassName="my-0 text-center w-full"
          textClassName="!text-[clamp(1.7rem,6vw,5.75rem)] !leading-[1.15] font-black uppercase tracking-tight text-sheik-text"
        >
          {config.brand.producerName}
        </ScrollFloat>
      </div>
    </section>
  );
}
