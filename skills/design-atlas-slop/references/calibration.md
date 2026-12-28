# Calibration

How the mechanical layer is tuned, so later changes can be checked with the same method. Scores describe one capture on one date, never a company.

## Contents

- [Method](#method)
- [Current run](#current-run)
- [What the run says](#what-the-run-says)
- [Candidates rejected](#candidates-rejected)
- [Earlier runs](#earlier-runs)

## Method

`scripts/calibrate.mjs` captures every page in [calibration-set.json](calibration-set.json), scores it and counts hits per signal. Three sets, all public landing or home pages, no product screens:

- **Designed, core:** eleven sites widely cited for their design.
- **Designed, atlas:** 25 atlas websites drawn with `query.mjs --type website --min-verdict useful --seed "slop-calibration 2026-12-21" --sample 25`.
- **Builder:** 50 pages published straight from AI builders (16 Lovable, 13 Bolt, 12 v0, 5 Base44, 4 Replit), each with a builder marker in its HTML. When a page loses its marker, replace it with another that has one and note the swap.

Precision is the builder rate over both rates, so set sizes don't skew it. Keep a new signal only when it widens the gap without raising a designed site, lower one whose precision falls under 0.5, and don't set a weight from fewer than five hits. After a change to the facts in `shot.mjs`, capture again; scoring old captures again isn't enough.

## Current run

2026-12-28, catalogue 2026-12-28, after `shot.mjs` stopped calling left-aligned heroes centred and started drawing WebGL. 84 of 86 pages captured; grimdarkmagazine.com and ai-convo.replit.app gave no usable facts.

| Set | Pages | Mean score | High confidence |
|---|---|---|---|
| Designed, core | 11 | 21 | 1 |
| Designed, atlas | 24 | 26 | 7 |
| Builder | 49 | 44 | 32 |

Designed pages ranged from 0 to 56 and builder pages from 6 to 73.

| Signal | Designed (35) | Builder (49) | Precision |
|---|---|---|---|
| `round-stats` | 1 (3%) | 0 (0%) | 0.00 |
| `warm-editorial-palette` | 1 (3%) | 0 (0%) | 0.00 |
| `fake-proof` | 1 (3%) | 0 (0%) | 0.00 |
| `equal-icon-cards` | 7 (20%) | 5 (10%) | 0.34 |
| `shadow-everywhere` | 7 (20%) | 5 (10%) | 0.34 |
| `infinite-motion` | 13 (37%) | 11 (22%) | 0.38 |
| `staccato` | 2 (6%) | 2 (4%) | 0.42 |
| `glass-everywhere` | 8 (23%) | 9 (18%) | 0.45 |
| `generic-cta` | 4 (11%) | 5 (10%) | 0.47 |
| `emoji-icons` | 3 (9%) | 4 (8%) | 0.49 |
| `scroll-reveal-everywhere` | 4 (11%) | 6 (12%) | 0.52 |
| `square-and-flat` (notice) | 2 (6%) | 3 (6%) | 0.52 |
| `centred-hero-two-ctas` | 12 (34%) | 21 (43%) | 0.56 |
| `buzzwords` | 6 (17%) | 11 (22%) | 0.57 |
| `em-dash-density` | 5 (14%) | 10 (20%) | 0.59 |
| `title-case-headings` | 4 (11%) | 8 (16%) | 0.59 |
| `rounded-everything` | 9 (26%) | 20 (41%) | 0.61 |
| `transition-all` | 10 (29%) | 27 (55%) | 0.66 |
| `stock-accent` | 2 (6%) | 6 (12%) | 0.68 |
| `neon-on-dark` | 2 (6%) | 7 (14%) | 0.71 |
| `mixed-greys` | 2 (6%) | 7 (14%) | 0.71 |
| `dead-links` | 2 (6%) | 8 (16%) | 0.74 |
| `gradient-text` | 4 (11%) | 19 (39%) | 0.77 |
| `default-font` | 6 (17%) | 31 (63%) | 0.79 |
| `pill-above-h1` | 3 (9%) | 17 (35%) | 0.80 |
| `missing-social-card` | 3 (9%) | 23 (47%) | 0.85 |
| `default-metadata` | 0 (0%) | 16 (33%) | 1.00 |
| `editorial-default-pairing` | 0 (0%) | 9 (18%) | 1.00 |
| `stock-photos` | 0 (0%) | 5 (10%) | 1.00 |
| `violet-blue-gradient` | 0 (0%) | 4 (8%) | 1.00 |
| `eyebrow-everywhere` | 0 (0%) | 5 (10%) | 1.00 |
| `dark-acid-accent` | 0 (0%) | 1 (2%) | 1.00 |
| `stock-sections` | 0 (0%) | 3 (6%) | 1.00 |
| `stock-icon-set` | 0 (0%) | 5 (10%) | 1.00 |

Signals that fired on neither set (`leftovers`, `placeholder-images`, `generated-imagery`, `not-x-but-y`) stay because each is a direct leftover or phrase, covered by tests.

## What the run says

- **The ranges overlap from 6 to 56.** The scan finds tells; it can't tell a designed page from a generated one by itself. High confidence still falls on 8 of 35 designed pages.
- **The old defaults are still the common ones.** `default-font` fires on 63% of builder pages and `centred-hero-two-ctas` on 43%, down from 66% because left-aligned heroes no longer count. The display serif over a grotesk shows on 18%. Cream with rust (`warm-editorial-palette`) hit no builder page and one designed page, so its weight is a guess.
- **Weak signals.** Everything under 0.5 weighs 1, the minimum, except `warm-editorial-palette`, `fake-proof` and `staccato`, which have too few hits to judge. A lone hit from any of them is weak evidence.
- **`dark-acid-accent` rests on one page.** It hit no designed site, so it stays at the minimum weight until another run says more.
- **Flat is not a sign of a generated page.** Fewer than 2% raised boxes showed on 8 of 35 designed pages and 4 of 49 builder pages (precision 0.26). Square corners plus no depth showed on 2 and 3, a tie, so `square-and-flat` is a notice without points.
- **Known tilt.** The atlas set leans toward expressive portfolios and game sites, where endless motion and glass are deliberate. The builder set leans toward developer projects linked from GitHub.

## Candidates rejected

| Candidate | Why |
|---|---|
| `accent-sprawl` (five or more accent hues) | Never fired; at four hues it hit Basecamp |
| `arrow-everywhere` (ten or more controls with an arrow) | Fired on GitHub, Linear, Notion and Stripe and on no builder page |
| `split-colour-headline` | Fired on three designed and three builder pages |
| "Trusted by" wall with unlinked logos | Fired on Figma and Raycast as often as on builder pages |
| `square-and-flat` as a scored signal | It fired on 2 designed and 3 builder pages; kept as a notice |
| Fewer than 20 settled reveal styles | Fired on Stripe and Figma |

`arrow_controls` and `split_colour_headings` stay in the capture for the jury to read.

## Earlier runs

The 2026-12-21 run on the same set captured 85 pages and gave means of 23, 26 and 45.

Three smaller runs on 12 to 14 pages a side came first. They led to a weight of 1 for a centred hero with two actions, which good sites use too, to reading `oklch()` and `oklab()` colours, and to the metadata, dead-link and scroll-reveal signals. The 86-page run lowered `equal-icon-cards` and `emoji-icons` from 2 to 1. An A/B pair from one brief scored 34 for a plain prompt and 14 for a studio build, with three jurors each.
