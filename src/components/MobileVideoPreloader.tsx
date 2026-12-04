/**
 * Preloader mobile em WebP animado (`<img>`) + Server Component puro com script inline síncrono.
 * - 100% imune a bloqueios de `<video>` no iOS (funciona até no Modo Pouca Energia do iPhone).
 * - Zero chance de botão de play ou pause em qualquer navegador (Safari, Chrome, Instagram, WhatsApp, Android).
 * - Inicia do quadro 0 (`0.00s`) assim que o WebP carrega, roda os 3,92s completos e faz fade out suave para o site.
 */
const PRELOADER_ANIMATION_SRC = "/videos/preloader-v4.webp";

const PRELOADER_BOOT_SCRIPT = `(function(){try{var o=document.getElementById('hype-preloader');var img=document.getElementById('hype-preloader-img');if(!o||!img)return;var isMobile=window.matchMedia('(max-width: 767px)').matches;var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!isMobile||reduced){o.style.display='none';return;}var done=false;var timerStarted=false;document.body.style.overflow='hidden';function finish(){if(done)return;done=true;img.style.opacity='0';setTimeout(function(){document.body.style.overflow='';o.style.transition='opacity 650ms ease-out';o.style.opacity='0';o.style.pointerEvents='none';},550);setTimeout(function(){o.style.display='none';},1250);}function startCountdown(){if(timerStarted||done)return;timerStarted=true;img.style.opacity='1';setTimeout(finish,3900);}img.addEventListener('load',startCountdown);img.addEventListener('error',finish);if(img.complete&&img.naturalWidth>0){startCountdown();}setTimeout(function(){if(!timerStarted)finish();},6500);}catch(e){var el=document.getElementById('hype-preloader');if(el)el.style.display='none';document.body.style.overflow='';}})();`;

export default function MobileVideoPreloader() {
  return (
    <>
      <div
        id="hype-preloader"
        role="presentation"
        suppressHydrationWarning
        className="md:hidden fixed inset-0 z-[100] h-viewport w-screen overflow-hidden bg-sheik-black select-none"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          id="hype-preloader-img"
          src={PRELOADER_ANIMATION_SRC}
          alt=""
          fetchPriority="high"
          decoding="async"
          style={{
            opacity: 0,
            transition: "opacity 550ms ease-out",
            transform: "translateZ(0)",
            willChange: "opacity",
          }}
          className="w-full h-full object-cover object-center pointer-events-none select-none"
        />
      </div>
      <script dangerouslySetInnerHTML={{ __html: PRELOADER_BOOT_SCRIPT }} />
    </>
  );
}
