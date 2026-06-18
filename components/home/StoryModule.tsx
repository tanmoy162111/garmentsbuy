import { FullBleedFeature } from "@/components/ui/FullBleedFeature";
import { HOME_MODULES } from "@/lib/content";

export function StoryModule() {
  const { heading, body, cta, href, image } = HOME_MODULES.products;
  return (
    <FullBleedFeature image={image} heading={heading} body={body} cta={cta} href={href} align="left" />
  );
}
