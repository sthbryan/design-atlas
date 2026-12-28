# Learn the user's taste

A design session produces corrections. Without a record, the next session repeats the same mistakes. Use this after a build or review round when the user has steered the work, and only write what they approve.

## Collect the signals

Read back through the session and the diff for five kinds of evidence:

- **Explicit corrections**: "too heavy", "no gradients here", "make it denser".
- **The user's own edits** to files you wrote. Compare your version with theirs.
- **Repeated nudges** on one value. Record where it ended up, not each step.
- **Rejections**: reverted commits, discarded variants, a chosen mockup over another.
- **Confirmed non-obvious choices**: "yes, keep the numbers right-aligned in that column".

## Turn signals into rules

**Approved options outrank reviews.** When a reviewer, a jury or a checklist asks to change something the user picked on sight, report the finding and leave the choice standing unless it breaks a floor rule (accessibility, honesty, a working control).

- Keep only what would recur on a different component or page. A one-off fix stays in the code.
- Write each rule at the level of a class of things ("secondary actions in tables are text buttons"), never a single instance and never a blanket ban that would block a justified exception.
- A size read off a screenshot is an estimate. Measure it in the rendered page or read it in the CSS before you put the number in a rule.
- Use the user's own reason. When you infer one, mark it inferred and ask.
- Prefer a mechanical check over a sentence: a lint rule, a token that removes the wrong option, a test. A rule that a script enforces survives model changes.
- Date each rule and quote the remark that produced it, so a later reader can judge whether it still applies.

Propose the list, then stop. Write nothing to the record until the user approves each rule.

## Where it goes

Add approved rules to DESIGN.md under Do and Don't, or to the project's existing design record in its own format. Make sure the agent instructions file (AGENTS.md, CLAUDE.md or equivalent) points to that record.

What isn't a value or a rule (the screen the user liked, the round they rejected, the windows the product opens) goes in [ATLAS.md](atlas-md.md).

## The log of past directions

The log stops a new brief from quietly reusing the last look. It lives outside every project, in `$XDG_CONFIG_HOME/design-atlas/directions.md` (or `~/.config/design-atlas/directions.md`), one line per chosen direction:

```text
date | sector and surface | ground | accent | type | corners | depth | signature
2026-12-21 | climbing gym, booking page | strong yellow | blue | heavy | round | flat | route down the page
```

`scripts/alike.mjs` reads it on every comparison and writes the line with `--record`, from the measured page instead of from memory. It reports a version that shares four of the five values with a recent design, a value that repeats three designs in a row, and a coloured ground that any of the last three already used. A repeat is fine when the brief leads there: say so.

When the log doesn't exist, ask once whether to create it, after the user has answered the first mockups. Record the sector, never client names or private details.
