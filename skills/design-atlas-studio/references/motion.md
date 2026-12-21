# Motion

Motion is feedback, explanation and continuity. It is not a finishing layer sprinkled on every component. Every animation needs a reason and a budget; the best animation is often none.

## Contents

- [Decision gate](#decision-gate)
- [Tokens and curves](#tokens-and-curves)
- [Durations](#durations)
- [Springs](#springs)
- [Entrances and exits](#entrances-and-exits)
- [Press, hover and focus](#press-hover-and-focus)
- [Popovers, tooltips and overlays](#popovers-tooltips-and-overlays)
- [Icons, tabs and layout changes](#icons-tabs-and-layout-changes)
- [Stagger and lists](#stagger-and-lists)
- [Choreography](#choreography)
- [Removing motion](#removing-motion)
- [Drawers, sheets and drag](#drawers-sheets-and-drag)
- [Reduced motion](#reduced-motion)
- [Performance](#performance)
- [Checklist](#checklist)

## Decision gate

Answer in order before writing animation code:

1. **How often will people see it?** More than 100 times a day (keyboard shortcut, command palette, menu toggled constantly): no animation. Tens of times a day (row hover, list navigation): remove or reduce to instant colour changes. Occasional (dialog, drawer, toast): standard motion. Rare (first run, completion, celebration): character is allowed. Never animate keyboard-initiated actions; repetition makes them feel slow.
2. **What job does it do?** Valid jobs: show cause and effect, confirm a press, indicate state or status change, preserve spatial continuity (where something came from and where it went), explain a concept, or prevent a jarring jump. "It looks cool" is not a job for frequent UI.
3. **What should move?** Prefer opacity, transform, clip-path, filter and small surface shifts. Layout properties and background-position cause reflow or paint work; use them only when nothing else communicates the change.
4. **How should it feel?** Match the dial and component personality: crisp and short for operational tools, softer and slightly slower for editorial or consumer surfaces.
5. **Can it be interrupted?** If a person can trigger it again mid-motion or reverse it, use a CSS transition or a retargeting spring, not a keyframe animation that restarts.

## Tokens and curves

Define motion tokens once and use them everywhere. Hand-picked one-off timings are one of the easiest tells of an amateur interface.

```css
:root {
  --dur-instant: 0ms;
  --dur-fast: 150ms;
  --dur-base: 200ms;
  --dur-slow: 300ms;
  --dur-slower: 450ms;

  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
  --ease-linear: linear;
}
```

Pick easing by the job:

| Change | Easing | Why |
|---|---|---|
| Entering or exiting | `--ease-out` | Immediate start feels responsive; slows gently into place |
| Moving or morphing on screen | `--ease-in-out` | Natural acceleration and deceleration between two visible states |
| Hover, focus or colour change | `ease` or `--ease-standard` | Simple in-place state change |
| Continuous loop: spinner, marquee, progress, hold-to-confirm | `linear` | Constant motion represents constant time |
| Default | `--ease-out` | Safer than the built-in keywords |

A deliberate conflict resolution: some guides recommend `ease-in` for exits. This skill uses `--ease-out` with a shorter duration for exits too, because an ease-in start delays the moment of dismissal and makes even a 200ms close feel sluggish. Use `ease-in-out` only for an element repositioning while it stays visible.

Built-in `ease-out` is weak and can feel mechanical. Use the stronger curve above or another hand-tuned cubic-bezier. Never `ease-in` on an element entering or leaving.

## Durations

| Element | Range |
|---|---|
| Press feedback | 100 to 160ms |
| Hover, focus colour, icon tint | 100 to 150ms |
| Tooltips and small popovers | 125 to 200ms |
| Dropdowns, selects, small reveals | 150 to 250ms |
| Modals, drawers, sheets, toasts | 200 to 300ms; large full-screen transitions up to 450ms; a phone sheet that covers most of the screen may take about 500ms to match the platform's own sheets |
| Marketing or explanatory scenes | Longer is allowed; keep controls responsive |

Rules:

- Exit faster than enter, usually one tier down: a 300ms enter closes in about 150 to 200ms. Exits are also smaller (see below).
- Duration scales with distance and size: a tooltip is fast, a full-screen route transition slower, using the same easing family.
- Keep routine UI under 300ms. If a transition feels visible as a delay, shorten it.
- Do not use a slow spinner to imply work; faster feedback makes wait feel shorter. Prefer a quick inline pending state to a full-screen delay.

## Springs

Use springs where physics sells the interaction: drag, flick, sheets, reordering and decorative pointer-following. For standard enters and exits, a tuned duration and curve is cheaper and more predictable.

- Think in duration and bounce: functional UI defaults to `{ type: "spring", duration: 0.3 to 0.4, bounce: 0 }`.
- Add bounce, roughly `bounce: 0.1 to 0.3`, only when the gesture carried momentum (a thrown card, a flicked sheet). A menu that simply appeared should not bounce.
- Avoid spring overshoot on toggles, checkboxes, tooltips and high-frequency controls.
- Springs win on interruption: they retarget from current velocity instead of restarting from zero. If the project already has a spring library, use it for gestures; otherwise do not add a dependency just for one effect.

## Entrances and exits

- Never animate from `scale(0)`. Start from `scale(0.95 to 0.97)` with `opacity: 0`, or from `translateY(8 to 12px)` with opacity. Small travel shows direction; large travel looks theatrical. Icon swaps are the exception (below).
- Text swaps move about 4px; page or section transitions 8 to 12px; dropdowns and tooltips 8 to 24px; sheets and side panels may travel up to about 70% of their own size.
- `transform-origin` points toward the trigger for popovers, menus, tooltips and badges. A modal centred on the screen scales and fades from centre. A corner badge scales from its corner.
- Exits are shorter and smaller: usually `opacity` with a fixed offset such as `translateY(-8px)` or `scale(0.98)` and a small blur, rather than sliding the whole container out. Slide fully out only where the destination matters, such as a closed drawer.
- Where a crossfade between two states shows ghosting, a small `filter: blur(2px)` during the transition can blend them into one perceived transformation. Keep blur modest (under 20px); heavy blur is expensive, especially in Safari.
- Enter states can use modern CSS such as `@starting-style` and `transition-behavior: allow-discrete` for popovers and dialogs; use progressive enhancement so unsupported browsers simply show content.
- Do not animate on initial page load for state that was already there (for example a ready tab panel or default filter). Animate changes, not the first render of the default state.
- Skip entrance animations when the element is already visible on load or restored from cache; respect `prefers-reduced-motion` from the start.

## Press, hover and focus

- Pressable elements scale to about 0.96 to 0.97 with `--ease-out` over 150ms, or shift to a darker surface. Never below 0.95, and disabled controls do not move.
- Give buttons and pressable rows a visible active state; the feedback confirms the interface heard the press before anything loads.
- Hover states belong inside `@media (hover: hover) and (pointer: fine)`. Touch devices fire false hover on tap and can leave a control stuck in hover styling.
- Hover changes should use background, ink or border token shifts, not only opacity fades on buttons. Keep them subtle and fast.
- Do not translate or scale every card on hover. One lift or underline on the primary interactive surface is enough; four bouncing cards in a grid feel like a template.
- Focus transitions are instant or at most 100ms; do not animate the focus ring in slowly or fade it out, because keyboard users need it immediately.

## Popovers, tooltips and overlays

- Popovers, dropdowns and tooltips animate origin-aware: scale and fade from the trigger side. Radix, Base UI and Floating UI expose the side or origin variable; use it. Modals stay centred.
- Tooltips: first hover waits about 300 to 500ms; later hovers within a short group skip the delay and the animation. Behaviour lives in [interaction](interaction.md#tooltips).
- Dropdowns and selects open quickly (150 to 250ms) with opacity and a small translate or scale. Keyboard-open menus should skip the entrance delay or use instant show.
- Modals: backdrop fades, panel fades and scales 0.96 to 1 from centre, 200 to 300ms enter, faster exit. Focus and Escape rules live in [interaction](interaction.md#dialogs-drawers-and-sheets).
- Toasts: enter with a short upward fade or slide. Dismiss timing and roles live in [interaction](interaction.md#toasts-and-notifications).
- Overlays and drawers need a visible scroll lock or contained overscroll behaviour, and the page behind should not scroll-jack. Use native `<dialog>` or the project's accessible primitive before hand-rolling focus traps.

## Icons, tabs and layout changes

- Icon swaps on infrequent state changes (play to pause, copy to check) can cross-fade with scale from about 0.25 to 1, opacity 0 to 1 and blur 4px to 0, over about 300ms. Frequent icon states change instantly.
- Shared-element transitions, where a card expands into a detail view, should preserve the element's identity with a matching layout container or `view-transition-name`. Keep the transition short (200 to 300ms) and make the target the same content, not a different page.
- Tabs with an animated indicator: keep the transition on transform and colour, origin from the previously active tab, and update content without delay. Never block tab switching for the underline animation. For a filled active tab whose label changes colour, render a second, styled copy of the tab row on top and animate its `clip-path: inset(... round <radius>)` to the new tab, so the colour change and the pill move as one shape.
- Reveals and comparisons with `clip-path`: an image or a new theme can wipe in from `inset(0 0 100% 0)` to `inset(0)`, and a before and after slider clips the top image instead of changing its width. Clipping animates without reflowing anything around it.
- Reordering lists or layout animations use transforms, not animating `top`, `left`, `height` or `margin`. Framer Motion's `layout` prop or CSS `view-transition-name` can handle simple cases; keep the number of items moving small.
- Lists that add or remove rows can fade and shift height, but keep focus and scroll stable. Do not collapse rows with an animated height if it jumps surrounding content; prefer a simple fade or instant removal for frequent operations.

## Stagger and lists

- Group entrances can stagger 30 to 80ms between items, usually capped under about 300ms total. Stagger is decorative: never delay access to content or block interaction while it plays.
- Use one staggered group per view, not every section fading in as you scroll. Rows and table items should appear immediately; reserve entrance choreography for occasional empty-to-content transitions or onboarding moments.
- Stagger only meaningful chunks (title, description, actions), not every individual word or icon.
- When a list updates live, animate the new or changed row subtly (brief tint or fade) instead of replaying the whole list entrance.

## Choreography

When several elements move together, plan it as one motion before writing code.

- Give each moving part a role: **lead** (carries the change), **support** (follows it), **decoration** (fades only) or **static**. Two leads means the hierarchy is unclear.
- One entrance per container. Do not animate a parent in and also stagger its children.
- Order by importance, not by DOM order, and let the gaps shrink as the sequence goes on. Exits happen together, with no reverse stagger.
- A leaving element leaves the layout at once so its siblings close the gap while it fades.
- Sub-animations inside one component share one curve and duration family.
- Forward navigation moves content toward the start edge; going back reverses it.
- Scale duration with the size of the change, from about 150ms for short moves up to about 270ms for long ones.
- Attention loops start after about 2.5s, repeat at most every 6s and stop while the person interacts.
- Deliberate actions (hold to confirm, destructive press) may animate slowly; the system's answer arrives fast.
- Under reduced motion the whole group appears together.
- Write a short timeline table (element, role, start, duration, curve) first. If it is hard to write, the motion is too busy.

## Removing motion

Before deleting an animation, check what depends on it: an element whose resting state is its animated end state stays invisible, and unmount timing can break when an exit disappears. Remove count-up numbers, charts that redraw from zero on mount and loading indicators for work that finishes in under about 300ms.

## Drawers, sheets and drag

- Drag tracking is direct manipulation: the element follows the pointer 1:1 during the drag phase with no transition while the finger is down. Disable transitions on the dragging element or its transform will lag. Write the offset straight to the dragged element's `transform`; a CSS variable set on a parent restyles every child and starts to lag once the sheet holds a few dozen items.
- On release, hand off to a spring or animation carrying the release velocity. Compute projected position from velocity, not just distance. A flick should dismiss; do not require crossing a large distance. Dismiss when either the distance passes the threshold or the release speed passes about 0.1 px/ms, and let a fast fling skip intermediate snap points.
- Boundary drag uses resistance or rubber-banding, easing back softly to the limit. Native scrolling and horizontal chips should still work; set `touch-action` for the axis your gesture owns, scope it to the gesture surface, and use `overscroll-behavior: contain` inside sheets and modals. A sheet with scrolling content starts a dismiss drag only when its content is at the top, and ignores drags for about 100ms after scrolling reaches the top, so leftover momentum doesn't close it.
- Spatial consistency: an element dismisses along the same axis it entered. A bottom sheet dragged down closes in the direction it came from; a side sheet closes sideways. A dismiss direction that contradicts the entrance has to be learned.
- Momentum flings and bouncy springs belong to gesture releases. Drag-and-drop reorder needs keyboard and single-pointer alternatives, not only mouse dragging.
- Hold-to-confirm (delete, record, emergency stop) uses linear progress during the hold, because it represents real time. Releasing early cancels quickly with ease-out. Completion fires once, with a clear state change and undo where possible.
- Gesture-only controls need an equivalent visible or keyboard path under WCAG 2.2. Do not hide the only action behind a swipe.
- Test gestures on a real phone, not a trackpad simulation. Hit targets stay at least 44px on touch; enlarge the invisible hit area of small visual controls with a pseudo-element on the label or button.

## Reduced motion

- Respect `prefers-reduced-motion: reduce` for every non-essential animation: remove travel, scale, parallax, bounce, auto-playing loops and momentum flings; keep or shorten opacity and colour changes that aid comprehension.
- Reduced motion is not zero motion. A quick fade still helps understand that something changed; a large slide or spring does not.
- Set the reduced-motion initial state in JS too, not only CSS, so elements do not start off-screen and animate back in. For drag gestures, tracking remains (the user produces the motion), but bouncy release settles quickly.
- Do not autoplay decorative loops under reduced motion; pause them or replace with a static image. Motion that lasts more than about 5 seconds alongside other content needs a pause or hide control (WCAG 2.2.2).
- Avoid flashing more than three times per second, and never use animated content as the only way to convey information.

## Performance

- Animate `transform` and `opacity` first. `filter`, `clip-path` and `backdrop-filter` are acceptable when smooth, but test on lower-end phones; `width`, `height`, `top`, `left`, `margin`, `box-shadow` and background-position trigger layout or paint and should not run continuously.
- Use `will-change` only while an animation is about to run and remove it after; leaving it on many elements wastes memory and can blur text on some browsers.
- Avoid scroll listeners for animation; use CSS scroll-driven animations or `IntersectionObserver` with `requestAnimationFrame` where supported. Any scroll work must not block the main thread. A reveal fires once, when a meaningful part of the element is in view (a root margin of about -100px), not at its first pixel.
- Pause offscreen animations and loops; keep JS animation loops to a minimum; cancel `requestAnimationFrame` and timers on unmount.
- Test animation on a real mobile device or with CPU throttling. A 60fps desktop monitor and fast laptop hide jank that appears on mid-range phones.
- `node scripts/shot.mjs <url> --local --motion` flags elements that jump in a single frame; `unsure` entries may be script-driven tweens, so look at those. Headless capture often samples at about 10 frames a second, so a clean result is not proof of smoothness.
- If motion feels wrong and you cannot name why, slow it down 2 to 5 times in DevTools or record and scrub it frame by frame. Check origin, coordinated properties and whether the exit is slower than the enter.

## Checklist

- Every animation passes the frequency and purpose gate; keyboard-initiated actions do not animate.
- Durations and curves come from tokens; no one-off timings or built-in weak ease-out.
- Enter and exit use ease-out; move on screen uses ease-in-out; loops use linear; no ease-in on UI.
- No scale(0); entrances use opacity with 0.95 to 0.97 scale or 8 to 12px travel.
- Exits are faster and smaller than enters.
- Popovers scale from trigger; modals from centre.
- Press feedback exists on pressable controls; disabled controls do not move.
- Hover effects gated to fine pointers; hover changes use tokens, not opacity-only buttons.
- Tooltips keyboard accessible, Escape closes, no interactive content inside.
- Focus is not animated slowly; focus ring immediate.
- Springs default to no bounce; bounce only after momentum.
- Stagger 30 to 80ms, one group per view, non-blocking.
- Gestures track 1:1, preserve velocity, have keyboard/tap alternative, respect touch-action.
- Drag slowly, reverse halfway and release. Drive the sheet and its backdrop from the same progress so the dimming reverses immediately. On cancellation restore both layers and the original focus target.
- `prefers-reduced-motion` path exists and keeps the interface usable.
- Transform and opacity animation only for continuous motion; measured jank on mobile is fixed or the animation removed.
