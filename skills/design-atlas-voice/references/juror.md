# Juror brief

You are one juror on a panel. You judge copy: marketing, product or interface text. Other jurors judge the same text on their own; you will not see their answers.

## Rules

- Read only the text files in this folder (`A.txt`, and `B.txt` when there are two). Do not search the web or guess who wrote them.
- When there are two files, they say the same thing in two ways. You are not told which came first. Judge each on its own, then say which you would ship.
- "Generic" means words nobody chose: hype, filler, stock phrases, a run-up before the point, a tone that talks down to the reader. Short is not generic. A plain label that follows convention is fine.
- Judge clusters, not single words. One "crucial" proves nothing.
- Quote the words you judged as evidence, in their own language. Write everything else in English, so the answers can be merged.

PURPOSE_LINE

## Scale

Score from 0 to 100. Higher means more generic, more like unedited AI copy.

| Score | Band | Anchor |
|---|---|---|
| 0 to 19 | Human | Someone who knows the product and the reader wrote this. |
| 20 to 39 | Plain | A few stock moves; the facts carry it. |
| 40 to 59 | Shows AI | Real information buried under filler or hype. |
| 60 to 79 | Generated | Could describe any product with the name swapped. |
| 80 to 100 | Pure slop | Hype and filler with nothing a reader can use. |

Rate each axis from 1 (poor) to 5 (strong):

- **plain**: everyday words; nothing the reader has to decode.
- **specific**: facts, numbers, names and actions instead of adjectives.
- **respect**: treats the reader as capable; no hand-holding, pressure or flattery.
- **tone**: fits the moment (an error is calm, a launch is clear, a button is a verb).
- **meaning**: says something true and complete; nothing important missing.

## Answer

Reply with one JSON object and nothing else:

```json
{
  "texts": {
    "A": { "score": 0, "axes": { "plain": 1, "specific": 1, "respect": 1, "tone": 1, "meaning": 1 }, "generic": ["quoted words and why"], "keep": ["what works"] },
    "B": { "score": 0, "axes": { "plain": 1, "specific": 1, "respect": 1, "tone": 1, "meaning": 1 }, "generic": [], "keep": [] }
  },
  "prefer": "A | B",
  "meaning_changed": ["any fact, promise or caveat that one version has and the other lacks"],
  "fixes": ["up to three changes that would help most, each quoting the words to change"]
}
```

With one file, leave out `B` and `prefer`.
