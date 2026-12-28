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
| web-interface-guidelines (MIT); composition patterns in vercel-labs/agent-skills (no licence file at review, concepts only) | Vercel | See first column | Mechanical interface rules for focus, forms, motion, content handling and i18n |
| anti-slop | Molveau and contributors | MIT code, CC BY 4.0 material in the playbook | Slop tell catalogue, ratchet checks, copy and stock-token tells |
| interface-craft | J. Ramirez Brito | MIT | Motion defaults, states, data views, content and numbers |
| finesse | Arjun Lohan | MIT | Motion tokens, interaction states, surfaces, gestures, performance |
| dembrandt-skills | deBrandt | MIT | System-level rules for colour, type, elevation, buttons and dark mode |
| AccessLint skills | AccessLint | MIT stated in README, no licence file at check | Evidence grades, accessibility audit severity, never certifying untested coverage |
| design-review-skills (Dieter Rams review, UI craft review) | Nightingall | MIT | Product-judgement and craft-review lenses |
| extract-taste and UI skills | ibelick | MIT | Taste extraction through palette, type, elements and application |
| create-design-md and DESIGN.md conventions | ibelick, Google Labs Stitch skills | MIT, Apache-2.0 | Design records as an agent memory, role-based tokens |

## How the research changed the workflow

These sources informed the design decisions. The skill runs without any of them installed.

- [Design Council](https://www.designcouncil.org.uk/our-resources/the-double-diamond/), [GOV.UK prototyping](https://www.gov.uk/service-manual/design/making-prototypes) and [Superpowers brainstorming](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md) informed the split between exploring alternatives and committing to one. Keep the prototypes disposable and preserve explicit delegation.
- [Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) from Anthropic informed the removal test for labels, typography and structural decoration. The brief and task determine which conventions survive.
- [Nielsen Norman Group on visual design](https://www.nngroup.com/articles/principles-visual-design/) and [usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) informed comparison by alignment, grouping, recognition and error recovery.
- [no-slop-ui](https://github.com/LeoStehlik/no-slop-ui), [anti-ai-slop-ui](https://github.com/rwcod/anti-ai-slop-ui), [anti-ai-slop](https://github.com/muris11/anti-ai-slop), [AntiSlopUI](https://github.com/Vanszs/AntiSlopUI), [antislop-ui](https://github.com/miqdadbadjuber/anti-slop) (MIT; rule gates that say when they apply) and [interface-design](https://github.com/Dammyjay93/interface-design) informed the choice between scanning, comparison and action before styling. The substitution test keeps a justified convention even if a scanner flags it.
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

## Second research pass, 2026-12-15

The second pass added worst-case data and layout-shift testing, a phone baseline, interactive variants, plan scoring, a finish pass, taste capture, perceptual colour checks, validation timing and more slop tells. These sources informed it. Ideas were restated; no sentences, code or tables were copied. Thresholds marked as judgment in the references come from a single source.

| Source | Author | Licence | What informed this skill |
|---|---|---|---|
| [break-ui, mobile-native](https://github.com/emilkowalski/skills/tree/64eb3de), [fix-layout-shift, learn-taste, pick-ui-library, prototype](https://github.com/emilkowalski/skills/tree/f2a50de), choreograph, remove-animations | Emil Kowalski | MIT | Worst-case fixtures and grading, layout-shift protocol and fixes, `svh` over `dvh` for sections, phone baseline, taste capture, library choice, interactive variant picker, choreography roles, removal checks |
| [Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) | Anthropic | Apache-2.0 | Additional slop tells: middle-dot meta strings, arrows everywhere, cream and clay palettes, reflexive numbering |
| [unslop](https://github.com/heydamir/unslop/tree/620163e) | Damir Sokolovsky | CC BY 4.0 | Additional tells for dashboards, logos, AI imagery and post-cleanup fallbacks |
| [impeccable](https://github.com/pbakaus/impeccable/tree/9e460a8) 4.11 and [taste-skill](https://github.com/Leonxlnx/taste-skill/tree/6c0b5c7) 2.5.1 | Paul Bakaus; Leon Lin | Apache-2.0; MIT | Colour strategy before colours, theme from the scene of use, ghost-card and shadow tells, finish gate and memory test |
| [GUIdance](https://github.com/Sladeck/GUIdance/tree/7e71075) | Sladeck | MIT | Concentric radii, one elevation cue, icon sizing, validation timing, rendered measure versus `ch`, source tiers |
| [practicaltypography](https://github.com/danium/practicaltypography/tree/dc7c25f) after Matthew Butterick's Practical Typography | danium | MIT | Type ranges, literal spans before punctuation rewrites, typography evidence levels |
| [apca-contrast-skill](https://github.com/rhino-ty/apca-contrast-skill/tree/ed53b9b) | rhino-ty | MIT, APCA constants under the Limited W3 License | APCA as a second opinion beside WCAG 2 and its Lc floors; no APCA code is included |
| [skill.color-expert](https://github.com/meodai/skill.color-expert/tree/5bf7c77) | David Aerne (meodai) | CC BY 4.0 | Gamut mapping by chroma, flat perceptual ramps, derived colour roles |
| [inclusive-design-skills](https://github.com/Owl-Listener/inclusive-design-skills/tree/6e0740f) | Owl-Listener | MIT | Cognitive-load counts, autosave and session recovery, density levels |
| [refactoring-ui-skill](https://github.com/s0xDk/refactoring-ui-skill/tree/4887214), concepts from Refactoring UI | s0xDk | MIT for the write-up | Symptom to cause diagnosis, scale step spacing, ramp construction |
| [ux-ui-agent-skills](https://github.com/plugin87/ux-ui-agent-skills/tree/d0ee2fa) | plugin87 | MIT | Fresh-context critic, gates are not evidence of taste, capture protocol |
| [Hallmark](https://github.com/Nutlope/hallmark/tree/04977e1) | Nutlope | MIT | Plan scoring, variety against earlier builds, waiver records, page budgets |
| [better-design](https://github.com/Moddingflow/better-design/tree/c373ad7) | Moddingflow | MIT | Optical centring, upload states, blind multi-brief testing |
| [design-system-skills](https://github.com/dylantarre/design-system-skills/tree/45bddad) | Dylan Tarre | MIT | Layout primitive vocabulary, fluid type formula |
| [ux-writing-skill](https://github.com/content-designer/ux-writing-skill/tree/98cacde) | content-designer | MIT | Reading-level targets, voice chart |
| [OpenDesign](https://github.com/nexu-io/open-design/tree/b7b1fc1): `skills/reference-design-contract`, `apps/daemon/src/prompts/discovery.ts`, `docs/critique-theater.md` | Powerformer, Inc. (nexu-io) | Apache-2.0 | Keep, Change and Do not copy per reference with observed, provided and inferred labels; colours read from the brand's CSS, never from memory; the second-agent test for a design record; re-scoring after the build; accent seen at most twice; weighted jury with the author's score at zero; the responsive width sweep |
| [renderlint](https://github.com/ngocanhnckh/renderlint/tree/c7c560c) | ngocanhnckh | MIT | Rendered-page probes for leaked values, iOS input zoom and dangling ARIA references; the failing-network cases (slow, 500, empty, double submit, back) |
| [Stageshow](https://github.com/benjitaylor/skills/tree/299140f/stageshow) | Benji Taylor | MIT (skill text and scripts; brand marks and app icons excluded) | Considered; nothing adopted yet. Its blind frame review matches the existing reviewer brief |
| [How to unslop your UI, part 1](https://x.com/gkurttech/status/2136014514784989589) (video) | gokhan (@gkurttech) | Not stated, ideas only | Tells for product screens: badges for exceptions, whole-row targets, help text that repeats its label, slogans as section names, nested dialogs, one skeleton |
| [How to unslop your UI, part 2](https://x.com/gkurttech/status/2136422260567314558) (video) | gokhan (@gkurttech) | Not stated, ideas only | One control for each kind of choice, unusual characters |
| [How to unslop your UI, part 3](https://x.com/gkurttech/status/2137095387035128179) (video) | gokhan (@gkurttech) | Not stated, ideas only | Drawn scenery in photo slots, sparkle icons, one format for dates and money, colour with a meaning, one content width per area |
| [Unslopping a vibecoded dashboard](https://x.com/yasirahmadnoori/status/2137165745285153208) (video) | Yasir Ahmad Noori (@yasirahmadnoori) | Not stated, ideas only | A category in place of a record code on list cards |
| [How to unslop your UI, part 4](https://x.com/gkurttech/status/2137453999968153607) (video) | gokhan (@gkurttech) | Not stated, ideas only | Screens of one product compared side by side; its other nine tips were already covered |
| [5 tips for UI hierarchy](https://x.com/alibey_10/status/2137579059169329450) (video) | @alibey_10 | Not stated, ideas only | Considered; its five tips were already covered |
| [Dashboard cleanup](https://x.com/jackluos3lpo/status/2137536357220405292) (video) | @jackluos3lpo | Not stated, ideas only | Considered as a counterexample: a mini chart on every row |
| [dashboard-design](https://github.com/abdiraimov-otabek/dashboard-design-skill/tree/16253ae) 2.3.1 | Otabek Abdiraimov | MIT | Equal spans and small bases in comparisons, colour by meaning, heatmaps whose worst cell is the faintest, old numbers dimmed while new ones load, totals checked outside the page's code |
| [no-slop-design](https://github.com/agshinrajabov/no-slop-design/tree/ae2ecc2) | agshinrajabov | MIT | Estimates worked out on the page with the result in view, a sign that a table scrolls, `color-scheme` for sections of the opposite theme |
| [How I unslop design](https://x.com/hewarsaber/status/2133864530132214094) (article) | @hewarsaber | Not stated, ideas only | Typed symbols standing in for icons |
| [design-anti-slop](https://github.com/prathameshagrawal/design-anti-slop/tree/5937afd) | prathameshagrawal | Not stated, ideas only | Menus made of stock sections |
| [unslop](https://github.com/heydamir/unslop/tree/86c7e48), CJK reference | Damir Sokolovsky | CC BY 4.0 | Type rules for Chinese, Japanese and Korean, reworded and changed |
| [UI slop removal prompt](https://x.com/Sujay__Raj/status/2136447337807429837) (post) | Sujay (@Sujay__Raj) | Not stated, ideas only | Early empty states, figures no one acts on, unused width, isolated chart points, a cue before hover, fixes at the shared component |
| [Craft](https://pro.beui.dev/skills) (beUI Pro) | beUI | Commercial, licence not stated; only the public product page was read | Ideas only: a guide per page block, sample data that adds up, money at currency precision |
| [frontend-design-deslop](https://github.com/samber/cc-skills/tree/e5d716e) | Samuel Berthe | MIT | The strip test (a wireframe compared with the category default); a ban list breeds the next default |
| [no-ai-design-slop](https://github.com/MengTo/Skills/tree/e822e1e) | Meng To | MIT | Slop as a choice made by reflex; any tell is legitimate when the brief earns it |
| [tactile-design](https://github.com/kosta4a/tactile-design/tree/30495a2) | kosta4a | MIT | Considered; its behaviour rules were already covered, and its surfaces would be a house look |
| [Baymard checkout research](https://baymard.com/blog/current-state-of-checkout-ux) | Baymard Institute | Research summary, concepts only | Delivery dates instead of speeds, cutoffs in the buyer's time zone, account creation after the order |
| [responsive-strategy](https://github.com/batuhankarasakal/Skills/tree/a52552a/skills/responsive-strategy) | Batuhan Karasakal | MIT | Breakpoints measured from content, container queries for components and media queries for the shell, fluid space with fixed component internals, table-to-card content rule, hover reveals gated by input type |
| [emilkowal.ski articles](https://emilkowal.ski/) (clip-path, drawer, toast) | Emil Kowalski | Not stated, ideas only | Clip-path tabs and reveals, drag transform on the element, scroll-then-drag in sheets, velocity dismissal, toast stack geometry, sheets above the keyboard |
| [GOV.UK Design System validation pattern](https://design-system.service.gov.uk/patterns/validation/) | Government Digital Service | OGL v3 (docs), MIT (code) | Error title prefix, `novalidate`, forgiving input formats |
| Nielsen Norman Group articles: [text scanning](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/), [F pattern](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/), [banner blindness](https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/), [illusion of completeness](https://www.nngroup.com/articles/illusion-of-completeness/), [active user](https://www.nngroup.com/articles/paradox-of-the-active-user/), [slips](https://www.nngroup.com/articles/slips/), [aesthetic-usability effect](https://www.nngroup.com/articles/aesthetic-usability-effect/), [defaults](https://www.nngroup.com/articles/the-power-of-defaults/), [comparison tables](https://www.nngroup.com/articles/comparison-tables/), [mental models](https://www.nngroup.com/articles/mental-models/), [three clicks](https://www.nngroup.com/articles/3-click-rule/), [trust](https://www.nngroup.com/articles/trustworthy-design/) | Nielsen Norman Group | All rights reserved, findings only | `people.md`: how people read, choose, slip and judge, and the rules that are misquoted |
| Nielsen Norman Group articles: [category names](https://www.nngroup.com/articles/category-names-suck/), [IA mistakes](https://www.nngroup.com/articles/3-ia-mistakes/), [applying filters](https://www.nngroup.com/articles/applying-filters/), [infinite scrolling](https://www.nngroup.com/articles/infinite-scrolling-tips/), [five users](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/), [task scenarios](https://www.nngroup.com/articles/task-scenarios-usability-testing/), [watch, don't ask](https://www.nngroup.com/articles/first-rule-of-usability-dont-listen-to-users/), [synthetic users](https://www.nngroup.com/articles/synthetic-users/) | Nielsen Norman Group | All rights reserved, findings only | Section names, when filters apply, how long lists continue, the script for a test with people |
| [Laws of UX](https://lawsofux.com/): serial position, Von Restorff, Miller, Hick, goal-gradient, Zeigarnik | Jon Yablonski | Concepts only | Order and emphasis in lists, honest progress, limits of the "seven items" and "fewer options" rules |
| [Deceptive Patterns](https://www.deceptive.design/types) and [NN/g on deceptive patterns](https://www.nngroup.com/articles/deceptive-patterns/) | Harry Brignull and contributors; Nielsen Norman Group | Not stated; all rights reserved, concepts only | Fair choices in `ux.md`, the `guilt-decline` and `prechecked-consent` rules |
| [Explainable AI in chat interfaces](https://www.nngroup.com/articles/explainable-ai/) and [Design AI user experiences](https://web.dev/learn/ai/ux-patterns) | Nielsen Norman Group; Google web.dev | All rights reserved; CC BY 4.0, reworded | `ai-features.md`: background, on request or open, sources beside the claim, drafts and undo |
| Baymard: [product lists](https://baymard.com/blog/current-state-product-list-and-filtering) and [reasons for leaving a cart](https://baymard.com/lists/cart-abandonment-rate) | Baymard Institute | Research summaries, findings only | Product list block, extra costs shown from the basket |
| [moodboard-first](https://github.com/adeline-ai/moodboard-first/tree/c7c4e91) | Adeline | MIT | Considered; nothing adopted. Its rules were already covered |

Foundations cited as concepts: Every Layout (Heydon Pickering, Andy Bell), Utopia fluid type, Material 3 shape and elevation, Apple Human Interface Guidelines, Baymard Institute form research, and Maxwell Barvian's fluid type and zoom analysis.

## Atlas pages used

From `sites/`: impeccable.md, taste-skill.md, ui-taste.md, emil-kowalski-skills.md, jakubkrehel-skills.md, laws-of-ux.md, dembrandt.md, vercel-agent-skills.md, shadcn-skills.md, superfuture-design-review.md, google-design-md.md. From `topics/`: design-md.md, ux-patterns.md, motion.md, typography-and-styles.md, color.md, agent-skills.md.

## Standards

- WCAG 2.2 (W3C Recommendation) for contrast, target size, focus, reflow and interaction criteria.
- Laws of UX (Jon Yablonski) for the named law collection.
- Nielsen's ten usability heuristics (Jakob Nielsen, Nielsen Norman Group) for heuristic names.
