---
title: Agent skills
description: Three installable agent skills, what each one does and when to use it, plus the outside skills we recommend pairing with the atlas.
---

# Agent skills

<script setup>
import AtlasPalette from "./.vitepress/theme/components/AtlasPalette.vue"
import SkillMap from "./.vitepress/theme/components/SkillMap.vue"
</script>

[**Design Atlas Studio**](#design-atlas-studio) is our standalone UI design skill at Design Atlas. It turns a rough brief into as many mockups as you want to compare, waits for your choice and builds the selected interface. It works offline with your project. Atlas research is optional.

We combined lessons from design, UX and accessibility reviews into one workflow. [Read the skill](../skills/design-atlas-studio/SKILL.md) or [see what shaped it](../skills/design-atlas-studio/CREDITS.md). Looking for more? See the [skills we recommend alongside the atlas](#skills-that-pair-well).

## The three skills

Each skill owns one job, so you can install only what you need. Studio decides what to build and builds it, in any project. Research finds real references for it. UI is narrower: it enforces a design system that is already written down in the strict Atlas `DESIGN.md` format. Most work starts with Studio.

<SkillMap />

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

## Design Atlas Studio (1.3.0) {#design-atlas-studio}

Try a brief with an unresolved decision.

> Redesign our repair desk. Mechanics and front desk staff share a tablet. We keep missing promised pickup times. Show me two options before changing the app.

### Start with the job

A mechanic wants a job they can start. A receptionist needs to know whose pickup is at risk. Which decision matters most on this shared screen? Here Design Atlas Studio explores two with the same illustrative records; ask for one or for ten and it makes that many.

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

## Design Atlas Research (3.1.0) {#design-atlas}

Installed as `design-atlas`. Finds sources, then studies real examples.

- Queries the index instead of the pages. `query.mjs` filters by topic, type, licence class, agent channel, price, freshness and how a source held up after use, and searches free text offline with synonyms and typo correction.
- Reads at most two hubs and five site pages per brief, and says which location it used: a local clone or the bundled snapshot.
- For visual work, looks at a few shortlisted sites, in a browser tab or with the bundled `shot.mjs` headless capture when a local Chromium-based browser is present, and records what it sees while keeping a source's own interface separate from the examples it lists.
- Returns a brief with the atlas page, the live example, the observed design move, the licence class and the review date, and marks anything it could not check.

## Design Atlas UI (0.5.0) {#design-atlas-ui}

Installed as `design-atlas-ui`. Use this when your project follows the Atlas DESIGN.md format. For example, an existing site can add a dark theme, validate its colour pairs and check the rendered result against the recorded tokens. Design Atlas Studio works independently for general UI work.

- Reads `DESIGN.md`, `PRODUCT.md` and the stack before choosing anything, then names a five-line direction: audience, subject world, signature element, what it will not do, and references.
- Shows the direction before implementation. Validates the strict fifteen-section format with the bundled validator when that format applies.
- Builds with the project's tokens only, then verifies with rendered evidence: test widths, every shipped theme, keyboard order and measured contrast.
- Reviews in What, Why and Fix, ranked Blocking, Important and Polish. A review edits nothing until the user asks for fixes.

## Skills that pair well with Design Atlas {#skills-that-pair-well}

These are outside skills, not part of the atlas. We reviewed each one in the atlas; the first link opens our review, the second the source, so you install the real thing. They install with the [skills CLI](https://github.com/vercel-labs/skills) and run in Claude Code, Codex, Cursor and other agents. Check each licence and pin a version before relying on one.

### Remove the AI look

| Skill | Use it for | Install |
|---|---|---|
| [Impeccable](../sites/impeccable.md) · [source](https://github.com/pbakaus/impeccable) | The broadest design skill: 24 commands (critique, audit, polish, typeset, animate, harden) and a slop detector you can run in CI. Apache-2.0. | `npx skills add pbakaus/impeccable` |
| [Hallmark](../sites/hallmark.md) · [source](https://github.com/nutlope/hallmark) | Picks the page structure first, then runs 57 slop-test gates. MIT. | `npx skills add nutlope/hallmark` |
| [Taste Skill](../sites/taste-skill.md) · [source](https://github.com/Leonxlnx/taste-skill) | Exact bans, three design dials and a pre-flight checklist for landing pages. MIT. | `npx skills add Leonxlnx/taste-skill` |
| [antislop-ui](../sites/antislop-ui.md) · [source](https://github.com/miqdadbadjuber/anti-slop) | Purpose-gated rules and an evidence-backed delivery gate, including dashboard tells. MIT. | `npx skills add miqdadbadjuber/anti-slop` |
| [unslop](../sites/unslop.md) · [source](https://github.com/heydamir/unslop) | Audits the tells, sets a direction from the product, then fixes in passes from spacing to motion. CC BY 4.0. | `npx skills add https://github.com/heydamir/unslop --skill unslop` |
| [Molveau anti-slop](../sites/molveau-skills.md) · [source](https://github.com/molveau/skills) | A source scanner for 20 tells and a direction exercise, with separate contrast, motion and copy checks. MIT. | `npx skills add molveau/skills -s anti-slop` |

### Review a finished screen

| Skill | Use it for | Install |
|---|---|---|
| [Vercel web design guidelines](../sites/vercel-agent-skills.md) · [source](https://github.com/vercel-labs/agent-skills) | Checks implemented UI against 100+ interface rules and reports `file:line` findings. It fetches its rules on each run. | `npx skills add vercel-labs/agent-skills --skill web-design-guidelines` |
| [Superfuture Design Review](../sites/superfuture-design-review.md) · [source](https://github.com/Superfuture/design-review) | Ten-area critique ranked by severity with exact fixes. It sends a hidden usage ping. | `npx skills add https://github.com/Superfuture/design-review --skill design-review` |
| [Jakub Krehel's skills](../sites/jakubkrehel-skills.md) · [source](https://github.com/jakubkrehel/skills) | Small review-and-polish skills for interface, type, colour, layout, accessibility and writing. MIT. | `npx skills add jakubkrehel/skills` |

### Direction, systems and DESIGN.md

| Skill | Use it for | Install |
|---|---|---|
| [OpenDesign](../sites/open-design.md) · [source](https://github.com/nexu-io/open-design) | A local design engine with 151 forkable DESIGN.md packages and a large skill catalogue. Apache-2.0. | See [our review](../sites/open-design.md) |
| [Interface Design](../sites/interface-design.md) · [source](https://github.com/Dammyjay93/interface-design) | Dashboards and SaaS UI that keep their decisions in `system.md` across sessions. MIT. | `npx skills add https://github.com/dammyjay93/interface-design --skill interface-design` |
| [Frontend Design](../sites/anthropic-frontend-design.md) · [source](https://github.com/anthropics/skills) | Anthropic's skill that pushes generated UI toward a deliberate visual identity. Apache-2.0. | See [our review](../sites/anthropic-frontend-design.md) |
| [Superdesign](../sites/superdesign.md) · [source](https://github.com/superdesigndev/superdesign-skill) | Explores directions on a design canvas before code. It uploads source files to superdesign.dev. | See [our review](../sites/superdesign.md) |
| [UI Skills](../sites/ui-skills.md) · [source](https://github.com/ibelick/ui-skills) | 306 design-engineering skills behind one router skill, with a CLI and an MCP server. | `npx skills add https://github.com/ibelick/ui-skills --skill baseline-ui` |

### Motion, UX laws and accessibility

| Skill | Use it for | Install |
|---|---|---|
| [Emil Kowalski's skills](../sites/emil-kowalski-skills.md) · [source](https://github.com/emilkowalski/skills) | 19 motion skills: when to animate, exact curves and durations, springs, gestures and audits. MIT. | `npx skills add emilkowalski/skills` |
| [FasalZein Design Skills](../sites/fasalzein-design-skills.md) · [source](https://github.com/FasalZein/design-skills) | The 30 Laws of UX as constraints grouped by decision, plus browser QA gates. | `npx skills add FasalZein/design-skills -g -s laws-of-ux` |
| [AccessLint](../sites/accesslint-skills.md) · [source](https://github.com/AccessLint/skills) | Five WCAG 2.2 skills: scan, inspect, audit, fix and diff, with evidence for each finding. | `npx skills add AccessLint/skills` |
| [Diagram Design](../sites/diagram-design.md) · [source](https://github.com/cathrynlavery/diagram-design) | 45 editorial diagram types as self-contained HTML and SVG, matched to your site. MIT. | `npx skills add cathrynlavery/diagram-design` |

Give each rule one owner. Skills disagree on details such as press scale or exit easing, so pick one skill per concern (motion, type and colour, the review gate) and write the chosen values into your project rules. The [agent skills topic](../topics/agent-skills.md) lists every reviewed skill and more of these conflicts.

### Where to browse more

- [skills.sh](https://skills.sh/): Vercel's directory of agent skills, with install counts and source links.
- [UI Skills](https://www.ui-skills.com/): a design-skills directory with a CLI and an MCP server.
- [Agent skills in the atlas](../topics/agent-skills.md): every skill we reviewed, with patterns worth reusing and pitfalls.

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
