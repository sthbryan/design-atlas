# Adding to an existing product

Use this when a new section, page or flow joins a product that already has a look: a blog on a company site, a reports tab in an app. The new screen should pass for one the same team shipped. Its content and task are new; its look is already decided. Work in this order, and draw nothing before step 3 is written down.

## 1. Read what is decided

- DESIGN.md or another design record, then tokens, theme files and global styles. If they disagree with the rendered product, note which one current screens follow.
- The app shell: navigation, header, footer, page container, breakpoints. Find where the new section will be linked from.
- The shared components, and two or three existing screens closest to the new one in job. For a blog, that might be the changelog, a long text page and the home page.

## 2. See it running

Code says which rules exist; the rendered page says which ones win. Look for a deployed URL in the README, the package manifest and the deploy config, and for the command that starts a preview. A server the user already has running is best.

If you have no address, or would have to start the app yourself, ask once, in the same message as any other question: "Where is this deployed, or may I start it locally with `<command>`?" Before starting it, read what the command does and which services its environment points to, without printing secret values. If it migrates, seeds or writes to a shared or production database, say so and wait for an explicit yes. Look around by opening pages; don't submit forms or change records in a live product. For screens behind a login, ask for screenshots or a local demo account, never a personal password.

Capture the closest screens and measure them:

```sh
node scripts/shot.mjs <url> --widths 390,1280 --full --facts
```

Add `--local` for a localhost address. `--facts` reports fonts, colours, corner radii, shadows and transitions as rendered. It doesn't report spacing or component states, so take those from the code. Open the PNGs too.

When nobody can answer or the app won't start, continue from code and any screenshots, say so, and mark the look `Not verified`. With neither code nor screenshots there is no look to match: draw the structure in plain grey, leave colours and type open, and list what you need to finish it. Don't start an app without permission because the question went unanswered.

## 3. Write down the baseline

Keep it to one screen of text, with the file or page behind each line:

- **Fixed:** colour roles, type sizes, spacing steps, radii, elevation, motion, page width, navigation.
- **Reuse:** the components and layouts the new section can use as they are.
- **Missing:** what the new section needs and the product doesn't have, such as a long-form text style for a blog.

Label values `measured`, `from code` or `inferred`. When screens disagree, follow the most recent or most repeated one and list the conflict; don't average them or fix the old screens.

If the project has no design record, offer this baseline as a short [DESIGN.md](design-md.md) and show it with the mockups. Save it only when the user says yes. A no doesn't block the work: the baseline still guides it. When nobody can answer, put the proposal in the report and leave the project without the file.

## 4. Look outside only for what is missing

The product decides the look: colour, type, spacing, shape, components, navigation and tone. Outside references help with what it hasn't solved: how the content is organised, the order of the flow, which states exist, how people filter or compare. Two or three are enough. Tell `design-atlas-research` what is fixed so it searches only for the gap.

Translate each idea into the product's own parts before drawing it. If another site separates articles with large photos and this product separates everything with rules and dates, keep the idea (one lead article, then the rest) and draw it with rules and dates.

Don't deal a starting point. If the user asks for a fresh look, this is a redesign: use the baseline as the list of what to preserve or change, not as a limit, and deal with `--screen work` for its app screens. Ask which current screen they would keep before you change all of them.

## 5. Draw inside the product

- Draw every window the product opens, at its real sizes, with the title bar or browser frame it really has. A minimum window size in the code is a width to capture.
- Start each mockup from a copy of the closest real screen, with the real navigation and the project's own tokens and components. In a component project, a temporary preview route is often the quickest way; remove it afterwards.
- Versions differ in structure, content order or interaction. They all share the product's look, so similar styling is correct here.
- List every new part under the mockup, with the existing part you tried first and why it wasn't enough. No new part is a good result.
- Read the swap test for the content, not the look. The section should be specific to this product because of what it shows. It doesn't need a new signature element.

## 6. Compare side by side

Capture the new section and its closest existing screen at the same widths and theme with `--facts`, and compare them. Every font, colour, radius or shadow that appears only in the new one is either on the list of new parts or a mistake. Then look at both PNGs: page width, heading size, density, button style and the weight of the navigation should read as one product. If the new one looks like a different product, fix it before showing it.

Do this once on the mockups and again on the build. Report what was reused, what is new and what you couldn't see.
