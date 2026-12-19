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

<!-- impeccable:design-map -->
Name: iamfatness
Colors: primary: onair #c41d16; neutral: paper #f7f8f6; primary: onair-unlit #3b3f43; primary: onair-ink #ffffff; neutral: paper-2 #eceeeb; neutral: ink #121416; neutral: muted #474d53 (+1 more in the sidecar)
Fonts: Archivo (display, display-dropped, headline, headline-compact, wordmark, slate-title, lede, lede-compact, note, note-compact, body, cue-line, cue-line-compact, field-value, meta, seg-no, break, label, status, cue, caption, take)
Type sizes: display clamp(56px, 6.6vw, 96px), display-dropped clamp(40px, 6vw, 80px), headline 30px, headline-compact 27px, wordmark 26px, slate-title 19px, lede 22px, lede-compact 19px, note 22px (+13 more in the frontmatter)
Spacing: gutter clamp(16px, 3.4vw, 48px), col-gap 20px, row 18px, on-air-top 28px, on-air-bottom 36px, section 56px
Radius: none 0px
North Star: "The Run-of-Show Sheet"
Rules:
- The One Lit Row Rule. On-air red fills exactly one row of the sheet, the current flagship segment.
- The Two Inks Rule. Everything outside the lit row is drawn with Rundown Ink and Pencil Grey on Copier White.
- The Condensed Means Furniture Rule. Width 75% plus uppercase tracking is reserved for the sheet's own fields: column heads, slate field names, status, cue numbers, BREAK, format notes, captions.
- The Tabular Figures Rule. The body sets `font-variant-numeric: tabular-nums`; times, versions and segment numbers align in their columns.
- The Flat Sheet Rule. Off the on-air row nothing casts a shadow.
Elevation:
- Monitor drop: 0 18px 40px -18px rgba(0,0,0,.6)
Don't:
- Don't add a red link, red hover, red selection or red accent outside the on-air row (the tally dot in the studio mark and favicon is the only exception).
- Don't put products in cards, tiles or rounded containers; every product is a row on the sheet.
- Don't add shadows beyond the single monitor drop on the on-air screenshot.
- Don't introduce a second typeface; vary Archivo's width and weight instead.
- Don't colour-code status with hues (green for shipping, amber for beta); use the cell types.
- Don't use gradients, glows or a dark hero.
Do:
- Do keep On-Air Red (#c41d16) to the single on-air segment row, its lit status cell and the tally dot in the studio mark and favicon.
- Do state product status with a typed status cell (filled, outline, dashed, lit) in rundown words.
- (+6 more)
Components (17): Status cells, Take (primary action), Segment row, On-air segment (signature), VT cell, BREAK row, Slate, Links and focus, Status Cell: Filled, Status Cell: Outline, Status Cell: Dashed, Status Cell: Lit, Take Button, Take Button: Ink, Segment Row, BREAK Row, VT Cell: Empty
Full: .impeccable/design-full.md (read a section when you need its detail)
