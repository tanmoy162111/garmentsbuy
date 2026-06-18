"use client";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function SignOutButton() {
  const router = useRouter();
  async function signOut() {
    await createClient().auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }
  return (
    <button onClick={signOut} className="block w-full rounded-lg px-3 py-2 text-left text-sm text-muted hover:bg-sand hover:text-ink">
      Sign out
    </button>
  );
}
