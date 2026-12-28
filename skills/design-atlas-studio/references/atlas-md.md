# ATLAS.md

ATLAS.md is the design memory of one project. DESIGN.md says what the design is: values, roles and rules. ATLAS.md says how it got there and what the user already answered, so a new session doesn't ask again or redraw something that was turned down.

| Goes in ATLAS.md | Goes somewhere else |
|---|---|
| Surfaces, window sizes, who uses each one | Colours, type, spacing, radii: DESIGN.md |
| Looks the user decided on, in their words | The values that carry them out: DESIGN.md |
| Screens and parts the user liked, and why they work | Rules that apply to every screen: DESIGN.md, Do and Don't |
| What was rejected and what those versions had in common | What the product does and for whom: PRODUCT.md or the README |
| References used and what was taken from each | Looks used in other projects: the [log](taste.md#the-log-of-past-directions) |

## Create and update it

- It lives in the root of the project, beside DESIGN.md. Ask once, after the user has answered the first mockups, before you create it. After a yes, keep it up to date without asking.
- When the user says no or nobody can answer, put the same facts in your report and leave the project without the file.
- Read it before drawing. The user's newest words win over the file, and the file wins over your guess.
- "Chosen" is only for what the user asked for or confirmed, with their words and the date. Never write your own decision there: that section switches off checks. The comparison skips a chosen axis (`alike.mjs --chosen depth`) and `design-atlas-slop` lists the look without counting it. A chosen look still has to be readable and accessible.
- Update it after every answer to a mockup, not at the end of the session.
- Keep it under 60 lines. Replace a line that is no longer true and drop old rounds once their lesson is under Keep or Avoid.
- It may be public with the repository. Quote only short remarks about the design, with no names, client details or private links.
- Leave out empty sections. Write `not known` for a size you couldn't find.

## Format

```markdown
# ATLAS.md

Design memory of this project. Values are in DESIGN.md.

## Where it runs
| Surface | Usual size | Smallest | Frame | Source |
|---|---|---|---|---|
| Counter tablet | 1180 x 820 | 1024 x 768 | full screen, no browser bar | README |
| Pickup board | 1920 x 1080 | same | wall screen, read from 3 m | asked, 2026-12-21 |

## Chosen
- Flat: no shadows anywhere. "I want it completely flat" (2026-12-21)

## Keep
- The pickup board with one job per line. Works because the time is the only large thing. "This one I can read from the door" (2026-12-21)

## Avoid
- Status as coloured tiles. All three versions of round 1 had them. "Looks like a toy" (2026-12-21)

## Rounds
- 2026-12-21, round 1, three versions: rejected, board kept.
- 2026-12-22, round 2, everything follows the board: waiting for an answer.

## References
- Paper job tag from the shop: took the order of its fields. Left the punched hole and the string.

## Open
- Does the board ever run in portrait?
```
