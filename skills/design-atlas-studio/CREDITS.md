# Credits

This skill was written from scratch after studying the skills and standards below. No sentences, code or assets were copied. Named concepts such as the Laws of UX, Nielsen's heuristics and WCAG criteria are restated in original words as facts; numeric values such as curves, durations and contrast thresholds are facts. Where the studied skills disagreed, `SKILL.md` states the position taken once and why.

## Skills and collections studied

| Source | Author | Licence | What informed this skill |
|---|---|---|---|
| unslop | Damir Sokolovsky | CC BY 4.0 | Quiet chrome and one bright element, audit before edits, ordered fix passes, restraint |
| impeccable | Paul Bakaus | Apache-2.0 | Craft floor, critique format, polish and harden passes, named anti-patterns |
| taste-skill (design-taste-frontend) | Leon Lin | MIT | Design dials, fixed floor versus overridable defaults, stock looks |
| design-taste (arez-xd) | arez-xd | MIT | Dials by product type, non-negotiables, realistic content |
| emil-design-eng, apple-design, animate, choreograph, gestures, review-animations and siblings | Emil Kowalski | MIT | Frequency gate, easing by job, duration table, press feedback, springs, origin-aware popovers, gesture physics |
| better-* suite (typography, colors, motion, accessibility, layout, writing, interface, UI) | Jakub Krehel | MIT | Exact typography and accessibility thresholds, state and motion rules, review severity |
| Laws of UX | Jon Yablonski and contributors | Concepts studied; no text or poster art used | Law names and decision heuristics, rewritten for practical use |
| raphael salaja skills (restraint, defaults, motion, copy, keyboard, states, forms, viewports, vitals, verify, overlays, icons, prose) | Raphael Salaja | MIT | Restraint rules, keyboard and state checks, typography and copy defaults |
| laws-of-ux, design-craft and design-qa | Fasal Zein | MIT stated in README, no licence file at review, concepts only | Gate structure, binary pass or fail checks, evidence per row |
| web-design-guidelines, composition patterns | Vercel | MIT | Mechanical interface rules for focus, forms, motion, content handling and i18n |
| anti-slop | Molveau and contributors | MIT code, CC BY 4.0 material in the playbook | Slop tell catalogue, ratchet checks, copy and stock-token tells |
| interface-craft | J. Ramirez Brito | MIT | Motion defaults, states, data views, content and numbers |
| finesse | Arjun Lohan | MIT | Motion tokens, interaction states, surfaces, gestures, performance |
| dembrandt-skills | deBrandt | MIT | System-level rules for colour, type, elevation, buttons and dark mode |
| AccessLint skills | AccessLint | MIT stated in README, no licence file at check | Evidence grades, accessibility audit severity, never certifying untested coverage |
| design-review-skills (Dieter Rams review, UI craft review) | Nightingale | MIT | Product-judgement and craft-review lenses |
| extract-taste and UI skills | ibelick | MIT | Taste extraction through palette, type, elements and application |
| create-design-md and DESIGN.md conventions | ibelick, Google Labs Stitch skills | MIT, Apache-2.0 | Design records as an agent memory, role-based tokens |

## How the research changed the workflow

These sources informed the design decisions. The skill runs without any of them installed.

- [Design Council](https://www.designcouncil.org.uk/our-resources/the-double-diamond/), [GOV.UK prototyping](https://www.gov.uk/service-manual/design/making-prototypes) and [Superpowers brainstorming](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md) informed the split between exploring alternatives and committing to one. Keep the prototypes disposable and preserve explicit delegation.
- [Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) from Anthropic informed the removal test for labels, typography and structural decoration. The brief and task determine which conventions survive.
- [Nielsen Norman Group on visual design](https://www.nngroup.com/articles/principles-visual-design/) and [usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) informed comparison by alignment, grouping, recognition and error recovery.
- [no-slop-ui](https://github.com/LeoStehlik/no-slop-ui), [anti-ai-slop-ui](https://github.com/rwcod/anti-ai-slop-ui), [anti-ai-slop](https://github.com/muris11/anti-ai-slop), [AntiSlopUI](https://github.com/Vanszs/AntiSlopUI) and [interface-design](https://github.com/Dammyjay93/interface-design) informed the choice between scanning, comparison and action before styling. The substitution test keeps a justified convention even if a scanner flags it.
- [Web Quality Skills](https://github.com/addyosmani/web-quality-skills), [webapp-testing](https://github.com/anthropics/skills/blob/main/skills/webapp-testing/SKILL.md) and [AccessLint](https://github.com/AccessLint/skills) informed the reproducible failure, retry and measurement workflow. Standards and metric sources are linked in the palette and web audit guides.

## Decisions from the companion list

On 2026-12-15, the research pass covered the 31 entries on the [previous Skills page](https://github.com/sthbryan/design-atlas/blob/d20bb3d/site/skills.md) and Anthropic Frontend Design. The reading count covers 179 distinct primary `SKILL.md` files. It excludes generated distribution copies, repeat readings, linked manuals and the third-party catalogue indexed by UI Skills. Some modules cover tooling outside the scope of this skill.

| Reading scope | Files |
|---|---:|
| First 16 entries, including both Nightingall reviews and the Muris11 loader | 17 |
| Remaining Muris11 modules | 16 |
| Anthropic Frontend Design | 1 |
| ibelick extraction and documentation, Stitch design-md, shadcn, UI UX Pro Max and interface-design | 6 |
| [Emil Kowalski](https://github.com/emilkowalski/skills/tree/8660ace) and [Vercel](https://github.com/vercel-labs/agent-skills/tree/18e8440) | 22 + 9 |
| [FasalZein](https://github.com/FasalZein/design-skills/tree/872c97f), [Jakub Krehel](https://github.com/jakubkrehel/skills/tree/f8457b0) and [AccessLint](https://github.com/AccessLint/skills/tree/4d9c575) | 4 + 17 + 7 |
| [Raphael Salaja](https://github.com/raphaelsalaja/skills/tree/80c0b85) and [Dembrandt](https://github.com/dembrandt/dembrandt-skills/tree/639cdf6) | 35 + 45 |

These decisions document where the sources agree and where we chose a narrower rule.

| Decision | Sources and limits |
|---|---|
| Preserve useful structure when removing repeated labels and containers | [unslop](https://github.com/heydamir/unslop), [Impeccable](https://github.com/pbakaus/impeccable), [Molveau anti-slop](https://github.com/molveau/skills) and [ui-polish](https://github.com/cindyeme/ui-polish). Keep a repeated action if it prevents a long return journey. |
| Choose density from the task and check it with realistic content | [Taste Skill](https://github.com/Leonxlnx/taste-skill), [design-taste](https://github.com/arez-xd/ux-ui-design-taste), [interface-craft](https://github.com/jramiresbrito/interface-craft) and [Dembrandt hierarchy](https://github.com/dembrandt/dembrandt-skills). [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) illustrates category-based generation. A category cannot determine a brand palette. |
| Separate task failure from visual polish and identify the first repair | [Superfuture](https://github.com/Superfuture/design-review), [pproenca](https://github.com/pproenca/dot-skills/tree/HEAD/skills/.curated/design-review), [humbleteam](https://github.com/humbleteam/design-review) and [Nightingall](https://github.com/Nightingall/design-review-skills). Evidence replaces an arbitrary aggregate score. |
| Measure existing roles and preserve them on redesign | [extract-taste and create-design-md](https://github.com/ibelick/skills) and [Stitch design-md](https://github.com/google-labs-code/stitch-skills). [UI Skills](https://github.com/ibelick/ui-skills) provided discovery only. |
| Compose existing controls and preserve focus across changes | [shadcn](https://github.com/shadcn-ui/ui/tree/HEAD/skills/shadcn), [Vercel composition patterns and web-design-guidelines](https://github.com/vercel-labs/agent-skills) and [FasalZein laws-of-ux](https://github.com/FasalZein/design-skills/tree/HEAD/laws-of-ux). Keep implementation advice framework independent. |
| Give feedback in place and keep frequent actions fast | [Emil Kowalski](https://github.com/emilkowalski/skills), [finesse](https://github.com/arjunlohan/finesse), [Raphael Salaja’s restraint](https://github.com/raphaelsalaja/skills) and [Jakub Krehel’s better-ui](https://github.com/jakubkrehel/skills). Use a single visible result for routine changes. |

## Atlas pages used

From `sites/`: impeccable.md, taste-skill.md, ui-taste.md, emil-kowalski-skills.md, jakubkrehel-skills.md, laws-of-ux.md, dembrandt.md, vercel-agent-skills.md, shadcn-skills.md, superfuture-design-review.md, google-design-md.md. From `topics/`: design-md.md, ux-patterns.md, motion.md, typography-and-styles.md, color.md, agent-skills.md.

## Standards

- WCAG 2.2 (W3C Recommendation) for contrast, target size, focus, reflow and interaction criteria.
- Laws of UX (Jon Yablonski) for the named law collection.
- Nielsen's ten usability heuristics (Jakob Nielsen, Nielsen Norman Group) for heuristic names.
