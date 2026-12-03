import { defaultSiteConfig } from "@/data/site-config";
import Hero from "@/components/Hero";
import BioSection from "@/components/sections/BioSection";
import MusicSection from "@/components/sections/MusicSection";
import LiveSocialsSection from "@/components/sections/LiveSocialsSection";
import StatsSection from "@/components/sections/StatsSection";
import PresencaSection from "@/components/sections/PresencaSection";
import PressKitSection from "@/components/sections/PressKitSection";
import AgendaSection from "@/components/sections/AgendaSection";
import BookingSection from "@/components/sections/BookingSection";

export default function HomePage() {
  const config = defaultSiteConfig;

  return (
    <main className="min-h-screen">
      <Hero config={config} />
      <BioSection config={config} />
      <MusicSection config={config} />
      <LiveSocialsSection config={config} />
      <StatsSection config={config} />
      <PresencaSection config={config} />
      <PressKitSection config={config} />
      <AgendaSection config={config} />
      <BookingSection config={config} />
    </main>
  );
}
