# Verification

How to prove the work with evidence: which tools to use, what to capture, the probes to run, the number checks and the evidence checklist. Test widths and the round limit are rows L3 and P2 in `resolved-conflicts.md`.

## Contents

- [Evidence rules](#evidence-rules)
- [When screenshots cannot be saved](#when-screenshots-cannot-be-saved)
- [Tools, in order of preference](#tools-in-order-of-preference)
- [Session and matrix](#session-and-matrix)
- [Procedure](#procedure)
- [Probes](#probes)
- [Numbers add up](#numbers-add-up)
- [Evidence checklist](#evidence-checklist)

## Evidence rules

- Measured values carry units and conditions. "Looks fine" is not evidence.
- A `Not verified` item always states its reason, and is never silently dropped.
- Say what produced each piece of evidence: which browser, emulated or real device, which width and theme. A screenshot shows layout, but it cannot prove a gesture, a focus order or a screen-reader result.
- Capture before interpreting. Write the screenshot or measurement to disk, then judge it.
- A fix is verified by re-running the same check under the same conditions, not by reading the diff. Keep the before and after evidence side by side.

## When screenshots cannot be saved

Some hosts show a screenshot to the agent but cannot write it to disk or pass it on. A visual check then counts only with both of these, recorded for each width and theme:

1. **A described observation**, written right after looking at the capture: route, width, theme and what is on screen, specific enough for someone else to check. "390px, light: the nav wraps to two rows and the first heading breaks after its third word" is evidence; "looks good at 390px" is not.
2. **Measured values from the DOM** for the same state, from the probes below: overflow, target sizes, computed colours and the focus ring.

Such a row reads `Pass (inline, not saved)`, never a bare `Pass`, and its Evidence cell says the capture was not saved. A capture you did not look at is no evidence, and a description with no capture behind it is `Not verified`. Say in the report's coverage that the screenshots were inline only.

## Tools, in order of preference

Use `scripts/shot.mjs` for captures and the host's browser tool for keys, focus and states.

1. A browser tool the host already provides, such as a DevTools, Playwright or browser-pane MCP server.
2. The bundled headless helper, `scripts/shot.mjs` in this skill folder, when a local Chromium-based browser is installed. It opens no window and installs nothing. Run `node scripts/shot.mjs http://127.0.0.1:8000/ --local --widths 320,390,768,1280 --full` once per theme with `--theme light` or `--theme dark`, add `--reduced-motion` for the settled capture and `--wait-for <selector>` for client-rendered pages, then read every PNG it lists. Each capture reports `overflow_x`, which answers the 320px reflow probe. It cannot press keys or force states, so keyboard, focus and state checks still need tool 1, 3 or a manual note.
3. The project's own test tooling at its pinned versions: Playwright, Cypress, Storybook or Lighthouse from `devDependencies`.
4. axe-core or Lighthouse already in the project. If neither is present, propose an exact version and wait for approval. Never run `@latest`.
5. No browser at all: run the static checks (the ban list, token use, labels, reduced-motion guards), and mark every rendered check `Not verified`.

These checks run against the local preview and never send project content anywhere. The separate reference-research step in `direction.md` may open shortlisted public websites.

## Session and matrix

- Start the preview with the project's own command and record its URL. With no preview command, or when the browser tool refuses `file://` URLs outside a project, serve the folder on loopback with a server the machine already has, for example `python3 -m http.server 8000 --bind 127.0.0.1 --directory <folder>`, open `http://127.0.0.1:8000/` and stop the server when you finish. Never bind it to `0.0.0.0`. For performance or layout-shift numbers, use a production build, since development servers measure the bundler.
- Widths: the L3 set.
- Themes: every theme the project ships.
- Keep the matrix small. Routes × widths × themes grows fast, so add conditions only where a check already found an edge.
- Save artifacts under one ignored folder, such as `.design-check/<date>/<route>/<width>-<theme>.png`, and add it to `.gitignore` if needed.

## Procedure

Stay within the P2 round limit: the steps below make one round.

1. **Baseline.** For a redesign or review, capture the current state at every width before editing.
2. **Capture.** Screenshot each route at each width and theme, then open and look at every image. Look for overlap, clipping, stray edges, orphaned words in headings, wrong theme colours and content hidden under sticky bars.
3. **Audit.** Run axe or Lighthouse accessibility on each route in each theme. Map every violation to a `file:line`.
4. **Manual accessibility checks.** Run the list at the end of `accessibility.md` and record the number of Tab stops, the order and ring visibility for each flow.
5. **Contrast.** Measure the pairs listed in `color.md` from computed styles on the rendered page, in every theme.
6. **Targets and overflow.** Run the probes below at the two narrowest L3 widths.
7. **States.** Force empty, loading and error states through fixtures, props or network blocking, and capture each. Add one worst-case fixture fed through the same data boundary as the demo data: the longest legal names, unbroken emails, missing optional fields, non-Latin and right-to-left text, extreme numbers, every status at once, and zero, one, one page plus one and a thousand rows. Grade each break Broken, Ugly or Fragile.
8. **Layout shift.** On a production build with a slow network and CPU throttling, load each route and record it; then trigger an error under a field, a label that changes length, a counter that gains a digit and a dialog opening. Fix the cause by reserving space, never by hiding or delaying content.
9. **Motion.** With reduced motion off, read computed `transition-duration` and `transition-timing-function` for animated elements and compare them with the token block. With it on, confirm no element moves.
10. **Console.** Record console errors, failed requests and hydration warnings.
11. **Numbers.** Run the checks in [Numbers add up](#numbers-add-up).
12. **Checklist.** Fill the evidence checklist, then write the report.

## Probes

Paste these into the browser tool's script runner on the rendered page.

Targets below the L2 floor. Change 24 to 44 to check the coarse-pointer build default:

```js
[...document.querySelectorAll("a[href],button,input,select,textarea,[role=button],[tabindex]:not([tabindex='-1'])")]
  .filter((el) => el.offsetParent !== null)
  .map((el) => {
    const r = (el.matches("[type=checkbox],[type=radio]") && el.closest("label") || el).getBoundingClientRect();
    return { el: el.outerHTML.slice(0, 80), w: Math.round(r.width), h: Math.round(r.height) };
  })
  .filter((t) => t.w < 24 || t.h < 24);
```

Horizontal overflow, and the elements causing it:

```js
({
  overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
  culprits: [...document.querySelectorAll("body *")]
    .filter((el) => el.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
    .slice(0, 10)
    .map((el) => el.outerHTML.slice(0, 80)),
});
```

Focus ring present on the focused element:

```js
(() => {
  const s = getComputedStyle(document.activeElement);
  return { el: document.activeElement.outerHTML.slice(0, 80), outline: s.outlineStyle + " " + s.outlineWidth + " " + s.outlineColor, shadow: s.boxShadow };
})();
```

Colours and sizes actually rendered, for the contrast calculation in `color.md`. Edit the selector list to suit the page:

```js
[...document.querySelectorAll("h1, p, button, a")].slice(0, 20).map((el) => {
  const s = getComputedStyle(el);
  return { el: el.tagName, size: s.fontSize, weight: s.fontWeight, color: s.color, bg: s.backgroundColor };
});
```

A transparent background means the colour comes from an ancestor. Walk up until a solid colour is found. When the walk reaches a texture, pattern, gradient, image or translucent surface instead, measure the worst case (C4, C9):

- **Generated texture or pattern.** Composite its darkest mark at its opacity and blend mode over the ground it sits on, from the token values, and measure dark text against that. Use its lightest mark for light text.
- **Image, video or user photo.** Measure against the scrim or panel composited over black and over white, as in the composite rows of `design-md-format.md`. Measuring one sample photo proves nothing about the next one.
- **Rendered check.** Set the text to `color: transparent`, capture the region it covers and read the darkest and lightest pixels of that capture with an image tool, then restore the text. Record the pixel values and the ratio.

A text pair over one of these backgrounds with no measured worst case is Blocking, not `Not verified`: put the text on a solid token surface, or measure it.

## Numbers add up

For every figure the UI shows:

1. Find where it comes from in the code: a fixture, an API response or a literal.
2. Recompute totals, shares and differences from that same data with a quick script, not by eye.
3. Check each figure against the rules under Numbers and charts in `content.md`.
4. Record one evidence row per view: how many figures were traced, and to which source.

A number that fails is Blocking (P3). Fix it at the data source, so every view that reads it agrees. A total derived from its parts is a fix. Rescaling, normalising or guessing which input is wrong is not: when the source values themselves disagree, keep them, report the mismatch as Blocking and ask for the correct data.

## Evidence checklist

Copy this, fill every row and attach it to the report. Add rows for anything the task adds.

```markdown
| Check | Result | Evidence |
|---|---|---|
| Screenshots, 1280 / 390 / 320, each theme | Pass | .design-check/2026-09-25/pricing/*.png, 6 files viewed |
| Screenshots, 768, light | Pass (inline, not saved) | host could not save captures; 768px light: tiers sit two over one, no clipping; overflow probe false |
| Automated audit, each theme | Pass | axe 4.x (project devDependency): 0 violations light, 0 dark |
| Keyboard walk | Pass | 23 stops, order matches layout, ring visible at each |
| Overlays by keyboard | Pass | menu and dialog open, Escape closes, focus returns to trigger |
| Contrast | Pass | 14 pairs measured, lowest 4.62:1 (text-muted on surface, light) |
| Targets | Pass | probe at 390px: 0 below 24px, 0 below 44px under coarse pointer |
| Reflow at 320px | Pass | overflow probe: false |
| Reduced motion | Pass | emulated reduce: no transforms observed; fades 150ms |
| Motion tokens | Pass | 9 transitions read, all use token durations and curves |
| Empty, loading, error states | Pass | three captures in .design-check/2026-09-25/projects/ |
| Numbers add up | Pass | 4 KPIs traced to fixtures/data.json; segments sum to 100% |
| Console and network | Pass | 0 errors, 0 failed requests |
| Ban list | Pass | every ban-list pattern searched in changed files, 0 hits |
| Screen reader | Not verified | no screen reader available in this session |
```

A row reading `Pass` with an empty Evidence cell is a failed checklist, and so is a bare `Pass` whose only evidence is an unsaved capture.
