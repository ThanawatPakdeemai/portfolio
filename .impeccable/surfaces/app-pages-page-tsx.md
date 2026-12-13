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

THESIS: Every piece of work is posted like a Thai construction-site project board: project, client, period, status, with the rendering on top. It refuses the dark dev template of rounded glowing cards.

OWN-WORLD: Asphalt black ground (#0b0b0a), black enamel boards (#161614) with hard 2px corners and a 1px steel rule (#3a3830); safety yellow (#f2c200) as the only warm signal, amber gold (#d8a422) secondary; off-white enamel text (#f4f1e6). Black-yellow chevron tape marks board top edges. Display type is a stencil face; body is Sarabun, the Thai official-document face; data rows are label/value tables with tabular numerals.

STORY: The visitor sees the contractor's licence board (profile), sees each job posted as a site board with real dates and a status, and either takes the resume plate or files a work request (contact).

FIRST VIEWPORT: Left: licence board with photo, stencil name, role, contact table, and Download Resume as a yellow enamel plate. Right: a board with chevron tape on top, the tab title in stencil, the tab plates below it, then the active tab's boards. Download Resume is in the first viewport on desktop and mobile.

FORM: Site Board, grounded list position 3 (assigned, re-roll 1). seed:d946b7c5edf16ecb. Raises: yellow is the only warm colour, reserved for active and status (from nixie counter); every board carries its provenance row, seamed with a rule (from memory quilt); one grid governs every board (from ANSI BBS).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
