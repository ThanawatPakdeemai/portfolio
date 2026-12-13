---
version: 1
slug: "app-pages-page-tsx"
primary_target: "app/[pages]/page.tsx"
related_targets: ["app/layout.tsx"]
---

# Portfolio home (all four tabs)

Scope: `/`, `/resume`, `/portfolio`, `/contact` (one shared shell). Visitor mode: Experience.
Audience: recruiters and freelance clients, equally. Actions: download resume PDF, send contact message, open live projects.
Constraints: keep 4-tab routes, profile side card, contact form + PDF, black/yellow/gold palette.

## Direction contract

THESIS: The portfolio is a Yaowarat gold-shop counter: the work sits in lit glass display trays, each piece tagged with its specifics. It refuses the dark dev template of rounded cards and a neon accent on charcoal.

OWN-WORLD: Black lacquer counter (#0d0b08 to #1a140c) with a thin bright brass rim; gold leaf (#d4a53a) and pure yellow gold (#f5c84b) for the active and lit states; warm parchment (#f3e6c4) for receipt and tag text. Glass trays get an inner top highlight and a downward shadow. Tags are small rectangular paper-gold labels on a strict grid (name / stack / link). The rate board uses a condensed display face with tabular numerals.

STORY: The visitor sees whose shop this is (license plaque = profile), what the shop is known for (rate board: Web3, AI, Next.js), sees real pieces (trays), then takes the resume or writes a receipt (contact).

FIRST VIEWPORT: Left: the license plaque (photo, name, role, contacts, Download Resume as a solid gold button). Right: a full-width rate board header strip with the tab nav as board rows, then the active tab's content on the counter. The primary action (Download Resume) is visible without scrolling at desktop and mobile.

FORM: Yaowarat Gold Counter, grounded list position 3 (assigned). seed:d946b7c5edf16ecb. Raises: split-flap cascade on the board when tabs change; strict label grid on every tag (from sneaker stacks); experience as one continuous ruled track with tabular dates (from daylight section); hierarchy from type scale alone (from type specimen).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
