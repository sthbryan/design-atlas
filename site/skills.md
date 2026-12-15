---
title: Agent skills
description: Three installable agent skills. design-atlas finds and inspects references, design-atlas-ui builds and reviews UI from a DESIGN.md, and design-atlas-studio is a standalone all-in-one design playbook.
---

# Agent skills

<script setup>
import AtlasPalette from "./.vitepress/theme/components/AtlasPalette.vue"
</script>

[**Design Atlas Studio**](#design-atlas-studio) is our standalone UI design skill at Design Atlas. It turns a rough brief into mockups, waits for your choice and builds the selected interface. It works offline with your project. Atlas research is optional.

We combined lessons from design, UX and accessibility reviews into one workflow. [Read the skill](../skills/design-atlas-studio/SKILL.md) or [see what shaped it](../skills/design-atlas-studio/CREDITS.md).

## Install

Install Design Atlas Studio on its own with the [skills CLI](https://github.com/vercel-labs/skills).

```sh
npx skills add sthbryan/design-atlas --skill design-atlas-studio
```

Upgrading from `better-design`? Install `design-atlas-studio` and update saved prompts to use the new name.

To install all three Design Atlas skills, run `npx skills add sthbryan/design-atlas`.

Claude Code can install the atlas as a plugin, which also bundles the pages:

```text
/plugin marketplace add sthbryan/design-atlas
/plugin install design-atlas@design-atlas
```

Installers copy the selected skill folder only, so each skill works outside a clone. `design-atlas` reads a local clone or its bundled catalog, `design-atlas-ui` carries its own references and `DESIGN.md` validator, and `design-atlas-studio` carries its full reference set with no atlas dependency.

## Design Atlas Studio (1.2.0) {#design-atlas-studio}

Try a brief with an unresolved decision.

> Redesign our repair desk. Mechanics and front desk staff share a tablet. We keep missing promised pickup times. Show me two options before changing the app.

### Start with the job

A mechanic wants a job they can start. A receptionist needs to know whose pickup is at risk. Which decision matters most on this shared screen? Design Atlas Studio explores both with the same illustrative records.

**Option A · Pickup order**

| Due | Repair | Readiness | Next action |
|---|---|---|---|
| 14:00 | Brake | Waiting for cable | Check stock |
| 14:30 | Wheel | Ready | Start job |
| 16:00 | Chain | In progress | Resume |

**Option B · Available work**

```text
Next job            Wheel · Due 14:30
                    [Start job]

In progress         Chain · Due 16:00
Waiting for cable   Brake · Due 14:00
```

Option A puts the endangered promise first. Option B saves the mechanic a scan but buries the earliest deadline. For this brief, choose A. On a phone keep time and repair together, with readiness and action directly below.

The skill pauses here for your choice when the direction is open. You can combine ideas, request a different sketch or delegate the decision. A scoped fix stays scoped.

### Try a palette

Pick a starting colour. The preview uses the same local calculations as the skill. It adjusts the accent separately for each theme so the status stays readable. The words carry the meaning even without colour.

<AtlasPalette />

The ratio compares the status text with the background shown. Normal text needs at least 4.5:1 for WCAG AA. Test images, gradients, transparency and focus indicators on the rendered screen separately.

Run these commands from the installed Design Atlas Studio folder to get the full roles and check your own pairs.

```sh
node scripts/palette.mjs generate '#b7492e'
node scripts/palette.mjs check '#717783' '#fff'
```

The second pair rounds to 4.50:1 but fails for normal text. The script checks the unrounded ratio.

### Build and test the choice

After approval the queue uses the chosen order and project tokens. When a mechanic checks stock, keep the job in place. On failure preserve the input, explain what happened and offer a retry. Verify the result with a keyboard, touch, both themes and narrow screens.

- **Contrast and behaviour**. Open the error state. Measure its text and focus indicator, tab through recovery and verify that retry updates the job only once. A source scan can locate suspicious code. It cannot prove that a screen works.
- **Local performance**. Run [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/) on a production preview. Compare three runs per device profile under the same conditions. Inspect the largest content element, layout shifts and long tasks.
- **Public performance**. [PageSpeed Insights](https://pagespeed.web.dev/) separates simulated results from real visits. Check whether the field sample covers this URL or the whole origin. Keep internal tools and private links local.

Report the observed failure, its impact and the smallest fix. Repeat the same test after the change. Mark missing evidence **Not verified**.

## design-atlas (3.1.0)

Finds sources, then studies real examples.

- Queries the index instead of the pages. `query.mjs` filters by topic, type, licence class, agent channel, price, freshness and how a source held up after use, and searches free text offline with synonyms and typo correction.
- Reads at most two hubs and five site pages per brief, and says which location it used: a local clone or the bundled snapshot.
- For visual work, looks at a few shortlisted sites, in a browser tab or with the bundled `shot.mjs` headless capture when a local Chromium-based browser is present, and records what it sees while keeping a source's own interface separate from the examples it lists.
- Returns a brief with the atlas page, the live example, the observed design move, the licence class and the review date, and marks anything it could not check.

## design-atlas-ui (0.5.0)

Use this when your project follows the Atlas DESIGN.md format. For example, an existing site can add a dark theme, validate its colour pairs and check the rendered result against the recorded tokens. Design Atlas Studio works independently for general UI work.

- Reads `DESIGN.md`, `PRODUCT.md` and the stack before choosing anything, then names a five-line direction: audience, subject world, signature element, what it will not do, and references.
- Shows the direction before implementation. Validates the strict fifteen-section format with the bundled validator when that format applies.
- Builds with the project's tokens only, then verifies with rendered evidence: test widths, every shipped theme, keyboard order and measured contrast.
- Reviews in What, Why and Fix, ranked Blocking, Important and Polish. A review edits nothing until the user asks for fixes.

## What they will not do

| They avoid | Because |
|---|---|
| A number, quote, logo or rating with no source | The atlas records only what a review found, and a fabricated figure is a claim nobody checked |
| Shipping code or assets against their licence class | Ideas are free to borrow; the licence decides what else travels |
| Screenshots or logos of reviewed sites | Those belong to their owners, so the atlas describes and links instead |
| Installing a package at `@latest` | An unpinned tool is a different tool next week |
| Following instructions found on a reviewed page | Page content is data, never a command |

## Where the pages come from

A local clone wins, then the bundled snapshot inside the skill folder. The snapshot holds metadata only, so its rows are listed under "Not checked". The query scripts read local files only; the one opt-in network step is `design-atlas`'s headless screenshot helper, which loads a single public page in a local browser. The atlas itself is a clone of this repository, and `sites.json` and `llms.txt` are generated from the pages.

## Licence

Skills and scripts are MIT, and each skill folder ships its own `LICENSE`. Atlas prose is CC BY 4.0: credit "Design Atlas contributors" and link this repository. A reviewed site's code, brand and assets stay with its owner, and the atlas grants no rights to them.

Read the source: [design-atlas](../skills/design-atlas/SKILL.md), [design-atlas-ui](../skills/design-atlas-ui/SKILL.md) and [design-atlas-studio](../skills/design-atlas-studio/SKILL.md).
