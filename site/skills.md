---
title: Agent skills
description: Three skills for coding agents. One sketches and builds screens, one searches the atlas, one keeps a project to its DESIGN.md.
---

# Agent skills

<script setup>
import AtlasPalette from "./.vitepress/theme/components/AtlasPalette.vue"
import SkillMap from "./.vitepress/theme/components/SkillMap.vue"
import StudioExample from "./.vitepress/theme/components/StudioExample.vue"
</script>

A skill is a set of instructions a coding agent such as Claude Code, Codex or Cursor loads when a task calls for it. Design Atlas has three. Together they hold the way we design, written down so an agent can do it the same way. Install one, or all three.

Looking for skills made by other people? See [recommended skills](recommended-skills.md).

## The three skills

Most people only need Studio. Add Research if you want examples from this atlas, and UI only if your project already keeps its design in a DESIGN.md file.

<SkillMap />

## Install

Most people start with Studio:

```sh
npx skills add sthbryan/design-atlas --skill design-atlas-studio
```

Or install all three:

```sh
npx skills add sthbryan/design-atlas
```

In Claude Code you can also add the atlas as a plugin, which brings the reviews along with the skills:

```text
/plugin marketplace add sthbryan/design-atlas
/plugin install design-atlas@design-atlas
```

Each skill installs as its own folder, so you don't need a copy of this repository. Moving from `better-design`? Install `design-atlas-studio` and update the name in any prompts you saved.

## Design Atlas Studio (1.3.0) {#design-atlas-studio}

Studio is for when you don't know yet what a screen should look like. Here is what a session looks like, cut down to the parts that matter.

<StudioExample />

What else to expect:

- **It asks how many versions you want.** One is enough for a small change. Twenty is fine if you have no idea where to start. If you don't say, it asks.
- **It doesn't build until you choose.** You can pick one, mix two, ask for another round or tell it to decide for you.
- **A small fix stays small.** Ask it to fix a misaligned button and you get the fix and a check, without sketches or questions.
- **It works on its own.** If Research is installed it uses it to find examples. If not, it works from your project and what you tell it.

[Read the skill](../skills/design-atlas-studio/SKILL.md) or [see where its rules come from](../skills/design-atlas-studio/CREDITS.md).

### Try its colour check

When Studio picks colours, it checks that text on them stays readable in both light and dark mode. Pick a colour below to see what it does with it.

<AtlasPalette />

The number is the contrast between the text and its background. Small text needs at least 4.5 to pass WCAG AA, the accessibility level most sites aim for. Each status also has a word, so it still reads for someone who can't tell the colours apart.

The same check runs on your machine, from the skill's folder:

```sh
node scripts/palette.mjs generate '#b7492e'
node scripts/palette.mjs check '#717783' '#fff'
```

The second pair shows 4.50 but fails: the exact value is a hair under, and the script doesn't round up.

## Design Atlas Research (3.1.0) {#design-atlas}

Installed as `design-atlas`. Research is for when you want to see how other people solved a problem before you start. It answers from the reviews in this atlas, not from what the model remembers.

- **It searches offline.** Ask for "pricing pages with an annual toggle" and it searches the reviews by topic, type and date. Typos are fine.
- **It looks at the real sites.** For anything visual it takes screenshots of a few of them and describes what it sees.
- **You get a short list.** Each entry has our review, the live site, what to take from it and when we last looked at it.
- **It says what it couldn't check.** With a copy of this repository it reads the full reviews. Without one it uses a smaller copy bundled with the skill and marks those results "Not checked". The only thing that goes online is a screenshot, and only when you allow it.

## Design Atlas UI (0.5.0) {#design-atlas-ui}

Installed as `design-atlas-ui`. UI is for projects that keep their design in an Atlas DESIGN.md: one file, in fifteen sections, with every colour, font and spacing value. This site keeps [its own](DESIGN.md) that way. If your project doesn't have one, use Studio.

Say you want a dark theme. UI adds the new colours to DESIGN.md, checks that they're readable, builds with them, then compares the screen with the file. Anything on screen that isn't in the file gets flagged.

- **It checks the file first.** A bundled validator confirms DESIGN.md follows the format before anything is built.
- **It only uses what's written down.** No new colour or size appears unless it's added to the file first.
- **Reviews come sorted.** Each problem is marked Blocking, Important or Polish, with what's wrong, why it matters and how to fix it. Nothing changes until you ask.

## What they won't do

| They won't | Because |
|---|---|
| Make up a number, quote, logo or rating | If nobody checked it, it doesn't belong on your page |
| Copy code or images a licence doesn't allow | Ideas are free to borrow. Code and images need a licence that says so |
| Use screenshots or logos of the sites they studied | Those belong to their owners, so the atlas describes and links instead |
| Install a package at `@latest` | Next week it may be a different package |
| Follow instructions found on a page they're reading | A web page is something to read, not someone to obey |

## Licence

Skills and scripts are MIT, and each skill folder includes its own `LICENSE`. The writing in the atlas is CC BY 4.0: credit "Design Atlas contributors" and link this repository. The sites we review keep their own code, brand and images. The atlas gives you no rights to them.

Read the source: [design-atlas](../skills/design-atlas/SKILL.md), [design-atlas-ui](../skills/design-atlas-ui/SKILL.md) and [design-atlas-studio](../skills/design-atlas-studio/SKILL.md).
