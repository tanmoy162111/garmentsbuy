import { MediaTextModule } from "./MediaTextModule";
import { HOME_MODULES } from "@/lib/content";

export function StoryModule() {
  return <MediaTextModule {...HOME_MODULES.story} />;
}
