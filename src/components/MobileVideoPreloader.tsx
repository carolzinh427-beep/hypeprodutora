/**
 * Preloader mobile híbrido (Server Component puro + script inline síncrono):
 * 1. Toca primeiro o MP4 H.264 silencioso de 533 KB (`faststart`, sem faixa de áudio `-an`),
 *    decodificado direto no chip de hardware do iPhone/Android (fluidez real de vídeo, 0ms de espera).
 * 2. Se o aparelho estiver no Modo Pouca Energia do iOS bloqueando `<video>`, troca automaticamente
 *    para o WebP animado leve (sem nunca exibir botão de play ou pause).
 * 3. Ao terminar, faz fade out suave (550ms) seguido de fade in do site (650ms).
 */
const PRELOADER_VIDEO_HTML = `<video id="hype-preloader-video" src="/videos/preloader-v5.mp4" autoplay muted playsinline webkit-playsinline preload="auto" disablepictureinpicture disableremoteplayback style="opacity:1;transition:opacity 550ms ease-out;transform:translateZ(0);" class="no-native-controls w-full h-full object-cover object-center pointer-events-none select-none"></video>`;

const PRELOADER_BOOT_SCRIPT = `(function(){try{var o=document.getElementById('hype-preloader');var v=document.getElementById('hype-preloader-video');var slot=document.getElementById('hype-preloader-slot');if(!o||!v||!slot)return;var isMobile=window.matchMedia('(max-width: 767px)').matches;var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!isMobile||reduced){o.style.display='none';return;}var done=false;var videoStarted=false;var fallbackActive=false;var capTimer=null;document.body.style.overflow='hidden';v.defaultMuted=true;v.muted=true;v.controls=false;v.playsInline=true;v.setAttribute('autoplay','');v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.removeAttribute('controls');function finish(targetEl){if(done)return;done=true;if(capTimer)clearTimeout(capTimer);if(targetEl){targetEl.style.transition='opacity 550ms ease-out';targetEl.style.opacity='0';}setTimeout(function(){document.body.style.overflow='';o.style.transition='opacity 650ms ease-out';o.style.opacity='0';o.style.pointerEvents='none';},550);setTimeout(function(){o.style.display='none';},1250);}function activateWebpFallback(){if(fallbackActive||videoStarted||done)return;fallbackActive=true;v.style.display='none';var img=document.createElement('img');img.src='/videos/preloader-v5.webp';img.alt='';img.decoding='async';img.className='w-full h-full object-cover object-center pointer-events-none select-none';img.style.cssText='opacity:0;transition:opacity 180ms ease-out;transform:translateZ(0);';slot.appendChild(img);var imgStarted=false;function onImgReady(){if(imgStarted||done)return;imgStarted=true;img.style.opacity='1';capTimer=setTimeout(function(){finish(img);},3900);}img.addEventListener('load',onImgReady);img.addEventListener('error',function(){finish(img);});if(img.complete&&img.naturalWidth>0){onImgReady();}setTimeout(function(){if(!imgStarted)finish(img);},4500);}function markVideoStarted(){if(videoStarted||fallbackActive||done)return;videoStarted=true;capTimer=setTimeout(function(){finish(v);},4800);}function tryPlay(){if(videoStarted||fallbackActive||done)return;v.muted=true;v.controls=false;if(!v.paused&&v.currentTime>0){markVideoStarted();return;}var p=v.play();if(p&&typeof p.then==='function'){p.then(function(){if(!v.paused)markVideoStarted();}).catch(function(err){if(err&&err.name==='NotAllowedError'){activateWebpFallback();}});}}v.addEventListener('loadedmetadata',tryPlay);v.addEventListener('loadeddata',tryPlay);v.addEventListener('canplay',tryPlay);v.addEventListener('playing',markVideoStarted);v.addEventListener('timeupdate',function(){if(v.currentTime>0.01)markVideoStarted();});v.addEventListener('ended',function(){finish(v);});v.addEventListener('error',activateWebpFallback);tryPlay();setTimeout(function(){if(!videoStarted&&!fallbackActive&&v.paused&&v.currentTime===0){activateWebpFallback();}},1100);}catch(e){var el=document.getElementById('hype-preloader');if(el)el.style.display='none';document.body.style.overflow='';}})();`;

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
          id="hype-preloader-slot"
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
