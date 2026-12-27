# Page blocks

The [surface defaults](direction.md#surface-defaults-to-beat) list the plan a generic prompt produces for each block. This guide is the other half: what each block has to do, the sizes that usually work and how to check it. The numbers are starting points that usually work, not a template. Change them when the brief gives a reason, and say what the reason was.

Every block answers one question for the reader. If you can't write that question down, the block is probably filler: cut it or merge it with a neighbour.

## Contents

- [Hero](#hero)
- [Proof](#proof)
- [Feature sections and bentos](#feature-sections-and-bentos)
- [Pricing](#pricing)
- [FAQ](#faq)
- [Product lists](#product-lists)
- [Checkout](#checkout)
- [App pages](#app-pages)
- [Checks for every block](#checks-for-every-block)

## Hero

Question: what is this, and is it for me?

- The headline names the object and the outcome in the reader's words. Aim for 4 to 10 words. If it only works with the subhead underneath, rewrite it.
- Headline size: about 40 to 72px on desktop and 32 to 44px at 390px, with line height around 1.05 to 1.15 and slightly negative tracking at large sizes. A two-line headline at 390px is fine. Four lines means the size or the copy is wrong.
- One primary action. A second action is allowed only if it serves a different reader (sign in, read the docs), and it looks clearly secondary.
- Show the product or the real object above the fold at 1280px. At 390px, the headline and the primary action come first and the image may follow.
- Hero height follows content. Don't force `100vh`: on a phone it hides the next block and suggests there is nothing below.
- Check: cover the image. Do the headline and the action still say what the product is?

## Proof

Question: why should I believe it?

- Proof is specific: a named customer with a number, a quote with a role, a metric with its conditions. Leave out proof you don't have instead of inventing it (see [content](content.md#honesty-and-proof)).
- Place proof next to the claim it supports, not in its own band halfway down the page.
- Logo strips: logos at one optical height (about 20 to 32px tall), one colour treatment, no more than a row on a phone. Animate them only if the brief asks for it.
- One strong quote beats three average ones. Give it room and a real attribution.

## Feature sections and bentos

Question: what can I do with it, and how?

- Each feature shows its result, through a screenshot, a live demo or a concrete before and after, not an icon in a tinted square.
- Alternating image and text rows work for three or four features at most. More than that, group them or move them to a page of their own.
- Bento grids: the cells have different sizes because their content has different weight. Choose the largest cell first (the main thing) and size the rest around it. With equal cells, use a plain grid instead.
- Bento cell padding is usually 20 to 32px. The inner radius follows the [concentric rule](layout.md#shape-borders-and-elevation). Keep one gap between all cells, often 12 to 24px.
- At 390px a bento collapses to one column in reading order. Check that the order still makes sense and that no cell is left as an empty decorative tile.

## Pricing

Question: which plan do I pick, and what will I pay?

- Lead with the difference between plans, not the full feature list. Three to five lines per plan that change the decision; the full comparison goes in a table below.
- The price is the largest number in the card. Show the currency, the period and whether tax is included. Precision follows [content](content.md#numbers-dates-and-units).
- If there is a monthly and yearly toggle, show the yearly saving as an amount or a percentage that matches the two prices exactly. Check the arithmetic.
- Highlight a recommended plan only when there is a real recommendation, and say who it is for. The highlight comes from content (who it suits), not just a badge and a border.
- Cards sit in one row from about 1024px. Below that, stack them, with the recommended plan first or with plan tabs. Never let pricing cards scroll sideways without a visible hint.
- When the price or the date depends on what the visitor enters (pages, nights, size), let them work it out on the page instead of sending them to a contact form. Call it an estimate when it is one, show what it assumes, keep the result in view on a phone while they change the inputs, and carry it into the booking or quote form. Without the real rates, ask for them or label the sample ones.
- Comparison table: plan names stay visible while scrolling (sticky header), values align on their digits, and "not included" is a word or an accessible icon, not an empty cell.

## FAQ

Question: what is stopping me?

- Answer real objections taken from support, sales or reviews: pricing, data, cancelling, migration. "What is X?" questions belong higher up the page.
- Five to eight questions. More than that, link to docs or group them under headings.
- Accordions use `<details>` and `<summary>` or a button with `aria-expanded`. The full question is the trigger. Expanding one answer doesn't close the others.
- Answers are short, start with yes or no when the question allows it, and link to the detail.

## Product lists

Question: which of these could be the one for me?

- One item per product. Colours and sizes go inside it as swatches or a count, unless people shop by that variation.
- Show in the list what people would otherwise open five pages to compare: the price, the attribute that rules an item out (size, capacity, compatibility) and a second picture of it in use. When quantities differ, add the price per unit.
- Order by something you can name, and name it. Offer price, rating, best-selling and newest when the data exists.
- Filters come from what decides this purchase, not from every column in the database. How they behave is in [navigation and search](ux.md#navigation-and-search).
- Something out of stock says so in the list, not after the click.

## Checkout

Question: what am I paying, and is it safe to continue?

- Show shipping, tax and fees, or the way to work them out, from the basket. In Baymard's survey of US shoppers, high extra costs were the reason most often given for leaving, among those who meant to buy.
- The order summary is visible on every step, including on a phone (collapsed with the total showing, not hidden).
- The total matches the sum of the lines, discounts, shipping and tax shown. Compute sample totals from the sample lines; never type a total by hand.
- One column of fields, labels above the inputs, autocomplete attributes on every field, the right keyboard on mobile (`inputmode`, `type="email"`, `autocomplete="cc-number"`).
- Show a delivery date ("Arrives Thu 14 May"), not a speed ("2 to 4 business days"), and an order cutoff in the buyer's time zone when one exists.
- Let people buy as a guest; offer an account after the order is confirmed.
- The pay button repeats the amount ("Pay €48.20"). It shows progress and can't be pressed twice.
- Errors appear next to the field, say how to fix them, and keep everything the person already typed.

## App pages

Question: what needs my attention, and what do I do next?

- Dashboards open on the decision, not a summary of everything. Pick the two to four numbers that change what someone does today; everything else goes one click away.
- Each number shows its period and comparison ("vs last 7 days"). Totals in cards match the table or chart below them.
- Tables: numbers right aligned with tabular figures, text left aligned, row height 40 to 48px for scanning (32 to 36px in dense tools), sticky header, and an empty state that says how to get the first row.
- Settings: group by what the person is trying to change, save explicitly or say clearly that changes save on their own, and keep destructive actions apart with a confirmation that names the consequence.
- Detail pages: the object's name and status at the top, the main action next to them, history and metadata below.

## Checks for every block

- Write the question the block answers. If two blocks answer the same one, merge them.
- Capture at 390 and 1280px (`node scripts/shot.mjs <url> --local --widths 390,1280`) and look at each block on its own: does it hold up with the worst-case data from [stress testing](stress-test.md)?
- Every number on the page agrees with every other: prices with toggles, totals with lines, KPIs with tables, percentages with their base. For a dashboard, work out the totals of a small fixed dataset outside the page's code, then compare them with what each card, chart, table and tooltip shows. Parts that share one wrong query agree with each other.
- Section spacing follows the [spacing scale](layout.md#spacing). Sections differ by content and density, not by a new background on every block.
