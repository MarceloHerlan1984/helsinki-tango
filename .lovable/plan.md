## Overview
Transform the current editorial template into a dance school + events platform while preserving the existing visual style (typography, spacing, dark/light theme, Section/Header/Footer components). All new pages will reuse existing components (Header, Footer, Section, AppearOnScroll) so the premium editorial feel stays intact.

## Step 1 — Enable Lovable Cloud (backend)
Enable Lovable Cloud to power events, registrations, subscribers and the admin panel.

Tables created via migration:
- `events` (id, title, description, date, time, location, image, price, early_bird_price, early_bird_deadline, capacity, created_at)
- `registrations` (id, event_id → events, first_name, last_name, email, instagram, message, created_at)
- `subscribers` (id, email, created_at)
- `user_roles` + `app_role` enum + `has_role()` security definer function for admin gating

RLS:
- `events`: public SELECT; INSERT/UPDATE/DELETE only for admins
- `registrations`: public INSERT; SELECT/DELETE only for admins (so users can sign up but not read others' data)
- `subscribers`: public INSERT; admin SELECT
- `user_roles`: admin SELECT/manage
Explicit GRANTs to anon/authenticated/service_role as required.

Storage bucket `event-images` (public) for event cover uploads from admin panel.

## Step 2 — Header / Footer / Routing
- Update `Header.tsx` nav links to: Home, Classes, Events, About, Gallery, Videos, Contact + a persistent **Rent Studio** CTA button (opens a dialog with a short contact/booking form posting to `registrations`-style table or mailto fallback — confirm storage approach in implementation).
- Update `Footer.tsx` links to match new sitemap.
- Add routes in `App.tsx`:
  - `/` Home
  - `/classes`
  - `/events`
  - `/events/:id` event detail
  - `/about` (rewrite content)
  - `/gallery`
  - `/videos`
  - `/contact` (keep, adapt)
  - `/admin` and `/admin/login`
  - Remove blog/article/faq/privacy/terms from nav (keep Privacy + Terms routes for legal links in footer).

## Step 3 — Home page (`/`)
Replace `Blog` as the index with a new `Home.tsx`:
- Minimal hero (full-bleed image + tagline) reusing existing typography classes
- Tagline about dance / movement / expression
- Two CTAs: "Classes" → `/classes`, "Events" → `/events`
- Small featured "Upcoming events" strip pulled from Supabase (3 next events)

## Step 4 — Classes page (`/classes`)
Single page with 3 sub-sections (anchor-linked):
1. **Class Description** — editorial copy about tango philosophy
2. **Calendar** — list/calendar of upcoming classes. For v1, classes are a static config array in `src/data/classes.ts` (title, date, time, location, image). Easy to migrate to Supabase later.
3. **Pricing** — simple pricing table: single class / packages / workshops.

## Step 5 — Events list (`/events`)
- Fetch all upcoming events from Supabase ordered by date
- Display as elegant cards (image, title, date, location, "View" link)
- Empty state when no events

## Step 6 — Event detail (`/events/:id`)
- Fetch event by id
- Hero image, title, date/time, location, description
- Workshop Info block: time, location, regular price, early bird price (shown only if `early_bird_deadline` in the future), spots available (`capacity - registrations count`)
- Countdown timer to event start
- **Sign-up form** with zod validation: first_name*, last_name*, email*, instagram*, message (optional), privacy checkbox*
  - Submits to `registrations` with `event_id`
  - Blocks submission if capacity full
  - Toast on success / error

## Step 7 — About / Gallery / Videos / Contact
- **About**: rewrite content to teacher story + artistic philosophy, keep editorial layout.
- **Gallery**: minimal responsive image grid (static images in `src/assets` for v1; lightbox optional via existing dialog component).
- **Videos**: responsive grid of embedded YouTube iframes from a static list.
- **Contact**: keep existing form layout, add social links + location info.

## Step 8 — Rent Studio
- Header button opens a Dialog with a short form (name, email, dates, message). Submissions stored in a new `studio_requests` table (added in step 1 migration) with public INSERT / admin SELECT.

## Step 9 — Admin panel (`/admin`)
- `/admin/login` — email+password auth (Lovable Cloud, auto-confirm enabled in code, no email redirect needed for this flow but `emailRedirectTo: window.location.origin` included).
- `/admin` protected route: only users with role `admin` (checked via `has_role`) can access; others see "not authorized".
- Features:
  - List events (table with edit/delete)
  - Create / edit event form (with image upload to `event-images` bucket)
  - View registrations per event (modal or sub-page)
  - View studio rental requests
- Seeding: first admin user added manually via Cloud Users panel — instructions shown on `/admin/login`.

## Step 10 — SEO + polish
- Update `index.html` title + meta description for the dance school
- Per-page `<title>` and meta description via small helper or react-helmet-style effect
- Update favicon prompt left to user (not auto-replaced)

## Technical notes
- Stack stays React + Vite + Tailwind + shadcn; no redesign of tokens in `index.css`.
- All new components reuse existing `Section`, `Header`, `Footer`, `AppearOnScroll`, `Card`, `Button`, `Dialog`, `Input`, `Form` (shadcn) — no new design system.
- Form validation: `zod` + `react-hook-form` (already in shadcn form).
- Date handling: `date-fns` (already installed via shadcn calendar).
- Countdown: small custom hook with `setInterval`.
- Capacity check: `select count` on registrations for the event before allowing insert; also enforced via RLS-friendly check in client (true enforcement would need an edge function — can be added later if needed).
- Old `Blog`, `Article`, `FAQ` pages and related components remain in the repo but are unlinked from nav (kept to avoid breaking anything; can be deleted in a follow-up).

## Open questions before building
1. Should "Classes" calendar entries be stored in Supabase too, or is a static config file fine for v1?
2. For Gallery and Videos, do you have images / YouTube URLs to use, or should I use tasteful placeholders we can swap later?
3. Rent Studio: dialog form into Supabase, or simple `mailto:` link for now?
4. Admin: confirm a single admin user is fine (you'll be added manually after first sign-up).
