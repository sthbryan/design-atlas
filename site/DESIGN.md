---
version: alpha
name: Design Atlas
description: Visual identity for the Design Atlas website, a reference wiki of reviewed design sites that designers, developers and coding agents scan, filter and read.
colors:
  bg: "#FCFCFC"
  surface: "#F3F3F3"
  surface-raised: "#FFFFFF"
  border: "#DEDCD7"
  border-control: "#7A7873"
  text: "#141414"
  text-muted: "#55534F"
  accent: "#2F2E2C"
  accent-strong: "#0F0F0E"
  accent-soft: "#E9E8E5"
  sepia: "#8A5A2E"
  focus: "#141414"
  success: "#2C6A3C"
  success-soft: "#E1F1E3"
  warning: "#8A4A00"
  warning-soft: "#F8EACF"
  danger: "#A93236"
  danger-soft: "#FBE5E4"
  night: "#171614"
  night-text: "#F0EDE7"
  night-muted: "#A5A199"
  shelf: "#5B4A37"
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
    fontFamily: "Besley, Georgia, serif"
    fontSize: 76px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.025em
  heading-2:
    fontFamily: "Besley, Georgia, serif"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.015em
  heading-3:
    fontFamily: "Besley, Georgia, serif"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.015em
  entry:
    fontFamily: "Besley, Georgia, serif"
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: 0em
  quote:
    fontFamily: "Besley, Georgia, serif"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.01em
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
  4xl: 72px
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
    height: 64px
  search-field:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    typography: "{typography.quote}"
    height: 52px
    padding: 0px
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
  table-header:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-muted}"
    typography: "{typography.label}"
    padding: 8px 12px
  gazetteer-row:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    typography: "{typography.body-sm}"
    padding: 18px 0px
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
  code-block:
    backgroundColor: "{colors.night}"
    textColor: "{colors.night-text}"
    typography: "{typography.code}"
    rounded: "{rounded.md}"
    padding: 12px 16px
  code-inline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.code}"
    rounded: "{rounded.sm}"
    padding: 0px 4px
  shelves:
    backgroundColor: "{colors.night}"
    textColor: "{colors.night-text}"
    typography: "{typography.quote}"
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

The identity of the Design Atlas website, a VitePress theme in `site/.vitepress/`. Every value here is a CSS variable in `site/.vitepress/theme/style.css`; change both in the same commit.

## Overview

- Surface: a reading site with dense lists and large printed pages.
- Audience and job: designers, developers and coding agents choosing a reviewed reference, after checking its licence and agent channels, on desktop or phone.
- Subject world: the library of design. A print room with engravings on coloured papers, and shelves with one spine per site.
- Signature element: one public-domain engraving per topic and per skill, always on the same paper with the same ink, wherever that topic appears: the home plate, the topic wall, the topic page, its reviews and the bar beside each listed site.
- Home cover: one of four public-domain engravings, picked once per browser session and dithered in one ink, credited like an exhibit.
- Will not: screenshot card grids, gradients, a purple accent, colour-only licence signals, pill chips, boxed result cards, numbered eyebrows, strips of counts, an arrow at the end of a link, AI-generated art, a print without its credit.

## Colors

The page stays neutral: ink on off-white, or off-white on near-black. Colour comes from the eight papers of the prints, which keep their values in both themes. `site/.vitepress/theme/plates.js` holds the papers and says which one each topic uses. Start with the system preference and offer a theme switch.

| Token | Light | Dark | OKLCH (light) | Job | Pairs (measured) |
|---|---|---|---|---|---|
| bg | #FCFCFC | #121212 | 0.991 0.000 90 | Page |  |
| surface | #F3F3F3 | #1A1A1A | 0.964 0.000 90 | Table header, badges, inline code, filter lists |  |
| surface-raised | #FFFFFF | #222222 | 1.000 0.000 90 | Filters, buttons, search field on hubs |  |
| border | #DEDCD7 | #33322F | 0.895 0.007 89 | Row rules; decorative, below 3:1 on purpose |  |
| border-control | #7A7873 | #7E7C76 | 0.573 0.008 89 | Edges of the search field and buttons | ui on bg 4.30:1 / 4.49:1; ui on surface 3.97:1 / 4.17:1; ui on surface-raised 4.41:1 / 3.81:1 |
| text | #141414 | #F1EFEA | 0.191 0.000 90 | Body, titles, row names | text on bg 17.96:1 / 16.30:1; text on surface 16.60:1 / 15.15:1; text on surface-raised 18.42:1 / 13.85:1; text on accent-soft 15.04:1 / 10.67:1; text on success-soft 15.70:1 / 11.76:1; text on warning-soft 15.49:1 / 12.01:1; text on danger-soft 15.29:1 / 13.12:1 |
| text-muted | #55534F | #ABA8A1 | 0.443 0.007 85 | Descriptions, metadata, look-only badge | text on bg 7.48:1 / 7.89:1; text on surface 6.92:1 / 7.33:1; text on surface-raised 7.67:1 / 6.70:1 |
| accent | #2F2E2C | #ECECEC | 0.301 0.004 85 | Text links, current-page mark in the nav | text on bg 13.22:1 / 15.86:1; text on surface 12.23:1 / 14.73:1; text on surface-raised 13.57:1 / 13.47:1 |
| accent-strong | #0F0F0E | #FFFFFF | 0.168 0.002 107 | Link hover, search-match text | text on bg 18.69:1 / 18.73:1; text on accent-soft 15.65:1 / 12.27:1 |
| accent-soft | #E9E8E5 | #353535 | 0.931 0.004 91 | Button hover, selected search result |  |
| sepia | #8A5A2E | #C99A6A | 0.511 0.087 61 | Small marks on the home (the italic title word, topic counts) and the rule of a field in use | text on bg 5.71:1 / 7.42:1 |
| focus | #141414 | #F1EFEA | 0.191 0.000 90 | Focus ring only | ui on bg 17.96:1 / 16.30:1; ui on surface 16.60:1 / 15.15:1; ui on surface-raised 18.42:1 / 13.85:1 |
| success | #2C6A3C | #8FD09E | 0.471 0.098 150 | Ship licence badge | text on bg 6.33:1 / 10.42:1; text on success-soft 5.53:1 / 7.52:1 |
| success-soft | #E1F1E3 | #1E3324 | 0.942 0.025 149 | Ship badge fill |  |
| warning | #8A4A00 | #E8B26A | 0.477 0.113 59 | Conditional licence, stale status | text on bg 6.69:1 / 9.82:1; text on warning-soft 5.77:1 / 7.24:1 |
| warning-soft | #F8EACF | #3A2A14 | 0.941 0.039 84 | Conditional and stale badge fill |  |
| danger | #A93236 | #F09A9E | 0.498 0.155 23 | Broken status | text on bg 6.40:1 / 8.76:1; text on danger-soft 5.45:1 / 7.05:1 |
| danger-soft | #FBE5E4 | #3B1E20 | 0.939 0.024 21 | Broken badge fill |  |
| night | #171614 | #25231F | 0.201 0.004 85 | Ground of the shelves, code blocks and the warnings half of a pair |  |
| night-text | #F0EDE7 | #F0EDE7 | 0.947 0.009 85 | Text on night | text on night 15.48:1 / 13.42:1 |
| night-muted | #A5A199 | #A5A199 | 0.710 0.012 85 | Placeholder of the shelves search | text on night 7.02:1 / 6.09:1 |
| shelf | #5B4A37 | #5B4A37 | 0.421 0.038 70 | The boards of the shelves; decorative |  |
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

- Families: Besley (SIL OFL, self-hosted in `public/fonts/`, a Clarendon like the ones in printed atlases) for titles, entries and the skill quotes. The system grotesque stack (`ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif`) for reading, rows and controls. Code uses the system monospace stack. The home cover keeps Georgia for its title.
- Fallback: `Besley Fallback` is Georgia with Besley's widths and line box, so text doesn't move when the font arrives.
- Scale: 16px body, 14px for dense rows, 12px for print credits and nothing smaller outside the home cover. Weights 400 and 600 for the system stack, 700 and 500 for Besley. Dates and counts use `tabular-nums`.

| Role | Size | Weight | Line height | Tracking | Use |
|---|---|---|---|---|---|
| display | 40 to 76px, `clamp(2.5rem, 5.4vw, 4.75rem)` | 700 | 1 | -0.025em | Page titles; a review title grows to 128px when its longest word fits |
| heading-2 | 28 to 40px, `clamp(1.75rem, 3vw, 2.5rem)` | 700 | 1.1 | -0.015em | Sections |
| heading-3 | 20px | 700 | 1.25 | -0.015em | Site names in lists, subsections |
| entry | 17px | 700 | 1.4 | 0em | Index entries, wall titles |
| quote | 24 to 36px, `clamp(1.5rem, 2.7vw, 2.25rem)` | 500 | 1.2 | -0.01em | What you would ask a skill; the shelves search |
| body | 16px | 400 | 1.55 | 0em | Prose, search input |
| body-sm | 14px | 400 | 1.45 | 0em | Slots, legend, facts, tables, chat sessions |
| label | 14px | 600 | 1.3 | 0em | Badges, buttons, filters, nav, table headers |
| code | 14px | 400 | 1.5 | 0em | Code, script names |

## Layout and spacing

- Scale: 4 to 72px; gaps between groups at least twice the gaps inside one.
- Frame: `--frame: 72rem`. The nav, the cover, every band and all text start on `--gutter`, `max(20px, calc(50vw - 36rem))`. Only paper and prints reach the edge of the window. Prose stays under 60ch, about 75 characters.
- Sidebar: none. The nav, the home index, the topic wall and the footer reach every page.
- Columns: two, 5 to 7, for a name and its text, and for the print and the index on the home.
- Lists: a labelled search field, a live count, a strip of filters, the legend and rows. The first site shows in the first screen, on a phone too. A search puts names first, then topics and types, then mentions. 50 rows show first; the last row opens the next 50 and says how many are on the page.
- Density: rows at least 48px with 18px padding; controls 32px, 44px on coarse pointers; search fields and filters 52 and 60px everywhere.

## Elevation and depth

- No shadows on the page, the search palette or filter lists. Papers sit flat beside each other; lists that open use `surface-raised` with a 1px edge.

## Shapes

- Papers, prints, spines, rows, fields, filters and the search palette are square. `sm` 4px on badges, inline code and keys; `md` 6px on buttons and code blocks; `lg` 10px on the visit link of a review, the example session window and the terminal of the Studio demo.

## Components

| Component | Tokens | States |
|---|---|---|
| Link | `link`, underline offset 0.15em | `link-hover`; focus ring |
| Filter | One column of a strip between two `border-control` rules, split by `border` lines: the facet in muted body-sm over its value in Besley, chevron at the end; two columns on phones | Hover on `surface`; set: 2px `text` mark below and a clear button; opens a list of options with counts on `surface-raised`; arrow keys, Home, End, typing a name, Enter, Escape returns focus; the list opens toward the side with room; value in the URL |
| Reset all | Muted underlined text | Shown only while something is filtered |
| Nav | `nav`; Topics, Sites, Skills, DESIGN.md, search, theme switch, GitHub | Current: 2px bar under the label. Over the cover or a paper band it is transparent and takes the ink; it gets the page ground on scroll |
| Print | `AtlasPlate.vue` fills a box that sets `--paper` and `--ink`; credit in 12px beside it, linked to the museum where it isn't inside another link | Drawn when it comes near the window; static |
| Home index | Besley entries with a `sepia` count and the hub's shortlist run in, two columns, beside a print | Hover or focus an entry and the print, its paper and its caption change; on touch it stays |
| Latest sites | Paper green; the pages added on the newest day | Says "Reviewed on" when the build has no Git history to date them |
| Topic wall | `print-*`, title and count above each print, sizes per row add up to twelve columns | Hover or focus shows the description in inverted colours |
| Band | `print-*`, full width, title and text on the left, the print on the right; reviews have no print | Static |
| Visit link | Under what the site is: "Open" and its host in the ink of the paper, 48px, `lg` radius, with a sentence beside it when the review is stale or the site is broken | Underlines on hover; a removed site has a sentence and no link |
| Site facts | A `dl` under a rule inside the review band: whether you can reuse it, verdict, type, price, agent channels, date | Static |
| Pair | What to take on the topic's paper beside what to avoid on `night` | Stacks on phones |
| Shelves | `shelves`: eight short shelves beside the title and search of Sites, one spine per site; the paper of its first topic, height from its verdict | Pointing lifts a spine and names it below; searching or filtering dims the rest. On phones a small strip that can't be tapped. Hidden from assistive technology, which uses the list |
| Skill band | `print-*` with the phrase you would say in `quote` | Prints alternate sides; stacked on phones |
| Search field | `search-field`: no box, a 2px `text` rule under Besley 500 at 22 to 28px, with a label; the same on the home, the site list, the topics and the search palette | The rule turns `sepia` while typing, `paper-ochre` on the shelves; icon-only clear button with a name; query in `?q=` |
| Result count | body-sm, `role="status"` | "1,321 sites", "2 sites found" |
| Gazetteer row | `gazetteer-row`: a bar in the paper of the first topic, name, description, then four slots in a fixed order: verdict, licence class, agent channels and reviewed date | The whole row opens the review; the name underlines on hover and the focus ring goes round the row; rows out of view skip layout with `content-visibility` but stay in the page; stale and broken rows add a badge |
| Next rows | The last row of a list: "Show 50 more" in Besley under the names, "50 of 1,335 on this page" beside it, closed by a 2px `text` rule | The whole row is the button; `surface` on hover; gone when everything shows |
| Legend | Muted body-sm above each list | Explains the three licence glyphs |
| Code | `code-block`, `code-inline` | "Copy" in `night-muted` at the top right, always visible; a light ground on hover; reads "Copied" after a click |
| Search palette | VitePress local search as a square sheet with a `border-control` edge and the search field on top; the nav opens it from a word on a 1px rule | Results are ruled rows; selection on `accent-soft`; matches underlined, whole words only |
| Button | `button`, `border-control` edge | `button-hover`; press scale; 44px on coarse pointers |
| Home search | The search field with `button-primary` at the end of its rule, with underlined links to every site and to the topics below | Opens the site list with `?q=`; works without JavaScript |
| Home plate | Full-bleed engraving drawn by `public/plate.js` with Atkinson dithering at device-pixel resolution; copy on the left and the scene on the right, never under the text; edges dissolve through the dither; caption like a wall label | Static under reduced motion; no pointer spotlight on touch |
| Design page | This file on the website: a band with its print, the papers, both themes of every colour, each type style set in itself, the spacing scale and the corners, all read from the front matter and `style.css` | Long tables fold; Do's and Don'ts are a Pair |
| Badge | `badge-ship`, `badge-conditional`, `badge-look-only`, `badge-broken`, glyph plus word | Static |
| Example session | A window with a title bar on `surface`; your messages as `surface-raised` bubbles; steps as a ruled list in mono. | Tabs per skill: the paper of the selected skill slides behind its name |
| Studio demo | A terminal modelled on Lena, in its own dark colours in both themes, above the Studio session; tabs grouped by project, the one waiting first | Plays 18s in a loop while on screen, with Pause; Before and After; tabs and the answer button work; stops at the question under reduced motion |
| Skill steps | A ruled table of one job; the skill that leads each step sits on its own paper, helpers in `text-muted` | Skill names link to their band; stacks under 768px |
| Recommended skills | Ruled rows: name in Besley, what it does, install command | Stacks under 768px |
| Not found page | Title, one sentence and links to the sites, the topics and the home | Static |
| Skill tabs | "Ours" and "By other people" above the title of both skill pages; a 2px mark under the current one | Hover, current; the mark slides between the two pages |

- Icons: Phosphor Regular, 16px, inline sprite.
- Out of scope: sortable columns, a sticky table header, tooltips.

## Motion

| Token | Value | Used for |
|---|---|---|
| `--ease-out` | cubic-bezier(0.23, 1, 0.32, 1) | Button press |
| `--dur-press` | 120ms | Button press, lifting a spine |
| `--scale-press` | 0.97 | Button press |
| `--dur-hover` | 150ms | Link, nav and control colour, wall description; page crossfade |
| `--dur-plate` | 320ms | The home print fading in whole over the last one, once it is drawn and painted |
| Slide | 260 to 420ms, `--ease-out` | The ground behind a selected tab or toggle; a terminal tab changing place in the Studio demo |
| `--dur-row-out` | 100ms | Search result highlight fade-out; it appears at 0ms |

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
| Under 960px | Cover copy sits at the top, art fills the lower half |
| Under 768px | Nav links move behind the menu button; bands, pairs and name columns stack, with the print above a skill and below a topic title; the wall takes two columns, large prints the full width (between 768px and 1100px, and under 360px, the count sits below the title); list rows stack; spines lose their gaps |

Test at 320, 390, 768 and 1280px plus 200% zoom, with no horizontal scroll at 320px.

## Do's and Don'ts

- Do: keep the four slots in order on every list, with a legend above.
- Do: keep the query and filters in the URL and show a live count.
- Do: derive every count, date and version on a page from the catalog, Git or the plugin manifest.
- Do: set a field on a 2px rule and give every button the 6px `button` shape.
- Do: keep faces and heads inside the frame of a print at every width, and lit rather than in negative on the cover in dark mode.
- Don't: show screenshots, logos or favicons of reviewed sites, or put site lists in cards.
- Don't: put text over a print, or use a paper as decoration away from its topic or skill (paper green for the latest sites is the one exception).
- Don't: add shadows, gradients, blur or pill shapes, or animate lists.
- Don't: use weights other than 400, 500, 600 and 700, or em dashes in UI copy.
- Don't: add a colour without a Colors row and its contrast pairs.

## Overrides

| Row | Project value | Reason |
|---|---|---|
| C1 | Ink for the focus ring | The ring outlines the entire focused control |
| C5 | Theme switch | Keep the reader's chosen contrast across visits |

## References

| Atlas page (`sites/<slug>.md`) | Live example and visual evidence | What we adapted | Licence class | Reviewed |
|---|---|---|---|---|
| [sites/uswds.md](../sites/uswds.md) | https://designsystem.digital.gov/components/overview/, desktop and 375px, 2026-09-27 | Live count under the filter, underlined titles | mixed; ideas only | 2026-09-26 |
| [sites/ramps.md](../sites/ramps.md) | none, tool | A ratio beside every colour, recomputed | open-source-permissive | 2026-09-25 |
| [sites/phosphor.md](../sites/phosphor.md) | none, icon library | One set, one weight | open-source-permissive | 2026-09-25 |

## Agent guide

- New colour: front matter, both themes in `style.css`, a Colors row with OKLCH and pairs, then `bun run check`.
- New component: a Components row; a suffixed front-matter entry only when it has its own tokens.
- New topic or skill: add its print, paper and credit to `plates.js` and both crops to `public/plates/`, place it in `AtlasTopicWall.vue`, or list the skill in `skills.js`. `scripts/plates.test.mjs` checks it.
- Hub and review layouts: `site/.vitepress/page-layout.js` arranges the Markdown at build time; never edit the pages for looks.
- New cover plate: list it in `config.js`, `AtlasHero.vue` and the plate rules in `style.css`, with its credit.
- Example requests: "Add a New this month badge." "Review the site index at 320px and 1280px in both themes."
- Known gaps: the social image shows the previous identity; no chart palette, print styles or right-to-left test.

## Provenance

- Date: 2026-12-27.
- Cover art: The Met Open Access (CC0). Goltzius, Apollo Belvedere; Raimondi, Apollo on Parnassus after Raphael; della Bella, Head of Minerva; Piranesi, The Pantheon.
- Topic and skill prints: Cleveland Museum of Art Open Access (CC0); each is credited in `plates.js`.
- Read: `site/.vitepress/`, `style.css` and the atlas pages above.
- Measured: contrast ratios and OKLCH values, computed by the check.
- Inferred: none; layout values are read from `style.css`.
- Unverified: system font metrics on Windows and Android.
- Changed on 2026-12-27: search on the home, the list first on Sites, a way out at the top of each review, one field style, a filter strip and this page showing its own values.
- Changed on 2026-12-21: prints and papers for every topic and skill, Besley for titles, one 72rem frame without a sidebar, neutral greys instead of blue ones, and new layouts for every page.
