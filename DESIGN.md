---
name: iamfatness
description: The studio behind CoreVideo. Same visual family as corevideo.io; CoreVideo Pro leads, every other tool listed with an honest status.
colors:
  bg: "#111620"
  panel: "#171e2a"
  surface: "#202a38"
  field: "#10151f"
  line: "#354050"
  text: "#f0f3f6"
  body: "#cdd5da"
  muted: "#aebaca"
  accent: "#9ce6bb"
  accent-ink: "#12271d"
  program: "#f4ba66"
  about: "#253a34"
typography:
  display:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(46px, 5.6vw, 84px)"
    fontWeight: 620
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  section:
    fontFamily: "Space Grotesk"
    fontSize: "clamp(32px, 3.8vw, 52px)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Space Grotesk"
    fontSize: "17px"
    lineHeight: 1.6
  data:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "13px"
radius:
  sm: "6px"
  md: "9px"
  lg: "15px"
---

# DESIGN.md: iamfatness.us

## Rule one: match corevideo.io

CoreVideo is the main product, so iamfatness.us is drawn in CoreVideo's visual
family: the same navy ground, mint accent, Space Grotesk and IBM Plex Mono
(self-hosted, copied from corevideo.io), 9px buttons and 15px panels, and the
same header and footer anatomy. The token values in `public/assets/site.css`
mirror `corevideo.io/assets/site-shell.css`; when corevideo.io changes its
tokens, change these too. Do not invent a separate studio palette.

The only own-brand element is the iamfatness mark: CoreVideo's rounded
monitor outline with a mint cell and list lines (a show list), so it reads as
a sibling of the CoreVideo mark without copying it.

## Page structure

1. Sticky header: mark + wordmark, in-page nav (CoreVideo, Other tools, About), outlined "Get CoreVideo Pro".
2. Hero: "Software for people who run the show.", one-line intro from John, mint primary "Get CoreVideo Pro" + secondary. Right: the real Pro Studio screenshot in a framed panel with a caption bar (mint dot, mono version).
3. CoreVideo Pro: section head (title left, summary right), four features in a joined 1px-gap grid, mono release line + link to corevideo.io.
4. CoreVideo family: two screenshot cards (Edge, OBS plugin).
5. Also from the studio: three text tiles (Trustspan, SwarmScribe, Resonance). No screenshots here on purpose; Resonance has no real capture.
6. About panel (dark green `about`, as corevideo.io's start panel) with the email as the primary button.
7. Footer as corevideo.io: wordmark, two link columns, legal line.

## Components

- `.button` / `.button.primary`: 44px min height, 9px radius; primary is mint on `accent-ink`.
- `.shot`: framed screenshot with caption bar; the only shadow on the page.
- `.card` (screenshot top, 16:9 cover, top-anchored) and `.tile` (text only). Titles carry a drawn mint chevron that nudges on hover; border turns `accent-line` on hover.
- `.status` pill: shipping = mint filled dot; beta = amber (`program`) dot; release candidate = hollow dot; prototype / in development = dashed hollow dot.
- `.data`: IBM Plex Mono, tabular figures, only for versions, dates and platform facts.

## Motion

One moment: the hero screenshot settles in (fade, rise, blur clear, 0.9s ease-out). Hover transitions on cards and buttons only. Reduced motion removes both.

## Honesty rules (from PRODUCT.md)

Release facts only; real screenshots only (never `corevideo-pro-studio.webp` from corevideo-site, which is an AI mockup); Pro is Windows-only; do not lead with "native Zoom".
