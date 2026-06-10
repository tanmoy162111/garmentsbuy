# Asset swap guide

Placeholders here are royalty-free stand-ins. To use real assets:

- **Hero video:** add `public/video/hero.mp4` (1080p, ~10–20s loop, compressed < 6 MB).
  Update `HeroVideo` `src` if the filename differs. Keep `public/images/hero-poster.svg`
  (or replace with a `.jpg`) as the poster/reduced-motion fallback.
- **Section + capability images:** replace files in `public/images/` keeping the same names,
  or update paths in `lib/content.ts`.
- **Client logos:** currently rendered as text wordmarks in `ClientMarquee`. Swap for `<img>`
  logos in `public/images/clients/` when available.
