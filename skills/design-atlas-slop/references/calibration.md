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

2026-12-21, catalogue 2026-12-21, after `shot.mjs` started recording the page's own background and blending transparent colours. 85 of 86 pages captured; unsiloed.ai timed out.

| Set | Pages | Mean score | High confidence |
|---|---|---|---|
| Designed, core | 11 | 23 | 1 |
| Designed, atlas | 24 | 26 | 6 |
| Builder | 50 | 45 | 32 |

Designed pages ranged from 0 to 56 and builder pages from 6 to 71.

| Signal | Designed (35) | Builder (50) | Precision |
|---|---|---|---|
| `warm-editorial-palette` | 1 (3%) | 0 (0%) | 0.00 |
| `fake-proof` | 1 (3%) | 0 (0%) | 0.00 |
| `shadow-everywhere` | 9 (26%) | 6 (12%) | 0.32 |
| `equal-icon-cards` | 7 (20%) | 5 (10%) | 0.33 |
| `emoji-icons` | 5 (14%) | 4 (8%) | 0.36 |
| `infinite-motion` | 11 (31%) | 11 (22%) | 0.41 |
| `staccato` | 2 (6%) | 2 (4%) | 0.41 |
| `round-stats` | 1 (3%) | 1 (2%) | 0.41 |
| `glass-everywhere` | 8 (23%) | 9 (18%) | 0.44 |
| `generic-cta` | 4 (11%) | 5 (10%) | 0.47 |
| `title-case-headings` | 5 (14%) | 8 (16%) | 0.53 |
| `buzzwords` | 6 (17%) | 11 (22%) | 0.56 |
| `em-dash-density` | 5 (14%) | 10 (20%) | 0.58 |
| `scroll-reveal-everywhere` | 3 (9%) | 6 (12%) | 0.58 |
| `centred-hero-two-ctas` | 15 (43%) | 33 (66%) | 0.61 |
| `rounded-everything` | 9 (26%) | 20 (40%) | 0.61 |
| `transition-all` | 11 (31%) | 27 (54%) | 0.63 |
| `neon-on-dark` | 2 (6%) | 6 (12%) | 0.68 |
| `stock-accent` | 2 (6%) | 7 (14%) | 0.71 |
| `mixed-greys` | 2 (6%) | 7 (14%) | 0.71 |
| `dead-links` | 2 (6%) | 8 (16%) | 0.74 |
| `default-font` | 7 (20%) | 32 (64%) | 0.76 |
| `gradient-text` | 4 (11%) | 19 (38%) | 0.77 |
| `missing-social-card` | 4 (11%) | 23 (46%) | 0.80 |
| `pill-above-h1` | 3 (9%) | 18 (36%) | 0.81 |
| `default-metadata` | 0 (0%) | 16 (32%) | 1.00 |
| `editorial-default-pairing` | 0 (0%) | 9 (18%) | 1.00 |
| `stock-photos` | 0 (0%) | 5 (10%) | 1.00 |
| `violet-blue-gradient` | 0 (0%) | 4 (8%) | 1.00 |
| `eyebrow-everywhere` | 0 (0%) | 5 (10%) | 1.00 |
| `dark-acid-accent` | 0 (0%) | 1 (2%) | 1.00 |
| `stock-sections` | 0 (0%) | 3 (6%) | 1.00 |
| `stock-icon-set` | 0 (0%) | 5 (10%) | 1.00 |

Signals that fired on neither set (`leftovers`, `placeholder-images`, `generated-imagery`, `not-x-but-y`) stay because each is a direct leftover or phrase, covered by tests.

## What the run says

- **The ranges overlap from 6 to 56.** The scan finds tells; it can't tell a designed page from a generated one by itself. High confidence still falls on 7 of 35 designed pages.
- **The old defaults are still the common ones.** `default-font` fires on 64% of builder pages and `centred-hero-two-ctas` on 66%. The display serif over a grotesk shows on 18%. Cream with rust (`warm-editorial-palette`) hit no builder page and one designed page, so its weight is a guess.
- **Weak signals.** Everything under 0.5 weighs 1, the minimum, except `warm-editorial-palette`, `fake-proof` and `staccato`, which have too few hits to judge. A lone hit from any of them is weak evidence.
- **`dark-acid-accent` rests on one page.** It hit no designed site, so it stays at the minimum weight until another run says more.
- **Known tilt.** The atlas set leans toward expressive portfolios and game sites, where endless motion and glass are deliberate. The builder set leans toward developer projects linked from GitHub.

## Candidates rejected

| Candidate | Why |
|---|---|
| `accent-sprawl` (five or more accent hues) | Never fired; at four hues it hit Basecamp |
| `arrow-everywhere` (ten or more controls with an arrow) | Fired on GitHub, Linear, Notion and Stripe and on no builder page |
| `split-colour-headline` | Fired on three designed and three builder pages |
| "Trusted by" wall with unlinked logos | Fired on Figma and Raycast as often as on builder pages |
| Fewer than 20 settled reveal styles | Fired on Stripe and Figma |

`arrow_controls` and `split_colour_headings` stay in the capture for the jury to read.

## Earlier runs

Three smaller runs on 12 to 14 pages a side came first. They led to a weight of 1 for a centred hero with two actions, which good sites use too, to reading `oklch()` and `oklab()` colours, and to the metadata, dead-link and scroll-reveal signals. The 86-page run lowered `equal-icon-cards` and `emoji-icons` from 2 to 1. An A/B pair from one brief scored 34 for a plain prompt and 14 for a studio build, with three jurors each.
