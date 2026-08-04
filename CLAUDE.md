# Brahams Foundation — Project Reference

## Project Overview

**Organisation:** Brahams Foundation — a globally-focused Kenyan NGO rooted in Ugenya, Siaya County.
**Tagline:** Empowering Globally. Uniting. Changing Lives.
**Domain:** https://brahamsfoundation.org
**GitHub Repo:** https://github.com/Colossus-byte/Brahams-Foundation-v2- (note: trailing dash in repo name)
**Stack:** Next.js 14 (App Router) · React 18 · Sanity v3 · next-sanity v9
**Sanity Studio:** Available at `/studio` (embedded via `app/studio/[[...tool]]/page.js`)

---

## DO NOT REMOVE

These are protected features. Do not remove, disable, or materially alter any of the following in any future commit without explicit instruction from the user — even as an incidental side effect of an unrelated refactor:

- **Every event card's shareable link.** Each event card in `components/Events.js` (`EventCard`) MUST render, for every Sanity `event` document that has `slug.current` set: (1) a "Share" link (`<Link>`, opens in a new tab) pointing to `/events/[slug]`, and (2) a "Copy link" button that copies the full URL to the clipboard and shows a "Copied!" confirmation. This must work automatically from the Sanity slug field alone — no per-event manual wiring.
- **The standalone `/events/[slug]` page** (`app/events/[slug]/page.js`) MUST exist as a full page (not a modal) and render: cover photo, title, date/date-range, location, categories, full story (`fullDescription`), budget items, fundraising progress bar (when fundraising), a "How To Give" section with M-Pesa and bank wire details, and a Donate Now CTA.
- **`scripts/verify-event-pages.mjs`** (run via `npm run test:events`) asserts that every Sanity event with a slug returns HTTP 200 at `/events/[slug]`. Keep this script working and passing; it's the regression check for the two points above.

If you need to change styling, copy, or layout in this area, that's fine — just make sure the link, the copy button, the full-page route, and the test above all still work afterward.

---

## Environment Variables

File: `.env.local`

```
NEXT_PUBLIC_SANITY_PROJECT_ID=4i697pd3
NEXT_PUBLIC_SANITY_DATASET=production
```

The Sanity client (`sanity/lib/client.js`) falls back to `'placeholder'` / `'production'` if env vars are missing, so the site degrades gracefully rather than crashing when Sanity is not configured.

---

## Content Rules

- **No em dashes in rendered text.** All component JSX and string literals must use periods, commas, or natural rephrasing instead. Em dashes are permitted only inside JS/JSX code comments.
- **Do not modify "girl child" language** anywhere in the codebase — leave it exactly as-is in all files.
- **3 major dockets only:** Sports, Social Economic Empowerment, Environmental Stewardship. No "cultural" references anywhere.
- **5 minor pillars:** Talent & Education, Better Health Care, People With Disabilities, Women Empowerment, Employment. Environmental Stewardship is a major docket, not a pillar.

---

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--navy` | `#0d1b3e` | Page background, primary dark |
| `--navy-light` | `#162040` | Elevated surface |
| `--navy-mid` | `#1c2d56` | Cards, image placeholders |
| `--navy-dark` | `#091428` | Deepest shadows |
| `--gold` | `#c9a84c` | Accents, CTAs, section labels |
| `--gold-light` | `#e0bc6e` | Hover states |
| `--gold-dark` | `#a88a3a` | Active/pressed |

**Fonts:**
- Headings: `Cormorant Garamond` (variable `--font-cormorant`) — serif, editorial
- Body/UI: `Outfit` (variable `--font-outfit`) — geometric sans-serif

All styles live in `app/globals.css`. No Tailwind, no CSS modules — plain CSS with custom properties throughout.

---

## Page Structure (`app/page.js`)

Single-page app. All sections render on one page in this order:

```
Nav → Hero → Mission → Dockets → Pillars → EducationSponsor → Events → Impact →
Gallery → Team → News (conditional) → Sponsors → Donate → Contact → Footer
```

Data is fetched server-side via `Promise.all` across five Sanity queries. All fetches are wrapped in a `try/catch` — every component gracefully degrades to static/empty state if Sanity returns nothing.

---

## Components

### Data Source Key

| Symbol | Meaning |
|--------|---------|
| ✅ Sanity | Live data from Sanity CMS (falls back to hardcoded defaults) |
| 🔒 Hardcoded | Fully static — no Sanity connection |
| ⚠️ Partial | Sanity data merged with hardcoded fallback content |

---

### `Nav` — 🔒 Hardcoded
`components/Nav.js` · `'use client'`

Sticky navigation with scroll-aware background and mobile hamburger menu.

**Desktop:** "Our Work" renders as a hover-triggered dropdown (`.nav-dropdown-wrap`) showing three items in order:
1. **Sports** — labelled "Flagship Programme" with a gold border and badge, links to `#dockets`
2. Social Economic Empowerment — links to `#dockets`
3. Environmental Stewardship — links to `#dockets`

All other links are flat anchors: Mission, Education, Events, Impact, Gallery, Contact, Donate Now.

**Mobile overlay:** "Our Work" becomes a labelled group (`.nav-mobile-group`) with three sub-links at a smaller serif size. Sports gets a gold `★` prefix.

Logo image: `raw.githubusercontent.com/Colossus-byte/Brahams-Foundation-v2-/main/logo.jpg`

State: `scrolled` (background blur on scroll), `menuOpen` (hamburger), `workOpen` (dropdown).

---

### `Hero` — ✅ Sanity (`siteSettings`)
`components/Hero.js`

Displays `settings.heroHeadline` and `settings.heroSubtext`. Both have inline hardcoded fallbacks if `settings` is null.

Stats row (hardcoded):
- 3 Core Dockets
- **5 Focus Areas** (not 6+)
- ∞ Lives to Change
- 1 Global Vision

Logo image from GitHub CDN.

---

### `Mission` — ✅ Sanity (`siteSettings`)
`components/Mission.js` · `'use client'`

Displays `settings.missionText` as the main body copy. Falls back to a hardcoded two-paragraph description (no cultural references). The three principle cards (Empower Globally / Unite Communities / Change Lives) are hardcoded. Mission image slot uses `ImagePlaceholder` (`community-team.jpg` — not yet uploaded).

---

### `Dockets` — 🔒 Hardcoded
`components/Dockets.js` · `'use client'`

Three core dockets hardcoded: Sports, Social Economic Empowerment, Environmental Stewardship.

**Sports Flagship Callout:** A full-width premium card (`.sports-callout`) renders directly above the three docket cards. It has a gold left border, "Flagship Programme" badge, a large pull-quote lead paragraph, and two body paragraphs. Copy begins: "Sport is the universal language. It crosses borders, breaks barriers, and builds character in ways few other forces can."

Docket images use `ImagePlaceholder` (`sports-brahams-team.jpg`, `community-cleanup.jpg`, `tree-planting.jpg` — not yet uploaded). IntersectionObserver fade-in animations throughout.

---

### `Pillars` — 🔒 Hardcoded
`components/Pillars.js` · `'use client'`

**5 focus area pillars** (section label reads "5 Focus Areas"):
1. Talent & Education
2. Better Health Care
3. People With Disabilities
4. Women Empowerment
5. Employment

Environmental Stewardship was removed — it is a major docket, not a minor pillar.

---

### `EducationSponsor` — 🔒 Hardcoded
`components/EducationSponsor.js` · `'use client'`

**New section** inserted between Pillars and Events. Showcases the Education Sponsorship Initiative.

- **Layout:** Two-column grid (text left, photo mosaic right) on desktop; stacks to single column on mobile.
- **Copy:** Describes Brahams Foundation as a partner and enabler, not an operator, of children's homes. Emphasises collaboration with schools and community institutions.
- **Support pills:** School Fees, Uniforms & Books, Mentorship, Academic Support (2×2 grid).
- **CTA:** "Support a Child" links to `#donate`.
- **Photo slots:** 4 `ImagePlaceholder` slots in a mosaic layout (slot 1 spans 2 rows tall; slots 2–3 stack on right; slot 4 spans full width). Replace `url: null` with `/images/edu-N.jpg` once photos are ready.
- **Gold badge:** "Education / Enabling Futures" overlaid on the photo wrap.
- Section id: `#education`. Nav link: "Education" added to desktop and mobile nav.

---

### `Events` — ✅ Sanity (`event`)
`components/Events.js` · `'use client'`

Receives `events` array from Sanity. Filter tabs (All / Upcoming / Past) and category pills (Sports / Education / Community / Environmental / Health / Women / Disability) filter the live data. Shows "Events Coming Soon" empty state when no data. Event cards display cover photo from `cdn.sanity.io` via Next.js `<Image>`. Registration links open externally. Every card with a `slug` also renders a "Share" link to `/events/[slug]` and a "Copy link" button — see [DO NOT REMOVE](#do-not-remove).

---

### `Impact` — 🔒 Hardcoded
`components/Impact.js` · `'use client'`

Progress bars hardcoded (Sports 78%, Economic 65%, Girl Child 72%, Disability 60%, Environmental 45%). Stats hardcoded (500+ Lives / 5 Programs / 4+ Partnerships / 100% Community). Bars animate on IntersectionObserver entry.

---

### `Gallery` — ⚠️ Partial (Sanity + Hardcoded)
`components/Gallery.js` · `'use client'`

Sanity album photos (real URLs from `cdn.sanity.io`) are prepended to a list of 15 hardcoded `ImagePlaceholder` slots. Category filter (All / Sports / Education / Community / Disability / Environmental). Lightbox with prev/next nav. YouTube tile links to `@brahamsfoundationmedia2131`.

---

### `Team` — ✅ Sanity (`teamMember`)
`components/Team.js` · `'use client'`

Static leadership intro section always visible. Member grid renders only when `team.length > 0`. Member photos from `cdn.sanity.io`. Hardcoded image slot (`team-leadership.jpg` — not yet uploaded).

---

### `News` — ✅ Sanity (`newsPost`)
`components/News.js`

Conditionally rendered — only appears when `news.length > 0`. Server component. "Read More" links are non-functional (no slug routing yet).

---

### `Sponsors` — 🔒 Hardcoded
`components/Sponsors.js`

Six placeholder sponsor slots in an auto-scrolling marquee. No Sanity schema. To be replaced with real logos.

---

### `Donate` — 🔒 Hardcoded
`components/Donate.js` · `'use client'`

**Two independent donation ladders** selectable via tab toggle (🌍 International / 🇰🇪 Local). Ladders are not currency conversions of each other.

#### International (USD) — Card / Wire

| Group | Tier | Impact |
|-------|------|--------|
| Individual | $10 Friend | Exercise books, pens, and ruler for one child for a term |
| Individual | $50 Supporter | Complete school uniform and shoes for one vulnerable child |
| Individual | $150 Champion | One term's school fees at a public primary school in Siaya |
| Major | $500 Benefactor | Youth athlete's full season: training, kit, and competition travel |
| Major | $1,500 Visionary | Community environmental drive: tree planting for 100+ residents |
| Major | $5,000 Patron | Youth sports tournament or education workshop for 150+ participants |
| Major | $10,000 Luminary | Complete education or sports programme: staffing, equipment, first year |
| Major | Custom Partner | Bespoke partnership aligned to donor's mission |

#### Local (KES) — M-Pesa

| Group | Tier | Impact |
|-------|------|--------|
| Individual | KES 1,500 Friend | Exercise books, pens, and stationery for one child for a term |
| Individual | KES 5,000 Supporter | School uniform, shoes, and basic hygiene supplies for a year |
| Individual | KES 15,000 Champion | One term's fees at a local public primary school in Ugenya |
| Major | KES 50,000 Benefactor | Full youth sports team kit: balls, bibs, cones, training gear |
| Major | KES 150,000 Visionary | Girl-child empowerment and mentorship workshop for 50 students |
| Major | KES 400,000 Patron | Youth sports tournament or education workshop for 150+ participants |
| Major | KES 1,000,000 Luminary | Community resource centre or flagship programme from the ground up |
| Major | Custom Partner | Bespoke partnership for donor's chosen focus area |

**Tier click behaviour:** Clicking any tier button calls `selectTier()` which (1) sets the active tier, (2) smooth-scrolls to `#payment-methods`, (3) triggers a gold pulse animation on the payment cards via `.donate-cards.pulsed` (`@keyframes paymentPulse`).

**Payment methods** (all hardcoded, `id="payment-methods"`):
- **M-Pesa:** Paybill 522533, Account 8047774
- **KCB International Wire:** Account 1346992304, SWIFT KCBLKENX, KCB Bank Kenya Ltd, Ugenya branch
- **Crypto USDT TRC20:** Wallet `TYjtZvpLhAttttQG6opzk8Ye8mjsBFdmec`

Donation enquiry email obfuscated via `useEffect` → `info@brahamsfoundation.org`.

---

### `Contact` — ✅ Sanity (`siteSettings`)
`components/Contact.js` · `'use client'`

Contact info (address, phone) pulled from `settings`. Fallback values:
- Address: Nyasrek Mall, Ukwala, Ugenya, Siaya County, Kenya
- Phone: +254 794 432 183

Email via `<ObfuscatedEmail />`. Contact form is UI-only — no backend wired. Social links hardcoded (Twitter, Instagram, Facebook, TikTok, YouTube).

---

### `Footer` — 🔒 Hardcoded
`components/Footer.js`

Four-column layout: brand + socials, Our Work links, Get Involved links, Organisation links.

**Our Work links (3 only):** Sports, Social Economic Empowerment, Environmental Stewardship. Girl Child Empowerment and Disability Inclusion are not listed here — they are minor pillars, not major dockets.

Year is dynamic. Email via `<ObfuscatedEmail />`.

---

### `ObfuscatedEmail` — 🔒 Hardcoded
`components/ObfuscatedEmail.js` · `'use client'`

Assembles `info@brahamsfoundation.org` in a `useEffect` to avoid the address appearing as a literal string in static HTML.

---

### `ImagePlaceholder`
`components/ImagePlaceholder.js`

Renders a styled dark placeholder with a dashed gold border and filename label. Used across Mission, Dockets, Gallery, Team, and EducationSponsor wherever real images are pending.

---

## Sanity CMS

### Studio URL
`/studio` — embedded Sanity Studio using `next-sanity`.

### Schemas (`sanity/schemas/`)

| Schema | File | Purpose |
|--------|------|---------|
| `event` | `event.js` | Events/programmes — title, status, category, date, location, cover photo, registration link, featured flag |
| `galleryAlbum` | `galleryAlbum.js` | Photo albums — title, category, date, cover image, photos array with captions |
| `newsPost` | `newsPost.js` | News articles — title, slug, publishedAt, cover image, excerpt |
| `teamMember` | `teamMember.js` | Team members — name, role, photo, bio, order |
| `siteSettings` | `siteSettings.js` | Singleton document — hero headline/subtext, mission text, phone, email, address |

### GROQ Queries (`sanity/lib/queries.js`)

| Export | Fetches |
|--------|---------|
| `eventsQuery` | All events, ordered by date desc |
| `galleryAlbumsQuery` | All albums + photos, ordered by date desc |
| `newsPostsQuery` | All news posts, ordered by publishedAt desc |
| `teamMembersQuery` | All team members, ordered by `order` asc |
| `siteSettingsQuery` | Single `siteSettings` document `[0]` |

---

## CSS Architecture (`app/globals.css`)

Single flat stylesheet. Sections in order:
1. CSS custom properties (design tokens)
2. Reset + utilities
3. Scroll animations (`.fade-up`, `.fade-in`)
4. Nav (including `.nav-dropdown-*` for Our Work dropdown)
5. Hero
6. Mission
7. Dockets (including `.sports-callout` flagship callout)
8. Pillars
9. Events
10. Impact
11. Gallery
12. Team
13. News
14. Sponsors
15. Contact + Form
16. Footer
17. Keyframe animations
18. Donate — Payment Pulse (`@keyframes paymentPulse`, `.donate-cards.pulsed`)
19. Donate — Ladder Tabs (`.donate-ladder-*`)
20. Dockets — Sports Flagship Callout (`.sports-callout-*`)
21. Education Sponsorship (`.edu-sponsor-*`, `.edu-photo-*`)
22. Responsive — Tablet (≤1024px)
23. Responsive — Mobile (≤768px)
24. Responsive — Small Mobile (≤480px)

---

## Build Status

- **Next.js build:** Clean. No TypeScript errors by definition (JS project).
- **Vercel deployment:** Live. `vercel.json` declares `"framework": "nextjs"` to prevent output directory detection errors.
- **Sanity connection:** Requires `NEXT_PUBLIC_SANITY_PROJECT_ID` (`4i697pd3`) and `NEXT_PUBLIC_SANITY_DATASET` (`production`) as env vars. Locally this comes from `.env.local` (gitignored, never deployed). **On Vercel these must be configured separately** in the Project's Environment Variables (Production and Preview) — `.env.local` has no effect on deploys. Until 2026-07-28 these were never set on Vercel at all, so `sanity/lib/client.js` silently fell back to the literal project ID `'placeholder'` in production and every Sanity fetch failed quietly (caught by the `try/catch` in `page.js`), meaning Events/Gallery/News/Team/Settings never actually showed real Sanity content on the live site despite looking like intentional empty states. Fixed by adding the vars via `vercel env add ... production`. All Sanity fetches in `page.js` and the `/news` routes also now pass `{ cache: 'no-store' }` explicitly (not just relying on `export const revalidate`), since a segment's revalidate config doesn't retroactively shrink a Data Cache entry written before that config existed.
- **Logo URL:** All references (Nav, Hero, Footer, layout.js og/twitter/icons) use `raw.githubusercontent.com/Colossus-byte/Brahams-Foundation-v2-/main/logo.jpg` (repo name has a trailing dash).
- **Contact form:** UI-complete but not wired to any backend. Needs an API route or third-party service (Resend, Formspree, etc.).
- **News slug routes:** No `app/news/[slug]/page.js` — "Read More" links are decorative.
- **Sponsors:** Placeholder marquee only — no real logos yet.
- **Gallery images:** 15 placeholder slots — upload to Sanity albums or `/public/images/` and update `Gallery.js`.
- **Dockets images:** `ImagePlaceholder` in use — upload `sports-brahams-team.jpg`, `community-cleanup.jpg`, `tree-planting.jpg` to `/public/images/` and swap `<ImagePlaceholder>` for `<img>`.
- **Mission image:** `ImagePlaceholder` for `community-team.jpg` — same process.
- **Education photos:** 4 `ImagePlaceholder` slots in `EducationSponsor.js`. Set `url: '/images/edu-N.jpg'` in the `PHOTOS` array once photos are added to `/public/images/`.

---

## Key Contacts / Social

| Channel | Handle / Link |
|---------|--------------|
| Email | info@brahamsfoundation.org |
| Phone | +254 794 432 183 |
| Twitter / X | @BrahamsFoundtn |
| Instagram | @brahamsfoundationke |
| Facebook | /share/1N8zvVTX44/ |
| TikTok | @brahamsfoundationmedia |
| YouTube | @BrahamsFoundationKenya |
