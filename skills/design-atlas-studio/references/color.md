# Colour

Colour is a role system, not a palette of pretty hex values. Define what each colour does, verify contrast in every theme, and keep the number of roles small.

## Contents

- [Roles before values](#roles-before-values)
- [Building the palette](#building-the-palette)
- [Contrast rules](#contrast-rules)
- [Dark mode and themes](#dark-mode-and-themes)
- [Accent discipline](#accent-discipline)
- [Status colours](#status-colours)
- [Data colour](#data-colour)
- [Surfaces, elevation and gradients](#surfaces-elevation-and-gradients)
- [Accessibility details](#accessibility-details)
- [Perceptual checks](#perceptual-checks)
- [Checklist](#checklist)

## Roles before values

Name tokens by role, not by appearance. `--color-accent` survives a rebrand; `--color-purple` does not. A workable set:

| Role | Purpose | Notes |
|---|---|---|
| ground | Page background | Tinted toward the brand hue; rarely pure white or black by default |
| surface | Default raised panel or card | One step from ground in lightness |
| surface-raised | Highest static panel | Only when a real layer distinction exists |
| overlay | Modal and drawer backdrop | Scrim with alpha, tested over content |
| text | Primary text and icons | Highest contrast pair with surfaces |
| text-muted | Secondary text | Still meets 4.5:1 on its surfaces |
| text-disabled | Disabled content | Readable enough to identify, clearly inactive |
| text-inverse | Text on inverted or dark brand areas | Paired with its background |
| border | Hairlines, dividers, secondary control edge | Decorative rules may be subtle; control edges need 3:1 |
| border-strong | Input and focusable control edges | At least 3:1 against adjacent colours |
| accent | Primary action, links, selection, focus | One hue per product by default |
| accent-hover / accent-strong | Pressed or hovered accent surfaces | Verify pair with its label |
| on-accent | Text and icons on accent | Usually the ground or white; check 4.5:1 |
| accent-soft | Tinted surfaces for selected rows, callouts | Text on it still needs 4.5:1 |
| focus | Focus ring and outline | At least 3:1 against adjacent colours; often accent |
| success, warning, danger, info | Status foregrounds | Always paired with icon or label, never colour alone |
| success-soft, warning-soft, danger-soft, info-soft | Status surfaces | Pair with matching status text and icon |
| chart-1 to chart-6 | Categorical data series | Designed as a set, distinct in lightness and hue |

Write both light and dark values for every role in DESIGN.md and record the contrast pairs checked.

## Building the palette

- Work in OKLCH or an equivalent perceptual space so lightness steps feel even across hues. A neutral scale of 9 to 12 steps from near-ground to near-ink is enough.
- Tint neutrals toward the brand hue by a small chroma. Pure grey next to a warm brand looks dead; pure grey on a blue surface looks like unthemed text. Secondary text on coloured surfaces should be tinted from that surface, not borrowed from grey.
- Pick one primary accent hue unless the brand is genuinely multicolour. Saturation is a dial: restrained products use lower chroma and rely on position and contrast for hierarchy.
- Background, surface, raised and overlay should differ by a clear lightness or tint step. Do not stack five near-identical greys and call it depth.
- Avoid pure black and pure white for large text areas by default; an off-black ink and warm or cool ground are easier on the eyes. Pure white on pure black is valid for high-contrast product surfaces when dials call for it.
- Keep semantic roles stable across a theme. Do not reuse `danger` for decoration or `accent` for success.
- Generate the actual values from a tool or from OKLCH lightness, chroma and hue steps, then check them by calculating contrast, not by eye.
- Avoid opacity as a substitute for a text or surface token. It creates unpredictable contrast over images and stacked layers. Use explicit `color-mix` or alpha tokens only for state layers where the result is verified.

## Contrast rules

WCAG 2.2 AA is the floor:

- Normal text (below 24px regular or below 18.66px bold): 4.5:1 against its background.
- Large text (24px regular, or 18.66px and bold): 3:1.
- Placeholder text, helper text, error text and muted labels are text: 4.5:1. If a hint is intentionally decorative, it is not a hint.
- UI component boundaries that carry meaning (input outlines, checkbox borders, toggle tracks, focus rings, chart lines needed to read the chart): 3:1 against adjacent colours. Decorative dividers are exempt but still need to be visible.
- Focus indicators: 3:1 against adjacent colours and at least 2px thick.
- Disabled controls are exempt from WCAG contrast, but if their label or value cannot be read at all, the interface fails in practice. Aim for readable disabled states.
- Measure contrast over the actual background: images, gradients, video and translucent surfaces can make text unreadable even when the token pair passes. Add a scrim, solid surface or text backing, then measure the worst case.
- Do not use colour alone to convey state, required fields, errors, chart series or selection. Pair with text, icon, pattern, position or underline.
- Check both light and dark themes independently; a pair that passes in light often fails in dark and vice versa.

## Dark mode and themes

- Dark mode is a redesign of roles, not an inversion filter. Ground becomes a dark tinted neutral, surfaces rise with lightness rather than shadows (shadows barely show on dark), and text drops from pure white to a softer ink.
- Keep accent and status hues recognisable but lower chroma or adjust lightness on dark so they do not vibrate. Saturated blue or purple fills on black are harsh; use a lighter accent for text and a deeper fill for surfaces.
- Elevation on dark uses lighter surfaces, subtle borders or both. Do not rely on a shadow to separate a modal from a dark page.
- Set `color-scheme: light dark` or the active scheme on the root so scrollbars, form controls and native widgets match. Set `<meta name="theme-color">` to the current page background.
- Native selects, inputs and date pickers need explicit background and text colours; Windows dark mode defaults can leave white-on-white controls.
- If a theme toggle exists, label it, persist the choice, respect `prefers-color-scheme` until the user chooses, and avoid a flash of the wrong theme on load.
- Images, charts, screenshots and logos may need dark variants or a subtle container. Do not invert photographs automatically.
- High contrast and forced colors modes: do not remove borders that become the only affordance, test with `forced-colors: active`, and keep focus indicators visible.

## Accent discipline

- One accent per view by default, visible in at most two places on first sight (the primary action and one signature moment). Use it for the primary action, links, focus, active selection and one signature moment. Once the accent appears on every icon, badge, border and heading emphasis, it stops meaning anything.
- Large brand-colour surfaces can work for marketing or brand surfaces, but product screens usually keep the accent for controls and state, with quiet tinted neutrals around.
- Accent on text requires 4.5:1 on its background, or 3:1 for large text. Accent on a soft tint needs checking too.
- Hover and pressed states move one step in lightness or chroma, not to an unrelated colour. Keep pair contrast valid in each state.
- If the brand has two colours, assign jobs: one primary action accent, one secondary highlight. Do not let them compete for the same role.

## Status colours

- Use four families: success, warning, danger, info. Each needs foreground, soft surface and border or icon colour.
- Status is not just red and green. Pair with icon and word. Check colour-vision deficiency by testing in grayscale or a simulator.
- Errors use danger foreground on error surface, with a clear icon and actionable text. Do not use red for non-error emphasis.
- Warnings are for things needing attention before an action; do not use warning styling for decorative highlights.
- Success messages are brief and disappear only when the result remains visible elsewhere.
- Chart series and status colours must not collide. If a chart uses red, define a chart token instead of reusing danger.

## Data colour

- Categorical palettes: 6 to 8 hues distinct in lightness, not only hue, so they survive grayscale and common colour-vision deficiencies. Order series consistently across every chart.
- Sequential palettes: one hue with lightness ramps for magnitude. Diverging palettes: two hues meeting at a neutral midpoint for positive and negative around a meaningful zero.
- Direct labels or annotations beat legends. When a legend is needed, keep it near the chart and match symbol shapes as well as colour.
- Avoid rainbow palettes for continuous data. Avoid red-green as the only distinction.
- Dark mode gets its own data ramps; simply lightening the light chart colours usually reduces separation.
- Always provide a non-visual summary: table view, accessible description or text takeaway.

## Surfaces, elevation and gradients

- Shadows are for elevation, not decoration. Use a small set of levels (for example 1 for raised card, 2 for popover, 3 for modal) with an offset, soft blur and shadow colour tinted toward the ground hue rather than pure black.
- Zero-offset coloured halos and glows are decoration. Remove them unless they mark live state or focus.
- Declare elevation once: a border or a shadow, not a 1px border under a wide soft shadow by default. Dense product surfaces can use a hairline with no shadow; floating layers can use shadow without a heavy border.
- Glass and blur only where content genuinely passes beneath, such as a sticky header, overlay or translucent material in a brand world. Static cards become glass only when the direction explicitly calls for it, with opaque fallback and checked contrast.
- Gradients can carry depth, material, data or large background mood at section scale. Keep them in one hue family with controlled chroma; avoid purple-to-pink and blue-to-cyan as the default, gradient text, gradient orbs and gradient borders on every card.
- Textured backgrounds (grain, noise, patterns) belong to a subject world that explains them. A grain overlay on a gradient is a trend, not a reason.

## Accessibility details

- Test every text role against every surface it appears on, in every theme. Automated contrast tools miss text over images and gradients; verify those manually.
- Selection highlight, caret, scrollbar, underline and focus ring can be themed; do not leave default blue browser selection on a brand surface if it clashes, but keep them visible and contrasty.
- Links within coloured text blocks need a style that is not colour alone and meets contrast against the block.
- Use `prefers-contrast: more` if supported to strengthen borders and text; at minimum do not break when the OS increases contrast.
- Error states must not rely on red outlines alone; include text and icon, and associate messages with fields via `aria-describedby` and `aria-invalid`.
- Colour tokens should never be the only difference between "clickable" and "static" elements.

## Perceptual checks

- **Gamut.** When an OKLCH colour falls outside sRGB or P3, reduce chroma and keep lightness and hue. CSS maps `oklch()` this way for you; a hand-written conversion to hex often clips each channel and shifts the hue, so convert with a library that gamut-maps.
- **Ramps.** Build a shade ramp from its middle step first, then the two ends, then fill between. A good ramp has even perceptual steps between neighbours, in colour and in greyscale.
- **Derive, do not hard-code.** Record how roles are produced (text is the best-contrast option on its surface, hover is the accent mixed toward the text colour with `color-mix()`, ramp roles are pinned by step) so regenerating the palette keeps every mapping.
- **APCA as a second opinion.** WCAG 2 ratios remain the compliance answer. APCA predicts readability better in two known places: it rates light text on dark grounds lower than WCAG 2 does, and white text on saturated mid-tones such as orange higher. Useful starting floors are Lc 90 preferred and 75 minimum for body text, 60 for other content text, 45 for large headings, and 30 for placeholder and disabled text. When the two disagree, meet WCAG 2 and treat the APCA result as a reason to adjust weight, size or tone. The APCA constants carry their own licence, so do not copy its implementation into a project.

## Checklist

- Roles named by purpose with light and dark values.
- Neutrals tinted toward the brand; secondary text on coloured surfaces tinted from that surface.
- Contrast measured for text (4.5:1), large text (3:1), control edges (3:1) and focus (3:1) in every theme and over images.
- One accent with assigned jobs; hover and pressed states still pass contrast.
- Status colours paired with icon and label, tested without colour.
- Data palette distinct in lightness, consistent across charts, with a non-visual alternative.
- Shadows soft, offset, tinted and limited to elevation levels; no glows or gradient text.
- Glass only where content scrolls beneath; fallback opaque; contrast verified.
- Theme switching, `color-scheme`, `theme-color` and native controls checked.
- No colour-only state, no pure-grey text on colour, no opacity text hacks.
