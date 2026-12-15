---
title: Estilo Mongarde
description: "MIT agent skill that applies Matheus Mongarde's ZapFlow OS dashboard style, with light and dark CSS, React components, icons and examples."
url: https://github.com/xCONEx/estilo-mongarde
type: agent-skill
formats: Agent Skill · light and dark CSS system · React components · 233 Lucide SVG icons · HTML examples
topics: [agent-skills, typography-and-styles, data-viz]
verdict: useful
agent: [skill]
pricing: free
licence: "MIT (© 2026 Matheus Mongarde; repository xCONEx/estilo-mongarde, v2.1.0, about 61 stars and 11 forks at review, created 14 December 2026). The README credits the visual style to Matheus Mongarde and ZapFlow OS and says the repo only packages it as a skill. Keep the CSS credit comment and LICENSE-ZapFlow.txt when copying CSS or components, and do not use the ZapFlow name or logo in your product. The 233 SVG icons are Lucide under ISC."
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [interface-design, tremor, refero-styles]
---
[← Atlas](../site/home.md) · Topics: [agent-skills](../topics/agent-skills.md), [typography-and-styles](../topics/typography-and-styles.md), [data-viz](../topics/data-viz.md)

# Estilo Mongarde

## What it is

Estilo Mongarde is an agent skill that packages the visual language of Matheus Mongarde's ZapFlow OS for Claude Code, Codex and other assistants. The repository is a packaging job by xCONEx: the look belongs to Matheus Mongarde, and this project turns it into a skill folder with the full CSS system, React components, reference screenshots, icons and browser examples. The style is a sober light or dark admin panel: off-white or charcoal background, white or near-black cards with 20 to 26px radii, soft borders and wide faint shadows, a floating rounded sidebar with a dark active item, a black or white pill primary button, Plus Jakarta Sans with light large headings, tabular numbers, and coral used only for progress and peaks. At review the repository was version 2.1.0 and very new, created on 14 December 2026, with about 61 stars and 11 forks.

## When to open it

- When you want a dashboard, CRM, finance system or admin panel restyled in the ZapFlow OS look, including prompts that mention "estilo ZapFlow" or "estilo Mongarde".
- When an agent should change only the appearance of an existing app and leave business rules, routes and data alone.
- When you need ready tokens, components and reference screens for a light and dark product UI rather than a marketing page.
- When you want a worked example of packaging a visual system as an installable skill.

## Most useful

- **Skill instructions**: the Portuguese `SKILL.md` lists trigger phrases and a short workflow. Before coding it opens the closest reference images in `assets/telas/`, inspects the target project and says in a few lines what will change.
- **Full CSS system**: `assets/original/styles.css` (about 630 KB) and `kit.css` (about 175 KB) hold tokens, shell and screens. Copy both in that order, keep the credit comment and `LICENSE-ZapFlow.txt`, and set `data-theme="dark"` on `<html>` for dark mode. The companion packages are Plus Jakarta Sans, IBM Plex Mono and `lucide-react`.
- **Components and assets**: `assets/componentes/` has React pieces such as `Kit.tsx`, `Medidores.tsx`, `BuscaCliente.tsx`, `BentoWidgets.tsx` and `animacoes.ts`; `assets/icones/` has 233 Lucide SVGs, a sprite and a gallery; `assets/casca.js` adds the collapsible sidebar, mobile drawer, top bar and entrance animation for projects without React.
- **Examples**: `exemplos/financeiro.html`, `clientes.html`, `lancamento.html`, `componentes.html` and `academia.html` open directly in a browser. A theme button toggles light and dark, the data is fictional and the fonts load from Google Fonts.
- **Variants**: optional `energia`, `oceano` and `floresta` styles override colour and background, and `.vr-*` pieces add big number cards, blocks, a ring, washers, a heat calendar and an hour strip. These are additions by the skill, not the original ZapFlow design.

## Using it with agents

Install on macOS or Linux with `curl -fsSL https://raw.githubusercontent.com/xCONEx/estilo-mongarde/main/install.sh | bash`, or on Windows with the PowerShell script from the README. The installer needs git, clones the repo to `~/.estilo-mongarde` and copies the skill into `~/.claude/skills/estilo-mongarde` and `~/.agents/skills/estilo-mongarde`. In Claude Code call `/estilo-mongarde ...`; in Codex call `$estilo-mongarde ...` or `/skills`. For another assistant, ask it to read `~/.agents/skills/estilo-mongarde/SKILL.md`, or put that sentence in the project's `AGENTS.md`. Re-run the installer to update; `bash ~/.estilo-mongarde/install.sh --check` only checks. The skill runs that check when used, warns when a newer version exists and does not update itself. Without an AI, copy `styles.css` then `kit.css`. There is no MCP server, API, `llms.txt` or separate CLI.

## Watch out for

- The repository was created on 14 December 2026 and was at version 2.1.0 at review, so expect changes. The skill text and examples are in Portuguese; test the triggers with your agent and translate visible copy for other markets.
- The installer is a `curl` to `bash` script that clones into your home directory and writes into agent skill folders. Read it first. It backs up an existing folder that it did not install, and `--uninstall` removes only copies marked `.instalado-por-script` plus its own clone.
- The two original CSS files total roughly 805 KB on purpose. Check bundle size, load order and Tailwind preflight interactions, and trim only when the user asks.
- Components and original screen files are reference material extracted from the ZapFlow OS project. Imports such as `../../lib/fotos` need adjusting, and the large screen TSX files depend on data that is not in the package.
- The MIT licence requires keeping the credit comment and `LICENSE-ZapFlow.txt` when reusing CSS or components. Do not use the ZapFlow name or logo, and do not attribute the added themes or `.vr-*` pieces to Matheus Mongarde.
- The update check runs a git fetch when the skill is used, so it needs network access and can fail or delay a session.

## Reusable ideas

- Package a known visual system as a skill with trigger phrases, reference screenshots, CSS, components and working HTML examples.
- Make reference images mandatory before code: open the closest screens, inspect the target and state the plan first.
- Keep credit and licence files inside the copied assets so downstream use keeps provenance.
- Ship one full CSS system plus a kit layer, then small theme overrides instead of separate themes from scratch.
- Give each main screen a standalone HTML demo with a light and dark toggle, and label the demo data as fictional.

## Related

[Interface Design](interface-design.md), [Tremor](tremor.md), [Refero Styles](refero-styles.md)
