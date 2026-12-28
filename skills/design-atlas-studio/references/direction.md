# Direction

Direction is the set of choices that makes a screen belong to this product instead of to its category. Decide it before tokens, components or copy. This file covers surfaces, dials, the direction record, the anti-default check, stock looks and how to study references.

## Contents

- [Surfaces](#surfaces)
- [Dials](#dials)
- [Before picking colours and theme](#before-picking-colours-and-theme)
- [The direction record](#the-direction-record)
- [Quiet chrome, one bright element](#quiet-chrome-one-bright-element)
- [The anti-default check](#the-anti-default-check)
- [Rules, not a house style](#rules-not-a-house-style)
- [Working from a dealt hand](#working-from-a-dealt-hand)
- [Surface defaults to beat](#surface-defaults-to-beat)
- [Named styles and their stock versions](#named-styles-and-their-stock-versions)
- [Studying references](#studying-references)
- [Offering choices](#offering-choices)
- [Redesigns](#redesigns)
- [Handoff brief](#handoff-brief)

## Surfaces

Pick one surface per screen. Each has its own job, density and expression budget.

| Surface | Job | Density | Expression | Entry point |
|---|---|---|---|---|
| Marketing | Convince a stranger to try, buy or book | Low to medium | One bold move plus restraint | One clear claim and primary action above the fold |
| Product | Let a person finish work | High, without card piles | Quiet chrome, rich work surface | The task, status and next action visible at once |
| Reading | Let a person read or look something up | Medium | Typography carries the look | Title, metadata and readable measure |
| Transactional | Complete a payment, booking or signup | Low to medium | Reassuring, minimal surprises | Total, steps and a persistent primary action |
| Editorial or brand | Make a mood or story memorable | Low | Art direction leads | A single strong image, scene or typographic gesture |

A marketing hero inside a dashboard, or campaign copy inside settings, is a surface mismatch. Split the surfaces.

## Dials

Set these three dials from 1 to 10 before choosing defaults. Infer them from the product, audience and brief. A 1 means minimal expression, sparse content or minimal movement. A 10 means art-directed expression, compact information or extensive movement.

- **Expression:** how far the visual language may depart from convention.
- **Density:** how much information a screen holds at once.
- **Motion:** how much animation and gesture the interface uses.

Write them down: "Expression 4, Density 8, Motion 2." They settle later arguments: a dense operations console does not get soft pastel gradients and staggered hero cards; an art-directed launch page does not get generic dashboard tables.

When a default from this skill conflicts with a dial, the dial wins and you note the reason in one line. Example: a luxury editorial site at Expression 8 may use a serif display face and generous whitespace, while a finance dashboard at Expression 3 uses one sans family and dense rows.

## Before picking colours and theme

- **Colour strategy first.** Decide how much of the surface colour may own: restrained (neutrals plus one accent on actions and state), committed (one hue covers roughly a third to a half of the surface), full (three or four hues with distinct roles) or drenched (colour is the ground). Pick values only after the strategy.
- **Light or dark from the scene.** Write one sentence about where and when the product is used ("a dispatcher's counter under daylight, glanced at between customers"). Derive the theme from that sentence, never from the category.
- **Working screens stay working screens.** For a dashboard or tool, the concept may set type, palette, density and one signature move. Do not dress the screen as the object that inspired it: no function-key bars, instrument bezels, ledger rules or terminal chrome unless the product is that thing.
- **Empty character words do not count as direction.** Clean, modern, sleek, minimal and premium describe every stock template. Replace each with the decision it hides: which weight, which spacing, which material.
- **Avoid repeating yourself.** Read the [log of past directions](taste.md#the-log-of-past-directions) if there is one. If the same palette, pairing or hero structure keeps appearing, pick again. A similar prompt should not yield the same plan.
- **Show the plan concretely.** A pitch names four to six hex values with roles, the type roles with sizes, an ASCII wireframe of the first viewport and the one alignment rule that holds the page together.

## The direction record

Sketch before committing. Keep the proposed five lines in the preview until the choice is settled. Record adopted decisions in DESIGN.md and the handoff.

```text
Audience and job: parents on a phone, choosing a first climbing session for a child this weekend.
Subject world: the wall itself, with holds in five loud colours that already mean difficulty, chalk, and photos of real children mid-climb.
Signature element: a route drawn in one hold colour that runs down the page and ends at the session that matches that level.
Will not: mascot, confetti, pastel blobs, three equal cards for the three levels.
References: the gym's own wall photos (take the hold colours, leave the sponsor banners). No live examples inspected.
```

Rules for the record:

- **Audience and job** names the person, the setting and the decision they came to make. Not "users" or "anyone".
- **Subject world** is concrete enough to settle an argument. It comes from the product's own materials, language, tools, data or physical setting, not from the category's usual look.
- **Signature element** is one thing that could only belong to this product. It can be a visual device, an interaction, a layout move or a way of showing data. It does not need to be loud.
- **Will not** lists specific defaults this direction rejects. "No purple gradient", not "not boring".
- **References** list available sources with what you take and what you leave. Attribute them. A gallery URL is not a site page; name the individual examples you looked at.

## Quiet chrome, one bright element

Richness is a budget. Spend it where it carries meaning.

- The chrome (navigation, buttons, forms, body copy) stays quiet for the strategy you chose. On a restrained page that means tinted neutrals and one accent; on a drenched one, one or two inks on the strong ground. Either way: controlled type, no glows, no effect stacking.
- One or two content moments carry the craft: a rendered product object, a real photograph, a strong chart, an illustrated map, a crafted data view, a signature transition, an unusually good empty state.
- A utility screen can be complete with plain controls and well organised data. Use contrast to reveal the next decision.
- Real material beats decoration: show the product, the place, the data or the work with plausible content. Do not draw fake browser windows or abstract blobs to fill space.

## The anti-default check

An agent with no context produces a predictable plan for every surface. This check runs before code, for new work and redesigns, and never gets skipped because the brief names a style.

1. Write the default plan for this surface in three lines, or start from the stock version of the named style in the table below.
2. Compare your plan with it on seven axes:
   - page structure and section order
   - typography family, scale and treatment
   - palette and colour roles
   - shape and depth: corners, borders, shadows
   - signature element
   - imagery and iconography
   - motion and interaction
3. Count the matches. Exclude brief requirements, established system choices and conventions justified by the task. Three or more matches means the plan is the default: revise it.
4. Confirm the plan has at least one element that could only belong to this product.
5. State in one line what changed, then update the direction record for implementation work only.

Matching one axis is normal. Matching two is acceptable when the product genuinely fits the convention and the other axes carry the identity.

**Strip test.** A distinctive palette and typeface can hide a stock layout. Render the chosen version in greys and one system font (or sketch its boxes) and set it beside the default plan from step 1. If the two wireframes are the same, the structure is still the default, whatever the surface says.

## Rules, not a house style

Every number in these references (sizes, radii, durations, spacing steps) is a starting point for when the project has none. The project's DESIGN.md, its tokens, its brand and the references chosen for this brief come first. A 4px radius, a single serif or an all-mono page is fine when the brief or the references lead there; say why in the direction record.

The tells are the same: a listed pattern is a problem when it arrives by reflex, not when someone chose it for this product. Ask of each choice "would I have made this for a different product?" If yes, it's a reflex. If the brief earns it, keep it and write the reason down.

Anti-slop advice makes its own stock look. Once a ban list spreads, the replacement becomes the next default. Treat these as defaults as well, with the same anti-default check:

- cream or bone ground, serif display, one italic or terracotta word in the headline
- near-black with a single acid green, orange or vermilion accent
- broadsheet layout with hairline rules, zero radius and mono labels everywhere
- square corners, no shadow and a heavy headline on every project, because rounded cards are on the list of tells
- the fashionable replacement fonts of the moment (Fraunces, Instrument Serif, Space Grotesk, Geist) picked because they aren't Inter
- one flat, mid-light colour across the page, a heavy sans headline at the top left in a tinted near-black, and a flat vector object with a control that explains the offer
- the product's own tools worn as a costume: a terminal look for a developer product, a lab look for science

Variety comes from the brief and the references, not from avoiding a list. If two projects in different sectors end up looking alike, the references weren't doing their job: go back and pick different ones.

## Working from a dealt hand

`scripts/deal.mjs` draws one option each for ground, type, opening, composition, treatment and shape; `--screen work` leaves out the opening and the composition. Redeal an axis (two at most) only when the brief, the brand, accessibility or the content you really have rules it out, and write the reason in one line. "It feels odd for this sector" isn't a reason. Treat the hand as a client's constraint: it says where to begin, and the brief says what it means.

1. Read the options together and find the one idea in the subject that makes them belong to each other. A law firm dealt "words only", "a serif" and "a centred axis" can open on the sentence the client was told.
2. Choose values from the subject and the references. The hand never names a colour, a font or a size. For a coloured ground, list three hues from three different things in the subject, look at each behind the real content, and don't take the first unless it clearly wins: in a December 2026 test a game tool, a florist and a summer camp were all dealt a dark ground, and all three came back dark green. The first typeface that comes to mind for a kind of lettering is usually a habit: list four that fit, from different makers, set the headline in each and don't take the first one unless it clearly wins.
3. Make the trade recognisable on a page that sells or tells. Take colour, texture and pictures first from what a customer sees, touches or eats there, and only then from the name, the city or its crafts. An idea that needs a note to be understood is decoration. That includes a chart built from the product's objects: if it needs a legend and a plain bar would say it at once, draw the bar and let the material show in the colours and pictures. A colour the trade really has is not a cliché there: a pottery can be the red of its clay and the white of its slip. What gives a page away is that palette on a law firm, or cream, clay and a serif chosen without looking at a single pot. Check: cover the name and the words. If a stranger could take it for a bank, start again from the material. A work screen is recognised by its content: let the material give a colour, a proportion or one detail, and [don't dress the screen as the object](#before-picking-colours-and-theme).
4. Check the hand against the task. Readability, honest content, the primary action in reach and the brand win over any axis. On a phone, keep the headline and the main action in the first screen and give the dealt opening the space that is left: crop the image, or let it start below them.
5. Don't translate an option back into your usual page. "A dense list" means the list is the first screen, not a list under a hero. Only "an object or diagram" asks for an explanatory drawing ("technical line work" is a way to draw the pictures you already need); the other openings don't need one.
6. If you have no photograph for a photographic hand, use a labelled image area at its real size and crop, or redeal the treatment. Don't fake a photo with vector shapes.
7. A drawing has to be good enough to carry the page. Capture it alone, at its real size, beside a photo of the real thing, and ask what someone from the trade would say. If the parts are circles and ellipses put together, if a rose reads as a spiral or a hand as a glove, it isn't finished. Redraw it from the photo with its real outline, overlaps and light, or drop it: use a photo or an engraving with a licence that allows it, a labelled slot for the user's own picture, or let the type and the data do the work. Fewer, better drawings beat one for every item. Say in the reply which pictures are drafts.

Not every page needs an interactive explainer as its signature. A sentence, a crop, a table or a form can be the thing people remember.

What the tests showed (December 2026, before the hand had a shape; the same six briefs, one build each, three blind jurors per round, first screens only): average likeness between pairs was 6.2 out of 10 without a hand, 3.8 with it and 3.2 in a third round that also allowed photographs and had a plain white ground in the hand. In the third round three of the six pages, built separately, used the same typeface, and three paired pink with one dark colour. Watch for both.

## Surface defaults to beat

The table lists the plan to avoid. [Page blocks](blocks.md) says what each block has to do and which sizes usually work.

| Surface | The predictable plan |
|---|---|
| Landing page | Centred hero with a pill badge, two-line headline, two buttons over a soft glow. Logo strip, three icon cards, alternating image and text rows, three testimonials, three pricing tiers with the middle highlighted, FAQ accordion, four-column footer. Indigo accent, fade-up on every section. |
| Dashboard | Fixed left sidebar, top bar with search and avatar, four KPI cards with green plus-percentage, one line chart titled Overview, one table with Name, Status, Date, Actions. Slate greys, every block in a rounded card with a small shadow. |
| Settings | Left tabs, a stack of cards each saving itself, toggles with no explanation, red Delete button floating alone. |
| Pricing | Three equal columns, Most popular badge on the middle, equal-length checkmark lists, monthly yearly toggle, FAQ. |
| Docs | Left navigation, narrow centred prose, right table of contents, purple accent, monospace headings, search box styled like a code editor. |
| Portfolio | Huge name, cream background, high-contrast serif display, terracotta accent, grid of project cards that zoom on hover. |
| AI product | Near-black background, purple to cyan gradient, sparkle icons, glowing orb, chat box in the hero, faint grid lines. |
| Checkout | Stepper with three circles, grey form card, tiny muted labels, blue pay button, no order summary on mobile. |
| Data table | Zebra stripes, every column except one left aligned, tiny grey headers, no empty state, pagination hidden at the bottom. |
| Component or design system demo | Same radius, same soft shadow and same lift-on-hover on every element, icon in a tinted square above every label. |

## Named styles and their stock versions

When the brief names a style, that style has a default version too. The requested traits are fixed; the rest of the stock look is the thing to beat.

| Style | Stock version |
|---|---|
| Brutalist | Thick black borders on every box, yellow or lime accent, hard offset shadows, all-caps headings, a rotated sticker. |
| Glass | Purple to blue gradient or blurred colour blobs behind frosted white cards, hairline white edges, heavy blur on every layer, low-contrast white text. |
| Y2K or acid | Chrome gradient headings, magenta and cyan glow on black, warped type, stars and sparkles, scrolling marquee. |
| Minimal SaaS | White background, Inter, one indigo accent, centred hero, three feature cards, soft shadows, lots of empty space with no idea. |
| Luxury | Cream or black ground, high-contrast serif in tracked capitals, gold hairlines, tiny letter-spaced labels. |
| Editorial | Cream paper, high-contrast serif, hairline rules, small monospace labels, asymmetric image grid. |
| Terminal | Near-black, one neon accent, monospace everywhere, visible grid lines, fake command prompts. |
| Swiss poster | Uppercase grotesque, heavy grid, single red accent, oversized numbers. |
| Kids | Rainbow primaries, emoji icons, bubbly rounded display face, confetti on success, bounce on everything. |
| Pixel or retro game | One pixel font for everything, CRT scanlines and glow, saturated primaries, blinking cursor. |
| Dark AI tool | Near-black, violet gradient, glass panels, sparkle icons, glowing border around one card. |

Departures are defaults too. Editorial, terminal and Swiss poster are what agents reach for when told to avoid the list above. Choosing one still needs a reason from the subject world, not just the wish to look different.

## Studying references

References teach moves, not skin. Use existing evidence first. Research only unresolved decisions. If offline, record missing examples and work from project content.

1. Match the surface. A landing page teaches how to sell; it says little about a window people work in all day. For an app, open the app, a screen library or the screenshots in its documentation or store page.
2. Look for the specific decision, not the whole page: how the navigation handles depth, how the type scale creates hierarchy, how a table shows selection, how a transition explains where a card went.
3. Inspect the real site at desktop and phone widths when possible. A gallery card or thumbnail is not current visual evidence. When a local Chromium-based browser is present, this skill's `scripts/shot.mjs` captures desktop and phone widths headlessly into a temp folder; otherwise use the host browser tools. Keep screenshots out of the repository.
4. Separate what you measured or saw from what the atlas page or your memory says. Label unseen judgments `not visually verified`.
5. Extract the transferable rule in your own words. Sort each reference into **Keep** (density, composition, material, type rhythm, colour temperature, motion attitude), **Change** (subject, copy, exact layout) and **Do not copy** (brand marks, distinctive copy, claims, proprietary layouts, signature illustrations). Label each note `observed`, `provided` or `inferred`.
6. For a whole look, study the palette roles, type roles, spacing rhythm, radius and elevation language, component states and motion feel, then rebuild those values for the new product's content. Do not republish another brand's tokens as your own brand.
7. For an existing brand, read colours and fonts from its own stylesheet or tokens (search the CSS for hex, `rgb(`, `oklch(` and `font-family`). Never reproduce a brand palette from memory.
8. A real object is a reference too. Name what you take from it (a colour, a proportion, the order of its fields) and what stays in the object. If you could describe the screen as "a ticket" or "a notebook", you took the skin.
9. Licence matters only when code, fonts, icons or images will be copied into the product. Ideas need no permission; assets do. When copying, check the source's licence and attribution requirement first.

## Offering choices

Show structurally different mockups using comparable content. Explain each tradeoff, recommend one and wait for a choice before production changes unless the user explicitly delegated it. Cite only available evidence.

An open direction starts with [a short conversation](conversation.md). If the user already fixed the direction, proceed. If the task is small and a reasonable choice exists, pick one, state it in the record and move on.

## Redesigns

A redesign inherits trust and habits. Before changing visuals, list what must stay:

- routes, URLs, deep links and navigation labels people know
- data meanings, status colours with established meanings, and legal or factual copy
- working flows and keyboard behaviour, especially frequent operator paths
- brand elements that are fixed by the brief or existing guidelines
- content hierarchy that already works

Then change only the layer the brief names. A polish request keeps layout and palette unless the audit shows they are the problem. A full redesign writes a new direction record and maps old components to new tokens instead of silently dropping edge cases.

## Handoff brief

When another agent or designer builds from this direction, hand off:

- surface and dials
- the five-line direction record
- DESIGN.md path or token summary
- available references with paths or URLs and what to adapt
- signature element and how it should behave in states and motion
- constraints, widths, themes and things to preserve
- open questions and anything not visually verified

Keep it short enough to read in one pass. The build agent owns execution; the brief owns intent.
