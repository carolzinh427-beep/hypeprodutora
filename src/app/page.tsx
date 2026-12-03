import { defaultSiteConfig } from "@/data/site-config";
import Hero from "@/components/Hero";
import ScrollVelocitySection from "@/components/sections/ScrollVelocitySection";
import BioSection from "@/components/sections/BioSection";
import MusicSection from "@/components/sections/MusicSection";
import LiveSocialsSection from "@/components/sections/LiveSocialsSection";
import StatsSection from "@/components/sections/StatsSection";
import LabelSection from "@/components/sections/LabelSection";
import PressKitSection from "@/components/sections/PressKitSection";
import AgendaSection from "@/components/sections/AgendaSection";
import BookingSection from "@/components/sections/BookingSection";
import SectionDivider from "@/components/SectionDivider";

export default function HomePage() {
  const config = defaultSiteConfig;

  return (
    <main className="min-h-screen">
      <Hero config={config} />
      <SectionDivider from="#080B14" to="#0D1221" variant="wave" />
      <ScrollVelocitySection config={config} />
      <SectionDivider from="#0D1221" to="#080B14" variant="curve" />
      <BioSection config={config} />
      <SectionDivider from="#080B14" to="#0D1221" variant="slant" />
      <MusicSection config={config} />
      <SectionDivider from="#0D1221" to="#080B14" variant="wave" flip />
      <LiveSocialsSection config={config} />
      <SectionDivider from="#080B14" to="#0D1221" variant="curve" flip />
      <StatsSection config={config} />
      <SectionDivider from="#0D1221" to="#080B14" variant="slant" flip />
      <LabelSection config={config} />
      <SectionDivider from="#080B14" to="#080B14" variant="curve" />
      <PressKitSection config={config} />
      <SectionDivider from="#080B14" to="#0D1221" variant="wave" />
      <AgendaSection config={config} />
      <SectionDivider from="#0D1221" to="#080B14" variant="curve" />
      <BookingSection config={config} />
      <SectionDivider from="#080B14" to="#0D1221" variant="slant" />
    </main>
  );
}
