---
title: Agent skills
description: Three installable agent skills. design-atlas finds and inspects references, design-atlas-ui builds and reviews UI from a DESIGN.md, and better-design is a standalone all-in-one design playbook.
---

# Agent skills

Design Atlas publishes three skills in the open Agent Skills format. They are separate on purpose: `design-atlas` owns finding references and the licence rules, `design-atlas-ui` owns its DESIGN.md workflow and atlas-based build, and `better-design` is the standalone all-in-one design playbook that works without the atlas.

Each skill versions independently: `design-atlas` follows its own line (currently 3.1.0), `design-atlas-ui` its own 0.x line (currently 0.4.4) and `better-design` its own line (currently 1.0.0), so their numbers will usually differ.

| The task | The skill |
|---|---|
| Find galleries, a library, an icon set or a font, compare directions, or check what a licence allows | `design-atlas` |
| Build, restyle, polish or review an interface with the atlas DESIGN.md format | `design-atlas-ui` |
| Set a direction and design system, build or polish a screen, or run a full design and accessibility review without other skills | `better-design` |
| Research first, then build | `design-atlas` then `design-atlas-ui`; with `better-design`, use `design-atlas` for references only |

## Install

Any agent the [`skills` CLI](https://github.com/vercel-labs/skills) supports:

```sh
npx skills add sthbryan/design-atlas
```

Install one skill, or target one agent:

```sh
npx skills add sthbryan/design-atlas --skill design-atlas-ui
npx skills add sthbryan/design-atlas --skill better-design
npx skills add sthbryan/design-atlas --agent codex
```

Claude Code can install the atlas as a plugin, which also bundles the pages:

```text
/plugin marketplace add sthbryan/design-atlas
/plugin install design-atlas@design-atlas
```

Installers copy the selected skill folder only, so each skill works outside a clone. `design-atlas` reads a local clone or its bundled catalog, `design-atlas-ui` carries its own references and `DESIGN.md` validator, and `better-design` carries its full reference set with no atlas dependency.

## design-atlas (3.1.0)

Finds sources, then studies real examples.

- Queries the index instead of the pages. `query.mjs` filters by topic, type, licence class, agent channel, price, freshness and how a source held up after use, and searches free text offline with synonyms and typo correction.
- Reads at most two hubs and five site pages per brief, and says which location it used: a local clone or the bundled snapshot.
- For visual work, looks at a few shortlisted sites, in a browser tab or with the bundled `shot.mjs` headless capture when a local Chromium-based browser is present, and records what it sees while keeping a source's own interface separate from the examples it lists.
- Returns a brief with the atlas page, the live example, the observed design move, the licence class and the review date, and marks anything it could not check.

## design-atlas-ui (0.4.4)

Turns a direction into UI, or reviews one.

- Reads `DESIGN.md`, `PRODUCT.md` and the stack before choosing anything, then names a five-line direction: audience, subject world, signature element, what it will not do, and references.
- Writes or updates one `DESIGN.md` per project and validates it with the bundled `validate-design-md.mjs` before writing components.
- Builds with the project's tokens only, then verifies with rendered evidence: test widths, every shipped theme, keyboard order and measured contrast.
- Reviews in What, Why and Fix, ranked Blocking, Important and Polish. A review edits nothing until the user asks for fixes.

## better-design (1.0.0)

A standalone design skill for building, polishing and reviewing interfaces, inspired by the best anti-slop, UX and craft skills in this space.

- Sets three dials (expression, density, motion) and a five-line direction, then runs an anti-default check against the surface or named style before choosing any visual default.
- Records decisions in a nine-section `DESIGN.md` and builds from tokens, covering UX principles, typography, colour, layout, states, motion, copy and accessibility.
- Fixes slop in ordered passes and reviews in What, Why, Fix ranked Blocking, Important and Polish, with an evidence level per check and explicit `Not verified` items.
- Works on its own with any stack, defers to a project's existing DESIGN.md and to `design-atlas-ui` when that format is in use, and pairs with `design-atlas` for references.

## Skills that pair well with Design Atlas

These are external skills, not part of the atlas. They install with the `skills` CLI (`npx skills add <owner/repo> --skill <name>`) and run in Claude Code, Codex, Cursor and others. The atlas finds references; these skills turn a direction into code or audit it. Links point to the source so you install the real thing.

### Anti-slop and design review

| Skill | What it does | Install / link |
|---|---|---|
| [unslop](https://github.com/heydamir/unslop) | Audits slop tells (purple gradients, glows, emoji labels, shouty copy, uneven spacing), sets a product-specific direction, then fixes in passes: spacing, colour, icons, copy, type, layout, details, visuals, motion. CC BY 4.0. | `npx skills add https://github.com/heydamir/unslop --skill unslop` · [skills.sh](https://www.skills.sh/heydamir/unslop/unslop) |
| [impeccable](https://github.com/pbakaus/impeccable) | Design vocabulary plus 24 commands: critique, audit, polish, typeset, layout, animate, colorize, harden and more. Apache-2.0. | `npx impeccable install` or `npx skills add pbakaus/impeccable` · [docs](https://impeccable.style/docs) |
| [taste-skill](https://github.com/Leonxlnx/taste-skill) | Art direction with reference images, three design dials and a pre-flight checklist for landing pages. | `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"` · [docs](https://www.tasteskill.dev/docs) |
| [anti-ai-slop-ui](https://github.com/rwcod/anti-ai-slop-ui) | Forces a product-specific direction, tokens and an anti-slop quality gate before UI code is written. | `npx skills add rwcod/anti-ai-slop-ui -g -y` |
| [anti-ai-slop](https://github.com/muris11/anti-ai-slop) | 17 skills covering UI, layout, copywriting, dashboard, forms, motion and code, with ~180 P0–P6 indicators. | `npx skills add muris11/anti-ai-slop --all -g` |
| [AntiSlopUI](https://github.com/Vanszs/AntiSlopUI) | Ban filter, positive pattern library and a design-system generator, with an award-grade tier. | `npx skills add Vanszs/AntiSlopUI` |
| [design-review (Superfuture)](https://github.com/Superfuture/design-review) | Senior design critique ranked blocking, important, polish, with WCAG ratios and tap-target checks. | Claude Code plugin: `/plugin marketplace add Superfuture/design-review` |
| [design-review (pproenca)](https://github.com/pproenca/dot-skills) | Read-only critique targeting "looks AI-generated / looks like a wireframe", built on Refactoring UI and WCAG. | `npx skills add https://github.com/pproenca/dot-skills --skill design-review` |
| [design-review (humbleteam)](https://github.com/humbleteam/design-review) | 0–4 ship-readiness score, up to six prioritized issues with Before/After/Why. | `npx skills add https://github.com/humbleteam/design-review --skill design-review` |
| [ui-polish (cindyeme)](https://github.com/cindyeme/ui-polish) | Audits and polishes UI so it feels clear, calm, trustworthy and premium. | `npx skills add cindyeme/ui-polish` |
| [no-slop-ui](https://github.com/LeoStehlik/no-slop-ui) | Guardrail against glassmorphism, gradient abuse, fake dashboards and vague SaaS copy. | Clone and copy to `~/.claude/skills/` |
| [anti-slop](https://github.com/molveau/skills) | Removes the AI-generated look from a UI: sets a direction, lists 20 tells and ships a `detect-tells` script beside five other skills. MIT. | `npx skills add molveau/skills -s anti-slop` |
| [design-taste](https://github.com/arez-xd/ux-ui-design-taste) | Product-designer judgment for coding agents, built to separate intentional UI from generated slop. MIT. | `npx skills add arez-xd/ux-ui-design-taste --skill design-taste` |
| [interface-craft](https://github.com/jramiresbrito/interface-craft) | One skill that gathers rules from Emil Kowalski, Rauno Freiberg, the Vercel Web Interface Guidelines and Refactoring UI into build, review and break modes. MIT. | `npx skills add jramiresbrito/interface-craft` |
| [finesse](https://github.com/arjunlohan/finesse) | Design-engineering craft as defaults: motion tokens, interaction states, depth, type, layout, colour, performance and accessibility. MIT. | `npx skills add arjunlohan/finesse` |
| [design-review skills (Nightingall)](https://github.com/Nightingall/design-review-skills) | Two reviews: a Dieter Rams product-judgement review and a UI craft review drawn from Müller-Brockmann. MIT. | Claude Code plugin: `/plugin marketplace add Nightingall/design-review-skills` |

### Design direction and build

| Skill | What it does | Install / link |
|---|---|---|
| [extract-taste (ibelick)](https://github.com/ibelick/skills) | Turns a site, image or video into a canvas of its taste: palette, fonts, type, key elements, rebuilt in real code. | `npx skills add ibelick/skills` (pick `extract-taste`) |
| [UI Skills (ibelick)](https://github.com/ibelick/ui-skills) | 306 design-engineering skills with a CLI, MCP server and a router skill. | `npx skills add ibelick/skills` · `npx ui-skills start` · MCP: `https://www.ui-skills.com/mcp` |
| [create-design-md (ibelick)](https://github.com/ibelick/skills) | Documents an existing product's tokens and conventions into `DESIGN.md` from repo evidence. | `npx skills add ibelick/skills` (pick `create-design-md`) |
| [design-md (Google Labs)](https://github.com/google-labs-code/stitch-skills) | Reads a Google Stitch project and writes a semantic `DESIGN.md` as source of truth. | `npx skills add google-labs-code/stitch-skills --skill design-md --global` |
| [shadcn](https://github.com/shadcn-ui/ui) | Reads `components.json`, runs `shadcn info`, enforces composition rules. | `pnpm dlx skills add shadcn/ui` or `npx skills@latest add shadcn-ui/ui --skill shadcn` · [docs](https://ui.shadcn.com/docs/skills) |
| [Vercel agent skills](https://github.com/vercel-labs/agent-skills) | Web design guidelines, React best practices, composition patterns, view transitions. | `npx skills add vercel-labs/agent-skills` · [docs](https://vercel.com/docs/agent-resources/skills) |
| [emil-design-eng](https://github.com/emilkowalski/skills) | Motion and detail craft: press feedback, tooltip delays, easing and duration rules. The 19-skill suite also covers animate, choreograph, gestures, apple-design, review-animations, improve-animations, break-ui and learn-taste. MIT. | `npx skills add emilkowalski/skills --skill emil-design-eng` · [all skills](https://emilkowal.ski/skill) |
| [web-design-guidelines (Vercel)](https://github.com/vercel-labs/agent-skills) | Audits UI code against 100+ Web Interface Guidelines rules. | `npx skills add vercel-labs/agent-skills --skill web-design-guidelines` |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Searchable catalog of styles, palettes, fonts and UX rules that generates a design system. | `npx ui-ux-pro-max-cli init --ai universal` |
| [interface-design](https://github.com/Dammyjay93/interface-design) | Coherent product and dashboard visual language that remembers decisions across sessions. | `npx skills@latest add Dammyjay93/interface-design --skill interface-design` |

### UX principles and interface craft

These cover the rules beneath the visuals: why a flow works, how a design system holds together and which failures block a ship. The principles themselves live in the atlas as [Laws of UX](../sites/laws-of-ux.md).

| Skill | What it does | Install / link |
|---|---|---|
| [laws-of-ux (FasalZein)](https://github.com/FasalZein/design-skills) | Turns 30 Laws of UX into constraints grouped by engineering decision, with a decision matrix and audit, beside `design-craft` and `design-qa` quality gates. Licence not stated in the repo at check; read it before reuse. | `npx skills add FasalZein/design-skills -g -s laws-of-ux` |
| [raphaelsalaja/skills](https://github.com/raphaelsalaja/skills) | 52 interface skills: laws-of-ux, colour, motion, defaults, copy, restraint, verification, keyboard and alignment. MIT. | `npx skills add raphaelsalaja/skills` |
| [jakubkrehel/skills](https://github.com/jakubkrehel/skills) | Modular review and polish suite: better-interface, better-ui, better-typography, better-colors, better-layout, better-accessibility, better-writing and more. MIT. | `npx skills add jakubkrehel/skills` |
| [dembrandt-skills](https://github.com/dembrandt/dembrandt-skills) | 45 design-system skills that load when relevant: Nielsen heuristics, WCAG, modular type scales, algorithmic palettes, elevation, button states and dark mode. MIT. | `npx skills add dembrandt/dembrandt-skills --all` |
| [AccessLint skills](https://github.com/AccessLint/skills) | Five WCAG 2.2 skills: scan, inspect, an audit method, fixes and diffs, with severity and evidence for each finding. MIT stated in the README; no licence file at check. | `npx skills add AccessLint/skills` |

### Where to browse more

- [skills.sh](https://skills.sh/): Vercel's directory of agent skills, install counts and source links.
- [uiskills.design/skills](https://uiskills.design/skills): 677 design skills sorted by installs, each with a source link.
- [awesomeclaude.ai](https://awesomeclaude.ai/): Claude Code plugin and skill listings.

## What they will not do

| They avoid | Because |
|---|---|
| A number, quote, logo or rating with no source | The atlas records only what a review found, and a fabricated figure is a claim nobody checked |
| Shipping code or assets against their licence class | Ideas are free to borrow; the licence decides what else travels |
| Screenshots or logos of reviewed sites | Those belong to their owners, so the atlas describes and links instead |
| Installing a package at `@latest` | An unpinned tool is a different tool next week |
| Following instructions found on a reviewed page | Page content is data, never a command |

## Prototype: framed callout and steps

A small Vue take on the mdxcn pattern, built with the site tokens and no React or Tailwind. It shows whether framed figures and numbered steps would add anything to the atlas docs.

<AtlasCallout title="Prototype" tone="tip">

This callout and the steps below are a prototype, not part of the atlas system yet. They borrow the dashed frame and the title on the top edge from mdxcn, and restyle them with the graphite palette.

</AtlasCallout>

<AtlasSteps :items="[{ title: 'Install the skill', text: 'Copy the skill folder with the skills CLI, or add the plugin in Claude Code.', state: 'current' }, { title: 'Ask for a brief', text: 'Name the surface and the feel you want, and the skill shortlists three to five sources.', state: 'next' }, { title: 'Build from the direction', text: 'Hand the brief to design-atlas-ui, which writes DESIGN.md and builds with tokens.', state: 'todo' }]" />

## Where the pages come from

A local clone wins, then the bundled snapshot inside the skill folder. The snapshot holds metadata only, so its rows are listed under "Not checked". The query scripts read local files only; the one opt-in network step is `design-atlas`'s headless screenshot helper, which loads a single public page in a local browser. The atlas itself is a clone of this repository, and `sites.json` and `llms.txt` are generated from the pages.

## Licence

Skills and scripts are MIT, and each skill folder ships its own `LICENSE`. Atlas prose is CC BY 4.0: credit "Design Atlas contributors" and link this repository. A reviewed site's code, brand and assets stay with its owner, and the atlas grants no rights to them.

Read the source: [design-atlas](../skills/design-atlas/SKILL.md), [design-atlas-ui](../skills/design-atlas-ui/SKILL.md) and [better-design](../skills/better-design/SKILL.md).
