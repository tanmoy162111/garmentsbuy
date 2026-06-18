import { HeroVideo } from "@/components/home/HeroVideo";
import { IntroBlock } from "@/components/home/IntroBlock";
import { StatsStrip } from "@/components/home/StatsStrip";
import { StoryModule } from "@/components/home/StoryModule";
import { SustainabilityModule } from "@/components/home/SustainabilityModule";
import { InnovationModule } from "@/components/home/InnovationModule";
import { WhyUsModule } from "@/components/home/WhyUsModule";

export default function Home() {
  return (
    <>
      <HeroVideo />
      <IntroBlock />
      <StatsStrip />
      <StoryModule />          {/* Products teaser */}
      <SustainabilityModule /> {/* Quality & Compliance teaser */}
      <InnovationModule />     {/* Supply Chain teaser */}
      <WhyUsModule />
    </>
  );
}
