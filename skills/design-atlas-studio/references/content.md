# Content and Microcopy

Words are interface. They label actions, explain states, set expectations and carry trust. Write final copy while designing the screen, not after. Placeholder text hides layout problems and ships embarrassment.

## Contents

- [Voice and point of view](#voice-and-point-of-view)
- [Labels and buttons](#labels-and-buttons)
- [Headings and hierarchy](#headings-and-hierarchy)
- [Errors](#errors)
- [Empty and zero states](#empty-and-zero-states)
- [Success and confirmation](#success-and-confirmation)
- [Numbers, dates and units](#numbers-dates-and-units)
- [Honesty and proof](#honesty-and-proof)
- [Artwork and photography](#artwork-and-photography)
- [Placeholder content](#placeholder-content)
- [Punctuation and mechanics](#punctuation-and-mechanics)
- [Internationalisation and RTL](#internationalisation-and-rtl)
- [Readability targets](#readability-targets)
- [Checklist](#checklist)

## Voice and point of view

- Voice comes from the product's subject world and audience. A tool for warehouse supervisors sounds direct and operational; a children's museum sounds warm and curious; a legal product sounds precise and calm. Write like the person using it would describe the work.
- Use second person for instructions ("Your invoice is ready") and first person plural for the product only when the brand has a clear personality ("We saved your draft"). Be consistent within a surface.
- Prefer plain verbs and concrete nouns. If a word only appears in pitch decks, replace it with what happens: "Send money" beats "Facilitate transfers".
- Match reading level and density. Product UI favours short sentences, one idea per control, and words people already use for the task. Marketing can be more expressive but stays specific.
- Write in the user's language for the domain. Use the same term for the same thing everywhere; do not alternate between "workspace", "project" and "room" for one concept.

## Labels and buttons

- Buttons name the result: "Save invoice", "Create workspace", "Download CSV", "Delete 12 files". Avoid generic "Submit", "Continue", "Go" or "Get started" when a specific verb is clearer.
- Keep button and link labels to a few words. If the action needs a sentence, the surrounding copy is not doing its job.
- Menu items and tabs are nouns or noun phrases for destinations ("Billing", "Team members") and verbs for actions ("Invite member"). Use one convention consistently.
- Form labels name the value, not the format: "Work email", not "Enter your work email address". Put format hints separately.
- Placeholders show a realistic example ("Acme Ltd" for company, "name@company.com" for email), not "Enter value here". End placeholders with an ellipsis only when they represent an example or continuation, not as decoration everywhere.
- Helper text explains a constraint before the error ("8 to 64 characters, letters and numbers"). Keep it one line when possible.
- Link text describes the destination on its own; screen reader users navigate lists of links out of context. Avoid repeated "Click here" or "Read more".
- Secondary actions say what they do too: "Keep editing", "Discard changes", "Send without attaching". Avoid bare "No" or "Cancel" where a specific verb reduces doubt.

## Headings and hierarchy

- A page or screen heading says what this is or what the user can do here. Section headings make a claim or name a group, not a teaser.
- One page title per page. Do not use an eyebrow or kicker that repeats the heading in different words; it adds noise and is a common generated-page tell.
- Headings are specific to the product, not interchangeable: "Today's deliveries" beats "Overview"; "Payment failed" beats "Something went wrong".
- In marketing, lead with the outcome or the product's job, then prove it. One claim per section. Avoid stacked adjectives and three-part slogans that say nothing.
- In product UI, section order follows the user's task: status and next action before settings, current values before history. Headings can be plain nouns; cleverness is unnecessary and slows scanning.

## Errors

An error message does three things: says what happened, why if useful, and what to do next. It does not blame the user or expose raw codes as the only explanation.

- **Field level:** "Enter a date after today." / "That email is missing an @ sign. Check for typos." / "Password must be at least 12 characters. Add 4 more."
- **Form level:** "We could not save your changes because the connection dropped. Your edits are still here. Try again."
- **System level:** "We could not load your invoices. This is usually temporary. Refresh or try again in a minute."
- **Permission:** "You need the Editor role to publish. Ask an admin to update your access."
- **Not found:** "No project with that link exists. It may have been deleted or the link may be wrong." Offer the nearest useful next step (return to projects, search).
- **Destructive:** "Delete 3 files? They will be removed for everyone and cannot be recovered." State the object, scope and reversibility.

Rules:

- Keep errors in the interface language and place them near where the problem lives. When a code is useful for support, show it after the human explanation in a secondary line or copy control, not as the primary message.
- Be specific about inputs and limits. "Invalid input" is a defect.
- Do not use "Oops!", "Whoops!" or exclamation marks for serious failures. Small playful touches are fine only when the stakes are low and the brand voice supports them.
- Never make the user re-enter everything after an error. Preserve data and show that it is preserved.
- For partial failures, say which items failed and which succeeded. Do not claim the whole operation failed if part worked.
- Error copy still follows the accessibility rules: associated with the field, announced through live regions where appropriate, not colour-only.

## Empty and zero states

- An empty state explains what would appear here, why it matters and the one action that starts it. "No invoices yet. Invoices you create or receive will appear here. Create your first invoice." with a button.
- Distinguish no-data-yet from no-results from no-access from error. "No results for 'blue widgets'. Try fewer words or check the spelling." is not the same as "You do not have access to this workspace."
- For search and filter empties, restate the query and offer clear filters.
- Use a small illustration or icon only when it adds to the product world; an oversized generic drawing of an empty box wastes space and looks generated. Real product context or a strong typographic empty state often works better.
- Zero states in dashboards should teach: show what a metric will mean once data arrives, or a compact sample, labelled as a sample. Do not show fake charts filled with invented numbers.
- First-run empty states can include a template, quick start or import path. One primary action, optional secondary link to learn more.

## Success and confirmation

- Confirm success where the change is visible and keep it short. "Invoice sent to dinah@example.com" beats "Success!".
- Do not toast what the screen already shows. If the row moved or the total updated, a toast is noise. Use a toast only when the result is off-screen, delayed or needs a next step.
- Confirmation dialogs repeat the consequence and use specific button labels ("Delete 3 files", "Keep files") instead of "OK" and "Cancel".
- For high-effort or irreversible milestones (payment, submission, deployment), show a receipt-like summary of what happened, with a route back or a copyable reference.
- Avoid nagging celebratory states that block work. A small moment is enough; huge confetti on every save becomes irritating in repeat use.

## Numbers, dates and units

- Use locale-aware formatting via `Intl.NumberFormat`, `Intl.DateTimeFormat` and `Intl.PluralRules`. Do not hand-format dates as `MM/DD/YY` for global audiences unless the locale is fixed and verified.
- Use tabular numerals for changing numbers, prices, timers and table columns. Keep decimal precision consistent within a column or list; do not show 12.5 and 12.34 side by side without reason.
- Include units beside values with a non-breaking space where they can wrap apart: "10 MB", "2 h 15 min", "3 items". Use a space between number and unit in most cases; currency symbol placement follows locale.
- Prefer relative time for recent activity ("2 minutes ago") with the exact timestamp available on hover or in detail; switch to absolute date beyond a day or two. Always show timezone when a time could be ambiguous across regions.
- Show signs and direction with words or icons: "+12% this month" with an up icon and accessible label; do not make green mean up if the product uses green for something else.
- Percentages and totals: make the base clear ("of 48 invoices"). Round consistently and avoid false precision (99.99%).
- Large numbers: 1,000 separators follow locale; compact notation ("12.4k") is fine for dense dashboards when exact values are accessible, not for invoices or financial amounts where exactness matters.
- Dates in forms: show format example, accept common typings, and use the user's timezone for scheduling.

## Honesty and proof

- Never invent metrics, customer names, logos, testimonials, awards, ratings, user counts or case studies. If the screen needs proof and none is supplied, use a clearly labelled placeholder or omit the section.
- Social proof only works when real and verifiable: "Trusted by 10,000 teams" without evidence is noise and a trust risk. A logo strip needs permission and actual customers; a marquee of logos implies endorsement.
- "AI-powered" and "new" badges are claims. Use them only when true, specific and useful to the reader. Do not label every feature as intelligent.
- Testimonials need real quotes with attribution and permission. Do not fabricate personas, avatars or review counts.
- Before/after claims, performance numbers and security statements must be measured or sourced. State the conditions in a footnote if the number needs context.
- Privacy and pricing copy must match actual behaviour. "No credit card required" must be true of the flow, not just the marketing page.
- Placeholders, sample charts and demo screens are labelled when a real user might mistake them for live data.

## Artwork and photography

- Prefer the product's own photographs and screens. When the brief calls for art you do not have, look for open-access collections before generating anything: The Met, Cleveland Museum of Art, Rijksmuseum, National Gallery of Art and Art Institute of Chicago publish CC0 images with APIs, and Wikimedia Commons states a licence per file.
- Check two rights: the artwork's (public domain by age) and the photograph's. A museum's CC0 tag covers both; on Commons, read the photo's own licence tag. Record title, date, holder, photographer, source URL and licence next to the asset.
- Credit the work where it appears, like a museum caption: title, holder, date, licence, linked to the source. A credit is also a design element; give it a fixed place.
- Crop for the context and the reader. Head and shoulders of a statue carry the idea; full figures can bring nudity a home page does not need. Choose the crop per breakpoint.
- An effect (dither, halftone, duotone) is applied to a chosen work, not used to disguise a weak one. Bake heavy processing at build time or draw it once on a canvas that stays hidden until its first frame.

## Placeholder content

- Use realistic content in design work: plausible names from the audience, real-looking invoice numbers, representative dates and domain-specific labels. "Lorem ipsum" and "John Doe" hide hierarchy problems and look unfinished.
- Use varied content lengths to test layout: a long name with accents or a hyphen, a short one, a two-line title, a very long email. Do not rely on one short sample.
- Do not ship placeholder copy, stock names, "Acme" or "Company Name" to users unless it is clearly a template the user is meant to replace, with a label that says so.
- Sample data adds up. Compute totals, percentages, savings and counts from the sample rows instead of typing them, so a KPI card, its table and its chart agree. Percentages of a whole sum to 100, a yearly price matches the stated saving, and a badge that says "3 new" sits over three new rows.
- Money uses the currency's standard precision (two decimals for USD and EUR, none for JPY) and the same precision across a list. Show extra decimals only for unit rates the product actually bills that way.
- Charts and dashboards in demos: real or clearly labelled illustrative data, never fabricated trends presented as real. Avoid random chart values that contradict the headline number.
- For empty or loading screenshots meant for documentation, mark them as examples and do not mix them with live product claims.

## Punctuation and mechanics

- Use sentence case for buttons, labels, headings, errors and helper text unless the product's style guide says otherwise. Title case on long labels slows scanning.
- One exclamation mark per screen is already plenty; product UI usually needs none. Avoid ellipses beside buttons except "Working…" or example patterns. Ellipses in copy should be the single character, not three dots.
- Use curly quotes and apostrophes in rendered prose. Use en dash for ranges and a space or colon instead of em dashes. Avoid em dashes in UI copy unless the project's style guide uses them; rewrite with commas, colons, parentheses or two sentences.
- No ALL CAPS for emphasis in sentences. Uppercase is for labels styled with tracking, acronyms and codes; even there, small caps or weight can be calmer.
- Avoid "please" and "sorry" everywhere. "Please enter your email" is slower than "Enter your email"; reserve "sorry" for genuinely apologetic brand moments, not routine errors.
- Do not use slash alternatives ("Email/username") when two labels are clearer, and avoid ampersands in running prose except established names and buttons where space is tight.
- Use the Oxford comma consistently if the variety of English requires it. Pick one spelling convention (US, UK, or other) per product and keep it across UI, docs and marketing.
- Keep terminology consistent with the rest of the product and with its documentation. Build a small glossary in DESIGN.md or a content doc for domain nouns.

## Internationalisation and RTL

- Write strings with room for translation. German and Finnish expand significantly; allow buttons, labels and headings to wrap or grow instead of truncating in fixed-width boxes. Avoid fixed heights on text containers.
- Do not concatenate sentences from fragments. Use full messages with ICU-style placeholders or the project's i18n system so word order and plurals can change. Use `Intl.PluralRules` for plural forms.
- Mark text whose meaning changes by context with translator context; avoid ambiguous single words for buttons where possible ("Post" the verb vs "Post" the noun).
- Use `dir="auto"` or explicit `dir` on user-generated content; test layouts in RTL. Use logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline`, `text-align: start`) so mirroring works.
- Mirror directional icons (back, next, chevrons) in RTL; do not mirror brand logos, clocks, media controls or symbols that have fixed real-world direction. Check that charts and timelines preserve meaning.
- Use `lang` attributes on html and inline foreign phrases. Fonts must cover the target scripts or have deliberate fallbacks; line-height may need adjustment for CJK, Devanagari or Arabic scripts.
- Do not use flags as language switchers or culture-specific metaphors (baseball, Thanksgiving, driving directions) without checking markets. Keep date, currency, name and address formats locale-aware.
- Text in images does not translate. Prefer live text; when an image must contain text, provide localised versions and alt text per locale.

## Readability targets

Aim for roughly a seventh-grade reading level for general audiences and about tenth grade for professional tools. Keep a small voice chart in DESIGN.md: for a few core concepts, the words to use, the words to avoid and how much to say.

## Checklist

- Copy is final, specific and written where the screen is designed; no lorem ipsum or placeholder names ship.
- Buttons and links name their outcome; labels name values; one term per concept.
- Headings say what the screen is; no eyebrow repeating the heading.
- Errors state what happened, why if relevant and what to do next; no blame, no raw codes alone.
- Empty, no-results, no-access and error states are distinct and each offers a next step.
- Success is confirmed where the result is visible; toasts are not redundant.
- Numbers, dates, units and plurals use locale-aware formatting; tabular numerals for changing values.
- No invented proof, metrics, testimonials, logos or badges; placeholders are labelled.
- Sentence case, calm punctuation, no em dashes in UI unless the style guide uses them, no exclamation clutter.
- Strings can expand for translation; no concatenation; logical CSS for RTL; `lang` and `dir` set.
