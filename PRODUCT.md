# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** live-show producers and operators who run talk shows, panels, webinars and community streams with remote guests on Zoom. They come here from a link, a search or a product subdomain, and want to know which iamfatness tool fits their show, then go to CoreVideo Pro.
- **Secondary:** OBS users who want Zoom participants as sources (free CoreVideo for OBS plugin); DJs and music teams curious about Resonance; teams with recording archives or recorded calls (SwarmScribe); platform and security buyers evaluating Trustspan.
- All visitors want one thing from the studio page: what each product is, whether it is real and shipping, and who is behind it.

## Product Purpose

iamfatness.us is the front door of a one-person software studio run by John Wallace. It introduces the studio, makes CoreVideo Pro the flagship, lists every product with an honest status, and routes each visitor to the right product site. Success = visitors reach the right product page, and can contact the person behind it.

## Positioning

One independent builder shipping production-grade tools, most of which run on the operator's own machine. The flagship, CoreVideo Pro, is a Windows live-production studio built around Zoom shows. Its four lead pillars (owner ruling, never lead with "native Zoom"):

1. Zoom-first, not Zoom-as-an-input: reflowing tile wall, active-speaker cuts, names to lower thirds, breakout-aware.
2. 16-channel producer intercom inside the Zoom meeting (ZComms, built into Pro).
3. Broadcast-grade sync and a 1080p60 GPU pipeline; stream and record at once.
4. Per-guest ISO recordings on the program clock, plus reliability engineering (per-frame output gate, restart drills).

## Operating Context

Static site served by a Cloudflare Worker (`site-worker.js`, `public/`), deployed on merge to main by GitHub Actions. Product sites live on their own domains/subdomains: corevideo.io (also corevideo.iamfatness.us), resonance.iamfatness.us, swarmscribe.iamfatness.us (in this repo under `sites/swarmscribe`), trustspan.app. Strict CSP: `script-src 'self'`, `font-src 'self'`, no third-party fonts.

## Capabilities and Constraints

Products and verified status (2026-12-19):

| Product | What it is | Status | Link |
|---|---|---|---|
| CoreVideo Pro | Windows live-production studio for Zoom shows | Shipping, v1.5.0 (Windows only; no Mac dates) | https://corevideo.io/pro/ |
| ZComms | 16-channel producer intercom | Part of CoreVideo Pro, not a separate product | https://corevideo.io/zcomms/ |
| CoreVideo Edge | Second Windows machine joining the same Zoom meeting under its own account, feeding Pro over NDI/SRT | Beta (pre-release beta-2026-11-28) | https://github.com/iamfatness/CoreVideoEdge/releases |
| CoreVideo for OBS | Free OBS plugin: Zoom participants as OBS sources | Shipping, v0.1.55 | https://corevideo.io/core-plugin/ |
| Resonance | DJ-style music player prototype: two YouTube decks, crossfader, hot cues, mood-driven EQ guidance, native deck processing experiments | Prototype | https://resonance.iamfatness.us/ |
| SwarmScribe | Transcription for recording archives and recorded calls on hardware you choose | In development | https://swarmscribe.iamfatness.us/ |
| Trustspan | Trust observability: signed proof of recovery for machine identity | Release candidate, v2.0.0-rc.26 | https://trustspan.app/ |

Terminology: "CoreVideo Pro" and "CoreVideo for OBS" (match corevideo.io). Pro sources = NDI, SRT, Zoom and Local (webcams/capture cards, screen, clips).

## Brand Commitments

- Studio name "iamfatness", lowercase. Founder: John Wallace (named publicly; contact wallace.john.w@gmail.com, owner-approved option 2026-12-19).
- Honesty: never claim features, platforms, customers or numbers that are not verified. Release facts only as proof.
- Never lead CoreVideo with "native Zoom".
- Not affiliated with Zoom Video Communications or YouTube/Google (Resonance embeds YouTube): keep the disclaimer.

## Evidence on Hand

- Real CoreVideo Pro screenshot from a live show (owner-supplied 2026-12-19): Studio page with named Zoom guest tile walls on Preview/Program and a producer question on air. Used as the homepage hero (`public/assets/img/corevideo-pro-show.webp`).
- Real Trustspan product shot: `D:\dev\Trustspan\site\product-dashboard.webp`.
- Real SwarmScribe fleet console: `sites/swarmscribe/public/assets/console-fleet.png`.
- No Resonance or Edge screenshot on hand.
- `corevideo-site/site-assets/corevideo-pro-studio.webp` is a generated mockup; never use it as a product shot.
- No customer quotes, logos, user counts or benchmarks. Do not invent any.

## Product Principles

1. Pro leads; everything else is honestly labelled by status.
2. Show the real product, never a mockup.
3. A person stands behind the work and can be reached.
4. Every product name and claim matches its own product site.
