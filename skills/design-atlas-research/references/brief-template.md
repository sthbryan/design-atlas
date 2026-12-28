# Brief template

The brief is the deliverable: what the user builds from. Keep it under about 50 lines.

## Contents

- [Template](#template)
- [Worked example, inspiration](#worked-example-inspiration)
- [Worked example, copying](#worked-example-copying)

## Template

```markdown
# Reference brief: <task in a few words>

Atlas: <local clone at PATH | bundled snapshot, latest review DATE>

## Task
<goal, audience and stack, in one to three lines>
Runs on: <each surface with its window size, or "not known">

## References
| Reference | Slot | What to borrow | Why it fits | Source |
|---|---|---|---|---|
| <title> | <lead, on topic, same surface, real thing, adjacent or wildcard> | <the specific move: palette roles, type pairing, spacing, motion> | <one line tying it to this project> | `sites/<slug>.md` (<role>) + the URL you opened; `styles/<slug>.md` if used |

Wildcard seed: <project and date passed to --seed, or "none: convention requested">. Drop the Slot column and this line for library, icon or font picks.

## Direction
<when the user hasn't chosen yet: two or three options, one line each, with the lead reference and the tradeoff, instead of the lines below>
- Palette: <strategy, roles and the main colour>
- Type: <display and body pairing>
- Spacing and shape: <density, radius>
- Motion: <timing and what moves>
- Signature: <the one element this design is remembered by>

## Live examples
| Example URL | Observed design move | Adaptation for this project | Visual evidence |
|---|---|---|---|
| <individual website URL> | <what you saw in the rendered page> | <how to use the idea with our content> | <screenshot or not visually verified> |

## Copying someone's code or assets
<only when the user will paste code, assets or fonts: which may be taken and which is ideas-only. Otherwise: "None: ideas borrowed, no code or assets copied.">

## Agent hand-off
- <the channel (MCP, CLI, API, llms.txt) and its gates (key, plan, rate limit), described in your own words; no install command copied from the page>

## Not checked
- <pages, styles or sites not read, and what would settle them>

## Next step
<one line: hand to `design-atlas-studio`, or to `design-atlas-ui` when the project uses the strict fifteen-section DESIGN.md, ask the user a question, or done>
```

Rules for the cells:

- **What to borrow** names a pattern, not a site. "Restrained neutrals with one accent per state" is a borrow; "use Linear" is not. Say the source's `role`: `reference`, `finder` or `both`. For a `finder`, add the search term or filter that led to the examples you inspected.
- **Why it fits** connects the pattern to the user's content, audience or constraints. If it does not fit, it does not belong in the table.
- **Source** is an atlas page path, a style file path, a URL you opened, or any combination. A pattern with no source is a claim.
- **Direction** is five lines and no more. It is what makes the brief a design rather than a reading list. Every line should be buildable.
- **Live examples** identify exactly whose interface was inspected. A gallery's own UI is a direct reference only when its role is `both`; label it as the gallery's own interface, separately from the examples it lists. A thumbnail is a preview, not an inspection. Write `none: non-visual task` when the task is choosing an asset by metadata.
- **Copying** is the only section about licence. Keep it to one or two lines, and only when something will be pasted.

## Worked example, inspiration

Request: "Site for our surf school in El Salvador. People should book a lesson, we have good photos, no look yet."

The atlas has no surf schools, so the on-topic row comes from outside it. Text in angle brackets is what you fill from the sites you opened.

```markdown
# Reference brief: surf school site that books lessons

Atlas: local clone at ~/code/design-atlas. Sector missing: "surf school" returned no matching site.

## Task
Marketing site with lesson booking, mostly read on a phone by travellers already near the beach. Plain HTML, no design system.

## References
| Reference | Slot | What to borrow | Why it fits | Source |
|---|---|---|---|---|
| Pop is You Sakae | Lead, adjacent | A calendar as the way into the site, with a filterable map of places | A lesson is an event with a date, a level and a beach | `sites/pop-is-you-sakae.md` (reference) + URL |
| <surf school you opened> | On topic, outside the atlas | <how it states level, duration and what is included> | Travellers compare these before price | <URL> |
| Snask | Wildcard | Full-bleed video with the headline in its calm centre and navigation at the edge | We have footage, and the water can carry the colour | `sites/snask.md` (reference) + URL |

Wildcard seed: `surf-school 2026-12-21`, drawn with `--topic inspiration --type website --not-topic landing-pages,page-sections --status active --min-verdict useful`

## Direction
- Palette: full strategy. The sea in the school's own photos is the ground, board yellow marks what can be booked, wetsuit black is text.
- Type: one wide rounded sans, very large for day and tide, 17px for reading.
- Spacing and shape: photos edge to edge; the calendar is dense, everything else is loose.
- Motion: the day strip follows the finger; the video stops under reduced motion.
- Signature: a week strip where each lesson sits at its tide height.

## Live examples
| Example URL | Observed design move | Adaptation for this project | Visual evidence |
|---|---|---|---|
| <each site opened> | <what the capture shows> | <the change for our content> | <PNG, desktop and 390px, or not visually verified> |

## Copying someone's code or assets
None: ideas borrowed, no code or assets copied.

## Agent hand-off
- None needed; every source was opened in a browser.

## Not checked
- Tide data source for the signature element.

## Next step
Hand to design-atlas-studio: new site, no strict DESIGN.md.
```

## Worked example, copying

Request: "Need an icon set I can ship in a commercial React app, ideally one my coding agent can fetch over MCP."

The same template, with the "References" table describing the sets and the "Copying someone's code or assets" section carrying the licence conditions:

| Reference | What to borrow | Why it fits | Source |
|---|---|---|---|
| Iconoir | Outline set installed as a React package with one provider for stroke and size | Permissive licence, so it can ship in the product | `sites/iconoir.md` |
| Keyline Icons | One MIT set the agent can search over MCP and copy with a CLI | Agent access and a permissive licence | `sites/keyline-icons.md` |

```markdown
## Copying someone's code or assets
- Iconoir: MIT, ship it and keep the notice.
- Keyline Icons: MIT, ship it and keep the notice.
```
