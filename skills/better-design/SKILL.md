---
name: better-design
description: A complete design skill for web and product interfaces. Sets a defensible visual direction, applies UX principles, records the system in DESIGN.md, then builds, polishes or reviews UI with evidence. Use for new pages, components or flows, redesigns, fixing generic or AI-looking screens, design systems and design audits. For reference research alone use design-atlas; for the atlas DESIGN.md validator workflow use design-atlas-ui.
license: MIT
metadata:
  version: "1.0.0"
---

# Better Design

Design is a chain of decisions: who it serves, what it should feel like, how the system holds that feeling, how the screen performs it, and what the evidence proves. This skill keeps that chain intact from first question to final report.

It is standalone. Everything needed is in this folder, so it works without the Design Atlas or any other skill installed.

## Two layers, one order of authority

**The floor never moves.** Accessibility, legible contrast, honest content, working controls, keyboard access, readable type and a layout that does not break at real widths are not taste calls. Do not trade them away for a look.

**Taste is defaults with a reason.** Colours, type, density, motion and ornament follow the dials you set for this product. Override a default only when the product or the brief earns it, and state the reason in one line. Overriding because it was easier is slop.

When sources disagree, the higher one wins:

1. The user's brief for this task.
2. The project's DESIGN.md, tokens and written conventions.
3. The defaults in this skill and its references.
4. References and inspiration. They supply ideas, never values.

If the brief asks for something on the floor, name the clash once and then follow the brief; record the exception. If the brief asks for a default to change, follow it without a lecture.

## Modes

Pick the smallest mode that fits the ask. Do not run the full ceremony for a one-line fix.

| Mode | Use when | Runs |
|---|---|---|
| Shape | A new screen, page, component or flow | Steps 0 to 8 |
| Redesign | An existing screen changes its look or structure | Steps 0, 1, 2, 3, 4, 5, 7, 8. Keep what works |
| Polish | A screen is mostly designed and needs refinement | Steps 0, 2 if direction is unclear, 6, 7, 8. Fix only what is wrong |
| System | DESIGN.md, tokens or a component library is the deliverable | Steps 0, 1, 2, 3, 7, 8 |
| Review | The user asks to audit, critique or check readiness | Steps 0, 7 and 8, read-only until fixes are requested |

Scale the work: a small tweak inside an existing system still clears the floor for what it touches. A review that finds a usable screen says so plainly and suggests small, exact refinements instead of inventing a redesign.

## Workflow

```text
- [ ] 0. Task and project read
- [ ] 1. Dials set for this product
- [ ] 2. Direction chosen and checked against the default
- [ ] 3. DESIGN.md and tokens written or confirmed
- [ ] 4. Flow, hierarchy and states shaped
- [ ] 5. Screen built from tokens and native elements
- [ ] 6. Feel pass: states, spacing, type, colour, motion, copy
- [ ] 7. Verified with rendered evidence
- [ ] 8. Reported, with the record updated
```

### 0. Read before deciding

Record in a few lines:

- The job of the screen, the audience, where they use it, and the one action that matters most.
- Existing DESIGN.md, PRODUCT.md, tokens, theme files and component library. Reuse what exists; extend it before replacing it.
- Stack, framework, styling system, icon set, motion tools and font loading. Read the manifest before importing anything.
- The design surface: marketing, product, reading, transactional, editorial or brand. Surfaces have different density and expression budgets.
- Real constraints: supported widths, themes, locales, accessibility requirements, performance budget and deadlines.
- What a redesign must preserve: routes, data, working flows, copy with legal or factual weight, known user habits.

If the project already has a design system, it wins. Never add a second component or animation library when one is already installed.

### 1. Set the dials

Infer, do not interrogate. Set three dials from 1 to 10 before choosing any visual default:

- **Expression:** 1 to 3 quiet, 4 to 7 distinctive, 8 to 10 art-directed.
- **Density:** 1 to 3 airy, 4 to 7 balanced, 8 to 10 compact.
- **Motion:** 1 to 3 minimal feedback, 4 to 6 purposeful, 7 to 10 expressive.

Useful starting points, to adjust as the product demands:

| Product | Expression | Density | Motion |
|---|---|---|---|
| Operations tool or admin console | 3 to 5 | 7 to 10 | 1 to 3 |
| Finance or analytics dashboard | 2 to 4 | 7 to 10 | 1 to 3 |
| Consumer app | 4 to 7 | 4 to 7 | 4 to 7 |
| Marketing or launch page | 5 to 8 | 2 to 5 | 4 to 7 |
| Editorial or luxury brand | 5 to 8 | 1 to 4 | 2 to 5 |
| Portfolio or creative studio | 7 to 10 | 1 to 4 | 5 to 8 |

Name the dials in one line in the record. If a choice ignores a dial, say why. This is the first defence against every project ending up with the same card grid and the same timing.

### 2. Commit to a direction

Write five lines before any tokens or code:

```text
Audience and job: who uses this, where, and the one thing they came to do.
Subject world: the materials, objects, language or data this look belongs to.
Signature element: one element only this product could have.
Will not: three to five specific defaults this direction rejects.
References: two to five sources, each with what you take and what you ignore.
```

The subject world is the main lever against generic output. Take it from the product's own world, not from the category's usual look. "A dispatch board for a regional parcel depot" settles type and layout arguments; "clean and modern" settles nothing.

**Quiet chrome, one bright element.** Navigation, buttons, surfaces and body copy stay quiet, built from tinted neutrals and one accent. Put the richness into one or two content moments people remember: the product itself, a real chart, a map, a rendered object, a strong photograph, a crafted empty state. Slop spreads effects over the chrome; craft concentrates them.

Then run the anti-default check in [references/direction.md](references/direction.md): write the default plan for this surface or named style, compare on structure, type, palette, signature, imagery and motion, and revise if three or more axes match.

### 3. Record the system in DESIGN.md

Before components, write or update `DESIGN.md` at the project root using [references/design-md.md](references/design-md.md). If the project already has one, update it in place; do not replace it wholesale or keep two sources of truth.

It records nine things: essence and direction, colour roles with light and dark values, type roles, space and shape, elevation, motion tokens, component states, product-specific do's and don'ts, and open decisions.

Turn it into a token file (CSS custom properties, Tailwind theme, DTCG JSON, platform theme) before writing components. Every colour, size, radius, border, shadow, duration and easing in a component comes from a token. When a role has no token, add one to DESIGN.md and the token file together.

Choose the type, colour, spacing and motion values from their references:

- [references/typography.md](references/typography.md) for families, scale, spacing, wrapping and numerals.
- [references/color.md](references/color.md) for roles, contrast, themes, data colour and gradients.
- [references/layout.md](references/layout.md) for spacing, grids, surfaces, elevation, shape and responsive rules.
- [references/motion.md](references/motion.md) for durations, curves, springs and interaction timing.

### 4. Shape the flow and states

Before pixels, answer:

- What is the primary action on this screen? It gets one clear visual weight; everything else is secondary.
- What does the user see first, second and third? The hierarchy should survive a squint test and a grayscale screenshot.
- What are the entry points, exits, empty states, errors and success states? A screen with only a happy path is unfinished.
- What does the user bring with them: a search term, a filter, a half-filled form, a selection? Keep that context on screen.
- What happens with zero items, one item, many items, the longest real value, an unbroken URL, and a failed request?

Use [references/ux.md](references/ux.md): laws of UX as decision heuristics, usability heuristics, forms, navigation, feedback and data views. For component behaviour, read [references/interaction.md](references/interaction.md).

### 5. Build the screen

Apply the direction in this order: structure and hierarchy, then type, then colour, then surfaces, then details, then motion. Building effects first invents a different page.

- Use semantic HTML first: `button` for actions, `a` for navigation, `label` with its control, headings in order, landmarks, lists, tables and native dialogs where they fit.
- Compose from existing components before creating new ones. Build one accessible primitive and reuse it.
- Choose one icon family and one stroke weight; import icons through one local module. Decorative icons are hidden from assistive tech; icon-only controls have accessible names.
- Use real layout (flex, grid, container queries) before JavaScript measurement. Let content define height.
- Build the responsive behaviour from the smallest width up, and test in between breakpoints, not only at them.
- Keep the DOM and CSS lean. Delete before adding: reuse, simplify, use the platform, and only then add a dependency or abstraction.
- When the brief is a redesign, keep structure where it works, keep copy with factual weight, and change the layer the brief names. Do not turn a polish request into a rebuild.

### 6. Polish the feel

The difference between finished and nearly finished is here. Run this pass on the whole screen. [references/interaction.md](references/interaction.md) and [references/motion.md](references/motion.md) own the details.

- **States:** every interactive control has hover (pointer only), focus-visible, active or pressed, disabled if applicable, and loading where a request follows. Data views have loading, empty and error states.
- **Press and focus:** buttons respond on press with a small scale or surface shift; focus rings are visible, offset from the edge and never removed without a replacement.
- **Spacing:** siblings share a rhythm, groups sit closer inside than apart, more space sits above a heading than below it. Fix uneven gaps before adding decoration.
- **Type:** heading levels descend with size, long body text has a measure cap and enough leading, changing numbers stay still, no widows or clipped text at real content lengths.
- **Colour:** every state is readable in every theme; hover and selected states do not rely on colour alone; disabled content is clearly disabled, not invisible.
- **Optical alignment:** icons, punctuation and round shapes often need a pixel or two of adjustment. Align to the reading edge, not to the box.
- **Copy:** controls name their action, errors say what failed and how to recover, empty states say what will appear and what to do. No placeholder prose ships.
- **Motion:** only motion that explains cause, state or spatial change survives. Remove decorative loops, animation on high-frequency actions and animation on keyboard-initiated actions.
- **Danger:** destructive actions either confirm or offer undo. Match friction to reversibility.
- **Restraint:** remove controls, badges, counts and captions nobody asked for, and any feedback the screen already shows.

### 7. Verify with evidence

Follow [references/review.md](references/review.md). Inspect the rendered result, not only the source. A check you could not run is `Not verified`, never `PASS`. A token value read from source is not a measurement of the rendered result.

At minimum, when the host can render the page:

- Screen widths: 320px, 390px, 768px, 1280px and the widest supported width. Check each shipped theme and system light and dark if supported.
- Zoom and text: 200% browser zoom, text resize, no horizontal scroll at 320px, long real content, unbroken words and URLs.
- Interaction: keyboard through the flow in visual order, every focus stop visible, dialogs trap and return focus, Esc closes what it should, no keyboard trap.
- Touch: tap targets large enough, spacing between adjacent targets, hover-only affordances not required on touch.
- Accessibility: automated scan if available, plus manual checks of names, roles, contrast, error announcement and reduced motion.
- Motion: with reduced motion on, content remains readable and usable; with it off, animation does not jank or block input.
- Content: no invented metrics, logos, testimonials, names or prices; every number has a source or a visible placeholder label.

If the host cannot render, inspect source and mark every visual claim `Not visually verified`. Ask for a screenshot when the user can share one.

### 8. Report and update the record

A review or build report uses one format: **What, Why, Fix** per finding, ranked **Blocking**, **Important** and **Polish**, with a coverage table and a ship verdict. Keep every heading; write "No findings" under an empty one. Templates and severity definitions are in [references/review.md](references/review.md).

- **Blocking:** floor failures: inaccessible controls, unreadable contrast, broken layout at supported widths, dead or missing controls, dishonest content, data-loss risk.
- **Important:** missing states, broken hierarchy, slop tells, confusing flow, inconsistency with DESIGN.md, weak responsive behaviour, missing error recovery.
- **Polish:** optical alignment, rhythm, microcopy, motion feel, small refinements.

Update DESIGN.md with decisions made during the work, marked `inferred` where uncertain. Record references, values and rejected options so the next session does not relitigate them.

## Core numbers

These defaults cover most situations. Project tokens override them; the references explain when and why.

| Area | Default |
|---|---|
| Text contrast | 4.5:1 normal text, 3:1 large text (24px regular or 18.66px bold) and meaningful UI boundaries |
| Focus ring | Visible, at least 3:1 against adjacent colours, 2px or 3px thick, offset 2px, never removed |
| Target size | 24×24 CSS px minimum (WCAG 2.2 AA), 44×44 for primary touch controls; undersized targets need spacing |
| Inputs on iOS | 16px font minimum so focus does not trigger zoom |
| Body text | 16px base, line-height 1.5 to 1.6, measure 60 to 75 characters, weight 400 or heavier below 18px |
| Display and headings | line-height 1.05 to 1.3, tracking -0.01 to -0.03em at 24px and above, floor -0.04em |
| Labels | Uppercase labels at 14px or less take +0.05em tracking; body tracking stays 0 |
| Spacing | 4px base step: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128 |
| Shape | Three or four radius roles, one elevation language, no radius zoo |
| Height | `100dvh` or `100svh` for full-height mobile sections, never `100vh` alone |
| Motion durations | Press 100 to 160ms, tooltips 125 to 200ms, dropdowns 150 to 250ms, popovers and overlays 200 to 300ms, large or full-screen up to 450ms; exits one tier shorter |
| Easing | Enter and exit `ease-out`; move or morph `ease-in-out`; hover and colour `ease`; constant loops `linear`; never `ease-in` on UI |
| Curves | `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, drawer `cubic-bezier(0.32, 0.72, 0, 1)`, standard `cubic-bezier(0.2, 0, 0, 1)` |
| Press scale | 0.96 to 0.97, never below 0.95, disabled controls never scale |
| Entrances | `opacity: 0` plus `scale(0.95 to 0.97)` or `translateY(8 to 12px)`; never `scale(0)` |
| Stagger | 30 to 80ms between items, one staggered group per view, never blocks interaction |
| Springs | Functional default `bounce: 0`; bounce 0.1 to 0.3 only after a gesture carried momentum |
| Breakpoints | Set by content, checked at 320, 390, 768, 1280 and your widest layout |

## Slop tells

Search the changed files and the rendered screen. Target count is zero unless the brief explicitly asks for the effect.

| Detect | Replace |
|---|---|
| Purple, violet or indigo to blue or pink gradients; glowing orbs; gradient text | Intentional surfaces, one accent, emphasis by size or weight |
| Glass blur on static cards; halo shadows; grain over gradients | Opaque surfaces, soft offset shadows only where elevation means something |
| Emoji as icons or labels, sparkle badges, "New ✨" | One icon set, plain labels, real status |
| A pill or eyebrow above the headline repeating the heading | Let the heading stand; move context into the body |
| Three identical icon, heading, text cards; hero metric with three stat cards | A content-shaped layout built from real data |
| Three pricing cards with a "Most popular" badge, copied verbatim | A pricing layout shaped by this product's actual plans |
| Fake logos, "Trusted by 10,000+", invented testimonials, names, avatars, ratings | Real content, or a labelled placeholder |
| Browser bars, terminal frames or phone bezels drawn in markup | A real screenshot from the product, or nothing |
| Indigo/violet accent by default, fonts picked by category reflex | Values chosen from the dials and subject world |
| Serif italic accent words in headings; Space Grotesk with Instrument Serif by reflex | Emphasis by weight or colour; type chosen for this product |
| Monospace as a technical costume outside code, data or measurement | The body face, or monospace with a real job |
| Light weights below 18px; grey body text on coloured surfaces | Weight 400 or more, secondary colour tinted toward its surface |
| Fade-up on every section; hover lift or zoom on every card; cursor-following glow | One purposeful entrance; hover feedback on the thing itself |
| Infinite pulsing dot, badge or glow that marks no live state | Static or real live indicator |
| Carousel that auto-advances without pause; marquee of logos | User-controlled carousel; real proof or none |
| `transition: all`, `scale(0)` entrances, `ease-in` on UI | Named properties, scale 0.95 to 0.97 with opacity, `ease-out` |
| `href="#"`, dead buttons, placeholder-only links, toggles that save nothing | A real destination or handler, or remove it |
| `outline: none` without replacement; clickable `div`; unlabeled icon button | Focus-visible ring, native `button`, accessible name |
| Placeholder as the only label; submit disabled until validation | Visible label, enabled submit, inline errors on submit |
| `hover:scale-*` entertainment on every control; missing `:active` feedback | Subtle press state on pressable controls only |
| One-sided colour stripe on cards or alerts | Full border, soft tint, icon and label, or nothing |
| Nested cards and every block boxed in a rounded container | Spacing and alignment first; reserve containers for real grouping |
| 100vh mobile sections; fixed heights that clip; horizontal scroll at 320px | `100dvh`, min-height, fluid layout |
| Justified body text, lines beyond 75 characters, missing measure cap | Start-aligned text with a max width |
| Redundant toasts for visible results; confirmations for reversible actions | Let the screen show the result; undo instead of confirm where faster |
| Buzzword copy: seamless, elevate, unlock, supercharge, next-level, revolutionise, effortless | Plain words that name the task and the object |
| "It's not just X, it's Y", stacked exclamation marks, ALL CAPS shouting | One direct claim, sentence case, punctuation that stays calm |

## Restraint

- Build only what the ask needs. An unrequested section, badge, count, icon inside a button, sound or decorative effect is a finding, not initiative.
- Choose local state before a store, a fixed value before a setting, a plain function before a single-use abstraction, and inline code before a new file.
- Do not add a toast or dialog for a result the screen already shows.
- When the user says remove, delete the code, styles, tokens, routes, tests and entry points together. Deleting an animation also deletes its hidden start state and timers waiting on it.
- Do not reformat, rename or upgrade around the change. Leave no debug output, scratch files or commented-out code.

## Review in brief

A review is read-only until the user asks for fixes. Read the project and DESIGN.md, look at the rendered screen if possible, then report:

1. **What** happened, **Why** it matters, **Fix** with exact values or steps.
2. Severity per finding: Blocking, Important, Polish.
3. A checks table: area, result (`Pass`, `Fail`, `Not verified`), evidence (file and line, command output, measured value, screenshot description).
4. A verdict: **Ship**, **Ship after fixes**, or **Not ready**, with one sentence of reasoning.

Never approve what you did not read or see. Do not invent a finding to fill a section, and do not rewrite a good screen to look busy.

## Before you finish

| Detect | Fix |
|---|---|
| A screen with no direction, or a direction full of adjectives | Rewrite the five lines with a concrete subject world and signature element |
| Three or more axes matching the default or stock style | Revise the plan and say what changed |
| Values in components that are not tokens | Add the role to DESIGN.md and the token file, then use it |
| Missing hover, focus, active, disabled, loading, empty or error state | Add the state and its tokens |
| A visual claim made from source alone | Render it or mark `Not visually verified` |
| An accessibility check not run | Mark `Not verified`; do not imply it passed |
| Invented content, numbers, logos or quotes | Replace with real data or a clearly labelled placeholder |
| A destructive action with no confirm or undo | Add one, matched to reversibility |
| A truncated value with no way to read it fully | Add a title, tooltip on hover and focus, or an expand path |
| Motion without a reduced-motion path | Keep opacity or colour change, remove movement and momentum |
| Emojis, mixed icon styles or dead controls | One icon set, real handlers |
| A finding with no evidence or file reference | Add evidence or drop the finding |

## Companion skills

- **`design-atlas`** finds reviewed references, checks licences and can capture shortlisted public sites with its headless `scripts/shot.mjs` helper when a local Chromium-based browser is present. Use it when research or a reference brief is the task.
- **`design-atlas-ui`** applies a specific DESIGN.md format with its bundled validator and its own resolved visual values. When a project already follows that skill, its DESIGN.md and validator win over the defaults here.
- This skill works alone. Do not stop to ask for another skill when it is absent.

## References

| Topic | File |
|---|---|
| Dials, direction record, anti-default check, stock looks, referencing | [references/direction.md](references/direction.md) |
| UX laws, heuristics, flows, feedback, data views | [references/ux.md](references/ux.md) |
| Type families, scale, spacing, wrapping, numerals | [references/typography.md](references/typography.md) |
| Colour roles, contrast, themes, data colour, gradients | [references/color.md](references/color.md) |
| Spacing, composition, surfaces, shape, responsive, performance | [references/layout.md](references/layout.md) |
| Motion decisions, tokens, patterns, gestures, reduced motion | [references/motion.md](references/motion.md) |
| Component states, forms, overlays, keyboard, touch | [references/interaction.md](references/interaction.md) |
| Voice, microcopy, errors, numbers, honesty, i18n | [references/content.md](references/content.md) |
| WCAG 2.2 AA floor, focus, keyboard, ARIA, testing | [references/accessibility.md](references/accessibility.md) |
| Review process, severity, evidence, verification checklist | [references/review.md](references/review.md) |
| DESIGN.md template, token naming, worked record | [references/design-md.md](references/design-md.md) |
