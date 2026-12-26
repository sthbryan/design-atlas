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
## The log of past directions

The log stops a new brief from quietly reusing the last palette, type pairing or hero. It lives outside every project, in `$XDG_CONFIG_HOME/design-atlas/directions.md` (or `~/.config/design-atlas/directions.md`), one line per finished direction:

```text
2026-12-21 | climbing gym, booking page | drenched yellow | one rounded sans | route down the page
```

Read it before choosing a direction, and avoid matching the last few entries on more than one column unless the brief asks for it. When it doesn't exist, offer once to create it and write it only if the user agrees. Record the sector, never client names or private details.

