---
name: Thanawat Pakdeemai Portfolio
description: A Yaowarat gold-shop counter for a frontend developer's work.
colors:
  lacquer: "#0d0b08"
  counter: "#15110b"
  counter-raised: "#1e180f"
  ink: "#120e07"
  brass: "#8a6a2c"
  brass-light: "#c9a24c"
  brass-deep: "#6e5524"
  gold: "#d4a53a"
  gold-bright: "#f5c84b"
  gold-lit: "#ffd866"
  parchment: "#f3e6c4"
  parchment-dim: "#b9a98a"
  slip-ink-muted: "#5c4a26"
  slip-ink-body: "#3d3220"
  slip-stamp: "#6b4f12"
  error-on-counter: "#f0a08a"
  error-on-slip: "#a3321a"
typography:
  display:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.02em"
  title:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.02em"
  numeral:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "1.65rem"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "\"tnum\" 1"
  body:
    fontFamily: "Bai Jamjuree, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Bai Jamjuree, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: "0.08em"
rounded:
  glass: "2px"
  flap: "3px"
  fitting: "4px"
  case: "6px"
spacing:
  seam: "3px"
  tight: "12px"
  stack: "16px"
  panel: "20px"
  panel-wide: "32px"
  section: "40px"
components:
  button-gold:
    backgroundColor: "{colors.gold-bright}"
    textColor: "{colors.ink}"
    rounded: "{rounded.fitting}"
    padding: "0 20px"
    height: "48px"
  button-gold-hover:
    backgroundColor: "{colors.gold-lit}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.gold-bright}"
    rounded: "{rounded.flap}"
    padding: "0 20px"
    height: "48px"
  tab-cell:
    backgroundColor: "{colors.counter}"
    textColor: "{colors.parchment-dim}"
    rounded: "{rounded.flap}"
    height: "44px"
  tab-cell-active:
    backgroundColor: "{colors.gold-bright}"
    textColor: "{colors.ink}"
  flap:
    backgroundColor: "{colors.counter-raised}"
    textColor: "{colors.gold-bright}"
    typography: "{typography.display}"
    rounded: "{rounded.flap}"
    width: "2.4rem"
    height: "3.4rem"
  rate-cell:
    backgroundColor: "{colors.counter}"
    textColor: "{colors.gold-bright}"
    typography: "{typography.numeral}"
    rounded: "{rounded.flap}"
    padding: "8px 12px"
  tag:
    backgroundColor: "{colors.parchment}"
    textColor: "{colors.ink}"
    rounded: "{rounded.flap}"
    padding: "14px 16px 16px"
  display-tray:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.parchment}"
    rounded: "{rounded.fitting}"
    padding: "10px"
  input:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.parchment}"
    rounded: "{rounded.fitting}"
    padding: "0 14px"
    height: "48px"
  slip:
    backgroundColor: "{colors.parchment}"
    textColor: "{colors.ink}"
    rounded: "{rounded.flap}"
    padding: "28px 32px 24px"
  plaque:
    backgroundColor: "{colors.counter}"
    textColor: "{colors.parchment}"
    rounded: "{rounded.case}"
    padding: "32px"
---

# Design System: Thanawat Pakdeemai Portfolio

## Overview

**Creative North Star: "The Yaowarat Gold Counter"**

The site is a gold shop on Yaowarat Road after dark. A black lacquer counter carries a thin brass rim. A warm lamp hangs over it. The work sits in lit glass display trays, and every piece carries a small paper tag with its specifics. The profile is the shop's license plaque, the section header is a split-flap rate board, and the contact form is a paper receipt slip. Every surface is one of those objects. Nothing is a generic card.

The density is that of a shop counter: compact, framed and tactile. Fittings are rimmed in brass hairlines, and depth comes from real lighting cues: an inner top highlight on glass, a long soft shadow cast downward, a recessed inset on velvet trays. Hierarchy comes from the type scale alone. The condensed display face carries every name, number and heading in uppercase. The body face stays quiet in a dim parchment tone.

The system refuses the dark developer template: rounded charcoal cards with a single neon accent. Gold here is metal and light, never a glow.

**Key Characteristics:**
- Black lacquer surfaces, brass hairline rims, gold only for lit and active states.
- Parchment paper objects (tags, receipt slip) sit on the dark counter as the light-surface counterpoint.
- Condensed uppercase display type for names, headings and numerals; tabular figures on dates and rates.
- Small, machined corners (2-6px). No pills, no soft blobs.
- Lighting-based depth: inner highlights, downward cast shadows, inset trays.

## Colors

A black-and-gold metal palette, with parchment as the only light surface.

### Primary
- **Pure Yellow Gold** (gold-bright): the lit state. Use it for the primary button face, the active tab, flap letters, rate numerals, hover text on links and titles, the focus ring and text selection.
- **Gold Leaf** (gold): resting gold. Use it for icons in the plaque and ledger, resume dates, rate units, the diamond bullets on the resume track and the loader bars.
- **Lamp-Lit Gold** (gold-lit): the primary button's hover face only.

### Secondary
- **Brass Rim** (brass): the 1px rim on every fitting (plaque, counter, inputs, trays), the hairline between tray pieces, the dashed rules on paper, and the scrollbar thumb.
- **Polished Brass** (brass-light): the hover rim on inputs and tabs, the border of the profile photo, and the bright start of the gold rule.
- **Tarnished Brass** (brass-deep): divider rules on the ledger and resume track, and tab borders, always at about 50% alpha. It also forms the inner bevel on the gold button and the inner edge of tags. In source it is written as an `rgb(110 85 36 / a)` literal, not as a theme variable.

### Neutral
- **Black Lacquer** (lacquer): the page background, under one radial warm-gold lamp (gold at 13% alpha) fixed at the top.
- **Counter Wood** (counter): the plaque, counter body, tab cells and rate cells.
- **Raised Counter** (counter-raised): the flap faces, hover fill on plaque rows, and the toast surface.
- **Board Ink** (ink): the rate board, tray pieces, display trays and input wells, plus text on every gold or parchment surface.
- **Parchment** (parchment): primary text on dark surfaces, and the paper of tags and the slip.
- **Dim Parchment** (parchment-dim): body copy, labels and secondary text on dark surfaces.
- **Receipt inks** (slip-ink-muted, slip-ink-body, slip-stamp): brown inks for labels, body text and the stack line on parchment paper.
- **Error inks** (error-on-counter, error-on-slip): a warm coral on dark surfaces and an oxide red on paper. Invalid inputs take the matching border (#e07a5f on dark, #b23a1f on paper).

### Named Rules
**The Lit Gold Rule.** Pure yellow gold means "lit, active or primary". Use it for the one primary action, the current tab, board figures and hover or focus. Resting decoration uses gold leaf or brass, never gold-bright.

**The Brass Rim Rule.** Every dark fitting is closed by a 1px brass line. Its hover state polishes the rim to brass-light or gold, and leaves the fill alone.

**The Gold-Tone Rule.** Third-party brand marks in the skills tray are forced into the palette with a sepia filter: `grayscale(1) sepia(1) saturate(1.8) brightness(1.15)`. No foreign brand color appears on the counter.

## Typography

**Display Font:** Big Shoulders (with Arial Narrow, sans-serif)
**Body Font:** Bai Jamjuree (with system-ui, sans-serif), loaded at 400, 500 and 600

**Character:** Big Shoulders is a tall, condensed signage face, like a rate board or a shop sign. Bai Jamjuree is a squarish Thai-Latin sans that reads like printed counter stock. The pairing keeps the setting local without any decoration.

### Hierarchy
- **Display** (800, 2rem to 2.6rem, 0.95): the owner's name on the plaque, set uppercase. The split-flap title uses the same weight at 1.9rem to 2.6rem, one letter per flap.
- **Headline** (700, 1.75rem to 2rem, 1.25, uppercase): section titles inside the counter ("Known For", "Skills", "Experience").
- **Title** (700, 1.5rem, 1.25): resume employers, ledger service names, project names in display trays, and the slip heading.
- **Numeral** (800, 1.65rem, 1, tabular): rate-board figures. Resume dates also use tabular figures, in the display face at 600, 1.125rem, uppercase, in gold leaf.
- **Body** (400, 1rem, 1.625): descriptions and task lists. Body copy is capped at 60ch and resume tasks at 70ch.
- **Label** (400, 0.75rem, 0.08em, uppercase): field labels, plaque row labels and tray labels. Rate labels are tighter, at 0.7rem and 0.1em.

### Named Rules
**The Scale-Only Hierarchy Rule.** Hierarchy comes from size, weight and the switch between display and body faces. Do not add color fills, badges or boxes to signal importance.

**The Tabular Figure Rule.** Any number a visitor compares, such as rates, years or durations, is set in tabular figures.

## Layout

The layout is one fixed shop plan on every tab. The container is centred, capped at 90rem, with 16px page gutters, rising to 32px from 640px up. From 1280px up the page splits into two columns: a 22rem license plaque on the left, which stays pinned 32px from the top, and the counter on the right. Below 1280px the plaque stacks above the counter, with the photo and name side by side.

The counter opens with the rate board, which is always the first strip. Below it, each tab's content sits at 20px padding, or 32px from 640px up, with 40px between sections and 16px from a section title to its content. Board elements (flaps, tabs, rate cells) share a 3px seam, so they read as one machined panel. Specialty tags run in three columns from 768px. Display trays run one column, then two from 768px, then three from 1536px. The resume track becomes a 14rem date column plus content from 768px.

On phones the plaque's contact list collapses to a row of one-tap icon buttons, which keeps Download Resume in the first viewport.

## Elevation & Depth

Depth is lit, not floated. Every shadow behaves like light over a counter. Dark objects get a long, soft shadow cast downward with a negative spread. Glass gets a thin warm highlight along its top edge. Recessed surfaces, such as the velvet skills tray, get an inner shadow. There are no hard offset shadows and no outer glows, apart from the gold button's faint warm under-light.

### Shadow Vocabulary
- **Counter cast** (`box-shadow: 0 24px 48px -16px rgb(0 0 0 / 0.7)`): the plaque and the counter, the two large fittings.
- **Plaque inlay** (`box-shadow: inset 0 0 0 4px #15110b, inset 0 0 0 5px rgb(168 132 58 / 0.35)`): a second engraved rim inside the plaque's brass border.
- **Glass tray** (`box-shadow: inset 0 1px 0 rgb(245 200 75 / 0.35), 0 18px 30px -18px rgb(0 0 0 / 0.9)`): display trays, paired with a gold gradient that fades from 10% at the top to clear at 30%.
- **Velvet recess** (`box-shadow: inset 0 2px 10px rgb(0 0 0 / 0.8)`): the skills tray.
- **Paper drop** (`box-shadow: 0 20px 40px -20px rgb(0 0 0 / 0.95)`): the receipt slip. Tags use a shorter drop (`0 10px 20px -12px`) plus a 1px tarnished-brass inner edge.
- **Gold bevel** (`box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.45), inset 0 -2px 0 rgb(110 85 36 / 0.45), 0 8px 20px -8px rgb(245 200 75 / 0.45)`): the solid gold button only.
- **Flap hinge** (`box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.06), 0 2px 3px rgb(0 0 0 / 0.6)`): each split-flap, with a 1px black hinge line across its middle.

### Named Rules
**The Lamp Overhead Rule.** Light comes from above. Highlights sit on top edges, and shadows fall downward with a negative spread. Never cast a shadow sideways or upward.

## Shapes

The form language is small, machined corners on rectangular fittings. Glass inside a tray uses 2px. Flaps, tabs, rate cells, tags, the slip and the ink button use 3px. The gold button, inputs, trays, the photo and plaque icons use 4px. The plaque, counter and board top use 6px, which is the largest corner in the system. Borders are 1px brass hairlines. On paper they become dashed brass rules: 1px under a tag's stack line and 2px under the slip header. The rule under the plaque is a 1px brass gradient that fades out to the right. Resume bullets are 6px gold diamonds (squares rotated 45 degrees). The only fully rounded shape is the 3px loader bar.

## Components

### Buttons
Tactile and solid, like a struck gold bar.
- **Shape:** gently squared (4px for gold, 3px for ink), 48px tall, 20px side padding.
- **Primary (gold):** a pure-yellow-gold face with ink text, set in the display face at 700, 1.125rem, uppercase, 0.06em tracking, with an icon before the label. It carries the gold bevel. There is one per view: Download Resume on the plaque, Download PDF on the resume tab.
- **Hover / Active:** the face lightens to lamp-lit gold over 200ms ease-out. On press it sinks 1px. While pending it is disabled at 70% opacity with a wait cursor.
- **Ink:** a board-ink face with gold-bright text, the same type as the primary. It is the submit action on parchment paper, and goes pure black on hover.

### Tags (specialties)
A strict three-row label grid on parchment paper, identical on every tag. The rows are name (display 800, 1.25rem, uppercase), a stack line (0.75rem, 600, 0.06em, uppercase, stamp brown, over a dashed brass rule) and description text (0.875rem, relaxed, body-ink brown). The tag uses 3px corners, 14px/16px padding and the short paper drop.

### Display trays (portfolio)
Each project is a lit glass case: a board-ink tray with a 10px inset, a brass rim, the glass-tray highlight, and a 315:220 image under glass with 2px corners. The tag below is a two-column grid: the title (Title role) and host in dim parchment on the left, and "Open" plus an arrow in gold leaf on the right. On hover the rim turns gold, the tray lifts 3px over 250ms `cubic-bezier(0.16, 1, 0.3, 1)`, the title and Open turn gold-bright, and a warm reflection sweeps across the glass over 700ms.

### Inputs / Fields
- **Style (on the counter):** a 48px board-ink well with a 1px brass rim, 4px corners, parchment text and a dim parchment placeholder at 70%. Labels above use the Label role.
- **Focus:** the rim turns gold-bright, with a 3px gold-bright ring at 18% alpha.
- **Style (on the slip):** a receipt line. It has no fill or corners, only a 1px brass underline. The textarea keeps a full 1px border with 2px corners. On hover or focus the line turns ink, and on focus it gains a 2px ink underline.
- **Error:** an `aria-invalid` border in the surface's error ink, with a warning icon and the message below in the Error ink.

### Navigation (rate board tabs)
The four tabs are a row of board cells: a 4-column grid with a 3px seam, 44px cells on counter wood, a tarnished-brass border, and dim parchment display type at 600, uppercase. On hover the text turns gold-bright and the border polishes. The current page (`aria-current`) fills solid gold-bright with ink text. The layout is the same on mobile; only the type size and tracking tighten.

### Rate board (signature)
The section header is a departures board on board ink with a brass bottom rule. The split-flap title is one flap per letter, with gold-bright extrabold display figures on raised counter and a hinge line across each flap. When the tab changes, the letters cascade left to right through random glyphs at a 45ms tick. On first paint the real word shows straight away, and under reduced motion the cascade is skipped. Beside the title sit rate cells: a label, then a tabular numeral in gold-bright with a gold-leaf unit. Every figure must be real.

### License plaque (signature)
The profile is a brass-rimmed plaque with an inlaid second rim, a photo framed in a double brass ring, the name in Display, and the role in gold leaf (0.875rem, 600, 0.12em, uppercase). Contact rows are a 40px brass-rimmed icon square plus a label and value, in a 2.5rem/1fr grid. On hover a row fills with raised counter and its value turns gold-bright.

### Ledger, ruled track and skills tray
- **Ledger (services):** a gold-leaf icon column (3rem) and content, with rows divided by tarnished-brass rules at 50%.
- **Ruled track (resume):** one continuous list, divided by the same rule. It has a tabular gold date column, the employer in Title, and tasks with gold diamond bullets.
- **Skills tray:** a velvet-recessed grid with 1px brass seams between ink pieces (3, 4 or 6 columns), 40px gold-toned marks and uppercase tray labels.

### Loader
Three 3px gold bars pulse in sequence (1s, staggered by 0.2s), brightening to gold-bright at their peak.

## Do's and Don'ts

### Do:
- **Do** close every dark fitting with a 1px brass rim, and polish the rim (not the fill) on hover.
- **Do** keep gold-bright for lit, active and primary states, with one solid gold button per view.
- **Do** set names, headings and figures in Big Shoulders, uppercase, with tabular figures for any compared number.
- **Do** use parchment paper (tags, slip) for content the visitor should read as a label or a form, with brown receipt inks and dashed brass rules.
- **Do** cast shadows downward with a negative spread, and put highlights on top edges.
- **Do** tone third-party brand marks to gold with the sepia filter.
- **Do** honor reduced motion: the stylesheet cuts every transition and animation, and the flap cascade is skipped.

### Don't:
- **Don't** use rounded charcoal cards with a neon accent. That is the dev template this world replaces.
- **Don't** go past a 6px corner radius, or use pills outside the loader bars.
- **Don't** introduce hues outside black, gold, brass and parchment. Error inks are the only exception.
- **Don't** use hard offset shadows, outer glows or sideways light.
- **Don't** invent rate-board figures. Every number on the board must be backed by real content.
