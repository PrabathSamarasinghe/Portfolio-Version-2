# Project Cover Images — Descriptions & Prompts

Use the descriptions below to generate one cover image per project. Save each image in
`apps/web/public/projects/` using the filename in the table, and it will show up on the portfolio
automatically (the `image` paths in `apps/web/src/data/portfolio.ts` already point there).

If an image is missing or fails to load, the card falls back to the built-in gradient placeholder,
so the site never looks broken while you're still generating them.

---

## Global style guide

Keep every cover consistent so the Projects section looks like one set:

- **Aspect ratio:** 16:9 landscape. Export at **1200×675** (or 1280×720 / 1920×1080).
- **Background:** deep navy `#0a192f`, with a slightly lighter panel `#112240` for depth.
- **Primary accent:** teal `#64ffda` (glows, highlights, connecting lines).
- **Look:** modern flat / soft-3D tech illustration, subtle grid lines, gentle glow, cinematic
  lighting, high detail, clean composition.
- **No baked-in text.** AI text renders as garbled glyphs and the card already shows the project
  title next to the image. Ask for "no text, no words, no logos, no watermarks".
- **Safe zones:** the site overlays a category pill in the **top-right** and hover buttons in the
  **bottom-left**. Keep those corners visually calm (no important detail there).
- Each prompt below assumes you prepend something like:
  _"A 16:9 landscape tech illustration, dark navy background, teal accents, modern clean style,
  no text, no logos."_ — then add the project-specific paragraph.

---

## File names

| Project | Save as |
| --- | --- |
| SkySight | `apps/web/public/projects/skysight.png` |
| Tea Factory Management Platform | `apps/web/public/projects/tea-factory.png` |
| Library Management System | `apps/web/public/projects/library-management.png` |
| NextSalesApp | `apps/web/public/projects/nextsalesapp.png` |
| HireLanka | `apps/web/public/projects/hirelanka.png` |
| Spirit11 | `apps/web/public/projects/spirit11.png` |
| DewTea | `apps/web/public/projects/dewtea.png` |
| E-commerce Platform | `apps/web/public/projects/ecommerce-platform.png` |

Using `.jpg` or `.svg` instead? Just update the matching `image` field in
`apps/web/src/data/portfolio.ts` to the same name with the new extension.

---

## 1. SkySight — AI pedestrian detection

**Tagline:** Seeing people when the weather says no.

**Image description / prompt:**
Aerial drone's-eye view over a misty forest road at dusk, a semi-transparent computer-vision
overlay drawing glowing teal bounding boxes around tiny human figures on the road. Faint
thermal-infrared heatmap blended into the scene, radar rings and crosshair HUD elements, rain and
fog atmosphere, low-light cinematic mood. Cyan (`#38bdf8`) and teal accents over deep navy.

**Must include:** drone viewpoint, bounding boxes around people, fog/low-light, thermal overlay,
HUD lines.

---

## 2. Tea Factory Management Platform — microservices

**Tagline:** Ten services, one leaf-to-ledger platform.

**Image description / prompt:**
Isometric cutaway of a modern tea-leaf factory run by software: a lorry unloading green leaves at a
weighing station, a worker passing a face-recognition attendance gate, conveyor belts, and floating
holographic microservice nodes connected by glowing lines to a central API-gateway hub. Hints of a
double-entry ledger and inventory shelves. Emerald green (`#34d399`) and teal accents over deep navy.

**Must include:** tea leaves, weighing scale, face-scan gate, connected service nodes, ledger motif.

---

## 3. Library Management System — micro-frontends

**Tagline:** Four apps, one seamless library.

**Image description / prompt:**
Isometric composition of four floating UI panels — admin, librarian, member, and a secure login —
arranged around a central API-gateway hub connected by glowing network lines. Bookshelves and stacked
books, a key/lock and shield motif for authentication, abstract data streams between panels. Indigo
(`#818cf8`) and violet accents over deep navy.

**Must include:** four distinct floating panels, central hub, books, login/shield motif, links.

---

## 4. NextSalesApp — business & sales management

**Tagline:** Invoices, stock and sales in one dashboard.

**Image description / prompt:**
A sleek 3D business dashboard floating in space: crisp PDF invoice documents, rising bar and line
charts, customer profile cards, stacked inventory boxes with a glowing low-stock warning badge, and a
paper-plane email notification taking off. Warm amber (`#fbbf24`) and gold accents over deep navy.

**Must include:** invoice, charts trending up, inventory boxes, low-stock alert, email/paper plane.

---

## 5. HireLanka — vehicle booking platform

**Tagline:** Book the right vehicle, anywhere on the map.

**Image description / prompt:**
A stylized dark map with a glowing dashed route connecting a pickup pin to a drop-off pin, a modern
car/van icon travelling the route. Floating booking cards, a calendar, and an admin analytics gauge
with a small chart. Cyan (`#22d3ee`) and teal accents over deep navy.

**Must include:** map, route line, pickup/drop-off pins, vehicle, booking card, analytics gauge.

---

## 6. Spirit11 — cricket player auction

**Tagline:** Bid, build, and manage your dream XI.

**Image description / prompt:**
A digital cricket-player auction arena: silhouettes of bidders raising paddles toward a central
auction podium displaying player cards and bid amounts as abstract glowing shapes. A friendly
chatbot bubble floats nearby, with an admin control panel to one side. Energetic magenta/pink
(`#f472b6`) and purple accents over deep navy.

**Must include:** auction podium, raised bid paddles, player cards, chatbot bubble, admin panel.

---

## 7. DewTea — tea e-commerce

**Tagline:** From Ceylon leaf to your doorstep.

**Image description / prompt:**
A premium tea storefront scene in soft 3D: floating product cards showing elegant tea tins (Earl
Grey, jasmine, matcha), a shopping cart with loose tea leaves, wishlist hearts, an order-tracking
timeline, and email notification envelopes drifting by. Fresh green (`#4ade80`) and teal accents over
deep navy, calm and elegant.

**Must include:** tea tins, shopping cart with leaves, wishlist hearts, order timeline, emails.

---

## 8. E-commerce Platform — cart & checkout

**Tagline:** A purchase experience that just works.

**Image description / prompt:**
A modern e-commerce checkout flow in soft 3D: a product grid with laptops and phones, a shopping
cart summary panel, a secure payment card with a shield/lock, and a bold order-confirmation
checkmark. Connected steps showing product → cart → checkout. Violet (`#a78bfa`) and purple accents
over deep navy.

**Must include:** product grid, cart summary, payment card, security shield, confirmation check.

---

## Adding the images

1. Generate the image at 16:9 (ideally 1200×675 or 1280×720).
2. Save it into `apps/web/public/projects/` using the filename from the table above.
3. Run `npm run dev` in `apps/web` and open the Projects section. If the image is there it appears
   immediately; if not, the gradient fallback shows instead.

To use a different filename or extension, update the corresponding `image` value in
`apps/web/src/data/portfolio.ts`.

### Tips for better results

- Generate all eight in the same session / with the same style prompt for a cohesive set.
- Prefer prompts that describe **objects and mood** over text; avoid asking for UI labels or code.
- If a result is too busy, add "minimalist, clean negative space, single focal subject" to the prompt.
- Keep the navy background consistent; only change the secondary accent per project.
