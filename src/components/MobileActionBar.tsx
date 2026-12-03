"use client";

import { SiteConfig } from "@/types/site";
import { DriveIcon, SpotifyIcon, WhatsAppIcon } from "./SocialIcons";

interface MobileActionBarProps {
  config: SiteConfig;
}

export default function MobileActionBar({ config }: MobileActionBarProps) {
  return (
    <div className="md:hidden fixed bottom-3 inset-x-3 z-40">
      <div className="bg-sheik-surface/95 backdrop-blur-xl border border-white/15 rounded-full p-1.5 shadow-2xl grid grid-cols-3 gap-1.5">
        <a
          href="#ouca"
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-sheik-text hover:bg-white/10 transition-colors"
        >
          <SpotifyIcon className="w-3.5 h-3.5 text-[#1DB954]" />
          <span>Ouça</span>
        </a>
        <a
          href="#contrate"
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-sheik-accent text-sheik-black text-[11px] font-extrabold uppercase tracking-wider shadow-glow"
        >
          <WhatsAppIcon className="w-3.5 h-3.5" />
          <span>Contrate</span>
        </a>
        <a
          href={config.presskit.driveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-sheik-text hover:bg-white/10 transition-colors"
        >
          <DriveIcon className="w-3.5 h-3.5 text-sheik-cyan" />
          <span>Press Kit</span>
        </a>
      </div>
    </div>
  );
}
