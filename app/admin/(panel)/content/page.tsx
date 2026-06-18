import { ContentEditor } from "./ContentEditor";
import { getContent } from "@/lib/content/getContent";
import { BRAND, CONTACT, HOME_MODULES } from "@/lib/content";

export const metadata = { title: "Site Content — Woolberry Admin" };

/** Editable site-content sections. Each falls back to its lib/content.ts default
 *  until the admin saves an override. */
export default async function AdminContent() {
  const [brand, contact, intro] = await Promise.all([
    getContent("brand", BRAND),
    getContent("contact", CONTACT),
    getContent("home.intro", HOME_MODULES.intro),
  ]);

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl text-taupe-deep">Site content</h1>
      <p className="mt-2 text-sm text-muted">Edit each block as JSON. Saved values override the built-in defaults on the public site.</p>
      <div className="mt-6 space-y-5">
        <ContentEditor contentKey="brand" label="Brand & tagline" initial={brand} />
        <ContentEditor contentKey="contact" label="Contact details" initial={contact} />
        <ContentEditor contentKey="home.intro" label="Home — intro block" initial={intro} />
      </div>
    </div>
  );
}
