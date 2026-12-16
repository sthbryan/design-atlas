# Review and Verification

A review is evidence-based and read-only until the user asks for fixes. A build ends with the same report format. The goal is a clear verdict and the smallest set of changes that makes the work right, not a long list of preferences.

## Contents

- [How to run a review](#how-to-run-a-review)
- [Severity ladder](#severity-ladder)
- [Finding format](#finding-format)
- [Evidence levels](#evidence-levels)
- [Verification matrix](#verification-matrix)
- [Pre-ship gate](#pre-ship-gate)
- [Fix passes for slop or redesign](#fix-passes-for-slop-or-redesign)
- [Diagnose vague feedback](#diagnose-vague-feedback)
- [Score the plan before building](#score-the-plan-before-building)
- [Weigh the evidence](#weigh-the-evidence)
- [Report template](#report-template)
- [Fast code patterns to search](#fast-code-patterns-to-search)
- [When you cannot render](#when-you-cannot-render)
- [Reviewing DESIGN.md](#reviewing-designmd)

## How to run a review

1. **Read the ask and context.** Identify the mode: quick critique, full audit, pre-ship check, polish pass or design-system review. Read DESIGN.md, PRODUCT.md, tokens, the stack and the files under review. If none of the changed files were read, do not give a verdict on them.
2. **Render when possible.** Run the app or open the page at desktop and narrow widths, in each shipped theme. Look at the first screen and one lower section. Capture screenshots with reduced motion on first, then inspect motion separately. Keep screenshots in a temp folder outside the repo.
3. **Run mechanical checks.** Run `node scripts/check-ui.mjs <dir>` on the changed files, and `scripts/shot.mjs --probe` on the rendered page (add `--click-log` for a local preview). Run the linter or type checker if relevant, and an automated accessibility scan. Record results; mechanical findings are inputs, not the whole review.
4. **Walk the floor.** Accessibility, contrast, keyboard, targets, forms, error and empty states, honesty, broken layout, dead controls.
5. **Walk the craft.** Direction, hierarchy, typography, colour roles, spacing, surfaces, motion, copy, responsiveness, performance, consistency with DESIGN.md.
6. **Collect evidence.** For every finding, know whether it is measured, rendered, read from source or not verified. Drop opinions that cannot be tied to a requirement, a principle or a visible defect.
7. **Write the report.** Group by severity, use What, Why, Fix. Give a verdict and a checks table. Offer fixes; apply only if asked.

For a quick review of a small change, keep the report short: one screen or a few components need only the findings that matter plus a verdict. Do not run a 60-row checklist for a button spacing fix.

When several findings share a cause, lead with the first change that removes the most friction. If both a summary card and a detail panel disagree about a deadline, reconcile their data before adjusting emphasis. Report the single cause, the affected views and how to reproduce it. Keep cosmetic refinements separate.

For a comparison, name the task and success condition first. Match data, permissions, viewport, theme and interaction state on both sides. If one screenshot shows a full list and the other shows an empty state, compare only shared elements and state what remains unknown. Classify regressions separately from inherited defects. A missing baseline leaves attribution open.

When reviewing a diff, label each finding **Introduced** (new in this change), **Regression** (worked before, broken now) or **Existing** (already there). Read the removed lines too: a deleted `focus-visible` rule or label is a regression even though no added line looks wrong.

For a change to a shared primitive, inspect a consumer outside the edited route. A new button minimum width may improve a form and push the final action off a narrow table. Report both contexts. Keep unresolved automated flags separate from confirmed failures and list which interactions still need assistive technology testing.

For an advisory question, test whether the proposed feature earns its place before polishing it. If a “ready today” counter repeats the visible queue length, remove it in a sketch. Keep it if it communicates an otherwise hidden total across pages. Explain who would miss the information and what decision would change. Give a recommendation without a release verdict when the evidence only supports a design choice.

## Severity ladder

| Level | Meaning | Examples |
|---|---|---|
| Blocking | Floor violation, data risk, broken core flow or dishonest content. Must fix before ship | Unreadable contrast, keyboard-inaccessible control, missing label, clipped layout at 320px, dead primary action, destructive action without confirm or undo, form losing data, fabricated stats, focus hidden behind a fixed bar |
| Important | Real quality or UX problem that makes the screen weaker, confusing or inconsistent, but not unsafe | Missing loading or error state, weak hierarchy, default template composition matching the anti-default check, slop tells, spacing inconsistency, missing responsive arrangement, body text too long a measure, hover-only action, misleading empty state |
| Polish | Refinement of feel or craft with small user impact | Optical alignment of an icon, uneven sibling gap, copy could be shorter, easing feel, label wording, shadow softness |

When two levels fit, take the higher one and say why in one clause. Do not inflate polish into blocking to sound rigorous; do not soften a broken flow into "important".

## Finding format

Each finding names one root cause. Use What, Why, Fix:

```
Blocking: Text on the hero image fails contrast in several places.
What: The subtitle over the photograph measures about 2.1:1 on the bright area at 390px. File: src/Hero.tsx:42.
Why: Users with low vision cannot read the product claim, and the hero is the main entry point.
Fix: Add a solid scrim token behind the text and move the subtitle to text-inverse; re-measure the worst area to at least 4.5:1.
```

Or a table with Before, After and Why for code-level fixes:

```
| Before | After | Why |
|---|---|---|
| `transition: all 300ms` | `transition: transform 200ms var(--ease-out)` | Name exact properties so unrelated layout changes do not animate |
```

Rules:

- Include a file and line, a measured value, a screenshot observation or a URL. If none can be produced, label the finding unverified or drop it.
- Do not batch unrelated advice into one finding. Split when fixes are different.
- Do not repeat the same finding for every instance; give the pattern, then list affected locations.
- No finding means "No findings" under that heading. Do not invent one to look thorough.
- Never use vague asks like "improve visual hierarchy" without naming the element, the cause and the concrete change.

## Evidence levels

| Evidence | Meaning | Example |
|---|---|---|
| Measured | A calculated or runtime-measured value | Contrast ratio 4.62:1, computed line-height 1.5, target box 24×24px, CLS 0.04, any field from `shot.mjs --probe` |
| Rendered | Directly observed in the running UI or a screenshot | Button overlaps the footer at 320px; focus ring visible on the tab; empty state is blank |
| Source-read | Found in code or tokens, not yet verified in render | `outline: none` with no focus-visible rule; missing alt text; hard-coded colour literal |
| Not verified | Could not run or inspect | Screen reader announcement, real device touch feel, dark theme if not rendered |

A source-read finding is valid, but do not phrase it as a rendered measurement. A token value read from source is not a rendered measurement. Two rules decide whether work counts:

- Every `Pass` names its evidence: a file and line, a command and output, a measured value or a screenshot description.
- A check that was not run is `Not verified`, never `Pass`. A clean automated audit is not proof of accessibility.

## Verification matrix

Run what applies to the task; mark the rest `Not verified` or `N/A` with a reason.

| Area | Checks | Evidence to record |
|---|---|---|
| Layout and responsive | 320, 390, 768, 1280 and widest width; no page-level horizontal scroll at 320; content reflows; no overlap or clipping; long content and URLs handled | Widths rendered, screenshot paths, failing elements with file lines |
| Themes | Every shipped theme, system light and dark if supported; contrast of key pairs; images, charts and native controls | Themes rendered, measured ratios |
| Typography | Role scale in use, heading order descends, line-height and measure, wrapping, widows, tabular numerals | Computed styles or measured values |
| Colour and contrast | Text 4.5:1, large and UI 3:1, focus 3:1, over images and states; no colour-only meaning | Ratios and backgrounds checked |
| States | Hover (pointer), focus-visible, active, disabled, selected, loading, empty, error, stale and disconnected where relevant | State rendered or source evidence |
| Forms | Labels, types, autocomplete, paste allowed, validation timing, inline errors, focus first error, preserved input, submit enabled before request | Keyboard walk and form flow notes |
| Interaction and overlays | Dialogs trap and return focus, Escape closes, menus, tabs, combobox keys, tooltips hover/focus, toasts non-blocking and pausable | Keyboard steps performed |
| Keyboard and accessibility | Tab order, visible focus, skip link, names and roles, live regions, screen reader smoke test, automated scan result | Commands, browser and screen reader versions, observed announcements |
| Motion | Frequency gate, no `transition: all`, no `scale(0)`, entering/exiting curves, duration tokens, press state, reduced motion works, no jank on mobile | Computed durations, reduced-motion run, device or throttle notes |
| Content | No placeholder copy, invented proof or dead links; errors explain recovery; numbers and dates formatted; no em dashes in UI copy | File lines and corrected copy |
| Performance and stability | Images have dimensions or aspect ratio, critical images prioritised, fonts swap, lists virtualised when needed, no layout-thrashing reads in render | Build output, Lighthouse or manual measurement, source lines |
| Design system | Components use tokens, no second library, no dead tokens, DESIGN.md updated and matches implementation | Token diff and file references |
| Restraint | No unrequested controls or sections, no leftover debug code, dead code removed, diff has no unrelated churn | `git diff --stat` and source scan |

Suggested widths for web: 320, 360, 390, 768, 1024, 1280, 1440 and the widest layout supported. Test in-between widths manually when using fluid type, side-by-side text or fixed card layouts.

## Pre-ship gate

Use this as a binary gate before calling work done. Each row is `Pass`, `Fail`, `Not verified` or `N/A` with evidence or reason. Unverified critical paths preclude a Ship verdict. Any `Fail` on a floor row makes the verdict `Not ready` or `Ship after fixes`, not `Ship`.

| Gate | Pass condition |
|---|---|
| Direction | Five-line direction exists; anti-default check passed; signature element present |
| Anti-slop | Slop tells absent or explicitly justified by brief; no dead controls; no fake proof |
| Honesty | Every number, quote, logo, rating and name is real or clearly labelled as placeholder; no dark patterns |
| Hierarchy | Primary action obvious; three levels readable in grayscale; page title and section order make sense |
| Typography | Role scale and tokens used; body measure and line-height adequate; no clipped text, no light-weight small text |
| Colour | Roles used consistently; contrast passes in every theme; states not colour-only; no decorative glow or gradient text |
| Layout | Spacing consistent; no nested cards; responsive at target widths; no overflow at 320px or 200% zoom |
| Shape and surfaces | Radius roles and elevation language consistent; no one-sided stripes; shadows purposeful |
| States | Required interactive, loading, empty and error states exist and are reachable |
| Forms | Labels, validation, errors, focus handling and data preservation correct |
| Interaction | Native elements, keyboard patterns, focus visible, dialogs and menus behave, touch targets adequate |
| Motion | Purposeful, tokenised, interruptible where needed, reduced-motion path works, performance acceptable |
| Accessibility | Manual keyboard walk done, automated scan triaged, names and contrast verified; untested items declared |
| Content | Final copy, no placeholder text, errors actionable, consistent terminology and punctuation |
| Performance | No avoidable layout shift, media dimensions set, no obvious render-blocking or heavy bundle for a small screen |
| System | DESIGN.md and tokens updated and match implementation; nothing hard-coded outside tokens |
| Restraint | No unrequested sections, options, sounds, badges or abstractions; no debug or scratch files in diff |

### Finish pass

Run these before the verdict on new screens and redesigns:

- **Fresh eyes.** When the host supports subagents, use the [reviewer brief](reviewer.md): give a reviewer the brief, the direction and the screenshots, without the build conversation, and ask what it would change first. Ask it for findings in the What, Why, Fix format, not a score. The author's own opinion of the work counts for nothing.
- **Captures you looked at.** Settle entrance motion (`--reduced-motion` in `scripts/shot.mjs`) before capturing, then open each PNG and confirm it is not blank, half-loaded or the wrong section. Include the width the user actually works at.
- **Every reachable state.** Open, closed, hover, focus, error, empty and overlong content, with the worst-case fixture from [stress testing](stress-test.md).
- **Memory test.** Describe the first viewport as someone would an hour later. If the description is only a mood ("clean, modern"), the screen has no idea yet.
- **Personas.** Walk the main flow as an impatient expert, a first-time visitor, a keyboard or screen-reader user, someone on a phone with one hand, and someone trying to break it.
- **Remove one thing.** Take out the least useful decorative element before shipping.
- **Stop rule.** Cap fix rounds at about three and stop when a round changes nothing. Record a waived check and its reason instead of working around it.

## Fix passes for slop or redesign

When a screen looks generated and needs a rewrite, do not edit pixels randomly. Work in passes across the whole screen, in this order:

1. **Direction and honesty.** Write or confirm the five-line direction. Remove or replace fake content first; design around real data.
2. **Structure and grouping.** Fix information hierarchy, section order, navigation and states. Remove unneeded sections and controls.
3. **Spacing and layout.** Apply one spacing scale, group by proximity, align shared edges, remove nested cards, fix responsive breakpoints.
4. **Typography.** Set the role scale, weights, line-height, measure and wrapping. Remove reflex fonts and decorative italics.
5. **Colour and surfaces.** Replace gradient and glow chrome with role tokens, one accent and quiet surfaces. Fix contrast and theme pairs.
6. **States and interaction.** Add missing hover, focus, active, disabled, loading, empty and error states. Replace dead controls and native fixes.
7. **Copy.** Rewrite labels, errors, empty states and headings in the product's language. Remove buzzwords and em dashes.
8. **Motion and detail.** Reduce or rebuild animation with the motion tokens, press feedback and reduced-motion path. Finish optical alignment and icon consistency.

If most lines will change, plan all passes first and write the new version once, ensuring every pass is applied. Do not mix a polish pass into a structural rewrite. When the screen is already designed and only has a few tells, apply only the relevant passes and list bigger suggestions in the report instead of changing them unasked.

## Diagnose vague feedback

| Complaint | Usual cause | First fix |
|---|---|---|
| "Feels cheap" or "busy" | Too many elements compete at the same weight | Quiet the competitors before making the primary louder |
| "Looks generic" | Default structure, palette and type on every axis | Re-run the anti-default check; find one product-specific move |
| "Hard to scan" | No shared baseline or column; labels and values mixed | Align comparable values; group by proximity |
| "Flat" or "lifeless" | Everything on one surface, no hierarchy in type | Add one elevation step or a clear size jump, not decoration |
| "Too much" | Several bright moments | Keep one signature element; return the rest to chrome |
| "Something is off" | Spacing off-scale, mismatched radii, mixed icon styles | Snap to the scale, make corners concentric, use one icon set |

## Score the plan before building

For new screens, score the written plan from 1 to 5 on argument (does it answer the task), hierarchy, specificity to this product, restraint, execution risk and variety against recent work. Revise anything under 3 before writing production code, then score the built screen again on the same axes: an argument that held on paper can drift in the build. Two passes are normal. When a reflex rule from [tells](tells.md) is overridden on purpose, record the rule, the reason and the evidence that the exception serves the task. Floor rules (accessibility, honesty, working controls) are never waived.

## Weigh the evidence

When guidance conflicts, prefer it in this order: published standards such as WCAG; platform guidelines and large published studies (Apple HIG, Material, GOV.UK, Baymard); practitioner research and established design systems; then taste. Label advice with no source as judgment. Five participants find most usability problems in a flow; a claim about rates or preferences needs a larger sample.

## Report template

```markdown
## Verdict
Ship after fixes

One or two sentences: what works, what blocks, what remains uncertain.

## Findings

### Blocking
1. **What:** ... (`file:line` or URL and viewport)
   **Why:** ...
   **Fix:** ...

### Important
1. **What:** ...
   **Why:** ...
   **Fix:** ...

### Polish
1. ...

## Checks
| Area | Result | Evidence |
|---|---|---|
| Responsive (320, 390, 768, 1280) | Pass | Screenshots at each width; no horizontal scroll |
| Themes | Pass | Light and dark checked; 8 pairs measured, lowest 4.6:1 |
| Keyboard and accessibility | Not verified | Screen reader not available in this environment; tab walk passed |
| Forms | Fail | See Important 1 |

## Not verified
- Screen reader announcements: no VoiceOver/NVDA available in the session.
- Real phone gesture feel: tested only with desktop pointer emulation.

## Next step
Offer the fixes. Do not apply them until the user asks, unless the task was already to fix.
```

Verdicts:

- **Ship:** no Blocking or Important findings, or only minor notes. Checks relevant to the change passed with evidence.
- **Ship after fixes:** Blocking or Important findings listed with fixes; the path to green is clear and small.
- **Not ready:** direction or structure needs rework, core flows are broken, or too much essential evidence is missing to judge.

A build task also ends with this report. If nothing is wrong, say so and stop.

## Fast code patterns to search

`scripts/check-ui.mjs` checks most of these and lists its rules with `--help`; [tells](tells.md) maps each tell to its rule id. Use the project's search tooling for the rest. This list is a starting point, not a substitute for reading the code and rendering it.

| Pattern | Why it matters |
|---|---|
| `outline:\s*(none|0)` or `outline-none` without a nearby `focus-visible` alternative | Removes keyboard focus |
| `<div[^>]*(onClick|onclick)` or `<span[^>]*(onClick|onclick)` | Non-semantic control |
| `transition:\s*all` or `transition-all` | Unintended animations and layout work |
| `scale(0)` or `scale(0.0` in entrance | Elements appearing from nothing |
| `ease-in\b` on UI transitions | Slow start feels sluggish |
| `\b100vh\b` on mobile full-height sections | Browser chrome overlap; use `svh` for sections, `dvh` for app shells |
| `href="#"`, empty `onClick`, `TODO` handlers | Dead controls |
| `user-scalable=no` or `maximum-scale=1` | Blocks zoom |
| `placeholder=` without a label nearby | Placeholder-only fields |
| `disabled={` or `disabled=` on submit tied to validation | Hides error reasons |
| `aria-live="assertive"` on success messages | Interrupts screen reader for routine updates |
| `<img` without `alt` or explicit dimensions | Missing alternatives and layout shift |
| `!important` on layout or colour as a pattern | Overrides token system |
| Hex, rgb, hsl or oklch literals in components | Bypasses role tokens |
| U+2014 (em dash) in UI copy or docs | Replace with comma, colon, parentheses or two sentences |
| `console\.(log|warn|debug)` or `debugger` in diff | Leftover debugging |
| `font-weight:\s*(100|200|300)` on small text | Light text below 18px is hard to read |
| `background-clip:\s*text` or `text-fill-color` with gradient | Gradient headings look generated |
| `backdrop-blur` or `backdrop-filter` on static cards | Decorative glass; verify necessity and fallback |
| `transition.*scale` or `hover:scale-` on many elements | Hover entertainment on everything |
| `animation:.*infinite` on decorative dots or glows | Fake live status |

## When you cannot render

- Source review is still useful for semantic, structural, token, copy and pattern checks. Mark all visual judgments `Not verified` until seen.
- Ask the user for a screenshot at the target width and theme, or use any existing screenshot fixtures in the repo, noting their date and state.
- Do not claim that spacing, wrapping, contrast over images, focus visibility or animation feel is verified from source alone.
- Report coverage honestly: which files and lines were read, which checks were possible, what remains unverified.

## Reviewing DESIGN.md

When the deliverable is DESIGN.md or the system behind it, review it for:

- **Completeness:** the adopted format covers all required roles, without empty placeholders. Use nine sections for a new standalone record.
- **Consistency:** every token referenced by a component exists; no unused or duplicate roles; type roles match typography; states covered for main components.
- **Contrast:** each text and UI pair declared with light and dark values and checked; contrast ratios match computed values.
- **Specificity:** do's and don'ts name this product's rules, not generic advice; signature element described; rejected options recorded.
- **Honesty:** inferred values marked, dates current, unknown decisions listed instead of invented.
- **Implementation match:** rendered UI uses the tokens and rules; if code disagrees, either the code or DESIGN.md is wrong and both need updating together.
- **No brand leakage:** values and rules belong to this product; references are credited, not copied as assets.

A DESIGN.md that is thorough but unused by the code is documentation debt. In a read-only review identify the stale part. Update it only when implementing an authorised change.
