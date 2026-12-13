---
name: Thanawat Pakdeemai
description: A black portfolio banner with a 3D portrait, a two-line name and a gold wave.
colors:
  yellow-primary: "#ffcf53"
  role: "#ffc14e"
  rule: "#ffbf40"
  icon: "#ffda77"
  download: "#ffdf90"
  canvas: "#000000"
  text: "#fafafa"
  muted: "#d1d0d0"
  edge: "#2d2c2b"
  ink: "#100c04"
  field: "#080808"
typography:
  display:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "min(4.9vw, 4.7rem)"
    fontWeight: 800
    lineHeight: 0.97
    letterSpacing: "-0.04em"
  role:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "min(2.75vw, 2.65rem)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.028em"
  section:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "clamp(1.5rem, 2.5vw, 2.4rem)"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "-0.02em"
  bio:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "clamp(1rem, 1.25vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "-0.022em"
  label:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
rounded:
  panel: "clamp(1rem, 1.5vw, 1.5rem)"
  tabs: "clamp(0.8rem, 1.3vw, 1.25rem)"
  download: "0.8rem"
  specialty: "clamp(1rem, 1.35vw, 1.3rem)"
  field: "0.75rem"
  pill: "2rem"
spacing:
  grid: "1rem"
  section: "1.25rem"
  skills: "0.625rem"
  panel: "clamp(1.25rem, 2.15vw, 2.0625rem)"
components:
  identity:
    typography: "{typography.display}"
    textColor: "{colors.text}"
  identity-role:
    typography: "{typography.role}"
    textColor: "{colors.role}"
  section-title:
    typography: "{typography.section}"
    textColor: "{colors.text}"
  tabs:
    rounded: "{rounded.tabs}"
    padding: "0 min(1vw, 1rem) 0 0"
  download:
    rounded: "{rounded.download}"
    textColor: "{colors.download}"
    padding: "0 clamp(0.8rem, 1.5vw, 1.5rem)"
  gold-button:
    textColor: "{colors.ink}"
    padding: "0 1.25rem"
  specialty:
    rounded: "{rounded.specialty}"
    padding: "1.05rem 0"
  skill:
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 0.8rem"
  input:
    rounded: "{rounded.field}"
    backgroundColor: "{colors.field}"
    padding: "0.75rem 1rem"
---

# Design System: Thanawat Pakdeemai

## Overview

**Creative North Star: "The Gold Wave"**

Fine strands of gold sweep behind Thanawat’s portrait on the left. His name sits on two lines above his role in the middle of the banner. Four contact links and his age form a column on the right.

A gold underline marks the current page. Short gold rules above the section headings repeat that cue.

**Key characteristics**

- A left-aligned portrait against a continuous wave
- Full-width navigation with an outlined Download CV link
- Thin graphite outlines around dark surfaces

## Colors

### Primary

Use bright gold for contact icons, dates and keyboard focus. The role and rules use warmer golds. Specialty icons and the CV label use paler golds. The send button pairs a gold gradient (#ffdf72 to #d8a132) with dark ink.

### Neutral

Set white headings on black and use muted text for work history details. Graphite outlines the panels.

## Typography

Local variable Montserrat carries the whole page. The name has the heaviest weight. At 700px and below the name scales to 8vw and the role to 4.35vw. The biography heading is slightly larger than other section headings. Use tabular numerals for timeline dates.

## Layout

Center the page at `min(93.125rem, 97%, 100% - 1.5rem)`. The portrait and name occupy 71.4% of the banner, narrowing to 65% at 950px. At 700px and below, wrap the contact list beneath the portrait and name.

The biography takes 31.2% of the About grid beside four specialties in two columns. Leave 1rem between panels. Stack the panels at 1100px and the specialties at 740px. Skills wrap across the full width. Projects start in one column, reach two at 40rem and three at 64rem.

## Elevation & Depth

Subtle diagonal gradients separate panels and cards from the canvas. The wave rises and brightens once over 1.1s when motion preferences allow.

**The Gold Light Rule.** Reserve glow for wave crests, gold rules, specialty icons, timeline dots and actions.

## Shapes

Use a fine border around rounded panels, navigation, cards and fields. Keep skill labels and the send button pill-shaped.

## Components

- **Navigation** keeps four links on the left and Download CV on the right. Page links turn gold on hover. The selected link uses `aria-current="page"` and a 5px underline. At 700px and below, the underline shrinks to 3px and the CV link shows only the icon while retaining its accessible name.
- **Specialties** use a vertical divider between the gold icon and the title and description. **Projects** use top-aligned 16:9 previews and a gold arrow.
- **Contact fields** show gold borders on hover or error. Link each error message to its field. The submit button brightens on hover and dims to 65% while sending.

## Do's and Don'ts

### Do:

- **Do** place a 2.875rem by 5px gold rule above section headings.
- **Do** preserve the 2px gold focus outline and 3px offset.

### Don't:

- **Don't** let the wave cross the face.
- **Don't** apply the send button gradient to navigation or static skill labels.
