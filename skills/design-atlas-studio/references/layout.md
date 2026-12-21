# Layout

Layout turns a direction into structure: spacing rhythm, alignment, surfaces and behaviour across widths. Hierarchy comes first; decoration later. Build layout with CSS as far as it goes before reaching for JavaScript measurement.

## Contents

- [Spacing](#spacing)
- [Grouping and hierarchy](#grouping-and-hierarchy)
- [Composition](#composition)
- [Cards and containment](#cards-and-containment)
- [Shape, borders and elevation](#shape-borders-and-elevation)
- [Responsive behaviour](#responsive-behaviour)
- [Layout stability and performance](#layout-stability-and-performance)
- [Common layouts](#common-layouts)
- [Checklist](#checklist)

## Spacing

Use one spacing scale with a 4px base: 0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128. Product UI often stops at 48 or 64; marketing and editorial can use the larger steps. Name them as tokens (`--space-1` to `--space-12`, or semantic `--space-inline-sm`, `--space-section`) and use only those values.

Rules:

- Spacing expresses relationship. Things closer together feel related; things farther apart feel separate. Fix grouping with space before adding a divider, card or tint.
- Siblings inside a group share one gap. Do not mix 12px and 14px gaps between equivalent items. Measure computed values or read the CSS, not the screenshot by eye.
- Group padding should be deliberate: compact controls at 8 to 12px, cards and panels at 16 to 24px, sections at 48 to 96px depending on surface. Responsive section padding often steps down on phones.
- More space above a heading than below it. Headings belong to the content that follows.
- Space between groups should be visibly larger than space within a group, typically at least 1.5 to 2 times. If everything has 16px, nothing groups.
- Avoid arbitrary magic numbers such as 13px, 27px or 37px unless optical correction requires it, and then keep the correction local and commented in code only if non-obvious.
- Compact density still needs breathing room between rows for scanning and touch; reduce decoration before reducing hit areas.
- When a product offers compact and comfortable modes, give two or three named density levels that apply at once and are remembered. Meaning, headings, tab order and minimum target sizes stay the same between levels; only spacing and secondary detail change.

## Grouping and hierarchy

- Establish three levels of importance and make them visible without colour: size, weight, spacing, contrast, position and alignment. Test in grayscale and squint.
- Align elements to shared edges. Optical alignment can differ by a pixel or two for icons, round shapes and punctuation; align to the perceived edge, not the bounding box. Centre an icon or glyph by its visible ink; play and arrow icons usually need a nudge.
- Use proximity, common region, similarity and alignment before adding lines, boxes and colours. A border is a strong grouping claim; use it when spacing alone is ambiguous.
- One primary action per screen area, one secondary level, then tertiary links or overflow actions. Do not compete with several filled buttons.
- The reading path should be obvious: top to bottom for most content, left to right for tables and forms on wide screens. On marketing sections alternate alignment only when the section needs it, not in a metronome pattern.
- Sidebars, rails and asides stay visually quieter than the work surface. Navigation recedes until needed.
- Repeated components align column to column across rows. A row with a 12-word description and a row with 2 words still share title, meta and action edges.

## Composition

- Set a max width for the main content per surface: marketing pages often 1120 to 1280px (some editorial layouts go wider for images while keeping text at measure), product areas use the available width with a readable max for prose tables and forms. Full-bleed backgrounds can span the viewport while inner content honours the container.
- Grid choices: 12-column grids for complex marketing layouts; named template areas for app shells; auto-fit minmax grids for card collections; intrinsic layouts with flex-wrap for toolbars and chip rows. Use `minmax()`, `clamp()`, `ch` and container queries before fixed breakpoints per component.
- Avoid a page made only of equal boxed sections. Vary rhythm with spacing, hierarchy and one or two stronger content moments; do not vary widths randomly to look designed.
- Marketing pages earn their sections: each section makes one point, in a logical order, with a clear next action. Delete sections that repeat the same claim.
- Hero discipline: one headline, one short supporting sentence, one primary action and at most one secondary. The visual belongs to the product's world and leaves room for the text; do not layer busy imagery under unreadable copy.
- Dense screens should look calm, not empty. Group controls into toolbars and filters into a defined bar, keep filters near where they affect results, and do not strand a single action in a far corner.
- Empty space is a material. Generous whitespace makes a low-density surface feel confident; in a dense console, whitespace is used to separate groups, not to pad every row.
- Asymmetry can be strong and memorable, but keep an axis and proportion. Random offsets and rotated cards without a grid read as broken.
- Name the layout primitive before writing CSS: stack (vertical rhythm), cluster (wrapping inline group), sidebar (two columns that stack when the main side would drop below about half the width), switcher (row to column at a threshold), center (capped measure), cover (vertically centred hero), frame (fixed aspect ratio), reel (horizontal scroller). Each is a few lines of intrinsic CSS with no breakpoint.
- Expressive page budgets (judgment): on marketing and launch pages aim for about 80 words per screen, a headline of about seven words and one supporting sentence that fit with the action inside 1280×800. Under a restrained [colour strategy](direction.md#before-picking-colours-and-theme) the accent covers about 10% of the viewport at most; committed, full and drenched pages have no such cap, but the primary action still has to stand out from the ground. On very wide screens let the gutters grow; the measure and grid stay fixed.

## Cards and containment

- Cards are earned by grouping interactive or movable content, or by showing one item in a collection. Page sections are usually not cards.
- Do not nest cards inside cards unless the brief or DESIGN.md asks for it. A card inside a card adds borders, shadows and padding debt; use spacing, a divider or a tinted subsection instead.
- Card content order: visual or identity, title, supporting text, metadata, action. Keep actions predictable in position across cards and reveal secondary actions without hiding the primary.
- For cards in a grid, equal heights only when content supports it; otherwise let content size and align actions to the bottom with flex. Do not stretch a card taller than its content unless the layout demands it.
- Whole-card click targets work only when there is one obvious destination. If a card contains multiple actions, use a link on the title and separate real buttons; never nest interactive controls inside a clickable container.
- List rows are often better than cards for dense data. Use a table for comparison, a list for sequences, cards for browsing. Do not force a table into cards on mobile if columns still matter; allow horizontal scroll in a labelled region or prioritise the key columns and add a detail view.
- Panels and modals are containers with a job. A drawer for contextual details, a modal for focused interruption, a popover for quick choices. Do not wrap every settings section in its own card with its own save button.

## Shape, borders and elevation

- Define three or four radius roles: small for controls and chips (4 to 8px), medium for inputs and compact cards (8 to 12px), large for feature cards and panels (12 to 16px), and pill only for chips, status badges, avatars or small segmented controls. One radius on everything is a default, not a system.
- Pills on every button and card soften the interface into a toy. Square or nearly square corners suit dense tools and editorial layouts. Match the shape language to the direction and keep it consistent across nested layers.
- Borders: 1px hairlines use a border token; inputs need a distinct 3:1 border or surface. Avoid one-sided accent stripes unless the direction calls for them; a full border, tint or icon label usually does the job better.
- Concentric corners: a rounded element inside a rounded container uses inner radius = outer radius − the padding between them. A 24px card with 10px padding holds a 14px child. When the result is zero or less, use a square or 2 to 4px corner. Concentric beats staying on the radius scale.
- Icons: one set, at most two sizes per screen (for example 20px inline, 24px in controls). A common default is outline at rest and filled for the active state. Draw a small icon inside a shape instead of scaling it up.
- Elevation levels: 0 flat on ground, 1 card or sticky bar, 2 dropdown or popover, 3 modal or drawer. Each level has a defined shadow or surface step, and a higher level always means "in front". Shadows have a vertical offset, a soft blur and a colour tinted toward the ground hue rather than pure black; avoid zero-offset coloured halos.
- Declare elevation once: a border, a shadow or a tonal step, not two by default. Dense product surfaces can use a hairline with no shadow. A raised modal can have both a border and a larger shadow when the border keeps its edge crisp; a card rarely needs both. On dark themes, use lighter surfaces and subtle borders more than shadows.
- Stacking and z-index: define a small scale (base, sticky, dropdown, overlay, toast, tooltip). Do not scatter 9999. Overlays live near the root; stacking contexts from transforms can break fixed menus, so test inside cards, tables and dialogs.
- Sticky headers and footers must not cover focused elements or anchor targets. Add scroll padding or margins that match the sticky height, and make sticky areas compact.

## Responsive behaviour

- Start at 320px width. Nothing should require horizontal page scrolling at 320px (except deliberate data tables or canvases inside their own scroll container). Test 320, 360, 390, 768, 1024, 1280 and your widest layout.
- Set breakpoints by content, not by device brands. Measure the break: add the minimum widths of the parts that sit side by side, the gaps and the padding, and round up (three 160px columns, two 16px gaps and 24px padding each side break below 560px, so 35rem). Let an outer layout change a little before the layout inside it needs to. Components use container queries so they respond to their own space; keep media queries for the page shell. Write both in rem or em so they follow the user's text size.
- Test the actual switch. For a 640px container query, resize the component’s parent through 639, 640 and 641px with the sidebar open. Try a fresh load at the boundary as well as resizing. A viewport screenshot alone can miss a broken panel.
- Mobile-first CSS: base styles for the smallest layout, enhance with `min-width` queries. Avoid hiding essential functionality on mobile; restructure it into accessible navigation, tabs or stacked sections.
- Fluid type and spacing with `clamp()` reduces breakpoint jumps, but test extremes. Do not let body text drop below 15px or headings become giant on ultrawide screens. Make page gutters and section spacing fluid; keep what is inside a component (control padding, icon size, radius, row height) fixed, so a button looks the same in every column.
- Stacked layouts must keep the logical reading and DOM order. Do not use `order` to rearrange content visually in a way that breaks keyboard and screen reader order.
- Two texts or controls side by side need a minimum width derived from their content, not a fixed column count. Long values wrap, truncate with a way back, or move to a second row before they collide.
- Grids: cards wrap with `repeat(auto-fit, minmax(min(100%, 280px), 1fr))` or explicit breakpoints. Avoid fixed heights on cards whose text wraps. Images and media use `width: 100%`, height auto or aspect ratio.
- Toolbars and filter bars wrap or move into a sheet on small screens. Keep the search field and primary action visible; secondary filters can live behind a Filters button with an active count.
- Full-height mobile sections use `min-height: 100svh`, not `100vh` alone; keep `dvh` for app shells and overlays because it changes while the toolbar moves, and respect `env(safe-area-inset-*)` for notched devices. Avoid fixed backgrounds on iOS where scrolling breaks them.
- Tables: let wide tables scroll inside a labelled container with visible affordance; freeze key columns only if needed and accessible. Switch to cards when the container is narrower than the columns' minimum widths, not at a device width. Each card keeps the row's name, its two or three deciding values and its status in the same order, the list keeps its sort, and the rest goes behind a detail expansion.
- Touch layouts: 44px minimum for primary touch controls, 24px absolute floor with spacing, hover-only affordances never required. Put hover reveals inside `@media (hover: hover) and (pointer: fine)` and open menus on click or tap, not on mouseenter. Do not put a primary action in a bottom corner where the thumb or notch obscures it. Test landscape phones.
- Zoom to 200% and text resize: content must reflow without overlapping or horizontal scroll at 320 CSS pixels equivalent. Use rem, flex-wrap and max-widths rather than fixed pixel boxes.

## Layout stability and performance

- Give images, video, iframes and embeds explicit `width` and `height` or `aspect-ratio` to prevent layout shift. Reserve space for async content, ads, banners and late fonts.
- Reproduce a suspected jump on a cold load with a slow response. Identify what arrived late and what moved beneath it. An expanded section after a click may be intentional. A delayed banner that moves a button under the pointer needs reserved space. Replay the same sequence after the fix.
- Below-the-fold images use `loading="lazy"` and `decoding="async"`; critical above-the-fold images use `fetchpriority="high"` and are not lazy-loaded. Preload key fonts; avoid loading large images for hidden breakpoints via `srcset` and `sizes`.
- Avoid layout reads such as `getBoundingClientRect`, `offsetHeight` or `scrollTop` inside render or resize loops. Batch reads and writes; prefer CSS transforms, grid and sticky over JS positioning.
- Large lists: virtualise or paginate above roughly 50 to 100 complex rows; use `content-visibility: auto` for long offscreen sections where appropriate. Never render thousands of DOM nodes for a dashboard table.
- Prefer CSS for layout and animation over JS measurement. If JS is necessary (virtualisation, drag, measured popovers), use platform primitives or the project's existing library.
- Check Core Web Vitals basics: LCP image not lazy, fonts swapped, no long task blocking first input, CLS under 0.1. Do not add a heavy animation or charting library when a small CSS or SVG solution is enough.

## Common layouts

- **App shell:** navigation rail or sidebar, top bar with page title and account controls, content area, optional detail panel. On narrow screens collapse navigation behind a menu or bottom bar while keeping context and primary actions reachable.
- **Marketing page:** nav, hero with one message and action, proof or product visual, 2 to 4 sections each with a distinct point, a closing action, footer. No stock icon-card trio unless the product truly consists of three equal features.
- **Dashboard:** top row with page context, date/range filter and primary action; key figures with context; charts and tables in a clear grid. Avoid a wall of equal KPI cards; use a compact summary band plus a main chart and a table of real events.
- **Settings:** grouped sections by task, a clear save model (autosave with confirmation or explicit save bar), labels and help text, one save pattern across the page. Destructive settings sit apart with clear impact and confirmation.
- **Docs and reading:** content column at a readable measure, section navigation, on-page contents where helpful, copyable code blocks, prev/next links. Keep chrome quiet and search easy to reach.
- **Checkout or signup:** persistent order summary or progress, minimal fields per step, clear error handling, trust cues near payment, visible total updating with selections, recoverable state on refresh where possible.

## Checklist

- One spacing scale, consistent sibling gaps, stronger space between groups.
- Heading spacing and proximity correct; hierarchy readable in grayscale.
- No nested cards unless the brief asks; cards used for real items, not every section.
- Three or four radius roles, one border and shadow language, elevation declared once.
- Z-index scale defined; sticky elements do not cover focused targets.
- Layout tested at 320, 390, 768, 1280 and widest width; no page-level horizontal scroll at 320px unless a contained data region.
- Images and media reserve space; long content wraps or truncates with access to full value.
- Two side-by-side texts or controls do not collide at intermediate widths.
- Full-height sections use `svh` (`dvh` for app shells); safe areas respected.
- Keyboard order matches visual order; touch targets adequate.
- 200% zoom reflows; fonts and images load without major layout shift.
