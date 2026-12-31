# Active Virtual — corrected website pack (for approval, NOT published)

This folder contains the complete corrected Active Virtual website, assembled for
Cindy and her creative partner to review. **Nothing here has been published.**
The live website has not been overwritten or changed in any way.

## What is inside

- `index.html` — the complete page (references the files below with relative paths)
- `css/styles.css` — all styling (charcoal `#101113` / lime `#c6f36a` / cream `#f4f1e9`)
- `js/main.js` — currency toggle, pricing tabs, enquiry context, mobile menu, marquee touch-pause
- `assets/images/` — the four approved talent portraits (Fiona, Nene, Mark, Lawson)
  and four poster frames extracted from the actual films
- `assets/videos/` — the four completed Selected Work films, web-optimised:
  - `nene-fashion-ugc.mp4` — 0:18, 480×854
  - `fiona-beauty-ugc.mp4` — 0:30, 720×1280
  - `mark-mutant-ears.mp4` — 0:30, 720×1280
  - `multi-model-fashion-campaign.mp4` — 0:48, 720×1280 (Cindy's uploaded
    five-woman fashion campaign, brand ending kept; transcoded from her 64MB MOV)

Open `index.html` through any static server (for example `python3 -m http.server`
in this folder) to view it exactly as it would deploy.

## Final changes in this version

- Full agency identity preserved: Virtual Influencer and AI Creative Agency,
  "Virtual talent. Real brand impact.", four distinct services.
- All four final talent portraits displayed; no fixed-voice claim.
- Each completed video appears exactly once, in Selected Work only, in 9:16
  portrait with a poster from the film itself. The wrong earlier fashion video
  is gone; Cindy's correct 48-second multi-model campaign is in.
- Independent studio demonstrations and the Mutant Ears concept project are
  labelled as such, clearly distinguished from commissioned client work.
  No invented testimonials, partnerships or results.
- Approved fixed catalogue pricing with NGN default and NGN/USD toggle:
  UGC ₦30,000/$20 – ₦75,000/$50; cinematic ₦100,000/$70 – ₦225,000/$150 by
  duration and concept type; complex productions by custom quotation.
- WhatsApp (+234 813 483 5633), email (hello.activevirtual@gmail.com),
  Instagram (@faithyusuf.ai) and the Google review form are wired throughout.
  Enquiry buttons carry the selected service, talent, duration, cinematic
  concept type and displayed price into the WhatsApp/email message.
- Moving headline under the hero; pauses on hover/touch and stops under
  reduced-motion settings.
- Slim "Preview for Cindy's approval — not live yet" banner retained until
  deployment is approved. Remove that one banner line when publishing.

## Verification performed (31 Dec 2026)

- Space preview inspected in a fresh browser (desktop + mobile): 0px mobile
  overflow, no console errors, no broken images; USD toggle, cinematic tab and
  an enquiry click driven and screenshot-checked with context carried through.
- All 13 catalogue price pairs checked exactly against Cindy's approved list.
- Pack served locally: all 14 local references (CSS, JS, 8 images, 4 videos)
  returned HTTP 200 with correct content types.
- Videos: ffprobe confirms H.264 + AAC, portrait, faststart (moov before mdat);
  each file fully decoded end-to-end without error. Posters checked visually
  and by brightness (none black).
- Enquiry message builder unit-tested in Node (WhatsApp + email URLs carry
  service, talent, duration, concept and price).
- Honest limit: native press-play with sound on Cindy's phone, and completing
  the external WhatsApp/Instagram/review handoffs, still need her tap-through;
  they cannot complete inside the audit sandbox. Nothing was sent to anyone.

## Deployment notes — approval and backup still required

1. Cindy and her creative partner approve this exact version first.
2. Connect GitHub and back up the existing live website source before any change.
3. Only then deploy these files to GitHub Pages, removing the preview banner,
   and read back the published site to verify.
