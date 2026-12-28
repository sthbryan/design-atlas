---
version: alpha
name: Design Atlas
description: Visual identity for the Design Atlas website, a library of reviewed design sites that designers, developers and coding agents search, compare and read.
colors:
  bg: "#FCFCFA"
  surface: "#F1EFEA"
  border: "#DEDCD7"
  text: "#1A1815"
  text-muted: "#5B5750"
  cover: "#142B23"
  cover-glow: "#314C3C"
  cover-ink: "#F8EFD8"
  cover-gold: "#EBCB91"
  bone: "#EFEBE2"
  bone-ink: "#1A1815"
  dusk: "#F1E4C6"
  dusk-ink: "#16332D"
  paper-blue: "#B7C9D6"
  ink-blue: "#17283A"
  paper-green: "#1D3B30"
  ink-green: "#DBE8D6"
  paper-ochre: "#DBA63D"
  ink-ochre: "#2A1A06"
  paper-ox: "#74261F"
  ink-ox: "#F8D9C9"
  paper-black: "#171614"
  ink-black: "#E9E6E0"
  paper-pink: "#EAB9AD"
  ink-pink: "#3D130F"
  paper-grey: "#D9DAD6"
  ink-grey: "#1B1C1B"
  paper-navy: "#1C2B52"
  ink-navy: "#D5DEF5"
typography:
  display:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: 134px
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: -0.035em
  heading-1:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: 68px
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: -0.015em
  heading-2:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.015em
  entry:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.005em
  quote:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: 21px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0em
  body:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  body-sm:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  label:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
  code:
    fontFamily: "ui-monospace, 'SF Mono', Menlo, Consolas, monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
rounded:
  sm: 4px
  md: 6px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 28px
  xl: 56px
  2xl: 104px
components:
  link:
    textColor: "{colors.text}"
    typography: "{typography.body}"
  nav:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    typography: "{typography.body-sm}"
    height: 64px
  nav-cover:
    backgroundColor: "{colors.cover}"
    textColor: "{colors.cover-ink}"
  cover:
    backgroundColor: "{colors.cover}"
    textColor: "{colors.cover-ink}"
    typography: "{typography.display}"
  field:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    typography: "{typography.entry}"
    height: 48px
    padding: 0px
  button:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    height: 44px
    padding: 0px 18px
  button-hover:
    backgroundColor: "{colors.text}"
    textColor: "{colors.bg}"
  row:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    typography: "{typography.body-sm}"
    padding: 15px 0px
  code-block:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.code}"
    rounded: "{rounded.md}"
    padding: 18px 20px
  code-inline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.code}"
    rounded: "{rounded.sm}"
    padding: 1px 5px
  artist:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.bone-ink}"
  footer:
    backgroundColor: "{colors.dusk}"
    textColor: "{colors.dusk-ink}"
    typography: "{typography.body-sm}"
  print-blue:
    backgroundColor: "{colors.paper-blue}"
    textColor: "{colors.ink-blue}"
  print-green:
    backgroundColor: "{colors.paper-green}"
    textColor: "{colors.ink-green}"
  print-ochre:
    backgroundColor: "{colors.paper-ochre}"
    textColor: "{colors.ink-ochre}"
  print-ox:
    backgroundColor: "{colors.paper-ox}"
    textColor: "{colors.ink-ox}"
  print-black:
    backgroundColor: "{colors.paper-black}"
    textColor: "{colors.ink-black}"
  print-pink:
    backgroundColor: "{colors.paper-pink}"
    textColor: "{colors.ink-pink}"
  print-grey:
    backgroundColor: "{colors.paper-grey}"
    textColor: "{colors.ink-grey}"
  print-navy:
    backgroundColor: "{colors.paper-navy}"
    textColor: "{colors.ink-navy}"
---

# Design Atlas design system

The identity of the Design Atlas website, a VitePress theme of its own in `site/.vitepress/`. Every value here is in `site/.vitepress/theme/style.css`; change both in the same commit. How the design got here is in `ATLAS.md`.

## Overview

- Surface: a reading site with long lists and large printed pages.
- Audience and job: designers, developers and coding agents choosing a reviewed reference, after checking its licence and agent channels, on desktop or phone.
- Subject world: the library of design. Engravings on coloured papers, and shelves with one spine per site.
- Signature element: book spines. A painting cut into spines opens the home, one spine per site makes the shelf, and an artist draws from between them.
- Prints: one public-domain engraving per topic and per skill, always on the same paper with the same ink.
- Will not: screenshots of reviewed sites, a coloured rail on the side of a card, gradients behind content, pill chips, numbered eyebrows, an arrow at the end of a link, AI-generated art, chats as proof of a skill, a print without its credit.

## Colors

The page stays neutral. Colour comes from the eight papers of the prints, which keep their values in both themes, and from three scenes: the cover, the artist and the footer. `site/.vitepress/theme/plates.js` says which paper each topic uses. Start with the system preference and offer a theme switch.

| Token | Light | Dark | OKLCH (light) | Job | Pairs (measured) |
|---|---|---|---|---|---|
| bg | #FCFCFA | #171614 | 0.991 0.003 106 | Page |  |
| surface | #F1EFEA | #23211E | 0.952 0.007 89 | Code blocks, inline code, the two file cards |  |
| border | #DEDCD7 | #3B3934 | 0.895 0.007 89 | Rules between rows; decorative, below 3:1 on purpose |  |
| text | #1A1815 | #F0EDE7 | 0.210 0.007 78 | Text, links, focus ring, rules under fields, button edges | text on bg 17.25:1 / 15.48:1; text on surface 15.42:1 / 13.74:1; ui on bg 17.25:1 / 15.48:1 |
| text-muted | #5B5750 | #A9A499 | 0.458 0.012 82 | Descriptions, metadata, placeholders of the filters | text on bg 6.99:1 / 7.28:1; text on surface 6.25:1 / 6.47:1 |
| cover | #142B23 | #142B23 | 0.267 0.033 169 | Ground of the home cover, and of the nav while it sits on it |  |
| cover-glow | #314C3C | #314C3C | 0.390 0.043 158 | Light behind the spines, fading into cover |  |
| cover-ink | #F8EFD8 | #F8EFD8 | 0.953 0.032 89 | Text on the cover | text on cover 13.10:1 / 13.10:1; text on cover-glow 8.22:1 / 8.22:1 |
| cover-gold | #EBCB91 | #EBCB91 | 0.856 0.083 82 | One word of the title, the mark and the actions under the shelf | text on cover 9.63:1 / 9.63:1; text on cover-glow 6.05:1 / 6.05:1 |
| bone | #EFEBE2 | #EFEBE2 | 0.941 0.013 87 | Paper the artist is printed on, the same in both themes |  |
| bone-ink | #1A1815 | #1A1815 | 0.210 0.007 78 | Text on bone | text on bone 14.89:1 / 14.89:1 |
| dusk | #F1E4C6 | #14231D | 0.921 0.042 87 | Sky of the footer engraving, by day and by night |  |
| dusk-ink | #16332D | #EFE6D2 | 0.296 0.037 178 | Text on dusk | text on dusk 10.77:1 / 13.14:1 |
| paper-blue | #B7C9D6 | #B7C9D6 | 0.826 0.027 239 | Paper of a print, the same in both themes |  |
| ink-blue | #17283A | #17283A | 0.271 0.041 251 | Print, text and focus ring on paper-blue | text on paper-blue 8.81:1 / 8.81:1 |
| paper-green | #1D3B30 | #1D3B30 | 0.325 0.041 168 | Paper of a print, the same in both themes |  |
| ink-green | #DBE8D6 | #DBE8D6 | 0.916 0.028 137 | Print, text and focus ring on paper-green | text on paper-green 9.61:1 / 9.61:1 |
| paper-ochre | #DBA63D | #DBA63D | 0.756 0.134 81 | Paper of a print, the same in both themes |  |
| ink-ochre | #2A1A06 | #2A1A06 | 0.234 0.041 70 | Print, text and focus ring on paper-ochre | text on paper-ochre 7.63:1 / 7.63:1 |
| paper-ox | #74261F | #74261F | 0.386 0.111 28 | Paper of a print, the same in both themes |  |
| ink-ox | #F8D9C9 | #F8D9C9 | 0.907 0.041 49 | Print, text and focus ring on paper-ox | text on paper-ox 7.73:1 / 7.73:1 |
| paper-black | #171614 | #171614 | 0.201 0.004 85 | Paper of a print, the same in both themes |  |
| ink-black | #E9E6E0 | #E9E6E0 | 0.926 0.009 85 | Print, text and focus ring on paper-black | text on paper-black 14.52:1 / 14.52:1 |
| paper-pink | #EAB9AD | #EAB9AD | 0.826 0.059 34 | Paper of a print, the same in both themes |  |
| ink-pink | #3D130F | #3D130F | 0.254 0.067 28 | Print, text and focus ring on paper-pink | text on paper-pink 9.27:1 / 9.27:1 |
| paper-grey | #D9DAD6 | #D9DAD6 | 0.886 0.006 118 | Paper of a print, the same in both themes |  |
| ink-grey | #1B1C1B | #1B1C1B | 0.225 0.002 145 | Print, text and focus ring on paper-grey | text on paper-grey 12.17:1 / 12.17:1 |
| paper-navy | #1C2B52 | #1C2B52 | 0.298 0.074 266 | Paper of a print, the same in both themes |  |
| ink-navy | #D5DEF5 | #D5DEF5 | 0.901 0.033 269 | Print, text and focus ring on paper-navy | text on paper-navy 10.28:1 / 10.28:1 |

## Typography

- Families: Bodoni Moda (SIL OFL, self-hosted in `public/fonts/`, fixed at its display cut and weight 500) for titles, names and quotes. The system stack for reading and controls. Gloock (SIL OFL) appears only inside the example shop on `/skills`.
- Fallback: `Bodoni Fallback` is Georgia with Bodoni's widths and line box, so text doesn't move when the font arrives.
- Scale: 17px body, 16px in rows and controls, 14px for credits and labels and nothing smaller. Weights 400 and 600 for the system stack, 500 for Bodoni.

| Role | Size | Weight | Line height | Tracking | Use |
|---|---|---|---|---|---|
| display | 46 to 134px, `clamp(3.2rem, min(7.4vw, 15.5svh), 8.4rem)` | 500 | 0.98 | -0.035em | The title of the home |
| heading-1 | 42 to 68px, `clamp(2.6rem, 5vw, 4.25rem)` | 500 | 1.02 | -0.015em | Page titles |
| heading-2 | 30 to 44px, `clamp(1.9rem, 3.2vw, 2.75rem)` | 500 | 1.08 | -0.015em | Sections |
| entry | 20 to 28px | 500 | 1.2 | -0.005em | Site names, topic names, fields |
| quote | 21px italic | 500 | 1.35 | 0em | What you would ask a skill |
| body | 17px | 400 | 1.55 | 0em | Prose |
| body-sm | 15 to 16px | 400 | 1.5 | 0em | Rows, nav, buttons, footer |
| label | 14px | 400 | 1.45 | 0em | Print credits, facts, filter labels |
| code | 14px | 400 | 1.6 | 0em | Commands and files |

## Layout and spacing

- Scale: 4 to 104px; gaps between groups at least twice the gaps inside one.
- Frame: `--frame: 1360px`. The nav, every section and the footer start and end on `--g`, `max(20px, calc((100% - 1360px) / 2))`. Only paper, prints and the two scenes reach the edge of the window. Prose stays under 62ch.
- Columns: 4 to 8 for a name and its content, 1 to 1 for a pair, thirds for three equal things.
- Topics: one sheet per group, two columns, square cells with no gap. A group with an odd count opens with a wide topic, and every second row turns its prints to the other side.
- Lists: a labelled field, six filters, a live count and rows. 24 rows show first and a button adds 48 more. A long topic shows 12 rows and links to its filtered list.
- Density: rows at least 48px; controls 44px or more at every width.

## Elevation and depth

- No shadows, blur or gradients. Depth comes from paper against page; screenshots get a 1px edge in `border`. The cover is the one exception: a light behind the shelf and the shade that rounds each spine.

## Shapes

- Papers, prints, rows and fields are square; the spines of the cover have 4px on top. `sm` 4px on inline code; `md` 6px on buttons, code blocks, the file cards and screenshots of finished work.

## Components

| Component | Tokens | States |
|---|---|---|
| Link | `link`, underline offset 0.2em, 1px thick | Names in rows get their underline on hover; focus ring |
| Nav | `nav`; the open book and the name, Topics, Sites, Skills, Recommended, DESIGN.md and the theme switch | On the home it is hidden until the first scroll or keyboard focus, then takes `nav-cover` over the cover. Over a paper band it is transparent with the ink of the paper, and gets the page ground on scroll. Current page underlined. On phones the name scrolls away and the links stay |
| Cover | `cover`; title, one sentence, search and four topics above 52 spines cut from one painting, with a strip under the shelf | Each spine opens a very useful review. Under the pointer it rises 22px with its neighbours and the strip names it; otherwise the strip credits the painting. "Pick a random book" opens any review. Hidden from assistive technology, which has the search and the lists |
| Home index | `print-*`; every topic in three columns beside a print | Pointing at or focusing a topic changes print, paper and sentence, and the new print turns over the last one; the first print is Motion |
| Shelf | `print-black`; one spine per site on a canvas, colour from its first topic, height from its verdict; dark papers get a lighter cloth | Pointing lifts a spine and names it below, a click opens it; filtering dims the rest. Hidden from assistive technology, which uses the list |
| Artist | `artist`; the five skills as ruled rows beside the engraving | Rows link to their section in Skills |
| Finished work | Three screenshots at the same size, each with a name and one line | Name underlined on hover |
| Topic cell | `print-*`; name, sentence and count beside the print | The print grows 3% on hover |
| Band | `print-*`, full width, text on the left and print on the right; on phones the print sits below | Static |
| Site facts | A `dl` inside the review band: verdict, reuse, price, agents, date, topics | Static |
| Pair | Two ruled lists side by side, without a fill | More than five lines fold under "N more" |
| Row | `row`: name, description, then verdict and reuse; a stale or broken page says so in words | The whole row opens the review |
| Field | `field`: no box, one 1.5px rule, always with a label for assistive technology | The rule doubles on focus; the query goes to `?q=` and works without JavaScript from the home |
| Filter | Native `select` on a rule, with counts | Values in the URL; Clear appears only while something is filtered |
| Button | `button` | `button-hover` |
| Code | `code-block`, `code-inline` | "Copy" is always visible and reads "Copied" after a click |
| Comparison | Two screenshots under one handle on `/skills` | Drag, tap or arrow keys; it is a range input |
| Recommended | Name, source, what it does and the command | Stacks on phones |
| Footer | `footer`; a sentence, three lists of links and the credits in the sky of an engraving | A day print in the light theme, a night print in the dark one |
| Design and memory pages | This file and `ATLAS.md` shown on the website, read from the files themselves | "Copy" and "Open the file"; long tables fold |

- Icons: Phosphor Regular, 20px, inline, for the theme switch; the open book and the arrow of the cover are drawn for this site.
- Out of scope: sortable columns, tooltips, a menu button.

## Motion

| Token | Value | Used for |
|---|---|---|
| `--ease-out` | cubic-bezier(0.23, 1, 0.32, 1) | Everything that moves |
| `--dur-hover` | 120ms | Colour of buttons and of the home index; page crossfade |
| `--dur-move` | 200ms | Lifting a spine, growing a print, the nav arriving |
| `--dur-rise` | 450ms | The cover's spines rising, 5ms apart, once per visit to the home |

- Filtering is instant for the list; the shelf settles in 260ms and a print of the home index turns in 300ms. On scroll the nav arrives and the artist gets drawn as the section comes in; nothing loops. Under reduced motion nothing moves.

## Accessibility

- Contrast: WCAG 2.2 AA in both themes; the repository check recomputes every declared pair.
- Targets: 44px high for controls and lists of links; links inside a sentence are the exception.
- Focus ring: 2px in the current text colour, 3px offset; `Highlight` under forced colours. Fields change their rule instead.
- Structure: skip link, one `h1`, native controls, and a word for every state.
- Exceptions: none.

## Responsive behaviour

| Breakpoint | What changes |
|---|---|
| Under 1100px | The home index takes two columns, the filters three |
| Under 1000px | The spines get wider and the painting is cropped to its middle; tables in the text become blocks |
| Under 760px | Everything stacks; a topic cell keeps its print beside the text and alternates sides; the nav takes two rows and keeps the second one |

Test at 320, 390, 768, 1280 and 1920px plus 200% zoom, with no horizontal scroll.

## Do's and Don'ts

- Do: start and end everything on the same frame.
- Do: keep the query and the filters in the URL and show a live count.
- Do: derive every count and date on a page from the catalogue.
- Do: keep faces and heads inside the frame of a print at every width.
- Do: ship each image in the size it is shown, in two inks already mixed.
- Don't: show screenshots, logos or favicons of reviewed sites.
- Don't: put text over a print, or use a paper as decoration away from its topic or skill (black for the shelf is the one exception).
- Don't: load a script, a font or a list on a page that doesn't use it.
- Don't: add weights, em dashes in UI copy, or a colour without a Colors row and its contrast pairs.

## Overrides

| Row | Project value | Reason |
|---|---|---|
| C1 | Text colour for the focus ring | The ring outlines the entire focused control |
| Motion | `--dur-hover` 120ms | The owner asked for quicker feedback |
| C5 | Theme switch | Keep the reader's chosen contrast across visits |

## References

| Atlas page (`sites/<slug>.md`) | Live example and visual evidence | What we adapted | Licence class | Reviewed |
|---|---|---|---|---|
| [sites/uswds.md](../sites/uswds.md) | https://designsystem.digital.gov/components/overview/, desktop and 375px, 2026-09-27 | Live count under the filter, underlined titles | mixed; ideas only | 2026-09-26 |
| [sites/ramps.md](../sites/ramps.md) | none, tool | A ratio beside every colour, recomputed | open-source-permissive | 2026-09-25 |
| [sites/phosphor.md](../sites/phosphor.md) | none, icon library | One set, one weight | open-source-permissive | 2026-09-25 |

## Agent guide

- New colour: front matter, both themes in `style.css`, a Colors row with OKLCH and pairs, then `bun run check`.
- New component: a Components row; a front-matter entry only when it has its own tokens.
- New topic or skill: add its print, paper and credit to `plates.js`, two crops in two sizes to `public/plates/`, and place the topic in `groups.js` or the skill in `skills.js`. `scripts/plates.test.mjs` checks it.
- Hub, review, recommended, DESIGN.md and ATLAS.md layouts: `site/.vitepress/page-layout.js` arranges the Markdown at build time; never edit the pages for looks.
- Example requests: "Add a New this month mark." "Review the site list at 320px and 1280px in both themes."
- Known gaps: no chart palette, print styles or right-to-left test.

## Provenance

- Date: 2026-12-28.
- Cover: Giovanni Paolo Panini, Ancient Rome, 1757, The Met Open Access (CC0), cropped.
- Artist: a detail of Hendrick Goltzius, Apollo Belvedere, 1590–94, The Met Open Access (CC0), cut into spines.
- Footer: Wenceslaus Hollar, Windsor Castle, 1644, Cleveland Museum of Art Open Access (CC0), recoloured in two inks.
- Topic and skill prints, and the tulips of the example shop: Cleveland Museum of Art Open Access (CC0); each print is credited in `plates.js`.
- Read: `site/.vitepress/`, `style.css` and the atlas pages above.
- Measured: contrast ratios and OKLCH values, computed by the check.
- Inferred: none; layout values are read from `style.css`.
- Unverified: system font metrics on Windows and Android.
- Changed on 2026-12-28: a new identity around book spines and Bodoni Moda, a wider frame, an engraved footer for each theme, and a theme that no longer loads VitePress's default one.
