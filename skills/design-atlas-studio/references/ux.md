# UX Principles

Good UX is not a set of laws to quote. It is a set of decisions about attention, effort, feedback and trust. The named principles below are lenses for diagnosing a flow, not physics. Apply the ones that explain a real problem in the product; never paste all of them into a report.

## Contents

- [Laws of UX in practice](#laws-of-ux-in-practice)
- [Usability heuristics](#usability-heuristics)
- [Task flow and hierarchy](#task-flow-and-hierarchy)
- [Navigation and search](#navigation-and-search)
- [Feedback and time](#feedback-and-time)
- [Forms and validation](#forms-and-validation)
- [States and edge cases](#states-and-edge-cases)
- [Data, tables and charts](#data-tables-and-charts)
- [Destructive actions and modes](#destructive-actions-and-modes)
- [Onboarding and first run](#onboarding-and-first-run)
- [Quick diagnosis](#quick-diagnosis)

## Laws of UX in practice

| Law or principle | What it means for a screen | Typical fix |
|---|---|---|
| Aesthetic-Usability | People trust and tolerate a usable-looking interface more than an ugly one, and vice versa | Fix visual hierarchy alongside friction; never use polish to hide a broken flow |
| Choice Overload and Hick's law | More choices and harder decisions slow response time and increase abandonment | Cut secondary actions from the primary view, order options by likely use, use sensible defaults |
| Chunking and Miller's law | Working memory holds only a few chunks at once | Group related fields and facts; split long flows; do not rely on memory across steps |
| Cognitive Load | Every irrelevant element competes with the task | Remove decoration and duplicate information from decision screens; move help near the field |
| Doherty Threshold | Feedback within about 400ms keeps a person in flow | Acknowledge input immediately; show pressed and pending states; keep transitions quick |
| Fitts's law | Targets that are larger, closer and at screen edges are easier to hit | Make primary actions large; put frequent controls near the work; keep targets apart |
| Flow and Goal-gradient | People stay engaged when progress is visible and effort feels finite | Show steps and remaining work; celebrate completion without blocking the next task |
| Jakob's law | People expect familiar patterns to work like the others they know | Follow platform conventions unless a different pattern gives a clear, learnable gain |
| Law of Common Region | Elements inside a shared boundary read as one group | Use surfaces, borders or spacing to group related controls; avoid boxing everything |
| Law of Proximity | Close things feel related, distant things feel separate | Tighten space within groups and widen it between groups before adding dividers |
| Law of Prägnanz | People read ambiguous images in the simplest form | Simplify icons and charts; avoid visual noise that suggests false relationships |
| Law of Similarity | Shared colour, shape or weight reads as shared function | Use one visual language per role; do not reuse the same style for different semantics |
| Law of Uniform Connectedness | Connected elements feel more related than disconnected ones | Use shared containers or connecting lines for steps and related controls |
| Occam's Razor and Pareto | Most value comes from a few features; extra elements add cost | Remove anything that does not help the primary task; keep the vital few visible |
| Paradox of the Active User | People start using before reading instructions | Make the first-run experience useful with sensible defaults and in-context guidance |
| Parkinson's law | Work expands to fill the time available; perceived wait matters | Show progress and instant acknowledgement; never fake progress or hide real status |
| Peak-End rule | People remember the peak moment and the ending most | Craft the success state, confirmation and completion screens; do not leave empty endings |
| Postel's law | Be generous in what you accept from people, careful in what you return | Accept pasted, formatted, partial input and normalise it; output clean, predictable values |
| Selective Attention | People filter out anything that looks like an ad or boilerplate | Do not style important content like a banner; make real actions unmistakably actionable |
| Serial Position | First and last items are remembered best | Put the primary action first or last in a group; keep the middle for secondary options |
| Tesler's law | Complexity cannot be removed, only moved | Absorb complexity into good defaults and progressive disclosure, not into the user's face |
| Von Restorff | The item that differs from its peers is noticed and remembered | Make the one primary action or key fact genuinely distinct, not everything |
| Working Memory | People cannot hold many details while doing another task | Keep context visible across steps, show selected values, allow going back without losing input |
| Zeigarnik effect | Unfinished tasks stay on the mind and can distract | Show completion clearly, let people finish or dismiss drafts, avoid nagging open loops |

## Usability heuristics

A practical checklist for a review, adapted from Jakob Nielsen's ten heuristics:

1. **Show system status.** Pending, saving, sync and connection states are visible and honest. Nothing important is invisible.
2. **Speak the user's language.** Labels use the words people know from the domain, not database field names or internal code.
3. **Give control and freedom.** Undo, cancel, back and escape paths exist. Users are not trapped in modals or flows.
4. **Stay consistent.** The same action, label, icon and position mean the same thing across screens.
5. **Prevent errors.** Disable impossible dates, catch invalid input gently, confirm destructive work and constrain bad choices before they happen.
6. **Prefer recognition over recall.** Show options and context instead of requiring memory; keep selections visible.
7. **Serve beginners and experts.** Visible basics with shortcuts and faster paths for people who repeat the task.
8. **Keep the screen quiet.** Nothing decorative competes with the task. Every extra unit of information lowers what stands out.
9. **Explain errors and recover.** Say what happened and why in plain words, then show the next step.
10. **Help at the moment of need.** Inline hints, examples and short docs near the field beat a manual.

## Task flow and hierarchy

- Name the one job of the screen in a sentence. If the screen has two competing jobs, split it or pick a primary and make the other visibly secondary.
- The primary action gets the strongest visual weight. Secondary actions are quieter, tertiary actions are links or overflow. There is normally one primary action per screen area, not one per card.
- Build a three-level hierarchy and make it survive squinting and grayscale. Headline or key value first, supporting context second, metadata third.
- Put the answer before the controls. On dashboards and overview pages show the state and the next action; do not make people configure filters before they see anything useful.
- Keep the number of steps proportional to the task. Short flows can stay on one screen; long flows show progress, allow back without data loss, and confirm before abandoning.
- Reduce memory work: carry forward what the user entered, keep the cart, summary or selected item visible, and show units and context next to values.
- Prefer progressive disclosure for advanced options. A visible default and an Advanced section beat a wall of settings.
- Order screens by frequency: everyday actions close and prominent; rare configuration tucked away but findable.
- Use real forms of input for the job: date picker with typed entry allowed, segmented control for two or three choices, select for long uniform lists, searchable combobox when options are many, toggles only for immediate on or off settings, checkboxes for independent options.
- Test with the longest real content, the shortest, zero items and a very large number. Layout and copy must survive all four.

## Navigation and search

- The user should always know where they are, where they can go and how to get back. Highlight the current section by more than colour.
- Match the navigation model to the product's depth. Flat tools need few top-level sections; hierarchical data needs breadcrumbs, back links and contextual navigation.
- Keep global navigation small. Three to seven top-level destinations is a useful range; more needs grouping or search.
- Search must accept typos and partial queries, show recent or suggested queries on focus, and explain a zero-result state with what was searched and how to broaden it.
- Filters and tabs belong in the URL when they represent view state, so back, refresh and sharing work. Reset filters visibly.
- Show active filters as removable chips with a clear all action, and never silently drop a filter on refresh.
- On mobile, the primary navigation stays reachable. Do not hide every destination behind a menu when the flow needs frequent switching; use bottom navigation or a tab bar for a few top destinations.
- Sticky headers must not cover focused anchors or the content a person is reading. Use scroll margins and sensible collapse.

## Feedback and time

| Wait | What to show |
|---|---|
| Under 100ms | Nothing needed. The control should show pressed or hover response immediately |
| 100 to 400ms | Keep the feel instant. Use an inline pending indicator or optimistic state; avoid a full-screen loader |
| 400ms to 1s | Show a small in-place progress state so the interface does not look frozen |
| 1s to 10s | Show a real progress indicator that can be understood; let people keep reading what is on screen when possible |
| Over 10s | Show progress, allow cancel or backgrounding, explain what is happening and what will happen next |

- Never show a spinner that flashes for 50ms. Delay loading indicators by 300 to 500ms or use a transition that does not jump.
- Skeletons are a last resort. They only help when the layout is stable and the wait is long enough to perceive. A plain "Loading" text with correct layout beats a shaky skeleton.
- Optimistic updates are for reversible, high-confidence actions. If the request fails, roll back clearly and keep the user's input.
- Disable a control only while an action is already in flight to prevent double submission; keep submit enabled before validation so errors can be explained instead of hidden.
- After a successful action, show the result where the user is looking, not only in a toast that disappears. A visible updated row, total or state is quieter and more reliable.
- Sound and haptics only accompany real state changes, respect mute settings, and never play on repeated high-frequency input.

## Forms and validation

Full field-level rules live in [interaction.md](interaction.md). Flow-level rules:

- Ask only for what the task needs now. Move optional fields to a later step. Explain why a sensitive field is required.
- Labels sit above or beside fields; placeholders are examples, never the only label.
- Validate after a field is touched or on submit, not on every keystroke before the user finishes. Keep error messages near the field and focus the first error on submit.
- Never clear a form on error. Preserve every valid value and allow retry.
- Keep the submit action enabled until submission starts. If the form is invalid, show what to fix instead of a disabled button that hides the reason.
- Show format hints before the user types, not only as an error after.
- Support paste, autofill and password managers. Never block paste.
- For multi-step flows, label steps, permit back navigation, keep data, and show a review step before payment or submission.
- Confirm what happened at the end: what was submitted, to where, how to undo or edit.

## States and edge cases

Every screen with data has more than a happy path. At minimum design regular, loading, empty and error. For live or operational data, separate the full set so people do not misread "nothing happened" as "the feed is dead":

| State | What it shows |
|---|---|
| Regular | Current, complete data |
| Empty | Why there is nothing and how something will appear |
| Error | What failed, in plain words, and the recovery action |
| Stale | Old data with lower emphasis and its age |
| Disconnected | The live feed is down, since when, with the last values marked |
| Degraded | Part of the data is missing or delayed, and which part |
| Halted | Stopped on purpose, by whom and why |

Also check: one item, many items, the longest real value, an unbroken word such as a URL or hash, negative or zero numbers, missing optional fields (omit the row rather than printing a dash where possible), and permission-limited views. Every state offers a next step and no dead ends.

## Data, tables and charts

For repeated rows, assign stable positions to the values people scan and let one flexible area absorb long content. Try three neighbouring repairs with a missing photo, a long part name and no assigned technician. Keep the deadlines aligned and actions reachable. At narrow widths let the descriptive line wrap below the deadline before shrinking the action.

- Choose the chart for the question: line for change over time, bar for comparing categories, stacked bar for composition over time, scatter for relationship, table for exact lookup and mixed values. Pie only for a few parts of a whole.
- Label what matters directly on the chart when possible; legends are slower. Start bar axes at zero. Do not truncate a line chart axis to manufacture drama.
- One number per card or KPI, with context: comparison period, target or sparkline. A big number with no meaning is decoration.
- Use `tabular-nums` for changing numbers, prices, timers and numeric table columns. One precision per column; align digits.
- Tables: left-align text, right-align numbers, keep headers readable, keep column widths stable, let long text wrap or truncate with a way to read it fully, keep rows comfortable for scanning, and put scrollable wide tables in their own container.
- Selection and status in tables use a mix of icon, label and tint, not colour alone. Bulk actions appear near the selected count and name what they affect.
- Do not animate numbers in real-time dashboards unless the update is genuinely live and slow enough to read. Never let numbers jitter on every poll.
- Charts need accessible alternatives: a labelled summary, a data table link or screen-reader text that states the takeaway.

## Destructive actions and modes

- Match friction to reversibility. Reversible actions get undo (toast or inline), destructive irreversible actions get an explicit confirmation that names the object and consequence.
- Avoid "Are you sure?" dialogs that only repeat the button. Say what will be deleted, whether it can be recovered and for how long.
- When an action is slow or dangerous, prefer entering a confirming word or selecting the target only when the stakes justify it.
- Keep the current mode visible when modes change stakes: test versus live, draft versus published, personal versus organisation. Repeat the scope at commitment. A bulk archive dialog should name the workspace and distinguish the selected page from every result matching the filter.
- Never make the destructive action the primary coloured action unless destruction is the task.

## Onboarding and first run

- The first screen should do something useful before asking anything. Let people explore with a real example, template or default instead of an empty shell.
- Ask for the minimum information needed to make the first screen useful. Defer profile completion, preferences and integrations.
- Coach marks are easy to overdo. One contextual hint at the moment of need beats a six-step tour. Make tours skippable and never trap focus in them.
- Empty states are onboarding: explain the value, show an example and offer one primary action.
- Re-engagement messages should be few and specific. Do not nag with badges for things the user already dismissed.

## Cognitive load

Separate the load the task itself carries from the load the design adds, and cut the second. For each screen count decisions asked of the person, things they must remember from an earlier screen, new concepts introduced and steps to finish. As a working threshold (judgment, from inclusive design practice): more than three decisions, three remembered items, one new concept or five steps on one screen is a redesign signal. Walk the flow as someone tired, interrupted and new to the product.

Save progress automatically in any flow longer than about three steps, and never make people start over when a session expires: restore what they entered after they sign in again.

## Quick diagnosis

When a flow feels wrong, ask these before changing pixels:

- Can a new user say what this screen is for in five seconds?
- Is the primary action obvious without reading every label?
- What does the user have to remember or re-enter?
- What happens while waiting, when something fails, and when there is no data yet?
- Where does the user end up after success, and can they get back?
- What does this look like with 3 items, 300 items and the longest name?
- Can the whole flow work from the keyboard and on a small phone?
