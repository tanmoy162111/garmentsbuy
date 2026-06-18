"use client";
import { useState } from "react";
import { saveContent } from "./actions";

/** JSON editor for one site_content block. */
export function ContentEditor({ contentKey, label, initial }: { contentKey: string; label: string; initial: unknown }) {
  const [value, setValue] = useState(JSON.stringify(initial, null, 2));
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const fd = new FormData();
    fd.set("key", contentKey);
    fd.set("value", value);
    const res = await saveContent(fd);
    setBusy(false);
    setMsg(res.ok ? { ok: true, text: "Saved" } : { ok: false, text: res.error ?? "Failed" });
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-black/5 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg text-taupe-deep">{label}</h2>
        <code className="text-xs text-muted">{contentKey}</code>
      </div>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={Math.min(16, value.split("\n").length + 1)}
        spellCheck={false}
        className="mt-3 w-full rounded-lg border border-black/15 bg-cream px-3 py-2 font-mono text-xs"
      />
      <div className="mt-3 flex items-center gap-3">
        <button disabled={busy} className="rounded-full bg-taupe px-5 py-2 text-sm font-semibold text-cream hover:bg-taupe-deep disabled:opacity-60">
          {busy ? "Saving…" : "Save"}
        </button>
        {msg && <span className={`text-sm ${msg.ok ? "text-green-700" : "text-red-600"}`}>{msg.text}</span>}
      </div>
    </form>
  );
}
