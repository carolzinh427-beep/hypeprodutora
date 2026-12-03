import Image from "next/image";
import { SiteConfig } from "@/types/site";

interface BrandLogoProps {
  brand: SiteConfig["brand"];
  size?: "sm" | "md" | "lg";
}

export default function BrandLogo({ brand, size = "md" }: BrandLogoProps) {
  if (brand.logoUrl) {
    const dimensions =
      size === "sm"
        ? { width: 110, height: 34, className: "h-7 w-auto" }
        : size === "lg"
        ? { width: 180, height: 54, className: "h-12 w-auto" }
        : { width: 140, height: 42, className: "h-9 w-auto" };

    return (
      <Image
        src={brand.logoUrl}
        alt={brand.artistName}
        width={dimensions.width}
        height={dimensions.height}
        className={`${dimensions.className} object-contain`}
        priority
      />
    );
  }

  const textClasses =
    size === "sm"
      ? "text-base tracking-tight"
      : size === "lg"
      ? "text-2xl sm:text-3xl tracking-tight"
      : "text-lg sm:text-xl tracking-tight";

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-black uppercase text-sheik-text ${textClasses}`}
    >
      <span className="text-sheik-gradient">DJ</span>
      <span>CR SHEIK</span>
    </span>
  );
}
