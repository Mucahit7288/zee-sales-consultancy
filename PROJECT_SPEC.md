# Zee Sales Consultancy — Project Specification

> Single packaged reference for brand identity, architecture, design tokens, interactive features, motion discipline, and deployment instructions.

---

## 0. Permanent Design Workflow Rule (Awwwards-First)

Before starting any new visual design, layout restructure, or animation upgrade on this project, **always browse and inspect live reference sites on [awwwards.com/websites/](https://www.awwwards.com/websites/) first**, pick relevant editorial/corporate/consultancy benchmarks, and adapt their strongest restrained patterns to Zee Sales Consultancy.

### Selected Benchmarks (Current Upgrade)
1. **Finzu (`https://www.finzu.ai/` — Awwwards Business & Corporate, UK B2B):**
   - Mixed roman + italic editorial serif headlines (`Playfair Display`)
   - Dedicated circular arrow-chip CTA buttons
   - Rounded dark contrast chapters separating light reading sections
   - Sticky Left Console / Scrolling Right Narrative split choreography
   - `1px` top-hairline editorial grids instead of heavy boxed cards
2. **Pyzhevsky (`https://pyzhevsky.estate/` — Awwwards Site of the Day & Developer Award):**
   - Dual-layer vertical text-roll hover (`RollingText`) on buttons & nav links
   - Architectural `clip-path` curtain image reveal + gentle scale settle
   - Subtle architectural hairline grid discipline
   - Floating frosted-glass quick-action dock (contrast-safe & dismissible)

---

## 1. Brand & Business Card Details

| Field | Value |
|---|---|
| **Brand Name** | Zee Sales Consultancy |
| **Tagline** | Business & Coaching Services |
| **Founder / Principal** | Mehmet Hasan Akdogan |
| **Phone (Display)** | `07863 566 294` |
| **Phone (tel URI)** | `tel:+447863566294` |
| **WhatsApp** | `https://wa.me/447863566294` |
| **Email** | `hasanakdogan76@gmail.com` |
| **Address** | `46a Furtherwick Road, Canvey Island, Essex SS8 7AE` |
| **Coordinates** | `51.5226, 0.5928` |
| **Service Coverage** | Essex, London & UK-wide (in-person & online) |
| **Language** | British English (`consultancy`, `tailored`, `programme`, `enquire`, `organisations`) |
| **Original Reference Asset** | `mehmethasan.jpeg` (workspace root — keep intact) |

> **Single Source of Truth:** All brand data, contact info, services, FAQ, approach steps, `founderPhotoUrl`, and `web3FormsAccessKey` live in `src/config/site.ts`. Updating the domain, email, or founder portrait requires editing only that file.

---

## 2. Positioning & Content Integrity Rules

- **Core Pillars (4):**
  1. `01` — Sales Consultancy & Strategy
  2. `02` — Sales Support & Business Development
  3. `03` — Business & Executive Coaching
  4. `04` — Personal & Leadership Consultancy
- **Authenticity Rules:**
  - Zero fabricated client testimonials, fake quotes, or invented revenue/retention statistics.
  - Zero generic AI marketing buzzwords (e.g., *"unlock your potential"*, *"elevate your journey"*, *"synergy"*).
  - Plain, grounded, confident British English.
  - **Restrained Visual Strategy:** Only **1** human-free editorial/architectural workspace photograph (`public/images/hero-editorial.jpg`). No AI-generated human portraits pretending to be the founder or clients. The `#about` section uses an authentic Editorial Founder Credentials card with a 1-line `founderPhotoUrl` drop-in slot in `src/config/site.ts` for when Mehmet Hasan provides a real photograph.

---

## 3. Design System — *Editorial British Executive*

Derived from the physical business card's crisp white stock, sharp obsidian ink, and cerulean/azure diagonal band — refined into a calm, authoritative consultancy palette. Zero violet/lavender tones.

### Color Palette

| Token | Hex | Role |
|---|---|---|
| `--color-paper` | `#F8F9FA` | Primary light background |
| `--color-paper-muted` | `#F1F4F8` | Subtle alternate surface / tinted band |
| `--color-surface` | `#FFFFFF` | Cards, form panels, FAQ items |
| `--color-border-subtle` | `#E2E8F0` | Hairline borders & structural dividers |
| `--color-ink` | `#0F172A` | Primary headings & high-contrast ink |
| `--color-ink-body` | `#334155` | Body copy (WCAG AAA on white/paper) |
| `--color-ink-muted` | `#64748B` | Secondary labels & metadata |
| `--color-obsidian` | `#0B1220` | Dark contrast bands (`#approach`, Footer, dark buttons) |
| `--color-obsidian-soft` | `#131D31` | Dark card surface |
| `--color-obsidian-border` | `#1E2D45` | Hairline border on dark surfaces |
| `--color-azure` | `#0077B6` | Primary brand accent (refined from business card) |
| `--color-azure-hover` | `#005F92` | Interactive hover state on light |
| `--color-azure-bright` | `#38BDF8` | Brand accent on dark obsidian surfaces |
| `--color-azure-tint` | `#EBF5FB` | Soft highlight tint / badge background |

### Typography (`next/font/google`)

| Role | Font Family | CSS Variable | Usage |
|---|---|---|---|
| **Display / Headings** | `Playfair Display` | `--font-serif` | Hero H1, Section H2s, editorial statements |
| **Body / UI** | `Inter` | `--font-sans` | Paragraphs, navigation, buttons, forms |
| **Index / Metadata** | `JetBrains Mono` | `--font-mono` | Section numbers (`01 /`), phone, location tags |

---

## 4. Site Architecture & Section Blueprint

**Routes (Static Export):**
- `/` — Single-page executive site with slide-over Service Detail Drawer
- `/privacy-policy/` — UK GDPR compliant Privacy Policy page

**Sections on `/`:**
1. **Navbar** — Sticky transitioning header, bespoke SVG `ZeeLogo`, scroll-spy links (`Services`, `Approach`, `About`, `FAQ`, `Contact`), clickable phone badge (`07863 566 294`), `Start a Conversation` CTA, full-screen accessible mobile menu.
2. **Hero** — 12-column editorial split with subtle architectural grid + desktop-only pointer spotlight (`ArchitecturalBackdrop`), location eyebrow, Playfair Display H1, clear value proposition, dual interactive CTAs (`Start a Conversation`, `Explore Services`), direct Call/WhatsApp links, framed `hero-editorial.jpg`, and 3-item scope strip.
3. **Services (`#services`) + `ServiceDrawer`** — Clean 2×2 editorial grid for the 4 consultancy pillars. Clicking a card opens an accessible right slide-over drawer (`role="dialog"`, Escape to close, body scroll lock) with ideal client profile, concrete deliverables, typical format, and `"Enquire About This Service"` CTA that scrolls to `#contact` and pre-selects the service.
4. **Approach (`#approach`)** — Deep Obsidian Navy (`#0B1220`) contrast band with 4 stages of the 90-day engagement rhythm. Desktop features a scroll-linked `useScroll`/`useTransform` progress line in Zee Azure (`#38BDF8`); mobile renders clean stacked cards.
5. **About (`#about`)** — Two-column narrative introducing Mehmet Hasan Akdogan + 4 consultancy principles + refined **Direct Partnership Credential Card** (ready for a real `founderPhotoUrl` drop-in).
6. **FAQ (`#faq`)** — 6 practical British English Q&As in an accessible Framer Motion accordion.
7. **Contact (`#contact`)** — Left: **2-step smart enquiry form** (Step 1: multi-select services, preferred channel, preferred time → Step 2: details, inline validation, GDPR consent, Web3Forms-ready with clean `mailto:` fallback). Right: **Interactive Leaflet map** (`CartoDB Positron`, custom SVG pin, Essex coverage ring, scroll-wheel zoom disabled by default, `"Get Directions in Google Maps"`) + direct Call/WhatsApp/Email cards.
8. **Footer** — Obsidian Navy structured footer with light `ZeeLogo`, links, contact details, office address, `/privacy-policy/` link, and copyright.
9. **Mobile Action Bar (`md:hidden`)** — Fixed bottom bar with safe-area padding and 3 ≥44px targets: **Call**, **WhatsApp**, **Enquire**.

---

## 5. Motion & Responsive Engineering Rules

- **Fine Pointer Only (`useFinePointer`):** Magnetic button pull and cursor spotlight activate strictly when `(hover: hover) and (pointer: fine)` matches. Never active on mobile/touch.
- **Reduced Motion:** Root wrapped in `<MotionConfig reducedMotion="user">`; `globals.css` disables smooth scrolling and transitions under `prefers-reduced-motion: reduce`.
- **Touch Ergonomics:** All interactive buttons, links, form pills, and mobile bar actions enforce `min-h-[44px]`.
- **Viewport Safety:** Zero horizontal overflow tested at `1440×900` and `390×844`.
- **Map Scroll Safety:** Leaflet `scrollWheelZoom` defaults to `false` so scrolling down the page never gets trapped inside the map.

---

## 6. Tech Stack & Folder Structure

- **Stack:** Next.js (App Router, `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`), TypeScript, Tailwind CSS v4, Framer Motion, Lucide React, Leaflet.
- **Environment Note (Windows PowerShell 5.1):** Use `npm.cmd` and `npx.cmd` instead of `npm`/`npx` due to local execution policy.

```text
MehmetHasansite/
├── mehmethasan.jpeg                 # Original business card (preserved)
├── PROJECT_SPEC.md                  # This packaged specification
├── aitakip.md                       # Live phase-by-phase progress tracker
├── public/
│   └── images/
│       └── hero-editorial.jpg       # Single human-free editorial workspace visual
└── src/
    ├── config/
    │   └── site.ts                  # Central brand/content/form configuration
    ├── hooks/
    │   └── useFinePointer.ts        # Safe desktop fine-pointer detection
    ├── components/
    │   ├── ui/
    │   │   ├── ZeeLogo.tsx
    │   │   ├── InteractiveButton.tsx
    │   │   ├── ArchitecturalBackdrop.tsx
    │   │   └── SectionHeading.tsx
    │   └── sections/
    │       ├── Navbar.tsx
    │       ├── Hero.tsx
    │       ├── Services.tsx
    │       ├── ServiceDrawer.tsx
    │       ├── Approach.tsx
    │       ├── About.tsx
    │       ├── Faq.tsx
    │       ├── EssexMap.tsx
    │       ├── EssexMapWrapper.tsx
    │       ├── ContactSection.tsx
    │       ├── Footer.tsx
    │       └── MobileActionBar.tsx
    └── app/
        ├── globals.css
        ├── icon.svg
        ├── layout.tsx
        ├── page.tsx
        └── privacy-policy/
            └── page.tsx
```

---

## 7. Deployment & Post-Domain Checklist

1. **Static Hosting (Free & Fast):** Connect repository to **Vercel** or **Cloudflare Pages** (build command: `npm run build`, output directory: `out`).
2. **Custom Domain:** Point DNS (`A` / `CNAME`) to Vercel/Cloudflare and update `siteUrl` in `src/config/site.ts`.
3. **Live Form Delivery (Web3Forms):** Get a free access key from `https://web3forms.com` using the target inbox email, place it in `siteConfig.form.web3FormsAccessKey` inside `src/config/site.ts`, and rebuild.
4. **Optional Founder Photo:** Save Mehmet Hasan Akdogan's real portrait to `public/images/founder.jpg` and set `founderPhotoUrl: '/images/founder.jpg'` in `src/config/site.ts`.
