# Calibration

How the mechanical layer was tuned, so later changes can be checked against the same method. Scores describe one capture on one date, not a company.

## Contents

- [Method](#method)
- [Result at catalogue 2026-12-21](#result-at-catalogue-2026-12-21)
- [Result at catalogue 2026-12-21, second run](#result-at-catalogue-2026-12-21-second-run)
- [Third run, 2026-12-21: token drift and section chrome](#third-run-2026-12-21-token-drift-and-section-chrome)
- [Fourth run, 2026-12-21: 86 pages and per-signal precision](#fourth-run-2026-12-21-86-pages-and-per-signal-precision)
- [What the runs changed](#what-the-runs-changed)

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

## Fourth run, 2026-12-21: 86 pages and per-signal precision

The page lists now live in [calibration-set.json](calibration-set.json) and `scripts/calibrate.mjs` repeats the run. Three sets: the eleven designed sites above, 25 atlas websites drawn with `query.mjs --type website --min-verdict useful --seed "slop-calibration 2026-12-21" --sample 25`, and 50 builder pages (16 Lovable, 13 Bolt, 12 v0, 5 Base44, 4 Replit), each with a builder marker in its HTML. All 86 were captured.

| Set | Pages | Mean score | High confidence |
|---|---|---|---|
| Designed, core | 11 | 24 | 1 |
| Designed, atlas | 25 | 27 | 6 |
| Builder | 50 | 45 | 31 |

Hits per signal, with the share of each set's pages and precision (builder rate over both rates, so set sizes don't skew it):

| Signal | Designed (36) | Builder (50) | Precision |
|---|---|---|---|
| `round-stats` | 1 (3%) | 0 (0%) | 0.00 |
| `warm-editorial-palette` | 1 (3%) | 0 (0%) | 0.00 |
| `fake-proof` | 1 (3%) | 0 (0%) | 0.00 |
| `shadow-everywhere` | 9 (25%) | 6 (12%) | 0.32 |
| `equal-icon-cards` | 7 (19%) | 5 (10%) | 0.34 |
| `emoji-icons` | 5 (14%) | 4 (8%) | 0.37 |
| `infinite-motion` | 13 (36%) | 11 (22%) | 0.38 |
| `staccato` | 2 (6%) | 2 (4%) | 0.42 |
| `glass-everywhere` | 8 (22%) | 9 (18%) | 0.45 |
| `generic-cta` | 4 (11%) | 5 (10%) | 0.47 |
| `title-case-headings` | 6 (17%) | 8 (16%) | 0.49 |
| `rounded-everything` | 12 (33%) | 20 (40%) | 0.55 |
| `em-dash-density` | 6 (17%) | 10 (20%) | 0.55 |
| `buzzwords` | 6 (17%) | 11 (22%) | 0.57 |
| `scroll-reveal-everywhere` | 3 (8%) | 6 (12%) | 0.59 |
| `centred-hero-two-ctas` | 15 (42%) | 33 (66%) | 0.61 |
| `transition-all` | 11 (31%) | 27 (54%) | 0.64 |
| `stock-accent` | 2 (6%) | 6 (12%) | 0.68 |
| `default-font` | 8 (22%) | 32 (64%) | 0.74 |
| `dead-links` | 2 (6%) | 8 (16%) | 0.74 |
| `gradient-text` | 4 (11%) | 19 (38%) | 0.77 |
| `missing-social-card` | 4 (11%) | 23 (46%) | 0.81 |
| `pill-above-h1` | 3 (8%) | 18 (36%) | 0.81 |
| `neon-on-dark` | 1 (3%) | 6 (12%) | 0.81 |
| `mixed-greys` | 1 (3%) | 7 (14%) | 0.83 |
| `default-metadata` | 1 (3%) | 16 (32%) | 0.92 |
| `editorial-default-pairing` | 0 (0%) | 9 (18%) | 1.00 |
| `stock-photos` | 0 (0%) | 5 (10%) | 1.00 |
| `violet-blue-gradient` | 0 (0%) | 4 (8%) | 1.00 |
| `eyebrow-everywhere` | 0 (0%) | 5 (10%) | 1.00 |
| `stock-sections` | 0 (0%) | 3 (6%) | 1.00 |
| `stock-icon-set` | 0 (0%) | 5 (10%) | 1.00 |

Changes: `equal-icon-cards` and `emoji-icons` drop from 2 to 1 (precision 0.34 and 0.37 over nine or more hits). That lowered the designed means by one point and left the builder mean unchanged. `shadow-everywhere`, `infinite-motion`, `glass-everywhere`, `generic-cta` and `title-case-headings` are also under 0.5 but already weigh 1, the minimum; treat a lone hit from them as weak evidence. Signals with fewer than five hits in total (`round-stats`, `warm-editorial-palette`, `fake-proof`, `staccato`) were left alone: one or two pages can't set a weight.

Limits: the atlas set leans toward expressive portfolios and game sites, where endless motion and glass are deliberate, which pulls those signals down. The builder set leans toward developer projects linked from GitHub. Several Bolt pages ship under 1 KB of HTML and render from a bundle; they were scored as rendered.

## What the runs changed

- Current builder output avoids the old tells (Inter, violet gradients) and lands on a newer default: a display serif over a grotesk with mono labels, cream with a rust accent, numbered steps and three price tiers. Signals `editorial-default-pairing`, `warm-editorial-palette` and `stock-sections` cover it.
- Modern CSS reports colours as `oklch()` and `oklab()`; the colour detectors read both.
- A centred hero with two actions is common on designed sites too, so it weighs 1.
- Overlap between 20 and about 55 is expected. The mechanical layer finds tells; the jury decides taste.
