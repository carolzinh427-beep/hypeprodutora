import { SiteConfig } from "@/types/site";
import BrandLogo from "./BrandLogo";
import {
  InstagramIcon,
  SoundCloudIcon,
  SpotifyIcon,
  TikTokIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "./SocialIcons";

interface FooterProps {
  config: SiteConfig;
}

export default function Footer({ config }: FooterProps) {
  const year = new Date().getFullYear();

  const socialLinks = [
    { name: "Instagram", href: config.socials.instagramUrl, Icon: InstagramIcon },
    { name: "TikTok", href: config.socials.tiktokUrl, Icon: TikTokIcon },
    { name: "Spotify", href: config.socials.spotifyUrl, Icon: SpotifyIcon },
    { name: "YouTube", href: config.socials.youtubeUrl, Icon: YouTubeIcon },
    { name: "SoundCloud", href: config.socials.soundcloudUrl, Icon: SoundCloudIcon },
  ];

  return (
    <footer className="bg-sheik-surface border-t border-sheik-border pt-14 pb-28 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-sheik-border">
          <div className="md:col-span-5 space-y-4">
            <BrandLogo brand={config.brand} size="lg" />
            <p className="text-sm text-sheik-muted max-w-sm leading-relaxed">
              {config.brand.tagline} • {config.brand.origin}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {socialLinks.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="w-10 h-10 rounded-full bg-sheik-card border border-sheik-border flex items-center justify-center text-sheik-muted hover:text-sheik-black hover:bg-sheik-accent hover:border-sheik-accent transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-sheik-accent font-bold block">
              Navegação
            </span>
            <ul className="space-y-2 text-sm text-sheik-muted">
              <li><a href="#sobre" className="hover:text-sheik-text transition-colors">Sobre o Artista</a></li>
              <li><a href="#ouca" className="hover:text-sheik-text transition-colors">Spotify, SoundCloud & YouTube</a></li>
              <li><a href="#redes" className="hover:text-sheik-text transition-colors">Redes Sociais ao Vivo</a></li>
              <li><a href="#numeros" className="hover:text-sheik-text transition-colors">Números & Alcance</a></li>
              <li><a href="#presskit" className="hover:text-sheik-text transition-colors">Press Kit (Drive)</a></li>
              <li><a href="#contrate" className="hover:text-sheik-text transition-colors">Contrate / Booking</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-sheik-accent font-bold block">
              Booking & Shows
            </span>
            <div className="space-y-2.5">
              {config.booking.contacts.map((contact) => (
                <a
                  key={contact.id}
                  href={`${contact.whatsappUrl}?text=${encodeURIComponent(contact.defaultMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-sheik-card border border-sheik-border hover:border-sheik-accent transition-colors"
                >
                  <div>
                    <span className="text-sm font-bold text-sheik-text block">
                      {contact.name}
                    </span>
                    <span className="text-xs font-mono text-sheik-muted">
                      {contact.phoneDisplay}
                    </span>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-[#25D366]/15 text-[#25D366] flex items-center justify-center">
                    <WhatsAppIcon className="w-4 h-4" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sheik-subtle">
          <span>
            © {year} {config.brand.artistName}. Todos os direitos reservados.
          </span>
          <span className="font-mono">
            {config.brand.handle} • Estrutura pronta para Painel ADM
          </span>
        </div>
      </div>
    </footer>
  );
}
