---
title: Agent skills
description: Five skills for coding agents. Studio sketches and builds screens, Research searches the atlas, UI keeps a project to its DESIGN.md, Slop scores how generic a page looks, and Voice writes copy that sounds like a person.
---

<script setup>
import AtlasSkills from "./.vitepress/theme/components/AtlasSkills.vue"
</script>

<AtlasSkills>

```sh
npx skills add sthbryan/design-atlas
```

</AtlasSkills>

<section class="sec-text">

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

</section>
