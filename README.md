<div align="center">

# Design Atlas

Reviewed design references for websites and UI, and the agent skills that use them.

![CI](https://github.com/sthbryan/design-atlas/actions/workflows/check.yml/badge.svg) ![Website](https://img.shields.io/badge/website-atlas.justcallmebryan.com-green) ![CC BY-SA 4.0](https://img.shields.io/badge/content-CC_BY--SA_4.0-lightgrey) ![GPL-3.0](https://img.shields.io/badge/code-GPL--3.0-blue) ![Agent Skills](https://img.shields.io/badge/agent--skills-purple)

[Website](https://atlas.justcallmebryan.com/) · [Browse](#browse) · [Skills](#skills) · [Development](#development) · [Contributing](#contributing)

</div>

Design Atlas is a wiki of galleries, component libraries, design systems, icon sets, fonts and creative tools. Each site page records a role (direct reference or finder), verdict, licence class, agent channels and review date. Topic hubs shortlist the best entries, `styles/` holds exported `DESIGN.md` files, and `llms.txt` and `sites.json` let an agent filter everything before reading a page.

```sh
grep 'topics: [^;]*motion' llms-full.txt
node skills/design-atlas-research/scripts/query.mjs --search "editorial portfolio with oversized serif" --role reference --type website
```

Borrowing structure, type scale, spacing, colour roles or motion timing needs no permission. Licence matters only when you copy someone's code, assets or fonts.

## Browse

Start with a topic hub, then open the site pages it lists. `agent: none` means no published integration; an agent can still browse the site. [AGENTS.md](AGENTS.md) has the full reading workflow.

| Looking for | Start with |
|---|---|
| Inspiration | [Inspiration](topics/inspiration.md), [Galleries](topics/galleries.md), [Typography and styles](topics/typography-and-styles.md) |
| Marketing pages | [Landing pages](topics/landing-pages.md), [Page sections](topics/page-sections.md) |
| Components and docs | [Components](topics/components.md), [Documentation](topics/documentation.md) |
| Motion and 3D | [Motion](topics/motion.md), [3D and shaders](topics/3d-and-shaders.md) |
| Icons, type, illustration, sound | [Icons](topics/icons.md), [Assets](topics/assets.md), [Sound](topics/sound.md) |
| UX patterns | [UX patterns](topics/ux-patterns.md), [AI interfaces](topics/ai-interfaces.md), [Navigation](topics/navigation.md) |
| Colour and tokens | [Color](topics/color.md), [DESIGN.md files](topics/design-md.md) |
| Charts and dashboards | [Data viz](topics/data-viz.md) |
| Agent workflows | [Agent skills](topics/agent-skills.md), [Agents and prompts](topics/agents-and-prompts.md) |

## Skills

Five skills (4.10.0) in the open Agent Skills format:

| Skill | What it does |
|---|---|
| [`design-atlas-research`](skills/design-atlas-research/SKILL.md) | Studies three to five references and style files and writes one visual direction. Can capture public pages headlessly with `shot.mjs`. |
| [`design-atlas-ui`](skills/design-atlas-ui/SKILL.md) | Writes, applies and validates the strict fifteen-section Atlas `DESIGN.md`, and builds or reviews UI in projects that use it. |
| [`design-atlas-studio`](skills/design-atlas-studio/SKILL.md) | Standalone design skill: mockups, colour roles, build, stress tests and review. |
| [`design-atlas-slop`](skills/design-atlas-slop/SKILL.md) | Scores how generic a page looks from 0 to 100: a headless scan (40%) and a blind jury your agent runs (60%). |
| [`design-atlas-voice`](skills/design-atlas-voice/SKILL.md) | Writes and edits marketing and interface copy, flags AI tells and checks that a rewrite keeps every fact. English and Spanish. |

Install with the [skills CLI](https://github.com/vercel-labs/skills). Add `--agent <name>` to pick a target or `--skill <name>` for one skill:

```sh
npx skills add sthbryan/design-atlas
npx skills add sthbryan/design-atlas --agent codex
npx skills add sthbryan/design-atlas --skill design-atlas-studio
```

Or as a Claude Code plugin, which also includes the atlas pages:

```text
/plugin marketplace add sthbryan/design-atlas
/plugin install design-atlas@design-atlas
```

Without a local clone, `design-atlas-research` uses its bundled catalog. No skill goes online except the opt-in screenshot helper, which loads one public page in a local browser.

## Development

Bun 1.4.2 runs the scripts; Node 20 or later runs the code underneath.

```sh
bun install
bun run build       # regenerate the indexes from the pages
bun run check       # tests, link checks and DESIGN.md validation
bun run evals       # skill eval definitions and smoke checks
bun run site:dev    # VitePress site on 127.0.0.1
bun run site:build
bun run site:preview
```

The site build writes to `site/.vitepress/dist/`. Its visual identity is in [`site/DESIGN.md`](site/DESIGN.md), and [`ATLAS.md`](ATLAS.md) records how it got there. A weekly workflow checks every listed `url` and opens a pull request with `url-health.json`; `bun run check:urls` does the same locally.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). To add a site, copy [`TEMPLATE.md`](TEMPLATE.md) to `sites/<slug>.md`, fill in the frontmatter and seven sections, then run `bun run build` and `bun run check`. Don't edit generated indexes by hand.

## Licence

- Content (site pages, topic hubs, `site/DESIGN.md`, this README): [CC BY-SA 4.0](LICENSE). Credit "Design Atlas contributors", link here and share changes under the same licence.
- Scripts and skills: [GPL-3.0](LICENSE-CODE). Each skill ships its own `LICENSE`; generated catalog files inside `skills/design-atlas-research/` are CC BY-SA 4.0.
- The name "Design Atlas" and its logo are not covered by either licence: see [TRADEMARK.md](TRADEMARK.md).
- Releases up to 3.7.0 were published under MIT and CC BY 4.0 and stay available under those terms.
- Site names, logos, trademarks, quotes and each reviewed site's content belong to their owners.
