---
title: Agent skills
description: Three skills for coding agents. Studio sketches and builds screens, Research searches the atlas, and UI keeps a project to its DESIGN.md.
---

# Agent skills

<script setup>
import AtlasPalette from "./.vitepress/theme/components/AtlasPalette.vue"
import SkillMap from "./.vitepress/theme/components/SkillMap.vue"
import SkillExamples from "./.vitepress/theme/components/SkillExamples.vue"
</script>

A skill is a folder of instructions, sometimes with a script or two, that a coding agent such as Claude Code, Codex or Cursor reads when a task calls for it. Ask your agent to redesign a page and it follows the skill's steps. Design Atlas has three, and each one installs on its own.

Looking for skills made by other people? See [recommended skills](recommended-skills.md).

## The three skills

Most people only need Studio. Add Research if you want examples from this atlas, and UI only if your project already keeps its design in a DESIGN.md file.

<SkillMap />

## What using them looks like {#examples}

Each tab is a short, made-up session with one skill. In real use this happens in your agent's chat.

<SkillExamples />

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

## Design Atlas Studio (1.3.1) {#design-atlas-studio}

Studio is for when you don't know yet what a screen should look like. The [Studio tab above](#examples) shows a full session.

If you don't say how many versions you want, it asks. One is enough for a small change. Twenty is fine if you have no idea where to start. Then it waits for you: pick one, mix two, ask for another round or tell it to decide.

Small jobs skip all that. Ask it to fix a misaligned button and you get the fix and a check, with no sketches and no questions.

Studio doesn't need the other two skills. If Research is installed it uses it to find examples. If not, it works from your project and what you tell it.

[Read the skill](../skills/design-atlas-studio/SKILL.md) or [see where its rules come from](../skills/design-atlas-studio/CREDITS.md).

### Try its colour check

When Studio picks colours, it checks that text on them stays readable in both light and dark mode. Pick a colour below to see what it does with it.

<AtlasPalette />

The number is the contrast between the text and its background. Small text needs at least 4.5 to pass WCAG AA, the accessibility level most sites aim for. Each result is also written out as a word for anyone who can't tell the colours apart.

The same check runs on your machine, from the skill's folder:

```sh
node scripts/palette.mjs generate '#b7492e'
node scripts/palette.mjs check '#717783' '#fff'
```

The second pair shows 4.50 but fails: the exact value is a hair under, and the script doesn't round up.

## Design Atlas Research (3.4.0) {#design-atlas}

Installed as `design-atlas`. Research is for when you want to see how other people solved a problem before you start. Its answers come from the reviews in this atlas, so you can open each one and see when we last checked the site.

Ask for "pricing pages with an annual toggle" and it searches the reviews offline by topic, type and date. Typos are fine. For anything visual it screenshots a few of the live sites and describes what it sees. You get a short list: our review, the live site, what to take from it and the date we last looked.

With a copy of this repository it reads the full reviews. Without one it uses a smaller copy bundled with the skill and marks those results "Not checked". The only thing that goes online is a screenshot, and only when you allow it.

## Design Atlas UI (1.0.0) {#design-atlas-ui}

Installed as `design-atlas-ui`. UI is for projects that keep their design in an Atlas DESIGN.md: one file, in fifteen sections, with every colour, font and spacing value. This site keeps [its own](DESIGN.md) that way. If your project doesn't have one, use Studio.

Before building anything, a bundled validator checks that DESIGN.md follows the format. After that, UI only uses what's in the file: a new colour or size goes into DESIGN.md before it can appear on screen. Once the screen is built, it compares it with the file and flags anything that isn't there. The [UI tab above](#examples) shows this with a dark theme.

When it reviews a screen, it marks each problem Blocking, Important or Polish and says what's wrong, why it matters and how to fix it. Nothing changes until you ask.

## What they won't do

| They won't | Because |
|---|---|
| Make up a number, quote, logo or rating | Your visitors would read it as fact |
| Copy code or images a licence doesn't allow | You'd be shipping someone else's work without permission |
| Use screenshots or logos of the sites they studied | Those belong to their owners, so the atlas describes and links instead |
| Install a package at `@latest` | `@latest` can point to a different version next week |
| Follow instructions found on a page they're reading | Anyone can hide instructions for an agent in a web page |

## Licence

Skills and scripts are MIT, and each skill folder includes its own `LICENSE`. The writing in the atlas is CC BY 4.0: credit "Design Atlas contributors" and link this repository. The sites we review keep their own code, brand and images. The atlas gives you no rights to them.

Read the source: [design-atlas](../skills/design-atlas/SKILL.md), [design-atlas-ui](../skills/design-atlas-ui/SKILL.md) and [design-atlas-studio](../skills/design-atlas-studio/SKILL.md).
