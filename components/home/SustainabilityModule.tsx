import { MediaTextModule } from "./MediaTextModule";
import { HOME_MODULES } from "@/lib/content";

export function SustainabilityModule() {
  return <MediaTextModule {...HOME_MODULES.sustainability} reverse dark />;
}
