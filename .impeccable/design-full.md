---
name: iamfatness
description: The studio's run-of-show sheet; one segment on air, the rest queued with an honest status.
colors:
  paper: "#f7f8f6"
  paper-2: "#eceeeb"
  ink: "#121416"
  muted: "#474d53"
  rule-soft: "#c3c8cc"
  onair: "#c41d16"
  onair-unlit: "#3b3f43"
  onair-ink: "#ffffff"
typography:
  display:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(56px, 6.6vw, 96px)"
    fontWeight: 850
    lineHeight: 0.86
    letterSpacing: "-0.02em"
    fontVariation: "\"wdth\" 62"
  display-dropped:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(40px, 6vw, 80px)"
    fontWeight: 850
    lineHeight: 0.92
    letterSpacing: "-0.02em"
    fontVariation: "\"wdth\" 62"
  headline:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.01em"
    fontVariation: "\"wdth\" 80"
  headline-compact:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "27px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.01em"
    fontVariation: "\"wdth\" 80"
  wordmark:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "26px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  slate-title:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.25
  lede:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.3
  lede-compact:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.3
  note:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: 1.4
  note-compact:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "\"tnum\" 1"
  cue-line:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.45
  cue-line-compact:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.45
  field-value:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 600
  meta:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    fontVariation: "\"wdth\" 75"
  seg-no:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 800
    fontVariation: "\"wdth\" 75"
  break:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    letterSpacing: "0.06em"
    fontVariation: "\"wdth\" 75"
  label:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    letterSpacing: "0.08em"
    fontVariation: "\"wdth\" 75"
  status:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.06em"
    fontVariation: "\"wdth\" 75"
  cue:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 800
    fontVariation: "\"wdth\" 75"
  caption:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    letterSpacing: "0.04em"
    fontVariation: "\"wdth\" 75"
  take:
    fontFamily: "Archivo, Arial Narrow, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    letterSpacing: "0.01em"
    fontVariation: "\"wdth\" 85"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(16px, 3.4vw, 48px)"
  col-gap: "20px"
  row: "18px"
  on-air-top: "28px"
  on-air-bottom: "36px"
  section: "56px"
components:
  status-filled:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.status}"
    rounded: "{rounded.none}"
    padding: "5px 9px 4px"
  status-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.status}"
    rounded: "{rounded.none}"
    padding: "5px 9px 4px"
  status-dashed:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.status}"
    rounded: "{rounded.none}"
    padding: "5px 9px 4px"
  status-lit:
    backgroundColor: "{colors.onair-ink}"
    textColor: "{colors.onair}"
    typography: "{typography.status}"
    rounded: "{rounded.none}"
    padding: "5px 9px 4px"
  take:
    backgroundColor: "{colors.onair-ink}"
    textColor: "{colors.onair}"
    typography: "{typography.take}"
    rounded: "{rounded.none}"
    padding: "15px 24px 14px"
    height: "52px"
  take-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.onair-ink}"
  take-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.take}"
    rounded: "{rounded.none}"
    padding: "15px 24px 14px"
    height: "52px"
  segment-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "18px 0"
  segment-row-hover:
    backgroundColor: "{colors.paper-2}"
  segment-on-air:
    backgroundColor: "{colors.onair}"
    textColor: "{colors.onair-ink}"
    padding: "28px {spacing.gutter} 36px"
  break-row:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.break}"
    padding: "12px {spacing.gutter}"
  vt-thumb:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.none}"
    width: "168px"
  vt-empty:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    width: "168px"
---

# Design System: iamfatness

## Overview

**Creative North Star: "The Run-of-Show Sheet"**

The page is a producer's rundown for the studio, printed on cool copier-white and ruled in near-black ink. A slate band at the top carries the studio wordmark, a plain one-line title, and the producer, latest release, local time and contact fields. A column-head rule follows (Seg, Status, Item, VT, Format, Version), then one row per product. Exactly one row is on air: segment 01 is a full-bleed red field holding CoreVideo Pro, its cue lines, a real screenshot and the one primary action. Every other row is queued below it in plain ink, labelled with the vocabulary a producer would use (Shipping, Beta, Release candidate, In development, Prototype).

The sheet is a working document, not a marketing surface. Hierarchy comes from rule weight, condensed type width and one lit colour, never from gradients, glow, cards or soft panels. Density stays high and honest: each row tells the reader what the product is, whether it ships, what it runs on and which version is current. The sheet rejects the dark glowing SaaS hero and the row of equal feature cards.

On load the segment 01 row goes on air: the field fades up from unlit graphite to red, and the ON AIR cell lights last. With reduced motion the row is simply lit.

**Key Characteristics:**
- Cool off-white paper, near-black ink, one committed red that belongs to the on-air row.
- Archivo variable throughout, with width (62% to 85%) doing the work other systems give to a second family.
- Tabular figures everywhere: times, segment numbers, versions.
- Square corners and ink rules in three weights; no cards, no radius.
- Status is a typed cell (filled, outlined, dashed, lit), not a coloured pill.
- Rundown furniture is native: slate fields, column heads, cue numbers, BREAK rows, "No VT" placeholders.

## Colors

A two-ink print palette with a single broadcast-tally red.

### Primary
- **On-Air Red** (#c41d16): the lit field of segment 01 and nothing else on the page. The on-air text, cues, rules and primary button inside that field are drawn in Tally White against it.
- **Unlit Graphite** (#3b3f43): the starting colour of the on-air field in the go-on-air animation; never a resting colour.
- **Tally White** (#ffffff): ink inside the red field, and the face of the lit ON AIR cell and the Take button (red text on white). Hairlines inside the red field are Tally White at reduced opacity: `rgba(255,255,255,.85)` for the 2px cue-list top rule, `rgba(255,255,255,.55)` for the 1px rules between cues. These are the only translucent colours on the sheet besides the monitor-drop shadow (`rgba(0,0,0,.6)`).

### Neutral
- **Copier White** (#f7f8f6): the sheet. Also the browser `theme-color`.
- **Hover Grey** (#eceeeb): a queued row under the pointer.
- **Rundown Ink** (#121416): all text, all rules, filled status cells, the BREAK row, VT frames, focus outlines, the text-selection ground (`::selection` is Rundown Ink with Copier White text), and the ground of the studio mark.
- **Pencil Grey** (#474d53): descriptions, field names, dashed status cells, footer text.
- **Soft Rule** (#c3c8cc): the dashed frame of an empty VT cell only.

### Named Rules
**The One Lit Row Rule.** On-air red fills exactly one row of the sheet, the current flagship segment. Queued rows, the BREAK row, the producer's note and the slate's text never carry it; the one standing exception is the tally dot in the 32px studio mark and the favicon, drawn in the same On-Air Red (#c41d16). If a second element on a surface wants red, it is a second on-air segment, and there is only one.

**The Two Inks Rule.** Everything outside the lit row is drawn with Rundown Ink and Pencil Grey on Copier White. Emphasis off-air comes from rule weight, type width and the filled status cell, never from a new hue.

## Typography

**Display, Body and Label Font:** Archivo (variable, weight 100 to 900, width 62% to 125%), self-hosted as latin and latin-ext woff2, falling back to Arial Narrow then Arial. One family carries the whole sheet; the width axis separates roles. Condensed widths read as the rundown's printed furniture; normal width reads as the producer's prose.

### Hierarchy
The ramp runs 12 / 13 / 14 / 15 / 16 / 17 / 19 / 20 / 22 / 26 / 30px plus two fluid display sizes; 27px and 15.5px exist only as compact steps under the 860px and 420px breakpoints.

- **Display** (850, clamp 56px to 96px, line-height 0.86, -0.02em, width 62%): the on-air product name only.
- **Display Dropped** (850, clamp 40px to 80px, line-height 0.92, -0.02em, width 62%): the 404 row title.
- **Headline** (800, 30px, line-height 1.05, -0.01em, width 80%): queued segment titles. **Headline Compact** is the same at 27px under 860px.
- **Wordmark** (800, 26px, line-height 1, -0.02em, normal width): "iamfatness" in the slate.
- **Lede** (600, 22px, line-height 1.3, 30ch measure): the one-line value under the on-air name. **Lede Compact** is 19px under 420px.
- **Note** (500, 22px, line-height 1.4, 46ch measure): the producer's note and its email link (800). **Note Compact** is 19px under 860px; the email drops to 17px under 420px.
- **Take** (800, 20px, 0.01em, width 85%): the primary action.
- **Slate Title** (600, 19px, line-height 1.25, balanced wrap): the plain one-line title in the slate (the page h1 on the home page, a paragraph on the 404).
- **Body** (400, 17px, line-height 1.5, 62ch measure on row descriptions): everything else, including the 404 link row (700).
- **Cue Line** (400, 16px, line-height 1.45): cue text in the on-air row. **Cue Line Compact** is 15.5px under 420px.
- **Field Value** (600, 16px, no wrap): slate field values.
- **Meta** (600, 15px, width 75%): Format and Version cells, the sources line.
- **Seg No** (800, 15px, width 75%): segment numbers.
- **Break** (700, 15px, 0.06em, uppercase, width 75%): the BREAK row. The format note beside Take uses the same size at 0.04em.
- **Cue** (800, 14px, width 75%): cue numbers (01A to 01D); also the Version cell on phones.
- **Status** (800, 13px, 0.06em, uppercase, width 75%): status cells; the producer's-note head uses 13px 800 at 0.08em.
- **Caption** (600, 13px, 0.04em, width 75%): the screenshot caption. Footer text is 13px Pencil Grey at normal width.
- **Label** (700, 12px, 0.08em, uppercase, width 75%): column heads, slate field names, "No VT".

### Named Rules
**The Condensed Means Furniture Rule.** Width 75% plus uppercase tracking is reserved for the sheet's own fields: column heads, slate field names, status, cue numbers, BREAK, format notes, captions. Prose stays at normal width and sentence case.

**The Tabular Figures Rule.** The body sets `font-variant-numeric: tabular-nums`; times, versions and segment numbers align in their columns. Never switch to proportional figures for a number on the sheet.

## Layout

The sheet runs full width with a fluid side gutter (clamp 16px to 48px). Rows share one six-column grid: 64px Seg, 168px Status, flexible Item, 168px VT, 176px Format, 120px Version, with a 20px column gap. Queued rows pad 18px top and bottom; the on-air row breaks out of the gutter to full bleed and pads 28px top, 36px bottom, its body spanning Item to Version as two columns (copy 0.92fr, screenshot 1.08fr, 36px gap). The BREAK row also bleeds full width. The producer's note sits 56px below the last row on a 252px head column.

Breakpoints: at 1180px the Format column drops (five columns: 52px, 150px, flexible, 150px, 120px) and the on-air body stacks to one column. At 860px column heads hide, the live clock field hides, and each row reflows to title, description, then a meta line of segment number, status and version, with the VT below at up to 360px. At 420px the Take button goes full width.

## Elevation & Depth

The sheet is flat. Depth comes from rule weight and the lit field, not shadow.

**Shadow Vocabulary:**
- **Monitor drop** (`0 18px 40px -18px rgba(0,0,0,.6)`): the real product screenshot inside the on-air row, read as a monitor set on the red field. Used once.

### Named Rules
**The Flat Sheet Rule.** Off the on-air row nothing casts a shadow. Separation is a rule line or a background swap (Hover Grey, Rundown Ink BREAK row), never a lift.

## Shapes

All corners are square (0px). Rules come in three weights with fixed meanings: 4px Rundown Ink closes major sheet boundaries (slate bottom, producer's note top), 2px marks structure (column-head rule, status cell borders, VT frames, the 404 row), 1px separates queued segments. The on-air screenshot carries a 3px ink frame. Dashed borders mean "not yet": dashed status cells (In development, Prototype, Dropped) and the Soft Rule dashed frame of an empty VT. The only rounding on the site is the 3px corner of the 32px favicon mark.

## Components

### Status cells
Typed rundown cells that state product status in the sheet's own vocabulary. Square, 2px border, padding 5px 9px 4px, Status type.
- **Filled** (Rundown Ink ground, Copier White text): Shipping.
- **Outline** (transparent, ink border and text): Beta, Release candidate.
- **Dashed** (transparent, Pencil Grey dashed border and text): In development, Prototype, Dropped.
- **Lit** (Tally White ground and border, On-Air Red text): On air, the segment 01 row only. It animates from outline to lit as the tally cue.

### Take (primary action)
The one button the sheet carries, named for the switcher's Take. Square, 2px border, padding 15px 24px 14px, min-height 52px, Take type, no underline.
- **On air:** Tally White ground, On-Air Red text. Hover swaps to Rundown Ink ground with Tally White text (160ms background and colour transition). Focus inside the red row uses a Tally White 3px outline.
- **Ink variant** (404 only): Rundown Ink ground, Copier White text. Hover keeps the colours and adds a 3px underline offset 5px; it never turns red.

### Segment row
The sheet's unit. Six-column grid, 1px ink bottom rule, 18px vertical padding. The product title is a link underlined at rest (1.5px, offset 4px) so it reads as a link without hover. Its `::after` covers the whole row, so the row is one target; hover tints the row Hover Grey and thickens the title underline to 3px; keyboard focus draws a 3px ink outline around the row (offset 2px). Descriptions are Body in Pencil Grey.

### On-air segment (signature)
The full-bleed On-Air Red row for the flagship: segment number, Lit status cell, Display name, Lede, a cue list (cue number column 52px, Tally White rules), a sources line, the Take button with a condensed uppercase format note, and the real product screenshot with a caption. It is the only place the page spends red and the only place a shadow appears.

### VT cell
A 168px, 16:10 thumbnail of a real product capture (CoreVideo Edge routing, the OBS control dock, the Trustspan dashboard, the SwarmScribe console), cropped from the top left inside a 2px ink frame and lazy-loaded. On phones it widens to 100% (max 360px, 200px tall) under the meta line. When no real capture exists (Resonance today) the cell says "No VT" in Label type inside a Soft Rule dashed frame; it is hidden on phones.

### BREAK row
A full-bleed Rundown Ink band with Copier White label type: a 2px outlined "Break" tag followed by the segment group name. It divides the flagship family from the rest of the studio's work.

### Slate
The sheet header, a three-column grid (wordmark, title, fields) aligned to the bottom: the wordmark with the 32px mark, the title as plain Slate Title text with no label above it, and a definition list of fields (Producer, Latest release, Local time, Contact on the home page; Producer and Contact on the 404) with Label names over Field Value text. Closed by a 4px ink rule. The local-time field ticks every second and hides under 860px, where the slate stacks to one column.

### Links and focus
Links inherit ink colour with a 1.5px underline offset 3px, thickening to 3px on hover; no link changes hue on hover. Focus everywhere is a 3px solid outline offset 3px, Rundown Ink on paper and Tally White inside the red row. Selected text is Copier White on Rundown Ink. A skip link (ink ground, paper text) sits above the slate and drops into view on focus.

## Do's and Don'ts

### Do:
- **Do** keep On-Air Red (#c41d16) to the single on-air segment row, its lit status cell and the tally dot in the studio mark and favicon.
- **Do** state product status with a typed status cell (filled, outline, dashed, lit) in rundown words.
- **Do** set sheet furniture (column heads, field names, status, cues) in Archivo at width 75%, uppercase, 0.06em to 0.08em tracking.
- **Do** separate content with ink rules at their fixed weights (4px boundary, 2px structure, 1px segment).
- **Do** keep every corner square (0px).
- **Do** keep tabular figures on for every time, version and segment number.
- **Do** show only real product captures in VT cells; when none exists, use the dashed "No VT" cell.
- **Do** honour reduced motion by showing the on-air row already lit.

### Don't:
- **Don't** add a red link, red hover, red selection or red accent outside the on-air row (the tally dot in the studio mark and favicon is the only exception).
- **Don't** put products in cards, tiles or rounded containers; every product is a row on the sheet.
- **Don't** add shadows beyond the single monitor drop on the on-air screenshot.
- **Don't** introduce a second typeface; vary Archivo's width and weight instead.
- **Don't** colour-code status with hues (green for shipping, amber for beta); use the cell types.
- **Don't** use gradients, glows or a dark hero.
