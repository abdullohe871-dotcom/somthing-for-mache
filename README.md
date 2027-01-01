# MATCHA CLUB by Mari Wellness — Landing Page

Editorial, scroll-telling landing page for **MATCHA CLUB by Mari Wellness** (Tashkent): an Iced Strawberry Matcha Latte assembles layer by layer as you scroll through six full-bleed color-blocked sections, followed by the menu strip, atmosphere gallery, animated reviews marquee and an interactive Leaflet map of all six branches. The whole site is available in **UZ / RUS / ENG** with instant switching (no reload).

## Tech stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (CSS-first theme in `app/globals.css`)
- Framer Motion (`useScroll` / `useTransform` scroll-linked cup assembly, reveals, marquee springs)
- Leaflet 1.9 with OpenStreetMap tiles (no API key), tinted green/sage with CSS
- Fonts via `next/font/google`: Oswald (display, Latin + Cyrillic) and Inter (body)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

Type-check:

```bash
npm run typecheck
```

> Requires Node.js 20.9+.
> The map loads tiles from `tile.openstreetmap.org` at runtime, so the visitor needs an internet connection for the map imagery (pins, popups and fly-to still work with cached/offline tiles except the basemap).

## Project structure

```
app/
  layout.tsx          Root layout: fonts, metadata, Navbar + Footer + FloatingOrderButton
  page.tsx            Section composition: ScrollStory → MenuStrip → AtmosphereGallery → Reviews → Locations
  globals.css         Theme tokens, grain, marquee/spin keyframes, Leaflet pin/popup styling
  icon.svg            Favicon (Matcha Club badge)
components/
  LanguageProvider.tsx   React context (lang, setLang, t) + localStorage key `mc-lang`
  LangSwitcher.tsx       UZ | RUS | ENG pill
  Navbar.tsx             Sticky header, dark/light logo swap via [data-nav-theme], mobile drawer
  ScrollStory.tsx        6 scroll sections; sticky desktop stage, static per-section cup on mobile
  CupVisual.tsx          Hand-built SVG cup illustration driven by motion values
  RotatingBadge.tsx      Rotating circular stamp (finale)
  MenuStrip.tsx          Offerings cards (id="menu")
  AtmosphereGallery.tsx  5-photo editorial grid + keyboard-accessible lightbox
  Reviews.tsx            Dual-row infinite marquee (desktop) / snap-scroll row (mobile)
  Locations.tsx          6 branch cards, unified map, contacts strip
  MapView.tsx            Leaflet map (client-only, dynamic import), pins, popups, flyTo
  Footer.tsx             Deep forest footer
  FloatingOrderButton.tsx  Fixed circular "Order Now" button
lib/
  data.ts             Links, palette, branches, phones, photos
  i18n/               types.ts (Dict), en.ts, ru.ts, uz.ts, index.ts (getDict, format, LANG_*)
public/
  logo/               Brand SVGs (dark / light / badge)
  images/atmosphere/  Gallery photos
```

## Editing content

- **Copy / translations:** `lib/i18n/en.ts`, `ru.ts`, `uz.ts` all implement the `Dict` interface from `lib/i18n/types.ts`. Add a key to the interface and to all three dictionaries.
- **Branches, phones, photos, outbound links:** `lib/data.ts`.
- **Colors:** `@theme` tokens in `app/globals.css` (`--color-matcha`, `--color-forest`, `--color-sage`, `--color-cream`, `--color-berry`, …).
- **Language persistence:** stored in `localStorage` under `mc-lang`; English is the default. `document.documentElement.lang` follows the active language.

## Notes

- Branch click → map `flyTo` (zoom 16) + popup; the map scrolls into view when it is off-screen or under the fixed navbar.
- External links (Yandex Eats, Instagram, Yandex Maps) open in a new tab with `rel="noopener noreferrer"`.
- `prefers-reduced-motion` disables marquee/spin/reveal animation.
- Original package assets (`logo/`, `atmosphere_photos/`, prompt file) are kept untouched alongside the processed copies in `public/`.
