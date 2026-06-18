"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const BUCKET = "product-images";

/** Uploads files to Supabase Storage and keeps the public URLs in a hidden
 *  input (`name="images"`, comma-separated) submitted with the product form. */
export function ImageUploader({ initial = [] }: { initial?: string[] }) {
  const [urls, setUrls] = useState<string[]>(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setBusy(true);
    setError(null);
    const supabase = createClient();
    const added: string[] = [];
    for (const file of files) {
      const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.\-_]/g, "_")}`;
      const { error: upErr } = await supabase.storage.from(BUCKET).upload(path, file, { upsert: false });
      if (upErr) { setError(upErr.message); continue; }
      const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
      added.push(data.publicUrl);
    }
    setUrls((u) => [...u, ...added]);
    setBusy(false);
  }

  return (
    <div>
      <input type="hidden" name="images" value={urls.join(",")} />
      <input type="file" accept="image/*" multiple onChange={onFiles} className="block text-sm" />
      {busy && <p className="mt-2 text-xs text-muted">Uploading…</p>}
      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
      {urls.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {urls.map((u) => (
            <div key={u} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={u} alt="" className="h-16 w-16 rounded-lg object-cover" />
              <button type="button" onClick={() => setUrls((list) => list.filter((x) => x !== u))}
                className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-red-600 text-xs text-white">×</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
