import Image from "next/image";
import { SiteConfig } from "@/types/site";

interface BrandLogoProps {
  brand: SiteConfig["brand"];
  size?: "sm" | "md" | "lg";
  variant?: "producer" | "artist";
}

export default function BrandLogo({
  brand,
  size = "md",
  variant = "producer",
}: BrandLogoProps) {
  const imgClasses =
    size === "sm"
      ? "h-8 w-auto"
      : size === "lg"
      ? "h-14 w-auto"
      : "h-10 sm:h-11 w-auto";

  const titleClasses =
    size === "sm"
      ? "text-xs"
      : size === "lg"
      ? "text-lg sm:text-xl"
      : "text-sm sm:text-base";

  const logoSrc =
    variant === "artist" ? brand.artistLogoUrl : brand.logoUrl;

  return (
    <span className="inline-flex items-center gap-2.5">
      {logoSrc && (
        <Image
          src={logoSrc}
          alt={variant === "artist" ? brand.artistName : brand.producerName}
          width={variant === "artist" ? 538 : 90}
          height={variant === "artist" ? 414 : 78}
          className={`${imgClasses} object-contain shrink-0`}
          priority
        />
      )}
      {variant === "artist" ? (
        <span
          className={`leading-none font-black uppercase tracking-tight text-sheik-gradient ${titleClasses}`}
        >
          {brand.artistName}
        </span>
      ) : (
        <span
          className={`flex flex-col leading-none font-black uppercase tracking-tight text-sheik-text ${titleClasses}`}
        >
          <span className="text-sheik-gradient">Hype</span>
          <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.18em] text-sheik-muted mt-0.5">
            Entretenimento
          </span>
        </span>
      )}
    </span>
  );
}
