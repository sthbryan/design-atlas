# Interaction

This file covers how controls behave: states, forms, overlays, keyboard, touch and feedback. Good interaction feels invisible; people just finish their task. Bad interaction is where trust leaks: a button that does nothing, a dialog that traps focus, an error that appears after submission with no explanation.

## Contents

- [Interactive states](#interactive-states)
- [Buttons and links](#buttons-and-links)
- [Fields and forms](#fields-and-forms)
- [Validation and error messages](#validation-and-error-messages)
- [Selects, comboboxes and pickers](#selects-comboboxes-and-pickers)
- [Dialogs, drawers and sheets](#dialogs-drawers-and-sheets)
- [Menus and popovers](#menus-and-popovers)
- [Tooltips](#tooltips)
- [Toasts and notifications](#toasts-and-notifications)
- [Tabs, accordions and disclosure](#tabs-accordions-and-disclosure)
- [Loading and pending states](#loading-and-pending-states)
- [Keyboard and focus](#keyboard-and-focus)
- [Touch and pointer](#touch-and-pointer)
- [Libraries and platform features](#libraries-and-platform-features)
- [URL and persistence](#url-and-persistence)
- [Checklist](#checklist)

## Interactive states

For a tricky state transition, use an existing component preview or isolated local fixture. Trace reachable states from the code and hold each long enough to inspect. For example, delay a save, attempt a second submit, return a conflict, then retry after refreshing the record. Verify the pending label, number of requests, preserved input and final focus. Avoid impossible combinations such as success and rejection for the same request. Keep fixture controls out of production and use an existing sandbox for read-only reviews.

Before adding a variant, write the valid combinations. A repair can be waiting for parts, ready or in progress. Derive the action and label from that single state. Independent flags for ready, blocked and started allow impossible combinations. Compose the existing row, status and action primitives. Keep focus on the updated action if it still exists. If the row leaves the filtered view, place focus on the next logical job or the empty-state heading and announce what changed.

Every interactive control defines the states that apply to it:

| State | What it looks like | Notes |
|---|---|---|
| Default | Resting token set | Must still look interactive where relevant |
| Hover | Subtle background, ink or border shift | Gate with `@media (hover: hover) and (pointer: fine)`; never required for an action |
| Focus-visible | Visible ring, 2 to 3px, offset 2px, 3:1 contrast | Use `:focus-visible`; keep focus visible for keyboard and other non-pointer input |
| Active or pressed | Scale 0.96 to 0.97 or darker surface, fast transition | Disabled controls do not move |
| Selected or current | Background tint, weight or indicator plus `aria-current` or pressed state | Do not rely on colour alone |
| Disabled | Lower contrast surface and text, not-allowed cursor only as extra cue | Do not use disabled to hide validation problems; explain why |
| Loading | Inline spinner or pending text, control non-interactive while request runs | Prevent double submission; keep label visible or use `aria-busy` |
| Error | Error border, icon and message near the control | Pair with `aria-invalid` and described-by text |
| Read-only | Looks distinct from disabled if the value is selectable and focusable | Do not disable selects or inputs whose value should be readable |

States are designed, not left to browser defaults. Theme selection highlight, caret, scrollbars and focus where the brand surface calls for it, but keep them visible and contrasty.

## Buttons and links

- Use `<a href>` for navigation and `<button type="button">` for actions. A link cannot submit a form by default and a button cannot be opened in a new tab. Styling a div as a button is a defect.
- Label actions by outcome: "Save changes", "Delete 3 files", "Send invoice". Avoid vague "Submit", "Continue" and "Get started" when a concrete verb is available.
- One primary button per screen area. Secondary buttons are outlined or quiet; tertiary actions are text or icon buttons. Icon-only buttons need an accessible name and a tooltip on hover and focus.
- Sizes: touch targets at least 44px on coarse pointers (24px floor with spacing everywhere), comfortable padding, consistent height within a row. Keep the hit area at least as large as the visual control using padding or a pseudo-element on a label or button, never on an input for pseudo-elements.
- Never remove an outline without a replacement. `outline: none` with no `:focus-visible` style is a blocking issue. Do not animate focus in.
- Do not put buttons inside links or links inside buttons. If a card is clickable, keep a single destination link; separate buttons sit beside the title link, not nested.
- Destructive buttons use danger styling, a clear verb and either a confirmation or undo window. Do not make delete the default focused button in a destructive dialog.
- Loading buttons keep their width, show pending status and block double submission. Do not ask for confirmation when the action can be undone.
- Hover-only controls (row actions revealed on hover) must also be keyboard reachable and visible on focus; on touch, reveal them by default or behind an explicit menu.

## Fields and forms

- Every field has a visible label associated via `<label for>` or wrapping label. Placeholders are example formats or short hints, never the label; placeholder contrast must still meet 4.5:1.
- Use the correct `type`, `inputmode` and `autocomplete` values. Email, phone, URL, number, one-time code and password fields get platform keyboards and autofill support. Disable spellcheck on emails, codes and usernames.
- Never block paste. Support password managers and autofill. Use `autocomplete="off"` only on fields where autofill is wrong, not as a default on login or address forms.
- Group related fields with fieldset and legend where appropriate. Mark optional fields when most are required, or required fields when most are optional; be consistent.
- Help text sits near the field, visible before error, associated via `aria-describedby`. Format examples help before typing; errors explain after.
- Text inputs are at least 16px font on iOS to avoid focus zoom; height at least 44px on touch.
- Show password toggle inside or beside the field with a clear label and state. Confirm password only when the workflow genuinely needs it.
- Checkboxes and radios share one target with their label; the whole label row is clickable. Radios for two to four mutually exclusive options are easier than selects; segmented controls work for two or three short options with a non-colour selected state.
- Toggles are immediate settings, not form submissions. They apply instantly, show current state by position and label, and avoid "Enable notifications" labels that become ambiguous. If the change requires a Save button, use a checkbox.
- Keep a visible, sensible order. One column for most forms; two columns only for short paired fields such as city, state and zip. Do not use multi-column forms on mobile.
- Submit stays enabled until submission has started. If validation fails, follow the focus rule in [validation](#validation-and-error-messages), show all errors inline and keep every valid value.
- Do not reset or clear a form after an error. Do not lose input on back navigation without warning; add a before-leave warning for meaningful unsaved changes.
- Long forms: break into logical steps with progress, save drafts if long or high-effort, allow back navigation without losing entries.
- Grouped buttons (Save and Cancel) align in reading order; on mobile the primary action often spans the available width at the bottom, within thumb reach. Do not put a lone Cancel in the top corner.

## Validation and error messages

This is the one full set of validation rules for the skill; other references point here.

- Timing: in long forms, validate a field when the person leaves it after touching it. In short forms and one-question pages, validate when they press continue or submit. Do not flag a field while it is being typed for the first time, except live, friendly checks such as availability or password strength.
- Clear an error as soon as the value becomes valid, and keep it visible until then.
- Add `novalidate` and use your own messages, so browser bubbles do not compete with the design's errors.
- Accept the formats people type. Ignore spaces, hyphens, brackets and full stops in phone numbers, card numbers and codes. Reject only values that cannot be right, such as month 13.
- Error text says what is wrong and what to do: "Enter a date after today" beats "Invalid date". Place it below the field, pair with an icon and border, and link it with `aria-invalid` and `aria-describedby`.
- Focus after a failed submit, one rule: when the form has more than one error or does not fit on one screen, show an error summary at the top that links to each invalid field, move focus to the summary and prefix the page title with "Error: ". When a short form has a single error, move focus straight to that field. Either way, every error also shows inline.
- Never rely on colour alone; error borders need an icon or message. Never show a field error only in a toast.
- Server errors also say what failed and whether retry is safe. Distinguish field errors from form-wide errors.
- Never clear the form on error; preserve every valid value and allow retry.
- Placeholder-as-label, disabled submit with no explanation and clearing input on failure are blocking UX defects.

## Selects, comboboxes and pickers

- Native `<select>` is accessible, fast and mobile-friendly. Style its background and colour explicitly so dark mode works. Use it when there are more than about five choices and no search is needed.
- For long or searchable lists, use a combobox with keyboard support: Arrow keys move through options, Enter selects, Escape closes, typing filters, Home and End move to ends, and selected state is announced. Use the project's accessible primitive rather than writing from scratch.
- Do not hide required options in a dropdown when a short radio group or segmented control would show them directly.
- Date pickers should allow typed entry, show the expected format beside the field, and support keyboard navigation. Avoid date pickers for birth dates and distant dates where typed input is faster.
- File upload: a visible drop zone plus a picker button, accepted types and size limits before upload, per-file progress, a preview, cancel and retry, and each rejected file shown with its reason. Do not rely on drag and drop alone.
- Multi-step controls and sliders need keyboard support and a visible current value. Sliders suit approximate values; exact values need a number input beside them.

## Dialogs, drawers and sheets

- Use a dialog only when the task interrupts, needs focused attention or protects unsaved data. Inline editing, expanding rows and dedicated routes beat modals for simple tasks.
- Structure a dialog: clear title tied to the dialog, short body, actions aligned at the bottom in reading order, cancel or close available. Destructive confirmation names the object and the consequence.
- Focus moves into the dialog on open (to the first field or least destructive action), is trapped inside while open, and returns to the trigger on close. The page behind is inert while the dialog is open.
- Escape closes non-destructive dialogs; backdrop click may close simple dialogs but not ones with entered data or destructive choices. Closing with unsaved changes asks before discarding.
- Use native `<dialog>` where it fits, or the project's accessible headless component. Do not build a focus trap from scratch if a tested primitive exists.
- Prevent background scroll with care: do not jump the page on open on iOS; use `overscroll-behavior: contain` and preserve scroll position. The backdrop dims the page enough to show focus without hiding context completely; verify contrast of dialog content.
- Drawers and sheets slide from an edge that matches their trigger and role: navigation from the side it belongs to, quick details from the right, mobile filters from the bottom or side with scroll inside. On mobile, sheets have drag handles only when gesture dismissal is supported; always provide a close button. When a sheet holds inputs, lift it above the on-screen keyboard: listen to `visualViewport` resize and offset the sheet by the layout height minus the visual viewport height, so the focused field stays visible.
- Nested dialogs are a smell. Use sequential steps in one dialog or replace the inner dialog with inline content. If stacking overlays is unavoidable, manage focus stack and Escape order explicitly.
- Size dialog content for the viewport: max-height with internal scroll, safe margins on small screens, no clipped action buttons.

## Menus and popovers

- Menus use `role="menu"` or the platform primitive only for application-style commands; ordinary site navigation is a list of links, not a menu role.
- Keyboard behaviour for menus: Arrow Down/Up move, Home/End jump, Enter/Space activate, Escape closes and returns focus to the trigger, typing jumps to matching items where supported. Tab closes the menu and moves on.
- Popovers anchor to their trigger, open with a short origin-aware transition, stay within the viewport, and flip side when needed. Use an existing floating primitive rather than manual coordinates.
- Actions inside a popover close it after activation unless the action is a toggle or multi-select. Do not close on scroll of an internal list.
- Hover menus for navigation must also open on click or keyboard focus and stay open long enough to move the pointer into them. Consider whether they are needed at all on touch.

## Tooltips

- Tooltips describe an icon or truncated value briefly. Essential information, error messages and actions do not live only in a tooltip.
- Show on hover after the delay in [motion](motion.md#popovers-tooltips-and-overlays) and immediately on keyboard focus (or after the same delay if consistent); hide on pointer leave, blur and Escape. Tooltip content never contains links, buttons or inputs.
- Tooltips stay visible while the pointer is over them, are linked with `aria-describedby`, and do not replace accessible names. Icon-only buttons have a name and may also have a tooltip. Do not attach a tooltip to a natively disabled control; use text beside it or `aria-disabled` so it stays focusable.
- On touch, tooltips are unavailable unless triggered by a long press or tap with an alternate path; do not hide important context there. Native `title` attributes are not a substitute for custom accessible tooltips, though they can help as a fallback for truncated text alongside visible affordance.

## Toasts and notifications

- Use a toast for short-lived confirmation of something already done or a background event, not for errors that need action or for results already visible on screen.
- Toast container is `role="status"` or polite live region for success and info; urgent errors that need immediate attention use `role="alert"` sparingly. Render the live region in the DOM before inserting content.
- Timing is a project choice, not a fixed number. Offer the user these presets (or show two side by side in the preview), record the one they pick in DESIGN.md as a token such as `--toast-duration`, and use it for every toast:

  | Preset | Info and success | Suits |
  |---|---|---|
  | Brisk | 3 s | Frequent, expected confirmations in a fast tool ("Copied", "Saved") |
  | Standard | 5 s | Most products |
  | Patient | 8 s | Longer messages, older or less practised audiences, busy screens |

- Whatever the preset, a toast stays at least as long as it takes to read: about 1 s plus 0.3 s per word, so a twelve-word message gets at least 4.6 s even under Brisk.
- Rules for every preset: pause the timer on hover, on keyboard focus and while the window is hidden; always allow manual dismissal; toasts with an action (Undo, Retry, View) or an error stay until dismissed, because a timed toast can vanish before a keyboard, screen reader or slow reader reaches it. If an action must be timed, offer the same action somewhere that stays (an Undo in the row, a history list).
- Entry and exit motion follows [motion](motion.md); the preset only sets how long the toast stays.
- Position away from primary controls and mobile keyboards. Do not stack a tower of toasts; group duplicates and limit to 2 or 3 visible. In a collapsed stack, each toast behind the front one sits a fixed step higher, shrinks a little (about 5% per position) and takes the front toast's height; on hover the stack expands, with an invisible filler between toasts so moving the pointer across the gaps doesn't collapse it.
- In-app notifications, banners and badges follow similar rules: name the event, allow dismissal where appropriate, do not nag, and never make a badge the only signal of something important.

## Tabs, accordions and disclosure

- Tabs switch related views in place. Use real buttons in a tablist with `aria-selected`, `aria-controls` and roving tabindex: Arrow Left/Right move between tabs, Home/End jump, and inactive panels are hidden properly.
- Do not use tabs for steps in a linear flow; use a stepper or sequential pages. Do not use tabs when content should be visible together.
- Accordions use `<button aria-expanded>` with a heading wrapper, keep the trigger full-width clickable and the chevron decorative. Animations on height should be short and optional; frequent toggling can be instant.
- Open the first accordion panel only when it clearly answers the page's main question; otherwise close all to keep scan order honest. Anchor links to hidden panels must open the panel first.
- `details` and `summary` are good defaults for simple disclosures. Style focus and markers, and do not remove the affordance that shows open state.

## Loading and pending states

- Give immediate feedback on any action that can take longer than a frame: pressed state at once, inline pending state if the request is perceptible, result where the user is looking when it finishes.
- Button pending: keep width, show spinner or "Saving…" text, label stays available to screen readers, disable only while in flight. Do not disable a whole form's inputs unless necessary.
- Inputs stay editable while background requests run when edits can be merged or retried; avoid losing keystrokes.
- Lists and tables: keep the current data visible while loading more; use a subtle inline loader at the end for pagination and infinite scroll. Show an explicit error with retry if the next page fails.
- Optimistic updates: only for likely, reversible actions. On failure roll back the visible state and show a message with retry; do not silently keep a false success.
- Do not use fake progress bars that jump to 100% regardless of work. Indeterminate spinners are fine for unknown waits; determinate progress needs real progress signals.

## Keyboard and focus

- Every interactive control is reachable and operable by keyboard in visual order. Positive `tabindex` values are a defect; fix DOM order instead.
- Native controls handle most keys. Custom widgets (combobox, listbox, menu, tabs, grid) need the expected key map, which is easiest by using a tested headless library.
- Focus order follows reading order. When content is added or removed, focus stays somewhere sensible, never resets to the top of the page unless the whole page changed.
- Provide a skip link as the first focusable element when repeated navigation or chrome precedes the main content. Set a visible focus style on `main` or the target landmark.
- Route changes in single-page apps move focus to the new page heading or main region and update the document title.
- Dialogs trap focus while open and restore it on close. Menus return focus to their trigger. Popovers close on Escape.
- Tooltips and dropdowns close on Escape without closing a parent dialog. Escape is never hijacked by a component that does not own the top layer.
- Shortcuts: use single-key shortcuts only outside text inputs, show them in a discoverable place, and allow Escape to exit. Never override browser or assistive-tech shortcuts.
- Focus must not be fully hidden behind sticky headers, footers, toasts or chat widgets. Check every focus stop at narrow viewport heights.

## Touch and pointer

- Targets at least 44×44px for primary touch actions and 24×24px minimum everywhere, with spacing so adjacent targets do not collide. Extend small visual controls with invisible hit areas attached to the button or label, not the input.
- Use `touch-action: manipulation` on buttons and links to remove the double-tap zoom delay, and `touch-action` on custom drag surfaces only. Never disable page pinch zoom.
- Touch has no hover. Actions that appear on hover must be visible by default on coarse pointers or behind an explicit menu. Do not rely on tooltip text for essential meaning.
- Gestures need a visible button or keyboard alternative; swipes must not be the only route to delete, dismiss or navigate.
- Drag surfaces use pointer capture, handle multi-touch safely, keep scrolling on the intended axis and provide a keyboard move path.
- Respect safe areas on notched phones. Keep bottom-fixed actions above the keyboard and away from system home indicators.
- Test with large text, one-handed use and reduced dexterity; spacing between destructive and primary actions prevents mistakes.

## Libraries and platform features

Read the manifest first and reuse what the project already has. When something is missing, recommend one library with its reason, not a menu, and do not swap an installed dependency without being asked.

Hand-rolled versions of these usually fail on focus, interruption or accessibility: toasts, dialogs built from `div`s, drawer and sheet gestures, number transitions done by re-rendering text, comboboxes and command palettes, OTP fields, and lists of a thousand rows rendered in full. Use a maintained primitive (for React, for example Base UI or Radix, cmdk, Sonner, Vaul, input-otp, NumberFlow, dnd kit, a virtualiser) or the native element.

Check what the platform now does natively before writing a widget: `<dialog>` with light dismiss, the Popover API and anchor positioning, `:user-invalid` for errors shown after interaction, `field-sizing: content` for growing text areas, the customisable `select` where supported, and `isComposing` so Enter does not submit during IME input. Provide fallbacks where support is incomplete. Phone-specific settings live in [stress testing](stress-test.md#phone-baseline).

## URL and persistence

- Filters, search terms, sort order, active tabs and pagination live in the URL when users benefit from sharing, bookmarking, reloading or using back. Do not persist sensitive or ephemeral state in URLs.
- Use links for navigation and pushState for view changes that should create history entries. Typing in a search field can update the URL with replaceState to avoid a history entry per keystroke.
- Restore form drafts when safe and expected (long forms, checkout); do not restore stale data after explicit clear. Respect privacy when storing drafts.
- Preferences such as theme or density persist per user in local storage with a system default; server-stored settings follow the project's auth and sync rules.
- On reload, keep the user where they were: filter state, open panel where meaningful, scroll position after back navigation (unless content changed). Never lose work silently.

## Checklist

- Every control has hover (pointer only), focus-visible, active, disabled and loading states as applicable.
- Buttons are real buttons; links are real links; icon-only controls have names.
- Labels visible and associated; placeholders are examples only; inputs 16px on iOS.
- Validation timing fits the form length, inline errors explain recovery, focus goes to the summary or the single invalid field.
- Submit enabled until request starts; loading prevents double submit; no form clearing on error.
- Dialogs trap and return focus, close on Escape, don't nest; destructive dialogs name consequence.
- Menus, tabs and comboboxes use tested keyboard patterns.
- Tooltips work on hover and focus, Escape closes, no interactive content.
- Toasts are non-blocking, pausable, not the only feedback; status announcements use polite live regions.
- Touch targets adequate, no hover-only functionality, gestures have alternatives.
- URL reflects shareable view state; back and refresh work.
- Focus never hidden by sticky elements or overlays; skip link present where useful.
