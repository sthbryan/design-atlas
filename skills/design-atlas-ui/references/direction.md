# Direction

How to choose a visual direction: name the surface, look up references in the atlas, borrow what fits, and test the plan against the default an agent would produce anyway. Licence is not part of this process; it appears only at the end, when something will be copied.

## Contents

- [Surfaces](#surfaces)
- [Look up references](#look-up-references)
- [Copying, not borrowing](#copying-not-borrowing)
- [Default fingerprints](#default-fingerprints)
- [Direction record](#direction-record)

## Surfaces

The surface decides how much expression the page can spend. A marketing site for a product is a marketing surface. The app behind its login is a product surface. Design them separately.

| Surface | Job | Density | Expression | Copy |
|---|---|---|---|---|
| Marketing | Convert a stranger | Low to medium | One bold move in composition, type or colour, and restraint elsewhere | One claim per section, specific to this product |
| Product | Let an operator work | High, without card piles | Quiet chrome, so the work surface is the loudest thing on screen | Utility copy about status, scope and actions |
| Reading | Let someone read or look something up | Medium | Typography carries it, with navigation that recedes | Plain, with labelled metadata near the title |

Pick one surface per screen. A hero section on a dashboard, or campaign copy in settings, is a surface mismatch.

## Look up references

The `design-atlas-research` skill owns finding the atlas, querying it, reading hubs and pages, inspecting live sites and delegating research to a subagent. Use it when it is installed, and carry its brief and the user's choice into the direction record.

Fallback when it is not installed:

1. Find the atlas: the working tree or a parent holding `sites.json` and `topics/`, a plugin install two levels above this skill folder, or a path the user gives. If none exists, write `Atlas not available` under References in DESIGN.md and mark live examples found directly as outside the atlas.
2. Query the index if the research script is present (it reads local files only):

   ```sh
   Q=path/to/design-atlas-research/scripts/query.mjs
   node "$Q" --topics
   node "$Q" --topic landing-pages,page-sections --min-verdict useful
   node "$Q" --topic icons --full
   ```

   Without it, filter `sites.json` with `jq` on `type`, `topics`, `verdict` and `agent`.
3. Mix the sources so two briefs don't share a look: two from the sector, one or two adjacent, and one drawn at random with `--topic inspiration --type website --seed "<project> <date>"`. Read one to three hubs and at most five site pages, and cite at most five sources. Record each page's `sites/<slug>.md` path exactly.
4. Open one to three individual live sites with the bundled `scripts/shot.mjs --both` and look at the captures. Record the URL, what you saw and the move you will adapt. Without a browser, label the view `not visually verified`.

## Copying, not borrowing

This section applies only when the user will paste someone's code, assets or fonts into the product. Borrowing a look needs none of it: describe the pattern and attribute it.

- The `design-atlas-research` skill owns the table that turns a `licence_class` into ship, conditional or ideas-only. Read its `references/licence-guide.md` before copying anything. In a clone it is `skills/design-atlas-research/references/licence-guide.md`.
- If that guide is unavailable, ship only `public-domain`, `open-source-permissive` and `cc-attribution` material, keeping notices or credit. Treat every other class as ideas-only and say so in one line.
- When anything with an attribution duty ships, add an entry to the project's credits or NOTICE file and to the References table in DESIGN.md.
- From a style file, take structure and role naming only: never its brand marks, images or text, and never republish the file as the brand's own document.

## Default fingerprints

These are the plans an agent produces with no context. Use them in step 4 of the workflow. Matching one axis is normal. Matching three or more means the plan is the default.

| Surface | Default plan |
|---|---|
| Landing page | Centred hero with a pill badge, a two-line headline and two buttons, over a glow or gradient. Then a logo strip, three icon cards, alternating image and text rows and three testimonials. Three pricing tiers with the middle one highlighted, an FAQ accordion and a four-column footer. An indigo or violet accent, and a fade-up on every section. |
| Dashboard | Left sidebar and a top bar with search. Four KPI cards with green "+12%" deltas, a line chart titled "Overview" and a table with Name, Status, Date and Actions columns. Slate greys and cards around everything. |
| Settings | Tabs on the left, stacked cards each with a title and its own save button, toggles with no description of what they do. |
| Pricing | Three columns, "Most popular" on the middle one, equal-length check-mark lists and a monthly or yearly toggle. |
| Docs | Left nav, centred prose, a right-hand table of contents, a purple accent and monospace headings. |
| Portfolio | A huge name, a cream background, a high-contrast serif display face, a terracotta accent and a grid of project cards that zoom on hover. |
| AI product | Dark background, a purple-to-blue gradient, sparkle icons, a glowing orb and a chat box in the hero. |
| Component | The same radius on every element, the same soft grey shadow, a lift on hover and an icon in a tinted square. |

### Named styles

When the brief names a style, compare the plan against that style's stock version below instead of the surface row. The traits the brief asked for are fixed and do not count as matches. The rest of the stock look does, and that rest is where the product's own subject world should show.

| Style | Stock version |
|---|---|
| Brutalist | Thick black borders on every box, a yellow or lime accent, hard offset shadows on cards and buttons, all-caps headings and a rotated sticker. |
| Glass | A purple-to-blue gradient or blurred colour blobs behind frosted white cards, white hairline edges, heavy blur on every layer and white text whose contrast nobody measured. |
| Y2K or acid | Chrome gradient text on every heading, magenta and cyan glow on black, warped type, stars and sparkles, and a scrolling marquee. |
| Kids | A primary-colour rainbow, emoji as icons, a bubbly rounded display face, confetti on every success and bounce on everything. |
| Luxury | Cream or black ground, a high-contrast serif set in widely tracked capitals, gold hairlines and tiny letter-spaced labels. |
| Pixel or 8-bit | One pixel font on every string, CRT scanlines and glow over the whole page, saturated primaries and a blinking cursor. |
| Editorial | Cream paper, a high-contrast serif, hairline rules and small monospace labels. |
| Terminal | Near-black, one neon accent, monospace everywhere and visible grid lines. |
| Swiss poster | Uppercase grotesque, a heavy grid and a single red accent. |

Departures can be defaults too. Editorial, terminal and Swiss poster are what an agent reaches for once it is told to avoid the surface list above. A plan that lands in one of them without the brief naming it needs a reason from the subject world, not from the wish to look different.

## Direction record

Write the direction in five lines before any tokens. The References line cites atlas pages by path.

```text
Audience and job: who uses it, where, and the one thing they came to do.
Subject world: the materials, conventions or data this look is drawn from.
Signature element: one element that could only belong to this product.
Will not: three to five defaults this direction rejects, each specific.
References: two to five sources (the limit in Look up references), each with what you take and where it came from.
```

A good subject world is concrete enough to settle an argument. "The date-due slip" tells you how dates are set and which colour marks what is yours. "Clean and modern" settles nothing.
