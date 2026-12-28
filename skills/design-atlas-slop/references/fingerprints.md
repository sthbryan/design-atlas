# Default looks over time

Each wave of advice against a default produces the next default. Builders, templates and anti-slop skills move together, so the look that reads as "made by reflex" changes every year or so. This file keeps the history, so a new look can be checked against the signals before it becomes common, and an old signal can be retired when nobody ships its look any more.

A look belongs here when several independent sources name it, or when it shows up on builder pages in a calibration run. Dates are when the look was widely named, not when it began.

| Since | Look | Where it came from | Signals that cover it | Status |
|---|---|---|---|---|
| 2023 | Inter or system sans, centred hero with two buttons, violet to blue gradient, indigo accent, three equal icon cards, soft shadow on every card | Framework and component-library defaults reused by early builders | `default-font`, `centred-hero-two-ctas`, `violet-blue-gradient`, `stock-accent`, `equal-icon-cards`, `shadow-everywhere` | Still common on builder pages |
| 2024 | Near-black page with neon cyan or lime, glass panels, glow, grid lines | "Dark mode for developers" and AI product launch pages | `neon-on-dark`, `glass-everywhere` | Still common for AI products |
| 2025 | Emoji or sparkle icons, scroll reveal on every section, "Trusted by 10,000+ teams" | Builder templates and prompt habits | `emoji-icons`, `scroll-reveal-everywhere`, `fake-proof`, `round-stats` | Measured: emoji icons, round stats and fake proof don't separate the sets; scroll reveals barely do |
| 2026 | Cream or bone ground, display serif over a grotesk, one italic or terracotta word, mono labels | Anti-slop skills banning Inter and purple; editorial taste prompts | `editorial-default-pairing`, `warm-editorial-palette` | The type pairing is on 18% of builder pages; the cream and rust palette was on none of the 50. Agents following anti-slop skills also produce it |
| 2026 | Near-black with one acid green, orange or vermilion accent, condensed display type | The same skills' "bold" direction | `dark-acid-accent`, `neon-on-dark` | Rare so far: one of 50 builder pages |
| 2026 | Broadsheet layout: hairline rules, zero radius, mono labels everywhere | Anti-slop advice to drop rounded cards | `square-and-flat`, as a notice without points | Measured 2026-12-28: flat alone is more common on designed pages (8 of 35) than on builder pages (4 of 49), and square plus flat shows on both (2 and 3). Agents following anti-slop skills also produce it, so ask whether it was chosen |
| 2026 | Replacement fonts picked because they aren't Inter: Fraunces, Instrument Serif, Space Grotesk, Geist, Satoshi | Ban lists that name Inter | `default-font` and the `display_defaults` and `body_defaults` lists | Covered by the lists. Geist is Vercel's own face; a brand that owns a listed face can trigger it |
| 2026 | A small uppercase label with a short rule above every section heading, an arrow in a circle on every button | Template kits and agent output | `eyebrow-everywhere`; arrows recorded as `arrow_controls` but not scored | The arrow fired on Stripe, Linear, GitHub and Notion, so the jury judges it |

## Updating this file

- When sources start naming a new look, add a row with the date and leave "Signals" empty until a detector exists and passes calibration.
- Before writing a detector, check the look on the designed sets in `calibration-set.json`. If good sites use it as often as builder pages, leave it to the jury and say so in the row.
- When a calibration run shows a look no longer appears on builder pages, mark it declining; retire its signal only after two runs with no builder hits.
