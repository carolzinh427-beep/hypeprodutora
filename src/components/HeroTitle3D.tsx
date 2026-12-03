import Image from "next/image";

interface HeroTitle3DProps {
  text: string;
}

/**
 * Tipografia 3D metálica colegial octogonal arqueada oficial para "DJ CR SHEIK",
 * estilizada exclusivamente nas cores do site (aço escovado, roxo #8B5CF6 e turquesa #38E8C6).
 */
export default function HeroTitle3D({ text }: HeroTitle3DProps) {
  const displayText = text.toUpperCase();

  return (
    <h1
      className="animate-fade-up w-full max-w-[340px] sm:max-w-[500px] lg:max-w-[600px] select-none"
      aria-label={displayText}
    >
      <span className="sr-only">{displayText}</span>
      <Image
        src="/images/dj-cr-sheik-title.png"
        alt={displayText}
        width={1200}
        height={406}
        priority
        quality={95}
        sizes="(max-width: 640px) 340px, (max-width: 1024px) 500px, 600px"
        className="w-full h-auto object-contain drop-shadow-[0_14px_30px_rgba(8,11,20,0.92)]"
      />
    </h1>
  );
}
