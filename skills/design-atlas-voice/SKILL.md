---
name: design-atlas-voice
description: Writes and edits copy that sounds like a person who knows the product, in plain words, for marketing pages, emails, launches and interface text (buttons, errors, empty states, notifications). Scores how much existing copy reads like unedited AI text, from 0 to 100, and checks that a rewrite keeps every fact. Use when the user asks to write, rewrite, humanise or "unslop" copy, wants text that does not sound like AI, or asks how generic their copy reads. Visual slop goes to design-atlas-slop.
license: GPL-3.0-only
compatibility: Node.js 22 or newer for the scripts. The optional jury needs a host that can start fresh-context agents or sessions.
metadata:
  version: "4.10.0"
---

# Design Atlas Voice

Write the way a person who knows the product would explain it to someone they respect: plain words, the useful fact first, nothing the reader has to decode. The goal is copy that works for the reader, not copy that slips past an AI detector.

Answer in the user's language and write the copy in the language of the product. The rules below hold in every language; [languages](references/languages.md) adds the tells specific to Spanish and how to handle others.

## The rules

Apply all of these to every piece of copy, short or long. They are the skill; the references only add depth.

1. **Lead with what the reader needs.** The action, the answer or the change comes first. Cut every run-up: "Here's the thing", "In today's world", "It's worth noting", "En el panorama actual".
2. **Use the word people say out loud.** "Use", not "leverage". "Help", not "empower". "Important" only when you can say why. Current models overuse *crucial, essential, vital, furthermore, additionally, specifically, alongside, seamless, robust, foster, landscape*; treat each one as a question: what is the plain word, or can it go?
3. **A fact beats an adjective.** Replace "powerful", "fast", "innovative" with the number, the result or the named feature that proves it. If there is no proof, cut the claim. Never invent one.
4. **Respect the reader.** Never say it is simple, easy or obvious. No "just click", "simplemente", "of course". No hype about the brand's feelings ("We're thrilled to announce"): announce the change. No urgency or scarcity that is not real.
5. **State, don't stage.** Skip "It's not X, it's Y" and "No es solo X, sino Y" unless the reader really believes X. No dramatic one-line closers, no rhetorical questions, no triads for rhythm. Say "is", not "serves as" or "stands as". Give actions a person or a product as the subject ("Your team reviews it", not "Insights drive decisions"), and name a source instead of "experts say".
6. **Plain punctuation.** Full stops over em dashes. No exclamation marks in product text. Sentence case for headings and buttons; in Spanish never English Title Case. No decorative emoji or bold labels on every bullet.
7. **Fit the length to the job.** A button is a verb and an object, 2 to 4 words. A toast is one sentence. An error says what happened and what to do, in one or two. Marketing can be longer, but every sentence must carry something the reader can use.
8. **Keep every fact.** Numbers, names, dates, prices, promises, caveats and quotes survive the edit at the same strength. Never add an anecdote, opinion, statistic, testimonial or customer name the source did not give. Where a fact is missing, leave `[fact: what is needed]` for the user.
9. **Leave good text alone.** If the copy already reads like a person, say so and change nothing, or only the lines that carry a tell. Over-editing makes human writing worse.

## Pick the depth

Decide from the text and the request. For Check and Full, say which depth you used.

| Depth | When | What to do |
|---|---|---|
| **Quick** | A label, button, title, toast, error, tooltip or a few lines | Apply the rules and give the copy, with one or two alternatives when the wording is a real choice. Check length against the kind's limit. No script needed unless the user asks for a score. |
| **Check** | A section, landing page, email, release note or anything up to about 600 words | Run the scan on the draft, rewrite the flagged passages, run it again with `--before`, and fix any fact it reports as added or dropped. |
| **Full** | A whole site, a campaign, a launch, high-stakes copy, or the user asks for a blind opinion or a jury | Everything in Check, then the blind jury. |

## Scan

Run from this skill folder. The script runs offline and calls no model. It reads Markdown, plain text and HTML files; for text inside components, copy it to a file first.

```sh
node scripts/voice.mjs draft.md --kind marketing --md
node scripts/voice.mjs rewrite.md --before draft.md --kind marketing
```

`--kind` is one of button, title, toast, tooltip, error, empty, push, ui, marketing, email or prose; short kinds are also checked against length limits. `--lang` is detected only between English and Spanish, which have full rules. For any other language pass its code, such as `--lang fr`: the scan then runs the counted checks only and you apply the rest. Each hit gives the line, the words and a fix. `verdict: leave` means the text already reads as written by a person: change nothing unless the user asks.

With `--before`, `facts.added` must be empty and every item in `facts.dropped` must be either restated or cut on purpose; say which in the report. `facts.check` lists new words that open a sentence or sit in a heading, and `facts.check_dropped` the sentence openers that are gone. A capital there can hide a name: read both, and treat any name as added or dropped. The scan matches surface patterns only. It cannot see whether the copy is true, useful or right for the reader; you judge that.

## Jury

Only at the Full depth. Prepare a blind packet:

```sh
node scripts/jury.mjs prepare rewrite.md --before draft.md --purpose "<who reads this and what they need>" --out <packet>
```

The packet holds the two versions as A and B in random order and `JUROR.md` (a copy of [the juror brief](references/juror.md)). The command prints a `key` path outside the packet; keep it for combine and never show it to a juror.

Check `node scripts/jury.mjs prefs`. With none saved, ask the user once how many jurors and which agents or sessions their host can start, then save it with `prefs --set '{"jurors":3,"panel":["..."]}'` (written to `$XDG_CONFIG_HOME/design-atlas/`, or `~/.config/design-atlas/`). Default to three. If the request already says which models or agents they have, save that without asking. When nobody can answer, use three and save nothing. Start each juror in a fresh context with only: "Read JUROR.md in <packet> and follow it. Write your answer to <packet>/verdict-<n>.json." Spread jurors across different models when the host offers them. Never judge yourself after writing the copy. If the host cannot start a fresh context, skip the jury and say so.

```sh
node scripts/voice.mjs rewrite.md --before draft.md --kind marketing > scan.json
node scripts/jury.mjs combine <packet> scan.json --key <key>
```

The final score is 40% mechanical and 60% the jury median. Report the score and band, whether jurors preferred the rewrite, the spread (over 30 points means they disagree: show both readings), any meaning they say changed, and up to three fixes.

## Write for the context

Read the reference for the kind of copy before you write it:

- Landing pages, ads, emails, launches, pricing: [marketing](references/marketing.md).
- Buttons, labels, errors, empty states, notifications, onboarding: [interface](references/interface.md).
- Spanish or any language other than English: [languages](references/languages.md).

When the project has a voice guide (a `## Voice` section in DESIGN.md, a VOICE.md or a brand guide), follow it over these defaults: voice stays fixed, tone shifts with the moment. Humour never goes in errors, payments, security or anything that cost the reader time or money.

## Report

For Quick, give the copy and nothing else unless asked. For Check and Full, give:

1. The new copy, ready to paste.
2. The score before and after, and the depth used.
3. What changed and why, in a few lines, quoting the words removed.
4. Facts dropped or added, and any `[fact: …]` left for the user.

Mark anything not run as `Not verified`.

## Keeping the catalogue current

Word lists go stale as models change. The patterns, weights, limits and bands live in `references/patterns.json` with a version date; change them there, never in this file. Keep a new pattern only if it fires on fresh AI drafts and stays quiet on human copy of the same kind; check both before adding it.
