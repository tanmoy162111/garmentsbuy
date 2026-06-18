import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { SignOutButton } from "./SignOutButton";

const LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/orders", label: "Orders & Quotes" },
  { href: "/admin/content", label: "Site Content" },
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="mx-auto flex max-w-7xl gap-8 px-5 py-8">
        <aside className="w-52 shrink-0">
          <nav className="sticky top-24 space-y-1">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="block rounded-lg px-3 py-2 text-sm text-taupe-deep hover:bg-sand">
                {l.label}
              </Link>
            ))}
            <div className="pt-2"><SignOutButton /></div>
          </nav>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
