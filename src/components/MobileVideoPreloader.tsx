/**
 * Preloader mobile em HTML servidor + script inline síncrono (Server Component).
 * - `<video>` sempre em `opacity: 1` desde o byte 0 (evita bloqueio do WebKit no iOS que impede autoplay em vídeos com `opacity: 0`).
 * - Atributos literais `autoplay muted playsinline webkit-playsinline preload="auto"` no HTML inicial (inicia em 0ms).
 * - Não chama `v.load()` para não cancelar o download já iniciado pelo navegador.
 * - Sem botão de play/pause (`no-native-controls` + camada transparente protetora) e fade out suave ao terminar (`ended`).
 */
const PRELOADER_VIDEO_HTML = `<video id="hype-preloader-video" src="/videos/preloader-v3.mp4" autoplay muted playsinline webkit-playsinline preload="auto" disablepictureinpicture disableremoteplayback style="opacity:1;transition:opacity 550ms ease-out;" class="no-native-controls w-full h-full object-cover object-center pointer-events-none select-none"></video>`;

const PRELOADER_BOOT_SCRIPT = `(function(){try{var o=document.getElementById('hype-preloader');var v=document.getElementById('hype-preloader-video');if(!o||!v)return;var isMobile=window.matchMedia('(max-width: 767px)').matches;var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!isMobile||reduced){o.style.display='none';return;}var done=false;var started=false;var capTimer=null;document.body.style.overflow='hidden';v.defaultMuted=true;v.muted=true;v.controls=false;v.playsInline=true;v.setAttribute('autoplay','');v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.removeAttribute('controls');function finish(){if(done)return;done=true;if(capTimer)clearTimeout(capTimer);v.style.opacity='0';setTimeout(function(){document.body.style.overflow='';o.style.transition='opacity 650ms ease-out';o.style.opacity='0';o.style.pointerEvents='none';},550);setTimeout(function(){o.style.display='none';},1250);}function markStarted(){if(started||done)return;started=true;capTimer=setTimeout(finish,5000);}function tryPlay(){if(started||done)return;v.muted=true;v.controls=false;if(!v.paused&&v.currentTime>0){markStarted();return;}var p=v.play();if(p&&typeof p.then==='function'){p.then(function(){if(!v.paused)markStarted();}).catch(function(){});}}v.addEventListener('loadedmetadata',tryPlay);v.addEventListener('loadeddata',tryPlay);v.addEventListener('canplay',tryPlay);v.addEventListener('playing',markStarted);v.addEventListener('timeupdate',function(){if(v.currentTime>0.01)markStarted();});v.addEventListener('ended',finish);v.addEventListener('error',finish);tryPlay();setTimeout(function(){if(!started&&v.paused&&v.currentTime===0)finish();},5500);}catch(e){var el=document.getElementById('hype-preloader');if(el)el.style.display='none';document.body.style.overflow='';}})();`;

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
