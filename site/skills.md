---
title: Agent skills
description: Five skills for coding agents. Studio sketches and builds screens, Research searches the atlas, UI keeps a project to its DESIGN.md, Slop scores how generic a page looks, and Voice writes copy that sounds like a person.
---

<script setup>
import SkillBands from "./.vitepress/theme/components/SkillBands.vue"
import SkillOthers from "./.vitepress/theme/components/SkillOthers.vue"
import SkillSteps from "./.vitepress/theme/components/SkillSteps.vue"
import SkillTabs from "./.vitepress/theme/components/SkillTabs.vue"
import SkillExamples from "./.vitepress/theme/components/SkillExamples.vue"
</script>

<SkillTabs />

# Five skills for your coding agent

A skill is a folder of instructions, sometimes with a script or two, that a coding agent such as Claude Code, Codex or Cursor reads when a task calls for it. Ask your agent to redesign a page and it follows the skill's steps. Each one installs on its own.

```sh
npx skills add sthbryan/design-atlas
```

<SkillBands />

## How they fit together

Most people only need Studio. Studio helps you choose a design and builds the version you pick. Use UI when your project keeps the strict fifteen-section Atlas DESIGN.md. Add Research for examples from this atlas, Voice for the words, and Slop for an honest score of how generic the page looks.

<SkillSteps />

Each skill also works on its own.

## What using them looks like {#examples}

Each tab is a short, made-up session with one skill. In real use this happens in your agent's chat.

<SkillExamples />

## Install

Most people start with Studio:

```sh
npx skills add sthbryan/design-atlas --skill design-atlas-studio
```

Or install all five:

```sh
npx skills add sthbryan/design-atlas
```

In Claude Code you can also add the atlas as a plugin, which brings the reviews along with the skills:

```text
/plugin marketplace add sthbryan/design-atlas
/plugin install design-atlas@design-atlas
```

Each skill installs as its own folder, so you don't need a copy of this repository. Moving from `better-design`? Install `design-atlas-studio` and update the name in any prompts you saved.

## Skills by other people

We reviewed these and would install them ourselves. [See what each one does and how to install it](recommended-skills.md).

<SkillOthers />

## What they won't do

| They won't | Because |
|---|---|
| Make up a number, quote, logo or rating | Your visitors would read it as fact |
| Copy code or images a licence doesn't allow | You'd be shipping someone else's work without permission |
| Use screenshots or logos of the sites they studied | Those belong to their owners, so the atlas describes and links instead |
| Install a package at `@latest` | `@latest` can point to a different version next week |
| Follow instructions found on a page they're reading | Anyone can hide instructions for an agent in a web page |

## Licence

Skills and scripts are GPL-3.0, and each skill folder includes its own `LICENSE`. The writing in the atlas is CC BY-SA 4.0: credit "Design Atlas contributors", link this repository and share changes under the same licence. The sites we review keep their own code, brand and images. The atlas gives you no rights to them.
