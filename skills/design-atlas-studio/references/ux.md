# UX Principles

Good UX is not a set of laws to quote. It is a set of decisions about attention, effort, feedback and trust. The named principles below are lenses for diagnosing a flow, not physics. Apply the ones that explain a real problem in the product; never paste all of them into a report. How people read, choose, forget and slip, and the laws that are often misquoted, are in [how people use a screen](people.md).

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
- [Fair choices](#fair-choices)
- [Onboarding and first run](#onboarding-and-first-run)
- [Quick diagnosis](#quick-diagnosis)

## Laws of UX in practice

Only the principles that most often change a decision are listed. Grouping laws (proximity, common region, similarity) live in [layout](layout.md#grouping-and-hierarchy); cognitive load is under [task flow](#task-flow-and-hierarchy).

| Law or principle | What it means for a screen | Typical fix |
|---|---|---|
| Choice Overload and Hick's law | More choices and harder decisions slow response time and increase abandonment | Cut secondary actions from the primary view, order options by likely use, use sensible defaults |
| Doherty Threshold | Feedback within about 400ms keeps a person in flow | Acknowledge input immediately; show pressed and pending states; keep transitions quick |
| Fitts's law | Targets that are larger, closer and at screen edges are easier to hit | Make primary actions large; put frequent controls near the work; keep targets apart |
| Jakob's law | People expect familiar patterns to work like the others they know | Follow platform conventions unless a different pattern gives a clear, learnable gain |
| Peak-End rule | People remember the peak moment and the ending most | Craft the success state, confirmation and completion screens; do not leave empty endings |
| Postel's law | Be generous in what you accept from people, careful in what you return | Accept pasted, formatted, partial input and normalise it; output clean, predictable values |
| Tesler's law | Complexity cannot be removed, only moved | Absorb complexity into good defaults and progressive disclosure, not into the user's face |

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
- For a step people already know from other products (checkout, search, date range, permissions), look at how three shipped products solve it before you invent an order. If they agree, for example on the total sitting next to the pay button, follow them unless the task gives a reason not to.
- Use real forms of input for the job: date picker with typed entry allowed, segmented control for two or three choices, select for long uniform lists, searchable combobox when options are many, toggles only for immediate on or off settings, checkboxes for independent options.
- Test with the longest real content, the shortest, zero items and a very large number. Layout and copy must survive all four.
- Cognitive load: separate the load the task carries from the load the design adds, and cut the second. Per screen, count decisions asked, items remembered from an earlier screen, new concepts and steps to finish. As a working threshold (judgment), more than three decisions, three remembered items, one new concept or five steps on one screen is a redesign signal. Walk the flow as someone tired, interrupted and new to the product.

## Navigation and search

- The user should always know where they are, where they can go and how to get back. Highlight the current section by more than colour.
- Name sections with the words people use for the thing, not the team chart or a product name. Avoid labels that could hold anything ("Explore", "Resources", "Solutions") and pairs that overlap ("Recipes" and "Dinners"). Test: for five real tasks, say which entry you would open; if two could be right, rename or merge them.
- Match the navigation model to the product's depth. Flat tools need few top-level sections; hierarchical data needs breadcrumbs, back links and contextual navigation.
- Keep global navigation small. Three to seven top-level destinations is a useful range; more needs grouping or search.
- Search must accept typos and partial queries, show recent or suggested queries on focus, and explain a zero-result state with what was searched and how to broaden it.
- Filters and tabs belong in the URL when they represent view state, so back, refresh and sharing work. Reset filters visibly.
- Let people pick several values of one filter. Apply each choice at once when results arrive within about a second; when they are slow, or the filters cover the results as on a phone, wait for a button that says how many there are ("Show 24 results"). Don't scroll or shift the page while someone is still choosing.
- Show active filters as removable chips with a clear all action, and never silently drop a filter on refresh.
- On mobile, the primary navigation stays reachable. Do not hide every destination behind a menu when the flow needs frequent switching; use bottom navigation or a tab bar for a few top destinations.
- Sticky headers must not cover focused anchors or the content a person is reading. Use scroll margins and sensible collapse.

## Feedback and time

| Wait | What to show |
|---|---|
| Under 100ms | Nothing needed. The control should show pressed or hover response immediately |
| 100 to 400ms | Keep the feel instant: an optimistic state, or a pressed or disabled control. No spinner yet, and no full-screen loader |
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

Field-level rules, including validation timing and where focus goes after a failed submit, live in [interaction](interaction.md#validation-and-error-messages). Flow-level rules:

- Ask only for what the task needs now. Move optional fields to a later step. Explain why a sensitive field is required.
- For multi-step flows, label steps, permit back navigation, keep data, save progress automatically beyond about three steps, and show a review step before payment or submission. When a session expires, restore what people entered after they sign in again.
- Confirm what happened at the end: what was submitted, to where, how to undo or edit.

## States and edge cases

Every screen with data has more than a happy path. At minimum design regular, loading, empty and error. For live or operational data, separate the full set so people do not misread "nothing happened" as "the feed is dead":

| State | What it shows |
|---|---|
| Regular | Current, complete data |
| Empty | Why there is nothing and how something will appear. Shown only after the request has answered with zero items, never while it is pending |
| Error | What failed, in plain words, and the recovery action |
| Stale | Old data with lower emphasis and its age |
| Disconnected | The live feed is down, since when, with the last values marked |
| Degraded | Part of the data is missing or delayed, and which part |
| Halted | Stopped on purpose, by whom and why |

Also check: one item, many items, the longest real value, an unbroken word such as a URL or hash, negative or zero numbers, missing optional fields (omit the row rather than printing a dash where possible), and permission-limited views. Every state offers a next step and no dead ends.

## Data, tables and charts

For repeated rows, assign stable positions to the values people scan and let one flexible area absorb long content. Try three neighbouring repairs with a missing photo, a long part name and no assigned technician. Keep the deadlines aligned and actions reachable. At narrow widths let the descriptive line wrap below the deadline before shrinking the action.

- Choose the chart for the question: line for change over time, bar for comparing categories, stacked bar for composition over time, scatter for relationship, table for exact lookup and mixed values. Pie only for a few parts of a whole.
- Label what matters directly on the chart when possible; legends are slower. Start bar axes at zero. Do not truncate a line chart axis to manufacture drama. Give a point with no neighbours a visible marker: a line needs two points, so a first day of data or a value between two gaps otherwise draws nothing.
- One number per card or KPI, with context: comparison period, target or sparkline. A big number with no meaning is decoration.
- Compare equal spans. Set a month that is half over against the same days of the month before, and draw its bar or line segment as unfinished (dashed or outlined). Otherwise every month opens with a false drop. When some weekdays sell more than others, match the weekdays too (1 to 12 December against 3 to 14 November), or compare the average per open day.
- Give a small base its count, not a percentage: going from 1 to 0 reads "was 1", not a red −100%. Under about 5 is a fair starting threshold.
- Colour a change by what it means, not by its direction: rising cost, churn or waiting time is bad news. Leave it uncoloured when neither direction is good or bad, such as spend.
- No value is not zero. Give missing data its own look (a gap in the line, a dash, an outlined cell). Don't say "Nothing needs attention" on an account that has no data yet.
- Flag a problem on the row, cell or bar where it happens, with its action beside it, instead of describing it in a separate card.
- When a filter or date range changes, keep the old numbers dimmed until the new ones arrive. Never flash zeros, and ignore a response that arrives after a newer request.
- Choose how a long list continues by what people do with it: numbered pages when they come back to a place or compare, a "Load more" button for browsing, endless scrolling only for a feed with no end to reach. Endless scrolling hides the footer. In all three, going back returns to the same item.
- A list that updates live keeps its order while someone points at it or has focus in it. Offer "3 new" and let them bring the rows in.
- Use `tabular-nums` for changing numbers, prices, timers and numeric table columns. One precision per column; align digits.
- Tables: left-align text, right-align numbers, keep headers readable, keep column widths stable, let long text wrap or truncate with a way to read it fully, keep rows comfortable for scanning, and put scrollable wide tables in their own container, with a sign that there is more: an edge shadow, or a column visibly cut in half.
- Selection and status in tables use a mix of icon, label and tint, not colour alone. Bulk actions appear near the selected count and name what they affect.
- Do not animate numbers in real-time dashboards unless the update is genuinely live and slow enough to read. Never let numbers jitter on every poll.
- Charts need accessible alternatives: a labelled summary, a data table link or screen-reader text that states the takeaway.

## Destructive actions and modes

- Match friction to reversibility. Reversible actions get undo (toast or inline), destructive irreversible actions get an explicit confirmation that names the object and consequence.
- Avoid "Are you sure?" dialogs that only repeat the button. Say what will be deleted, whether it can be recovered and for how long.
- When an action is slow or dangerous, prefer entering a confirming word or selecting the target only when the stakes justify it.
- Keep the current mode visible when modes change stakes: test versus live, draft versus published, personal versus organisation. Repeat the scope at commitment. A bulk archive dialog should name the workspace and distinguish the selected page from every result matching the filter.
- Never make the destructive action the primary coloured action unless destruction is the task.

## Fair choices

Generated flows copy the tricks of the pages they learned from. A fair choice shows both answers with equal clarity, and nobody is surprised the next day by what they agreed to. This holds when the brief asks for more sign-ups or fewer cancellations.

| Moment | The trick | The fair version |
|---|---|---|
| Leaving | Cancel hidden in a help article, a phone call to finish, one more page of reasons to stay | A control named "Cancel" where the plan is managed, no more steps than joining, the last day and what is kept stated before the final button. One relevant offer, such as a pause, beside the way out and never in front of it |
| Price | Fees that appear at the last step; a trial that turns into a plan quietly | The full price wherever a price first appears; the renewal date and amount next to the button that starts it |
| Consent | "Accept all" as a button and refusal as a grey link; boxes ticked in advance | Both answers at the same level and size, nothing ticked, and a choice that can be changed later |
| Extras | Insurance or a donation already in the basket | Offered, priced and empty |
| Saying no | "No thanks, I prefer to pay more" | "No thanks" |
| Pressure | A countdown that restarts, "3 people are looking" with no data behind it | A real deadline or stock figure from the system, or nothing |
| Asking again | The same request on every visit | Ask once, when the feature needs it, with what the person gets; then leave it in settings |

Check: count the steps and read the button labels for "yes" and for "no". If one side is shorter, louder or clearer, say why or even them out. When a brief asks for one of the tricks, build the fair version, say what you changed and why, and offer an honest way to reach the same goal. Several of these are regulated, so tell the user to check the rules where they sell.

## Onboarding and first run

- The first screen should do something useful before asking anything. Let people explore with a real example, template or default instead of an empty shell.
- Ask for the minimum information needed to make the first screen useful. Defer profile completion, preferences and integrations.
- Coach marks are easy to overdo. One contextual hint at the moment of need beats a six-step tour. Make tours skippable and never trap focus in them.
- Empty states are onboarding: explain the value, show an example and offer one primary action.
- Re-engagement messages should be few and specific. Do not nag with badges for things the user already dismissed.

## Quick diagnosis

When a flow feels wrong, ask these before changing pixels:

- Can a new user say what this screen is for in five seconds?
- Is the primary action obvious without reading every label?
- What does the user have to remember or re-enter?
- What happens while waiting, when something fails, and when there is no data yet?
- Where does the user end up after success, and can they get back?
- What does this look like with 3 items, 300 items and the longest name?
- Can the whole flow work from the keyboard and on a small phone?
