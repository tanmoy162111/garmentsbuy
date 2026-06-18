import { BRAND } from "@/lib/content";

const RING_TEXT = "WHERE QUALITY MEETS GLOBAL FASHION · WE MAKE IT HAPPEN · ";

/**
 * Circular brand seal from the company profile: the Woolberry wordmark inside a
 * ring of the tagline. `tone="light"` renders the wordmark in cream for use over
 * dark imagery; the default renders it in taupe for light surfaces.
 */
export function BrandBadge({
  className = "",
  size = 160,
  tone = "dark",
}: {
  className?: string;
  size?: number;
  tone?: "dark" | "light";
}) {
  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-label={`${BRAND.name} — ${BRAND.tagline}`}
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full text-gold" aria-hidden="true">
        <defs>
          <path id="badge-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current" style={{ fontSize: 11, letterSpacing: 2 }}>
          <textPath href="#badge-ring" startOffset="0">
            {RING_TEXT}
          </textPath>
        </text>
      </svg>
      <span
        className={`font-display text-base font-semibold ${tone === "light" ? "text-cream" : "text-taupe-deep"}`}
      >
        {BRAND.name}
      </span>
      <span className="sr-only">{RING_TEXT}</span>
    </div>
  );
}
