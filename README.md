# Zee Sales Consultancy — Business & Coaching Services

Executive British website built for **Zee Sales Consultancy** (*Business & Coaching Services*), founded by **Mehmet Hasan Akdogan** in Canvey Island, Essex — serving clients across Essex, London, and the UK.

Designed with an **Editorial British Executive** aesthetic inspired by live Awwwards references (**Finzu** & **Pyzhevsky**), focusing on crisp typography, calm architectural restraint, genuine brand authenticity, and smooth 60fps interaction craft.

---

## Key Features

- **Editorial British Executive Design System:** High-contrast `Playfair Display` (mixed roman & italic emphasis), `Inter`, and `JetBrains Mono` typography paired with `#F8F9FA` paper grounds, `#0B1220` Obsidian Navy chapter blocks, and refined Zee Azure (`#0077B6`) accents.
- **Bespoke SVG Brand Identity:** Geometric monogram logo (`ZeeLogo.tsx`) and matching favicon (`icon.svg`) derived directly from the physical business card's diagonal motif.
- **Custom 60fps Smooth-Glide Navigation:** Quartic ease-in-out `requestAnimationFrame` scroll engine (`src/lib/smoothScroll.ts` + `SmoothScrollProvider.tsx`) with automatic user-input cancellation for every button, navbar link, logo, quick dock, and stage jump control.
- **Awwwards-Grade Micro-Interactions:**
  - Dual-layer vertical text-roll hovers (`RollingText`)
  - Circular arrow-chase icon chips (`ArrowChaseChip`)
  - Rising liquid-curtain button fills & desktop magnetic pull (`InteractiveButton`)
  - Top `2.5px` scroll progress bar (`ScrollProgressBar`) & masked line reveals (`MaskedReveal`) with passed-viewport reveal latch
  - Fine-pointer-only (`(hover: hover) and (pointer: fine)`) cursor spotlight sheen & gentle hero photo scroll parallax
- **Sticky Split-Scroll Approach (`#approach`):** Rounded dark Obsidian container pairing a pinned executive console (rolling odometer serif phase numeral `01 → 04` + animated progress bar + jump buttons) with scrolling right-hand stages.
- **Interactive Service Drawer → Smart 2-Step Enquiry Form:** Clicking any of the 4 consultancy pillars opens an accessible slide-over detail drawer; selecting *"Enquire About This Service"* glides smoothly to `#contact` and pre-selects that service inside a 2-step Web3Forms-ready enquiry form (with clean pre-filled `mailto:` and WhatsApp fallbacks).
- **Interactive Location Map (Zero API Key):** Leaflet + OpenStreetMap map with a calm monochrome-slate editorial wash, custom Zee SVG pin, Canvey Island & South Essex service ring, scroll-wheel trap protection, and one-click Google Maps directions.
- **Mobile & Desktop Floating Quick Docks:** Frosted Obsidian glass bottom dock on mobile (`Call · WhatsApp · Enquire`, safe-area aware, `>=46px` tap targets) and a dismissible bottom-right quick dock on desktop that hides automatically when `#contact` is in view.
- **UK GDPR Compliance:** Dedicated static `/privacy-policy/` route with clear data-handling terms.
- **Single-File Brand Configuration:** All editable names, contact details, services, FAQs, optional founder portrait (`founderPhotoUrl`), and form keys live in `src/config/site.ts`.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router, `output: 'export'`, static HTML) |
| **UI Library** | React 19 + TypeScript |
| **Styling** | Tailwind CSS v4 |
| **Motion** | Framer Motion + custom 60fps RAF smooth-glide engine |
| **Icons** | Lucide React |
| **Maps** | Leaflet + OpenStreetMap |
| **Hosting Target** | Cloudflare Pages (free commercial static hosting) |

---

## Quick Start

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check TypeScript
npm run typecheck

# Build static production export into ./out
npm run build
```

> **Windows PowerShell note:** If local script execution policy blocks `npm.ps1`, use `npm.cmd` instead.

---

## Cloudflare Pages Deployment

Because the site uses Next.js static export (`output: 'export'`), it deploys cleanly with zero server overhead:

1. Connect this GitHub repository in **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Configure build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
3. Update `src/config/site.ts` with your custom domain (`brand.siteUrl`), optional business email, optional real founder photo (`brand.founderPhotoUrl`), and free [Web3Forms](https://web3forms.com) access key (`form.web3FormsAccessKey`), then push to `main`.

---

## Project Documentation

- [`PROJECT_SPEC.md`](./PROJECT_SPEC.md) — Packaged architecture, design tokens, brand data, and workflow rules.
- [`aitakip.md`](./aitakip.md) — Phase-by-phase build log and live verification notes.

---

## License

Built for **Zee Sales Consultancy** — Mehmet Hasan Akdogan.
