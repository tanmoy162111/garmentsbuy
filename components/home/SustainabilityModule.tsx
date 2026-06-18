import { MediaTextModule } from "./MediaTextModule";
import { HOME_MODULES } from "@/lib/content";

export function SustainabilityModule() {
  const { kicker, heading, body, cta, href, image } = HOME_MODULES.quality;
  return (
    <MediaTextModule
      kicker={kicker}
      heading={heading}
      body={body}
      cta={cta}
      href={href}
      image={image}
    />
  );
}
