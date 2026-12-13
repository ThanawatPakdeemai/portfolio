---
name: Thanawat Pakdeemai Portfolio
description: A frontend developer's work, posted as a Thai construction-site project board.
colors:
  asphalt: "#0b0b0a"
  enamel: "#161614"
  enamel-raised: "#22211d"
  steel: "#3a3830"
  steel-light: "#5c584b"
  safety: "#f2c200"
  safety-hot: "#ffd21f"
  amber: "#d8a422"
  paint: "#f4f1e6"
  paint-dim: "#b4ae9c"
  tar: "#0f0e0c"
  signal-error: "#ff7a59"
  signal-error-text: "#ff9c80"
typography:
  display:
    fontFamily: "Big Shoulders Stencil, Arial Narrow, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "0.02em"
  headline:
    fontFamily: "Big Shoulders Stencil, Arial Narrow, sans-serif"
    fontSize: "2.4rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.03em"
  title:
    fontFamily: "Big Shoulders Stencil, Arial Narrow, sans-serif"
    fontSize: "2.2rem"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "0.02em"
  body:
    fontFamily: "Sarabun, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Sarabun, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1rem
    letterSpacing: "0.12em"
  plate:
    fontFamily: "Big Shoulders Stencil, Arial Narrow, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    letterSpacing: "0.06em"
  tag:
    fontFamily: "Big Shoulders Stencil, Arial Narrow, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.04em"
rounded:
  board: "2px"
  dot: "9999px"
spacing:
  seam: "6px"
  row: "10px"
  stack: "20px"
  board-gap: "40px"
  board-pad: "20px"
  board-pad-wide: "28px"
  panel-pad-wide: "32px"
components:
  plate:
    backgroundColor: "{colors.safety}"
    textColor: "{colors.tar}"
    typography: "{typography.plate}"
    rounded: "{rounded.board}"
    padding: "0 24px"
    height: "48px"
  plate-hover:
    backgroundColor: "{colors.safety-hot}"
  tab-plate:
    backgroundColor: "{colors.enamel-raised}"
    textColor: "{colors.paint-dim}"
    rounded: "{rounded.board}"
    height: "44px"
  tab-plate-active:
    backgroundColor: "{colors.safety}"
    textColor: "{colors.tar}"
  board:
    backgroundColor: "{colors.enamel}"
    textColor: "{colors.paint}"
    rounded: "{rounded.board}"
    padding: "{spacing.board-pad}"
  site-board:
    textColor: "{colors.paint}"
    padding: "16px 0 0"
  status:
    backgroundColor: "{colors.safety}"
    textColor: "{colors.tar}"
    typography: "{typography.label}"
    rounded: "{rounded.board}"
    padding: "2px 8px"
  skill:
    backgroundColor: "{colors.enamel-raised}"
    textColor: "{colors.amber}"
    typography: "{typography.tag}"
    rounded: "{rounded.board}"
    padding: "8px 14px"
  input:
    backgroundColor: "{colors.tar}"
    textColor: "{colors.paint}"
    rounded: "{rounded.board}"
    padding: "0 14px"
    height: "48px"
---

# Design System: Thanawat Pakdeemai Portfolio

## Overview

**Creative North Star: "The Site Board"**

Every piece of work is posted the way a Thai construction site posts its project board: a black enamel panel, chevron hazard tape along the top edge, the project name in stencil, then a ruled label/value table giving the period and the scope, with a yellow status tag. The profile is the contractor's licence board; the four tabs are yellow-and-black enamel plates; the contact form is a work request. The board is the unit of the whole system. Only the two outer boards (licence and tab board) carry a frame; the site boards posted inside the tab board are unframed, made only of their tape and their ruled spec rows.

The surface is dark, flat and hard-edged. Depth comes from the tone step between asphalt ground, enamel board and raised enamel, and from 1px steel rules, not from glow or soft cards. Colour works in two warm tiers. Safety yellow signals: the hazard tape, the active tab, the action plates and the status stamps. Amber gold marks: the role line, service icons, Known For titles, skill plates, scope bullets, contact icons and link arrows. Everything else is off-white paint on black. Density is that of a spec sheet: short rows, tabular numerals, wide stencil headings over compact Sarabun text.

The system replaces the earlier dark developer template of rounded, glowing cards; it does not return to it.

**Key Characteristics:**
- Board as the single container: outer boards in enamel with a 1px steel rule and 2px corners; inner site boards are tape plus spec rules, no frame.
- Stencil display face (Big Shoulders Stencil, 800, uppercase) over Sarabun body; site-board labels are bilingual, English over Thai.
- Provenance rows: every board states its facts as ruled label/value rows.
- Two warm tiers only: safety yellow signals, amber gold marks.
- Flat at rest; motion is short, mechanical and switched off under reduced motion.

## Colors

A black-enamel palette with two warm tiers: four tonal steps of warm near-black, a safety-yellow signal, an amber-gold mark, and warm off-white paint for text.

### Primary
- **Safety Yellow** (`safety`): the signal. Hazard tape, active tab plate, status stamps, action plates (Download Resume, Send request, Back to About), the loader bars, the 404 numeral, and interactive states: focus outline, input focus, hover on spec-row links, project names and contact tiles. Text placed on it is always Tar.
- **Hot Safety Yellow** (`safety-hot`): hover state of an action plate only.

### Secondary
- **Amber Gold** (`amber`): the mark. Role line under the name, service icons, Known For titles, skill plates, scope-list bullets, mobile contact icons and link arrows. Amber is used as text or a mark on black, never as a fill behind text.

### Neutral
- **Asphalt** (`asphalt`): page ground.
- **Black Enamel** (`enamel`): the outer boards (licence board, tab board); inner site boards sit directly on it.
- **Raised Enamel** (`enamel-raised`): plates sitting on a board: inactive tabs, skill plates, the mobile contact icon tiles, toasts.
- **Steel** (`steel`): the 1px rule on every board, spec-row seams, tab and skill plate borders.
- **Light Steel** (`steel-light`): the stronger rule for the licence photo, input borders, tab hover border, scrollbar thumb.
- **Enamel Paint** (`paint`): primary text and stencil headings.
- **Dim Paint** (`paint-dim`): spec labels, body copy in descriptions and scope lists, inactive tab text.
- **Tar** (`tar`): text on yellow, input fill, the dark stripe of the hazard tape.

### Signal
- **Error Orange** (`signal-error`, `signal-error-text`): invalid input border and the error message line. Used only for form validation.

### Named Rules
**The Signal And Mark Rule.** Yellow signals, amber marks. Safety yellow is for what is live or actionable: tape, the active tab, action plates, status stamps and interactive states. Amber gold is for secondary marks that identify rather than call: titles, icons, bullets, skill plates, arrows. No third accent hue is introduced. (Error orange exists only on an invalid field.)

**The Black On Yellow Rule.** Anything filled with safety yellow carries Tar text, never white or paint.

## Typography

**Display Font:** Big Shoulders Stencil (with Arial Narrow, sans-serif)
**Body Font:** Sarabun (with system-ui, sans-serif), loaded with Latin and Thai subsets at 400/500/600/700

**Character:** A narrow stencil face sprayed onto enamel, paired with Sarabun, the Thai official-document face. The stencil does the shouting; Sarabun keeps the record.

### Hierarchy
- **Display** (800, 3.25rem mobile to 4.5rem, line-height 0.9, uppercase): the active tab's title at the top of the tab board, sprayed on when the tab changes. The licence-board name uses the same treatment at 2.4rem to 3rem.
- **Headline** (800, 2rem to 2.4rem, line-height 1, 0.03em tracking, uppercase): section titles within a tab (Experience, Education, Skills).
- **Title** (800, 1.75rem to 2.2rem, line-height 0.9, uppercase): the project name on a site board or project board; the "Work request" form title at 2rem.
- **Body** (400, 1rem, line-height 1.625): descriptions and scope lists in Dim Paint, capped at 52-70ch.
- **Label** (600, 0.75rem, 0.12em tracking, uppercase): spec labels, field labels, status tags (bold). On site boards the spec label is bilingual: the English word, then its Thai equivalent on its own line in Sarabun Thai glyphs, normal case and normal tracking (Period / ระยะเวลา, Scope / ขอบเขตงาน, Site / เว็บไซต์).
- **Tag** (700, 1.25rem, line-height 1, 0.04em tracking, uppercase, stencil): skill plates, in Amber Gold.
- **Plate** (800, 1.25rem, 0.06em tracking, uppercase, stencil): text on action plates; tab plates use 0.9rem with no tracking below 400px, 1rem from 400px, and 1.25rem with 0.08em tracking from sm, so four plates always fit one row.

### Named Rules
**The Stencil Is For Names Rule.** Stencil type is used for names, plates and the one lead statement that opens a tab: tab titles, section titles, project names, the person's name, plate and skill labels. Descriptions, scope lines, labels and table values are Sarabun.

**The Tabular Facts Rule.** Spec values and numbers (periods, age, the 404 code) use tabular numerals so dates align down a board.

## Layout

One page shell for all four routes, centred at a maximum of 90rem with 16px side padding (32px from sm). Below xl the licence board stacks above the tab board; from xl (1280px) the grid is a fixed 22rem licence column beside a fluid tab column with a 32px gap, and the licence board sticks 32px from the top.

Inside an outer board, content sits at 20px padding, rising to 28-32px from sm. Inner site boards are unpadded at the sides: tape, then 12-16px down to the title row. Site boards stack 40px apart (project boards: 40px rows, 24px columns), so the tape and white space separate them, not a frame. Plate groups (tabs, skills, mobile contact icons) seam their plates 6px apart, so a row of plates reads as one panel cut into pieces. Tabs are always a four-column grid; skill plates wrap as a flowing row sized to their words; project boards run 1 / 2 / 3 columns at base / md / 2xl.

Spec rows are a two-column grid: a fixed 4.75rem label column and a fluid value column, baseline-aligned, 10px vertical padding, seamed by a 1px steel top rule. A stacked row (used for Scope, whose value is a list) drops the value under its label below sm with an 8px gap, and returns to two columns from sm. On phones the licence board swaps its contact table for a four-up row of 44px icon tiles so the Download Resume plate and contact routes stay in the first viewport.

**The One Grid Rule.** Every site board uses the same internals: tape, title row with status at the right, then ruled spec rows. New content is a new board in that shape, not a new card style.

## Elevation & Depth

Flat. Depth is tonal: asphalt ground, enamel board, raised enamel plate, each one step lighter, edged by a 1px steel rule. The only shadow in the system sits under the yellow action plate, a short dark drop that lifts the flat enamel plate off the board. Project boards lift 3px on hover; nothing else moves in z.

### Shadow Vocabulary
- **Plate drop** (`box-shadow: 0 6px 14px -6px rgb(0 0 0 / 0.8)`): under action plates only.
- **Focus halo** (`box-shadow: 0 0 0 3px rgb(242 194 0 / 0.2)`): around a focused input, with its border turning safety yellow.

### Named Rules
**The Tone Not Glow Rule.** Separation comes from the asphalt / enamel / raised-enamel step, steel rules and tape. Boards carry no shadow and nothing glows.

## Shapes

Hard 2px corners on everything rectangular: boards, plates, tabs, skill plates, inputs, status tags, the licence photo, toasts. The only round form is the 6px dot inside a status stamp. The hazard tape is a 10px band of -45deg stripes, 14px yellow and 14px tar, laid across the full top edge of a board. Scope-list markers are 8px solid amber squares.

**The Hard Corner Rule.** No rectangle rounds past 2px. Round is reserved for the status dot.

## Components

### Plates (buttons)
Flat yellow enamel signs; the only buttons in the system.
- **Shape:** hard corners (2px), 48px tall, 24px side padding, icon and label 10px apart.
- **Primary:** flat Safety Yellow fill, Tar stencil label, plate drop shadow beneath.
- **Hover / Active:** fill shifts to Hot Safety Yellow over 150ms ease-out; pressing nudges it down 1px.
- **Disabled:** 70% opacity with a wait cursor (the sending state of the contact form).
- **Focus:** the global 3px Safety Yellow outline at 3px offset.

### Status Stamp
- **Style:** Safety Yellow fill, Tar text, bold label type, 2px corners, 2px by 8px padding, a 6px Tar dot before the word.
- **Values:** derived from data only: "In progress" when a period runs to present, "Completed" otherwise, "Live" on a shipped project.

### Boards
- **Outer boards** (licence board, tab board): Black Enamel, 1px Steel border, 2px corners, chevron tape across the top, 20px padding rising to 28-32px from sm.
- **Site boards** (resume entries, project boards, the work-request form): no fill, border or padding of their own inside the outer board. They are the tape, the content below it, and the steel spec rules.
- **Shadow Strategy:** none (see Elevation & Depth).

### Spec Rows
The board's table. Label in Dim Paint label type (bilingual English / Thai on site boards), value in Paint with tabular numerals, 1px steel seam above each row. The stacked variant puts the value under the label below sm. When a row is a link, the value turns Safety Yellow on hover.

### Inputs / Fields
- **Style:** Tar fill, Paint text, 1px Light Steel border, 2px corners, 48px tall (textarea 224px, vertical resize), 14px side padding; label above in label type with a 6px gap.
- **Hover:** border to Dim Paint.
- **Focus:** border to Safety Yellow plus the focus halo.
- **Error:** border to Error Orange; a message line in Error Orange text with a warning icon below the field, announced as an alert.

### Navigation (tab plates)
- **Style:** four plates in a 6px-seamed grid below the stencil tab title, 44px tall, Raised Enamel with Steel border and Dim Paint stencil label.
- **Hover:** label to Paint, border to Light Steel.
- **Active:** the current route's plate fills Safety Yellow with Tar label and Yellow border (`aria-current="page"`).
- **Motion:** on tab change the title sprays on left to right (clip reveal plus a 2px blur clearing, 420ms, cubic-bezier(0.16, 1, 0.3, 1)).

### Skill Plates
Stencilled text plates: the skill name in Amber Gold tag type on Raised Enamel, 1px Steel border, 2px corners, 8px by 14px padding, wrapping in a 6px-seamed row. No logos.

### Project Board
An unframed site board: tape, the project screenshot (315:220), then the stencil name with a "Live" status and a bilingual Site spec row ending in an amber arrow. Hover: name to Safety Yellow and the whole board lifts 3px over 200ms.

### Loader
Three 3px Safety Yellow bars, the middle one taller, pulsing in sequence (1s ease-in-out, staggered 0.2s).

## Do's and Don'ts

### Do:
- **Do** post new content as a site board: tape on top, stencil title, status at the right of the title row, then ruled spec rows with bilingual labels.
- **Do** keep every rectangle at 2px corners; frame only the outer boards and plates with a 1px Steel rule.
- **Do** put Tar text on anything filled with Safety Yellow.
- **Do** derive status words from the data (period, live URL); never write a status by hand.
- **Do** use Safety Yellow for what is live or actionable and Amber Gold for identifying marks.
- **Do** honour reduced motion: the global rule collapses every animation and transition to 0.01ms.

### Don't:
- **Don't** bring back rounded, glowing dark cards or soft drop shadows on boards; that is the template this system replaced.
- **Don't** introduce a third accent hue beside Safety Yellow and Amber Gold; error orange stays on invalid fields.
- **Don't** frame a site board inside an outer board; the tape and spec rules are its edge.
- **Don't** set descriptions, scope lines or table values in the stencil face.
- **Don't** add a shadow to anything but an action plate.
