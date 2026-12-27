# How People Use a Screen

The other references say what a good screen contains. This one says what people do with it. A generated screen is usually built for a reader who starts at the top, reads everything, remembers it and never slips, and nobody reads like that. Use this page before you draw the structure and again when you check the build. Every section ends with a check you can run yourself. The checks find obvious failures; they don't replace [watching someone use it](review.md#test-it-with-people).

## Contents

- [Start from someone real](#start-from-someone-real)
- [They scan, then read one part](#they-scan-then-read-one-part)
- [They act before they understand](#they-act-before-they-understand)
- [They choose in two ways](#they-choose-in-two-ways)
- [They forget and get interrupted](#they-forget-and-get-interrupted)
- [They slip](#they-slip)
- [They judge by looks first](#they-judge-by-looks-first)
- [Laws people misquote](#laws-people-misquote)

## Start from someone real

- Look for traces of the work before imagining a user: support tickets, search logs, reviews, sales questions, and the spreadsheet, notebook or chat people use today. A workaround, such as a column called "notes 2" or a photo of a whiteboard, shows what the product fails to do.
- A request is usually a solution. "Add an export button" may mean "my manager wants this figure every Friday". Design for the second sentence.
- If you get one question, ask about the last real time, not about opinions: "What happened the last time you did this?" People describe what they did far better than they predict what they would do.
- Without evidence, write your guesses as guesses. Don't invent a named persona with an age and a quote, and never report what "users want" from one.

Check: for each block on the screen, name the trace or the line in the brief that asked for it. A block with neither is a guess; mark it or cut it.

## They scan, then read one part

- People move from heading to heading until one matches what they came for, and then they read that part. Write headings that work alone and cover exactly what sits under them.
- Put the words that tell items apart first: "Passport renewal, ready 4 March", not "Information about your application".
- The F shape seen in eye tracking is what people fall into when a page gives them nothing to hold on to. It is a symptom to fix with headings and lists, not a layout to copy.
- Anything that looks like an advert gets skipped: a tinted box with its own picture, a strip at the very top, a promotion in the side column. Put an important notice in the flow, in the page's own type, at the step where it matters.
- A screen that looks finished ends the visit. A full-height opening, a rule across the whole width or a large gap all read as the end. Let the next section show at the bottom of the first screen.

Check: copy out only the headings, buttons and links, in order. A newcomer should be able to say what the page offers and where to go from that list alone.

## They act before they understand

- People start using a product without reading the instructions, even when reading would save them time. Teach inside the task: a filled example, a sensible default, a preview of the result, an undo.
- They take the first option that looks good enough. Make the most common choice the easiest to spot, and make the wrong ones look wrong for this case ("Hand luggage only, no suitcase").
- They arrive with habits from every other product. Back closes a full-screen layer. A basket contains only what they put in it. One search box searches everything; if there have to be two, name what each one covers.

Check: delete the tour, the introduction and the help text. If the first task is no longer possible, fix the screen, not the text.

## They choose in two ways

- **From many**, people throw options out by one rule at a time (price, size, date). Give them filters on the attributes they really use.
- **From a handful**, about five or fewer, they weigh one against another. Put the options side by side with the same attributes in the same order and the same units, start with the rows that differ, and write "not stated" where a value is missing.
- Skip the comparison when the item is cheap, simple or chosen by eye. A good picture does more.
- In a list, the first and the last items are remembered best, and the first one gets chosen partly because it is first. Order by usefulness, say what the order is, and don't hide a limit in the middle.
- One item that looks different is noticed and remembered. Two or three cancel each other out.
- A preselected option mostly stays selected. Preselect only what a well-informed person in that position would pick, and never consent or a paid extra ([fair choices](ux.md#fair-choices)).

Check: say how many real options there are and which of the two ways applies. Cards with different facts on each one support neither.

## They forget and get interrupted

- Little survives the jump from one screen to the next. Repeat the date, the amount or the name where the decision is made.
- Break long codes into groups people can check aloud, and accept them pasted in any grouping.
- Assume a phone call in the middle. On return, show where they were, what is saved and what is left.
- Effort rises as the end gets close, so show the real remaining steps. Don't start a bar at 20% for nothing or split one step into three to fake progress.

Check: open the third step cold. Can you tell what this is about and what you already decided?

## They slip

| Kind of error | What happened | What helps |
|---|---|---|
| Slip | They knew what to do and the hand did something else. Experts slip most, because they work without looking | Distance between opposite actions, limits on impossible values, good defaults, undo |
| Mistake | They had the wrong idea of what would happen | A clearer name, a preview of the result, the consequence next to the button |

A warning that appears every time fixes neither: people learn to close it unread. Keep confirmations for rare and serious actions ([destructive actions](ux.md#destructive-actions-and-modes)).

Check: for each action that spends, sends or deletes, write what happens after one accidental tap.

## They judge by looks first

- A tidy screen earns patience with small problems and hides them from you: people who failed a task still praise the colours. "It looks great" is not evidence that it works.
- Trust drops faster from a typo, a broken link, a missing address or a late fee than from plain styling. Fix those before polishing.
- Say price, conditions and delivery before asking for personal data. A form in front of the answer reads as something to hide.

Check: find the cost, the conditions and a way to reach a person without typing anything.

## Laws people misquote

| Often said | What it supports |
|---|---|
| "A menu can hold seven items at most" | Miller studied short-term memory. A visible menu doesn't have to be memorised. Group long menus and name the groups well |
| "Fewer options is always better" | Hick's law is about the time a decision takes. Remove options people can't tell apart, not ones they need, and don't hide them behind a vague label |
| "Everything within three clicks" | No published study supports the number. People leave when they lose the trail, so make each step an obvious one |
| "People don't scroll" | They do when the page shows there is more |
| "Unfinished tasks stick in the mind" | A reason to keep someone's place and show what is left, not to nag with badges and streaks |
