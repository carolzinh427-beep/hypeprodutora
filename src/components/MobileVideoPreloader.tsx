/**
 * Preloader mobile 100% em HTML servidor + script inline síncrono (Server Component).
 * - Inicia no instante exato em que o HTML começa a carregar (0ms, sem esperar bundle JS/React).
 * - Preserva atributos literais `muted playsinline webkit-playsinline` desde o byte 0 (iOS Safari + Android).
 * - Só revela o vídeo no quadro 0.00s quando `playing` dispara (zero botão de play/pause, nunca cortado na metade).
 * - Faz fade out suave (550ms) ao terminar e fade in do site (650ms).
 */
const PRELOADER_VIDEO_HTML = `<video id="hype-preloader-video" muted playsinline webkit-playsinline preload="auto" disablepictureinpicture disableremoteplayback style="opacity:0;transition:opacity 100ms ease-out;" class="no-native-controls w-full h-full object-cover object-center pointer-events-none select-none"><source src="/videos/preloader-v3.mp4" type="video/mp4" /></video>`;

const PRELOADER_BOOT_SCRIPT = `(function(){try{var o=document.getElementById('hype-preloader');var v=document.getElementById('hype-preloader-video');if(!o||!v)return;var isMobile=window.matchMedia('(max-width: 767px)').matches;var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!isMobile||reduced){o.style.display='none';return;}var done=false;var started=false;var capTimer=null;document.body.style.overflow='hidden';v.defaultMuted=true;v.muted=true;v.controls=false;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.removeAttribute('controls');function finish(){if(done)return;done=true;if(capTimer)clearTimeout(capTimer);if(!started){document.body.style.overflow='';o.style.transition='opacity 500ms ease-out';o.style.opacity='0';o.style.pointerEvents='none';setTimeout(function(){o.style.display='none';},550);return;}v.style.transition='opacity 550ms ease-out';v.style.opacity='0';setTimeout(function(){document.body.style.overflow='';o.style.transition='opacity 650ms ease-out';o.style.opacity='0';o.style.pointerEvents='none';},550);setTimeout(function(){o.style.display='none';},1250);}function markStarted(){if(started||done)return;started=true;v.style.opacity='1';capTimer=setTimeout(finish,4800);}function tryPlay(){if(started||done)return;v.muted=true;v.controls=false;try{if(v.readyState>=1&&v.currentTime>0.15)v.currentTime=0;}catch(e){}var p=v.play();if(p&&typeof p.then==='function'){p.then(function(){if(!v.paused)markStarted();}).catch(function(){});}}v.addEventListener('loadedmetadata',tryPlay);v.addEventListener('loadeddata',tryPlay);v.addEventListener('canplay',tryPlay);v.addEventListener('playing',markStarted);v.addEventListener('ended',finish);v.addEventListener('error',finish);if(v.readyState===0){v.load();}tryPlay();setTimeout(function(){if(!started)finish();},2600);}catch(e){var el=document.getElementById('hype-preloader');if(el)el.style.display='none';document.body.style.overflow='';}})();`;

export default function MobileVideoPreloader() {
  return (
    <>
      <div
        id="hype-preloader"
        role="presentation"
        suppressHydrationWarning
        className="md:hidden fixed inset-0 z-[100] h-viewport w-screen overflow-hidden bg-sheik-black select-none"
      >
        <div
          className="w-full h-full"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: PRELOADER_VIDEO_HTML }}
        />
        <div className="absolute inset-0 z-10" aria-hidden="true" />
      </div>
      <script dangerouslySetInnerHTML={{ __html: PRELOADER_BOOT_SCRIPT }} />
    </>
  );
}
