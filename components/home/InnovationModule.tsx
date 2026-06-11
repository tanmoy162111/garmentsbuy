import { MediaTextModule } from "./MediaTextModule";
import { HOME_MODULES } from "@/lib/content";

export function InnovationModule() {
  // Kicker intentionally omitted — eyebrow restraint (≤1 per 3 sections). See DESIGN.md.
  const { kicker, ...rest } = HOME_MODULES.innovation;
  void kicker;
  return <MediaTextModule {...rest} />;
}
