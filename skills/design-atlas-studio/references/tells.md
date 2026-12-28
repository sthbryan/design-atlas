# Slop tells

## Contents

- [How to use the list](#how-to-use-the-list)
- [Any surface](#any-surface)
- [Product screens](#product-screens)

## How to use the list

Search the changed files and the rendered screen. Treat visual patterns as questions. Keep a convention that serves the task or brand. Report the concrete loss of clarity, identity or usability before suggesting a change.

Look for a cluster across unrelated views. The same promotional headline, three equal cards and status pills on a dashboard, a settings form and a receipt suggest the template is deciding the hierarchy. Repeated navigation or the same status treatment for the same state can improve recognition. In copy, preserve distinctive local terms and the author’s rhythm. One punctuation mark is weak evidence.

These two tables are the single list of tells. The other references point here.

- **Rule** names the `scripts/check-ui.mjs` rule id when the script searches for the tell. `render` means only a rendered page can show it: run `scripts/shot.mjs --probe` or look at the screenshots. `judgement` means a person has to decide.
- **Waivable** says whether a hit can stay. `never`: accessibility and honesty rules; the script refuses an ignore comment for them. `with reason`: keep it only when the brief or DESIGN.md asks for it, and write `design-atlas-ignore <rule>: <reason>` in a comment on that line or the line above (the reason needs at least 10 characters). `polish`: a small craft note; fix it when it is cheap, or ignore it with a reason.
- A script hit is a candidate, not a verdict. Confirm it in the code and on the screen before you report it.

## Any surface

| Detect | Replace | Rule | Waivable |
|---|---|---|---|
| Purple, violet, indigo or fuchsia gradient stops (`from-violet-*`, `via-fuchsia-*`); glowing orbs | Intentional surfaces, one accent | `stock-gradient` | with reason |
| Gradient text (`background-clip: text`, `bg-clip-text`) | Solid ink, emphasis by size or weight | `gradient-text` | with reason |
| Tailwind stock indigo or violet (`bg-indigo-600`, `#6366F1`) used as the brand accent | An accent chosen from the product direction, named as a role token | `stock-indigo` | with reason |
| Glass blur on static cards; halo shadows; grain over gradients | Opaque surfaces, soft offset shadows only where elevation means something | judgement | with reason |
| Glass or glow on more than two elements of one page | Keep it for the one or two surfaces that really float | `glass-glow-cap` | polish |
| `backdrop-filter` without its `-webkit-` twin or an opaque fallback | Both declarations, plus a solid fallback under `@supports` and `prefers-reduced-transparency` | `backdrop-no-webkit` | with reason |
| Emoji as icons, bullets or labels, sparkle badges, "New ✨" | One icon set, plain labels, real status | `emoji-icon` | with reason |
| A sparkle or magic wand icon on every action that uses AI | The name of the action ("Summarise", "Shorten"); no icon, or one that shows the result | `sparkle-icon` | polish |
| Icons from two libraries on one surface | The project's icon set only | `mixed-icon-sets` | with reason |
| More than one eyebrow label on a page | At most one; let headings carry the rest | `eyebrow-overuse` | polish |
| A pill or eyebrow above the headline repeating the heading | Let the heading stand; move context into the body | judgement | with reason |
| Three identical icon, heading, text cards; hero metric with three stat cards | A content-shaped layout built from real data | judgement | with reason |
| Three pricing cards with a "Most popular" badge, copied verbatim | A pricing layout shaped by this product's actual plans | judgement | with reason |
| Fake logos, "Trusted by 10,000+", "4.9 stars", invented testimonials, names, avatars | Real content with a source, or a labelled placeholder | `unsourced-proof` | never |
| A way to refuse that shames the person ("No thanks, I prefer to pay more") | "No thanks" | `guilt-decline` | never |
| Consent to marketing, data sharing or a paid extra ticked in advance | An empty box; a ticked one only for a choice the person already saved | `prechecked-consent` | with reason |
| A countdown, "2 left" or "14 people are viewing" with no system behind it; accepting as a button beside refusing as a grey link; cancelling harder to find than joining | Real limits only, and both answers equally clear ([fair choices](ux.md#fair-choices)) | judgement | never |
| Lorem ipsum, "John Doe" and other stock placeholder copy | Real content, or a placeholder that says it is one | `placeholder-copy` | never |
| The same fact repeated in four or more sections of one page | Say it once where it decides something; cut the echoes | judgement | with reason |
| Every section opens with the same header: big heading on one side, a short grey paragraph on the other | Let each section's content set its opening; vary scale and placement by importance | render | with reason |
| The template run in template order: hero, logo strip or ticker, numbered steps, three cards, three price tiers, testimonials, FAQ, closing banner | Only the sections this visitor needs, in the order they decide; merge or cut the rest | judgement | with reason |
| A product or place page with no picture of the real product, people or place; diagrams, gradients or drawn scenery (a sun over hills) in the slot where its photo goes | Real photographs, or a labelled slot for them, where seeing the thing decides the purchase | judgement | with reason |
| A plant, animal, person or product assembled from circles, ellipses and simple paths, shown large | A drawing made from a photo of the real thing, a licensed picture, a labelled slot, or no picture | judgement | with reason |
| Browser bars, terminal frames or phone bezels drawn in markup | A real screenshot from the product, or nothing | judgement | with reason |
| Fonts picked by category reflex | Values chosen from the dials and subject world | judgement | with reason |
| Colour literals or font families that DESIGN.md does not declare | A role token, or add the value to the system on purpose | `off-system-colour`, `off-system-font` | with reason |
| Hex, rgb, hsl or oklch literals inside components | Role tokens | `colour-literal` | polish |
| Space Grotesk with Instrument Serif by reflex | Type chosen for this product | judgement | with reason |
| Monospace as a technical costume outside code, data or measurement | The body face, or monospace with a real job | judgement | with reason |
| Light weights (100 to 300) below 18px | Weight 400 or more at small sizes | `light-small-text` | with reason |
| Grey body text on coloured surfaces | Secondary colour tinted toward its surface | render | never |
| Fade-up on every section; hover lift on every card; cursor-following glow | One purposeful entrance; hover feedback on the thing itself | judgement | with reason |
| `hover:scale-*` or hover zoom on more than one kind of element | Scale only the primary action, or nothing | `hover-scale` | polish |
| Missing `:active` or pressed feedback on pressable controls | A subtle press state | render | polish |
| Infinite pulse, ping or glow that marks no live state | Static, or a real live indicator | `infinite-animation` | with reason |
| Keyframe motion with no reduced-motion path anywhere | A `prefers-reduced-motion` or `motion-safe:` variant | `motion-no-reduced` | with reason |
| Carousel that auto-advances without pause; marquee of logos | User-controlled carousel; real proof or none | judgement | with reason |
| `transition: all` or `transition-all` | Named properties | `transition-all` | with reason |
| Entrances from `scale(0)` or `scale-0` | Scale 0.95 to 0.97 with opacity | `scale-zero-entrance` | with reason |
| `cubic-bezier` with a value above 1 or below 0 (overshoot) | An ease-out curve, or a spring with no bounce | `overshoot-easing` | with reason |
| `ease-in` on UI transitions | `ease-out` | `ease-in` | polish |
| `href="#"`, `javascript:void(0)` links | A real destination, or a button for an action | `placeholder-link` | never |
| Empty click or submit handlers; toggles that save nothing | The real handler, or remove the control and report the gap | `dead-handler` | never |
| `outline: none` or `outline-none` without a focus-visible ring | A visible focus-visible ring | `focus-reset` | never |
| Clickable `div` or `span`, or a link with a click handler and no `href` | Native `button`, or `a href` for navigation | `clickable-div` | never |
| Unlabeled icon button | An accessible name | render | never |
| `<img>` with no `alt` | Alt text, or `alt=""` for decoration | `img-alt` | never |
| Viewport meta that blocks zoom (`user-scalable=no`, `maximum-scale=1`) | Let people zoom | `zoom-blocked` | never |
| Placeholder as the only label | A visible, associated label | `placeholder-only-label` | never |
| A `label` tied to no field | `for` with the field's id, or the field inside the label | `loose-label` | never |
| Submit disabled until validation passes | Enabled submit, inline errors on submit | `disabled-submit` | with reason |
| `aria-live="assertive"` on routine updates | `polite`, keep assertive for urgent errors | `assertive-live` | with reason |
| Browser-default controls left unstyled (selects, checkboxes, date inputs) next to styled ones | Style them with the system, or use the system's component | render | with reason |
| One-sided colour stripe on cards or alerts (`border-l-4`, `border-left: 4px solid`) | Full border, soft tint, icon and label, or nothing | `side-stripe` | with reason |
| Nested cards and every block boxed in a rounded container | Spacing and alignment first; reserve containers for real grouping | judgement | with reason |
| Square corners, no depth and a heavy headline on a project that never asked for them, usually because rounded cards are on this list | The shape the platform, the product or a reference leads to; `alike.mjs` reports it | `alike.mjs` | with reason |
| `100vh` or `h-screen` on mobile sections | `100svh` or min-height for page sections (`dvh` only for app shells and overlays) | `viewport-height` | with reason |
| Fixed heights that clip; horizontal scroll at 320px | Fluid layout | render | never |
| Justified body text | Start-aligned text | `text-justify` | polish |
| Lines beyond 75 characters, missing measure cap | A max width on text | render | polish |
| Redundant toasts for visible results; confirmations for reversible actions | Let the screen show the result; undo instead of confirm where faster | judgement | with reason |
| Buzzword copy: seamless, elevate, unlock, supercharge, next-level, revolutionise, effortless; "It's not just X, it's Y" | Plain words that name the task and the object | `generic-claim` | with reason |
| "X. No Y." slogan copy ("One price. No surprises.") | One sentence that says the actual benefit | `staccato-copy` | polish |
| Stacked exclamation marks, ALL CAPS shouting | Sentence case, punctuation that stays calm | judgement | polish |
| Em dash (U+2014) in UI copy | A comma, a colon, parentheses or two sentences | `em-dash-copy` | polish |
| Money with four or more decimals ("$0.4200") | The currency's standard precision, the same across a list | `money-precision` | polish |
| Meta strings joined by middle dots, a capitalised word then a dash then a fragment as a label, an arrow on every link, typed symbols (↵, ¶, →) standing in for icons | Plain labels; an arrow only where it signals moving on, drawn from the icon set | judgement | polish |
| 01 / 02 / 03 numbering on content that is not a sequence | Numbers only for real steps or ranks | judgement | polish |
| One word of a headline singled out (italic, colour, underline, highlight) by reflex | A headline that reads well without the trick | judgement | with reason |
| Cream ground with a clay or terracotta accent; near-black #0B0B0B or #111 as a house style | A palette derived from the product's own material. When the material itself is clay, leather or paper, its colours are right: sample the real shades instead of avoiding them | judgement | with reason |
| The same soft `rgba(0,0,0,.1)` shadow on every card; a 1px border under a wide soft shadow ("ghost card") | Elevation only where something floats; one border or one shadow, not both | judgement | polish |
| Hard zero-blur offset shadows outside a deliberate neobrutalist direction | Shadows that match the light the rest of the page implies | judgement | with reason |
| Headings at weight 800 to 900 by default; several near-identical greys for text | Two or three text weights and two text colours with distinct roles | judgement | polish |
| Logo as a gradient tile with a sparkle; robots, brains or circuits for "AI" | The product's real mark; show what the AI produces | judgement | with reason |
| Three or more hero actions; chips and avatars stacked under the buttons | One primary action and at most one secondary | judgement | with reason |
| A visual in every section; text baked into images; grain or `feTurbulence` noise that no brief, material or dealt hand asked for; grid or stripe backgrounds with no map behind them | Images where they explain something, live text, plain surfaces | judgement | with reason |
| Spacing values off the scale (13px, 27px); trailing periods on short labels; "Search anything…" | Scale steps only; bare labels; a placeholder that names what can be found | judgement | polish |
| `console.log`, `console.debug` or `debugger` left in the diff | Remove it | `debug-leftover` | polish |
| After a cleanup: grey #161616, Inter and the old brand colour on a single button; or the next trend (glass, bento, grain) replacing the removed one | A direction chosen for this product, not the absence of the last one | judgement | with reason |
| Light or dark mode chosen by category ("dev tools are dark") | The theme that fits where and when people use it | judgement | with reason |
| A solid or tinted block painted behind an image or canvas so a blend mode can colour it; on a slow load it shows as an empty square | Nothing behind media until its first frame: reserve the box, fade the media in when it has drawn, keep any plate colour part of the design in every state | render | with reason |
| Copy laid over the busiest part of a picture by reflex | First a quiet zone in the artwork itself (crop, place or fade the picture where the copy sits); a scrim only when no crop works, checked for contrast | render | with reason |
| Generated "classical" or stock art with no source; a dither effect used to disguise a weak image | A real, credited work with a known licence, chosen because its subject says something about the product | judgement | with reason |

## Product screens

Dashboards, lists, forms and settings: screens people come back to for work.

| Detect | Replace | Rule | Waivable |
|---|---|---|---|
| A line of help under every field, or a sentence under a button saying what the button does | Delete what the label already says; keep constraints, formats and consequences | judgement | with reason |
| Slogans as section names on a work screen ("Sleep well tonight" over the backup settings) | The name of the thing: "Backups" | judgement | with reason |
| Greeting headline on a work screen ("Welcome back, Sam 👋") | The work itself: what changed, what needs attention | judgement | with reason |
| A change with no base ("+12%"), or one screen that mixes "Jan 4, 2027", "01/05/27" and "Friday", or "$1.4k" and "980 USD" | Name the period and comparison; one format for each kind of value, dates and money included | judgement | with reason |
| A red −100% because one sale became none; a month that has just begun shown as a fall against a full one | The count ("was 1"); the same days of the earlier period, with the current one drawn as unfinished | judgement | with reason |
| A sparkline or mini chart on every stat card or table row, most of them with the same shape | One chart where a trend matters, or only on the rows that differ; plain values elsewhere | judgement | with reason |
| A chart whose title asks no question ("Revenue", "Usage over time") | A title that states what the chart answers or shows | judgement | polish |
| A table with the stock Name, Status, Date and Actions columns | Columns named after this data and the decision people make from it | `generic-table-headers` | polish |
| A coloured status badge on every row, most of them saying that all is well | Plain text for the normal state; a badge only on the rows that need attention | judgement | with reason |
| A different colour on each row's icon tile, tag or subtitle, with nothing that the colours stand for | Neutral rows; colour only where it marks a state or a category people use | judgement | with reason |
| A record code ("TXN-041") as the first line of every card or row, when nobody searches or quotes it | What people recognise the item by: its name, category or date; keep the code in the detail view, or in the list when support, invoices or orders refer to it | judgement | with reason |
| Rows that lead to one place, where only a small "View" or "Open" link responds | The whole row as the target, with one real link inside it | judgement | with reason |
| An empty chat box as the whole of an AI feature, when most people need the same two or three things | A button named after each result; free text as the fallback ([AI features](ai-features.md)) | judgement | with reason |
| Generated text that looks the same as checked records; a confidence percentage nobody measured; invented stages ("Analysing… Almost there") | A plain label, the source beside each statement, the missing ones marked, and real progress | judgement | never |
| A modal for a task that needs no interruption | Inline editing, a side panel or a new page | judgement | with reason |
| A dialog opened from inside another dialog | One dialog: pick or create inline, or move to the next step in the same surface | judgement | with reason |
| Charts that redraw from zero on every mount; numbers that count up on load; spinners on work under 300ms | Charts that update in place; final numbers at once; no indicator for instant work | render | with reason |
| Several different placeholder layouts in a row before the content; a skeleton shaped unlike what replaces it | One skeleton with the shape of the loaded view, replaced once | render | with reason |
| "No results" or an empty state that flashes while the data is still on its way | The loading state until the request answers; the empty state only when the answer is zero items | render | with reason |
| Timestamps, counters, totals and share buttons that no one acts on | Keep the ones that change a decision on this screen; remove the rest | judgement | with reason |
| The same kind of choice with a different control on each row: a switch, a checkbox, a Yes/No select and an On/Off pair in one settings list | One control for each kind of choice, taken from the existing components | render | with reason |
| A menu of stock sections (Overview, Analytics, Reports, Integrations), some of them leading to empty pages | Entries named after what people do in this product; no entry until its page has something in it | judgement | with reason |
| A table that ends at the edge of a phone screen with nothing to show it scrolls | An edge shadow or a half-cut column, or rows reflowed into label and value | render | with reason |
| Names cut with an ellipsis in a narrow centred column while the space beside it stays empty | Let lists and tables use the width they have; cap the line length of prose only | render | with reason |
| Screens of one product that look like different apps when seen side by side: the title changes size or height, the content changes width or starting edge, the same button or object is drawn two ways | One place and size for the title, with room kept for a back link; one left edge and content width (a wide table may go full width and a form may be narrower, from the same edge); one drawing of each component | render | with reason |
