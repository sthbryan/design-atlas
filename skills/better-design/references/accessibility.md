# Accessibility

Accessibility is the floor of this skill. A design that looks good but cannot be used with a keyboard, a screen reader, low vision or reduced motion is unfinished. WCAG 2.2 AA is the baseline. This file is a practical checklist, not legal advice, and no automated score proves compliance.

## Contents

- [The floor at a glance](#the-floor-at-a-glance)
- [Perceivable](#perceivable)
- [Operable](#operable)
- [Understandable](#understandable)
- [Robust](#robust)
- [Keyboard patterns](#keyboard-patterns)
- [Forms and authentication](#forms-and-authentication)
- [Screen readers and names](#screen-readers-and-names)
- [Motion, zoom and contrast modes](#motion-zoom-and-contrast-modes)
- [Testing](#testing)
- [Checklist](#checklist)

## The floor at a glance

| Requirement | Minimum |
|---|---|
| Text contrast | 4.5:1 normal, 3:1 large text |
| Non-text contrast | 3:1 for meaningful UI boundaries, icons, charts and focus indicators |
| Target size | 24×24 CSS px minimum (WCAG 2.5.8), 44×44 craft default for touch; spaced exceptions checked |
| Keyboard | Everything operable by keyboard in a logical order, no traps |
| Focus | Visible at every stop, not fully obscured by sticky content, 3:1 against adjacent colours |
| Names | Every control, field, image and landmark has a programmatic name describing purpose |
| Semantics | Native HTML before ARIA; valid names, roles and values |
| Reflow | 320px width at 400% zoom equivalent without two-dimensional page scrolling (except contained data regions) |
| Text resize | 200% with no loss of content or function |
| Motion | `prefers-reduced-motion` respected; auto-playing motion over 5s can be paused |
| Errors | Identified in text, associated with the field, with a suggested fix |
| Status | Messages announced without moving focus, using polite live regions where appropriate |
| Forms | Labels, instructions, error handling and accessible authentication; paste and password managers allowed |

## Perceivable

- **Text alternatives.** Informative images describe their purpose or content concisely; decorative images use `alt=""` and are ignored; functional images (image links or buttons) describe the action, not the picture. Complex images such as charts need a short alt plus a longer description or data table. Media has captions and transcripts; charts have a summary.
- **Colour is never the only signal.** Pair state, errors, required fields, chart series and selection with text, icon, pattern, position or underline. Check grayscale screenshots.
- **Contrast** is measured over the actual background, including images, gradients, video and overlays. Text over photography needs a scrim, solid backing or text shadow sufficient to reach 4.5:1 in the worst area. Placeholder, helper, secondary and error text count as text. Disabled controls are exempt in WCAG but should remain readable enough to identify.
- **Non-text contrast:** input borders, toggle tracks, checkbox outlines, focus rings, selection indicators, meaningful icons and chart lines needed to understand the data need 3:1 against adjacent colours.
- **Text over images and motion:** avoid text over busy imagery. If it must sit there, use a dedicated solid or gradient scrim behind it and verify contrast at multiple points. Do not put essential text inside images only.
- **Reflow:** content works at 320 CSS pixels without horizontal page scrolling (except tables, maps, charts and similar content that require two-dimensional layout). Use relative sizes, wrapping and flexible media.
- **Text spacing:** content must not be clipped when users override line-height to 1.5, paragraph spacing to 2em, letter spacing to 0.12em and word spacing to 0.16em. Avoid fixed heights on text blocks.
- **Zoom:** 200% browser zoom and 200% text-only zoom must not lose content, overlap text or require horizontal scrolling for normal pages. Do not disable user scaling with `user-scalable=no` or `maximum-scale=1`.
- **Orientation:** do not lock orientation unless a specific activity requires it. Layouts work in portrait and landscape.
- **Hover and focus content:** tooltips, popovers and menus that appear on hover or focus must be dismissible (Escape), hoverable (pointer can move into them) and persistent until dismissed (WCAG 1.4.13).
- **Sensory characteristics:** instructions do not rely only on shape, colour, position or sound ("Click the green button on the right" is bad; "Select Save" is good).
- **Audio:** provide controls, captions and transcripts; muted autoplay video still needs meaningful audio description or text alternative if it conveys information.

## Operable

- **Keyboard:** every interactive element is reachable and operable by keyboard. Native controls come first; custom controls implement the expected key map and expose roles and states. No keyboard trap except a dialog or widget that can always be exited with Escape or a close control.
- **Focus visible:** use `:focus-visible` with a 2 to 3px ring, offset from the control, 3:1 contrast against adjacent colours. Never `outline: none` without replacement. Do not animate the ring in slowly. Ensure focus is not hidden behind sticky headers, footers, toasts, cookie bars or chat widgets (WCAG 2.4.11 Focus Not Obscured).
- **Focus order:** DOM order follows visual order. Do not use positive `tabindex`. When content appears or disappears, move focus deliberately: into a modal, back to the trigger after closing, to the first error after failed submit, to the new heading after route change.
- **Bypass blocks:** provide a "Skip to content" link as the first focusable element when repeated navigation or chrome comes before main content. Landmarks (`header`, `nav`, `main`, `aside`, `footer`) with accessible names where several of a kind exist.
- **Pointer gestures:** multipoint and path-based gestures need a single-pointer alternative (WCAG 2.5.1). Drag-and-drop needs a keyboard or button alternative, such as move up and down controls (WCAG 2.5.7).
- **Pointer cancellation:** activation happens on the up event, not the down event, so a person can slide off a control to cancel. Escape cancels where practical (WCAG 2.5.2).
- **Label in name:** the accessible name of a control starts with its visible text. Icon-only controls get an explicit name (WCAG 2.5.3).
- **Target size:** 24×24 CSS px minimum or sufficient spacing (WCAG 2.5.8), 44×44 for primary touch controls. Extend small visual controls with an invisible hit area on the button or label, never on the input's pseudo-element. Decorative overlays must not intercept pointer events.
- **Timing:** session timeouts warn and allow extension where possible. Auto-advancing carousels, tickers and marquees pause on hover and focus and offer a visible pause control; motion lasting over 5 seconds alongside other content needs pause, stop or hide (WCAG 2.2.2).
- **Flashing:** nothing flashes more than three times in one second (WCAG 2.3.1). Avoid rapid strobing entirely.
- **Consistent help and redundant entry:** help mechanisms such as contact links appear in a consistent place across pages (3.2.6). Do not ask for the same information again in the same process if it was already provided or can be auto-filled (3.3.7).

## Understandable

- **Language:** set `lang` on the html element and `lang` on inline foreign-language passages. Use plain language and expand uncommon abbreviations on first use.
- **Predictable behaviour:** navigation and repeated controls stay in consistent places and have consistent names (3.2.3, 3.2.4). Focusing a control does not unexpectedly change context (3.2.1); changing a setting does not submit or navigate without warning (3.2.2).
- **Labels and instructions:** every input has a visible label and instructions or format hints are available before error. Required fields are indicated clearly, not by red asterisk alone.
- **Error identification and suggestion:** errors are described in text, associated with the field and include a suggested correction when known (3.3.1, 3.3.3). Do not rely on alerts or browser validation bubbles alone.
- **Error prevention:** for legal, financial or data-deletion actions, provide review, confirmation, or undo (3.3.4). Most destructive actions should be reversible or explicitly confirmed.
- **Help:** contextual help near the field or action, plus a consistent route to support. Error pages offer a way home or to search.

## Robust

- **Native first.** Use `button`, `a href`, `input`, `label`, `select`, `details`, `dialog` before adding ARIA. `div` with `onClick` is not a button: no keyboard activation, no role, no focus unless added.
- **Names, roles, values:** every control exposes an accessible name, correct role and current state (`aria-expanded`, `aria-selected`, `aria-checked`, `aria-current`, `aria-pressed`, `aria-busy`, `aria-invalid`). Prefer native attributes where they exist (`disabled`, `required`, `checked`, `selected`, `multiple`).
- **ARIA rules:** do not add a role without its required attributes and keyboard behaviour. Do not put `aria-hidden="true"` on an ancestor of a focusable element. Do not let an `aria-label` contradict the visible label. Prefer `aria-labelledby` and `aria-describedby` for relationships. Use landmarks and heading levels that reflect structure.
- **Live regions:** status messages that do not move focus use `role="status"` or `aria-live="polite"` on a region that exists in the DOM before content updates. `role="alert"` or `aria-live="assertive"` is only for urgent, time-sensitive messages like connection loss or session expiry. Avoid announcing decorative updates; toasts announced as alerts on every success are noisy.
- **Tables:** data tables use `th` with `scope`, a caption or aria-label, and proper structure; layout tables are not data tables. Responsive alternatives keep header associations. Sortable headers use `aria-sort` and keyboard controls.
- **iframes and objects:** give every iframe a `title` describing its content. Embedded third-party content is checked for keyboard access or replaced with a link when unusable.
- **Custom widgets:** if using a library like Radix, Base UI, Headless UI, Ariakit or React Aria, keep its accessibility props intact and do not override focus management. If building custom, follow the APG patterns and test with screen readers.

## Keyboard patterns

| Widget | Keys |
|---|---|
| Button | Enter, Space activate. `:active` feedback, disabled not focusable |
| Link | Enter follows. Cmd/Ctrl-click or middle-click where platform supports it; do not hijack links for actions |
| Checkbox | Space toggles. Label click and focus ring shared |
| Radio group | Arrow keys move and select within group; Tab moves to next group; one stop in tab order |
| Tabs | Arrow Left/Right move between tabs, Home/End jump; Tab moves into the active panel |
| Menu | Arrow Up/Down move, Home/End jump, Enter/Space activate, Escape closes and returns focus, letters typeahead |
| Dialog | Focus moves inside, Tab cycles inside, Escape closes, focus returns to trigger; backdrop click only for non-destructive cancelable dialogs |
| Combobox | Arrow Down opens or moves, Enter selects, Escape closes and keeps typed value, typing filters, Home/End move to list ends |
| Accordion | Enter/Space toggles a header; optional Arrow Up/Down between headers; Home/End jump |
| Slider | Arrow keys step, Home/End min/max, Page Up/Down larger steps; visible value and keyboard focus |
| Tooltip | Focus or hover opens, Escape closes; not focusable content, not the only name for a control |

Shortcuts: single-character shortcuts are disabled inside text inputs and modals that do not own them; they are discoverable in a help panel and never override browser or screen reader shortcuts.

## Forms and authentication

- Every control has a visible label. Use `label for` or wrapping label; group radio buttons and checkboxes in `fieldset` with `legend`. Placeholders are never labels.
- Use accurate `type`, `inputmode` and `autocomplete` values so mobile keyboards and password managers work. Do not block paste in password or one-time-code fields. Allow password managers.
- Do not use cognitive tests for login (puzzle solving, memory, transcription) without another option; WCAG 3.3.8 requires an accessible authentication method that does not rely on cognitive function tests. Email plus password, passkeys, email links and OTP with paste allowed are good. If a code is sent, allow pasted codes and show it clearly.
- Announce errors with `role="alert"` or by moving focus to the error summary/first invalid field. Tie messages with `aria-describedby`. Do not remove the user's input on failure.
- Keep submit enabled until request starts; after submit mark it busy, prevent double submit and keep feedback visible.
- Checkboxes and radios share their label target. Toggle switches need `role="switch"` or a checkbox, an explicit label and visible on/off state that is not colour-only.
- File uploads use a button input as well as drag-and-drop; announce accepted types, size, progress and errors; allow retry.

## Screen readers and names

- **Headings:** one `h1` per page or view; heading levels descend and describe sections. Do not use headings just for bigger text.
- **Landmarks:** `header`, `nav` with label when multiple, `main` single visible primary, `aside`, `footer`; avoid landmark soup from component wrappers.
- **Links and buttons:** distinct names. Repeated "Read more" links get accessible names or visually hidden context. Icon-only buttons have `aria-label`. Decorative icons get `aria-hidden="true"` and `focusable="false"` for SVG.
- **Images:** `alt` by purpose. Decorative `alt=""`. User-provided images describe content; avatars may use person's name or be decorative when the name is adjacent.
- **Dynamic content:** SPA route changes update `document.title` and put focus on the new heading or main region. Announce results of async search or filtering via a polite status like "24 results" without stealing focus. Modal open locks background from screen readers (`aria-modal`, `inert`) and focus moves inside.
- **Tables:** header cells associated; captions describe the table; sort state exposed. Do not rely on visual position alone.
- **Forms:** required and invalid states are programmatic. Help and error text are tied to fields. Success or failure of submission is announced.
- **Reading order:** DOM order matches visual order; decorative duplicates are hidden; CSS `order` and absolute positioning do not break the sequence. `aria-flowto` is not a fix.

## Motion, zoom and contrast modes

- `prefers-reduced-motion: reduce`: remove non-essential movement, parallax, autoplaying loops, bounce and momentum flings; keep or shorten opacity and colour changes. Do not set `scroll-behavior: smooth` unconditionally for users who ask for reduced motion.
- 200% zoom, 400% zoom at 1280px equivalent (320 CSS px reflow), and 200% text-only zoom: no clipped text, controls remain usable, no horizontal page scroll for normal content. Tables and charts may scroll inside a labelled region.
- `prefers-contrast: more` or `forced-colors: active`: borders that become the only affordance stay visible, focus rings stay visible, background images do not hide text. Test in Windows High Contrast or emulated forced colors. Use system colour keywords where appropriate instead of removing all styling.
- Remove `maximum-scale=1` and `user-scalable=no` from the viewport meta. Inputs use 16px minimum font on iOS.
- Smooth scrolling: only when requested by the user's click or preference, never page-wide unconditional; respect reduced motion.

## Testing

Pair automated checks with manual ones. Automated tools catch maybe a third of real issues; passing them proves little on their own.

**Automated (when available):** axe, Lighthouse accessibility or the project's linter, plus HTML validity checks. Triage every violation, do not just suppress.

**Manual, required for a confident claim:**

1. Tab through the whole flow at desktop and narrow width. Check order, visible focus at each stop, focus never trapped or hidden, skip link works, dialogs trap and restore focus.
2. Try keyboard operation of widgets: select, combobox, date picker, menu, tabs, slider, file upload, drag alternative.
3. Screen reader smoke test with VoiceOver (macOS/iOS) or NVDA (Windows): read headings, landmarks, form labels, error announcement, dialogs, dynamic updates, icon-only buttons. Note assistive tech and browser versions.
4. Zoom to 200% and text resize: check reflow, overlapping, clipped controls; check at 320px width.
5. Measure contrast of text, controls and focus rings in every theme and over images with a contrast tool or computed values.
6. Enable reduced motion: content still appears, nothing essential depends on animation, loops stop or pause.
7. Touch: target sizes, spacing, hover-only actions, thumb reach, gesture alternatives.
8. Check content extremes: empty, one item, long text, error, offline, slow network.

Report evidence per check. "Automated scan clean" is not equal to "accessible". When a manual check was not run, write `Not verified` and say what remains uncertain. Never certify full WCAG conformance; say "no failures found in the checks below".

## Checklist

- Every image, control and field has a programmatic name; decorative items are hidden.
- Keyboard reaches and operates every control in visual order; no traps; focus visible and never obscured.
- Focus ring 3:1, 2 to 3px, offset; no `outline: none` without replacement.
- Text contrast 4.5:1, large text and meaningful UI 3:1, over actual backgrounds in every theme.
- Targets at least 24×24px (44px touch default) or properly spaced.
- Labels visible and associated; instructions and errors tied to fields; errors announced and fixable.
- Status messages use polite live regions on pre-existing regions; alerts reserved for urgent errors.
- Dialogs and custom widgets implement the expected keyboard pattern and restore focus.
- Motion respects reduced motion; auto-playing or looping motion can pause; nothing flashes.
- Page reflows at 320px and survives 200% zoom and text spacing overrides; user scaling not disabled.
- Language and RTL attributes set; strings expand safely.
- Automated and manual checks run; evidence recorded; unrun checks marked `Not verified`.
