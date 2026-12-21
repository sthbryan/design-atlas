<div align="center">

# Design Atlas

**Find the reference, borrow the pattern, build your own design.**

Design Atlas is a curated wiki of reviewed references for websites and UI: galleries, component libraries, design systems, icon sets, fonts and creative tools. Each entry says what the source is good for, how it works with coding agents, and what its licence allows.

[CI](https://github.com/sthbryan/design-atlas/actions/workflows/check.yml) [Website](https://atlas.justcallmebryan.com/) [License](LICENSE)

![CI](https://github.com/sthbryan/design-atlas/actions/workflows/check.yml/badge.svg) ![Website](https://img.shields.io/badge/website-atlas.justcallmebryan.com-green) ![CC BY 4.0](https://img.shields.io/badge/license-CC--BY--4.0-lightgrey) ![MIT](https://img.shields.io/badge/license-MIT-blue) ![Agent Skills](https://img.shields.io/badge/agent--skills-purple)

[Website](https://atlas.justcallmebryan.com/) · [Browse](#browse-the-atlas) · [Skills](#agent-skills) · [Development](#development) · [Contributing](#contributing)

</div>

## Why

Agents guess interfaces from screenshots. The atlas replaces the guess with reviewed material: a verdict, licence class, agent channels and review date on every source, topic hubs that shortlist the best entry points, exported `DESIGN.md` style files that describe how a look is built, and machine-readable indexes that an agent can filter before reading anything.

```sh
# find every motion-focused source, then open its page
grep 'topics: [^;]*motion' llms.txt
node skills/design-atlas/scripts/query.mjs --search "editorial portfolio with oversized serif" --type gallery,website
```

The agent gets back a shortlist, not a screenshot. Inspiration is the normal case. Borrowing structure, hierarchy, rhythm, type scale, spacing, colour roles and motion timing needs no permission. Licence only becomes a filter when the user will paste someone's code, assets or fonts into a product.

## Features

* **Reviewed sources.** Every site page carries a verdict, licence class, agent channels and review date, in its frontmatter and in the indexes.
* **Topic hubs.** Curated entry points for inspiration, landing pages, components, motion, icons, colour, dashboards and agent workflows.
* **Exported styles.** A curated corpus of `DESIGN.md` files with source URLs under `styles/`, indexed by `styles/index.json`. More brands are indexed inside the `design-atlas` skill.
* **Machine-readable indexes.** `llms.txt` and `sites.json` carry the same metadata for filtering, and `query.mjs` filters by topic, licence, agent channel, verdict and freshness.
* **Five agent skills.** `design-atlas` turns three to five references into one visual direction. `design-atlas-ui` builds and reviews UI from that direction with rendered evidence. `design-atlas-studio` is a standalone all-in-one design skill covering direction, UX, tokens, build, polish and review. `design-atlas-slop` scores how generic a page looks from 0 to 100 and says what to change first. `design-atlas-voice` writes and edits marketing and interface copy in plain words and checks that a rewrite keeps every fact.
* **System theme website.** The VitePress site follows the reader's OS light or dark preference automatically, with no switch.

> Atlas pages record what was reviewed. For visual work, inspect a few live examples in a browser before choosing a direction: the live site is the evidence.

## Browse the atlas

Start with a topic hub, then open the shortlisted site pages. `agent: none` means no published integration; an agent can still browse the site.

| Looking for | Start with |
|---|---|
| Site or product inspiration | [Inspiration](topics/inspiration.md), [Typography and styles](topics/typography-and-styles.md) |
| Marketing pages | [Landing pages](topics/landing-pages.md), [CTA](topics/cta.md) |
| Components and documentation | [Components](topics/components.md), [Documentation](topics/documentation.md) |
| Motion and 3D | [Motion](topics/motion.md), [3D and shaders](topics/3d-and-shaders.md) |
| Icons, type, illustration and sound | [Icons](topics/icons.md), [Assets](topics/assets.md), [Sound](topics/sound.md) |
| UX and screen behavior | [UX patterns](topics/ux-patterns.md), [AI interfaces](topics/ai-interfaces.md), [Navigation](topics/navigation.md), [Footers](topics/footers.md), [Error pages](topics/error-pages.md) |
| Color and tokens | [Color](topics/color.md), [DESIGN.md files](topics/design-md.md) |
| Charts and dashboards | [Data viz](topics/data-viz.md) |
| Agent workflows | [Agent skills](topics/agent-skills.md), [Agents and prompts](topics/agents-and-prompts.md) |

See [AGENTS.md](AGENTS.md) for the full reading workflow.

## Agent skills

Five installable skills in the open Agent Skills format:

- [`design-atlas`](skills/design-atlas/SKILL.md) (3.7.0) studies real designs and exported style files and turns three to five of them into one visual direction: query the index, read hubs, inspect live examples (in a browser or with its headless `shot.mjs` capture, including full-page, multi-width and themed shots of public sites or, with `--local`, your own preview), pull the style files for the shortlist, write a brief with a five-line direction. Licences only come up when you copy code, assets or fonts.
- [`design-atlas-ui`](skills/design-atlas-ui/SKILL.md) (3.7.0) implements Atlas briefs and checks rendered UI against project tokens, with a bundled headless capture helper and worst-case data and layout-shift checks. It includes the validator for the strict fifteen-section Atlas `DESIGN.md` format.
- [`design-atlas-studio`](skills/design-atlas-studio/SKILL.md) (3.7.0) explores UI alternatives, scores them against the stock plan, shows rendered mockups and waits for a choice on open briefs. It generates and tests colour roles locally, builds the chosen direction, stress-tests it with worst-case data, layout shift and phone checks captured headlessly, and turns the user's corrections into approved DESIGN.md rules. It works independently with optional Atlas research.
- [`design-atlas-slop`](skills/design-atlas-slop/SKILL.md) (3.7.0) scores how generic, templated or AI-generated a page looks, from 0 (hand-made) to 100 (pure slop). A headless scan reads the rendered page for known tells (default fonts, gradients, card rows, stock copy), then a blind jury that your agent runs judges screenshots without reading code. The final score weighs the scan at 40% and the jury median at 60%, and comes with the few changes that would lower it most. It calls no model or service itself.
- [`design-atlas-voice`](skills/design-atlas-voice/SKILL.md) (3.7.0) writes and edits copy so it sounds like a person who knows the product: landing pages, emails, launches, buttons, errors and empty states. It picks a depth from the job: short interface text gets the rules applied directly; longer copy gets an offline scan for AI tells (hype, filler, run-ups, "not X but Y", em dashes, length limits per kind of text) and a fact check that lists every number, name or quote a rewrite dropped or added; launches and campaigns can add a blind A/B jury. English and Spanish have full rules; other languages get the general ones.

Install all five with the [skills CLI](https://github.com/vercel-labs/skills) for any compatible agent. Add `--agent <name>` to choose a target, or `--skill <name>` to install one skill:

```sh
npx skills add sthbryan/design-atlas
npx skills add sthbryan/design-atlas --agent codex
npx skills add sthbryan/design-atlas --skill design-atlas-studio
```

Claude Code can also install the atlas as a plugin from its marketplace:

```text
/plugin marketplace add sthbryan/design-atlas
/plugin install design-atlas@design-atlas
```

The plugin includes the atlas pages. The skills CLI installs the skill folders without the full wiki, so `design-atlas` uses a local clone or its bundled catalog when the atlas is not present locally. No skill fetches from the network except the opt-in headless screenshot helper in `design-atlas`, which loads one public page in a local browser.

## Website

The [VitePress site](site/home.md) uses the existing Markdown pages and serves this README at `/readme`. Run it locally with Bun:

```sh
bun install
bun run site:dev
bun run site:build
bun run site:preview
```

Bun 1.4.2 runs the scripts; Node 20 or later runs their underlying code. The dev server and preview bind to `127.0.0.1`. The build writes to the ignored `site/.vitepress/dist/` directory and checks links. Static assets live in `public/`; the visual identity is documented in [`site/DESIGN.md`](site/DESIGN.md) and validated by `bun run check`.

## Development

```sh
bun install
bun run build     # regenerate the indexes from the pages
bun run check     # build check plus tests, link checks and DESIGN.md validation
bun run evals     # validate eval definitions and smoke checks, with and without the skill
bun run site:build
```

A weekly workflow fetches every listed `url`, writes `url-health.json` (the report behind `query.mjs --link`) and opens a pull request with it; run `bun run check:urls` to refresh it yourself.

## Contributing

Follow [`CONTRIBUTING.md`](CONTRIBUTING.md) to add, update or remove a site. In short, copy [`TEMPLATE.md`](TEMPLATE.md) to `sites/<slug>.md`, fill in its frontmatter and seven sections, then run `bun run build` and `bun run check`. Generated indexes and related links are maintained by the build; don't edit them by hand.

## Licence

- Markdown content, including site pages, topic hubs, `site/DESIGN.md` and this README, is under [CC BY 4.0](LICENSE). Credit “Design Atlas contributors” and link to this repository when reusing it.
- Scripts and skills are under the [MIT licence](LICENSE-CODE). Each skill has its own `LICENSE`, because installers copy skill folders individually. Generated catalog references inside `skills/design-atlas/` remain CC BY 4.0.
- Site names, logos, trademarks, quotes and each reviewed site's content remain subject to their owners' rights and the site's own licence.
