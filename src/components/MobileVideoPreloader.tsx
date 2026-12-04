/**
 * Preloader mobile 100% em HTML servidor + script inline síncrono (Server Component).
 * - Inicia em 0ms assim que o HTML começa a carregar (sem esperar JS/React).
 * - `autoplay muted playsinline webkit-playsinline` literais no HTML para máxima compatibilidade no iOS Safari e Android.
 * - Vídeo fica invisível (opacity: 0) até o primeiro quadro rodar (`playing`), garantindo zero botão de play/pause.
 * - Fundo animado leve com a logo DJ CR SHEIK evita tela preta durante o buffer ou no Modo Pouca Energia do iOS.
 * - Fade out suave (550ms) ao terminar e fade in do site (650ms).
 */
const PRELOADER_VIDEO_HTML = `<video id="hype-preloader-video" autoplay muted playsinline webkit-playsinline preload="auto" disablepictureinpicture disableremoteplayback style="opacity:0;transition:opacity 120ms ease-out;" class="no-native-controls relative z-10 w-full h-full object-cover object-center pointer-events-none select-none"><source src="/videos/preloader-v3.mp4" type="video/mp4" /></video>`;

const PRELOADER_BOOT_SCRIPT = `(function(){try{var o=document.getElementById('hype-preloader');var v=document.getElementById('hype-preloader-video');if(!o||!v)return;var isMobile=window.matchMedia('(max-width: 767px)').matches;var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!isMobile||reduced){o.style.display='none';return;}var done=false;var started=false;var capTimer=null;document.body.style.overflow='hidden';v.defaultMuted=true;v.muted=true;v.controls=false;v.playsInline=true;v.setAttribute('autoplay','');v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.removeAttribute('controls');function finish(){if(done)return;done=true;if(capTimer)clearTimeout(capTimer);if(!started){document.body.style.overflow='';o.style.transition='opacity 550ms ease-out';o.style.opacity='0';o.style.pointerEvents='none';setTimeout(function(){o.style.display='none';},600);return;}v.style.transition='opacity 550ms ease-out';v.style.opacity='0';setTimeout(function(){document.body.style.overflow='';o.style.transition='opacity 650ms ease-out';o.style.opacity='0';o.style.pointerEvents='none';},550);setTimeout(function(){o.style.display='none';},1250);}function markStarted(){if(started||done)return;started=true;var fb=document.getElementById('hype-preloader-fallback');if(fb)fb.style.opacity='0';v.style.opacity='1';capTimer=setTimeout(finish,4600);}function tryPlay(){if(started||done)return;v.muted=true;v.controls=false;if(!v.paused&&v.currentTime>0){markStarted();return;}var p=v.play();if(p&&typeof p.then==='function'){p.then(function(){if(!v.paused)markStarted();}).catch(function(){});}}v.addEventListener('loadedmetadata',tryPlay);v.addEventListener('loadeddata',tryPlay);v.addEventListener('canplay',tryPlay);v.addEventListener('playing',markStarted);v.addEventListener('timeupdate',function(){if(v.currentTime>0.01)markStarted();});v.addEventListener('ended',finish);v.addEventListener('error',finish);if(v.readyState===0){v.load();}tryPlay();setTimeout(function(){if(!started)finish();},1800);}catch(e){var el=document.getElementById('hype-preloader');if(el)el.style.display='none';document.body.style.overflow='';}})();`;

export default function MobileVideoPreloader() {
  return (
    <>
      <div
        id="hype-preloader"
        role="presentation"
        suppressHydrationWarning
        className="md:hidden fixed inset-0 z-[100] h-viewport w-screen overflow-hidden bg-sheik-black select-none"
      >
        {/* Visual imediato leve (sem tela preta no buffer e fallback elegante no Modo Pouca Energia do iOS) */}
        <div
          id="hype-preloader-fallback"
          aria-hidden="true"
          className="absolute inset-0 z-0 flex items-center justify-center transition-opacity duration-200"
        >
          <div className="absolute w-56 h-56 rounded-full bg-sheik-purple/25 blur-[90px] animate-pulse" />
          <div className="absolute w-40 h-40 rounded-full bg-sheik-cyan/15 blur-[80px] animate-pulse" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/dj-cr-sheik-logo.png"
            alt=""
            className="relative z-10 w-36 h-auto object-contain animate-fade-up drop-shadow-[0_0_24px_rgba(139,92,246,0.45)]"
          />
        </div>

        <div
          className="relative z-10 w-full h-full"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: PRELOADER_VIDEO_HTML }}
        />

        {/* Camada transparente que bloqueia qualquer toque/controles nativos no iOS e Android */}
        <div className="absolute inset-0 z-20" aria-hidden="true" />
      </div>
      <script dangerouslySetInnerHTML={{ __html: PRELOADER_BOOT_SCRIPT }} />
    </>
  );
}
