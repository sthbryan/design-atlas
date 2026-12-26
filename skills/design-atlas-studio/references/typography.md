# Typography

Typography carries most of the interface. Get the scale, line-height, weight and measure right before adding typefaces or effects. Use the project's styling system for every fix instead of adding ad hoc classes.

## Contents

- [Families and loading](#families-and-loading)
- [Roles and scale](#roles-and-scale)
- [Line height and weight](#line-height-and-weight)
- [Tracking and case](#tracking-and-case)
- [Measure and wrapping](#measure-and-wrapping)
- [Numerals and data](#numerals-and-data)
- [Truncation and overflow](#truncation-and-overflow)
- [Chinese, Japanese and Korean](#chinese-japanese-and-korean)
- [Links, punctuation and detail](#links-punctuation-and-detail)
- [Accessibility and performance](#accessibility-and-performance)

## Families and loading

- Most products need one or two families. Marketing, editorial or brand surfaces may use three. Every extra family, weight and size dilutes hierarchy and adds loading cost.
- When you pair families, make the difference obvious in structure or voice. Two near-identical faces read as a mistake. Pick the pairing from the direction, not from a stock recipe.
- Choose faces from the subject world and dials, not category reflex. Inter or Geist alone is fine when the project already uses them; choosing the default because it is safe is not a direction.
- Load every weight and style the design uses. Browsers synthesise missing bold or italic and distort the face. If synthesis is disabled, verify the fallback and disable only the unwanted mode.
- Prefer `font-weight`, `font-variation-settings` only for axes without a property, and `font-variant-numeric` over raw feature tags. Use properties so fallbacks still work.
- Define fallback stacks that match metrics where possible (`size-adjust`, `ascent-override`, `descent-override` on a local fallback face) to reduce layout shift.
- Load fonts with `font-display: swap`, preload only the faces needed above the fold, and subset to the character sets used. Do not load five weights to use two.
- System fonts are a valid deliberate choice for speed and native feel, especially in product UI. Name the full stack and check rendering on Windows and macOS if both matter.
- Never use a font you have no right to embed. Check licence when copying or self-hosting fonts.

## Roles and scale

Define sizes by role, not isolated numbers. Each role carries size, line-height, weight and tracking together. Do not invent a new size for one label. The numbers below are starting points, not a house style: change them when the direction or the content asks.

Neighbouring heading steps need a visible gap, or the eye reads them as the same size. A ratio of about 1.2 to 1.25 suits product UI and 1.25 to 1.333 marketing pages; aim for at least about 20 to 25% between heading levels. Small text roles (12 to 16px) may sit closer because weight, colour and case also separate them.

A starting scale, to adapt to the product's text and density:

| Role | Size | Line height | Weight | Tracking | Use |
|---|---|---|---|---|---|
| caption | 12px / 0.75rem | 16px | 400 to 500 | 0 | Timestamps, helper metadata, footnotes |
| label | 13px / 0.8125rem | 16px | 500 | 0 (uppercase +0.05em) | Field labels, table headers, chips |
| body-sm | 14px / 0.875rem | 20px | 400 | 0 | Secondary text, dense tables, compact UI |
| body | 16px / 1rem | 24px (1.5) | 400 | 0 | Default reading and form text |
| lead | 18px / 1.125rem | 28px | 400 | 0 | Intro paragraphs, marketing subheads |
| h4 | 20px / 1.25rem | 26px | 500 to 600 | -0.01em | Card titles, subsection headings |
| h3 | 24px / 1.5rem | 30px | 600 | -0.01em | Section headings |
| h2 | 32px / 2rem | 38px | 600 | -0.015em | Page section titles |
| h1 | 40px / 2.5rem | 46px | 600 | -0.02em | Page title |
| display | 56 to 72px | 1.05 | 500 to 700 | -0.02 to -0.03em | Marketing hero only, usually capped at 6rem |

Rules:

- Heading sizes descend with level. A subordinate heading never overpowers its parent; where the scale runs out, separate deep levels by weight or colour.
- Do not skip levels in markup for style. Use the heading level that describes structure and the class for its size.
- A heading is not smaller than body text unless it is a deliberate overline or label. Avoid tiny tracked overlines above every section.
- Set `html` font size at the browser default and size with `rem`; never shrink the root font size to fit. Users who increase their default font size should get larger text, not broken layout.
- Fluid type with `clamp()` suits marketing headings, for example `clamp(2.25rem, 1.5rem + 3vw, 4.5rem)`. To derive one: slope = (max size − min size) ÷ (max viewport − min viewport); intercept = min size − slope × min viewport; write `clamp(min, intercept + slope × 100vw, max)` with rem for the sizes. Keep the maximum at or below about 2.5 times the minimum and check at 200% zoom that text still grows.
- Body text on the web usually sits between 15 and 25px. Keep it stable or gently fluid; do not shrink it on mobile below 15px, and keep form inputs at 16px minimum on iOS.
- Monospace belongs to code, data, IDs and measurement, unless the subject world genuinely uses it. Do not use monospace as a shortcut for technical character.

## Line height and weight

- Use unitless line-height so it scales with font size. Fixed pixel line-height breaks when text wraps or zooms.
- Display and tight headings: 1.05 to 1.15. Headings: 1.15 to 1.3. Body copy: about 1.4 to 1.6, with 1.5 as a safe start (tighter for short lines, looser for a long measure). Long-form reading: 1.5 to 1.65. Labels and single-line UI: 1.2 to 1.4.
- Any text that can wrap to three or more lines gets at least 1.4, even inside a constrained card or row.
- Light weights (100 to 300) only at 28px and above; below 28px use 400 or heavier. Still check contrast; light text on light backgrounds is hard to read regardless of size.
- Use no more than three weights in a product. Two (400 and 600) usually suffice. Avoid intermediate weights that exist only on one platform or get synthesised.
- Selected tabs, buttons and list rows should not shift layout when weight changes. Use a hidden bold placeholder, colour and background, or a fixed width instead of bolding on selection.
- Uppercase needs more tracking and usually a smaller size. Never set long body text in uppercase; short labels only.

## Tracking and case

- Headings at 24px and up take -0.01 to -0.02em; large display may reach -0.02 to -0.03em. Keep -0.04em as a floor; beyond that letters collide.
- Uppercase labels at 14px or less take +0.05em. Small caps and all-caps buttons also need extra tracking if they are used at all.
- Body copy stays at 0. Do not add tracking to entire paragraphs for style unless the design deliberately uses it with a verified legibility check.
- Set text in natural case in source and transform with `text-transform` for display. A redesign should not require rewriting copy.
- Avoid all-caps sentences and long labels. Use sentence case for buttons, labels, errors and headings unless the brand explicitly establishes title case.
- Kerning is on by default in modern fonts. Do not set `font-kerning: none` to "fix" spacing; adjust tracking or choose another face.

## Measure and wrapping

- Long-form text reads best at about 60 to 75 characters per line; 45 to 90 is the usable range. `ch` is the width of the zero, so `65ch` holds well over 65 average characters in most fonts: start `max-width` around 55 to 60ch (or a matching pixel cap) and count characters in the rendered line. Interface labels and short descriptions can be narrower.
- Left-align interface text (`text-align: start`, which also handles RTL). Justified text belongs only in deliberate editorial layouts with hyphenation.
- `text-wrap: balance` on headings and short descriptions evens out line breaks. Never on long paragraphs; Chromium stops balancing beyond a few lines. `text-wrap: pretty` prevents a single orphan word on the last line of paragraphs and is safe for long-form.
- Use `overflow-wrap: break-word` where long URLs, hashes, emails or product codes could overflow. Keep `min-width: 0` on flex and grid children that contain truncating text.
- Avoid manual `<br>` in headings. Let the measure wrap, or use `max-width` per heading when the line break is a deliberate part of the composition (verify at narrow widths and zoom).
- `white-space: nowrap` on short labels, badges and buttons where a break looks broken, not on anything that can grow with localization.
- Hyphenation only for long editorial text with `lang` set and `hyphens: auto`; never in interface labels or buttons.
- Separate paragraphs with either a first-line indent or space between them, never both.
- Vertical rhythm: keep spacing between headings and following body smaller than the space before the heading. A heading belongs to what follows it.
- Check wrapping at 320px, at 200% zoom and with translated or longer text.

## Numerals and data

- `font-variant-numeric: tabular-nums` for timers, counters, prices, scores, KPI values and numeric table columns. Leave numbers in prose proportional.
- Align numeric table columns right and keep one decimal precision per column. Use locale-aware formatting via `Intl.NumberFormat`.
- Pair units with non-breaking spaces where they must stay together: `10 MB`, `$12`, `2 h 15 min`, `⌘ K`.
- Break long numeric strings gracefully on small screens instead of overflowing or clipping.
- Show signs, deltas and direction with text or icon plus colour, never colour alone.

## Truncation and overflow

- Single line: `overflow: hidden; text-overflow: ellipsis; white-space: nowrap;` (Tailwind `truncate`). Multi-line: line-clamp with overflow hidden; test the ellipsis at real widths.
- Every truncated value needs a way back to the full value: a tooltip available on hover and focus, an expand control, a detail panel or a title attribute used with visible affordance. Titles alone are not enough on touch or keyboard.
- Truncate where content is genuinely secondary (long file names, URLs in a table). Do not truncate the primary heading or the answer the user came for.
- Prefer wrap over truncation for error messages, field labels and anything the user must act on.
- When text is clamped in a card, keep the whole card or title link accessible; do not hide the only route to the detail.

## Chinese, Japanese and Korean

The sizes, weights and tracking above were set for Latin text. When the interface is in one of these languages, these points win:

- Choose a family drawn for the script and confirm in the browser that it is the one rendering. With a Latin family alone, every character falls back to whatever the device has.
- Set `lang` precisely (`ko`, `ja`, `zh-Hans`, `zh-Hant`). The three languages share code points that are drawn differently, and the browser uses `lang` to pick the shapes and the line-breaking rules.
- Korean breaks lines between words: `word-break: keep-all`, with `overflow-wrap: anywhere` for long links. Don't use `keep-all` for Japanese or Chinese, which break between characters; there, `line-break: strict` keeps small kana and closing punctuation off the start of a line.
- Mark emphasis with weight or colour. These scripts have no italic, so the browser slants the glyphs.
- Leave body tracking at 0 and give lines a little more height than Latin at the same size, because the characters fill their box. Dense strokes need a clear weight step between heading and body.
- Subsets are large. Use a font served in `unicode-range` slices instead of preloading a whole file.

## Links, punctuation and detail

- Underline links in running text. In navigation, cards and standalone actions, underline on hover and style the link distinctly. Never rely on colour alone to identify a link.
- Set `text-underline-offset` so the underline clears descenders, and use reasonable thickness. Prefer `text-decoration-skip-ink: auto` and check underlines that cross descenders.
- Render typographic punctuation: curly quotes and apostrophes, en dash for ranges, ellipsis character for UI truncation or intentional pauses, multiplication sign for dimensions. Code keeps straight quotes. Before replacing quotes, dashes or spacing in copy, mark code, URLs, email addresses, identifiers and measurements as literal and leave them untouched.
- UI labels use sentence case and plain punctuation. Avoid exclamation marks, multiple question marks and decorative symbols in labels.
- Do not use em dashes in UI copy or interface microcopy; use commas, colons, parentheses or two sentences. (Technical or legal text follows the project's editorial rules.)
- Font features such as small caps, old-style figures or ligatures are optional polish. Turn them on through properties where available, check the typeface supports them, and disable if the fallback renders missing glyphs.
- Drop caps, hanging punctuation, pull quotes and editorial grids belong to reading or brand surfaces; do not apply them to product controls.

## Accessibility and performance

- Body text and placeholders meet 4.5:1 contrast; large text 3:1. Do not use transparency to make secondary text if it fails contrast; use a token with verified contrast.
- Text must survive 200% zoom and browser text resize without clipping or overlapping. Avoid fixed-height containers for text; use min-height and allow growth.
- Keep form inputs at 16px or more on iOS so focusing does not zoom the page. Never disable user scaling in the viewport meta.
- Ensure focus indicators remain visible around text links and controls, with 3:1 contrast against adjacent colours.
- Line height and letter spacing may be overridden by reader tools; leave room so customized spacing does not clip content.
- Use `lang` attributes on pages and inline foreign-language phrases for screen readers and hyphenation.
- Preload the primary font, avoid loading fonts below the fold, use `font-display: swap`, and measure CLS from font swap. A flash of unstyled text is better than invisible text for seconds.
- A wall of text with no headings, lists or spacing needs structure before font changes.
- Report typography evidence at its real level: written in source, computed in the browser (including which font actually loaded), or seen in the rendered glyphs.
