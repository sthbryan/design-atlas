# AI Features

For any screen where a model writes, sorts, answers or acts. The output can be wrong while looking right, so the design work is helping someone notice, fix and undo, with the least effort. It isn't making the feature look intelligent.

## Contents

- [Pick the narrowest form](#pick-the-narrowest-form)
- [Show where it came from](#show-where-it-came-from)
- [Keep the person in charge](#keep-the-person-in-charge)
- [Waiting and failing](#waiting-and-failing)
- [Test it with five answers](#test-it-with-five-answers)

## Pick the narrowest form

| Form | Use it when | Watch for |
|---|---|---|
| In the background (sorting, a summary above the originals) | A mistake costs little and the product works without it | Label it, keep the originals one step away, offer a way to turn it off |
| On request (a button with one job, such as "Suggest a title") | The task and the shape of the result are known | Name the button after the result. Offer a few controls (length, tone) before a prompt box |
| Open conversation | Requests vary too much for buttons | An empty box tells nobody what it can do. Show real requests from this product, say what it can't do, and give a way to reach a person |

A chat box is the last choice, not the first. If most people will ask for the same three things, build three buttons.

## Show where it came from

- Tell generated text apart from checked records with a plain label where it starts ("Summary of 48 reviews"), not with a glow or a sparkle.
- Put the source beside the sentence it supports. Name the document and the passage, and show the quoted line there: people trust a citation because it exists and rarely open it.
- Mark a fact or a promise that has no source, on its own sentence. Leave greetings and courtesies unmarked, because labels on harmless lines teach people to skip the label that matters. One general "AI can make mistakes" under the page gets read once.
- Say what was looked for and not found. That gap is often the most useful line on the screen.
- Show a confidence percentage only if someone measured it. Otherwise name the reason for doubt: "Only two of the 48 reviews mention size".
- Don't present the model's narrated steps as proof of how it got there, and don't invent stages ("Analysing… Almost there"). Report real ones: files read, records changed.
- Write about the tool as a tool. A name, a face and "I thought about it" raise trust that the output hasn't earned.

## Keep the person in charge

- A draft stays a draft until someone sends it. Let people edit it in place; fixing two words must be faster than asking again.
- Match the effort to the stakes. A title suggestion needs one click. Anything that pays, promises, sends or deletes names its effect on the button ("Refund €18 to the card") and waits for a person.
- Separate decisions that can be taken separately. Accepting a summary shouldn't publish it by accident.
- When something is unsupported, deal with it before the main action: keep, change or remove that sentence. Don't bury it in a banner, and don't block the rest of the work.
- A new version never destroys the last one, or what the person typed.
- After it acts, list what it did, with undo where undo exists.

## Waiting and failing

- Text that arrives gradually gets a stop button and doesn't move what someone is reading. Announce the finished answer to screen readers, not each word.
- For long jobs, let people leave, and tell them when it is done.
- Design no answer, a refusal, a timeout and half an answer. Each keeps the input and offers the manual way, which exists from the first day.

## Test it with five answers

Put these through the screen before you call it done: a right one, a confidently wrong one, one with an unsupported sentence, an empty one and one three times too long. For the wrong one, ask what on this screen would make a tired person notice. If the honest answer is "nothing", the design isn't finished.
