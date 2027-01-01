# MATCHA CLUB by Mari Wellness — Complete Website Prompt (Scroll-Telling + Interactive Map + 3 Languages + Animated Reviews)

Act as a Senior Frontend Developer & Creative UI/UX Designer. Build a high-converting, editorial, scroll-telling, **fully responsive (desktop & mobile)** landing page for **"MATCHA CLUB by Mari Wellness"** (`@matchaclub.mari`) in Tashkent, Uzbekistan.

---

## 1. INSPIRATION & CORE CONCEPT
Inspired by a sleek, high-contrast editorial scroll-animation website (like the "Melt Club" cookie concept) where a signature product visually assembles **layer-by-layer on the right side of the viewport** as the user scrolls down through alternating full-bleed color-blocked sections.
For Matcha Club, adapt this into an **Iced Strawberry Matcha Latte** assembling step-by-step in a clear cup on scroll.

---

## 2. BRAND, SOCIAL & DELIVERY DETAILS
- **Brand Name:** MATCHA CLUB (by Mari Wellness)
- **Tagline:** "Matcha, bowls & good energy only"
- **Instagram:** https://www.instagram.com/matchaclub.mari/ (`@matchaclub.mari`, by `@mari.umo` & `@mari.wellness.co`)
- **Yandex Eats Delivery Link (Order Now CTA):** https://eda.yandex.uz/tashkent/r/matcha_club_restaurant?placeSlug=matcha_club_by_mari_wellness
- **Core Offerings:** Iced & Hot Ceremonial Matcha Lattes (Strawberry, Banana, Classic), Healthy Bowls, Breakfasts, Community Events.

---

## 3. COLOR PALETTE (Heavy Emphasis on Instagram Matcha Green Aesthetic)
Matcha Club's Instagram strongly highlights natural greens paired with clean cream/oat tones. Use green as the dominant hero & brand identity color:
- **Signature Matcha Green:** `#5E7F35` (vibrant brand green, primary accent & key section backgrounds)
- **Fresh Ceremonial Green:** `#7A9A45` (bright matcha layer / hover states / active pills)
- **Deep Forest Green:** `#1F3017` (high-contrast dark sections, footer, primary buttons)
- **Soft Sage / Matcha Mist:** `#DDE6CE` (subtle card backgrounds & badges)
- **Cream / Oat Milk:** `#F6F3EB` (clean editorial light sections)
- **Strawberry Berry Accent:** `#C84B63` (used selectively for the strawberry puree scroll section)
- **Typography Colors:** Deep Forest `#1A2414` on light backgrounds; Cream `#F6F3EB` on dark green backgrounds.

---

## 4. TECH STACK & TYPOGRAPHY
- **Stack:** Next.js / React, TypeScript, Tailwind CSS, **Framer Motion** (`useScroll`, `useTransform`, `AnimatePresence` for scroll-linked assembly, language switching, and review animations).
- **Map Library:** Leaflet (`react-leaflet`) or interactive custom embedded map (no API key required for Leaflet + OpenStreetMap / CartoDB Positron styled in muted green/sage tones).
- **Typography:**
  - Massive uppercase display headlines: `Syne`, `Anton`, or `Oswald` (editorial condensed vibe).
  - Clean body text: `Inter` or `DM Sans`.
- **Mobile-First Responsive Design:**
  - On **Desktop**: Sticky right-hand product visual stage + left-hand editorial text panels.
  - On **Mobile**: Stacked cleanly with compact sticky top bar, hamburger menu drawer, touch-friendly language switcher, responsive swipeable review cards, and stacked interactive map + branch list.

---

## 5. MULTI-LANGUAGE SUPPORT (3 Languages — Zero Page Reload)
Include a sleek, pill-style language switcher button in the sticky Navbar (and mobile drawer):
`UZ` | `RUS` | `ENG`
- Clicking a language instantly updates **all** navigation links, hero headlines, scroll sections, menu categories, review cards, map branch labels, CTAs, and footer text smoothly via React state (no page reload).
- Default language: `ENG` (or `UZ`).

---

## 6. HEADER / NAVBAR (Sticky)
- **Left:** Minimalist stacked `MATCHA CLUB` logo.
- **Center:** Navigation links (Menu, Atmosphere, Reviews, Locations) — auto-translated in UZ/RUS/ENG.
- **Right:**
  - Language switcher pill (`ENG / RUS / UZ`).
  - Solid Matcha/Forest Green pill CTA button: **"Order on Yandex Eats"** → links directly to `https://eda.yandex.uz/tashkent/r/matcha_club_restaurant?placeSlug=matcha_club_by_mari_wellness` (`target="_blank"`).

---

## 6A. LOGO & BRAND IDENTITY ASSETS (Included in `logo/` folder)
Use the custom SVG logo files provided in the `logo/` folder of this package — **all strictly matched to the website's Matcha Green & Cream color palette**:
- `logo/matcha_club_logo_dark.svg` — **Primary Navbar & Light Sections (`#F6F3EB` Cream / `#DDE6CE` Soft Sage):** Stacked editorial serif `"MATCHA CLUB"` wordmark in Deep Forest Green (`#1F3017`) with a Signature Matcha Green (`#5E7F35`) divider and `"BY MARI WELLNESS"` subtitle.
- `logo/matcha_club_logo_light.svg` — **Dark Sections & Footer (`#1F3017` Deep Forest / `#5E7F35` Matcha Green):** Inverted stacked wordmark in Cream (`#F6F3EB`) with Soft Sage (`#DDE6CE`) divider and subtitle.
- `logo/matcha_club_logo_badge.svg` — **Circular Stamp / Favicon / Hero Badge:** Round Cream (`#F6F3EB`) badge with Signature Matcha Green (`#5E7F35`) outer ring and dashed Deep Forest (`#1F3017`) inner ring.

**Logo Placement Rules:**
- **Sticky Header:** Render `matcha_club_logo_dark.svg` on light background (automatically swap to `matcha_club_logo_light.svg` when scrolled over dark green sections).
- **Footer:** Render `matcha_club_logo_light.svg` on Deep Forest Green (`#1F3017`).
- **Scroll Finale / Rotating Badge:** Use `matcha_club_logo_badge.svg` as a subtle rotating accent or favicon (`icon.svg`).
- Keep logo aspect ratio intact, crisp vector scaling, and generous whitespace around it.

---

## 7. SCROLL-LINKED PRODUCT ASSEMBLY (6 Full-Bleed Alternating Sections)
1. **Hero Section (`#F6F3EB` Cream):**
   - Badge: `TASHKENT • MATCHA EDITORIAL`
   - Headline: `PURE. GREEN. ENERGY.`
   - Subtext: Ceremonial-grade matcha crafted daily in Tashkent. Smooth, vibrant, and made to elevate your routine.
   - CTAs: `Order on Yandex Eats` (primary green pill) + `Explore Menu` (outlined dark green).
   - Visual: Empty minimalist clear cup with bamboo whisk (`chasen`) & matcha powder spoon accent.
2. **Section 2 (`#1F3017` Deep Forest Green):**
   - Headline: `BERRY AT HEART.`
   - Visual: Fresh red strawberry puree smoothly drops into the cup bottom.
3. **Section 3 (`#C84B63` Berry Rose or `#DDE6CE` Soft Sage):**
   - Headline: `CHILLED TO PERFECTION.`
   - Visual: Crystal-clear ice cubes and silky oat/almond milk pour over the strawberry base.
4. **Section 4 (`#5E7F35` Signature Matcha Green):**
   - Headline: `THE PERFECT WHISK.`
   - Visual: Rich emerald green hand-whisked ceremonial matcha floats cleanly on top.
5. **Section 5 (`#1F3017` Deep Forest Green):**
   - Headline: `SIP THE VIBE.`
   - Visual: Completed tri-layer Iced Strawberry Matcha Latte with `MATCHA CLUB` label & subtle condensation.
6. **Section 6 — Finale (`#F6F3EB` Cream):**
   - Headline: `IMPOSSIBLE TO RESIST.`
   - Visual: Finished cup on a wooden tray with a rotating circular text badge (`GOOD ENERGY ONLY • TASHKENT •`) and CTA to `Find a Branch`.

---

## 8. ATMOSPHERE GALLERY SECTION (Using Provided Photos)
Create a sleek editorial masonry/grid gallery titled **"THE ATMOSPHERE"** showcasing the real cafe interior photos included in the `atmosphere_photos/` folder of this package:
- `atmosphere_01_arched_interior.png` (Bright arched hall, blue botanical mural, plush seating)
- `atmosphere_02_kitchen_counter.png` (Warm lighting, bowls display, fresh fruits)
- `atmosphere_03_marble_table.png` (Minimalist marble table with cane chair & bowl menu)
- `atmosphere_04_copper_lamps.png` (Signature copper pendant lamps over the open counter)
- `atmosphere_05_for_pretty_mind.png` ("for pretty mind" interior corner with greenery)
Add subtle zoom-on-hover (`scale-105`), green-tinted captions, and a lightbox modal when clicked.

---

## 9. ANIMATED REVIEWS SECTION (6–7 Positive Recommending Reviews)
Build a smooth, continuous dual-row **infinite marquee / horizontal scroll-reveal carousel** (with pause-on-hover and Framer Motion spring animations) featuring **7 enthusiastic, authentic reviews** praising Matcha Club and recommending it to others:
1. **Malika R.** — ★★★★★ *"Best iced strawberry matcha in Tashkent! Smooth, never bitter, and the aesthetic at Tashkent City Mall is unmatched. Definitely recommend!"*
2. **Sardor A.** — ★★★★★ *"IT Park branch is my daily morning ritual. Clean energy without coffee jitters, plus their healthy bowls keep me productive all day."*
3. **Kamila T.** — ★★★★★ *"Honestly obsessed with Matcha Club by Mari Wellness. The atmosphere feels like a mini retreat in the city—bring your friends here!"*
4. **Diyor K.** — ★★★★★ *"Fast delivery through Yandex Eats and the matcha arrives cold and perfectly layered every single time. 10/10 would recommend."*
5. **Nodira S.** — ★★★★★ *"I tried the banana matcha latte and a breakfast bowl at Forum BC. Fresh ingredients, friendly staff, and gorgeous green branding."*
6. **Timur B.** — ★★★★★ *"The Food Mall spot stays open until 1 AM, which is a lifesaver. Best late-night matcha and good energy in Tashkent!"*
7. **Alina M.** — ★★★★★ *"Everyone I brought to Matcha Club became a regular. Truly the gold standard for ceremonial matcha in Uzbekistan."*
*(Translate all 7 reviews smoothly when switching between `ENG`, `RUS`, and `UZ`.)*

---

## 10. INTERACTIVE SINGLE MAP & LOCATIONS SECTION (All 6 Branches + Contacts)
Create a split-layout section:
- **Left Column:** Scrollable list of clickable branch cards.
- **Right Column (Sticky on Desktop, Stacked above/below on Mobile):** **ONE unified interactive map** centered on Tashkent. When the user clicks **any** branch card, the map smoothly pans/zooms (`flyTo`) to that branch's marker, highlights the active pin in Signature Matcha Green (`#5E7F35`), and opens a popup with its address, rating, hours, phone, and Yandex Eats / Maps button.

**Exact Branch Data & Contacts:**
1. **Mari Wellness (Flagship)**
   - Address: `Ukchi St 4, Tashkent`
   - Rating: `4.0 ★ (75 reviews)`
   - Hours: `Open until 00:00`
   - Coordinates (approx.): `41.3145, 69.2505`
2. **Matcha Club Tashkent City Mall**
   - Address: `Botir Zokirov ko'chasi 7, 1st floor, Tashkent`
   - Rating: `3.8 ★ (53 reviews)` | Price range: `50–250 тыс. UZS`
   - Hours: `Open until 00:00`
   - Phone: `+998 77 778 77 77`
   - Coordinates (approx.): `41.3168, 69.2535`
3. **Matcha Club Shevchenko**
   - Address: `Taras Shevchenko ko'chasi 36 A, Tashkent`
   - Rating: `3.4 ★ (5 reviews)`
   - Hours: `Open until 23:00`
   - Coordinates (approx.): `41.3005, 69.2775`
4. **Matcha Club IT Park**
   - Address: `Muminov Street 4 (Tepamasjid str. 4), Tashkent`
   - Rating: `5.0 ★ (3 reviews)` | Services: `Dine-in • Takeaway • Delivery`
   - Hours: `Open until 22:00`
   - Phone: `+998 70 111 17 77`
   - Coordinates (approx.): `41.3408, 69.3368`
5. **Matcha Club Forum BC**
   - Address: `Business Center, Sharaf Rashidov Avenue 16A Forum, Tashkent`
   - Hours: `Open until 20:00`
   - Phone: `+998 70 117 77 71`
   - Coordinates (approx.): `41.3210, 69.2740`
6. **Matcha Club Food Mall**
   - Address: `Shakhrisabz proezd 6, Tashkent`
   - Services: `Dine-in • Takeaway • Delivery`
   - Hours: `Open until 01:00`
   - Phone: `+998 70 111 71 71`
   - Coordinates (approx.): `41.3055, 69.2880`

Include a dedicated **"Call Us" / Contacts** card strip displaying the 4 phone numbers styled in a clean green aesthetic (inspired by the brand's retro green rotary phone contacts graphic).

---

## 11. FOOTER
Minimalist **Deep Forest Green (`#1F3017`)** footer featuring:
- `MATCHA CLUB by Mari Wellness` logo & tagline.
- Quick links: Menu, Atmosphere, Reviews, Locations.
- Direct links to **Instagram** (`https://www.instagram.com/matchaclub.mari/`) and **Yandex Eats** (`https://eda.yandex.uz/tashkent/r/matcha_club_restaurant?placeSlug=matcha_club_by_mari_wellness`).
- Floating circular "Order Now" quick-action button in the bottom-right corner on mobile & desktop.
- Copyright © 2027 Matcha Club by Mari Wellness.
