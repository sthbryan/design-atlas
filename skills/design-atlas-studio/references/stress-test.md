# Stress the build

Demo data flatters every layout. Use this guide after the chosen direction is built and before calling it done. It covers three failure families that screenshots of sample content hide: real data at its limits, content that jumps while loading, and phone behaviour that a desktop emulator cannot show.

## Contents

- [Worst-case data](#worst-case-data)
- [Layout shift](#layout-shift)
- [Failing network](#failing-network)
- [Phone baseline](#phone-baseline)
- [Headless capture](#headless-capture)

## Worst-case data

1. **Inventory every rendered value.** For each one note where it comes from and the limit the system actually enforces: a schema type, a database column, a `maxLength`, an API contract. An input that accepts more than the column stores is a finding. So is a value with no limit anywhere.
2. **Build one hostile fixture with the demo's shape.** Spread different failures over the first rows a person sees, so one screenshot shows many. Include:
   - the longest legal name and a one-letter name; an unbroken email or URL; identical names for two people
   - missing optional fields, a missing avatar, a missing image
   - non-Latin scripts, combining marks, emoji and a right-to-left string
   - the largest and smallest numbers, negative amounts, many decimals, zero
   - every enum value at once, including rare statuses
   - the current user appearing inside the list
3. **Add count states**: empty, exactly one (plurals), exactly one page, one page plus one, and over a thousand rows.
4. **Feed it through the real data boundary**: the same prop, loader or mock endpoint the demo uses. Never edit markup by hand to cause a break, because that tests a screen that cannot exist.
5. **Make it switchable** with a development-only control (Demo, Worst, Empty, One, Huge) that keeps its value in the URL, so anyone can reproduce a capture.
6. **Look at it** in the component's real container width, at 320px, at the widest supported width, at 200% zoom, in every theme and in right-to-left.
7. **Grade each break**: Broken (information lost or action impossible), Ugly (readable but misaligned or clipped) or Fragile (fine now, fails with one more character). Report before fixing unless the user asked for fixes.
8. **Keep the fixture** as a regression check once the fixes land.

Rules that usually come out of this pass:

- Fixed-size parts of a row (avatar, checkbox, trailing action) must not shrink. Give them `flex-shrink: 0` and let the text column take the squeeze with `min-width: 0`.
- When a row's text can wrap, align the row to the top. Centred alignment drifts as soon as one line becomes three.
- Build initials from grapheme clusters (`Intl.Segmenter`), skip generational suffixes, and fall back to an icon when nothing usable remains.
- Choose truncation per field. End truncation suits prose. Middle truncation suits values that differ at the end, such as file names, hashes and addresses on a shared domain. Never truncate an amount, a date or a count: wrap, abbreviate with a unit, or widen the column. Give every truncated value its full text on focus or hover and in the accessible name.
- Relative times ("3 hours ago") switch to an absolute date after a day or two, as in [content](content.md#numbers-dates-and-units).

## Layout shift

Content that moves after it appears costs trust and causes mis-clicks. Measure it, find the cause and fix it where it is shared.

**How to look.** Use a production build. Load each route with a cold cache, a slow mobile network and CPU throttling, at about 390px and 1440px. Record the load as well as reading the score: the Layout Instability API misses transforms, cross-origin frames and text that changes width in place. Then interact, because many shifts happen after load:

- a validation error pushes the submit button down
- a label changes length (Save to Saving…)
- a counter gains a digit
- hover makes text bold
- the scrollbar disappears when a dialog opens
- a banner or consent bar arrives late
- an infinite list inserts items above the reader

**Never hide the symptom.** Delaying, fading or hiding content until it stops moving makes the page slower and still unstable.

**Fixes that work:**

- Reserve space for anything that arrives late: width and height on images and video, `aspect-ratio` on embeds, a fixed slot for ads and banners.
- Stack a button's possible labels in one grid cell and hide the inactive ones with `visibility: hidden`; a spinner overlays the hidden label rather than replacing it.
- Reserve the bold width of tabs and nav items with a hidden bold copy of the label.
- Keep a transparent border in every state instead of adding one on hover.
- Leave one line under each field for its message.
- Set `scrollbar-gutter: stable`, and test with scrollbars always shown.
- Keep previous results on screen while new ones load; mark them as updating.
- Size skeleton lines to the line height, not the font size, and take their count from the page size. Rendering the real component in a loading state is better still.
- Use `table-layout: fixed` when rows arrive in batches; give live counters a `min-width` in `ch` and tabular figures.
- Generate fallback-font metric overrides (`size-adjust`, `ascent-override`) from the actual font files. Guessed values only move the jump.
- Replace icon fonts with inline SVG that declares its size.
- Avoid hydration swaps: decide signed-in state on the server, keep layout preferences such as a collapsed sidebar in a cookie, and set the theme with a small blocking script in `<head>`.
- New content above the reader appears behind a "3 new" control, not by pushing the page.

**Viewport units.** `dvh` follows the browser toolbar as it hides and shows, so a page section sized with it moves during scrolling. Size page sections and heroes with `svh` (or `min-height` plus content). Keep `dvh` for app shells and full-screen overlays that should track the visible area.

Record before and after for each fix and re-measure the same route.

## Failing network

Worst-case data tests what the screen shows. Also test what it does when the network misbehaves. On a local preview, intercept the app's data requests (a browser devtools override, a Playwright `page.route`, or a flag in the mock server) and run each case on the main flow:

| Case | How | What should happen |
|---|---|---|
| Slow | Hold each data request about 1 second | A loading state appears in place, at the final size, without moving what is already on screen |
| Server error | Answer with HTTP 500 | An error next to the affected area that says what failed, keeps what the person typed and offers a retry |
| Empty | Return empty lists for collections | The empty state for that list, with the next step, not a blank area or a spinner that never stops |
| Double submit | Click the primary action twice quickly | One request, and the control shows it is busy |
| Back | Submit, then press Back | The previous screen returns with its filters and scroll position, and nothing is sent again |

A case passes only when you saw it on screen. Note any you could not run as `Not verified`.

## Phone baseline

These make a web app behave like it belongs on the device. Check the ones the project lacks.

- Remove the grey tap flash with `-webkit-tap-highlight-color: transparent`, and give every tappable element its own `:active` state so feedback still happens on pointer-down.
- Disable text selection and the long-press callout on controls only (`user-select: none`, `-webkit-touch-callout: none`), never on content people may copy.
- Set `overscroll-behavior: none` on the root of app-like screens and `contain` on inner scroll areas so scrolling a panel does not drag the page. Leave pull-to-refresh alone on document pages. Never block scrolling with a `touchmove` listener that calls `preventDefault`.
- Safe-area insets return zero unless the viewport meta includes `viewport-fit=cover`. Use `env(safe-area-inset-bottom, 0px)` with a fallback.
- Declare one `theme-color` per colour scheme, matching the colour at the top of the page.
- Add `interactive-widget=resizes-content` to the viewport meta when fixed bars must sit above the keyboard, and `-webkit-text-size-adjust: 100%` to stop landscape text inflation.
- Inputs: 16px or larger so iOS does not zoom, the right `type` and `inputmode`, an `enterkeyhint`, and `autocapitalize="off"` with `autocorrect="off"` on codes, usernames and emails.
- Prefer native `scroll-snap` for carousels over hand-written swipe handling.

**Real device.** Emulation cannot reproduce the keyboard, toolbar resizing, momentum scrolling or touch latency. Open the development server on a phone over the local network, ideally an older one, with the keyboard open on every form, once in landscape, and as an installed web app when that is a target. Say so in the report when no device was available.

## Headless capture

When a local Chromium-based browser exists, `scripts/shot.mjs` in this skill folder captures the user's preview without opening a window:

```sh
node scripts/shot.mjs http://127.0.0.1:5173/ --local --widths 320,390,768,1280 --full --theme light
node scripts/shot.mjs http://127.0.0.1:5173/ --local --widths 320,390,768,1280 --full --theme dark --reduced-motion
node scripts/shot.mjs /abs/path/mockup-a.html --local --widths 390,1280 --wait-for "main"
```

For a full responsive pass, sweep 320, 360, 390, 430, 600, 768, 820, 1024, 1366, 1440 and 1920 in two runs (the script takes six widths at a time). Copy that sits over artwork breaks at the widths and heights between the obvious ones. For full-bleed heroes also capture a tablet and a short wide screen, and reload once with the cache disabled to see the first paint before media arrives:

```sh
node scripts/shot.mjs http://127.0.0.1:5173/ --local --widths 768,1024 --theme light --reduced-motion
node scripts/shot.mjs http://127.0.0.1:5173/ --local --widths 1920 --height 800 --theme dark --reduced-motion
```

It waits for network quiet, web fonts and an optional selector, so client-rendered pages finish drawing first. Each entry in its JSON names the PNG and reports `overflow_x` when the document scrolls sideways at that width. Open every PNG before describing it. It cannot press keys, hover or force states: drive those through the worst-case switch above, a URL parameter, or the host's browser tools.
