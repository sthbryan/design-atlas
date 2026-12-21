# DESIGN.md

DESIGN.md is the project's design memory: the decisions a new session or a new teammate can read before touching UI. It records intent and values, not code tutorials. Keep it at the project root, keep one per project, and keep it in step with the tokens and components.

## Contents

- [When to use it](#when-to-use-it)
- [Record format](#record-format)
- [Section guide](#section-guide)
- [Token naming](#token-naming)
- [Compact example](#compact-example)
- [Deciding what belongs in the system](#deciding-what-belongs-in-the-system)
- [Keeping it current](#keeping-it-current)
- [When the project already has a design file](#when-the-project-already-has-a-design-file)
- [Review checklist](#review-checklist)

## When to use it

Write or update DESIGN.md when:

- starting a new product, page family or design system
- changing the visual direction, palette, type scale or motion tokens
- fixing slop or redesigning a screen, so the new direction is recorded once
- an agent needs to build multiple screens consistently across sessions

The test of a good record: a second agent that has only DESIGN.md and the brief could build the first screen without asking a question. Write constraints, not adjectives: "one warm accent, no glow" instead of "premium".

Skip a full DESIGN.md for a one-line tweak inside an already documented system; update the relevant line if a token changes. Do not create a second design document beside DESIGN.md. If the project uses a different file name or format (design tokens, PRODUCT.md, a theme file), extend that source of truth instead of maintaining competing files.

## Record format

Nine short sections. Tables are preferred; keep cells short. If a project uses the stricter fifteen-section DESIGN.md format from the sibling `design-atlas-ui` skill, that format and its validator win for that project.

```markdown
# DESIGN.md

Direction: one-line description of this product's look and its source.

## 1. Essence
- Audience and job:
- Personality and dials (Expression / Density / Motion):
- Subject world:
- Signature element:
- Will not do:

## 2. Colour
| Role | Token | Light | Dark | Use | Contrast pair |
|---|---|---|---|---|---|
| ground | --color-ground | <hex> | <hex> | Page background | with text <ratio from colour.mjs> |
| text | --color-text | <hex> | <hex> | Body and headings | with ground, surface |
| ... | | | | | |

## 3. Typography
| Role | Family | Size | Line height | Weight | Tracking | Use |
|---|---|---|---|---|---|---|
| body | system sans stack | 16px | 1.5 | 400 | 0 | Default text |
| h2 | system sans stack | 32px | 1.2 | 600 | -0.015em | Section titles |
| ... | | | | | | |

## 4. Space and shape
- Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64 (describe use per step)
- Radius: sm 4px controls, md 8px inputs, lg 12px cards, pill for badges only
- Container: 1200px max, content measure 65ch
- Breakpoints: 36rem, 48rem, 64rem, 80rem

## 5. Elevation and surfaces
| Level | Token | Value | Use |
|---|---|---|---|
| 0 | --surface-flat | none | Page sections |
| 1 | --shadow-raised | 0 1px 2px ... | Popover, menu |

## 6. Motion
| Token | Value | Use |
|---|---|---|
| --dur-fast | 150ms | Hover, press |
| --dur-base | 200ms | Toggles, tabs |
| --dur-slow | 300ms | Dialogs, drawers |
| --ease-out | cubic-bezier(0.23, 1, 0.32, 1) | Enter and exit |
| --ease-in-out | cubic-bezier(0.77, 0, 0.175, 1) | On-screen movement |

Reduced motion: remove transforms and springs, keep a 100ms opacity change.

## 7. Components and states
| Component | Tokens | States |
|---|---|---|
| Primary button | accent bg, on-accent text, radius sm, 44px height | hover accent-hover, active scale 0.97, focus ring 3:1, disabled text-disabled, loading spinner |
| Input | surface, border-strong, radius md | focus ring, invalid danger border + message, disabled |
| Data table | ... | empty, loading, error, stale row tint |

## 8. Do and Don't
- Do: ...
- Don't: ...

## 9. Open decisions
- Inferred values:
- Not verified:
- Rejected options:
```

Use real values if the project already has them; use placeholders only while designing and replace them before implementation is called done.

## Section guide

**Essence.** The five-line direction condensed. This is what stops the next session from inventing a different personality. Name the dials explicitly so density and motion arguments have a reference.

**Colour.** Roles, not swatches with names like "blue". Include every colour used in components. Record both themes and a contrast pair for every foreground/background use, with the computed ratio. Note which neutrals are tinted and how. If the brand has a secondary colour, name its job.

**Typography.** Families with fallback stacks, role scale, weights actually loaded, and usage rules. Include tracking and line-height with each role. Name any font substitutes or system stacks. Note that only used weights are loaded.

**Space and shape.** Spacing steps and what each step is for; container widths; radius roles; breakpoint values. If the design has a distinct shape language (sharp corners, pill chips only), say it and say why.

**Elevation and surfaces.** The surface layers and shadow levels in order. State whether borders or shadows carry elevation. Record scrim colour and opacity for overlays. Note dark-mode elevation approach.

**Motion.** Duration and easing tokens, spring presets, what animates and what never does, reduced-motion behaviour. This is the easiest section to forget and the hardest to reverse-engineer later.

**Components and states.** Table of main components with tokens and states. Cover at least buttons, inputs, links, cards or rows, navigation, tables, dialogs, toasts and empty states. Also record what is intentionally absent (no shadows on buttons, no icon tiles).

**Do and Don't.** Specific rules for this product. Examples: "Do keep the primary action visible on mobile checkout." "Don't use more than one accent per view." Avoid generic advice that applies to every project.

**Open decisions.** Mark values that are inferred or not verified. Note rejected directions with one line why, so they are not proposed again. Add a date when the record changes.

## Token naming

Use semantic names, not visual ones. A token should survive a palette or theme change.

- Colour: `--color-{role}`: ground, surface, surface-raised, overlay, text, text-muted, text-disabled, text-inverse, border, border-strong, accent, accent-hover, accent-strong, on-accent, accent-soft, focus, success, warning, danger, info, plus `-soft` surfaces and `chart-1` to `chart-6`.
- Type: `--font-{role}` or `--text-{role}` plus `--leading-{role}` and `--weight-{role}`: display, h1, h2, h3, h4, body, body-sm, label, caption.
- Space: `--space-{step}` for scale steps and semantic aliases such as `--space-section`, `--space-card`, `--space-inline` when useful.
- Radius: `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-pill`.
- Elevation: `--shadow-raised`, `--shadow-popover`, `--shadow-modal` or surface tokens for dark themes.
- Motion: `--dur-instant`, `--dur-fast`, `--dur-base`, `--dur-slow`, `--dur-slower`, `--ease-standard`, `--ease-out`, `--ease-in-out`, `--ease-drawer`, `--ease-linear`.
- Layout: `--container-max`, `--measure`, `--z-sticky`, `--z-dropdown`, `--z-overlay`, `--z-toast`, `--z-tooltip`.

Keep token names stable once code uses them. If a role is renamed, update code, DESIGN.md and any docs in the same change. Do not keep two tokens that resolve to the same value without saying why.

## Compact example

A shortened record for a ward shift-swap board:

```markdown
# DESIGN.md
Direction: A hospital shift board built from the paper roster grid and whiteboard markers; calm, dense, legible under bad lighting.

## 1. Essence
- Audience and job: charge nurses on a desktop or tablet at the nurses' station, swapping shifts in under a minute.
- Dials: Expression 3, Density 8, Motion 2.
- Subject world: printed roster grid, ward whiteboard, colour-coded staff bands updated with a marker.
- Signature element: the shift row as a ruled roster line with a clear swap mark, not a rounded card.
- Will not do: marketing hero, rounded cards around every section, green/red alone for status, playful spring motion.

## 2. Colour
| Role | Token | Light | Dark | Use | Pair |
|---|---|---|---|---|---|
| ground | --color-ground | #f4f2ec | #15171a | Page | text 14.0:1 / 15.8:1 |
| surface | --color-surface | #fffdf8 | #1f2429 | Rows, panels | text 15.4:1 / 13.8:1 |
| text | --color-text | #1e2428 | #edf1f4 | Body | ground, surface |
| text-muted | --color-text-muted | #56616a | #a9b4bd | Metadata | surface 6.2:1 / 7.4:1 |
| accent | --color-accent | #155e75 | #5ec5e3 | Primary action, selected shift | on-accent #ffffff 7.3:1 / dark text #0b1a20 8.9:1 |
| danger | --color-danger | #a12a1f | #ff8a7a | Conflict and missing cover | with surface 7.2:1 / 6.8:1, always with icon and label |

## 3. Typography
| Role | Size / line-height | Weight | Tracking | Use |
|---|---|---|---|---|
| body | 16px / 24px | 400 | 0 | Default |
| label | 13px / 16px | 500 | 0.01em | Column headers, staff role tags |
| h2 | 28px / 34px | 600 | -0.015em | Ward name and sections |
| mono | 14px / 20px | 500 | 0 | Shift codes and timestamps |

## 4. Space and shape
- Spacing: 4, 8, 12, 16, 24, 32, 48; rows use 12px vertical, 16px horizontal.
- Radius: 2px inputs and buttons, 0 rows, 999px status chips only.
- Breakpoints: 48rem two-pane collapses to stacked; 64rem maximum table width 1120px.

## 5. Elevation
Flat surfaces and 1px border-strong dividers. Popover uses one soft shadow with 8px blur. No shadows on rows.

## 6. Motion
--dur-fast 120ms press, --dur-base 180ms row select, --dur-slow 240ms drawer, --ease-out cubic-bezier(0.23, 1, 0.32, 1). No entrance on load; reduced motion keeps opacity only.

## 7. Components and states
- Primary button: accent, on-accent, 44px, radius 2px; hover accent-strong, focus ring 2px offset 2px, loading spinner + label, disabled text-disabled.
- Shift row: surface, selected accent-soft with left rule removed; conflict shows danger icon + "Needs cover" text.
- Swap panel: side drawer 360px; focus trapped, Escape closes without saving.

## 8. Do and Don't
- Do keep staff codes and names in tabular columns.
- Do show conflicts with icon, text and tint.
- Don't use rounded cards for rows or nest panels in panels.
- Don't use colour alone for understaffed, conflict or locked shifts.

## 9. Open decisions
- Inferred: tablet landscape breakpoint from 1024px; verify on ward tablets.
- Not verified: contrast of warning tint over dark surface on low-brightness screens.
```

## Deciding what belongs in the system

For a disputed value, trace the role to its definition and uses before promoting it to a shared token. Prefer a documented token or a repeated pattern across unrelated components. Keep a one-off exception local until its purpose is clear.

Example evidence for a row gap:

- **Measured**. The browser reports a 12px gap in two queue views at 390px. The compact table rule sets it.
- **Derived**. The gap equals three existing 4px spacing units. This explains how to express it, without proving intent.
- **Inferred**. All tables should use that compact gap. Check a different table and the wide breakpoint before extending its scope.

A screenshot can suggest proportions. It cannot establish the token name, exact font file or breakpoint. A CSS declaration proves a rule exists. Check the rendered state to establish where it wins.

## Keeping it current

- Update DESIGN.md in the same change as tokens or components. A stale record is worse than a short one because agents trust it.
- When a decision is still uncertain, write `inferred` beside it and list it in Open decisions. When a value is measured or verified, remove the note.
- Record rejected directions in one line. This prevents the next session from cycling back to an idea already discarded.
- Keep it short enough to scan. Move long component documentation to code comments or a separate system doc, but keep the design constraints here.
- Do not paste another brand's tokens, secret values or personal data into DESIGN.md.
- When handing off, include the DESIGN.md path and the version or date read.

## When the project already has a design file

- Read it before anything else. Its values override this skill's defaults.
- If it is incomplete, extend the missing section instead of rewriting the whole file.
- If its format differs (for example a fifteen-section format with front matter validated by a script), follow that format and its validator. Do not introduce a second format in the same project.
- If it conflicts with the code, find which is current: check git history, recent components and the rendered UI. Update both to one truth and say what changed.
- If a project has only a token file (CSS variables, Tailwind config, theme JSON), still add or update a short DESIGN.md that explains role intent, rules and rejected options; the token file lists values, DESIGN.md explains why.

## Review checklist

- Nine sections present and specific; no placeholder prose.
- Every token in code is recorded; every token in DESIGN.md is used or is a planned role with a note.
- Colour pairs recorded for light and dark with computed contrast.
- Type roles include size, line-height, weight and tracking; loaded weights match.
- Spacing, radius, elevation, breakpoints and motion tokens present.
- Component table covers main elements and their states.
- Do and Don't rules are specific to this product and match the implementation.
- Inferred and unverified items marked; date and rejected options noted.
- No second design document; no copied brand assets or another company's tokens.
