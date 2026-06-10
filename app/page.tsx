import { HeroVideo } from "@/components/home/HeroVideo";
import { StatsStrip } from "@/components/home/StatsStrip";
import { ClientMarquee } from "@/components/home/ClientMarquee";
import { IntroBlock } from "@/components/home/IntroBlock";
import { CapabilitiesCoverflow } from "@/components/home/CapabilitiesCoverflow";
import { StoryModule } from "@/components/home/StoryModule";
import { SustainabilityModule } from "@/components/home/SustainabilityModule";
import { InnovationModule } from "@/components/home/InnovationModule";
import { PeopleModule } from "@/components/home/PeopleModule";
import { CtaBand } from "@/components/home/CtaBand";

export default function Home() {
  return (
    <>
      <HeroVideo />
      <StatsStrip />
      <ClientMarquee />
      <IntroBlock />
      <CapabilitiesCoverflow />
      <StoryModule />
      <SustainabilityModule />
      <InnovationModule />
      <PeopleModule />
      <CtaBand />
    </>
  );
}
