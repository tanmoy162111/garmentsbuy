# Woolberry Tex — Layer 3 (Admin Panel + CMS) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans.

**Goal:** An authenticated `/admin` area where the client manages the catalog (product & category CRUD with image upload), reviews orders & quote requests, and edits site content — backed by Supabase Auth + the `admin` role.

**Architecture:** Supabase Auth (email/password) gates `/admin/*` via Next middleware that refreshes the session and a `requireAdmin()` server guard that checks `profiles.role`. Mutations are Supabase server actions (RLS lets only admins write). Site content lives in `site_content` (section-keyed JSON); a `getContent(key, fallback)` helper reads it with the `lib/content.ts` constants as defaults, so the public site works whether or not a row exists.

**Tech Stack:** Next.js 16 App Router, Supabase Auth + Storage, server actions.

**Reference:** spec §8; schema in `supabase/schema.sql`; clients in `lib/supabase/*`.

---

## File structure
- `lib/supabase/middleware.ts` + `middleware.ts` — session refresh + `/admin` guard.
- `lib/auth.ts` — `getSessionUser()`, `requireAdmin()`.
- `lib/content/getContent.ts` — DB-backed content with `lib/content.ts` fallback.
- `app/admin/login/page.tsx` — email/password sign-in (client).
- `app/admin/layout.tsx` — admin shell (server guard + sidebar).
- `app/admin/page.tsx` — dashboard (counts, recent orders).
- `app/admin/products/{page,actions}.tsx`, `app/admin/products/[id]/page.tsx` — product CRUD + image upload.
- `app/admin/categories/{page,actions}.tsx` — category CRUD.
- `app/admin/orders/{page,actions}.tsx` — orders/quotes inbox + status update.
- `app/admin/content/{page,actions}.tsx` — edit `site_content` blocks.
- `SETUP.md` — Supabase/Stripe provisioning steps (schema, storage bucket, admin user).

---

## Task 1: Auth middleware + guard
- [ ] `lib/supabase/middleware.ts` `updateSession(request)`: create a server client over request/response cookies, call `getUser()`, return the response (refreshes tokens). When Supabase unconfigured, pass through.
- [ ] `middleware.ts`: run `updateSession`; if path starts `/admin` (not `/admin/login`) and no user, redirect to `/admin/login`. `matcher` excludes static assets.
- [ ] `lib/auth.ts`: `getSessionUser()` returns the user or null; `requireAdmin()` redirects to `/admin/login` unless the user's profile role is `admin`. Commit.

## Task 2: Login + admin shell
- [ ] `app/admin/login/page.tsx`: client form using `createClient().auth.signInWithPassword`; on success push `/admin`. Show config notice if Supabase unset.
- [ ] `app/admin/layout.tsx`: `await requireAdmin()`, render sidebar (Dashboard, Products, Categories, Orders, Content, Sign out). Commit.

## Task 3: Dashboard
- [ ] `app/admin/page.tsx`: counts of products/active, categories, orders, pending quotes; list 5 most recent orders. Commit.

## Task 4: Product CRUD + image upload
- [ ] `app/admin/products/page.tsx`: table of products with edit/delete. `actions.tsx`: `upsertProduct(formData)`, `deleteProduct(id)` (admin server actions). `[id]/page.tsx`: create/edit form (name, slug, category, description, fabric, price, currency, moq, sizes[], colors[], purchase_mode, status) + image upload to Storage bucket `product-images` (client upload via browser client, store public URLs). Commit.

## Task 5: Categories
- [ ] `app/admin/categories/page.tsx` + `actions.tsx`: list, create, edit, delete categories (name, slug, position, blurb). Commit.

## Task 6: Orders inbox
- [ ] `app/admin/orders/page.tsx` + `actions.tsx`: list orders (type, buyer, total, status, date) with line items; `updateOrderStatus(id, status)`. Commit.

## Task 7: Content CMS
- [ ] `lib/content/getContent.ts`: `getContent<T>(key, fallback)` reads `site_content`; returns `fallback` when missing/unconfigured.
- [ ] `app/admin/content/page.tsx` + `actions.tsx`: edit key sections (brand, home intro, contact) as JSON/textarea forms; `saveContent(key, value)` upserts `site_content`.
- [ ] Wire one public consumer (e.g. Footer contact) through `getContent("contact", CONTACT)` to prove the round-trip. Commit.

## Task 8: Verify
- [ ] `npm test && npm run build && npm run lint` green. Write `SETUP.md`. Commit.

---

## Self-review
- Spec §8.1 routes → Tasks 2–7. §8.2 CMS model → Task 7. §8.3 acceptance needs a live Supabase project + admin user (provisioning in SETUP.md); code verified via build/lint. Auth/DB paths are not unit-testable without credentials — noted.
