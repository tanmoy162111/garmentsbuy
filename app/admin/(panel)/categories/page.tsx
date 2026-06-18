import { createClient } from "@/lib/supabase/server";
import { upsertCategory, deleteCategory } from "./actions";
import type { Category } from "@/lib/types/db";

export const metadata = { title: "Categories — Woolberry Admin" };

export default async function AdminCategories() {
  const supabase = await createClient();
  const { data } = await supabase.from("categories").select("*").order("position");
  const categories = (data as Category[]) ?? [];
  const cls = "w-full rounded-lg border border-black/15 bg-white px-3 py-2 text-sm";

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl text-taupe-deep">Categories</h1>

      <form action={upsertCategory} className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-black/5 bg-white p-5 sm:grid-cols-4">
        <input name="name" placeholder="Name" required className={cls} />
        <input name="slug" placeholder="slug" required className={cls} />
        <input name="position" type="number" placeholder="0" defaultValue={categories.length} className={cls} />
        <button className="rounded-full bg-taupe px-5 py-2 text-sm font-semibold text-cream hover:bg-taupe-deep">Add</button>
        <input name="blurb" placeholder="Short blurb (optional)" className={`${cls} col-span-2 sm:col-span-4`} />
      </form>

      <ul className="mt-6 divide-y divide-black/10 overflow-hidden rounded-2xl border border-black/5 bg-white">
        {categories.length === 0 && <li className="px-4 py-6 text-center text-sm text-muted">No categories yet.</li>}
        {categories.map((c) => (
          <li key={c.id} className="flex items-center justify-between gap-4 px-4 py-3">
            <div>
              <span className="font-semibold text-taupe-deep">{c.name}</span>
              <span className="ml-2 text-xs text-muted">/{c.slug} · pos {c.position}</span>
            </div>
            <form action={deleteCategory}>
              <input type="hidden" name="id" value={c.id} />
              <button className="text-sm text-red-600 hover:underline">Delete</button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
