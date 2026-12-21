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

The identity of the Design Atlas website, a VitePress theme in `site/.vitepress/`. Tokens live in `site/.vitepress/theme/style.css`.

## Overview

- Surface: reading, with product density on the lists.
- Audience and job: designers, developers and coding agents picking a reviewed reference and checking its licence and agent channels first, on desktop or phone.
- Subject world: a contemporary reference library shown as a museum print room: one public-domain plate under a caption, compact indexes and generous reading margins.
- Signature element: the gazetteer row. Name and description, then four slots in a fixed order: verdict, licence class, agent channels, reviewed date. A header labels the columns when they fit; a legend explains the licence badges.
- Home cover: a full-viewport plate, one of four picked at random once per browser session (kept in `sessionStorage`). Three are subjects beside a left-aligned serif title (Goltzius's engraved Apollo Belvedere, della Bella's Minerva, Piranesi's Pantheon); one is a scene printed across the lower half under a centred sans title (Raimondi's Parnassus). All are public-domain engravings, Atkinson-dithered at device-pixel resolution in one ink, so the engraver's hatching survives, and credited like an exhibit. The navigation has no background or rule while the page sits at the top, so it reads as part of the plate. Then a figures strip counting the catalog (references, hubs, shippable licences, latest review), four featured topics, five recent reviews and an agent installation shortcut.
- The orbital favicon repeats the cover geometry; the social image still shows the previous identity.
- Will not: screenshot card grids, a gradient hero, a purple accent, colour-only licence signals, animated lists, AI-generated cover art, a plate without its credit.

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
| sepia | #8A5A2E | #C99A6A | 0.511 0.087 61 | Home only: plate engravings, italic title word, the main hero action and catalogue numbers | text on bg 5.71:1 / 7.41:1 |
| focus | #13151D | #F5F6FA | 0.197 0.016 274 | Focus ring only | ui on bg 17.76:1 / 17.35:1; ui on surface 16.42:1 / 16.12:1; ui on surface-raised 18.22:1 / 14.73:1 |
| success | #2C6A3C | #8FD09E | 0.471 0.098 150 | Ship licence badge | text on bg 6.33:1 / 10.42:1; text on success-soft 5.53:1 / 7.52:1 |
| success-soft | #E1F1E3 | #1E3324 | 0.942 0.025 149 | Ship badge fill |  |
| warning | #8A4A00 | #E8B26A | 0.477 0.113 59 | Conditional licence, stale status | text on bg 6.69:1 / 9.82:1; text on warning-soft 5.77:1 / 7.24:1 |
| warning-soft | #F8EACF | #3A2A14 | 0.941 0.039 84 | Conditional and stale badge fill, warning callout |  |
| danger | #A93236 | #F09A9E | 0.498 0.155 23 | Broken status | text on bg 6.40:1 / 8.76:1; text on danger-soft 5.45:1 / 7.05:1 |
| danger-soft | #FBE5E4 | #3B1E20 | 0.939 0.024 21 | Broken badge fill, danger callout |  |

## Typography

- Families: one system grotesque stack (`ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif`) for headings, labels and body, so every machine renders close to the same text without a webfont; code and metadata use the system monospace stack. The home display line sets its second line in regular italic Georgia, a system serif, in `{colors.accent}`.
- Scale: 1.25 from a 16px body (T6), 14px for dense rows (T4), weights 400 and 600 only. Headings stay at 20px or more and never set figures; dates and counts use `tabular-nums`.

| Role | Size | Weight | Line height | Tracking | Use |
|---|---|---|---|---|---|
| display | 44 to 76px, `clamp(2.75rem, 6vw, 4.75rem)` | 600 | 1.08 | -0.055em | Home title with a regular italic Georgia second line in accent |
| heading-1 | 31px | 600 | 1.15 | 0em | Page titles |
| heading-2 | 25px | 600 | 1.2 | 0em | Sections |
| heading-3 | 20px | 600 | 1.25 | 0em | Nav title and card titles |
| body | 16px | 400 | 1.55 | 0em | Prose, search input |
| body-sm | 14px | 400 | 1.45 | 0em | Descriptions, slots, legend, facts, tables |
| label | 14px | 600 | 1.3 | 0em | Row names, badges, buttons, nav, table headers |
| code | 14px | 400 | 1.5 | 0em | Code, licence class in the facts panel |

## Layout and spacing

- Scale: 4 to 48px (L1); gaps between groups at least twice the gaps inside one.
- Frame: VitePress nav, sidebar and content. Prose at `max-width: 68ch` (T5); rows and legends span the content width.
- Home: a hero band with the title, lede and the two ways in, a figures strip derived from the catalog, four featured topics, five latest rows and a single install command with a link to all setup options; the README has its own `/readme` route and the skills have `/skills`. Topics index: cards in `repeat(auto-fill, minmax(min(100%, 16rem), 1fr))`. Site index: labelled search field, live count, legend and rows, with 50 initially shown and more revealed on demand. Hubs: "All sources" as rows, no table of contents; hubs with more than 50 sources use the same live filter and groups of 50 as the site index. Site pages: the seven sections beside a 280px facts rail.
- Density: rows at least 48px with 12px padding; buttons 32px, 44px on coarse pointers (L2); search field 40px.

## Elevation and depth

- Strategy: borders (C8), no shadows; the VitePress shadow variables are `none`. Panels use `surface`; cards, the search field and buttons use `surface-raised` with a 1px edge.

## Shapes

- `sm` 4px on badges and inline code; `md` 6px on the search field, buttons, code blocks, legend, facts panel and the sidebar selection; `lg` 10px on topic cards and home paths; `pill` 999px on the sidebar selection marker. Rows are square.

## Components

| Component | Tokens | States |
|---|---|---|
| Link | `link`, underline offset 0.15em | `link-hover`; focus ring; external links open in a new tab, no icon |
| Nav | `nav`; title in heading-3; Topics, Sites, Skills, DESIGN.md; GitHub icon, appearance switch and local search | Current: 2px `{colors.accent}` bar under the label; hover underline |
| Sidebar | `{colors.surface}` | Current: accent indicator inside the highlighted row; one named disclosure per group with `aria-expanded` |
| Search field | `search-field`, `border-control` edge, magnifier, visible label | Filters live; on `:focus-within` the edge turns `focus` instead of drawing a ring; Clear with a value; query in `?q=`; empty state names the query and offers to clear |
| Result count | body-sm, `role="status"`, under the field | "Showing N of M sites" or "Showing N of M matches" |
| Button | `button`, `border-control` edge | `button-hover`; press `--scale-press`; 44px high on coarse pointers |
| Home paths | `button-primary` accent link and outlined secondary link, 48px high | `button-primary-hover`; wrap and stretch on narrow screens |
| Sidebar item | `sidebar-item-active` on the current row | Active row gets the accent indicator; hover text stays 400 |
| Footer | Compact navigation below one rule | Guide, contribution and data links replace sequential paging |
| Cover figures | `border`, `text-muted`; a `dl` between two rules, two columns below 52rem and four above; values in the editorial serif at 28 to 44px, like a colophon | Values derived from the catalog, never typed |
| Home section headings | Editorial serif, regular weight, 28 to 40px, so the plate's voice continues below the fold | Other pages keep the sans h2 |
| Home plate | Full-bleed, one small viewport tall, running under the transparent navigation. A head script sets `html[data-plate]` before first paint and keeps it for the session (`?plate=belvedere`, `parnassus`, `minerva` or `pantheon` forces one without storing it), preloads that plate's image and sets `.atlas-scrolled` itself, so the navigation is transparent at the top before Vue hydrates. `public/plate.js` draws the plate from the page head with Atkinson error diffusion at one dot per device pixel, capped near three million dots so redraws stay quick (`?dither=bayer` for the old ordered pattern; `data-cell` in CSS px for coarser dots). A new plate is listed in `config.js` (with its image), `AtlasHero.vue` and the visibility rules in `style.css`. Two layouts: `side` puts the figure over the right 58%, starting below the navigation, in grey ink (58% text on bg, 78% in dark mode); `band` prints the scene across the lower two thirds (about half on phones), dissolving upward through a long top fade so the lede stays clear and stopping above its caption, which sits below like a wall label, in soft grey ink (52% light, 56% dark). Each plate sets its own crop, gamma, contrast, optional `sharpen` for tonal engravings, and tone per theme (`lines` inks the engraving's lines; Goltzius uses `lit` in dark mode so the statue reads as a positive). Edges dissolve through the dither (`data-fade`), never a hard crop or a CSS mask. The canvas shows only after its first frame; the ink resolves over 1.1s and brightens around a mouse pointer | Static frame with reduced motion; touch has no spotlight; title scales with the viewport height as well as its width |
| Hub heading | Title and muted introduction | Plain background |
| Latest reviews | The same legend, header and gazetteer row as every list | Five most recent pages, newest first |
| Featured topics | Four cards using the original topic icons | Two columns on phones and four from 960px |
| Gazetteer header | `{colors.surface}`, `{colors.text-muted}`, bottom `border`, label type | Visible with fixed columns from 52rem; hidden below |
| Gazetteer row | `gazetteer-row`, bottom `border`, name in label, muted description, four slots | `gazetteer-row-hover` (M9); stale and broken rows add a badge |
| Legend | `legend`, above each list | Explains the three licence glyphs |
| Badge | `badge-ship`, `badge-conditional`, `badge-look-only`, `badge-broken`, glyph plus word | Static; the licence class is screen-reader text |
| Topic card | `card`, 1px `border`; title, description, site count and a 48px orbital motif | One link; hover edge `border-control` |
| Site facts | `{colors.surface}`, `{rounded.md}`; site, type, verdict, licence, agent channels, pricing, reviewed, note | Rail from 1280px, inline under the H1 below; compact label/value rows below 36rem |
| Code | `code-block`, `code-inline`; syntax colours flattened to `{colors.text}` | VitePress copy button |
| Steps | `steps` ruled rows with mono numbers; `steps-current` on `{colors.accent-soft}` with `{colors.accent-strong}` number, `next` in italic muted | Static; prototype on `/skills` |
| Prose table | `table-header` | Static |
| Callout | `callout` dashed frame; `callout-title` sits on the top edge; `callout-tip` on `{colors.accent-soft}`, `callout-warning` on `{colors.warning-soft}`, `callout-danger` on `{colors.danger-soft}` | Static; prototype on `/skills` |

- Long lists: reveal 50 rows per action, with Virtua window virtualization for pointer scrolling and measured, variable row heights. Tab navigation switches to the complete revealed list so every link stays reachable; those offscreen rows defer painting with `content-visibility: auto` and an initial 8rem block estimate. Small hubs retain their complete static lists.

- Icons: Phosphor Regular from `@phosphor-icons/core`, 16px, in an inline sprite: check, warning, eye, link-break, magnifying-glass.
- Out of scope: filter chips, a filter rail, sortable columns, a sticky table header, topic tags, tooltips.

## Motion

| Token | Value | Used for |
|---|---|---|
| `--ease-out` | cubic-bezier(0.23, 1, 0.32, 1) | Button press |
| `--dur-press` | 120ms | Button press |
| `--scale-press` | 0.97 | Button press |
| `--dur-sidebar` | 200ms | Sidebar selection slides with `--ease-out` unless reduced motion is enabled |
| `--dur-hover` | 150ms | Link, nav, button and card colour, plus page crossfade |
| `--dur-row-out` | 100ms | Row highlight fade-out; it appears at 0ms |

- The orbital highlight stays still under reduced motion. Filtering and search results are instant (M8, M14).
- Page navigation: crossfade the content over 150ms after loading the route. Navigation controls stay live. Skip the effect under reduced motion or without View Transitions support.
- Reduced motion: the cover and press scale run only under `no-preference`; colour changes stay (M11).

## Accessibility

- Contrast: WCAG 2.2 AA in both themes, every declared pair recomputed by the repository check.
- Targets: 24px floor, row name and facts links included; buttons per L2.
- Focus ring: 2px solid `focus`, 2px offset; `Highlight` under forced colours. Text fields skip the ring: their edge turns `focus` while the caret is in them.
- Structure: VitePress skip link, `lang="en"`, one `h1`, site sections as `h2` in fixed order. Badges pair a glyph with a word.
- Disclosure: each sidebar group has one keyboard control, named for its section, exposing `aria-expanded` and `aria-controls`; a redundant caret is removed from the tab order.
- Exceptions: none.

## Responsive behaviour

| Breakpoint | What changes |
|---|---|
| Row container under 36rem | Slots wrap under the description, keys shown |
| Row container 36rem | Slots stack in a right-hand column |
| Row container 52rem | Header appears; slots take fixed columns (7, 8.5, 9, 6.5rem); keys become screen-reader text |
| Viewport under 36rem | Home paths wrap and stretch; site facts use compact label/value rows; topic card titles return to 16px and counts may wrap |
| Viewport under 48rem | Plate copy sits at the top; the artwork fills the lower 42 to 46%; the paths stretch |
| Viewport 52rem | Cover figures take four columns instead of two |
| Viewport 768px | Nav links move behind the menu button |
| Viewport 960px | Sidebar stays open on interior pages; featured topics take two columns below 960px and four from 960px |
| Viewport 1280px | Facts rail appears; inline facts are hidden |

Test at 320, 390, 768 and 1280px plus 200% zoom (L3), with no horizontal page scroll at 320px.

## Do's and Don'ts

- Do: keep the four slots in order on every list, with a legend above.
- Do: show a live count under the search field and keep the query in the URL.
- Do: search the full catalog, including visible licence badge labels, verdict, status and reviewed date, while revealing index rows in groups of 50.
- Do: write dates as `YYYY-MM-DD` and "at review" next to counts.
- Do: derive the cover figures and every count on a page from the catalog; a typed number goes stale.
- Do: keep the type stacks, colours, spacing and motion in this file and in `style.css` identical, and change both in the same commit.
- Don't: show screenshots, logos or favicons of reviewed sites, or put site lists in cards.
- Don't: use `accent` as decoration. It is reserved for the home title and primary path, the orbital illustration, links, the current-page mark, the sidebar indicator and selection marker, card counts, the callout title and the current step.
- Don't: add shadows, gradients or blur, or animate lists and rows.
- Don't: use weights other than 400 and 600, or em dashes in UI copy (T11).
- Don't: add a colour to `style.css` without a Colors row, or add a colour token here without a contrast pair where it carries text or a control edge.

## Overrides

| Row | Project value | Reason |
|---|---|---|
| Cover | `--dur-transit` traces the globe once over 3s under no-preference | Follow the printed orbit once |
| M9 | `--dur-sidebar` moves the shared background and line | Keep the selection continuous across route changes |
| C1 | Ink for the focus ring | The ring outlines the entire focused control |
| C5 | Theme switch | Keep the reader’s chosen contrast across visits |

## References

| Atlas page (`sites/<slug>.md`) | Live example and visual evidence | What we adapted | Licence class | Reviewed |
|---|---|---|---|---|
| [sites/uswds.md](../sites/uswds.md) | https://designsystem.digital.gov/components/overview/, desktop and 375px, 2026-09-27 | Live count under the filter, underlined titles | mixed; ideas only | 2026-09-26 |
| [sites/nacelle.md](../sites/nacelle.md) | https://dotcolon.net/fonts/nacelle/, desktop, 2026-09-27 | Narrow facts rail | open-source-permissive | 2026-09-27 |
| [sites/montagu-slab.md](../sites/montagu-slab.md) | https://fonts.floriankarsten.com/montagu-slab, desktop, 2026-09-27 | Headings with optical sizing, no figures | open-source-permissive | 2026-09-27 |
| [sites/ramps.md](../sites/ramps.md) | none, tool | A ratio beside every colour, recomputed | open-source-permissive | 2026-09-25 |
| [sites/phosphor.md](../sites/phosphor.md) | none, icon library | One set, one weight | open-source-permissive | 2026-09-25 |

## Agent guide

- New colour: add it to the front matter, both themes in `style.css` and the Colors table with OKLCH and pairs, then run the check.
- New state or component: add a suffixed component such as `button-hover` to the front matter only when it has its own token set, and add a row to the Components table.
- New breakpoint: add a row in Responsive behaviour and the matching media query in `style.css`.
- New motion value: an Overrides row naming the token.
- Example requests: "Add a 'New this month' badge." "Review the site index at 320px and 1280px in both themes."
- Known gaps: prose tables and code blocks keep VitePress padding; the social image is the previous identity; no chart palette, syntax colours, print styles or right-to-left test.

## Provenance

- Date: 2026-12-15.
- Cover art, all from The Met Open Access (CC0), cropped and dithered in the browser: Hendrick Goltzius, Apollo Pythius (Apollo Belvedere), 1590–94, published 1617, cropped above the waist; Marcantonio Raimondi, Apollo on Parnassus after Raphael, c. 1517; Stefano della Bella, Head of Minerva, 1650; Giovanni Battista Piranesi, The Pantheon exterior, from Vedute di Roma, cropped to the portico and dome. Engravings replaced the earlier marble photograph because their line work keeps hair and faces legible in both themes. Direction drawn from supplied references (Hermes Desktop, earningscalls.dev, img-dither): one ink, one plate, a museum caption.
- Standard: values below follow `resolved-conflicts.md` in the `design-atlas-ui` skill except where the Overrides table names a token.
- Visual references via Godly on 2026-12-13 at 1280px include [Cofounder](https://cofounder.co/) for off-centre illustration and [Gumloop](https://www.gumloop.com/) for paired actions. Only layout ideas were used.
- Changed on 2026-12-15: the AI-generated Atlas cover became two dithered public-domain plates of Apollo shown at random, the navigation turned transparent at the top of the home page, which also fixes the solid accent square shown while the old image loaded.
- Changed on 2026-12-15: Piranesi's Pantheon replaced Volpato's School of Athens, whose tonal engraving turned to mush in every style.
- Changed on 2026-12-15: plates take a `data-style` (coarse or fine Atkinson, line art, line screen); the dev server and Vercel previews show a switcher to cycle plates and styles for review.
- Changed on 2026-12-15: plates dither at one dot per device pixel instead of 2 px cells, chosen over line art and a line screen in a side-by-side render test.
- Changed on 2026-12-15: four engraved plates (Goltzius's Apollo Belvedere replacing the marble photograph, Parnassus enlarged, della Bella's Minerva, Volpato's School of Athens) in two layouts, dithered with Atkinson error diffusion for sharper hair and faces.
- Changed on 2026-12-15: light-mode Belvedere is drawn in grey with a dissolving outline and keeps its hair, face and drapery detail, Parnassus is printed in pale grey in both themes, and plate captions no longer sit over the art.
- Changed on 2026-12-15: the plates follow the light and dark themes, dissolve at their edges through the dither instead of a hard crop, and draw from the page head before hydration, so neither the plate nor the navigation background flashes on load.
- Changed on 2026-12-15: documentation pass aligned the type stacks with `style.css`, added the primary path, callout title and sidebar selection components, corrected the accent and pill notes, and sorted the responsive table. No colour or motion token changed.
- Read: `site/.vitepress/`, `site/.vitepress/theme/style.css`, the design-atlas-ui references and the five atlas pages above.
- Measured: contrast ratios and OKLCH values, computed from the hex values by the check.
- Inferred: none; layout values are read from `style.css` and VitePress, not measured in a browser.
- Unverified: system font metrics on Windows and Android; the Ramps and Phosphor sites.
