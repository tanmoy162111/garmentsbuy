# Woolberry Tex — Setup

The marketing site (Layer 1) runs with no configuration. The store (Layer 2) and
admin/CMS (Layer 3) need Supabase + Stripe. Steps:

## 1. Environment
```bash
cp .env.example .env.local
```
Fill in the Supabase and Stripe values (see below).

## 2. Supabase
1. Create a project at https://supabase.com.
2. **Project Settings → API**: copy the Project URL → `NEXT_PUBLIC_SUPABASE_URL`,
   the `anon` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`, the `service_role` key →
   `SUPABASE_SERVICE_ROLE_KEY` (server-only; never expose to the browser).
3. **SQL Editor**: paste and run `supabase/schema.sql` (creates tables, enums,
   RLS policies and the auth-user → profile trigger).
4. **Storage**: create a **public** bucket named `product-images`.
5. **Create the admin user**: Authentication → Users → Add user (email + password).
   Then in SQL Editor promote them:
   ```sql
   update profiles set role = 'admin' where id = (select id from auth.users where email = 'you@example.com');
   ```

## 3. Stripe
1. Create an account at https://stripe.com; use **test mode**.
2. Developers → API keys → copy secret → `STRIPE_SECRET_KEY`, publishable →
   `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.
3. Developers → Webhooks → add endpoint `<site>/api/stripe/webhook`, subscribe to
   `checkout.session.completed`, copy the signing secret → `STRIPE_WEBHOOK_SECRET`.
   Locally: `stripe listen --forward-to localhost:3000/api/stripe/webhook`.

## 4. Run
```bash
npm run dev          # http://localhost:3000
# Admin: http://localhost:3000/admin/login
```

## 5. Seed the catalog
Sign in to `/admin`, create categories and products (set products to **active** to
make them appear in the store). Upload product images via the product form.

## Notes
- Without Supabase/Stripe, `/products` shows the static category gateway and
  checkout/admin show "not configured" notices — the build stays green.
- Payment vs quote at checkout is decided per line by the product's
  `purchase_mode` and the ordered quantity vs its MOQ.
