---
version: alpha
name: Design Atlas
description: Visual identity for the Design Atlas website, a reference wiki of reviewed design sites that designers, developers and coding agents scan, filter and read.
colors:
  bg: "#FCFCFC"
  surface: "#F3F3F3"
  surface-raised: "#FFFFFF"
  border: "#E1E4EB"
  border-control: "#777F91"
  text: "#13151D"
  text-muted: "#565E70"
  accent: "#303134"
  accent-strong: "#101113"
  accent-soft: "#E8E8E9"
  sepia: "#8A5A2E"
  focus: "#13151D"
  success: "#2C6A3C"
  success-soft: "#E1F1E3"
  warning: "#8A4A00"
  warning-soft: "#F8EACF"
  danger: "#A93236"
  danger-soft: "#FBE5E4"
typography:
  display:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 76px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -0.055em
  heading-1:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 31px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: 0em
  heading-2:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 25px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0em
  heading-3:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0em
  body:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  body-sm:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
  label:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
  code:
    fontFamily: "ui-monospace, 'SF Mono', Menlo, Consolas, monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
rounded:
  sm: 4px
  md: 6px
  lg: 10px
  pill: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
components:
  link:
    textColor: "{colors.accent}"
    typography: "{typography.body}"
  link-hover:
    textColor: "{colors.accent-strong}"
  nav:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    height: 56px
    padding: 0px 16px
  search-field:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: 40px
    padding: 0px 12px
  button:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 32px
    padding: 0px 12px
  button-hover:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.text}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.bg}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    height: 48px
    padding: 0px 16px
  button-primary-hover:
    backgroundColor: "{colors.accent-strong}"
    textColor: "{colors.bg}"
  callout-title:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.accent}"
    typography: "{typography.code}"
    padding: 0px 4px
  sidebar-item-active:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: 8px
  table-header:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-muted}"
    typography: "{typography.label}"
    padding: 8px 12px
  gazetteer-row:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    typography: "{typography.body-sm}"
    padding: 12px
  gazetteer-row-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
  badge-ship:
    backgroundColor: "{colors.success-soft}"
    textColor: "{colors.success}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 2px 8px
  badge-conditional:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.warning}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 2px 8px
  badge-look-only:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 2px 8px
  badge-broken:
    backgroundColor: "{colors.danger-soft}"
    textColor: "{colors.danger}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 2px 8px
  card:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: 16px
  code-block:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.code}"
    rounded: "{rounded.md}"
    padding: 12px 16px
  code-inline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.code}"
    rounded: "{rounded.sm}"
    padding: 0px 4px
  legend:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 8px 12px
  callout:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 24px 16px 12px
  callout-tip:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.text}"
  callout-warning:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.text}"
  callout-danger:
    backgroundColor: "{colors.danger-soft}"
    textColor: "{colors.text}"
  steps:
    textColor: "{colors.text}"
    typography: "{typography.body-sm}"
    padding: 12px 0px
  steps-current:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-strong}"
---

# Design Atlas design system

The identity of the Design Atlas website, a VitePress theme in `site/.vitepress/`. Every value here is a CSS variable in `site/.vitepress/theme/style.css`; change both in the same commit.

## Overview

- Surface: a reading site with dense lists.
- Audience and job: designers, developers and coding agents choosing a reviewed reference, after checking its licence and agent channels, on desktop or phone.
- Subject world: a reference library shown like a museum print room. One public-domain plate with a caption, compact indexes and wide reading margins.
- Signature element: the gazetteer row. Name and description, then four slots in a fixed order: verdict, licence class, agent channels and reviewed date.
- Home cover: one of four public-domain engravings, picked once per browser session and dithered in one ink, credited like an exhibit.
- Will not: screenshot card grids, gradients, a purple accent, colour-only licence signals, pill chips, boxed result cards, animated lists, AI-generated art, a plate without its credit.

## Colors

Graphite uses charcoal accents on off-white surfaces in light mode and near-white accents on dark grey surfaces in dark mode. Start with the system preference and offer a theme switch.

| Token | Light | Dark | OKLCH (light) | Job | Pairs (measured) |
|---|---|---|---|---|---|
| bg | #FCFCFC | #121212 | 0.991 0.000 90 | Page |  |
| surface | #F3F3F3 | #1A1A1A | 0.964 0.000 90 | Sidebar, legend, facts panel, table header, code |  |
| surface-raised | #FFFFFF | #222222 | 1.000 0.000 90 | Topic cards, search field, buttons |  |
| border | #E1E4EB | #2B2E38 | 0.919 0.010 267 | Row rules and card edges; decorative, below 3:1 on purpose |  |
| border-control | #777F91 | #777F91 | 0.596 0.029 266 | Edges of the search field and buttons | ui on bg 3.91:1 / 4.66:1; ui on surface 3.62:1 / 4.33:1; ui on surface-raised 4.02:1 / 3.96:1 |
| text | #13151D | #F5F6FA | 0.197 0.016 274 | Body, titles, row names | text on bg 17.76:1 / 17.35:1; text on surface 16.42:1 / 16.12:1; text on surface-raised 18.22:1 / 14.73:1; text on accent-soft 14.88:1 / 11.36:1; text on success-soft 15.52:1 / 12.51:1; text on warning-soft 15.32:1 / 12.78:1; text on danger-soft 15.12:1 / 13.96:1 |
| text-muted | #565E70 | #A8AFBF | 0.482 0.031 266 | Descriptions, metadata, look-only badge | text on bg 6.34:1 / 8.52:1; text on surface 5.86:1 / 7.91:1; text on surface-raised 6.50:1 / 7.23:1 |
| accent | #303134 | #ECECEC | 0.313 0.006 271 | Links, current-page mark, sidebar indicator | text on bg 12.68:1 / 15.86:1; text on surface 11.72:1 / 14.73:1; text on surface-raised 13.01:1 / 13.47:1 |
| accent-strong | #101113 | #FFFFFF | 0.177 0.004 264 | Link hover, search-match text | text on bg 18.41:1 / 18.73:1; text on accent-soft 15.43:1 / 12.27:1 |
| accent-soft | #E8E8E9 | #353535 | 0.931 0.001 286 | Button hover, search-match highlight |  |
| sepia | #8A5A2E | #C99A6A | 0.511 0.087 61 | Home only, as a small mark: the italic title word and catalogue numbers | text on bg 5.71:1 / 7.41:1 |
| focus | #13151D | #F5F6FA | 0.197 0.016 274 | Focus ring only | ui on bg 17.76:1 / 17.35:1; ui on surface 16.42:1 / 16.12:1; ui on surface-raised 18.22:1 / 14.73:1 |
| success | #2C6A3C | #8FD09E | 0.471 0.098 150 | Ship licence badge | text on bg 6.33:1 / 10.42:1; text on success-soft 5.53:1 / 7.52:1 |
| success-soft | #E1F1E3 | #1E3324 | 0.942 0.025 149 | Ship badge fill |  |
| warning | #8A4A00 | #E8B26A | 0.477 0.113 59 | Conditional licence, stale status | text on bg 6.69:1 / 9.82:1; text on warning-soft 5.77:1 / 7.24:1 |
| warning-soft | #F8EACF | #3A2A14 | 0.941 0.039 84 | Conditional and stale badge fill, warning callout |  |
| danger | #A93236 | #F09A9E | 0.498 0.155 23 | Broken status | text on bg 6.40:1 / 8.76:1; text on danger-soft 5.45:1 / 7.05:1 |
| danger-soft | #FBE5E4 | #3B1E20 | 0.939 0.024 21 | Broken badge fill, danger callout |  |

## Typography

- Families: one system grotesque stack (`ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif`) for everything, so every machine renders close to the same text without a webfont. Code and metadata use the system monospace stack. The home title's second line and the home section headings use regular italic Georgia.
- Scale: 1.25 from a 16px body, 14px for dense rows, weights 400 and 600 only. Dates and counts use `tabular-nums`.

| Role | Size | Weight | Line height | Tracking | Use |
|---|---|---|---|---|---|
| display | 44 to 76px, `clamp(2.75rem, 6vw, 4.75rem)` | 600 | 1.08 | -0.055em | Home title |
| heading-1 | 31px | 600 | 1.15 | 0em | Page titles |
| heading-2 | 25px | 600 | 1.2 | 0em | Sections |
| heading-3 | 20px | 600 | 1.25 | 0em | Nav title and card titles |
| body | 16px | 400 | 1.55 | 0em | Prose, search input |
| body-sm | 14px | 400 | 1.45 | 0em | Descriptions, slots, legend, facts, tables, chat sessions |
| label | 14px | 600 | 1.3 | 0em | Row names, badges, buttons, filters, nav, table headers |
| code | 14px | 400 | 1.5 | 0em | Code, script names, licence class |

## Layout and spacing

- Scale: 4 to 48px; gaps between groups at least twice the gaps inside one.
- Frame: VitePress nav, sidebar and content. Every page shares one content width, `--page-width: 56rem`; prose stays under 68ch inside it.
- Lists: a labelled search field, a row of filters, a live count, the legend and rows. 50 rows show first and more on request.
- Density: rows at least 48px with 12px padding; controls 32px, 44px on coarse pointers; search field 40px.

## Elevation and depth

- Borders only, no shadows anywhere, the search palette and filter lists included. Panels use `surface`; controls and cards use `surface-raised` with a 1px edge.

## Shapes

- `sm` 4px on badges, inline code and keys; `md` 6px on every control (search field, filters, buttons, lists that open from them), code blocks, legend and facts panel; `lg` 10px on topic cards, home paths and the example session window; `pill` 999px only on the sidebar selection marker. Rows are square.

## Components

| Component | Tokens | States |
|---|---|---|
| Link | `link`, underline offset 0.15em | `link-hover`; focus ring |
| Nav | `nav`; Topics, Sites, Skills, DESIGN.md, theme switch, GitHub | Current: 2px `{colors.accent}` bar under the label; transparent over the home plate |
| Sidebar | `{colors.surface}`; `sidebar-item-active` on the current row | Accent indicator; one disclosure per group with `aria-expanded` |
| Search field | `search-field`, `border-control` edge, magnifier, visible label | Edge turns `focus` while typing; icon-only clear button with a name; query in `?q=` |
| Filter | `button` shape: 6px, `border-control` edge, muted facet name and value in label weight, chevron | Set: `text` edge and a clear button; opens a list of options with counts on `surface-raised`; arrow keys, Home, End, Enter, Escape returns focus; value in the URL |
| Reset all | Muted underlined text | Shown only while something is filtered |
| Result count | body-sm, `role="status"` | "Showing N of M matches" |
| Search palette | VitePress local search with `border-control` edges, no shadow | Results are ruled rows; selection on `accent-soft`; matches underlined, whole words only |
| Button | `button`, `border-control` edge | `button-hover`; press scale; 44px on coarse pointers |
| Home paths | `button-primary` and an outlined link, 48px | `button-primary-hover`; stretch on narrow screens |
| Home plate | Full-bleed engraving drawn by `public/plate.js` with Atkinson dithering at device-pixel resolution; `side` or `band` layout; edges dissolve through the dither; caption like a wall label | Static under reduced motion; no pointer spotlight on touch |
| Cover figures | A `dl` between two rules, values in Georgia | Derived from the catalog, never typed |
| Gazetteer row | `gazetteer-row`, bottom `border`, four slots | `gazetteer-row-hover`; stale and broken rows add a badge |
| Gazetteer header | `{colors.surface}`, label type | From 52rem |
| Legend | `legend`, above each list | Explains the three licence glyphs |
| Badge | `badge-ship`, `badge-conditional`, `badge-look-only`, `badge-broken`, glyph plus word | Static |
| Topic card | `card`, 1px `border`, orbital motif | Hover edge `border-control` |
| Site facts | `{colors.surface}`, `{rounded.md}` | Rail from 1280px, inline below |
| Example session | A window with a title bar on `surface`; your messages as `surface-raised` bubbles; steps as a ruled list in mono | Tabs per skill; Before and After toggle as a radio group |
| Code | `code-block`, `code-inline` | VitePress copy button |
| Callout | `callout` with `callout-title` on the top edge; tip, warning and danger fills | Static |

- Icons: Phosphor Regular, 16px, inline sprite.
- Out of scope: sortable columns, a sticky table header, tooltips.

## Motion

| Token | Value | Used for |
|---|---|---|
| `--ease-out` | cubic-bezier(0.23, 1, 0.32, 1) | Button press |
| `--dur-press` | 120ms | Button press |
| `--scale-press` | 0.97 | Button press |
| `--dur-sidebar` | 200ms | Sidebar selection slide |
| `--dur-hover` | 150ms | Link, nav, control and card colour; page crossfade |
| `--dur-row-out` | 100ms | Row and result highlight fade-out; it appears at 0ms |

- Filtering, search results and lists that open are instant. The plate resolves over 1.1s. Under reduced motion only colour changes remain.

## Accessibility

- Contrast: WCAG 2.2 AA in both themes; the repository check recomputes every declared pair.
- Targets: 24px floor; controls per Layout.
- Focus ring: 2px solid `focus`, 2px offset; `Highlight` under forced colours. Text fields change their edge instead of drawing a ring.
- Structure: skip link, one `h1`, site sections as `h2` in fixed order; badges pair a glyph with a word; filter lists use `listbox` and `option` roles.
- Exceptions: none.

## Responsive behaviour

| Breakpoint | What changes |
|---|---|
| Row container under 36rem | Slots wrap under the description, keys shown |
| Row container 36rem | Slots stack in a right-hand column |
| Row container 52rem | Header appears; slots take fixed columns |
| Viewport under 36rem | Home paths stretch; site facts become compact rows; filters wrap |
| Viewport under 48rem | Plate copy sits at the top, art fills the lower half |
| Viewport 768px | Nav links move behind the menu button |
| Viewport 960px | Sidebar stays open; featured topics take four columns |
| Viewport 1280px | Facts rail appears |

Test at 320, 390, 768 and 1280px plus 200% zoom, with no horizontal scroll at 320px.

## Do's and Don'ts

- Do: keep the four slots in order on every list, with a legend above.
- Do: keep the query and filters in the URL and show a live count.
- Do: derive every count on a page from the catalog.
- Do: give every new control the 6px `button` shape and `border-control` edge.
- Don't: show screenshots, logos or favicons of reviewed sites, or put site lists in cards.
- Don't: use `accent` as decoration.
- Don't: add shadows, gradients, blur or pill shapes, or animate lists.
- Don't: use weights other than 400 and 600, or em dashes in UI copy.
- Don't: add a colour without a Colors row and its contrast pairs.

## Overrides

| Row | Project value | Reason |
|---|---|---|
| M9 | `--dur-sidebar` moves the shared background and line | Keep the selection continuous across route changes |
| C1 | Ink for the focus ring | The ring outlines the entire focused control |
| C5 | Theme switch | Keep the reader's chosen contrast across visits |

## References

| Atlas page (`sites/<slug>.md`) | Live example and visual evidence | What we adapted | Licence class | Reviewed |
|---|---|---|---|---|
| [sites/uswds.md](../sites/uswds.md) | https://designsystem.digital.gov/components/overview/, desktop and 375px, 2026-09-27 | Live count under the filter, underlined titles | mixed; ideas only | 2026-09-26 |
| [sites/nacelle.md](../sites/nacelle.md) | https://dotcolon.net/fonts/nacelle/, desktop, 2026-09-27 | Narrow facts rail | open-source-permissive | 2026-09-27 |
| [sites/ramps.md](../sites/ramps.md) | none, tool | A ratio beside every colour, recomputed | open-source-permissive | 2026-09-25 |
| [sites/phosphor.md](../sites/phosphor.md) | none, icon library | One set, one weight | open-source-permissive | 2026-09-25 |

## Agent guide

- New colour: front matter, both themes in `style.css`, a Colors row with OKLCH and pairs, then `bun run check`.
- New component: a Components row; a suffixed front-matter entry only when it has its own tokens.
- New plate: list it in `config.js`, `AtlasHero.vue` and the plate rules in `style.css`, with its credit.
- Example requests: "Add a New this month badge." "Review the site index at 320px and 1280px in both themes."
- Known gaps: the social image shows the previous identity; no chart palette, print styles or right-to-left test.

## Provenance

- Date: 2026-12-20.
- Cover art: The Met Open Access (CC0). Goltzius, Apollo Belvedere; Raimondi, Apollo on Parnassus after Raphael; della Bella, Head of Minerva; Piranesi, The Pantheon.
- Read: `site/.vitepress/`, `style.css` and the atlas pages above.
- Measured: contrast ratios and OKLCH values, computed by the check.
- Inferred: none; layout values are read from `style.css`.
- Unverified: system font metrics on Windows and Android.
- Changed on 2026-12-20: filters and the search palette now use the control shape, and the file was cut to current decisions.
