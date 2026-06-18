import { MediaTextModule } from "./MediaTextModule";
import { HOME_MODULES } from "@/lib/content";

export function InnovationModule() {
  // Eyebrow intentionally omitted — kept on the preceding Sustainability split
  // only, to honour eyebrow restraint (no two adjacent sections labelled).
  const { kicker, ...rest } = HOME_MODULES.supply;
  void kicker;
  return <MediaTextModule {...rest} reverse />;
}
