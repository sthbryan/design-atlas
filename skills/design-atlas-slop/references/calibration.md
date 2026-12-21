# Calibration

How the mechanical layer was tuned, so later changes can be checked against the same method. Scores describe one capture on one date, not a company.

## Method

1. Two sets of public landing pages captured with `scripts/shot.mjs --both --full --facts`: twelve sites widely cited for their design, and twelve pages published straight from AI site builders with the builder's default title still in place.
2. Every saved capture scored with `scripts/slop.mjs --from`. A change to `signals.json` or a detector is kept only when it widens the gap between the two sets without raising the score of any designed site. The first run kept every designed site at 45 or below; the second run's designed range reached 53 before any new signal, so the ceiling is now "no designed site rises", not a fixed number.
3. An A/B pair built from the same brief (a plain prompt, and the same prompt following design-atlas-studio) scored by both layers, with three blind jurors per version.

## Result at catalogue 2026-12-21

| Set | Mechanical mean | Range |
|---|---|---|
| Designed sites | 15 | 0 to 43 |
| Builder output | 41 | 17 to 75 |

A/B pair: plain prompt 27 mechanical, jury 30 to 38, final 34. Studio build 0 mechanical, jury 22 to 27, final 14. All six jurors flagged the same two gaps in both versions: every section opening with the same heading-and-grey-paragraph split, and no picture of the real product or place.

## Result at catalogue 2026-12-21, second run

Twenty-four fresh captures: twelve designed sites (Stripe, Linear, Vercel, Apple, Figma, Notion, Raycast, Arc, Are.na, GitHub, Basecamp, the Design Atlas website) and the same twelve builder pages.

| Set | Before the new signals | After |
|---|---|---|
| Designed sites | mean 24, 0 to 53 | mean 24, 0 to 53 |
| Builder output | mean 41, 17 to 75 | mean 50, 27 to 83 |

No new signal fired on a designed site. Default metadata fired on nine of twelve builder pages, links to `#` on four, missing social cards on five, placeholder testimonials on two and scripted scroll reveals on one.

Rejected in this run: a "trusted by" logo wall with unlinked logos fired on Figma and Raycast as often as on builder pages, and counting settled `opacity: 1; transform: none` styles below 20 fired on Stripe and Figma. Placeholder, stock and AI-generated images fired on neither set; they stay because each is a direct leftover, covered by tests.

## Third run, 2026-12-21: token drift and section chrome

Five candidate signals, tested on eleven designed sites captured again (this site's capture failed) and fourteen pages published straight from AI builders, each with a builder marker in its HTML (four Lovable, three Bolt, one Bolt on Netlify, three v0, two Base44, one Replit). `shot.mjs --facts` now also records `eyebrows`, `arrow_controls` and `split_colour_headings`.

| Candidate | Designed sites hit | Builder pages hit | Kept |
|---|---|---|---|
| `mixed-greys` (warm and cool tinted greys side by side) | 0 | 2 | Yes |
| `eyebrow-everywhere` (six or more uppercase labels above headings) | 0 | 1 | Yes |
| `accent-sprawl` (five or more accent hue families) | 0 | 0 | No: never fired; at four families it hit Basecamp |
| `arrow-everywhere` (ten or more links and buttons with an arrow) | 4 (GitHub, Linear, Notion, Stripe) | 0 | No: an arrow on links is a house style of good sites too |
| `split-colour-headline` (two or more headings that change colour mid-line) | 3 (Are.na, Linear, Stripe) | 3 | No: no gap |

No designed score changed. The two kept signals add points only to builder pages. The rejected facts stay in the capture for the jury to read.

Confidence (new field: low, medium or high from how many signals fire and across how many categories) separated the sets better than the score: high on six of fourteen builder pages and on one of eleven designed sites (Raycast, 53). Two builder pages scored low (6 and 12): the scan misses builder pages that avoid the listed tells.

Pages used, so the run can be repeated:

- Designed: stripe.com, linear.app, vercel.com, apple.com, figma.com, notion.com, raycast.com, arc.net, are.na, github.com, basecamp.com.
- Builder: second-day.lovable.app, nd-apps.lovable.app, wwwe.lovable.app, thekoda.lovable.app, nove.bolt.host, missionivy.bolt.host, mod-hub-website-npmb.bolt.host, outilsia.netlify.app, v0-void-studio-website.vercel.app, v0-admission-test-platform-ct.vercel.app, v0-comparison.vercel.app, trip-smart-swift.base44.app, mypage.base44.app, again-daily-checklist.replit.app.

Pages change; when one no longer carries its builder marker, replace it with another that does and note the swap.

## What the runs changed

- Current builder output avoids the old tells (Inter, violet gradients) and lands on a newer default: a display serif over a grotesk with mono labels, cream with a rust accent, numbered steps and three price tiers. Signals `editorial-default-pairing`, `warm-editorial-palette` and `stock-sections` cover it.
- Modern CSS reports colours as `oklch()` and `oklab()`; the colour detectors read both.
- A centred hero with two actions is common on designed sites too, so it weighs 1.
- Overlap between 20 and about 55 is expected. The mechanical layer finds tells; the jury decides taste.
