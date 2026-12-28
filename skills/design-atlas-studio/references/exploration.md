# From a brief to a choice

Use this when the structure, identity or interaction model is still open. Keep sketches disposable. A sketch tests a decision. A production component carries a maintenance cost.

## Frame the question

Write a sentence with a person, moment, decision and consequence. Name the riskiest assumption. Use existing evidence before asking a question. Distinguish a user statement, something observed in the current product and a hypothesis to test.

Example brief: “Modernise the repair desk.” A mechanic returning from lunch needs to find the next useful job before the afternoon pickups. If assignments are fixed, availability outweighs the whole queue. If staff allocate work together, comparison across jobs matters more. Ask which situation is real.

Gather different kinds of inspiration. A climbing wall can suggest colour as the way to show difficulty. A station departure board can suggest alignment for deadlines. A colleague's current workflow can reveal the need to retain a filter after opening a job. Label analogies as hypotheses. Cite a URL only for a source actually visited. Keep a short note on the useful move and the aspect to reject, such as the departure board's distance-oriented text size.

When inspiration is vague, inventory the things people handle, the terms they use and the constraints that shape their work. Turn one relationship into a layout. A harbour crew needs berth length and the next safe tide window together. A schedule aligned to the tide is more useful than a generic dashboard in maritime colours. If replacing the dashboard with an editorial poster or terminal still leaves that question unanswered, the alternative is another template.

Test a reference on a different object. If a museum programme uses large dates to connect exhibitions across rooms, try that relationship on a workshop reservation with overlapping sessions. Compare whether the date helps people choose. Drop the treatment if it hides capacity or makes adjacent times harder to compare.

## Two sketches, one dataset

Illustrative records only. Both options use the same tasks, missing part and deadlines so the user can compare structure. Treat square brackets as controls.

### A. Pickup order

```text
Today's pickups                 [All mechanics ▾]
Time    Job          Readiness       Next action
14:00   18 · brake   Needs cable     [Check stock]
14:30   24 · wheel   Ready           [Start job]
16:00   31 · chain   In progress     [Resume]
```

Useful for a dispatcher promising times to customers. The first row demands intervention, even though another job can start sooner. At phone width, keep time and job on the first line, status and action on the second. Maintain time order. After stock arrives, update readiness in place and announce the change.

### B. Work that can start

```text
Next available                         Due 14:30
24 · Wheel alignment                  [Start job]

In progress        31 · Chain   16:00   [Resume]
Waiting for parts  18 · Brake   14:00   [Check stock]
```

Useful for a mechanic picking a job. The prominent action saves scanning, but the earliest deadline risks being missed. Keep blocked work visible above the fold on a phone. If the start request fails, retain job 24, explain the error and allow retry. If someone else took it, refresh availability instead.

**Decision.** For a shared counter, recommend A. Ask whether a late pickup or an idle mechanic costs more. A user can combine A's ordered list with B's explicit readiness, provided the combined result still has one clear ordering rule. Wait for the choice. Do not prebuild both routes.

## When appearance is the question

For a seed catalogue, hold the cultivar, price, sowing window and action fixed. Compare a photograph-led field guide with a planting calendar. The guide helps identify a variety. The calendar makes overlapping planting windows obvious. Show the same cultivar in both. Include a long name, out-of-season state and phone crop. Pair a readable text face with a measured numeric column in the calendar. In the guide, reserve the photograph for identification and keep the name on an opaque ground.

Choose fidelity by uncertainty. A wireframe can settle reading order. A palette needs real text and controls. A gesture needs a short interactive prototype with an equivalent keyboard path. Show the user the output, label anything simulated and avoid sending private work to external services.

## Interactive variants

When the question is about feel (density, motion, an interaction model), static mockups mislead. Build throwaway variants in one preview instead:

- Name each variant by what it tries and the axis it varies ("Dense ledger, density", "Card stack, layout"). Avoid "Option A".
- Every variant works, with the same realistic content, at full size in its real surroundings. No thumbnail grid.
- Switching is instant: number keys and arrows, with the current variant in the URL so a link reproduces it. Add a replay key when a variant moves.
- The switcher is small, neutral and fixed; move it to the top if a variant uses the bottom edge.
- Capture each variant headlessly for the comparison: `node scripts/shot.mjs '<preview-url>?v=2' --local --widths 390,1280`.
- Make as many variants as the user asked for. If two converge, replace one instead of keeping a near-duplicate. After a choice, offer one short round of refinements around the winner.
- Delete the prototype once the winner moves into production, and check nothing imports from it.

## After a rejection

"I don't like any of them" is about the set. There is usually a part the user would keep, and starting over throws it away.

1. **Sort what they said** into liked, disliked and not mentioned. "The first one is the closest" and "the old one was better" are both likes. Quote them.
2. **Find the smallest thing they liked**: a screen, a state, a part of one. When they liked a version, ask which screen of it, with its captures side by side. That is one question, not a survey. If nobody can answer, take the closest match to their words and label it as your guess.
3. **Say why it works** in one line about composition, scale, contrast or behaviour. "The number is the only large thing" can lead the other screens; "it is dark" can't.
4. **Keep it.** Copy that screen into the next round untouched and show it first. Compare its captures from both rounds: they match, except for what the user asked to change.
5. **Change only the rest.** List kept and changed next to the images.
6. **When they liked nothing**, write down what every rejected version had in common (ground, shape, type, idea). That is what was turned down. Go back to the brief, bring a different kind of reference and change that shared part, not the paint.
7. **After two rejected rounds, make less.** Show one screen in two versions and ask for something they do like, from any product or object.

The part they kept is evidence about this product, not a style for the next one. Record it in [ATLAS.md](atlas-md.md) if the project has one.

## Evaluate before building

Give a realistic task without revealing the answer, such as “A customer arrives at 14:00. Which job needs attention?” Note the first action, wrong turns and recovery. Record only observed behaviour. A designer's walkthrough is a prediction until someone actually tries it. If both options fail, revise the shared assumption before polishing either one.

After selection carry forward the key decision, the rejected tradeoff, reference provenance and the state most likely to break. If the request was exploration only, end with the chosen concept. If implementation was requested, move into the existing project system.
